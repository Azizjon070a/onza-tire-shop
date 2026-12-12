/*
  ONZA — shared Telegram helpers (not a web address: files starting with "_" are not published as pages).
  - reads TELEGRAM_BOT_TOKEN / TELEGRAM_CHAT_ID safely (spaces and quotes copied by mistake are removed)
  - explains Telegram errors in plain words for the Vercel log
  - never puts the token in a log line or a reply
*/
'use strict';
const API = () => process.env.TELEGRAM_API_BASE || 'https://api.telegram.org';

function clean(v) { return String(v == null ? '' : v).trim().replace(/^["'`]+|["'`]+$/g, '').trim(); }
function config() {
  return { token: clean(process.env.TELEGRAM_BOT_TOKEN), chat: clean(process.env.TELEGRAM_CHAT_ID), thread: clean(process.env.TELEGRAM_THREAD_ID) };
}
/* remove the token from any text before it is logged */
function safe(text) {
  const t = config().token;
  let s = String(text == null ? '' : text);
  if (t) s = s.split(t).join('***');
  return s.replace(/bot\d{6,}:[A-Za-z0-9_-]{20,}/g, 'bot***');
}
/* what is wrong with the settings, before anything is sent */
function configProblem(c) {
  if (!c.token || !c.chat) return 'not_configured';
  if (/^@?shav070$/i.test(c.chat)) return 'chat_id_is_customer_account';
  if (/^\d+$/.test(c.chat)) return 'chat_id_is_a_person';           // groups start with a minus
  if (!/^(-\d+|@[A-Za-z0-9_]{5,})$/.test(c.chat)) return 'chat_id_malformed';
  if (!/^\d{6,}:[A-Za-z0-9_-]{20,}$/.test(c.token)) return 'token_malformed';
  return '';
}
const HINTS = [
  [/^not_configured/, 'TELEGRAM_BOT_TOKEN or TELEGRAM_CHAT_ID is missing in Vercel → Settings → Environment Variables (Production), or the site was not redeployed after adding them.'],
  [/^chat_id_is_customer_account/, 'TELEGRAM_CHAT_ID is the customer account @SHAV070. Put the ID of the order group (it starts with a minus).'],
  [/^chat_id_is_a_person/, 'TELEGRAM_CHAT_ID is a person\'s private account, not a group. Put the group ID — it starts with a minus, e.g. -1001234567890 (see groupsBotIsIn below; if it is empty, write any message in the group and reload this page).'],
  [/^chat_id_malformed/, 'TELEGRAM_CHAT_ID is not a valid ID. It must be the group ID: a minus and digits, e.g. -1001234567890.'],
  [/^token_malformed/, 'TELEGRAM_BOT_TOKEN does not look like a bot token (digits:letters). Copy it again from @BotFather.'],
  [/^telegram_401/, 'The bot token is wrong or was revoked. Put the current token from @BotFather into TELEGRAM_BOT_TOKEN and redeploy.'],
  [/^telegram_404/, 'The bot token is wrong. Put the current token from @BotFather into TELEGRAM_BOT_TOKEN and redeploy.'],
  [/can't initiate conversation|bot can't send messages to bots|user is deactivated/i, 'TELEGRAM_CHAT_ID is a person\'s private chat, not the group. Put the group ID (starts with a minus).'],
  [/chat not found/i, 'TELEGRAM_CHAT_ID is wrong, or the bot is not a member of that group. Check the ID and that the bot is in the group.'],
  [/kicked|not a member|bot was blocked/i, 'The bot was removed from the group (or blocked). Add the bot to the group again as an administrator.'],
  [/not enough rights|have no rights|CHAT_WRITE_FORBIDDEN|need administrator rights/i, 'The bot is not allowed to post in the group. Make it an administrator or allow members to send messages.'],
  [/upgraded to a supergroup/i, 'The group got a new ID (supergroup). Put the new ID into TELEGRAM_CHAT_ID.'],
  [/group chat was deleted|chat was deactivated|chat not exists/i, 'This group no longer exists (it was deleted, or Telegram turned it into a supergroup with a new ID). Put the current group ID into TELEGRAM_CHAT_ID — see groupsBotIsIn on /api/health.'],
  [/message thread not found|TOPIC/i, 'TELEGRAM_THREAD_ID points to a topic that does not exist. Remove it or fix it.'],
  [/^telegram_429/, 'Telegram asked to slow down. The customer can press "try again" in a moment.'],
  [/^telegram_5\d\d|unreachable/, 'Telegram was not reachable for a moment. The customer can press "try again".']
];
function hint(reason) { for (const [re, h] of HINTS) if (re.test(reason)) return h; return 'Unknown Telegram answer — see the reason above.'; }

async function call(method, params, ms) {
  const c = config();
  const ctrl = new AbortController(); const timer = setTimeout(() => ctrl.abort(), ms || 6000);
  try {
    const r = await fetch(`${API()}/bot${c.token}/${method}`, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(params || {}), signal: ctrl.signal });
    const j = await r.json().catch(() => ({}));
    return { status: r.status, j };
  } catch (e) {
    return { status: 0, j: { ok: false, description: 'unreachable' } };
  } finally { clearTimeout(timer); }
}

/* groups the bot has seen recently (added, promoted, or a message there) — only their title and ID, nothing else */
async function groupsSeen() {
  // newest 100 events (a negative offset reads from the end of the queue)
  const r = await call('getUpdates', { offset: -100, limit: 100, timeout: 0, allowed_updates: ['message', 'edited_message', 'channel_post', 'my_chat_member', 'chat_member'] }, 6000);
  if (!r.j.ok || !Array.isArray(r.j.result)) return [];
  const seen = {};
  r.j.result.forEach((u) => {
    const o = u.message || u.edited_message || u.channel_post || u.my_chat_member || u.chat_member || u.chat_join_request || {};
    const c = o.chat; if (!c || !/^(group|supergroup|channel)$/.test(c.type)) return;
    seen[c.id] = { title: c.title || '', id: String(c.id), type: c.type };
    // a group that became a supergroup gets a new ID
    if (o.migrate_to_chat_id) seen[o.migrate_to_chat_id] = { title: c.title || '', id: String(o.migrate_to_chat_id), type: 'supergroup' };
  });
  return Object.keys(seen).map((k) => seen[k]);
}

/* live check for /api/health: is the token valid, is the chat a group, may the bot post there? (no secrets in the answer) */
async function check() {
  const c = config();
  const out = { tokenSet: !!c.token, chatIdSet: !!c.chat, botOk: false, bot: null, chatType: null, chatTitle: null, botStatusInChat: null, botCanPost: false, problem: '', whatToDo: '' };
  let p = configProblem(c);
  if (p && p !== 'chat_id_is_a_person' && p !== 'chat_id_is_customer_account') { out.problem = p; out.whatToDo = hint(p); return out; }
  const me = await call('getMe');
  if (!me.j.ok) { out.problem = `telegram_${me.status}: ${safe(me.j.description)}`; out.whatToDo = hint(out.problem); return out; }
  out.botOk = true; out.bot = '@' + me.j.result.username;
  if (p) { out.chatType = 'private'; out.problem = p; out.whatToDo = hint(p); out.groupsBotIsIn = await groupsSeen(); return out; }
  const ch = await call('getChat', { chat_id: c.chat });
  if (!ch.j.ok) { out.problem = `telegram_${ch.status}: ${safe(ch.j.description)}`; out.whatToDo = hint(out.problem); out.groupsBotIsIn = await groupsSeen(); return out; }
  out.chatType = ch.j.result.type;
  if (ch.j.result.type === 'private') { out.problem = 'chat_id_is_a_person'; out.whatToDo = hint(out.problem); out.groupsBotIsIn = await groupsSeen(); return out; }
  out.chatTitle = ch.j.result.title || null;
  const mem = await call('getChatMember', { chat_id: c.chat, user_id: me.j.result.id });
  if (!mem.j.ok) { out.problem = `telegram_${mem.status}: ${safe(mem.j.description)}`; out.whatToDo = hint(out.problem); return out; }
  const m = mem.j.result; out.botStatusInChat = m.status;
  const perms = ch.j.result.permissions || {};
  out.botCanPost = m.status === 'creator' || (m.status === 'administrator' && (ch.j.result.type !== 'channel' || m.can_post_messages !== false))
    || (m.status === 'member' && perms.can_send_messages !== false)
    || (m.status === 'restricted' && m.can_send_messages === true);
  if (!out.botCanPost) { out.groupsBotIsIn = await groupsSeen(); out.problem = m.status === 'left' || m.status === 'kicked' ? 'bot_not_in_group' : 'bot_cannot_post'; out.whatToDo = m.status === 'left' || m.status === 'kicked' ? 'The bot is not in this group, or the group was deleted / became a supergroup with a new ID. Add the bot to the group as admin, or put the current group ID from groupsBotIsIn into TELEGRAM_CHAT_ID.' : hint('not enough rights'); }
  return out;
}

module.exports = { config, configProblem, hint, safe, call, check };
