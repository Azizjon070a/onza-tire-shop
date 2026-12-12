/* ONZA — product detail page (product.html?id=...) */
(function () {
  'use strict';
  var K = window.KHB, CAT = window.KHB_CATALOG;
  var esc = K.esc, t = K.t;
  var id = new URLSearchParams(location.search).get('id') || (location.pathname.match(/\/tires\/([^/]+)/) || [])[1];
  var p = K.product(id), cur = 0;
  var qSize = new URLSearchParams(location.search).get('size');
  var sel = p ? (K.sortSizes(p.sizes).filter(function (s) { return s.size === qSize; })[0] || K.sortSizes(p.sizes)[0] || null) : null;
  var qty = 4;

  function kindLabel(k) { return t('d_' + k); }
  function setMeta() {
    var b = K.brand(p.brand), name = b.name + ' ' + p.model;
    document.title = name + ' — ONZA';
    var sizes = p.sizes.map(K.sizeLabel).join(', ');
    var d = document.querySelector('meta[name=description]'); if (d) d.setAttribute('content', name + (sizes ? ': ' + sizes + '. ' : '. ') + t('d_delivery'));
    var ld = document.getElementById('ld');
    if (ld) ld.textContent = JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Product', name: name, brand: { '@type': 'Brand', name: b.name },
      image: p.photos.map(function (x) { return new URL(K.img(x.src), location.href).href; }),
      description: name + (sizes ? ' — ' + sizes : ''), sku: p.id
    });
  }
  function gallery() {
    var ph = p.photos;
    if (!ph.length) return '';
    return '<div class="gmain"><img id="gimg" src="' + esc(K.img(ph[0].src)) + '" alt="" width="1066" height="1600"><span class="cap" id="gcap">' + esc(kindLabel(ph[0].kind)) + '</span>' +
      (ph.length > 1 ? '<button class="gnav p" type="button" data-g="-1" aria-label="' + esc(t('d_prev')) + '">' + K.icon('back') + '</button><button class="gnav n" type="button" data-g="1" aria-label="' + esc(t('d_next')) + '">' + K.icon('arrow') + '</button>' : '') + '</div>' +
      (ph.length > 1 ? '<div class="thumbs">' + ph.map(function (x, i) { return '<button type="button" data-gi="' + i + '" aria-current="' + (i === 0) + '" aria-label="' + esc(kindLabel(x.kind) + ' ' + (i + 1)) + '"><img src="' + esc(K.img(x.src, true)) + '" alt="" loading="lazy"></button>'; }).join('') + '</div>' : '');
  }
  function show(i) {
    var ph = p.photos; if (!ph.length) return;
    cur = (i + ph.length) % ph.length;
    var im = document.getElementById('gimg'); im.style.opacity = .3;
    var n = new Image(); n.onload = function () { im.src = n.src; im.style.opacity = 1; }; n.src = K.img(ph[cur].src);
    document.getElementById('gcap').textContent = kindLabel(ph[cur].kind);
    document.querySelectorAll('[data-gi]').forEach(function (b) { b.setAttribute('aria-current', String(+b.getAttribute('data-gi') === cur)); });
  }
  function specHtml() {
    if (!sel) return '<p class="lead">' + esc(t('sizes_soon')) + '</p>';
    var s = sel, kg = K.loadKg(s.load), kmh = K.speedKmh(s.speed), tbc = t('idx_tbc');
    var rowsData = [
      [t('spec_size'), s.size],
      [t('spec_load'), s.load != null ? s.load + (kg ? ' — ' + t('idx_load', { v: kg }) : '') : tbc],
      [t('spec_speed'), s.speed ? s.speed + (kmh ? ' — ' + t('idx_speed', { v: kmh }) : '') : tbc],
      [t('spec_xl'), s.xl ? t('xl_value') : (s.load != null ? '—' : tbc)],
      [t('th_price'), typeof s.price === 'number' ? K.fmtPrice(s.price) : t('price_request')]
    ];
    if (s.note) rowsData.push(['', s.note]);
    return '<dl class="pspec">' + rowsData.map(function (r) { return '<div' + (r[0] ? '' : ' class="wide"') + '>' + (r[0] ? '<dt>' + esc(r[0]) + '</dt>' : '') + '<dd' + (r[1] === tbc ? ' class="tbc"' : '') + '>' + esc(r[1]) + '</dd></div>'; }).join('') + '</dl>';
  }
  function buyHtml() {
    var sizes = K.sortSizes(p.sizes);
    var wa = K.waOrderHref(p, sel, qty), L = K.contactLinks();
    return '<div class="buy">' +
      '<h2 class="ph2">' + esc(t('p_choose')) + ' <small>' + esc(t('p_sizes_count', { n: sizes.length })) + '</small></h2>' +
      '<div class="psizes" role="radiogroup" aria-label="' + esc(t('p_choose')) + '">' + sizes.map(function (s) {
        return '<button type="button" class="psz" role="radio" data-psize="' + esc(s.size) + '" aria-checked="' + (sel && s.size === sel.size) + '">' + esc(K.sizeLabel(s)) + '</button>';
      }).join('') + '</div>' +
      '<div id="pspec">' + specHtml() + '</div>' +
      '<div class="pbuy"><div class="field"><label for="p-qty">' + esc(t('p_qty')) + '</label><div class="qty"><button type="button" data-pq="-1" aria-label="−">−</button><input class="input" id="p-qty" type="number" inputmode="numeric" min="1" max="100" value="' + qty + '"><button type="button" data-pq="1" aria-label="+">+</button></div></div>' +
      '<button class="btn btn-green" type="button" id="p-order" data-order="' + esc(p.id) + '" data-size="' + esc(sel ? sel.size : '') + '" data-qty-from="#p-qty">' + esc(t('onza_order')) + '</button></div>' +
      '<div class="pacts">' + (wa ? '<a class="btn btn-wa" id="p-wa" data-link="whatsapp-order" href="' + esc(wa) + '" target="_blank" rel="noopener">' + K.icon('wa') + esc(t('p_wa')) + '</a>' : '') +
      (L.phone ? '<a class="btn btn-outline" data-link="phone" href="' + esc(L.phone.href) + '">' + K.icon('tel') + esc(t('p_call')) + '</a>' : '') + '</div>' +
      '<p class="pask">' + esc(t('p_ask')) + '</p><div class="pacts" data-contacts="social"></div>' +
      '</div>';
  }
  function refreshBuy() {
    document.getElementById('pspec').innerHTML = specHtml();
    var o = document.getElementById('p-order'); if (o) o.setAttribute('data-size', sel ? sel.size : '');
    var w = document.getElementById('p-wa'); if (w) w.href = K.waOrderHref(p, sel, qty);
    document.querySelectorAll('[data-psize]').forEach(function (b) { b.setAttribute('aria-checked', String(!!sel && b.getAttribute('data-psize') === sel.size)); });
    if (sel && history.replaceState) { var u = new URL(location.href); u.searchParams.set('size', sel.size); history.replaceState(null, '', u.pathname + u.search); }
  }
  function render() {
    var root = document.getElementById('product');
    if (!p) {
      root.innerHTML = '<div class="notfound"><h1>404</h1><p class="lead" style="margin-inline:auto">' + esc(t('empty')) + '</p><div class="cta" style="justify-content:center"><a class="btn btn-green" href="index.html#catalog">' + esc(t('d_back')) + '</a></div></div>';
      return;
    }
    var b = K.brand(p.brand);
    var related = CAT.products.filter(function (x) { return x.id !== p.id && K.hasPhotos(x); }).sort(function (a, c) { return (c.brand === p.brand) - (a.brand === p.brand); }).slice(0, 3);
    root.innerHTML = '<div class="ppage"><div class="wrap">' +
      '<nav class="crumbs" aria-label="Breadcrumb"><a href="index.html">' + esc(t('d_home')) + '</a><span>/</span><a href="index.html#catalog">' + esc(t('nav_catalog')) + '</a><span>/</span><span>' + esc(b.name + ' ' + p.model) + '</span></nav>' +
      (K.hasPhotos(p) ? '<div class="pgrid2"><div class="gallery">' + gallery() + '</div>' : '<div class="pgrid2 nogal">') +
      '<div class="pinfo"><span class="bname"><span class="dot" style="background:' + esc(b.color) + '"></span>' + esc(b.name) + (b.premium ? ' · ' + esc(t('premium')) : '') + '</span>' +
      '<h1>' + esc(b.name + ' ' + p.model) + '</h1>' +
      (b.slogan ? '<p class="lead" style="color:var(--green);font-weight:700;margin-top:0">' + esc(b.slogan) + '</p>' : '') +
      (p.marks && p.marks.length ? '<div class="marks">' + K.marksHtml(p) + '</div>' : '') +
      buyHtml() +
      '<div class="pnote">' + K.icon('truck') + '<span>' + esc(t('d_delivery')) + '</span></div>' +
      '<div class="cta"><a class="btn btn-outline" href="index.html#catalog">' + K.icon('back') + esc(t('d_back')) + '</a></div>' +
      '</div></div>' +
      '<section class="related"><div class="head"><h2>' + esc(t('d_other')) + '</h2></div><div class="pgrid">' + related.map(K.card).join('') + '</div></section>' +
      '</div></div>';
    root.querySelectorAll('[data-g]').forEach(function (bt) { bt.addEventListener('click', function () { show(cur + +bt.getAttribute('data-g')); }); });
    root.querySelectorAll('[data-gi]').forEach(function (bt) { bt.addEventListener('click', function () { show(+bt.getAttribute('data-gi')); }); });
    root.querySelectorAll('[data-psize]').forEach(function (bt) { bt.addEventListener('click', function () { var v = bt.getAttribute('data-psize'); sel = p.sizes.filter(function (s) { return s.size === v; })[0] || sel; refreshBuy(); }); });
    var qi = document.getElementById('p-qty');
    function setQty(v) { qty = Math.max(1, Math.min(100, parseInt(v, 10) || 1)); qi.value = qty; refreshBuy(); }
    if (qi) {
      qi.addEventListener('change', function () { setQty(qi.value); });
      root.querySelectorAll('[data-pq]').forEach(function (bt) { bt.addEventListener('click', function () { setQty(qty + +bt.getAttribute('data-pq')); }); });
    }
    K.renderContacts();
    show(cur);
    setMeta();
  }
  document.addEventListener('keydown', function (e) {
    if (!p || document.querySelector('dialog[open]')) return;
    if (e.key === 'ArrowRight') show(cur + 1); else if (e.key === 'ArrowLeft') show(cur - 1);
  });
  document.addEventListener('DOMContentLoaded', function () { K.onLang(render); K.start(); var y = document.getElementById('yr'); if (y) y.textContent = new Date().getFullYear(); });
})();
