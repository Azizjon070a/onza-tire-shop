/*
  ONZA — tire catalog. Edit this file to add or change tires.

  Where the sizes come from:
    Every size: the company's official catalog sent by the owner on 25 Nov 2026 (142 model-size combinations).
      ONZA Y777 has 13 sizes (incl. 215/65R16); NEWMAX N700 has 18 sizes.
      TESCHE Off-Road has 7 separate models (line: 'offroad').
    Load/speed indexes: copied from the labels in the product photos (only where a photo shows them).
  A size without load/speed index shows "to be confirmed" on the site. Add them when known:
      { size: '195/60R15', load: 88, speed: 'H', price: null }

  Prices: put the price in so'm as a number, e.g.  price: 1250000
          leave  price: null  to show "Price on request".

  photos: file names inside images/tires/ (large) and images/tires/thumbs/ (small).
          kind = front | label | tread | side | car   (used for the photo caption)
  marks:  4season, allseason, ms, sl, ev, offroad, rwl  (small badges, translated in assets/js/i18n.js)
  load:   a number (105) or a dual index for LT tires ('106/103')
  line:   'offroad' = TESCHE Off-Road models (shown together in their own block)
  A product with  photos: []  gets no card in the catalog grid (no empty image); its sizes stay orderable.
*/
(function (root) {
  var CATALOG = {
    brands: [
      { id: 'onza',    name: 'ONZA',    color: '#3aa45a', premium: true, slogan: 'Sifatli va yumshoq' },
      { id: 'newmax',  name: 'NEWMAX',  color: '#1f5fb8' },
      { id: 'ornate',  name: 'ORNATE',  color: '#76b843' },
      { id: 'hantek',  name: 'HANTEK',  color: '#e2381d' },
      { id: 'zeromax', name: 'ZEROMAX', color: '#d9c21c' },
      { id: 'vinera',  name: 'VINERA',  color: '#f0a91b' },
      { id: 'tesche',  name: 'TESCHE',  color: '#22aec9' }
    ],

    products: [
      {
        id: 'onza-y777', brand: 'onza', model: 'Y777', marks: ['4season', 'ms'],
        photos: [
          { src: 'onza/onza-y777-stack-1.jpg', kind: 'front' },
          { src: 'onza/onza-y777-stack-close-1.jpg', kind: 'label' },
          { src: 'onza/onza-y777-tread-2.jpg', kind: 'tread' },
          { src: 'onza/onza-y777-tread-3.jpg', kind: 'tread' }
        ],
        sizes: [
          { size: '165/70R13', price: null },
          { size: '175/70R13', price: null },
          { size: '185/65R14', price: null },
          { size: '185/70R13', price: null },
          { size: '185/70R14', price: null },
          { size: '195/60R15', price: null },
          { size: '195/65R15', price: null },
          { size: '205/60R16', price: null },
          { size: '205/65R15', price: null },
          { size: '205/70R14', price: null },
          { size: '225/60R17', price: null },
          { size: '235/55R19', load: 105, speed: 'W', xl: true, price: null },
          { size: '215/65R16', price: null }
        ]
      },
      {
        id: 'newmax-n700', brand: 'newmax', model: 'N700', marks: [],
        photos: [
          { src: 'newmax/newmax-n700-stack-1.jpg', kind: 'front' },
          { src: 'newmax/newmax-n700-stack-close-1.jpg', kind: 'label' },
          { src: 'newmax/newmax-n700-tread-1.jpg', kind: 'tread' }
        ],
        sizes: [
          { size: '165/70R13', price: null },
          { size: '175/70R12', price: null },
          { size: '175/70R13', price: null },
          { size: '185/65R14', price: null },
          { size: '185/70R13', price: null },
          { size: '185/70R14', price: null },
          { size: '195/60R15', price: null },
          { size: '195/65R15', price: null },
          { size: '205/60R16', price: null },
          { size: '205/65R15', price: null },
          { size: '205/70R14', price: null },
          { size: '215/60R16', price: null },
          { size: '215/65R16', price: null },
          { size: '225/60R17', price: null },
          { size: '235/55R19', load: 105, speed: 'V', price: null },
          { size: '235/60R18', price: null },
          { size: '245/60R18', load: 105, speed: 'H', price: null },
          { size: '275/55R20', price: null }
        ]
      },
      {
        id: 'ornate-t777', brand: 'ornate', model: 'T777', marks: ['ms', 'sl'],
        photos: [
          { src: 'ornate/ornate-t777-stack-1.jpg', kind: 'front' },
          { src: 'ornate/ornate-t777-stack-close-1.jpg', kind: 'label' },
          { src: 'ornate/ornate-t777-tread-1.jpg', kind: 'tread' }
        ],
        sizes: [
          { size: '175/70R12', price: null },
          { size: '175/70R13', price: null },
          { size: '185/65R14', price: null },
          { size: '185/70R14', price: null },
          { size: '195/60R15', price: null },
          { size: '195/65R15', price: null },
          { size: '205/60R16', load: 92, speed: 'H', price: null },
          { size: '205/65R15', price: null },
          { size: '205/70R14', price: null }
        ]
      },
      {
        id: 'hantek-energy-716', brand: 'hantek', model: 'Energy-716', marks: [],
        photos: [
          { src: 'hantek/hantek-energy-716-stack-1.jpg', kind: 'front' },
          { src: 'hantek/hantek-energy-716-stack-close-1.jpg', kind: 'label' },
          { src: 'hantek/hantek-energy-716-tread-1.jpg', kind: 'tread' },
          { src: 'hantek/hantek-energy-716-tread-2.jpg', kind: 'tread' }
        ],
        sizes: [
          { size: '175/70R12', price: null },
          { size: '175/70R13', price: null },
          { size: '185/65R14', price: null },
          { size: '185/70R13', price: null },
          { size: '185/70R14', price: null },
          { size: '195/60R15', price: null },
          { size: '195/65R15', load: 91, speed: 'H', price: null },
          { size: '205/65R15', price: null },
          { size: '205/70R14', price: null },
          { size: '225/60R17', price: null }
        ]
      },
      {
        id: 'zeromax-z007', brand: 'zeromax', model: 'Z007', marks: [],
        photos: [
          { src: 'zeromax/zeromax-z007-stack-1.jpg', kind: 'front' },
          { src: 'zeromax/zeromax-z007-stack-close-2.jpg', kind: 'front' },
          { src: 'zeromax/zeromax-z007-stack-close-1.jpg', kind: 'label' },
          { src: 'zeromax/zeromax-z007-tread-1.jpg', kind: 'tread' }
        ],
        sizes: [
          { size: '165/70R13', price: null },
          { size: '175/70R12', price: null },
          { size: '175/70R13', price: null },
          { size: '185/70R13', price: null },
          { size: '185/70R14', price: null },
          { size: '195/60R15', price: null },
          { size: '195/65R15', price: null },
          { size: '205/65R15', load: 94, speed: 'H', price: null },
          { size: '205/70R14', price: null }
        ]
      },
      {
        id: 'vinera-v07', brand: 'vinera', model: 'V07', marks: [],
        photos: [
          { src: 'vinera/vinera-v07-stack-1.jpg', kind: 'front' },
          { src: 'vinera/vinera-v07-stack-close-2.jpg', kind: 'front' },
          { src: 'vinera/vinera-v07-stack-close-1.jpg', kind: 'label' },
          { src: 'vinera/vinera-v07-tread-1.jpg', kind: 'tread' }
        ],
        sizes: [
          { size: '165/70R13', price: null },
          { size: '175/70R12', price: null },
          { size: '175/70R13', price: null },
          { size: '185/65R14', price: null },
          { size: '185/70R13', price: null },
          { size: '185/70R14', price: null },
          { size: '195/60R15', price: null },
          { size: '195/65R15', price: null },
          { size: '205/65R15', price: null },
          { size: '205/70R14', price: null },
          { size: '225/60R17', load: 99, speed: 'H', price: null }
        ]
      },
      {
        id: 'tesche-neo-force', brand: 'tesche', model: 'Neo Force F111', marks: [],
        photos: [
          { src: 'tesche/tesche-neo-force-stack-1.jpg', kind: 'front' },
          { src: 'tesche/tesche-neo-force-side-1.jpg', kind: 'side' },
          { src: 'tesche/tesche-neo-force-tread-1.jpg', kind: 'tread' },
          { src: 'tesche/tesche-neo-force-stack-close-2.jpg', kind: 'label' }
        ],
        sizes: [
          { size: '175/70R12', price: null },
          { size: '175/70R13', price: null },
          { size: '185/70R14', price: null },
          { size: '195/65R15', price: null },
          { size: '205/65R15', price: null },
          { size: '205/70R14', price: null },
          { size: '215/55R17', price: null },
          { size: '225/60R17', load: 99, speed: 'H', price: null },
          { size: '235/55R18', price: null },
          { size: '235/55R19', price: null },
          { size: '235/60R18', load: 107, speed: 'V', xl: true, note: 'RWL · Treadwear 620 · Traction A · Temperature A', price: null },
          { size: '255/50R20', price: null },
          { size: '265/45R21', price: null }
        ]
      },
      {
        id: 'tesche-neo-legend-sport-as', brand: 'tesche', model: 'Neo Legend NEO', marks: ['allseason', 'ev'],
        photos: [
          { src: 'tesche/tesche-neo-legend-stack-1.jpg', kind: 'front' },
          { src: 'tesche/tesche-neo-legend-front-1.jpg', kind: 'front' },
          { src: 'tesche/tesche-neo-legend-stack-close-1.jpg', kind: 'label' }
        ],
        sizes: [
          { size: '205/60R16', price: null },
          { size: '215/60R17', price: null },
          { size: '215/65R16', price: null },
          { size: '215/70R16', price: null },
          { size: '225/60R18', price: null },
          { size: '225/65R17', price: null },
          { size: '235/55R19', price: null },
          { size: '235/60R18', price: null },
          { size: '235/65R17', price: null },
          { size: '245/60R18', price: null },
          { size: '265/60R18', price: null },
          { size: '265/65R17', price: null },
          { size: '265/65R18', price: null },
          { size: '265/70R17', price: null },
          { size: '275/50R22', load: 115, speed: 'W', xl: true, note: 'Treadwear 700 · Traction A · Temperature A', price: null },
          { size: '275/60R20', price: null },
          { size: 'LT245/75R16', price: null },
          { size: 'LT245/75R17', price: null }
        ]
      },
      {
        id: 'tesche-ridge-blade-xt', brand: 'tesche', model: 'Blade X/T', line: 'offroad', marks: ['offroad', 'rwl'],
        photos: [
          { src: 'tesche/tesche-ridge-blade-xt-stack-1.jpg', kind: 'front' },
          { src: 'tesche/tesche-ridge-blade-xt-label-1.jpg', kind: 'label' },
          { src: 'tesche/tesche-ridge-blade-xt-tread-1.jpg', kind: 'tread' },
          { src: 'tesche/tesche-ridge-blade-xt-stack-close-1.jpg', kind: 'front' }
        ],
        sizes: [
          { size: '31X10.50R15LT', price: null },
          { size: '35X12.50R18LT', price: null },
          { size: '35X12.50R20LT', price: null },
          { size: 'LT215/70R16', load: '106/103', speed: 'Q', note: '8 P.R. · Load range D', price: null },
          { size: 'LT215/75R15', price: null },
          { size: 'LT235/75R15', price: null },
          { size: 'LT235/85R16', price: null },
          { size: 'LT245/70R16', price: null },
          { size: 'LT265/60R18', price: null },
          { size: 'LT265/70R16', price: null },
          { size: 'LT265/75R16', price: null },
          { size: 'LT275/55R20', price: null },
          { size: 'LT275/60R20', price: null },
          { size: 'LT275/65R18', price: null },
          { size: 'LT285/55R20', price: null },
          { size: 'LT285/60R18', price: null },
          { size: 'LT285/70R17', price: null },
          { size: 'LT285/75R16', price: null },
          { size: 'LT315/70R17', price: null }
        ]
      },
      {
        id: 'tesche-blade-xt-2', brand: 'tesche', model: 'Blade X/T-2', line: 'offroad', marks: ['offroad'],
        photos: [],
        sizes: [
          { size: 'LT265/65R17', price: null },
          { size: 'LT265/70R17', price: null }
        ]
      },
      {
        id: 'tesche-blade-xt-3', brand: 'tesche', model: 'Blade X/T-3', line: 'offroad', marks: ['offroad'],
        photos: [],
        sizes: [
          { size: '35X12.50R18LT', price: null },
          { size: 'LT265/65R17', price: null },
          { size: 'LT265/70R17', price: null },
          { size: 'LT285/60R18', price: null }
        ]
      },
      {
        id: 'tesche-blade-xrt', brand: 'tesche', model: 'Blade X/RT', line: 'offroad', marks: ['offroad'],
        photos: [],
        sizes: [
          { size: 'LT265/60R18', price: null },
          { size: 'LT265/65R18', price: null }
        ]
      },
      {
        id: 'tesche-blade-xt-pro', brand: 'tesche', model: 'Blade X/T Pro', line: 'offroad', marks: ['offroad'],
        photos: [],
        sizes: [
          { size: 'LT225/70R16', price: null },
          { size: 'LT245/55R19', price: null },
          { size: 'LT245/75R16', price: null },
          { size: 'LT255/60R19', price: null },
          { size: 'LT275/65R17', price: null },
          { size: 'LT275/70R16', price: null },
          { size: 'LT275/70R17', price: null }
        ]
      },
      {
        id: 'tesche-ridge-blade-xmt', brand: 'tesche', model: 'Blade X/MT', line: 'offroad', marks: ['offroad', 'rwl'],
        photos: [
          { src: 'tesche/tesche-ridge-blade-xmt-stack-1.jpg', kind: 'front' },
          { src: 'tesche/tesche-ridge-blade-xmt-label-1.jpg', kind: 'label' }
        ],
        sizes: [
          { size: 'LT265/60R18', load: '121/118', speed: 'Q', note: '12 P.R. · P.O.R. (Professional Off Road)', price: null }
        ]
      },
      {
        id: 'tesche-blade-xt-pro-3', brand: 'tesche', model: 'Blade X/T Pro-3', line: 'offroad', marks: ['offroad'],
        photos: [],
        sizes: [
          { size: '215/75R16C', price: null },
          { size: '255/70R15C', price: null },
          { size: 'LT215/60R17', price: null },
          { size: 'LT235/65R17', price: null },
          { size: 'LT235/65R18', price: null },
          { size: 'LT275/50R22', price: null }
        ]
      }
    ]
  };

  if (typeof module !== 'undefined' && module.exports) module.exports = CATALOG;
  else root.KHB_CATALOG = CATALOG;
})(this);
