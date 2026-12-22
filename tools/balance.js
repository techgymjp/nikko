/* 難易度の目安を測る: node tools/balance.js
   novice = 気流の位置を知らず、沈んだら左右に探り、「上がる」を押しすぎる人のモデル
   skilled = 気流をほぼ読めて、押す/休むを使い分ける人のモデル。実際の人で測った値ではない */
const { create, H } = require('../js/sim.js');
const rng = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const threat = (G, see) => G.foes.find(f => f.y > G.y - 1 && f.y - G.y < see && Math.abs(f.x - G.x) < f.hw + f.r + 1.3);
function novice(r, skill) { // skill 0..1
  let dir = 0, until = 0, u = false, uT = 0, goal = 0;
  return G => {
    if (G.t > until) { until = G.t + lerp(.42, .2, skill) + r() * .2; const f = threat(G, 28);
      if (f && r() < lerp(.55, .9, skill)) dir = f.x > G.x ? -1 : 1;
      else if (G.lift >= 1) dir = 0;
      else { const food = G.items.find(o => o.kind === 'food' && !o.got && o.y > G.y - 4 && o.y - G.y < 30); if (food && r() < lerp(.4, .95, skill)) goal = food.x; else if (Math.abs(goal - G.x) < 1.2 || r() < .1) goal = (r() * 2 - 1) * 9; dir = Math.abs(goal - G.x) < .8 ? 0 : goal > G.x ? 1 : -1; } }
    if (G.t > uT) { u = !u; uT = G.t + (u ? lerp(1.6, 1, skill) + r() * 1.8 : lerp(.4, 1.6, skill) + r() * 1.2); if (G.st < lerp(5, 35, skill)) { u = false; } }
    return { l: dir < 0, r: dir > 0, u };
  };
}
const lerp = (a, b, t) => a + (b - a) * t;
function skilled(r) {
  let dir = 0, until = 0, rest = false;
  return G => {
    if (G.t > until) { if (G.doomed) return {}; until = G.t + .13 + r() * .08;
      const cs = G.cur.filter(c => G.y + 1 >= c.y0 && G.y < c.y1), c = cs[cs.length - 1]; let gx = G.centerOf(c, G.y) + (r() - .5) * 1.4;
      const f = threat(G, 24); if (f) gx = f.x + (G.x >= f.x ? 1 : -1) * (f.hw + f.r + 1.8);
      if (G.surge && G.surge.lo < G.y + 45 && Math.abs(gx - G.surge.x) < 4.6) gx = G.surge.x + (G.surge.x > 0 ? -5 : 5);
      dir = Math.abs(gx - G.x) < .7 ? 0 : gx > G.x ? 1 : -1; }
    if (G.st < 30) rest = true; if (G.st > 62) rest = false;
    return { l: dir < 0, r: dir > 0, u: G.lift < 1 ? G.st > 3 : !rest && G.hold < 1.3 };
  };
}
const N = +process.argv[2] || 1000, tune = JSON.parse(process.argv[3] || '{}');
const run = (name, mk) => { let w = 0, h = [], t = 0, lt = []; for (let i = 0; i < N; i++) { const G = create(rng(i + 1), tune), b = mk(rng(i + 9999)); while (G.state === 'play' && G.t < 240) G.step(b(G), 1 / 60); if (G.state === 'win') { w++; t += G.t; } else lt.push(G.t); h.push(G.best / 3); } h.sort((a, b) => a - b); console.log(name.padEnd(14), 'クリア率', (w / N * 100).toFixed(1) + '%', '最高到達の中央値', h[N >> 1].toFixed(0) + 'm', '失敗までの中央値 ' + (lt.sort((a, b) => a - b)[lt.length >> 1] || 0).toFixed(0) + '秒', w ? '平均タイム ' + (t / w).toFixed(0) + '秒' : ''); };
run('初心者(下)', r => novice(r, 0)); run('初心者(中)', r => novice(r, .5)); run('初心者(上)', r => novice(r, 1)); run('熟練者', skilled);
