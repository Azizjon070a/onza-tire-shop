/*
  ONZA — company contacts used everywhere on the site (header, contact section, footer,
  product pages, floating buttons). Change them here only.
*/
(function (root) {
  var SITE = {
    company: 'ONZA',

    phone: '+998 88 891 11 10',      // shown on the site; the call link is built from the digits
    whatsapp: '+998 88 891 11 10',   // → https://wa.me/998888911110
    telegram: 'SHAV070',             // customer chat → https://t.me/SHAV070 (NOT the order group)
    instagram: 'onza.uzbekistan',    // → https://www.instagram.com/onza.uzbekistan/
    email: '',

    // ONZA store address (confirmed by the owner, Nov 2026) — shown in the contact section, footer and order confirmation.
    address: {
      uz: 'Yangi zapchast bozori, 3-sektor, 13-doʻkon, Samarqand shahri, Oʻzbekiston',
      ru: 'Новый рынок автозапчастей (Yangi zapchast bozori), 3-й сектор, магазин 13, г. Самарканд, Узбекистан',
      en: 'New Auto Parts Market, Sector 3, Shop 13, Samarkand, Uzbekistan'
    },

    // Google Maps pin of the ONZA store — every "View on map" button opens this link.
    mapLink: 'https://maps.app.goo.gl/mrZGpt4zakw6s1Ki9',
    mapQuery: 'Samarkand, Uzbekistan'
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = SITE;
  else root.KHB_SITE = SITE;
})(this);
