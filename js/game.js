/* 画面・カメラ・入力・進行。ルールは sim.js */
{
const T = THREE, { H, fallZ, clamp, lerp, smooth } = KG, $ = id => document.getElementById(id), calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
const store = { get(k, d) { try { const v = localStorage.getItem('kegon.' + k); return v === null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('kegon.' + k, JSON.stringify(v)); } catch (e) { /* 保存できなくても続行 */ } } };
const { t: tr, LANGS, time: fmt } = KGI18n;
const metres = y => clamp(y / 3, 0, 97);
const BANNER = ['title', 'how', 'pause', 'result']; // バナー広告を出す画面(プレイ中は出さない)
const screen = s => { document.body.dataset.screen = s; Ads.setBanner(BANNER.includes(s)); };
const plugin = n => Ads.native && window.Capacitor.Plugins ? window.Capacitor.Plugins[n] : null;
const SHARE_URL = 'https://techgym.jp/column/claude-code-game-nikko/', MAX_REVIVE = 3;
let gl; try { gl = new T.WebGLRenderer({ canvas: $('view'), antialias: true, powerPreference: 'high-performance' }); } catch (e) { screen('err'); KGI18n.lang = KGI18n.guess(navigator.languages || ['en']); document.querySelectorAll('[data-t=err]').forEach(x => { x.textContent = tr('err'); }); }
if (gl) {
gl.toneMapping = T.ACESFilmicToneMapping; gl.toneMappingExposure = 1.02; gl.shadowMap.enabled = true; gl.shadowMap.type = KG.low ? T.PCFShadowMap : T.PCFSoftShadowMap; gl.shadowMap.autoUpdate = false;
const scene = new T.Scene(), cam = new T.PerspectiveCamera(56, 1, .5, 6000), world = KG.createWorld(scene), koi = KG.createKoi(), dragon = KG.createDragon(); scene.add(koi, dragon);
let px = Math.min(devicePixelRatio || 1, KG.low ? 1.3 : 2), season = store.get('season', 'autumn'); if (!KG.SEASONS[season]) season = 'autumn';
const size = () => { const w = innerWidth, h = innerHeight; gl.setPixelRatio(px); gl.setSize(w, h, false); cam.aspect = w / h; KG.portrait = w < h; KG.uPx.value = h * px * .95; };
addEventListener('resize', size); size();

/* 空と谷の映り込み(鯉のつや、濡れた岩) */
const pm = new T.PMREMGenerator(gl); let env = null;
const reflect = () => { const s = new T.Scene(), S = KG.SEASONS[season], c = document.createElement('canvas'); c.width = 8; c.height = 64; const g = c.getContext('2d'), k = g.createLinearGradient(0, 0, 0, 64); k.addColorStop(0, S.sky[0]); k.addColorStop(.46, S.sky[1]); k.addColorStop(.54, S.ground); k.addColorStop(1, '#2c3a3c'); g.fillStyle = k; g.fillRect(0, 0, 8, 64); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; s.add(new T.Mesh(new T.SphereGeometry(10, 16, 16), new T.MeshBasicMaterial({ map: t, side: T.BackSide }))); const l = new T.Mesh(new T.SphereGeometry(1.1), new T.MeshBasicMaterial({ color: new T.Color(14, 13, 11) })); l.position.set(3, 6, 4); s.add(l); const old = env; env = pm.fromScene(s, .03); [koi, dragon].forEach(o => o.traverse(m => { for (const q of [].concat(m.material || [])) { q.envMap = env.texture; q.envMapIntensity = o === koi ? .3 : .6; } })); for (const q of [mOrb, mYuba, mBand, mIce, mLog, mRock, mCrag]) { q.envMap = env.texture; q.envMapIntensity = .5; } if (old) old.dispose(); };

/* 小道具 */
const rockGs = [1, 2, 3].map(i => KG.boulder(i * 5.3));
const lam = (c, e) => new T.MeshPhysicalMaterial({ color: c, emissive: e || '#000', roughness: .35, clearcoat: .5 });
const mRock = KG.rockMat({ scale: 2.6, bump: 1.2, obj: true, snow: false, mat: { color: '#7d6f66', roughness: .5 } }), mCrag = KG.rockMat({ scale: 2.8, bump: 1.2, obj: true, snow: false, mat: { color: '#5b665a', roughness: .42 } }), mIce = lam('#d4eefa', '#3b6a80'), mLog = new T.MeshPhysicalMaterial({ map: KG.barkTex, bumpMap: KG.barkTex, bumpScale: 3, roughness: .6, clearcoat: .35 }), mCut = new T.MeshStandardMaterial({ map: KG.ringTex, roughness: .7 }), mOrb = lam('#ffc83a', '#a35a00'), mYuba = lam('#fff0c2', '#6b5a32'), mBand = lam('#3f7a45', '#1c3a20');
const sprite = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d'), r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, 'rgba(255,255,255,1)'); r.addColorStop(.45, 'rgba(255,255,255,.45)'); r.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); return new T.CanvasTexture(c); })();
const halo = (c, s, o, add) => { const m = new T.Sprite(new T.SpriteMaterial({ map: sprite, color: c, opacity: o, depthWrite: false, fog: false, blending: add ? T.AdditiveBlending : T.NormalBlending })); m.scale.set(s, s, 1); m.renderOrder = 3; return m; };
const make = { rock(f) { const g = new T.Group(), ic = season === 'winter', m = new T.Mesh(ic ? new T.ConeGeometry(.75, 3.4, 10).rotateX(Math.PI) : rockGs[f.id % 3], ic ? mIce : mRock); m.scale.setScalar(f.r * 1.12); g.add(m); g.userData.spin = !ic && m; const h = halo('#fff', f.r * 4.6, .8); h.position.set(0, -f.r * .8, -f.r); g.add(h); return g; },
  log(f) { const g = new T.Group(), m = new T.Mesh(new T.CylinderGeometry(.95, 1.1, f.hw * 2 + 1.6, 18), [mLog, mCut, mCut]); m.rotation.z = Math.PI / 2; const b = new T.Mesh(new T.CylinderGeometry(.25, .35, 2.4, 6), mLog); b.position.set(1.2, 1.1, .5); b.rotation.z = -.5; g.add(m, b); g.userData.roll = m; for (const x of [-2.6, 0, 2.6]) { const h = halo('#fff', 4.6, .7); h.position.set(x, -.9, -1); g.add(h); } return g; },
  crag() { const g = new T.Group(), m = new T.Mesh(rockGs[1], mCrag); m.scale.set(2.3, 2.6, 2.6); m.position.z = -1; g.add(m); for (const [x, y, s] of [[0, 2, 5.5], [-1.9, .4, 4], [1.9, .4, 4]]) { const h = halo('#fff', s, .75); h.position.set(x, y, -.6); g.add(h); } return g; },
  orb() { const g = new T.Group(); g.add(halo('#ff9d1e', 5.2, .5, true), new T.Mesh(new T.IcosahedronGeometry(.95, 2), mOrb)); return g; },
  food() { const g = new T.Group(), m = new T.Mesh(new T.CylinderGeometry(.75, .75, 2.5, 14), mYuba), b = new T.Mesh(new T.CylinderGeometry(.79, .79, .5, 14), mBand); m.rotation.z = b.rotation.z = 1.1; g.add(halo('#ffffff', 5.5, .7), m, b); return g; } };
const props = new Map(), dropProps = () => { props.forEach(o => scene.remove(o)); props.clear(); };

/* しぶき */
const NP = KG.low ? 480 : 720, sp = { p: new Float32Array(NP * 3), a: new Float32Array(NP * 2), v: new Float32Array(NP * 3), l: new Float32Array(NP), i: 0 }, sg = new T.BufferGeometry();
sg.setAttribute('position', new T.BufferAttribute(sp.p, 3)); sg.setAttribute('aA', new T.BufferAttribute(sp.a, 2));
const spray = new T.Points(sg, new T.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { uPx: KG.uPx, map: { value: sprite } }, vertexShader: `attribute vec2 aA;uniform float uPx;varying float vA;void main(){vA=aA.y;vec4 m=modelViewMatrix*vec4(position,1.);gl_PointSize=aA.x*uPx/-m.z;gl_Position=projectionMatrix*m;}`, fragmentShader: `uniform sampler2D map;varying float vA;void main(){gl_FragColor=vec4(1.,1.,1.,texture2D(map,gl_PointCoord).a*vA);}` })); spray.frustumCulled = false; spray.renderOrder = 4; scene.add(spray);
const puff = (n, x, y, z, vx, vy, vz, s, sz, life = 1) => { for (let k = 0; k < n; k++) { const i = sp.i = (sp.i + 1) % NP, r = () => (Math.random() - .5) * 2 * s; sp.p.set([x + r() * .06, y + r() * .06, z], i * 3); sp.v.set([vx + r(), vy + r(), vz + Math.random() * s], i * 3); sp.l[i] = life; sp.a[i * 2] = sz * (.5 + Math.random()); } };
/* 宝珠と湯波を取ったときの光:はじける粒、広がる輪、大きな輝き */
const NB = 260, bp = new Float32Array(NB * 3).fill(-9999), bv = new Float32Array(NB * 3), bc = new Float32Array(NB * 3), bb = new Float32Array(NB * 3), bl = new Float32Array(NB), bg = new T.BufferGeometry(); let bi = 0;
bg.setAttribute('position', new T.BufferAttribute(bp, 3)); bg.setAttribute('color', new T.BufferAttribute(bc, 3));
const glow = o => Object.assign({ transparent: true, depthWrite: false, depthTest: false, fog: false, blending: T.AdditiveBlending }, o), sparks = new T.Points(bg, new T.PointsMaterial(glow({ size: 1.5, map: sprite, vertexColors: true }))); sparks.frustumCulled = false; sparks.renderOrder = 8; scene.add(sparks);
const rings = [0, 1, 2].map(() => { const m = new T.Mesh(new T.RingGeometry(.82, 1, 56), new T.MeshBasicMaterial(glow({ side: T.DoubleSide }))); m.visible = false; m.renderOrder = 7; scene.add(m); return m; }), shine = new T.Sprite(new T.SpriteMaterial(glow({ map: sprite }))); shine.visible = false; shine.renderOrder = 7; scene.add(shine);
let pickT = 9, pickP = new T.Vector3(), roll = 0;
const pick3 = (kind, x, y, z, n) => {
  const orb = kind === 'orb', cols = (orb ? ['#ffc02a', '#fff2b0', '#ff7a1c'] : ['#8dffb0', '#fffbd0', '#4fd8ff']).map(c => new T.Color(c)), cnt = calm ? 24 : orb ? 90 + n * 8 : 70; pickT = 0; pickP.set(x, y, z); if (orb && !calm) roll = 1;
  for (let k = 0; k < cnt; k++) { const i = bi = (bi + 1) % NB, a = Math.random() * 6.283, s = (orb ? 9 : 7) + Math.random() * (orb ? 20 : 13), c = cols[k % 3]; bp.set([x, y, z], i * 3); bv.set([Math.cos(a) * s, Math.sin(a) * s + 5, Math.random() * 7], i * 3); bb.set([c.r, c.g, c.b], i * 3); bl[i] = .7 + Math.random() * .5; }
  rings.forEach((r, i) => r.material.color.copy(cols[i])); shine.material.color.copy(cols[0]);
};
const glowStep = dt => {
  for (let i = 0; i < NB; i++) { if (bl[i] <= 0) { bc[i * 3] = bc[i * 3 + 1] = bc[i * 3 + 2] = 0; continue; } bl[i] -= dt; const f = Math.exp(-dt * 2.4), k = Math.min(1, Math.max(0, bl[i]) * 2) * (.65 + Math.random() * .7); bv[i * 3] *= f; bv[i * 3 + 1] = bv[i * 3 + 1] * f - 9 * dt; for (let j = 0; j < 3; j++) { bp[i * 3 + j] += bv[i * 3 + j] * dt; bc[i * 3 + j] = bb[i * 3 + j] * k; } }
  bg.attributes.position.needsUpdate = bg.attributes.color.needsUpdate = true; pickT += dt;
  rings.forEach((r, i) => { const k = (pickT - i * .09) / .65; r.visible = k > 0 && k < 1; if (r.visible) { r.position.copy(pickP); r.quaternion.copy(cam.quaternion); r.scale.setScalar(1.5 + 10 * (1 - (1 - k) * (1 - k)) * (1 - i * .18)); r.material.opacity = (1 - k) * .95; } });
  const k = pickT / .4; shine.visible = k < 1; if (shine.visible) { shine.position.copy(pickP); shine.scale.setScalar(7 + k * 12); shine.material.opacity = (1 - k) * .9; } roll = Math.max(0, roll - dt / .65);
};
const again = (e, c) => { e.classList.remove(c); void e.offsetWidth; e.classList.add(c); };
const pop = (text, kind) => { const e = $('pop'); placePop(); e.textContent = text; e.className = kind; again(e, 'on'); again($(kind === 'orb' ? 'orbs' : 'st').parentNode, 'got'); };
/* 滝壺に落ちた瞬間:水柱、横へ広がる水の冠、水面の波紋。そのあと画面ごと水中へ沈む(#dive) */
const waves = [0, 1, 2, 3].map(() => { const m = new T.Mesh(new T.RingGeometry(.8, 1, 64).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, depthWrite: false, depthTest: false, fog: false, side: T.DoubleSide })); m.visible = false; m.renderOrder = 3; scene.add(m); return m; });
let splT = 9, splX = 0, splN = 0; const splZ = fallZ(0) + 5, splash = x => { splT = 0; splN = 0; splX = x; };
const splashStep = dt => {
  splT += dt; const n = KG.low ? .6 : 1;
  if (splN === 0 && splT < 1) { splN = 1; puff(190 * n, splX, 1, splZ, 0, 50, 2, 13, 1.9, 2.1); for (let k = 0; k < 26 * n; k++) { const a = k / (26 * n) * 6.283; puff(5, splX + Math.cos(a) * 3, 1, splZ + Math.sin(a) * 2, Math.cos(a) * 24, 25, Math.sin(a) * 12, 5, 1.7, 1.6); } }
  else if (splN === 1 && splT > .16 && splT < 1) { splN = 2; puff(150 * n, splX, 1, splZ, 0, 36, 2, 13, 2.2, 1.8); }
  waves.forEach((w, i) => { const k = (splT - i * .2) / 1.5; w.visible = k > 0 && k < 1; if (w.visible) { w.position.set(splX, .8, splZ + 3); w.scale.setScalar(3 + 34 * Math.sqrt(k)); w.material.opacity = (1 - k) * .85; } });
};
const surface = () => { delete document.body.dataset.end; delete document.body.dataset.dive; splT = 9; KG.audio.height(0); };
let sinkV = 0; /* 0=浮いている・登っている 1=はっきり落ちている */
const sprayStep = dt => { for (let i = 0; i < NP; i++) { if (sp.l[i] <= 0) { sp.a[i * 2 + 1] = 0; continue; } sp.l[i] -= dt * 1.5; sp.v[i * 3 + 1] -= 32 * dt; for (let k = 0; k < 3; k++) sp.p[i * 3 + k] += sp.v[i * 3 + k] * dt; sp.a[i * 2 + 1] = clamp(sp.l[i], 0, 1) * .75; } sg.attributes.position.needsUpdate = sg.attributes.aA.needsUpdate = true; };

