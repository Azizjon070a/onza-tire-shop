/* ONZA — home page: brands, ONZA, catalog with filters, sizes, network map */
(function () {
  'use strict';
  var K = window.KHB, CAT = window.KHB_CATALOG, I18N = window.KHB_I18N;
  var $ = function (s) { return document.querySelector(s); };
  var esc = K.esc, t = K.t;
  var REGIONS = ['tash_c', 'tash_r', 'sam', 'bux', 'nav', 'qash', 'surx', 'jiz', 'sir', 'far', 'and', 'nam', 'xor', 'qq'];
  var EMPTY = { q: '', brand: 'all', model: '', size: '', min: '', max: '' };
  var state = Object.assign({}, EMPTY);

  function allSizes() {
    var m = {};
    CAT.products.forEach(function (p) { p.sizes.forEach(function (s) { m[s.size] = { size: s.size }; }); });
    return K.sortSizes(Object.keys(m).map(function (k) { return m[k]; })).map(function (x) { return x.size; });
  }

  /* stats */
  function renderStats() {
    var s = K.stats();
    $('#stats').innerHTML = [[s.brands, 'stat_brands'], [s.models, 'stat_models'], [s.sizes, 'stat_sizes'], [REGIONS.length, 'stat_regions']]
      .map(function (x) { return '<div><b>' + x[0] + '</b><span>' + esc(t(x[1])) + '</span></div>'; }).join('');
    var others = CAT.brands.filter(function (b) { return !b.premium; }).map(function (b) { return b.name; });
    var list = others.slice(0, -1).join(', ') + (others.length > 1 ? (K.lang() === 'en' ? ' and ' : K.lang() === 'ru' ? ' и ' : ' va ') : '') + others.slice(-1);
    $('#about-p1').textContent = t('about_p1', { brands: list });
    $('#about-brands').textContent = s.brands;
  }

  /* brands */
  function renderBrands() {
    $('#bgrid').innerHTML = CAT.brands.map(function (b) {
      var ps = CAT.products.filter(function (p) { return p.brand === b.id; });
      var n = ps.reduce(function (a, p) { return a + p.sizes.length; }, 0);
      return '<a class="brand' + (b.premium ? ' premium' : '') + '" href="#catalog" data-brand="' + esc(b.id) + '">' +
        '<span class="dot" style="background:' + esc(b.color) + '"></span>' + K.icon('arrow', 'go') +
        (b.premium ? '<span class="tag">' + esc(t('premium')) + '</span>' : '') +
        '<b>' + esc(b.name) + '</b><small>' + esc(t('brand_models', { n: ps.length })) + ' · ' + esc(t('brand_sizes', { n: n })) + '</small></a>';
    }).join('');
  }

  /* ONZA */
  function renderOnza() {
    var ps = CAT.products.filter(function (x) { return K.brand(x.brand).premium; }); if (!ps.length) return;
    var p = ps[0], first = K.sortSizes(p.sizes)[0] || {};
    var all = [], rims = [];
    ps.forEach(function (x) { x.sizes.forEach(function (s) { all.push(s); rims.push(K.rim(s.size)); }); });
    var tr = t('onza_slogan_tr'); $('#onza-tr').textContent = tr; $('#onza-tr').hidden = !tr;
    var specs = [
      ['onza_models', ps.map(function (x) { return x.model; }).join(' · ')],
      ['onza_count', String(all.length)],
      ['onza_rims', rims.length ? 'R' + Math.min.apply(null, rims) + ' – R' + Math.max.apply(null, rims) : '—']
    ];
    ps.forEach(function (x) { if (x.marks && x.marks.length) specs.push(['spec_season', x.model + ': ' + x.marks.map(function (m) { return t('m_' + m); }).join(' · ')]); });
    $('#onza-specs').innerHTML = specs.map(function (r) { return '<div><dt>' + esc(t(r[0])) + '</dt><dd>' + esc(r[1]) + '</dd></div>'; }).join('');
    $('#onza-sizes').innerHTML = ps.map(function (x) {
      var list = K.sortSizes(x.sizes);
      return '<div class="ozm"><h3><a href="' + K.productUrl(x) + '">' + esc(t('onza_sizes_of', { model: 'ONZA ' + x.model, n: list.length })) + '</a></h3><div class="ozs">' +
        list.map(function (s) { return '<a href="' + K.productUrl(x, s.size) + '" data-onza-size="' + esc(x.id + '|' + s.size) + '">' + esc(K.sizeLabel(s)) + '</a>'; }).join('') + '</div></div>';
    }).join('');
    $('#onza-more').href = K.productUrl(p); $('#onza-more').textContent = t('onza_cta', { model: p.model });
    $('#onza-order').setAttribute('data-order', p.id); $('#onza-order').setAttribute('data-size', first.size || '');
  }

  /* catalog */
  function renderFilters() {
    var sel = $('#f-size'), keep = state.size;
    sel.innerHTML = '<option value="">' + esc(t('f_all_sizes')) + '</option>' + allSizes().map(function (s) { return '<option value="' + esc(s) + '"' + (s === keep ? ' selected' : '') + '>' + esc(s) + '</option>'; }).join('');
    var models = CAT.products.filter(function (p) { return state.brand === 'all' || p.brand === state.brand; });
    if (state.model && !models.some(function (p) { return p.id === state.model; })) state.model = '';
    $('#f-model').innerHTML = '<option value="">' + esc(t('f_all_models')) + '</option>' + models.map(function (p) { return '<option value="' + esc(p.id) + '"' + (p.id === state.model ? ' selected' : '') + '>' + esc(K.brand(p.brand).name + ' ' + p.model) + '</option>'; }).join('');
    $('#chips').innerHTML = [{ id: 'all', name: t('f_all') }].concat(CAT.brands).map(function (b) {
      return '<button type="button" class="chip" data-chip="' + esc(b.id) + '" aria-pressed="' + (state.brand === b.id) + '">' + (b.color ? '<span class="dot" style="background:' + esc(b.color) + '"></span>' : '') + esc(b.name) + '</button>';
    }).join('');
    var hasPrice = CAT.products.some(function (p) { return K.minPrice(p) !== null; });
    ['#f-min', '#f-max'].forEach(function (id) { $(id).disabled = !hasPrice; $(id).title = hasPrice ? '' : t('price_request'); });
  }
  /* search: "195/65R15", "195 65 15", "1956515", "n700", "onza" all work */
  function sizeHit(p) {
    if (state.size) return state.size;
    var q = K.normSize(state.q), d = q.replace(/\D/g, '');
    if (!q) return '';
    var s = K.sortSizes(p.sizes).filter(function (x) {
      var n = K.normSize(x.size + K.idx(x));
      return n.indexOf(q) > -1 || (d.length >= 5 && d === q && n.replace(/\D/g, '').indexOf(d) > -1);
    })[0];
    return s ? s.size : '';
  }
  function matches(p) {
    var b = K.brand(p.brand);
    if (state.brand !== 'all' && p.brand !== state.brand) return false;
    if (state.model && p.id !== state.model) return false;
    if (state.size && !p.sizes.some(function (s) { return s.size === state.size; })) return false;
    var q = K.normSize(state.q);
    if (q && K.normSize(b.name + p.model).indexOf(q) < 0 && K.normSize(p.model).indexOf(q) < 0 && !sizeHit(p)) return false;
    var min = parseFloat(state.min), max = parseFloat(state.max);
    if (!isNaN(min) || !isNaN(max)) {
      var ok = p.sizes.some(function (s) { return typeof s.price === 'number' && (isNaN(min) || s.price >= min) && (isNaN(max) || s.price <= max); });
      if (!ok) return false;
    }
    return true;
  }
  /* TESCHE Off-Road: all 7 models, each with its own sizes underneath (models without photos get no image slot) */
  function offroadHtml(list) {
    if (!list.length) return '';
    var tb = K.brand('tesche'), all = CAT.products.filter(function (p) { return p.line === 'offroad'; });
    var n = all.reduce(function (a, p) { return a + p.sizes.length; }, 0);
    return '<div class="orhead"><span class="bname"><span class="dot" style="background:' + esc(tb.color) + '"></span>' + esc(tb.name) + '</span>' +
      '<h3>' + esc(t('or_title')) + '</h3><p>' + esc(t('or_text')) + ' <b>' + esc(t('brand_models', { n: all.length }) + ' · ' + t('brand_sizes', { n: n })) + '</b></p></div>' +
      '<div class="orgrid">' + list.map(function (p) {
        var hit = sizeHit(p), url = K.productUrl(p, hit);
        return '<article class="orm' + (p.sizes.length > 10 ? ' wide' : '') + '" data-card="' + esc(p.id) + '"><h4><a href="' + url + '">' + esc(tb.name + ' ' + p.model) + '</a><span class="nsz">' + esc(t('p_sizes_count', { n: p.sizes.length })) + '</span></h4>' +
          K.sizeButtons(p, hit) +
          '<div class="acts"><a class="btn btn-outline btn-sm" data-card-link href="' + url + '">' + esc(t('card_details')) + '</a>' +
          '<button class="btn btn-green btn-sm" type="button" data-order="' + esc(p.id) + '"' + (hit ? ' data-size="' + esc(hit) + '"' : '') + '>' + esc(t('card_order')) + '</button></div></article>';
      }).join('') + '</div>';
  }
  function renderCatalog() {
    var found = CAT.products.filter(matches);
    var list = found.filter(K.hasPhotos), off = found.filter(function (p) { return p.line === 'offroad'; });
    $('#count').textContent = t('results', { n: found.length });
    $('#pgrid').innerHTML = list.length ? list.map(function (p) { return K.card(p, { size: sizeHit(p) }); }).join('') : (off.length ? '' : '<div class="empty">' + esc(t('empty')) + '</div>');
    $('#pgrid').style.display = list.length ? '' : (off.length ? 'none' : 'block');
    $('#offroad').innerHTML = offroadHtml(off); $('#offroad').hidden = !off.length;
  }
  function toCatalog() { $('#catalog').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); }
  function bindFilters() {
    $('#f-q').addEventListener('input', function (e) { state.q = e.target.value; renderCatalog(); });
    $('#f-size').addEventListener('change', function (e) { state.size = e.target.value; renderCatalog(); });
    $('#f-model').addEventListener('change', function (e) { state.model = e.target.value; renderCatalog(); });
    $('#f-min').addEventListener('input', function (e) { state.min = e.target.value; renderCatalog(); });
    $('#f-max').addEventListener('input', function (e) { state.max = e.target.value; renderCatalog(); });
    $('#chips').addEventListener('click', function (e) {
      var c = e.target.closest('[data-chip]'); if (!c) return;
      state.brand = c.getAttribute('data-chip'); state.model = '';
      renderFilters(); renderCatalog();
    });
    $('#f-reset').addEventListener('click', function () {
      state = Object.assign({}, EMPTY);
      $('#f-q').value = ''; $('#f-min').value = ''; $('#f-max').value = '';
      renderFilters(); renderCatalog();
    });
    document.addEventListener('click', function (e) {
      var b = e.target.closest('[data-brand]'); if (!b) return;
      e.preventDefault();
      state = Object.assign({}, EMPTY, { brand: b.getAttribute('data-brand') }); $('#f-q').value = '';
      renderFilters(); renderCatalog(); toCatalog();
    });
    document.addEventListener('click', function (e) {
      var s = e.target.closest('[data-pick-size]'); if (!s) return;
      state = Object.assign({}, EMPTY, { size: s.getAttribute('data-pick-size') }); $('#f-q').value = '';
      renderFilters(); renderCatalog(); toCatalog();
    });
  }

  /* sizes */
  function renderSizes() {
    var groups = {};
    CAT.products.forEach(function (p) { p.sizes.forEach(function (s) { var r = K.rim(s.size); (groups[r] = groups[r] || []).push({ p: p, s: s }); }); });
    var rims = Object.keys(groups).map(Number).sort(function (a, b) { return a - b; });
    $('#rims').innerHTML = rims.map(function (r) {
      var list = groups[r], order = K.sortSizes(list.map(function (x) { return x.s; }));
      list.sort(function (a, b) { return order.indexOf(a.s) - order.indexOf(b.s) || a.p.brand.localeCompare(b.p.brand); });
      var rows = list.map(function (x) {
        var b = K.brand(x.p.brand), ix = K.idx(x.s);
        return '<tr><td class="n"><button type="button" class="szbtn" data-pick-size="' + esc(x.s.size) + '">' + esc(x.s.size) + '</button></td>' +
          '<td><a href="' + K.productUrl(x.p, x.s.size) + '">' + esc(b.name + ' ' + x.p.model) + '</a></td>' +
          '<td class="n' + (ix ? '' : ' tbc') + '">' + esc(ix || t('idx_tbc')) + '</td>' +
          '<td>' + esc(typeof x.s.price === 'number' ? K.fmtPrice(x.s.price) : t('price_request')) + '</td>' +
          '<td><button class="btn btn-outline btn-sm" type="button" data-order="' + esc(x.p.id) + '" data-size="' + esc(x.s.size) + '">' + esc(t('card_order')) + '</button></td></tr>';
      }).join('');
      return '<div class="rim"><h3>R' + r + '<small>' + esc(t('p_sizes_count', { n: list.length })) + '</small></h3><table class="stbl"><thead><tr><th>' + esc(t('th_size')) + '</th><th>' + esc(t('th_model')) + '</th><th>' + esc(t('th_index')) + '</th><th>' + esc(t('th_price')) + '</th><th><span class="sr-only">' + esc(t('th_order')) + '</span></th></tr></thead><tbody>' + rows + '</tbody></table></div>';
    }).join('');
  }

  /* network */
  function regionName(k) { return (I18N[K.lang()].regions || I18N.uz.regions)[k]; }
  function renderRegions() {
    $('#regions').innerHTML = REGIONS.map(function (k) { return '<li' + (k === 'sam' ? ' class="hub"' : '') + '>' + esc(regionName(k)) + '</li>'; }).join('');
    draw();
  }
  var fig = null;
  function draw() {
    if (!fig) return;
    var W = fig.clientWidth, H = fig.clientHeight, svg = fig.querySelector('svg');
    var cx = W / 2, cy = H / 2, small = W < 520;
    var others = REGIONS.filter(function (k) { return k !== 'sam'; });
    var rx = Math.max(60, W / 2 - (small ? 34 : 110)), ry = Math.max(60, H / 2 - 44);
    var s = '';
    others.forEach(function (k, i) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / others.length, x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
      s += '<line class="route" x1="' + cx.toFixed(1) + '" y1="' + cy.toFixed(1) + '" x2="' + x.toFixed(1) + '" y2="' + y.toFixed(1) + '"/>';
      s += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="6" fill="#fff" stroke="#17945a" stroke-width="2.5"/>';
      if (!small) {
        var c = Math.cos(a), anchor = Math.abs(c) < .2 ? 'middle' : c > 0 ? 'start' : 'end';
        var tx = x + (anchor === 'middle' ? 0 : c > 0 ? 12 : -12), ty = y + (anchor === 'middle' ? (Math.sin(a) > 0 ? 24 : -14) : 5);
        s += '<text x="' + tx.toFixed(1) + '" y="' + ty.toFixed(1) + '" text-anchor="' + anchor + '">' + esc(regionName(k)) + '</text>';
      }
    });
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (small ? 40 : 54) + '" fill="#0f6b3f"/><circle cx="' + cx + '" cy="' + cy + '" r="' + (small ? 50 : 66) + '" fill="none" stroke="#0f6b3f" stroke-opacity=".25" stroke-width="8"/>';
    s += '<text class="hubtext" x="' + cx + '" y="' + (cy + 5) + '" text-anchor="middle">' + esc(regionName('sam')) + '</text>';
    svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.innerHTML = s;
  }

  function renderAll() { renderStats(); renderBrands(); renderOnza(); renderFilters(); renderCatalog(); renderSizes(); renderRegions(); }

  document.addEventListener('DOMContentLoaded', function () {
    fig = $('#netfig');
    if (fig && 'ResizeObserver' in window) { var ro = new ResizeObserver(draw); ro.observe(fig); }
    var qb = new URLSearchParams(location.search).get('brand');
    if (qb && CAT.brands.some(function (b) { return b.id === qb; })) state.brand = qb;
    var qs = new URLSearchParams(location.search).get('size');
    if (qs) state.size = qs;
    bindFilters();
    K.onLang(renderAll);
    K.start();
    var y = $('#yr'); if (y) y.textContent = new Date().getFullYear();
  });
})();
