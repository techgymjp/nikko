/* 音はすべて WebAudio で合成(素材ファイルなし)。ページを開いたときに全部の音を作っておき、遊んでいる間は鳴らすだけにする */
{
const SR = 44100, SC = [293.66, 311.13, 392, 440, 466.16, 587.33, 622.25, 783.99]; /* 都節音階 */
let A = null, out, roar, roarF, muted = false, next = 0, step = 0, intensity = 0, playing = false, begun = false;
const lerpT = (a, b, t) => a + (b - a) * t;
const noise = (() => { const d = new Float32Array(SR * 3); let l = 0; for (let i = 0; i < d.length; i++) { l = l * .6 + (Math.random() * 2 - 1) * .4; d[i] = l; } return d; })();

/* 合成の部品。C は音を書き出すための OfflineAudioContext、t はその中での時刻 */
let C = null, nb = null;
const env = (g, t, v, d) => { g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + d); };
const osc = (type, f0, f1, t, v, d, glide) => { const o = C.createOscillator(), g = C.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + (glide || d)); env(g, t, v, d); o.connect(g).connect(C.destination); o.start(t); o.stop(t + d + .05); };
const koto = (f, t, v = .13) => { for (const [m, k, d] of [[1, 1, 1.3], [2.003, .35, .6], [3.01, .16, .3]]) osc('triangle', f * m * 1.012, f * m, t, v * k, d, .05); };
const bell = (f, t, v = .08) => { for (const [m, k, d] of [[1, 1, 1.1], [2.76, .5, .6], [5.4, .25, .3]]) osc('sine', f * m, f * m, t, v * k, d); };
const hiss = (t, v, d, f, q, f2) => { const s = C.createBufferSource(), b = C.createBiquadFilter(), g = C.createGain(); s.buffer = nb; b.type = 'bandpass'; b.frequency.setValueAtTime(f, t); if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + d); b.Q.value = q; env(g, t, v, d); s.connect(b).connect(g).connect(C.destination); s.start(t, Math.random()); s.stop(t + d + .05); };
const taiko = (t, v = .5, f = 92) => { osc('sine', f * 1.7, f * .62, t, v, .45, .22); hiss(t, v * .16, .05, 900, 1); };

/* 音の一覧:[長さ(秒), 作り方] */
const DEF = { taikoL: [.6, () => taiko(0, 1, 88)], taikoH: [.6, () => taiko(0, 1, 120)],
  hit: [.7, () => { taiko(0, .9, 60); hiss(0, .4, .2, 300, .8); }], surge: [1.8, () => hiss(0, .4, 1.6, 200, .5, 900)],
  /* 湯波:はずむ低音から駆け上がる琴と鈴 */
  food: [1.9, () => { taiko(0, .5, 130); osc('sine', 220, 900, 0, .22, .22); [2, 3, 5, 7].forEach((n, i) => koto(SC[n], .03 + i * .055, .2)); bell(SC[7] * 2, .27, .12); hiss(.02, .22, .45, 900, .8, 5200); }],
  /* 落下:力が抜けて、低く落ちていく */
  doom: [2, () => { osc('sawtooth', 420, 60, 0, .13, 1.5); osc('sine', 300, 42, 0, .35, 1.6); hiss(0, .5, 1.7, 1800, .6, 160); }],
  /* 滝壺:「ザッ」と水を割り、「ぶん」と沈み、しぶきが降って、泡がのぼる */
  splash: [3.2, () => { hiss(0, 1.5, .3, 3200, .5, 1100); hiss(.02, 1.3, .5, 900, .6, 300); osc('sine', 190, 38, .07, .95, .75, .4); osc('triangle', 95, 30, .09, .5, .6, .4); hiss(.12, 1, .9, 420, .6, 130); hiss(.55, .5, 1.1, 2600, .5, 900); for (let i = 0; i < 14; i++) { const t = .6 + i * .11 + Math.random() * .07, f = 170 + Math.random() * 260; osc('sine', f, f * 2.1, t, .2 * (1 - i / 17), .1); } }],
  win: [4, () => { [0, 2, 3, 5, 7].forEach((n, i) => koto(SC[n], i * .12, .16)); for (let i = 0; i < 9; i++) taiko(.7 + i * .11 * (1 - i * .04), .3 + i * .05); taiko(1.9, 1, 70); [0, 3, 5, 7].forEach(n => koto(SC[n], 1.9, .15)); }],
  lose: [2.6, () => [5, 4, 3, 1, 0].forEach((n, i) => koto(SC[n] / 2, i * .24, .17))] };
