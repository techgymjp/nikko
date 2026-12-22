// ストア用のスクリーンショット(1080×1920、日英)とフィーチャーグラフィックを docs/store/ に作る。要 Playwright
const { chromium } = require('playwright'), path = require('path'), root = path.join(__dirname, '..'), out = path.join(root, 'docs/store/');
const run = async lang => {
  const b = await chromium.launch(), ctx = await b.newContext({ viewport: { width: 432, height: 768 }, deviceScaleFactor: 2.5, isMobile: true, hasTouch: true, locale: lang === 'ja' ? 'ja-JP' : 'en-US' }), p = await ctx.newPage();
  await p.addInitScript(() => { const i = setInterval(() => { if (window.KG) { KG.manual = true; KG.skip = true; if (KG.frame) clearInterval(i); } }, 1); });
  await p.goto('file://' + root + '/index.html'); await p.waitForFunction(() => window.KG && KG.frame);
  const go = (n, js) => p.evaluate(([n, js]) => { const f = js && new Function('G', js); for (let i = 0; i < n; i++) { if (f) f(KG.game); KG.frame(.05); } }, [n, js]);
  const pic = async n => { await p.evaluate(() => { KG.skip = false; KG.frame(.01); KG.skip = true; }); await p.screenshot({ path: `${out}${lang}-${n}.png` }); };
  const ride = y => `const c=G.cur.filter(c=>${y}>=c.y0&&${y}<c.y1).pop();G.y=${y};G.vy=8;if(c)G.x+=(( typeof c.x==='number'?c.x:0)-G.x)*.1;G.st=68;G.tired=false;G.inv=1;G.foes=[]`;
  await go(20); await pic('1-title'); await p.evaluate(() => document.querySelector('#start').click()); await go(70);
  await go(40, ride(70) + ';G.t=31.4;G.orbs=2'); await go(30); await pic('2-climb');
  await go(40, ride(205) + ';G.t=78.2;G.orbs=6'); await go(6); await pic('3-high');
  await go(1, 'G.t=112.4;G.orbs=10;G.y=290;G.revives=0'); await go(75); await pic('4-dragon'); await b.close();
};
const feature = async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1024, height: 500 } });
  await p.goto('file://' + root + '/index.html');
  await p.setContent(`<base href="file://${root}/"><style>@font-face{font-family:Y;src:url(fonts/yuji-boku.woff2)}body{margin:0;width:1024px;height:500px;position:relative;overflow:hidden;background:url(assets/icon-background.png) center/cover}h1{font:68px/1.25 Y;color:#fff;margin:0;position:absolute;left:56px;top:140px;text-shadow:0 3px 18px #06222e}p{font:32px Y;color:#fff;position:absolute;left:58px;top:330px;margin:0;text-shadow:0 2px 12px #06222e}img{position:absolute;right:-20px;top:-130px;width:760px}</style><img src="assets/icon-foreground.png"><h1>鯉の華厳の<br>滝登り</h1><p>Koi to Dragon</p>`);
  await p.waitForTimeout(800); await p.screenshot({ path: out + 'feature-graphic.png' }); await b.close();
};
Promise.all([run('ja'), run('en'), feature()]);
