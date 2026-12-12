/* ONZA — shared code: languages, header, contacts, product cards, order form */
(function () {
  'use strict';
  var CAT = window.KHB_CATALOG, SITE = window.KHB_SITE, I18N = window.KHB_I18N;
  var LANGS = ['uz', 'ru', 'en'];
  var LOAD_KG = { 91: 615, 92: 630, 94: 670, 99: 775, 103: 875, 105: 925, 106: 950, 107: 975, 115: 1215, 118: 1320, 121: 1450 };
  var SPEED_KMH = { Q: 160, R: 170, S: 180, T: 190, H: 210, V: 240, W: 270, Y: 300 };
  var listeners = [];

  var ICON = {
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    back: '<path d="M19 12H5M11 6l-6 6 6 6"/>',
    phone: '<path d="M6.5 3.5h3l1.5 4.5-2.2 1.4a11 11 0 0 0 5.8 5.8l1.4-2.2 4.5 1.5v3a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 4.5 5.7a2 2 0 0 1 2-2.2z"/>',
    whatsapp: '<path d="M4 20l1.2-4A8.2 8.2 0 1 1 8.4 19z"/><path d="M9.2 8.6c.2 2.9 2.6 5.4 5.6 5.9l1-1.3-1.7-.9-.8.7a4.4 4.4 0 0 1-2.3-2.3l.7-.8-.9-1.7z"/>',
    telegram: '<path d="M21 4.5L2.8 11.6l5.9 2.1 2.2 6.1 3.3-4.1 5 3.8z"/><path d="M8.7 13.7l8.8-6.4"/>',
    instagram: '<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.2" cy="6.8" r=".8" fill="currentColor"/>',
    pin: '<path d="M12 21s-6.5-5.8-6.5-11a6.5 6.5 0 0 1 13 0c0 5.2-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
    truck: '<path d="M3 6h11v10H3zM14 9h4l3 3v4h-7"/><circle cx="7" cy="17.5" r="1.8"/><circle cx="17" cy="17.5" r="1.8"/>',
    check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    alert: '<path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17.2v.1"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    menu: '<path d="M4 8h16M4 16h16"/>',
    wa: '<path fill="currentColor" stroke="none" d="M12 2.2a9.7 9.7 0 0 0-8.4 14.6L2.3 21.8l5.1-1.3A9.7 9.7 0 1 0 12 2.2zm0 17.7a8 8 0 0 1-4.1-1.1l-.3-.2-3 .8.8-2.9-.2-.3A8 8 0 1 1 12 19.9zm4.4-6c-.2-.1-1.4-.7-1.7-.8-.2-.1-.4-.1-.5.1l-.8 1c-.1.2-.3.2-.5.1a6.6 6.6 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.5-.4h-.5a.9.9 0 0 0-.7.3 2.8 2.8 0 0 0-.9 2.1 4.9 4.9 0 0 0 1 2.6 11.2 11.2 0 0 0 4.3 3.8c1.6.7 2.2.7 3 .6.5-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.5-.3z"/>',
    tg: '<path fill="currentColor" stroke="none" d="M21.4 4.1 2.9 11.2c-1.3.5-1.2 1.2-.2 1.5l4.7 1.5 1.8 5.6c.2.6.1.9.8.9.5 0 .7-.2 1-.5l2.3-2.2 4.8 3.5c.9.5 1.5.2 1.7-.8l3.1-14.7c.3-1.3-.5-1.9-1.5-1.4zM8.6 14l9.9-6.2c.5-.3.9-.1.5.2l-8.5 7.7-.3 3.6z"/>',
    ig: '<rect x="3" y="3" width="18" height="18" rx="5.2"/><circle cx="12" cy="12" r="4.2"/><circle cx="17.4" cy="6.6" r="1.1" fill="currentColor" stroke="none"/>',
    tel: '<path fill="currentColor" stroke="none" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1z"/>',
    mail: '<rect x="3.5" y="5.5" width="17" height="13" rx="2"/><path d="M4 7l8 6 8-6"/>'
  };
  function icon(name, cls) { return '<svg class="i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICON[name] || '') + '</svg>'; }

  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ---------- language ---------- */
  var lang = (function () {
    var q = new URLSearchParams(location.search).get('lang');
    if (LANGS.indexOf(q) > -1) return q;
    try { var s = localStorage.getItem('khb-lang'); if (LANGS.indexOf(s) > -1) return s; } catch (e) { }
    return 'uz';
  })();
  function t(key, vars) {
    var s = (I18N[lang] && I18N[lang][key]); if (s == null) s = I18N.uz[key]; if (s == null) return key;
    if (vars && typeof s === 'string') s = s.replace(/\{(\w+)\}/g, function (m, k) { return vars[k] != null ? vars[k] : m; });
    return s;
  }
  function applyI18n(root) {
    root = root || document;
    root.querySelectorAll('[data-i]').forEach(function (el) { el.textContent = t(el.getAttribute('data-i')); });
    root.querySelectorAll('[data-i-ph]').forEach(function (el) { el.setAttribute('placeholder', t(el.getAttribute('data-i-ph'))); });
    root.querySelectorAll('[data-i-aria]').forEach(function (el) { el.setAttribute('aria-label', t(el.getAttribute('data-i-aria'))); });
  }
  function setLang(l) {
    if (LANGS.indexOf(l) < 0) l = 'uz';
    lang = l;
    document.documentElement.lang = l === 'uz' ? 'uz-Latn' : l;
    try { localStorage.setItem('khb-lang', l); } catch (e) { }
    document.querySelectorAll('[data-l]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-l') === l)); });
    applyI18n();
    var md = document.querySelector('meta[name=description]');
    if (md && document.getElementById('stats')) md.setAttribute('content', t('meta_desc'));
    document.querySelectorAll('[data-brandlist]').forEach(function (ul) {
      ul.innerHTML = CAT.brands.map(function (b) { return '<li><a href="index.html?brand=' + encodeURIComponent(b.id) + '#catalog" data-brand="' + esc(b.id) + '">' + esc(b.name) + '</a></li>'; }).join('');
    });
    renderContacts();
    listeners.forEach(function (fn) { fn(l); });
  }

  /* ---------- catalog helpers ---------- */
  function brand(id) { for (var i = 0; i < CAT.brands.length; i++) if (CAT.brands[i].id === id) return CAT.brands[i]; return { id: id, name: id, color: '#999' }; }
  function product(id) { for (var i = 0; i < CAT.products.length; i++) if (CAT.products[i].id === id) return CAT.products[i]; return null; }
  function idx(s) { return (s.load != null ? s.load : '') + (s.speed || '') + (s.xl ? ' XL' : ''); }
  function sizeLabel(s) { var i = idx(s); return i ? s.size + ' ' + i : s.size; }
  function rim(size) { var m = /R(\d{2})/.exec(size); return m ? +m[1] : 0; }
  function sizeKey(size) {
    var m = /(\d{3})\/(\d{2})R(\d{2})/.exec(size);
    if (m) return (+m[3]) * 1e6 + (+m[1]) * 1e3 + (+m[2]);
    var f = /(\d{2})X(\d{1,2}(?:\.\d{1,2})?)R(\d{2})/i.exec(size);   /* flotation, e.g. 31X10.50R15LT */
    return f ? (+f[3]) * 1e6 + Math.round(+f[2] * 25.4) * 1e3 + (+f[1]) : 0;
  }
  function sortSizes(list) { return list.slice().sort(function (a, b) { return sizeKey(a.size) - sizeKey(b.size); }); }
  function normSize(v) { return String(v || '').toUpperCase().replace(/[^0-9A-Z]/g, ''); }
  function loadKg(load) { var n = parseInt(String(load), 10); return LOAD_KG[n] || null; }
  function fmtPrice(n) { return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ') + ' ' + t('currency'); }
  function minPrice(p) { var m = null; p.sizes.forEach(function (s) { if (typeof s.price === 'number' && (m === null || s.price < m)) m = s.price; }); return m; }
  function priceText(p) { var m = minPrice(p); return m === null ? t('price_request') : t('price_from', { p: fmtPrice(m) }); }
  function marksHtml(p) {
    return (p.marks || []).map(function (m) { return '<span class="mark"' + (m === 'ms' ? ' title="' + esc(t('m_ms_t')) + '"' : '') + '>' + esc(t('m_' + m)) + '</span>'; }).join('');
  }
  function img(src, thumb) { return 'images/tires/' + (thumb ? 'thumbs/' : '') + src; }
  function hasPhotos(p) { return !!(p && p.photos && p.photos.length); }
  function productUrl(p, size) { return 'product.html?id=' + encodeURIComponent(p.id) + (size ? '&size=' + encodeURIComponent(size) : ''); }
  function stats() {
    var sizes = {}; CAT.products.forEach(function (p) { p.sizes.forEach(function (s) { sizes[s.size] = 1; }); });
    return { brands: CAT.brands.length, models: CAT.products.length, sizes: Object.keys(sizes).length };
  }

  function sizeButtons(p, hit) {
    var b = brand(p.brand), sizes = sortSizes(p.sizes);
    if (!sizes.length) return '<div class="sizes-list"><span class="sz">' + esc(t('sizes_soon')) + '</span></div>';
    return '<div class="sizes-list sizes-all" role="radiogroup" aria-label="' + esc(t('p_choose') + ' — ' + b.name + ' ' + p.model) + '">' + sizes.map(function (s) {
      var i = idx(s);
      return '<button type="button" class="sz' + (s.size.length > 11 ? ' long' : '') + '" role="radio" data-pick="' + esc(s.size) + '" aria-checked="' + (s.size === hit) + '" aria-label="' + esc(sizeLabel(s)) + '"><b>' + esc(s.size) + '</b>' + (i ? '<small>' + esc(i) + '</small>' : '') + '</button>';
    }).join('') + '</div>';
  }
  function card(p, opt) {
    opt = opt || {};
    var b = brand(p.brand), ph = p.photos[0], hit = opt.size || '', url = productUrl(p, hit);
    return '<article class="card" data-card="' + esc(p.id) + '">' +
      (ph ? '<a class="ph" href="' + url + '" tabindex="-1" aria-hidden="true">' +
      '<img src="' + esc(img(ph.src, true)) + '" alt="" width="480" height="720" loading="lazy" decoding="async">' +
      (b.premium ? '<span class="tag">' + esc(t('premium')) + '</span>' : '') + '</a>' : '') +
      '<div class="body"><span class="bname"><span class="dot" style="background:' + esc(b.color) + '"></span>' + esc(b.name) + '<span class="nsz">' + esc(t('p_sizes_count', { n: p.sizes.length })) + '</span></span>' +
      '<h3><a href="' + url + '">' + esc(b.name + ' ' + p.model) + '</a></h3>' +
      (p.marks && p.marks.length ? '<div class="marks">' + marksHtml(p) + '</div>' : '') +
      sizeButtons(p, hit) +
      '<div class="price">' + (minPrice(p) === null ? esc(t('price_request')) : '<b>' + esc(priceText(p)) + '</b>') + '</div>' +
      '<div class="acts"><a class="btn btn-outline btn-sm" data-card-link href="' + url + '">' + esc(t('card_details')) + '</a>' +
      '<button class="btn btn-green btn-sm" type="button" data-order="' + esc(p.id) + '"' + (hit ? ' data-size="' + esc(hit) + '"' : '') + '>' + esc(t('card_order')) + '</button></div>' +
      '</div></article>';
  }

  /* ---------- contacts ---------- */
  function digits(v) { return String(v || '').replace(/\D/g, ''); }
  function contactLinks() {
    return {
      phone: SITE.phone ? { href: 'tel:+' + digits(SITE.phone), text: SITE.phone } : null,
      whatsapp: SITE.whatsapp ? { href: 'https://wa.me/' + digits(SITE.whatsapp), text: SITE.whatsapp } : null,
      telegram: SITE.telegram ? { href: 'https://t.me/' + SITE.telegram.replace(/^@/, ''), text: '@' + SITE.telegram.replace(/^@/, '') } : null,
      instagram: SITE.instagram ? { href: 'https://www.instagram.com/' + SITE.instagram.replace(/^@/, '').replace(/\s+/g, '') + '/', text: '@' + SITE.instagram.replace(/^@/, '') } : null,
      email: SITE.email ? { href: 'mailto:' + SITE.email, text: SITE.email } : null
    };
  }
  function mapHref() { return SITE.mapLink || ('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(SITE.mapQuery || 'Samarkand, Uzbekistan')); }
  function addressText() { return (SITE.address && SITE.address[lang]) || ''; }
  var NAMES = { phone: '', whatsapp: 'WhatsApp', telegram: 'Telegram', instagram: 'Instagram', email: 'E-mail' };
  var GLYPH = { phone: 'tel', whatsapp: 'wa', telegram: 'tg', instagram: 'ig', email: 'mail' };
  function ext(k) { return k === 'phone' || k === 'email' ? '' : ' target="_blank" rel="noopener"'; }
  function label(k) { return k === 'phone' ? t('c_phone') : NAMES[k]; }
  function waOrderHref(p, s, qty) {
    var L = contactLinks(); if (!L.whatsapp) return '';
    var msg = t('wa_msg', { brand: brand(p.brand).name, model: p.model, size: s ? sizeLabel(s) : '—', qty: qty || 1 });
    return L.whatsapp.href + '?text=' + encodeURIComponent(msg);
  }
  /* "Share location": the same store address + the same Google Maps pin, in the visitor's language */
  function shareLinks() {
    var link = mapHref(), text = t('c_shop') + '\n' + (addressText() || t('c_city'));
    document.querySelectorAll('[data-share]').forEach(function (a) {
      a.href = a.getAttribute('data-share') === 'telegram'
        ? 'https://t.me/share/url?url=' + encodeURIComponent(link) + '&text=' + encodeURIComponent(text)
        : 'https://wa.me/?text=' + encodeURIComponent(text + '\n' + link);
    });
  }
  function renderContacts() {
    shareLinks();
    var L = contactLinks();
    var keys = ['phone', 'whatsapp', 'telegram', 'instagram'];
    document.querySelectorAll('[data-contacts]').forEach(function (box) {
      var kind = box.getAttribute('data-contacts');
      if (kind === 'cards') {
        box.innerHTML = keys.map(function (k) {
          var c = L[k];
          var inner = '<span class="ic ic-' + k + '">' + icon(GLYPH[k]) + '</span><span><small>' + esc(label(k)) + '</small><b>' + esc(c ? c.text : t('c_soon')) + '</b></span>' + (c ? icon('arrow') : '');
          return c ? '<a class="citem" data-link="' + k + '" href="' + esc(c.href) + '"' + ext(k) + '>' + inner + '</a>' : '<div class="citem off">' + inner + '</div>';
        }).join('');
      } else if (kind === 'list') {
        box.innerHTML = keys.concat(['email']).filter(function (k) { return L[k]; }).map(function (k) {
          return '<li><a class="flink" data-link="' + k + '" href="' + esc(L[k].href) + '"' + ext(k) + '>' + icon(GLYPH[k]) + '<span>' + esc(L[k].text) + '</span></a></li>';
        }).join('') + '<li><a class="flink" data-link="map" href="' + esc(mapHref()) + '" target="_blank" rel="noopener">' + icon('pin') + '<span>' + esc(addressText() || t('c_city')) + '</span></a></li>';
      } else if (kind === 'top') {
        box.innerHTML = (L.phone ? '<a class="tphone" data-link="phone" href="' + esc(L.phone.href) + '">' + icon('tel') + '<span>' + esc(L.phone.text) + '</span></a>' : '') +
          ['whatsapp', 'telegram', 'instagram'].filter(function (k) { return L[k]; }).map(function (k) {
            return '<a class="tico" data-link="' + k + '" href="' + esc(L[k].href) + '"' + ext(k) + ' aria-label="' + NAMES[k] + '" title="' + esc(L[k].text) + '">' + icon(GLYPH[k]) + '</a>';
          }).join('');
      } else if (kind === 'float') {
        box.innerHTML = (L.whatsapp ? '<a class="wa" data-link="whatsapp" href="' + esc(L.whatsapp.href) + '" target="_blank" rel="noopener" aria-label="WhatsApp">' + icon('wa') + '</a>' : '') +
          (L.telegram ? '<a class="tg" data-link="telegram" href="' + esc(L.telegram.href) + '" target="_blank" rel="noopener" aria-label="Telegram">' + icon('tg') + '</a>' : '') +
          (L.phone ? '<a class="ph" data-link="phone" href="' + esc(L.phone.href) + '" aria-label="' + esc(t('c_phone') + ' ' + L.phone.text) + '">' + icon('tel') + '</a>' : '');
      } else if (kind === 'social') {
        box.innerHTML = ['telegram', 'instagram'].filter(function (k) { return L[k]; }).map(function (k) {
          return '<a class="btn btn-outline btn-sm" data-link="' + k + '" href="' + esc(L[k].href) + '"' + ext(k) + '>' + icon(GLYPH[k]) + esc(L[k].text) + '</a>';
        }).join('');
      }
    });
    document.querySelectorAll('[data-address]').forEach(function (el) { el.textContent = addressText() || t('c_address_soon'); });
    document.querySelectorAll('[data-maplink]').forEach(function (el) { el.href = mapHref(); });
  }

  /* ---------- header ---------- */
  function initHeader() {
    var hdr = document.getElementById('hdr'), burger = document.getElementById('burger'), menu = document.getElementById('menu');
    if (!hdr) return;
    var light = hdr.classList.contains('light');
    function solid() { if (!light) hdr.classList.toggle('solid', scrollY > 30); hdr.classList.toggle('scrolled', scrollY > 30); }
    addEventListener('scroll', solid, { passive: true }); solid();
    if (burger && menu) {
      burger.addEventListener('click', function () {
        var o = burger.getAttribute('aria-expanded') !== 'true';
        burger.setAttribute('aria-expanded', String(o)); menu.classList.toggle('open', o); hdr.classList.toggle('open', o);
      });
      menu.addEventListener('click', function (e) { if (e.target.closest('a')) { burger.setAttribute('aria-expanded', 'false'); menu.classList.remove('open'); hdr.classList.remove('open'); } });
    }
    document.querySelectorAll('[data-l]').forEach(function (b) { b.addEventListener('click', function () { setLang(b.getAttribute('data-l')); }); });
  }

  /* ---------- order form ---------- */
  var dlg, form, current = null, lastPayload = null;
  function normPhone(v) { var d = digits(v); if (d.length === 9) d = '998' + d; return d; }
  function phoneOk(d) { return /^998\d{9}$/.test(d) || (!/^998/.test(d) && d.length >= 10 && d.length <= 15); }

  function buildDialog() {
    dlg = document.createElement('dialog');
    dlg.className = 'order';
    dlg.setAttribute('aria-labelledby', 'o-title');
    document.body.appendChild(dlg);
    dlg.addEventListener('click', function (e) { if (e.target === dlg) dlg.close(); });
  }
  function cities() { return I18N[lang].cities || I18N.uz.cities; }
  function sizeOptions(p, size) {
    return sortSizes(p.sizes).map(function (s) { return '<option value="' + esc(s.size) + '"' + (s.size === size ? ' selected' : '') + '>' + esc(sizeLabel(s)) + (typeof s.price === 'number' ? ' — ' + esc(fmtPrice(s.price)) : '') + '</option>'; }).join('');
  }
  function modelOptions(brandId, pid) {
    return CAT.products.filter(function (x) { return x.brand === brandId; }).map(function (x) { return '<option value="' + esc(x.id) + '"' + (x.id === pid ? ' selected' : '') + '>' + esc(x.model) + '</option>'; }).join('');
  }
  function oprodHtml(p) {
    var ph = p.photos[0];
    return (ph ? '<img src="' + esc(img(ph.src, true)) + '" alt="">' : '') + '<div><small>' + esc(t('o_product')) + '</small><b>' + esc(brand(p.brand).name + ' ' + p.model) + '</b></div>';
  }
  function formHtml(p, size, qty) {
    var sizeField = '<select class="input" id="o-size" name="size" required>' + sizeOptions(p, size) + '</select>';
    return '<div class="ohead"><h2 id="o-title">' + esc(t('o_title')) + '</h2><button class="x" type="button" data-close aria-label="' + esc(t('o_close')) + '">' + icon('close') + '</button></div>' +
      '<form class="obody" novalidate>' +
      '<div class="oprod' + (p.photos.length ? '' : ' noimg') + '">' + oprodHtml(p) + '</div>' +
      '<div class="ofields">' +
      f('o-brand', 'f_brand', '<select class="input" id="o-brand" name="brand" required>' + CAT.brands.map(function (x) { return '<option value="' + esc(x.id) + '"' + (x.id === p.brand ? ' selected' : '') + '>' + esc(x.name) + '</option>'; }).join('') + '</select>') +
      f('o-model', 'f_model', '<select class="input" id="o-model" name="model" required>' + modelOptions(p.brand, p.id) + '</select>') +
      f('o-size', 'o_size', sizeField) +
      f('o-qty', 'o_qty', '<div class="qty"><button type="button" data-q="-1" aria-label="−">−</button><input class="input" id="o-qty" name="qty" type="number" inputmode="numeric" min="1" max="100" value="' + (qty || 4) + '" required><button type="button" data-q="1" aria-label="+">+</button></div>') +
      f('o-name', 'o_name', '<input class="input" id="o-name" name="name" autocomplete="name" required maxlength="80">') +
      f('o-phone', 'o_phone', '<input class="input" id="o-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required placeholder="+998 __ ___ __ __" maxlength="20">') +
      f('o-city', 'o_city', '<input class="input" id="o-city" name="city" list="o-cities" required maxlength="60" autocomplete="address-level2"><datalist id="o-cities">' + cities().map(function (c) { return '<option value="' + esc(c) + '">'; }).join('') + '</datalist>') +
      f('o-address', 'o_address', '<input class="input" id="o-address" name="address" required maxlength="200" autocomplete="street-address" placeholder="' + esc(t('o_address_ph')) + '">', true) +
      f('o-msg', 'o_msg', '<textarea class="input" id="o-msg" name="message" maxlength="500"></textarea>', true, true) +
      '</div>' +
      '<div class="hp" aria-hidden="true"><label for="o-website">Website</label><input id="o-website" name="website" tabindex="-1" autocomplete="off"></div>' +
      '<button class="btn btn-green osend" type="submit">' + esc(t('o_send')) + '</button>' +
      '<p class="privacy">' + esc(t('o_privacy')) + '</p></form>';
    function f(id, key, control, full, optional) {
      return '<div class="field' + (full ? ' full' : '') + '"><label for="' + id + '">' + esc(t(key)) + (optional ? ' <em>(' + esc(t('o_optional')) + ')</em>' : '') + '</label>' + control + '<span class="err" id="' + id + '-err"></span></div>';
    }
  }
  function openOrder(productId, size, qty) {
    var p = product(productId); if (!p) return;
    current = { p: p, size: size || '' };
    if (!dlg) buildDialog();
    dlg.innerHTML = formHtml(p, size, Math.max(1, Math.min(100, parseInt(qty, 10) || 4)));
    form = dlg.querySelector('form');
    dlg.querySelector('[data-close]').addEventListener('click', function () { dlg.close(); });
    dlg.querySelectorAll('[data-q]').forEach(function (b) { b.addEventListener('click', function () { var q = dlg.querySelector('#o-qty'); q.value = Math.max(1, Math.min(100, (parseInt(q.value, 10) || 0) + +b.getAttribute('data-q'))); }); });
    form.addEventListener('submit', submit);
    /* choosing another brand or model: the model and size lists follow, so a size always belongs to its model */
    function setProduct(np) {
      var keep = fld('size').value;
      current.p = np;
      fld('size').innerHTML = sizeOptions(np, np.sizes.some(function (s) { return s.size === keep; }) ? keep : '');
      var box = dlg.querySelector('.oprod'); box.innerHTML = oprodHtml(np); box.classList.toggle('noimg', !np.photos.length);
    }
    fld('brand').addEventListener('change', function () {
      fld('model').innerHTML = modelOptions(fld('brand').value, '');
      setProduct(product(fld('model').value));
    });
    fld('model').addEventListener('change', function () { setProduct(product(fld('model').value)); });
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
    setTimeout(function () { var n = dlg.querySelector('#o-name'); if (n) n.focus(); }, 60);
  }
  function setErr(id, msg) {
    var el = dlg.querySelector('#' + id), e = dlg.querySelector('#' + id + '-err');
    if (el) el.setAttribute('aria-invalid', msg ? 'true' : 'false');
    if (e) e.textContent = msg || '';
  }
  function fld(n) { return form.elements.namedItem(n); }
  function validate() {
    var v = {
      name: fld('name').value.trim(), phone: normPhone(fld('phone').value), size: fld('size').value.trim(),
      qty: parseInt(fld('qty').value, 10), city: fld('city').value.trim(), address: fld('address').value.trim(),
      message: fld('message').value.trim(), website: fld('website').value
    };
    var ok = true;
    function chk(id, cond, msg) { setErr(id, cond ? '' : msg); if (!cond) ok = false; }
    chk('o-name', v.name.length >= 2, v.name ? t('o_short') : t('o_req'));
    chk('o-phone', phoneOk(v.phone), fld('phone').value.trim() ? t('o_bad_phone') : t('o_req'));
    chk('o-size', v.size.length >= 2, t('o_req'));
    chk('o-qty', v.qty >= 1 && v.qty <= 100, t('o_bad_qty'));
    chk('o-city', v.city.length >= 2, t('o_req'));
    chk('o-address', v.address.length >= 5, v.address ? t('o_short') : t('o_req'));
    if (!ok) { var first = dlg.querySelector('[aria-invalid=true]'); if (first) first.focus(); }
    return ok ? v : null;
  }
  function submit(e) {
    e.preventDefault();
    var v = validate(); if (!v) return;
    lastPayload = { productId: fld('model').value || current.p.id, size: v.size, qty: v.qty, name: v.name, phone: v.phone, city: v.city, address: v.address, message: v.message, website: v.website, lang: lang };
    send(lastPayload);
  }
  function send(payload) {
    var btn = form && form.querySelector('.osend');
    if (btn) { btn.disabled = true; btn.textContent = t('o_sending'); }
    var ctrl = typeof AbortController === 'function' ? new AbortController() : null;
    var timer = setTimeout(function () { if (ctrl) ctrl.abort(); }, 20000);
    fetch('/api/order', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload), signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, body: j }; }); })
      .then(function (res) {
        clearTimeout(timer);
        if (res.status === 200 && res.body && res.body.ok === true && res.body.orderId) showOk(res.body.orderId);
        else if (res.status === 422 && res.body && res.body.field) { restore(btn); setErr('o-' + res.body.field, t('o_req')); }
        else showFail();
      })
      .catch(function () { clearTimeout(timer); showFail(); });
  }
  function restore(btn) { if (btn) { btn.disabled = false; btn.textContent = t('o_send'); } }
  function showOk(id) {
    dlg.innerHTML = '<div class="result" role="status"><div class="badge">' + icon('check') + '</div><h3>' + esc(t('o_ok_title')) + '</h3>' +
      '<p>' + esc(t('o_ok_text', { id: id })) + '</p><span class="oid">' + esc(id) + '</span>' +
      (addressText() ? '<p class="oaddr">' + icon('pin') + '<span><b>' + esc(t('o_ok_addr')) + ':</b> ' + esc(addressText()) + '</span></p>' : '') +
      '<div class="cta"><button class="btn btn-green" type="button" data-close>' + esc(t('o_close')) + '</button>' +
      '<a class="btn btn-outline" data-link="map" href="' + esc(mapHref()) + '" target="_blank" rel="noopener">' + icon('pin') + esc(t('c_map')) + '</a></div></div>';
    dlg.querySelector('[data-close]').addEventListener('click', function () { dlg.close(); });
  }
  function showFail() {
    var L = contactLinks(), alt = ['phone', 'telegram', 'whatsapp'].filter(function (k) { return L[k]; }).map(function (k) {
      return '<a class="btn btn-outline" href="' + esc(L[k].href) + '"' + (k === 'phone' ? '' : ' target="_blank" rel="noopener"') + '>' + icon(k) + esc(k === 'phone' ? L[k].text : k.charAt(0).toUpperCase() + k.slice(1)) + '</a>';
    }).join('');
    var k = lastPayload || {}, fp = product(k.productId) || current.p, sz = fp.sizes.filter(function (s) { return s.size === k.size; })[0];
    var waFull = L.whatsapp ? L.whatsapp.href + '?text=' + encodeURIComponent(t('wa_fail_msg', {
      brand: brand(fp.brand).name, model: fp.model, size: sz ? sizeLabel(sz) : (k.size || '—'), qty: k.qty || 1, name: k.name || '', phone: k.phone ? '+' + k.phone : '',
      city: k.city || '', address: k.address || '', note: k.message || '—' })) : '';
    alt = (waFull ? '<a class="btn btn-wa" data-wa-fallback href="' + esc(waFull) + '" target="_blank" rel="noopener">' + icon('whatsapp') + esc(t('o_wa_fail')) + '</a>' : '') + alt;
    dlg.innerHTML = '<div class="result bad" role="alert"><div class="badge">' + icon('alert') + '</div><h3>' + esc(t('o_err_title')) + '</h3>' +
      '<p>' + esc(t('o_err_text')) + '</p><div class="cta"><button class="btn btn-green" type="button" data-retry>' + esc(t('o_retry')) + '</button>' +
      '<button class="btn btn-outline" type="button" data-close>' + esc(t('o_close')) + '</button>' + alt + '</div></div>';
    dlg.querySelector('[data-close]').addEventListener('click', function () { dlg.close(); });
    dlg.querySelector('[data-retry]').addEventListener('click', function () {
      var keep = lastPayload; openOrder(current.p.id, keep.size);
      ['name', 'phone', 'city', 'address', 'message'].forEach(function (k) { if (fld(k)) fld(k).value = k === 'phone' ? '+' + keep.phone : keep[k]; });
      fld('qty').value = keep.qty;
    });
  }
  /* size buttons on product cards: tap = choose that size for ORDER and for the details page */
  function pickSize(btn) {
    var c = btn.closest('[data-card]'); if (!c) return;
    var p = product(c.getAttribute('data-card')), size = btn.getAttribute('data-pick'); if (!p) return;
    c.querySelectorAll('[data-pick]').forEach(function (x) { x.setAttribute('aria-checked', String(x === btn)); });
    var o = c.querySelector('[data-order]'); if (o) o.setAttribute('data-size', size);
    c.querySelectorAll('a.ph, h3 a, h4 a, [data-card-link]').forEach(function (a) { a.href = productUrl(p, size); });
  }
  document.addEventListener('click', function (e) {
    var pk = e.target.closest('[data-pick]');
    if (pk) { e.preventDefault(); pickSize(pk); return; }
    var b = e.target.closest('[data-order]');
    if (b) { e.preventDefault(); var q = b.getAttribute('data-qty-from'), qel = q && document.querySelector(q); openOrder(b.getAttribute('data-order'), b.getAttribute('data-size') || '', qel ? qel.value : b.getAttribute('data-qty')); }
  });

  window.KHB = {
    t: t, esc: esc, icon: icon, brand: brand, product: product, card: card, sizeButtons: sizeButtons, hasPhotos: hasPhotos, img: img, productUrl: productUrl,
    idx: idx, sizeLabel: sizeLabel, rim: rim, sortSizes: sortSizes, normSize: normSize, waOrderHref: waOrderHref, contactLinks: contactLinks, renderContacts: renderContacts, loadKg: loadKg, speedKmh: function (s) { return SPEED_KMH[s] || null; },
    fmtPrice: fmtPrice, minPrice: minPrice, priceText: priceText, marksHtml: marksHtml, stats: stats,
    lang: function () { return lang; }, onLang: function (fn) { listeners.push(fn); }, openOrder: openOrder,
    start: function () { initHeader(); setLang(lang); }
  };
})();