/* 入力:左・右・上がる の3つだけ */
const inp = { l: false, r: false, u: false }, held = { l: new Set(), r: new Set(), u: new Set() };
const set = (k, id, on) => { on ? held[k].add(id) : held[k].delete(id); inp[k] = held[k].size > 0; $({ l: 'bL', r: 'bR', u: 'bU' }[k]).classList.toggle('on', inp[k]); };
const release = () => { for (const k in held) { held[k].clear(); set(k, 0, false); } };
for (const [id, k] of [['bL', 'l'], ['bR', 'r'], ['bU', 'u']]) { const b = $(id); b.addEventListener('pointerdown', e => { e.preventDefault(); try { b.setPointerCapture(e.pointerId); } catch (x) { /* 任意 */ } set(k, e.pointerId, true); }); for (const n of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(n, e => set(k, e.pointerId, false)); }
const KEY = { ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r', ArrowUp: 'u', KeyW: 'u', Space: 'u' };
addEventListener('keydown', e => { const s = document.body.dataset.screen; if (s === 'play' && KEY[e.code]) { e.preventDefault(); set(KEY[e.code], e.code, true); } else if (e.code === 'KeyP' || e.code === 'Escape') { if (s === 'how') goHome(); if (s === 'play') pause(); else if (s === 'pause') goResume(); } });
/* キーボードの説明は、マウスのある端末(パソコン)だけに出す */
if (Ads.native || !matchMedia('(hover: hover) and (pointer: fine)').matches || /Android|iPhone|iPad|Mobile/i.test(navigator.userAgent)) document.body.classList.add('touch');
addEventListener('keyup', e => { if (KEY[e.code]) set(KEY[e.code], e.code, false); });
addEventListener('contextmenu', e => e.preventDefault());

/* 進行 */
const STAGES = [0, 24, 46, 78]; // 滝壺・十二滝・柱状節理・落ち口が始まる高さ(m)
let mode = 'title', G = null, mt = 0, stage = -1, sayT = 0, t = 0, shake = 0, bestY = store.get('height', 0), fallSpin = 0, hintT = 0, seed = 0;
const say = (a, b, d = 2.6) => { const e = $('say'); e.textContent = ''; const h = document.createElement('b'); h.textContent = a; e.append(h, b || ''); e.classList.add('on'); sayT = d; placePop(); };
/* 取ったときの文字は、説明の文字が出ていればその下に置く */
const placePop = () => { const s = $('say'); $('pop').style.top = Math.max(innerHeight * .4, s.classList.contains('on') ? s.getBoundingClientRect().bottom + 6 : 0) + 'px'; };
const showBest = () => { const b = store.get('time', null); $('bestT').textContent = b !== null ? `${tr('best')} ${fmt(b, 1)}` : bestY ? `${tr('high')} ${Math.floor(metres(bestY))}m` : ''; };
const pick = s => { season = s; store.set('season', s); world.setSeason(s); gl.shadowMap.needsUpdate = true; reflect(); document.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', b.dataset.s === s)); };
document.querySelectorAll('[data-s]').forEach(b => b.onclick = () => pick(b.dataset.s));
const begin = () => {
  KG.audio.start(); KG.audio.music(true); dropProps(); release(); seed = (Math.random() * 1e9) | 0; G = KGSim.create(KG.rng(seed));
  KG.game = G; // @web-only
  mode = 'intro'; mt = 0; stage = -1; fallSpin = 0; hintT = 0; surface(); dragon.visible = false; koi.visible = true; koi.scale.setScalar(1); KG.cheer = .12; delete document.body.dataset.win; $('altB').style.bottom = bestY / H * 100 + '%'; screen('play'); document.activeElement && document.activeElement.blur(); from.copy(cam.position); fromL.copy(look); hud();
};
/* シェア:端末の共有メニュー、なければ文面をコピー */
let shareText = ''; const TAGS = ' #KegonFalls #華厳の滝 #日光';
const copy = async s => { try { await navigator.clipboard.writeText(s); return true; } catch (e) { const a = document.createElement('textarea'); a.value = s; a.style.cssText = 'position:fixed;opacity:0'; document.body.append(a); a.select(); let ok = false; try { ok = document.execCommand('copy'); } catch (x) { /* 下で表示 */ } a.remove(); return ok; } };
$('share').onclick = async () => {
  const S = plugin('Share'); if (S) { try { await S.share({ title: tr('title'), text: shareText, url: SHARE_URL, dialogTitle: tr('share') }); } catch (e) { /* 取り消し */ } return; }
  if (navigator.share) { try { await navigator.share({ title: tr('title'), text: shareText, url: SHARE_URL }); return; } catch (e) { if (e.name === 'AbortError') return; } }
  $('share').textContent = await copy(shareText + '\n' + SHARE_URL) ? tr('copied') : tr('noShare');
};
const home = () => { surface(); mode = 'title'; G = null; dropProps(); dragon.visible = false; KG.audio.start(); KG.audio.music(false); KG.audio.height(.1); delete document.body.dataset.win; world.U.uSurge.value.w = 0; showBest(); screen('title'); };
const pause = () => { if (mode !== 'play' && mode !== 'intro') return; release(); screen('pause'); KG.audio.pause(true); }, resume = () => { screen('play'); KG.audio.pause(false); last = performance.now(); };
$('howB').onclick = () => { screen('how'); $('how').scrollTop = 0; }; 
/* 開始・再開・もう一度・トップへ戻る の前に全画面広告(アプリのみ。Web 版はすぐ進む) */
let busy = false;
const viaAd = fn => () => { if (!Ads.available) return fn(); if (busy) return; busy = true; KG.audio.start(); Ads.showInterstitial().catch(() => {}).then(() => { busy = false; fn(); }); };
/* 音が全部できてから始める。ふつうはページを開いている間に終わっている */
const adBegin = viaAd(begin), goBegin = () => { if (busy) return; KG.audio.start(); if (KG.audio.loaded) return adBegin(); busy = true; document.body.classList.add('wait'); KG.audio.ready.then(() => { busy = false; KG.audio.loaded = true; document.body.classList.remove('wait'); adBegin(); }); };
const goHome = viaAd(home), goResume = viaAd(resume);
for (const id of ['start', 'howGo', 'again']) $(id).onclick = goBegin;
$('pauseB').onclick = pause; $('resume').onclick = goResume; document.querySelectorAll('.home').forEach(b => b.onclick = goHome);

/* 落ちたときの復活(リワード広告を最後まで見たときだけ。1 回の挑戦で 3 回まで) */
let offer = 0;
const askRevive = () => { offer = 9; $('rvMsg').textContent = tr('rvB'); $('rvGo').disabled = false; screen('revive'); };
const giveUp = () => { offer = 0; screen('result'); $('again').focus(); };
$('rvNo').onclick = () => { if (!busy) giveUp(); };
$('rvGo').onclick = async () => {
  if (busy || document.body.dataset.screen !== 'revive') return; busy = true; $('rvGo').disabled = true;
  const res = await Ads.showRewarded().catch(() => 'unavailable'); busy = false;
  if (res !== 'rewarded') { if (res === 'unavailable') { $('rvMsg').textContent = tr('rvFail'); offer = 1.8; } else giveUp(); return; }
  offer = 0; G.revive(); mode = 'play'; mt = 0; acc = 0; fallSpin = 0; koi.visible = true; dropProps(); release(); surface(); KG.audio.start(); KG.audio.music(true); screen('play'); say(tr('rvC', { n: G.revives }), '', 1.8);
};

/* Android の戻るボタン:プレイ中は休憩、トップと結果ではアプリを終える */
if (plugin('App')) plugin('App').addListener('backButton', () => { if (busy || Ads.showing) return; const s = document.body.dataset.screen; if (s === 'play') { if (mode === 'play' || mode === 'intro') pause(); } else if (s === 'pause') goResume(); else if (s === 'how') goHome(); else if (s === 'revive') giveUp(); else plugin('App').exitApp(); });
addEventListener('blur', pause); document.addEventListener('visibilitychange', () => { KG.audio.away(document.hidden); if (document.hidden) pause(); });
let muted = store.get('mute', false); const mute = m => { muted = m; store.set('mute', m); KG.audio.mute(m); $('mute').textContent = tr(m ? 'off' : 'on'); }; $('mute').onclick = () => mute(!muted); mute(muted);

/* 言語の切り替え。長い語はボタンに収まるまで字を縮める */
function setLang(l) {
  if (!LANGS[l]) l = 'en'; KGI18n.lang = l; const rtl = l === 'ar' || l === 'ur', d = document.documentElement; d.lang = l; $('lang').value = l; document.title = tr('title');
  document.querySelectorAll('[data-t]').forEach(e => { e.textContent = tr(e.dataset.t); });
  document.querySelectorAll('.menu, .sheet, .card > div, #say, .st label').forEach(e => { e.dir = rtl ? 'rtl' : 'ltr'; });
  const h = $('h1'), parts = l === 'ja' ? ['鯉の', '華厳の滝登り'] : [tr('title')]; h.className = l === 'ja' || l === 'zh-Hant' ? 'v' : ''; h.dir = rtl ? 'rtl' : 'ltr'; h.replaceChildren(...parts.map(x => { const s = document.createElement('span'); s.textContent = x; return s; }));
  $('intro').replaceChildren(...tr('intro').split('*').map((x, i) => { if (!(i % 2)) return x; const b = document.createElement('b'); b.textContent = x; return b; }));
  $('privacy').href = l === 'ja' ? 'https://techgym.jp/privacy-policy/' : 'https://techgym.jp/privacy-policy-en/';
  mute(muted); showBest(); fit();
}
function fit() { for (const id of ['bL', 'bR', 'bU']) { const b = $(id), w = b.clientWidth || (id === 'bU' ? Math.min(132, Math.max(100, innerWidth * .28)) : Math.min(104, Math.max(76, innerWidth * .21))), g = cvs.getContext('2d'); let s = 24; for (; s > 11; s--) { g.font = `700 ${s}px ${getComputedStyle(b).fontFamily}`; if (g.measureText(b.textContent).width < w - 20) break; } b.style.fontSize = s + 'px'; } }
const cvs = document.createElement('canvas'); addEventListener('resize', fit);
$('lang').append(...Object.keys(LANGS).map(l => new Option(LANGS[l].name, l))); $('lang').onchange = e => { store.set('lang', e.target.value); setLang(e.target.value); e.target.blur(); };

function finish(win) {
  const h = Math.floor(metres(G.best)), up = G.best > bestY; if (win) G.best = H; if (up) { bestY = G.best; store.set('height', bestY); }
  release(); KG.audio.music(false); mt = 0; document.body.dataset.end = 1; $('say').classList.remove('on');
  $('share').textContent = tr('share');
  const rv = G.revives ? tr('rvC', { n: G.revives }) : '', rvS = rv && ` (${rv})`;
  if (win) {
    const old = store.get('time', null), rec = !G.revives && (old === null || G.t < old); if (rec) store.set('time', G.t);
    mode = 'win'; G.y = H; hud(); KG.cheer = 2; dragon.setKind(G.orbs >= 10 ? 'gold' : G.orbs >= 5 ? 'red' : 'blue'); KG.audio.win(); $('flash').style.opacity = calm ? .4 : 1;
    $('rT').textContent = tr(G.orbs >= 10 ? 'gold' : G.orbs >= 5 ? 'red' : 'blue');
    $('rB').textContent = fmt(G.t, 1); shareText = `【${tr('title')}】 ` + tr('shWin', { t: fmt(G.t, 1), o: G.orbs }) + rvS + TAGS; $('rS').textContent = [rec ? tr('rec') : old !== null ? `${tr('best')} ${fmt(old, 1)}` : '', `${tr('orbs')} ${G.orbs}/10`, rv].filter(Boolean).join(' / ');
  } else {
    mode = 'lose'; hud(); KG.audio.splash(); KG.audio.height(0, 1); splash(G.x); shake = calm ? 0 : 2.4; if (!calm) $('flash').style.opacity = .4; document.body.dataset.dive = 1; $('pop').className = ''; say(tr('fell'), '', 2.4);
    $('rT').textContent = tr('fell'); $('rB').textContent = h + 'm'; shareText = `【${tr('title')}】 ` + tr('shLose', { n: h }) + rvS + TAGS; $('rS').textContent = tr('remain', { n: 97 - h }) + ` / ${tr('high')} ${Math.floor(metres(bestY))}m` + (rv && ' / ' + rv);
  }
}
function hud() {
  $('time').textContent = fmt(G.t); $('orbs').textContent = G.orbs; $('st').style.width = G.st + '%'; const c = $('hud').classList; c.toggle('low', G.st < 28); c.toggle('tired', G.tired); const s = G.state === 'play' && sinkV > .35, u = G.state === 'play' && G.vy > 1.5; c.toggle('sink', s);
  $('alt').textContent = (s ? '▼ ' : u ? '▲ ' : '') + Math.floor(metres(G.y)) + 'm'; $('altK').style.bottom = $('alt').style.bottom = clamp(G.y / H, 0, 1) * 100 + '%';
}
function sync(dt) {
  const seen = new Set();
  for (const o of [...G.items, ...G.foes]) {
    if (o.got || o.y > G.y + 100 || o.y < G.y - 45) continue; seen.add(o.id); let m = props.get(o.id); if (!m) { m = make[o.kind](o); props.set(o.id, m); scene.add(m); }
    m.position.set(o.x, o.y, fallZ(o.y) + (o.kind === 'crag' ? 1.4 : 1.9)); if (m.userData.spin) { m.userData.spin.rotation.x += dt * 4; m.userData.spin.rotation.z += dt * o.sp; } if (m.userData.roll) m.userData.roll.rotation.x += dt * 5; if (o.kind === 'food') { m.rotation.y = t * 1.6; }
    if (o.kind === 'crag' && Math.random() < dt * 12) puff(1, o.x, o.y + 2, m.position.z + 1, 0, 8, 4, 8, .8);
  }
  props.forEach((m, id) => { if (!seen.has(id)) { scene.remove(m); props.delete(id); } });
}

/* カメラ */
const from = new T.Vector3(), fromL = new T.Vector3(), look = new T.Vector3(0, 200, 0), pos = new T.Vector3(), aim = new T.Vector3(); let fov = 50;
const camPlay = (x, y) => { const p = KG.portrait; pos.set(x * .72, Math.max(3.5, y - (p ? 13 : 11.5)), fallZ(y) + (p ? 21 : 18.5)); aim.set(x * .8, Math.max(9, y + (p ? 8 : 8.5)), fallZ(y + 8) - 1); };
const camTitle = () => { const a = calm ? 0 : Math.sin(t * .1) * 34; if (KG.portrait) { pos.set(10 + a, 400, 600); aim.set(0, 128, 0); } else { pos.set(30 + a, 366, 470); aim.set(26, 212, 0); } };

function frame(dt) {
  t += dt; mt += dt; let blend = 1, f = KG.portrait ? 66 : 56;
  if (sayT > 0 && (sayT -= dt) <= 0) $('say').classList.remove('on');
  const fl = $('flash'); if (+fl.style.opacity > 0) fl.style.opacity = Math.max(0, fl.style.opacity - dt * .8);
  if (mode === 'title') { camTitle(); blend = Math.min(1, dt * 3); f = KG.portrait ? 62 : 50; koi.visible = false; KG.birdY = 180; world.U.uKoi.value.z = 0; }
  else if (mode === 'intro') {
    const D = calm ? .6 : 2.8, k = smooth(0, D, mt), j = smooth(D - .9, D, mt); koi.position.set(0, lerp(-6, G.y, j), fallZ(G.y) + 1.4 + (1 - j) * 6); koi.rotation.set(-.35 * (1 - j), 0, 0); koi.swim(dt, { effort: .9, tired: false, turn: 0 }); if (j > 0 && j < .5) puff(5, 0, 1, 14, 0, 16, 5, 10, 1.4);
    camPlay(0, G.y); pos.lerpVectors(from, pos, k); aim.lerpVectors(fromL, aim, k); pos.y = Math.max(pos.y, 3.5); f = lerp(50, f, k); if (mt >= D) { mode = 'play'; mt = 0; }
  } else if (mode === 'play') {
    acc += dt; let n = 0; while (acc >= 1 / 60 && n++ < 6) { G.step(inp, 1 / 60); acc -= 1 / 60; } if (n >= 6) acc = 0;
    for (const e of G.ev.splice(0)) { const z = fallZ(G.y) + 2;
      if (e === 'hit') { KG.audio.hit(); shake = calm ? 0 : 1; puff(36, G.x, G.y + 1, z, 0, 9, 7, 13, 1.1); } else if (e === 'orb') { KG.audio.orb(G.orbs); pick3('orb', G.got.x, G.got.y, z + 1.5, G.orbs); pop(G.got.m + 'm', 'orb'); puff(26, G.x, G.y + 2, z, 0, 10, 5, 12, .9); if (!calm) { fl.style.opacity = .3; shake = .35; } } else if (e === 'food') { KG.audio.food(); pick3('food', G.got.x, G.got.y, z + 1.5, 0); pop(tr('stamina') + ' +' + KGSim.TUNE.food, 'food'); puff(20, G.x, G.y + 2, z, 0, 9, 5, 10, .8); }
      else if (e === 'doom') { KG.audio.doom(); shake = calm ? 0 : .8; puff(50, G.x, G.y, z, 0, 14, 6, 12, 1.2); }
      else if (e === 'tired') { say(tr('tired'), tr(G.lift >= 1 ? 'tiredIn' : 'tiredOut'), 2.4); KG.audio.surge(); } else if (e === 'surge') { say(tr('surge'), tr('surgeB'), 2.2); KG.audio.surge(); } }
    const m = metres(G.y); for (let i = STAGES.length - 1; i > stage; i--) if (m >= STAGES[i]) { stage = i; say(tr('s' + i), tr('s' + i + 'b'), 3.4); break; }
    if (G.lift < .3 && !G.tired) { hintT += dt; } else hintT = 0;
    const dn = clamp((-G.vy - 2.2) / 5, 0, 1); sinkV += (dn - sinkV) * Math.min(1, dt * 6);
    const p = koi.position, wild = G.stun > 0 || G.tired && G.lift < 1; const inC = G.lift >= 1;
    fallSpin += ((G.tired && !inC ? 1 : 0) - fallSpin) * Math.min(1, dt * 2.5);
    /* 気流の外では流れに押されて体が小刻みに揺れ、中では静かに漂う。これが見えない気流の手がかり */
    const jit = inC || calm ? 0 : .13 * (1 - G.lift); p.set(G.x + Math.sin(t * 41) * jit, G.y + Math.sin(t * 2.1) * .22 * (inC ? 1 : 0), fallZ(G.y) + 1.4 + fallSpin * 2 + (inC ? Math.sin(t * 1.6) * .15 : 0));
    koi.rotation.set(-.12 + clamp(G.vy, -20, 16) * .008 - fallSpin * .5 - sinkV * .4, clamp(G.vx, -12, 12) * .045 + (G.stun ? Math.sin(t * 28) * .5 : 0) + fallSpin * Math.sin(t * 5) * .9 + (roll > 0 ? (1 - roll) * (1 - roll) * (3 - 2 * (1 - roll)) * 6.283 : 0), -clamp(G.vx, -12, 12) * .042 + fallSpin * Math.sin(t * 3.1) * 1.1 + Math.sin(t * 1.3) * .05 + Math.sin(t * 33) * jit * .5 + sinkV * Math.sin(t * 6) * .32);
    if (sinkV > .25 && Math.random() < dt * 60 * sinkV) puff(2, G.x + (Math.random() - .5) * 13, G.y - 9 + Math.random() * 12, p.z + 1, 0, 26, 3, 3, .55);
    koi.swim(dt, { effort: G.up ? .45 + .55 * Math.min(1, G.hold / 2) : inC ? 0 : G.tired ? 0 : .2, tired: G.tired, turn: clamp(G.vx / 11, -1, 1), thrash: wild ? .5 : 0 });
    koi.children[0].material.emissiveIntensity = G.inv > 0 && Math.sin(t * 34) > 0 ? .75 : .16;
    if (Math.random() < dt * (inC && !G.up ? 7 : 34)) puff(1 + (G.up ? 2 : 0), G.x + (Math.random() - .5) * 1.4, G.y + (Math.random() < .5 ? 2.2 : -2.6), p.z, G.vx * .3, 4, 5, 5, .45);
    const S = world.U.uSurge.value; if (G.surge) { S.set(G.surge.x, G.surge.lo, G.surge.hi, 1); if (G.surge.lo < G.y + 60 && G.surge.lo > G.y - 25) puff(3, G.surge.x + (Math.random() - .5) * 6, G.surge.lo + 2, fallZ(G.surge.lo) + 2, 0, -12, 6, 9, 2); } else S.w = 0;
    world.U.uKoi.value.set(p.x, p.y, inC ? .75 : 1); KG.birdY = G.y + 12; KG.audio.height(G.y / H, sinkV); sync(dt); hud();
    camPlay(G.x, G.y); aim.y += sinkV * 2.5; f += sinkV * 9; blend = 1 - Math.exp(-dt * lerp(7, 5, sinkV)); f += G.up ? Math.min(1, G.hold / 2) * 7 : 0;
    if (G.state !== 'play') finish(G.state === 'win');
  } else if (mode === 'lose') { koi.position.y = -3 * Math.min(1, mt * 2); koi.visible = mt < .12; world.U.uKoi.value.z = 0; pos.set(G.x * .7, 15 - 9 * smooth(.7, 1.3, mt), 56); aim.set(G.x * .85, 13 - 7 * smooth(.7, 1.3, mt), splZ); blend = 1 - Math.exp(-dt * 11); if (mt > 2.3 && document.body.dataset.screen === 'play') { if (Ads.rewardable && G.revives < MAX_REVIVE && G.safe > 30) askRevive(); else giveUp(); }
    if (offer > 0 && !busy) { offer -= dt; $('rvBar').style.width = Math.max(0, offer / 9 * 100) + '%'; if (offer <= 0) giveUp(); } }
  else if (mode === 'win') {
    if (props.size) dropProps(); world.U.uKoi.value.z = 0; world.U.uSurge.value.w = 0; const a = mt - .9;
    if (a < 0) { const k = mt / .9; koi.position.set(G.x * (1 - k), lerp(H, H + 38, 1 - (1 - k) * (1 - k)), lerp(4, -16, k)); koi.rotation.set(-.3, k * 9, 0); koi.scale.setScalar(1 + k); koi.swim(dt, { effort: 1, turn: 0 }); puff(5, koi.position.x, koi.position.y - 3, koi.position.z, 0, -4, 3, 8, 1.4); } else { if (!dragon.visible) { dragon.visible = true; koi.visible = false; fl.style.opacity = calm ? .3 : .95; } dragon.fly(a); }
    pos.set(-8 + Math.sin(mt * .13) * 10, H + 40, KG.portrait ? 122 : 84); aim.set(12, H + (KG.portrait ? 34 : 46), -120); blend = 1 - Math.exp(-dt * 1.8); f = KG.portrait ? 72 : 60; if (mt > 4.2 && document.body.dataset.screen === 'play') { document.body.dataset.win = 1; screen('result'); $('again').focus(); }
  }
  cam.position.lerp(pos, blend); look.lerp(aim, blend); fov += (f - fov) * Math.min(1, dt * 4); if (mode === 'intro') fov = f; if (cam.fov !== fov) { cam.fov = fov; } cam.updateProjectionMatrix();
  shake = Math.max(0, shake - dt * 2.6); cam.lookAt(look.x + Math.sin(t * 61) * shake * .7, look.y + Math.sin(t * 53) * shake * .7, look.z);
  if (mode !== 'play') sinkV *= Math.exp(-dt * 6); world.U.uF.value += dt * lerp(1, .08, sinkV);
  sprayStep(dt); glowStep(dt); splashStep(dt); world.climbing(mode === 'play'); world.update(t, cam); 
  if (KG.skip) return; // @web-only
  gl.render(scene, cam);
}
let last = performance.now(), acc = 0, slow = 0;
const loop = now => { requestAnimationFrame(loop); const raw = (now - last) / 1000; last = now; if (document.body.dataset.screen === 'pause') return; 
  if (KG.manual) return; // @web-only
  slow += raw > .026 && raw < .3 ? 1 : slow > 0 ? -1 : 0; if (slow > (KG.low ? 24 : 50) && px > .8) { px = Math.max(.8, px * .8); slow = 0; size(); } frame(Math.min(.05, Math.max(.001, raw))); };
KG.gl = gl; KG.frame = frame; // @web-only
 setLang(store.get('lang', null) || KGI18n.guess(navigator.languages || [navigator.language || 'en'])); pick(season); camTitle(); cam.position.copy(pos); look.copy(aim); screen('title');
$('ver').textContent = window.APP_VERSION || ''; $('adSet').onclick = () => Ads.showPrivacyOptions(); Ads.initDone.then(() => { $('adSet').hidden = !Ads.privacyOptionsRequired; });
/* Google Play への案内はブラウザで遊ぶ人だけに出す(アプリ用のビルドでは要素ごと取り除く) */
if ($('storeLink') && !Ads.native && !document.referrer.startsWith('android-app://jp.techgym.nikko')) $('storeLink').hidden = false;
requestAnimationFrame(loop);
}
}
