// SNS でシェアされたときに出る画像 docs/og.jpg(1200×630)を、実際のゲーム画面から作る。使い方: node scripts/og.js
const { chromium } = require('playwright'), path = require('path'), root = path.join(__dirname, '..');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 2, locale: 'ja-JP' });
  p.on('pageerror', e => { console.error(e); process.exitCode = 1; });
  await p.addInitScript(() => { const i = setInterval(() => { if (window.KG) { KG.manual = true; KG.skip = true; if (KG.frame) clearInterval(i); } }, 1); });
  await p.goto('file://' + root + '/index.html'); await p.waitForFunction(() => window.KG && KG.frame && KG.audio.loaded);
  await p.evaluate(() => document.querySelector('#start').click()); await p.waitForFunction(() => KG.game);
  await p.evaluate(() => { const go = n => { for (let i = 0; i < n; i++) { const G = KG.game; if (i > 70 || n < 70) { const y = 262, c = G.cur.filter(c => y >= c.y0 && y < c.y1).pop(); G.y = y; G.vy = 0; G.x = 5; G.st = 90; G.inv = 0; G.foes = []; G.surge = null; } KG.frame(.05); } }; go(150); KG.skip = false; KG.frame(.001); KG.skip = true; });
  await p.addStyleTag({ content: `#view { transform: translate(-100px, -275px) scale(1.5); transform-origin: 0 0; } /* 鯉に寄せる */
    #hud, #pop, #dive, #flash { display: none !important; }
    #og { position: fixed; inset: 0; display: flex; flex-direction: column; justify-content: center; padding-left: 64px; color: #fff; background: linear-gradient(90deg, #0b2a36e8, #0b2a36b0 38%, #0b2a3600 62%); text-shadow: 0 2px 14px #06222e; }
    #og b { font: 400 92px/1.22 "Yuji Boku", serif; } #og p { font: 700 32px/1.4 "Zen Kaku Gothic New", sans-serif; margin: 22px 0 0; } #og i { font: 700 27px/1.4 "Zen Kaku Gothic New", sans-serif; margin-top: 10px; opacity: .92; }` });
  await p.evaluate(() => { const d = document.createElement('div'); d.id = 'og'; d.innerHTML = '<b>鯉の華厳の<br>滝登り</b><p>落差97m。てっぺんまで何分何秒?</p><i>Koi to Dragon: Climb the Great Waterfall</i>'; document.body.append(d); return document.fonts.ready; });
  await p.waitForTimeout(400); await p.screenshot({ path: path.join(root, 'docs/og.jpg'), type: 'jpeg', quality: 86, scale: 'css' }); await b.close();
})();
