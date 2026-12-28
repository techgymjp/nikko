// アイコンの元画像(金色の月と鯉)を、ゲームの 3D モデルから描き出して assets/ に保存する。要 Playwright
// 使い方: node scripts/icon.js && python3 scripts/icons.py
const { chromium } = require('playwright'), path = require('path'), root = path.join(__dirname, '..');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 1024, height: 1024 } });
  p.on('pageerror', e => { console.error(e); process.exitCode = 1; });
  await p.addInitScript(() => { const i = setInterval(() => { if (window.KG) { KG.manual = true; KG.skip = true; if (KG.frame) clearInterval(i); } }, 1); });
  await p.goto('file://' + root + '/index.html'); await p.waitForFunction(() => window.KG && KG.frame);
  const urls = await p.evaluate(() => {
    const T = THREE, W = 1024, canvas = f => { const c = document.createElement('canvas'); c.width = c.height = W; f(c.getContext('2d')); return c; };
    const gl = new T.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true }); gl.setSize(W, W, false); gl.setClearColor(0, 0); gl.toneMapping = T.ACESFilmicToneMapping; gl.toneMappingExposure = 1.12;
    /* うろこに映り込む空 */
    const sky = canvas(g => { const k = g.createLinearGradient(0, 0, 0, W); k.addColorStop(0, '#dfeffa'); k.addColorStop(.4, '#5c86a0'); k.addColorStop(.6, '#122b38'); k.addColorStop(1, '#05090c'); g.fillStyle = k; g.fillRect(0, 0, W, W); }), st = new T.CanvasTexture(sky), es = new T.Scene(); st.colorSpace = T.SRGBColorSpace; es.add(new T.Mesh(new T.SphereGeometry(10, 16, 16), new T.MeshBasicMaterial({ map: st, side: T.BackSide })));
    const s = new T.Scene(), k = KG.createKoi(), cam = new T.PerspectiveCamera(30, 1, .1, 100); s.environment = new T.PMREMGenerator(gl).fromScene(es).texture;
    const sun = new T.DirectionalLight('#fff1da', 3.6), rim = new T.DirectionalLight('#7cc4ee', 3); sun.position.set(5, 7, 6); rim.position.set(-7, -2, -1); s.add(k, sun, rim, new T.HemisphereLight('#bcd8ea', '#0c1a22', .7));
    for (let i = 0; i < 70; i++) k.swim(.03, { effort: .9, tired: false, turn: -.7 }); k.rotation.set(-.25, -.3, -.5); k.position.set(.02, .3, 0); cam.position.set(0, 0, 10.7); gl.render(s, cam);
    const koi = canvas(g => g.drawImage(gl.domElement, 0, 0));
    const mist = (g, x, y, R, c, a) => { const q = g.createRadialGradient(x, y, 0, x, y, R); q.addColorStop(0, c + a + ')'); q.addColorStop(1, c + '0)'); g.fillStyle = q; g.fillRect(-W, -W, W * 3, W * 3); };
    /* z=絵の大きさ。アダプティブアイコンは外側が切られるので、同じ絵を小さく置く */
    const draw = z => canvas(g => {
      const bg = g.createLinearGradient(0, 0, 0, W); bg.addColorStop(0, '#0a1b26'); bg.addColorStop(1, '#02080c'); g.fillStyle = bg; g.fillRect(0, 0, W, W);
      const o = W * (1 - z) / 2; g.setTransform(z, 0, 0, z, o, o);
      mist(g, 600, 400, 640, 'rgba(210,150,60,', '.35'); const m = g.createLinearGradient(0, 105, 0, 775); m.addColorStop(0, '#ecc77d'); m.addColorStop(1, '#ad6822'); g.fillStyle = m; g.beginPath(); g.arc(550, 440, 335, 0, 7); g.fill();
      let r = KG.rng(8); g.lineCap = 'round'; for (let i = 0; i < 620; i++) { const x = (r() * 1.8 - .4) * W, y = (r() * 1.9 - .7) * W, l = 120 + r() * 420, a = (.03 + r() * r() * .5) * .42, q = g.createLinearGradient(0, y, 0, y + l); q.addColorStop(0, 'rgba(200,225,238,0)'); q.addColorStop(.8, `rgba(215,235,245,${a})`); q.addColorStop(1, 'rgba(200,225,238,0)'); g.strokeStyle = q; g.lineWidth = 1 + r() * r() * 13; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (x - 512) * .08, y + l); g.stroke(); }
      mist(g, 512, 1040, 540, 'rgba(200,225,238,', '.7');
      r = KG.rng(7); for (let i = 0; i < 80; i++) { const a = r() * 6.28, d = 430 * (.45 + r() * .75), q = 1 + r() * r() * r() * 15; g.fillStyle = `rgba(235,246,252,${.35 + r() * .6})`; g.beginPath(); g.ellipse(512 + Math.cos(a) * d, 850 + Math.sin(a) * d, q, q * (1 + r()), 0, 0, 7); g.fill(); }
      g.save(); g.shadowColor = 'rgba(0,8,14,.85)'; g.shadowBlur = 60 * z; g.shadowOffsetY = 20 * z; g.drawImage(koi, 0, 0); g.restore(); mist(g, 440, 1060, 340, 'rgba(220,238,246,', '.75');
      const v = g.createRadialGradient(512, 470, 380, 512, 512, 780); v.addColorStop(0, 'rgba(0,6,10,0)'); v.addColorStop(1, 'rgba(0,6,10,.7)'); g.fillStyle = v; g.fillRect(-W, -W, W * 3, W * 3);
    });
    return { 'icon-only': draw(1).toDataURL('image/png'), 'icon-background': draw(2 / 3).toDataURL('image/png') };
  });
  for (const n in urls) require('fs').writeFileSync(path.join(root, 'assets', n + '.png'), Buffer.from(urls[n].split(',')[1], 'base64'));
  await b.close();
})();
