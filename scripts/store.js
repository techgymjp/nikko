// Google Play 用の画像を言語ごとに作る(docs/store/play/<言語コード>/)。実際のゲーム画面の上に、ひとことの帯を付ける。
// 使い方: node scripts/store.js [言語コード,…]  要 Playwright、Noto フォント、FONT_DIR に Yuji Boku の TTF
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), root = path.join(__dirname, '..'), out = path.join(root, 'docs/store/play/');
const src = JSON.parse(fs.readFileSync(path.join(root, 'docs/store/listings/source.json'), 'utf8'));
const tmp = path.join(root, `scripts/.compose-${process.pid}.html`), only = process.argv[2] ? process.argv[2].split(',') : Object.keys(src);
const SCRIPT = { ko: 'CJK KR', 'zh-Hant': 'CJK TC', ja: 'CJK JP', th: 'Thai', ar: 'Arabic', ur: 'Arabic', hi: 'Devanagari', bn: 'Bengali', ta: 'Tamil' };
const sans = k => `"Noto Sans ${SCRIPT[k] || ''}"`.replace(' "', '"'), serif = k => k === 'ar' || k === 'ur' ? '"Noto Naskh Arabic"' : `"Noto Serif ${SCRIPT[k] || ''}"`.replace(' "', '"');
const brush = 'file://' + (process.env.FONT_DIR || path.join(root, 'fonts')) + '/yujiboku_YujiBoku-Regular.ttf';
const head = (k) => k === 'ja' || k === 'zh-Hant' ? `B, ${serif(k)}` : serif(k), wt = k => k === 'ja' || k === 'zh-Hant' ? 400 : 700, rtl = k => k === 'ar' || k === 'ur' ? 'rtl' : 'ltr';
(async () => {
  const b = await chromium.launch(), err = e => { console.error(e); process.exitCode = 1; };
  const g = await b.newPage({ viewport: { width: 432, height: 640 }, deviceScaleFactor: 2.5, isMobile: true, hasTouch: true }), c = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  g.on('pageerror', err);
  await g.addInitScript(() => { const i = setInterval(() => { if (window.KG) { KG.manual = true; KG.skip = true; if (KG.frame) clearInterval(i); } }, 1); });
  await g.goto('file://' + root + '/index.html'); await g.waitForFunction(() => window.KG && KG.frame);
  fs.writeFileSync(tmp, '<!doctype html>'); await c.goto('file://' + tmp);
  const go = (n, js) => g.evaluate(([n, js]) => { const f = js && new Function('G', js); for (let i = 0; i < n; i++) { if (f) f(KG.game); KG.frame(.05); } }, [n, js]);
  const draw = () => g.evaluate(() => { KG.skip = false; KG.frame(.001); KG.skip = true; });
  const click = s => g.evaluate(s => document.querySelector(s).click(), s);
  const lang = async k => { await g.evaluate(k => { const e = document.querySelector('#lang'); e.value = k; e.dispatchEvent(new Event('change')); }, k); await g.evaluate(f => { let s = document.querySelector('#sf') || document.head.appendChild(Object.assign(document.createElement('style'), { id: 'sf' })); s.textContent = f; }, `:root body{font-family:"Zen Kaku Gothic New",${sans(k)},sans-serif} :root:root:not(:lang(ja)):not(:lang(zh-Hant)) :is(h1,h2,#say b){font-family:${serif(k)},serif}`); };
  const shot = async (code, i) => {
    const s = src[code], k = s.k, im = (await g.screenshot({ type: 'png' })).toString('base64');
    await c.setContent(`<style>@font-face{font-family:B;src:url("${brush}")}body{margin:0;width:1080px;height:1920px;background:#0f3341;overflow:hidden}div{height:320px;display:flex;align-items:center;justify-content:center;text-align:center;box-sizing:border-box;padding:0 60px;color:#fff;font:${wt(k)} 88px/1.28 ${head(k)};text-wrap:balance;word-break:auto-phrase}span{max-width:960px}img{display:block;width:1080px;height:1600px}</style><div lang="${k}" dir="${rtl(k)}"><span>${s.c[i]}</span></div><img src="data:image/png;base64,${im}">`);
    await c.evaluate(async () => { await document.fonts.ready; const s = document.querySelector('span'), d = s.parentNode; let z = 88; while ((s.offsetHeight > 262 || s.scrollWidth > 960) && z > 40) d.style.fontSize = (z -= 3) + 'px'; });
    const d = `${out}${code}/screenshots/`; fs.mkdirSync(d, { recursive: true }); await c.screenshot({ path: `${d}${i + 1}-${['climb', 'updraft', 'flood', 'dragon', 'time', 'seasons'][i]}.jpg`, type: 'jpeg', quality: 90 });
  };
  /* 同じ場面は 1 回だけ描き、文字だけを言語ごとに差し替えて撮る */
  const each = async (i, js) => { for (const code of only) { await lang(src[code].k); await g.evaluate(js => { if (js) new Function('G', js)(KG.game); KG.frame(.02); }, js); await g.waitForTimeout(js ? 450 : 60); await shot(code, i); } };
  const ride = (y, st) => `const c=G.cur.filter(c=>${y}>=c.y0&&${y}<c.y1).pop();G.y=${y};G.vy=0;G.x=G.centerOf(c,${y});G.st=${st};G.inv=1;G.foes=G.foes.filter(f=>f.show);G.surge=null;`;
  await click('[data-s=winter]'); await go(20); await draw(); await each(5);
  await click('[data-s=autumn]'); await click('#start'); await go(70);
  await go(50, ride(96, 72) + 'G.t=31.4;G.orbs=3;G.tired=false;G.stun=0'); await go(40, ride(96, 72) + 'G.t=31.4;G.tired=false'); await draw(); await g.addStyleTag({ content: 'body:not([data-say]) #say{visibility:hidden}' }); await each(0); await g.evaluate(() => { document.body.dataset.say = 1; });
  await go(90, ride(176, 0) + 'G.t=58.7;G.orbs=5;G.tired=true'); await draw(); await each(1, `G.ev.push('tired')`);
  await go(90, ride(240, 46) + 'G.t=84.2;G.orbs=7;G.tired=false');
  await go(12, ride(240, 46) + `G.t=84.2;G.surge={x:G.x+6.5,lo:G.y+6,hi:G.y+80};G.foes=[{id:9001,kind:'rock',x:G.x-5,y:G.y+15,v:0,r:1.9,hw:0,sp:1,show:1},{id:9002,kind:'rock',x:G.x-1.5,y:G.y+34,v:0,r:1.6,hw:0,sp:1,show:1}]`); await draw(); await each(2, `G.ev.push('surge')`);
  for (const code of only) { // 結果の文字は登りきった瞬間に決まるので、言語ごとに登り直す
    await lang(src[code].k); await g.evaluate(() => localStorage.removeItem('kegon.time')); if (code !== only[0]) { await click('#again'); await go(70); }
    await go(1, 'G.surge=null;G.foes=[];G.t=112.4;G.orbs=10;G.y=291;G.revives=0'); await go(72); await draw(); await shot(code, 3); await go(26); await draw(); await shot(code, 4);
  }
  const uri = f => 'data:image/png;base64,' + fs.readFileSync(path.join(root, 'assets', f)).toString('base64'), bg = uri('icon-background.png'), fg = uri('icon-foreground.png');
  await c.setViewportSize({ width: 1024, height: 500 });
  for (const code of only) { // フィーチャーグラフィック
    const s = src[code], k = s.k, r = rtl(k) === 'rtl', t = await g.evaluate(k => KGI18n.LANGS[k].title, k), [a, z] = t.split(/ ?: ?/);
    await c.setContent(`<style>@font-face{font-family:B;src:url("${brush}")}body{margin:0;width:1024px;height:500px;position:relative;overflow:hidden;background:url(${bg}) center/cover}main{position:absolute;${r ? 'right' : 'left'}:70px;top:0;width:560px;height:500px;display:flex;flex-direction:column;justify-content:center;color:#fff;text-shadow:0 2px 14px #06222e,0 0 4px #06222e}h1{font:${wt(k)} 74px/1.22 ${head(k)};margin:0;text-wrap:balance;word-break:auto-phrase}p{font:${wt(k)} 32px/1.4 ${head(k)};margin:18px 0 0;text-wrap:balance}img{position:absolute;${r ? 'left' : 'right'}:-40px;top:-130px;width:760px}</style><img src="${fg}"><main lang="${k}" dir="${rtl(k)}"><h1>${a}</h1><p>${s.c[s.tag || 0]}</p></main>`);
    await c.evaluate(async () => { await document.fonts.ready; const m = document.querySelector('main'), h = m.firstChild; let z = 74; while ((h.scrollWidth > 560 || h.offsetHeight > 190) && z > 34) h.style.fontSize = (z -= 2) + 'px'; });
    await c.waitForTimeout(150); await c.screenshot({ path: `${out}${code}/feature-graphic.png` });
  }
  await b.close(); fs.rmSync(tmp, { force: true });
})();
