/* ゲームのルール(描画なし)。ブラウザでも Node でも動く。数値の調整は TUNE で行う */
(function (root) {
const H = 291; // 97m × 3
const TUNE = {
  start: 16, side: 11, sideGrip: 9,
  half: 2.35,            // 上昇気流の半幅
  swim: 5.5, swimMax: 10, accel: 2.0,   // 「上がる」の初速・加速の上乗せ・最高速までの秒数
  drain: 11, drainMax: 16,              // 毎秒のスタミナ消費と、押し続けたときの上乗せ
  regen: 18,             // 気流の中で「上がる」を離している間の回復
  recover: 14,           // 力尽きたあと、再び泳げるようになる値
  sink: -8, sinkMax: -20, sinkT: 2.4,   // 気流の外:沈み始めの速さ・沈み続けたときの速さ・そこまでの秒数
  fall: -34, doom: 1.5, plunge: -68,    // 力尽きて落ちる速さ・気流に戻れる猶予の秒数・そのあと滝壺まで落ちる速さ
  every: [4.4, 2.8],     // 落下物の間隔(下→上)
  dmg: { rock: 24, log: 20, crag: 16 }, food: 26, orbs: 10,
};
const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, t) => a + (b - a) * t;
const half = y => lerp(13.5, 10.5, clamp(y / H, 0, 1)) - 1.6;

function create(rnd, tune) {
  const K = Object.assign({}, TUNE, tune), G = { t: 0, x: 0, y: K.start, vx: 0, vy: 0, st: 100, hold: 0, tired: false, stun: 0, inv: 0, lift: 1, out: 0, tiredOut: 0, doomed: false, got: null, hits: 0, orbs: 0, revives: 0, safe: K.start, best: K.start, state: 'play', cur: [], items: [], foes: [], surge: null, ev: [], id: 0 };
  /* 気流:高さごとに区切れ、横にゆらぐ。次の気流は前の終わりに少し重なって始まる */
  let y = -20, x = 0, i = 0;
  while (y < H) {
    const len = i ? 34 + rnd() * 20 : 62, first = !i;
    G.cur.push({ y0: y, y1: y + len, x, a: first ? .8 : 1.2 + rnd() * 1.2, k: .09 + rnd() * .07, p: rnd() * 6.3, b: first ? .4 : .7 + rnd() * .7, w: .45 + rnd() * .5, h: K.half * (first ? 1.5 : 1) });
    y += len - 12; let s = rnd() < .5 ? -1 : 1; const d = 6 + rnd() * 3.5; if (Math.abs(x + s * d) > 7) s = -s; x = clamp(x + s * d, -7.2, 7.2); i++;
  }
  G.cur[G.cur.length - 1].y1 = H + 40;
  const cx = (c, y) => c.x + c.a * Math.sin(y * c.k + c.p) + c.b * Math.sin(G.t * c.w + c.p * 2);
  G.centerOf = cx;
  /* 高さの目安になるよう、置く標高は毎回同じ(m)。宝珠は10mごとで気流の外、湯波はその中間で気流の中、岩は宝珠の3m上。横の位置だけコースで変わる */
  const at = m => [m * 3, G.cur.find(c => m * 3 >= c.y0 && m * 3 < c.y1)];
  for (let m = 15; m <= 85; m += 10) { const [y, c] = at(m); G.items.push({ id: G.id++, kind: 'food', y, m, x: c.x + c.a * Math.sin(y * c.k + c.p), r: 1.9 }); }
  for (const m of [10, 20, 30, 40, 50, 60, 70, 80, 90, 95]) { const [y, c] = at(m), s = c.x > 0 ? -1 : 1; G.items.push({ id: G.id++, kind: 'orb', y, m, x: clamp(c.x + s * (5 + rnd() * 2), -9, 9), r: 1.9 }); }
  for (let m = 23; m <= 83; m += 10) { const [y, c] = at(m), s = rnd() < .5 ? -1 : 1; let ox = c.x + s * (7 + rnd() * 3); if (Math.abs(ox) > 9) ox = c.x - s * 8; G.items.push({ id: G.id++, kind: 'crag', y, m, x: clamp(ox, -9.5, 9.5), r: 1.9 }); }
  let nextFoe = 5, nextSurge = 24;

  G.liftAt = (x, y) => { let l = 0; for (const c of G.cur) { if (y < c.y0 || y > c.y1) continue; const e = Math.abs(x - cx(c, y)) / c.h; l = Math.max(l, clamp((1.3 - e) / .3, 0, 1)); } return l; };
  const hurt = kind => { if (G.inv > 0) return; G.st = Math.max(0, G.st - K.dmg[kind]); if (G.st <= 0) G.tired = true; G.stun = .55; G.inv = 1.5; G.hold = 0; G.vy = Math.min(G.vy, -9); G.hits++; G.ev.push('hit'); };

  G.step = (inp, dt) => {
    if (G.state !== 'play') return;
    G.t += dt; G.stun = Math.max(0, G.stun - dt); G.inv = Math.max(0, G.inv - dt);
    const dir = G.stun ? 0 : (inp.r ? 1 : 0) - (inp.l ? 1 : 0);
    G.vx += (dir * K.side - G.vx) * Math.min(1, dt * K.sideGrip); G.x += G.vx * dt; const hw = half(G.y); if (Math.abs(G.x) > hw) { G.x = clamp(G.x, -hw, hw); G.vx = 0; }
    const s = G.surge, inS = !!(s && Math.abs(G.x - s.x) < 3.7 && G.y > s.lo && G.y < s.hi); G.inSurge = inS;
    G.lift = inS || G.doomed ? 0 : G.liftAt(G.x, G.y); const inC = G.lift >= 1;
    const up = inp.u && !G.tired && !G.stun; let swim = 0; G.up = up;
    if (up) { G.hold += dt; const a = Math.min(1, G.hold / K.accel); swim = K.swim + K.swimMax * a; G.st -= (K.drain + K.drainMax * a) * dt; if (G.st <= 0) { G.st = 0; G.tired = true; G.ev.push('tired'); } }
    else { G.hold = 0; if (inC && !inp.u) { G.st = Math.min(100, G.st + K.regen * dt); if (G.tired && G.st >= K.recover) { G.tired = false; G.ev.push('ready'); } } }
    if (inC && !G.tired) G.safe = Math.max(G.safe, G.y);
    G.out = inC ? 0 : up ? Math.max(0, G.out - dt) : G.out + dt; G.tiredOut = inC || !G.tired ? 0 : G.tiredOut + dt;
    if (G.tiredOut > K.doom && !G.doomed) { G.doomed = true; G.ev.push('doom'); }
    const out = G.doomed ? K.plunge : inS ? -17 : G.tired ? K.fall : up ? -2.6 + swim * .1 : lerp(K.sink, K.sinkMax, Math.min(1, G.out / K.sinkT));
    const tv = lerp(out, swim, G.lift); // 気流の中なら、泳がなくても速度はちょうどゼロ
    G.vy += (tv - G.vy) * Math.min(1, dt * (inC ? 5 : G.tired ? 1.1 : 2.6)); G.y += G.vy * dt; G.best = Math.max(G.best, G.y);
    for (const o of G.items) { if (o.got || G.doomed) continue; const d = Math.hypot(o.x - G.x, (o.y - G.y) * .8); if (d < o.r + .5) { if (o.kind === 'crag') { if (!G.inv) { hurt('crag'); G.vx = (G.x < o.x ? -1 : 1) * 13; } } else { o.got = true; G.got = o; if (o.kind === 'orb') { G.orbs++; G.ev.push('orb'); } else { G.st = Math.min(100, G.st + K.food); if (G.st >= K.recover) G.tired = false; G.ev.push('food'); } } } }
    if (G.t > nextFoe) { const p = clamp(G.y / H, 0, 1); nextFoe = G.t + lerp(K.every[0], K.every[1], p) * (.75 + rnd() * .5);
      if (H - G.y > 26) { const log = G.y > 55 && rnd() < .3, w = half(G.y); G.foes.push({ id: G.id++, kind: log ? 'log' : 'rock', x: clamp(rnd() < .6 ? G.x + (rnd() - .5) * 3 : (rnd() * 2 - 1) * w, -w, w), y: Math.min(G.y + 74, H + 1), v: log ? 13 : 15 + rnd() * 6, r: log ? 1 : 1.35 + rnd() * .75, hw: log ? 3.6 : 0, sp: rnd() * 4 - 2 }); } }
    for (const f of G.foes) { f.y -= f.v * dt; const dx = Math.max(0, Math.abs(f.x - G.x) - f.hw), dy = Math.max(0, Math.abs(f.y - G.y) - .9); if (Math.hypot(dx, dy) < f.r + .45) hurt(f.kind); }
    G.foes = G.foes.filter(f => f.y > 0 && f.y > G.y - 45);
    if (!G.surge && G.t > nextSurge && G.y > 95 && H - G.y > 50) { G.surge = { x: clamp(G.x, -8, 8), lo: G.y + 88, hi: G.y + 160 }; G.ev.push('surge'); }
    if (G.surge) { G.surge.lo -= 30 * dt; G.surge.hi -= 30 * dt; if (G.surge.hi < G.y - 40 || G.surge.hi < 0) { G.surge = null; nextSurge = G.t + 11 + rnd() * 7; } }
    if (G.y >= H - 2) G.state = 'win'; else if (G.y <= 2) { G.y = 2; G.state = 'lose'; }
  };
  /* 復活:いちばん高く登れた気流の中から再開する。コースも時計もそのまま続く */
  G.revive = () => { G.revives++; G.y = Math.min(G.safe, H - 10); const c = G.cur.filter(c => G.y >= c.y0 && G.y < c.y1).pop(); G.x = cx(c, G.y); Object.assign(G, { vx: 0, vy: 0, st: 100, hold: 0, tired: false, out: 0, tiredOut: 0, doomed: false, stun: 0, inv: 2.5, lift: 1, foes: [], surge: null, state: 'play' }); nextFoe = G.t + 3; nextSurge = Math.max(nextSurge, G.t + 9); };
  return G;
}
root.KGSim = { create, H, TUNE };
if (typeof module !== 'undefined') module.exports = root.KGSim;
})(typeof window !== 'undefined' ? window : globalThis);
