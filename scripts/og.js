// SNS でシェアされたときに出る画像 docs/og.jpg(1200×630)を、実際のゲーム画面から作る。どの言語の人にも同じ画像が出るので、文字は入れない。使い方: node scripts/og.js
const { chromium } = require('playwright'), path = require('path'), root = path.join(__dirname, '..');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 2700, height: 1417 }, locale: 'ja-JP' });
  p.on('pageerror', e => { console.error(e); process.exitCode = 1; });
  await p.addInitScript(() => { const i = setInterval(() => { if (window.KG) { KG.manual = true; KG.skip = true; if (KG.frame) clearInterval(i); } }, 1); });
  await p.goto('file://' + root + '/index.html'); await p.waitForFunction(() => window.KG && KG.frame && KG.audio.loaded);
  await p.evaluate(() => document.querySelector('#start').click()); await p.waitForFunction(() => KG.game);
  await p.evaluate(() => { const go = n => { for (let i = 0; i < n; i++) { const G = KG.game; if (i > 70 || n < 70) { const y = 277, c = G.cur.filter(c => y >= c.y0 && y < c.y1).pop(); G.y = y; G.vy = 0; G.x = 1; for (const o of G.items) if (o.kind === 'orb' && o.m === 95) o.x = 4.6; G.st = 90; G.inv = 0; G.foes = []; G.surge = null; } KG.frame(.05); } }; go(150); KG.skip = false; KG.frame(.001); KG.skip = true; });
  /* 画面の表示を全部消し、鯉に寄せる */
  await p.addStyleTag({ content: 'body > :not(#view) { display: none !important; } #view { transform-origin: 0 0; transform: translate(-670px, -436px) scale(.889); }' });
  await p.waitForTimeout(400); await p.screenshot({ path: path.join(root, 'docs/og.jpg'), type: 'jpeg', quality: 88, clip: { x: 0, y: 0, width: 1200, height: 630 } }); await b.close();
})();
