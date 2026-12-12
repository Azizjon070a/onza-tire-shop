/* ONZA — sitemap.xml for Google, built from the catalog on the current domain */
'use strict';
const CATALOG = require('../data/products.js');

module.exports = function handler(req, res) {
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || '').replace(/[^a-z0-9.:-]/gi, '');
  const base = `https://${host}`;
  const urls = [`${base}/`].concat(CATALOG.products.map((p) => `${base}/product?id=${encodeURIComponent(p.id)}`));
  const xml = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    urls.map((u) => `  <url><loc>${u.replace(/&/g, '&amp;')}</loc></url>`).join('\n') + '\n</urlset>\n';
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.setHeader('Cache-Control', 'public, max-age=3600');
  res.statusCode = 200;
  res.end(xml);
};
