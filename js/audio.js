/* 音はすべて WebAudio で合成(素材ファイルなし) */
{
let A = null, out, roar, roarF, buf, muted = false, timer = 0, next = 0, step = 0, intensity = 0, playing = false;
const SC = [293.66, 311.13, 392, 440, 466.16, 587.33, 622.25, 783.99]; /* 都節音階 */
const env = (g, t, v, d) => { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(v, t + .006); g.gain.exponentialRampToValueAtTime(.0001, t + d); };
const koto = (f, t, v = .13) => { for (const [m, k, d] of [[1, 1, 1.3], [2.003, .35, .6], [3.01, .16, .3]]) { const o = A.createOscillator(), g = A.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(f * m * 1.012, t); o.frequency.exponentialRampToValueAtTime(f * m, t + .05); env(g, t, v * k, d); o.connect(g).connect(out); o.start(t); o.stop(t + d + .05); } };
const taiko = (t, v = .5, f = 92) => { const o = A.createOscillator(), g = A.createGain(); o.frequency.setValueAtTime(f * 1.7, t); o.frequency.exponentialRampToValueAtTime(f * .62, t + .22); env(g, t, v, .45); o.connect(g).connect(out); o.start(t); o.stop(t + .5); hiss(t, v * .16, .05, 900, 1); };
const hiss = (t, v, d, f, q, f2) => { const s = A.createBufferSource(), b = A.createBiquadFilter(), g = A.createGain(); s.buffer = buf; b.type = 'bandpass'; b.frequency.setValueAtTime(f, t); if (f2) b.frequency.exponentialRampToValueAtTime(f2, t + d); b.Q.value = q; env(g, t, v, d); s.connect(b).connect(g).connect(out); s.start(t, Math.random()); s.stop(t + d + .05); };
const BEAT = [1, 0, 0, .45, 0, 0, .8, 0, 1, 0, .4, 0, .75, 0, .4, .5], MEL = [0, , 2, , 3, , , 2, 5, , 4, , 3, , 2, , 1, , 2, , 3, , 5, , 7, , 5, , 4, 3, , ,];
const tick = () => {
  if (!A || !playing) return; if (next < A.currentTime) next = A.currentTime + .05;
  while (next < A.currentTime + .3) { const b = BEAT[step % 16]; if (b && (step % 32 > 15 || b >= .75 || intensity > .45)) taiko(next, b * (.24 + intensity * .18), step % 8 === 6 ? 120 : 88); const m = MEL[step % 32]; if (m !== undefined && (step >> 5) % 4 !== 3) koto(SC[(m + ((step >> 6) % 2) * 2) % 8], next, .075); step++; next += lerpT(.17, .125, intensity); }
};
const lerpT = (a, b, t) => a + (b - a) * t;
const why = {}, sync = () => { if (A) why.pause || why.ad || why.away ? A.suspend() : A.resume(); };
const ok = f => (...a) => { if (A) try { f(A.currentTime, ...a); } catch (e) { /* 音が出なくても遊べる */ } };
KG.audio = {
  start() {
    why.pause = false; if (A) { sync(); return; }
    try {
      A = new (window.AudioContext || window.webkitAudioContext)(); out = A.createGain(); out.gain.value = muted ? 0 : .8; const comp = A.createDynamicsCompressor(); out.connect(comp).connect(A.destination);
      buf = A.createBuffer(1, A.sampleRate * 3, A.sampleRate); const d = buf.getChannelData(0); let l = 0; for (let i = 0; i < d.length; i++) { const w = Math.random() * 2 - 1; l = l * .6 + w * .4; d[i] = l; }
      const s = A.createBufferSource(); s.buffer = buf; s.loop = true; roarF = A.createBiquadFilter(); roarF.type = 'lowpass'; roarF.frequency.value = 700; roar = A.createGain(); roar.gain.value = .22; s.connect(roarF).connect(roar).connect(out); s.start(); timer = setInterval(tick, 90);
    } catch (e) { A = null; }
  },
  music(on) { playing = on; if (on) { step = 0; next = 0; } }, /* 止める理由(休憩・広告・別アプリ)が一つでも残っている間は鳴らさない */
  pause(p) { why.pause = p; sync(); }, hold(p) { why.ad = p; sync(); }, away(p) { why.away = p; sync(); },
  height(h) { intensity = h; if (A) { roar.gain.setTargetAtTime(lerpT(.3, .13, h), A.currentTime, .3); roarF.frequency.setTargetAtTime(lerpT(520, 1500, h), A.currentTime, .3); } },
  mute(m) { muted = m; if (A) out.gain.setTargetAtTime(m ? 0 : .8, A.currentTime, .03); },
  leap: ok(t => { hiss(t, .4, .35, 700, .8, 2600); }), land: ok(t => { hiss(t, .28, .25, 1500, .7, 500); }), hit: ok(t => { taiko(t, .9, 60); hiss(t, .4, .2, 300, .8); }),
  orb: ok((t, n) => { koto(SC[n % 8] * 2, t, .16); koto(SC[(n + 2) % 8] * 2, t + .08, .13); }), food: ok(t => { koto(SC[2], t, .15); koto(SC[5], t + .07, .15); }), surge: ok(t => { hiss(t, .4, 1.6, 200, .5, 900); }),
  win: ok(t => { [0, 2, 3, 5, 7].forEach((n, i) => koto(SC[n], t + i * .12, .16)); for (let i = 0; i < 9; i++) taiko(t + .7 + i * .11 * (1 - i * .04), .3 + i * .05); taiko(t + 1.9, 1, 70); [0, 3, 5, 7].forEach(n => koto(SC[n], t + 1.9, .15)); }),
  lose: ok(t => { [5, 4, 3, 1, 0].forEach((n, i) => koto(SC[n] / 2, t + i * .24, .17)); }),
};
}
