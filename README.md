# ONZA — website (v2)

Tire distribution website: Uzbek (main), Russian, English. Catalog with search and filters, a page for every tire with photo gallery, size choice and quantity, orders that arrive in your Telegram admin group, and WhatsApp ordering.

Not deployed yet — publish on Vercel only after approval.

---

## 1. Completed features (all tested)

| Area | What works |
|---|---|
| Brands | Exactly 7: ONZA, NEWMAX, ORNATE, HANTEK, ZEROMAX, VINERA, TESCHE. RouteWay removed everywhere (data, photos, filters, search, sitemap) |
| Sizes | 142 model-size options (69 different sizes), entered exactly from the owner's official catalog; every size is a button on the card, nothing hidden |
| Off-Road | TESCHE Off-Road block: 7 models, each with its own sizes underneath |
| Search | By size in any form: `195/65R15`, `195 65 R15`, `1956515`; by model: `N700`, `Y777`; matching size is highlighted on the card |
| Filters | Brand, model, size, price (price filter turns on automatically once prices are entered) |
| Size table | Every size grouped by rim (R12–R22); click a size → catalog shows every model with that size |
| Tire page | Photo gallery (2–4 photos, no duplicates), size buttons, load/speed/XL per size, price or "price on request", quantity, ORDER, WhatsApp order, call, Telegram, Instagram |
| Order form | Name, phone, brand + model, size, quantity, city, address, message; checks every field; order number like `ONZA-261124-CVGA` |
| Telegram | Order is sent to the admin group from the server; customer sees "order received" only after Telegram confirms; otherwise "order not sent" + contacts |
| WhatsApp order | Ready message with brand, model, size and quantity to +998 88 891 11 10, in the visitor's language |
| Contacts | Header bar, contact section, footer, tire pages, floating WhatsApp / Telegram / phone buttons |
| Location | ONZA store: Yangi zapchast bozori, 3-sektor, 13-doʻkon, Samarqand (EN: New Auto Parts Market, Sector 3, Shop 13, Samarkand, Uzbekistan). Every "View on map" button (Our address, map card, footer, order confirmation) opens https://maps.app.goo.gl/mrZGpt4zakw6s1Ki9 — change it in `data/site.js` |
| Order form | Brand → model → size lists (a size always belongs to its model, checked again on the server), quantity, name, phone, city, address, note; unique number `ONZA-YYMMDD-XXXX` |
| Share location | "Manzilni ulashish" sends the store address + the same Google Maps pin via WhatsApp or Telegram |
| Languages | UZ / RU / EN for menus, catalog, tire pages, forms, messages, footer; choice is remembered |
| Mobile | Tested at 390 px: no sideways scrolling, menu, gallery, buy box, floating buttons |
| SEO | Page titles and descriptions, company data for Google, automatic `sitemap.xml`, `robots.txt` |
| Safety | Bot token only on the server; spam trap; limit of 6 orders per 10 minutes per visitor; @SHAV070 can never be used as the order group |

## 2. Brands and models

| Brand | Model | Sizes | Photos |
|---|---|---|---|
| ONZA (premium, "Sifatli va yumshoq") | Y777 | 13 | 4 |
| NEWMAX | N700 | 18 | 3 |
| ORNATE | T777 | 9 | 3 |
| HANTEK | Energy-716 | 10 | 4 |
| ZEROMAX | Z007 | 9 | 4 |
| VINERA | V07 | 11 | 4 |
| TESCHE | Neo Force F111 | 13 | 4 |
| TESCHE | Neo Legend NEO | 18 | 3 |
| TESCHE | Blade X/T (Off-Road) | 19 | 4 |
| TESCHE | Blade X/T-2 (Off-Road) | 2 | 0 — no card, sizes shown in the Off-Road block |
| TESCHE | Blade X/T-3 (Off-Road) | 4 | 0 — no card, sizes shown in the Off-Road block |
| TESCHE | Blade X/RT (Off-Road) | 2 | 0 — no card, sizes shown in the Off-Road block |
| TESCHE | Blade X/T Pro (Off-Road) | 7 | 0 — no card, sizes shown in the Off-Road block |
| TESCHE | Blade X/MT (Off-Road) | 1 | 2 |
| TESCHE | Blade X/T Pro-3 (Off-Road) | 6 | 0 — no card, sizes shown in the Off-Road block |
| **Total** | **15 models** | **142** | |

