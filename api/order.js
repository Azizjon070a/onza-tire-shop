/*
  ONZA — order endpoint (Vercel serverless function).
  POST /api/order  →  checks the order, gives it a number, saves it (optional) and sends it to Telegram.

  Required environment variables (Vercel → Project → Settings → Environment Variables):
    TELEGRAM_BOT_TOKEN   token from @BotFather
    TELEGRAM_CHAT_ID     id of the admin group or chat that receives orders

  Optional:
    TELEGRAM_THREAD_ID   topic id, if the admin group uses Topics
  Optional, to keep a copy of every order (Vercel KV / Upstash Redis):
    KV_REST_API_URL + KV_REST_API_TOKEN   (or UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN)

  The customer only sees "order received" when Telegram confirms the message was delivered.
*/
'use strict';

const crypto = require('crypto');
const CATALOG = require('../data/products.js');

const TELEGRAM_API = process.env.TELEGRAM_API_BASE || 'https://api.telegram.org';
const TG = require('./_telegram.js');
const LIMIT = { windowMs: 10 * 60 * 1000, max: 6 };
const hits = new Map();

function brandOf(id) { return CATALOG.brands.find((b) => b.id === id) || { name: id }; }
function idx(s) { return `${s.load != null ? s.load : ''}${s.speed || ''}${s.xl ? ' XL' : ''}`; }
function digits(v) { return String(v || '').replace(/\D/g, ''); }
function clean(v, max) { return String(v == null ? '' : v).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '').trim().slice(0, max); }
function html(v) { return String(v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function money(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + " so'm"; }

function orderId(now) {
  const p = (n) => String(n).padStart(2, '0');
  const tk = new Date(now.getTime() + 5 * 3600 * 1000); // Tashkent time, UTC+5
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = crypto.randomBytes(4);
  let tail = '';
  for (let i = 0; i < 4; i++) tail += alphabet[bytes[i] % alphabet.length];
  return `ONZA-${String(tk.getUTCFullYear()).slice(2)}${p(tk.getUTCMonth() + 1)}${p(tk.getUTCDate())}-${tail}`;
}

function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < LIMIT.windowMs);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > LIMIT.max;
}

async function readBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return JSON.parse(req.body || '{}');
  const chunks = [];
  let size = 0;
  for await (const c of req) { size += c.length; if (size > 20000) throw new Error('too_large'); chunks.push(c); }
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}');
}

function validate(b) {
  const product = CATALOG.products.find((p) => p.id === clean(b.productId, 80));
  if (!product) return { field: 'product' };
  const name = clean(b.name, 80);
  if (name.length < 2) return { field: 'name' };
  let phone = digits(b.phone);
  if (phone.length === 9) phone = '998' + phone;
  if (!(/^998\d{9}$/.test(phone) || (!/^998/.test(phone) && phone.length >= 10 && phone.length <= 15))) return { field: 'phone' };
  const sizeIn = clean(b.size, 40);
  let size = null;
  if (product.sizes.length) {
    size = product.sizes.find((s) => s.size === sizeIn);
    if (!size) return { field: 'size' };
  } else if (sizeIn.length < 2) return { field: 'size' };
  const qty = Number(b.qty);
  if (!Number.isInteger(qty) || qty < 1 || qty > 100) return { field: 'qty' };
  const city = clean(b.city, 60);
  if (city.length < 2) return { field: 'city' };
  const address = clean(b.address, 200);
  if (address.length < 5) return { field: 'address' };
  const message = clean(b.message, 500);
  const lang = ['uz', 'ru', 'en'].includes(b.lang) ? b.lang : 'uz';
  return { ok: true, product, size, sizeText: size ? `${size.size} ${idx(size)}`.trim() : sizeIn, qty, name, phone, city, address, message, lang };
}

function telegramText(id, o, when, link) {
  const brand = brandOf(o.product.brand).name;
  const price = o.size && typeof o.size.price === 'number'
    ? `${money(o.size.price)} × ${o.qty} = <b>${money(o.size.price * o.qty)}</b>`
    : 'soʻrov boʻyicha';
  const lines = [
    `🛞 <b>YANGI BUYURTMA</b> — ${html(brand)} ${html(o.product.model)} · ${html(o.sizeText)} × ${o.qty}`,
    `<b>Buyurtma raqami:</b> <code>${html(id)}</code>`,
    `<b>Sana va vaqt:</b> ${html(when)} (Oʻzbekiston vaqti)`,
    '',
    `<b>Brend:</b> ${html(brand)}`,
    `<b>Model:</b> ${html(o.product.model)}`,
    `<b>Oʻlcham:</b> ${html(o.sizeText)}`,
    `<b>Soni:</b> ${o.qty} dona`,
    `<b>Narx:</b> ${price}`,
    '',
    `<b>Mijoz:</b> ${html(o.name)}`,
    `<b>Telefon:</b> +${html(o.phone)}`,
    `<b>Shahar:</b> ${html(o.city)}`,
    `<b>Yetkazib berish manzili:</b> ${html(o.address)}`,
    `<b>Izoh:</b> ${o.message ? html(o.message) : '—'}`,
    ''
  ];
  lines.push(`Sayt tili: ${o.lang.toUpperCase()}` + (link ? ` · <a href="${html(link)}">Mahsulot sahifasi</a>` : ''));
  return lines.join('\n');
}

