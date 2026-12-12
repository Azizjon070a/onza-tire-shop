/*
  ONZA — setup check. Open https://<your-site>/api/health after deploying.
  It asks Telegram (without sending anything) whether the bot token works, whether TELEGRAM_CHAT_ID is a group,
  and whether the bot may post there. It never shows the token or the ID.
*/
'use strict';
const TG = require('./_telegram.js');
module.exports = async function handler(req, res) {
  const has = (k) => Boolean(process.env[k] && String(process.env[k]).trim());
  let tg;
  try { tg = await TG.check(); } catch (e) { tg = { problem: 'check_failed', whatToDo: TG.safe(e && e.message) }; }
  const body = {
    ordersReady: !!(tg.botOk && /^(group|supergroup)$/.test(tg.chatType || '') && tg.botCanPost && !tg.problem),
    telegram: tg,
    orderStorage: (has('KV_REST_API_URL') && has('KV_REST_API_TOKEN')) || (has('UPSTASH_REDIS_REST_URL') && has('UPSTASH_REDIS_REST_TOKEN'))
  };
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.statusCode = 200;
  res.end(JSON.stringify(body, null, 2));
};