ONZA Y777 has all 13 ONZA sizes (incl. 215/65R16) and NEWMAX N700 all 18 NEWMAX sizes — one product card each, as the owner asked.

## 3. Registered sizes

Every size comes from the owner's official catalog (25 Nov 2026), entered exactly as written. A load/speed index is shown only where a product photo label shows it; elsewhere the site says "to be confirmed".

| Model | Sizes |
|---|---|
| ONZA Y777 (13) | 165/70R13, 175/70R13, 185/65R14, 185/70R13, 185/70R14, 195/60R15, 195/65R15, 205/60R16, 205/65R15, 205/70R14, 225/60R17, 235/55R19 105W XL, 215/65R16 |
| NEWMAX N700 (18) | 165/70R13, 175/70R12, 175/70R13, 185/65R14, 185/70R13, 185/70R14, 195/60R15, 195/65R15, 205/60R16, 205/65R15, 205/70R14, 215/60R16, 215/65R16, 225/60R17, 235/55R19 105V, 235/60R18, 245/60R18 105H, 275/55R20 |
| ORNATE T777 (9) | 175/70R12, 175/70R13, 185/65R14, 185/70R14, 195/60R15, 195/65R15, 205/60R16 92H, 205/65R15, 205/70R14 |
| HANTEK Energy-716 (10) | 175/70R12, 175/70R13, 185/65R14, 185/70R13, 185/70R14, 195/60R15, 195/65R15 91H, 205/65R15, 205/70R14, 225/60R17 |
| ZEROMAX Z007 (9) | 165/70R13, 175/70R12, 175/70R13, 185/70R13, 185/70R14, 195/60R15, 195/65R15, 205/65R15 94H, 205/70R14 |
| VINERA V07 (11) | 165/70R13, 175/70R12, 175/70R13, 185/65R14, 185/70R13, 185/70R14, 195/60R15, 195/65R15, 205/65R15, 205/70R14, 225/60R17 99H |
| TESCHE Neo Force F111 (13) | 175/70R12, 175/70R13, 185/70R14, 195/65R15, 205/65R15, 205/70R14, 215/55R17, 225/60R17 99H, 235/55R18, 235/55R19, 235/60R18 107V XL, 255/50R20, 265/45R21 |
| TESCHE Neo Legend NEO (18) | 205/60R16, 215/60R17, 215/65R16, 215/70R16, 225/60R18, 225/65R17, 235/55R19, 235/60R18, 235/65R17, 245/60R18, 265/60R18, 265/65R17, 265/65R18, 265/70R17, 275/50R22 115W XL, 275/60R20, LT245/75R16, LT245/75R17 |
| TESCHE Blade X/T (19) | 31X10.50R15LT, 35X12.50R18LT, 35X12.50R20LT, LT215/70R16 106/103Q, LT215/75R15, LT235/75R15, LT235/85R16, LT245/70R16, LT265/60R18, LT265/70R16, LT265/75R16, LT275/55R20, LT275/60R20, LT275/65R18, LT285/55R20, LT285/60R18, LT285/70R17, LT285/75R16, LT315/70R17 |
| TESCHE Blade X/T-2 (2) | LT265/65R17, LT265/70R17 |
| TESCHE Blade X/T-3 (4) | 35X12.50R18LT, LT265/65R17, LT265/70R17, LT285/60R18 |
| TESCHE Blade X/RT (2) | LT265/60R18, LT265/65R18 |
| TESCHE Blade X/T Pro (7) | LT225/70R16, LT245/55R19, LT245/75R16, LT255/60R19, LT275/65R17, LT275/70R16, LT275/70R17 |
| TESCHE Blade X/MT (1) | LT265/60R18 121/118Q |
| TESCHE Blade X/T Pro-3 (6) | 215/75R16C, 255/70R15C, LT215/60R17, LT235/65R17, LT235/65R18, LT275/50R22 |

## 4. Missing information

| What | Details |
|---|---|
| Prices | None yet — all 142 options show "price on request" |
| Load / speed index | 130 of 142 options have no index yet |
| Photos | TESCHE Blade X/T-2, Blade X/T-3, Blade X/RT, Blade X/T Pro, Blade X/T Pro-3: no photos (no card; their sizes are in the Off-Road block, size table and own pages). Blade X/MT has 2 photos; N700, T777, Neo Legend have 3; no "on a car" photos |
| Telegram | Bot token and order group ID (section 5) |