async function store(id, record) {
  const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN;
  if (!url || !token) return 'skipped';
  try {
    const r = await fetch(`${url.replace(/\/$/, '')}/pipeline`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
      body: JSON.stringify([['SET', `order:${id}`, JSON.stringify(record)], ['LPUSH', 'orders', id]])
    });
    return r.ok ? 'saved' : 'failed';
  } catch (e) {
    return 'failed';
  }
}

async function sendTelegram(text) {
  const c = TG.config(), token = c.token;
  // wrong settings are caught before sending: missing values, @SHAV070, a person's private ID instead of the group
  const problem = TG.configProblem(c);
  if (problem) return { ok: false, reason: problem };
  const payload = { chat_id: c.chat, text, parse_mode: 'HTML', disable_web_page_preview: true };
  if (c.thread) payload.message_thread_id = Number(c.thread);
  let last = 'telegram_unreachable';
  for (let attempt = 1, moves = 0; attempt <= 2; attempt++) {
    try {
      const ctrl = new AbortController();
      const timer = setTimeout(() => ctrl.abort(), 8000);
      const r = await fetch(`${TELEGRAM_API}/bot${token}/sendMessage`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal: ctrl.signal
      });
      clearTimeout(timer);
      const j = await r.json().catch(() => ({}));
      if (j && j.ok === true) return { ok: true };
      last = `telegram_${r.status}: ${TG.safe((j && j.description) || 'no description')}`;
      // the group was upgraded to a supergroup and got a new id: send there now, and say so in the log
      const moved = j && j.parameters && j.parameters.migrate_to_chat_id;
      if (moved && String(moved) !== String(payload.chat_id) && moves++ < 1) {
        console.warn('[order] Telegram group has a new id — set TELEGRAM_CHAT_ID to', moved);
        payload.chat_id = String(moved); attempt--; continue;
      }
      // retry only when Telegram is busy or failing, never for a wrong token / chat id
      if (!(r.status === 429 || r.status >= 500)) break;
      const wait = Math.min(3, (j && j.parameters && j.parameters.retry_after) || 1);
      await new Promise((res) => setTimeout(res, wait * 1000));
    } catch (e) {
      last = 'telegram_unreachable';
    }
  }
  return { ok: false, reason: last };
}

module.exports = async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  if (req.method !== 'POST') { res.statusCode = 405; res.setHeader('Allow', 'POST'); return res.end(JSON.stringify({ ok: false, error: 'method_not_allowed' })); }
  if (!/application\/json/i.test(req.headers['content-type'] || '')) { res.statusCode = 415; return res.end(JSON.stringify({ ok: false, error: 'json_required' })); }

  const ip = String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0].trim();
  if (rateLimited(ip)) { res.statusCode = 429; return res.end(JSON.stringify({ ok: false, error: 'too_many_requests' })); }

  let body;
  try { body = await readBody(req); } catch (e) { res.statusCode = 400; return res.end(JSON.stringify({ ok: false, error: 'bad_request' })); }

  // Hidden field that people never fill: bots get a quiet rejection and nothing is sent
  if (clean(body.website, 200)) { res.statusCode = 400; return res.end(JSON.stringify({ ok: false, error: 'rejected' })); }

  const o = validate(body);
  if (!o.ok) { res.statusCode = 422; return res.end(JSON.stringify({ ok: false, error: 'invalid', field: o.field })); }

  const now = new Date();
  const id = orderId(now);
  const when = new Date(now.getTime() + 5 * 3600 * 1000).toISOString().slice(0, 16).replace('T', ' ');
  const record = {
    id, createdAt: now.toISOString(), status: 'received', lang: o.lang,
    product: { id: o.product.id, brand: brandOf(o.product.brand).name, model: o.product.model, size: o.sizeText, price: o.size && typeof o.size.price === 'number' ? o.size.price : null },
    qty: o.qty, customer: { name: o.name, phone: '+' + o.phone, city: o.city, address: o.address }, message: o.message
  };

  const saved = await store(id, record);
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || '').replace(/[^a-z0-9.:-]/gi, '');
  const link = host && !/^(localhost|127\.)/.test(host) ? `https://${host}/product?id=${encodeURIComponent(o.product.id)}${o.size ? '&size=' + encodeURIComponent(o.size.size) : ''}` : '';
  const tg = await sendTelegram(telegramText(id, o, when, link));
  if (saved !== 'skipped') await store(id, Object.assign(record, { status: tg.ok ? 'sent_to_telegram' : 'telegram_failed' }));

  if (!tg.ok) {
    // the order is never lost: the full order stays in the Vercel log (and in storage, if set up),
    // and the customer keeps the filled form, can retry, or send the same order by WhatsApp.
    // The log says in plain words what to fix; it never contains the bot token.
    console.error(TG.safe(`[order] NOT DELIVERED to Telegram | reason: ${tg.reason} | what to do: ${TG.hint(tg.reason)} | full order: ${JSON.stringify(record)}`));
    res.statusCode = /^(not_configured|chat_id_|token_malformed)/.test(tg.reason) ? 503 : 502;
    return res.end(JSON.stringify({ ok: false, error: 'not_delivered' }));
  }
  res.statusCode = 200;
  return res.end(JSON.stringify({ ok: true, orderId: id }));
};
