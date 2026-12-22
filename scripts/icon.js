// アイコンと起動画面の元画像を、ゲームの 3D モデルから描き出して assets/ に保存する。要 Playwright(node scripts/icon.js)
const { chromium } = require('playwright'), path = require('path'), root = path.join(__dirname, '..');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1024, height: 1024 } });
  await p.addInitScript(() => { const i = setInterval(() => { if (window.KG) { KG.manual = true; KG.skip = true; if (KG.frame) clearInterval(i); } }, 1); });
  await p.goto('file://' + root + '/index.html'); await p.waitForFunction(() => window.KG && KG.frame);
  const urls = await p.evaluate(async () => {
    /* 滝の水面を背景に */
    const T = THREE, make = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
    const water = make(1024, 1024, (g, w, h) => {
      const k = g.createLinearGradient(0, 0, 0, h); k.addColorStop(0, '#2f7f9c'); k.addColorStop(1, '#0f3f55'); g.fillStyle = k; g.fillRect(0, 0, w, h);
      const r = KG.rng(5); g.lineCap = 'round'; for (let i = 0; i < 620; i++) { const x = r() * w, y = r() * h * 1.2 - 150, d = Math.abs(x - w / 2) / (w / 2), a = (.06 + r() * .5) * (.25 + d * .85), l = 90 + r() * 330, q = g.createLinearGradient(0, y, 0, y + l); q.addColorStop(0, 'rgba(255,255,255,0)'); q.addColorStop(.85, `rgba(240,250,253,${a})`); q.addColorStop(1, 'rgba(255,255,255,0)'); g.strokeStyle = q; g.lineWidth = 3 + r() * 20; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (x - w / 2) * .06, y + l); g.stroke(); } });
    /* 鯉だけを透過で描く */
    const s = new T.Scene(), k = KG.createKoi(), cam = new T.PerspectiveCamera(30, 1, .1, 100); s.add(k, new T.HemisphereLight('#eaf6ff', '#7d6a60', 2.2)); const sun = new T.DirectionalLight('#fff4e0', 3); sun.position.set(4, 6, 9); s.add(sun);
    for (let i = 0; i < 70; i++) k.swim(.03, { effort: .8, tired: false, turn: -.5 }); k.rotation.set(-.15, 0, -.6); k.position.set(.25, .55, 0); cam.position.set(0, 0, 11.6);
    const g2 = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }); g2.setSize(1024, 1024, false); g2.setClearColor(0, 0); g2.toneMapping = T.ACESFilmicToneMapping; g2.toneMappingExposure = 1.15; g2.render(s, cam);
    const koi = make(1024, 1024, g => g.drawImage(g2.domElement, 0, 0));
    const drops = (g, cx, cy, R, n) => { const r = KG.rng(11); for (let i = 0; i < n; i++) { const a = r() * 6.28, d = R * (.75 + r() * .5), z = 3 + r() * r() * 17; g.fillStyle = `rgba(255,255,255,${.55 + r() * .4})`; g.beginPath(); g.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, z, 0, 7); g.fill(); } };
    const put = (g, x, y, z) => { g.save(); g.shadowColor = 'rgba(4,30,42,.65)'; g.shadowBlur = z * .05; g.shadowOffsetY = z * .025; g.drawImage(koi, x, y, z, z); g.restore(); };
    const fore = make(1024, 1024, g => { drops(g, 512, 512, 290, 34); put(g, 212, 212, 600); });
    const only = make(1024, 1024, g => { g.drawImage(water, 0, 0); drops(g, 512, 512, 430, 46); put(g, 60, 60, 904); });
    const splash = make(2732, 2732, (g, w) => { g.fillStyle = '#0f3341'; g.fillRect(0, 0, w, w); drops(g, w / 2, w / 2, 330, 30); put(g, w / 2 - 330, w / 2 - 330, 660); });
    return Object.fromEntries(Object.entries({ 'icon-background': water, 'icon-foreground': fore, 'icon-only': only, splash, 'splash-dark': splash }).map(([n, c]) => [n, c.toDataURL('image/png')]));
  });
  for (const n in urls) require('fs').writeFileSync(path.join(root, 'assets', n + '.png'), Buffer.from(urls[n].split(',')[1], 'base64'));
  await b.close();
})();