## 5. Telegram order group — "ONZA ZAYAVKALARI"

The bot is created and is an admin of the group. Two values go into Vercel (never into the code):

| Name | What it is | How it looks |
|---|---|---|
| `TELEGRAM_BOT_TOKEN` | the bot's token from @BotFather | `1234567890:AA...` |
| `TELEGRAM_CHAT_ID` | the **group's** ID | starts with a minus: `-100...` or `-...` |

A number **without** a minus is one person's private chat, not the group — the site refuses it and the log says so.
To read the group ID: write any message in the group, then open `https://api.telegram.org/bot<TOKEN>/getUpdates`
in a browser (your token instead of `<TOKEN>`) and find `"chat":{"id":-...,"title":"ONZA ZAYAVKALARI"`.
If the token was ever shared in a chat or a file, make a new one first: @BotFather → `/revoke` → choose the bot.

@SHAV070 is only for customers to write to; the site refuses it as the order destination.
If Telegram moves the group to a new ID (it does this when a group becomes a "supergroup"), the site still delivers
the order to the new ID and writes the new number in the Vercel log — then update `TELEGRAM_CHAT_ID`.

## 6. Vercel environment variables

Vercel → your project → **Settings → Environment Variables** → add for *Production*:

| Name | Value | Required |
|---|---|---|
| `TELEGRAM_BOT_TOKEN` | token from BotFather | yes |
| `TELEGRAM_CHAT_ID` | group ID (with the minus) | yes |
| `TELEGRAM_THREAD_ID` | topic number | only if the group uses Topics |
| `KV_REST_API_URL`, `KV_REST_API_TOKEN` | added automatically when you connect **Storage → Upstash Redis (KV)** | optional, keeps a copy of every order |

Then **Deployments → ⋯ → Redeploy** (new values only work after a redeploy).

### Test the orders (5 minutes)

1. Open `https://<your-site>/api/health`. It asks Telegram (without sending anything) and shows:
   `"ordersReady": true`, `"chatType": "supergroup"` or `"group"`, `"chatTitle": "ONZA ZAYAVKALARI"`, `"botCanPost": true`.
   If something is wrong, `"problem"` and `"whatToDo"` say in plain words what to change. The token and the ID are never shown.
2. On the site, pick any tire size → **Buyurtma** → fill the form with your own name and phone → send.
3. The site must show **"Buyurtma qabul qilindi"** with a number like `ONZA-261129-AB12` (it says this only after Telegram confirms).
4. In the group **ONZA ZAYAVKALARI** the same number must appear with brand, model, size, quantity, name, phone, city, address, note, date and time.
5. If the site shows an error instead: Vercel → **Logs** → the line `NOT DELIVERED` gives the reason, **what to do**, and the full order (nothing is lost; the token is never written to the log).

If Telegram fails, the customer never sees "received": the form keeps everything, **Qayta urinish** sends it again, and **WhatsApp orqali yuborish** sends the same full order to +998 88 891 11 10.

## 7. Publish on Vercel (after approval)

Upload this folder to a GitHub repository → vercel.com → **Add New → Project → Import** → Framework Preset **Other** → Deploy. No build step, nothing to install.
After the domain is connected, add `https://<your-domain>/sitemap.xml` in Google Search Console.

## 8. Editing later

| What | File |
|---|---|
| Tires, sizes, indexes, prices, photos | `data/products.js` — `price: 1250000` (so'm) or `null`; add an index with `load: 88, speed: 'H'` |
| Phone, WhatsApp, Telegram, Instagram, address, map | `data/site.js` |
| All texts (UZ / RU / EN) | `assets/js/i18n.js` |
| Design | `assets/css/styles.css` |
| Order sending | `api/order.js`, Telegram helpers `api/_telegram.js`, setup check `api/health.js` |
| Photos | `images/tires/<brand>/` large (~1600 px) and `images/tires/thumbs/<brand>/` small (~720 px), same file name |

## 9. Folder map

| Path | What it is |
|---|---|
| `index.html` | Home: hero, about, brands, ONZA, catalog, sizes, advantages, network, delivery, contact |
| `product.html` | Tire page (`product.html?id=newmax-n700&size=195/65R15`) |
| `data/` | Catalog and contacts |
| `assets/` | Design, fonts (included, no outside requests), site logic |
| `api/` | `order.js` (orders → Telegram), `health.js` (setup check), `sitemap.js` |
| `images/` | Tire photos, hero photo, share preview |