SC.forEach((f, i) => { DEF['k' + i] = [1.4, () => koto(f, 0, .5)]; });
/* 宝珠:集めるほど高く、長く、きらびやかに。10個目は太鼓の連打つき */
for (let n = 1; n <= 10; n++) DEF['orb' + n] = [n === 10 ? 3.2 : 2.3, () => { taiko(0, .75, 84); const k = 4 + (n >> 1), b = n % 3; for (let i = 0; i < k; i++) { const j = b + i; koto(SC[j % 8] * (j > 7 ? 2 : 1) * 2, i * .05, .2); } for (let i = 0; i < 6 + n; i++) bell(SC[(i * 3 + n) % 8] * 4, k * .05 + i * .055, .09 * (1 - i / 22)); hiss(0, .3, .7, 1400, .7, 8000); if (n === 10) for (let i = 0; i < 8; i++) taiko(.5 + i * .1, .4 + i * .07); }];

const BUF = {}, make = async (k, [d, f]) => { const c = new (window.OfflineAudioContext || window.webkitOfflineAudioContext)(1, Math.ceil(SR * (d + .1)), SR); C = c; nb = c.createBuffer(1, noise.length, SR); nb.getChannelData(0).set(noise); f(); C = null; BUF[k] = await c.startRendering(); };
const why = { idle: true }, sync = () => { if (A) (why.idle || why.pause || why.ad || why.away ? A.suspend() : A.resume()).catch(() => {}); };
/* 出口と滝の音も先に組み立てておく。最初の操作まで止めておく */
const setup = () => {
  A = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' }); out = A.createGain(); out.gain.value = muted ? 0 : .8; out.connect(A.createDynamicsCompressor()).connect(A.destination);
  const b = A.createBuffer(1, noise.length, SR), s = A.createBufferSource(); b.getChannelData(0).set(noise); s.buffer = b; s.loop = true; roarF = A.createBiquadFilter(); roarF.type = 'lowpass'; roarF.frequency.value = 700; roar = A.createGain(); roar.gain.value = .22; s.connect(roarF).connect(roar).connect(out); s.start(); sync(); setInterval(tick, 90);
};
const play = (k, v = 1, t = 0) => { if (!A || !BUF[k]) return; try { const s = A.createBufferSource(), g = A.createGain(); s.buffer = BUF[k]; g.gain.value = v; s.connect(g).connect(out); s.start(t); } catch (e) { /* 音が出なくても遊べる */ } };
const BEAT = [1, 0, 0, .45, 0, 0, .8, 0, 1, 0, .4, 0, .75, 0, .4, .5], MEL = [0, , 2, , 3, , , 2, 5, , 4, , 3, , 2, , 1, , 2, , 3, , 5, , 7, , 5, , 4, 3, , ,];
const tick = () => {
  if (!A || !playing) return; if (next < A.currentTime) next = A.currentTime + .05;
  while (next < A.currentTime + .3) { const b = BEAT[step % 16]; if (b && (step % 32 > 15 || b >= .75 || intensity > .45)) play(step % 8 === 6 ? 'taikoH' : 'taikoL', b * (.24 + intensity * .18), next); const m = MEL[step % 32]; if (m !== undefined && (step >> 5) % 4 !== 3) play('k' + (m + ((step >> 6) % 2) * 2) % 8, .15, next); step++; next += lerpT(.17, .125, intensity); }
};
const ready = (async () => { try { setup(); } catch (e) { A = null; return; } await Promise.all(Object.keys(DEF).map(k => make(k, DEF[k]).catch(() => {}))); })().then(() => { KG.audio.loaded = true; });
KG.audio = {
  loaded: false, count: () => [Object.keys(BUF).length, Object.keys(DEF).length],
  /* 全部の音ができるまで待つ。端末の都合でできないときも、8 秒で先へ進む */
  ready: Promise.race([ready, new Promise(r => setTimeout(r, 8000))]),
  start() { why.idle = why.pause = false; sync(); },
  music(on) { playing = on; if (on) { step = 0; next = 0; } },
  /* 止める理由(休憩・広告・別アプリ)が一つでも残っている間は鳴らさない */
  pause(p) { why.pause = p; sync(); }, hold(p) { why.ad = p; sync(); }, away(p) { why.away = p; sync(); },
  /* h=高さ、d=落ちている度合い。落ちると滝の音がこもって低くなる */
  height(h, d = 0) { intensity = h; if (A) { roar.gain.setTargetAtTime(lerpT(lerpT(.3, .13, h), .42, d), A.currentTime, .15); roarF.frequency.setTargetAtTime(lerpT(lerpT(520, 1500, h), 210, d), A.currentTime, .15); } },
  mute(m) { muted = m; if (A) out.gain.setTargetAtTime(m ? 0 : .8, A.currentTime, .03); },
  orb: n => play('orb' + Math.min(10, Math.max(1, n)), 1), food: () => play('food', 1), hit: () => play('hit'), surge: () => play('surge'), doom: () => play('doom'), win: () => play('win'), splash: () => { play('splash', 1.15); if (A) play('lose', 1, A.currentTime + 1.2); },
};
}
