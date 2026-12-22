/* 紅白の鯉と、登り切った先の龍 */
{
const T = THREE, { lerp, clamp, smooth, hash } = KG;
const table = (a, s) => { for (let i = 1; i < a.length; i++) if (s <= a[i][0]) return lerp(a[i - 1][1], a[i][1], smooth(a[i - 1][0], a[i][0], s)); return a[a.length - 1][1]; };

/* 頭が +y、背が +z を向く。体長およそ 5.6 */
KG.createKoi = function () {
  const g = new T.Group(), cv = document.createElement('canvas'); cv.width = 512; cv.height = 1024;
  const c = cv.getContext('2d'); c.scale(2, 2); c.fillStyle = '#fffaf2'; c.fillRect(0, 0, 256, 512);
  c.fillStyle = '#cc2410';
  for (const [x, y, rx, ry] of [[64, 58, 26, 34], [54, 170, 46, 48], [84, 206, 34, 40], [70, 318, 42, 38], [48, 344, 26, 30], [66, 438, 30, 30]]) {
    c.beginPath(); for (let i = 0; i <= 40; i++) { const a = i / 40 * Math.PI * 2, k = 1 + .16 * Math.sin(a * 3 + x) + .1 * Math.sin(a * 5 + y); c.lineTo(x + Math.cos(a) * rx * k, y + Math.sin(a) * ry * k); } c.fill(); }
  c.lineWidth = 1.3; for (let j = 9; j < 48; j++) for (let i = -1; i < 17; i++) { const x = i * 16 + (j % 2) * 8, y = j * 10.6; c.strokeStyle = 'rgba(90,30,20,.2)'; c.beginPath(); c.arc(x, y, 8.6, .15, Math.PI - .15); c.stroke(); c.strokeStyle = 'rgba(255,255,255,.12)'; c.beginPath(); c.arc(x, y - 2, 7, .5, Math.PI - .5); c.stroke(); }
  /* 緋の縁の滲み、背の濃淡、頬の赤み */
  for (let i = 0; i < 2600; i++) { const x = KG.hash(i, 1) * 256, y = KG.hash(i, 2) * 512; c.fillStyle = i % 2 ? 'rgba(255,240,222,.05)' : 'rgba(120,40,20,.04)'; c.fillRect(x, y, 2 + KG.hash(i, 3) * 3, 2); }
  { const v = c.createLinearGradient(0, 0, 256, 0); v.addColorStop(0, 'rgba(255,255,255,0)'); v.addColorStop(.25, 'rgba(70,50,45,.16)'); v.addColorStop(.5, 'rgba(255,255,255,0)'); v.addColorStop(.75, 'rgba(255,255,255,.35)'); v.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = v; c.fillRect(0, 0, 256, 512); }
  const tex = new T.CanvasTexture(cv); tex.anisotropy = 4; tex.colorSpace = T.SRGBColorSpace; tex.flipY = false; tex.wrapS = T.RepeatWrapping;
  const W = [[0, .1], [.05, .33], [.13, .5], [.26, .66], [.42, .7], [.62, .54], [.82, .29], [1, .15]], NR = 46, NA = 30, L = 4, Y0 = 2.3;
  const p = [], uv = [], ix = [];
  for (let j = 0; j <= NR; j++) { const s = j / NR, w = table(W, s); for (let i = 0; i <= NA; i++) { const a = i / NA * Math.PI * 2; p.push(Math.cos(a) * w, Y0 - s * L, Math.sin(a) * w * (1.08 + .1 * s)); uv.push(i / NA, s); if (j < NR && i < NA) { const k = j * (NA + 1) + i; ix.push(k, k + NA + 2, k + NA + 1, k, k + 1, k + NA + 2); } } }
  const top = p.length / 3; p.push(0, Y0 + .1, 0); uv.push(.8, 0); for (let i = 0; i < NA; i++) ix.push(top, i + 1, i);
  const bg = new T.BufferGeometry(); bg.setAttribute('position', new T.Float32BufferAttribute(p, 3)); bg.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); bg.setIndex(ix); bg.computeVertexNormals();
  const body = new T.Mesh(bg, new T.MeshPhysicalMaterial({ map: tex, normalMap: KG.scaleTex, normalScale: new T.Vector2(.3, .3), roughness: .5, clearcoat: .55, clearcoatRoughness: .2, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: .16 }));
  /* ひれ:扇形の格子。[根元, 外向き, 長さ, 開き角, 種類] */
  const fp = [], fc = [], fi = [], kind = [];
  const fan = (ox, oy, oz, dx, dy, dz, ux, uy, uz, len, spread, k, notch) => {
    const nu = 30, nv = 9, b = fp.length / 3;
    for (let v = 0; v <= nv; v++) for (let u = 0; u <= nu; u++) { const t = v / nv, a = (u / nu * 2 - 1), l = len * t * (1 - notch * (1 - a * a)), an = a * spread, e = Math.cos(an) * l, f = Math.sin(an) * l + a * .1;
      fp.push(ox + dx * e + ux * f, oy + dy * e + uy * f, oz + dz * e + uz * f); const ray = .74 + .26 * (u % 2), r = k === 0 ? smooth(.55, 0, t) : 0; fc.push(1 * ray, lerp(.95, .28, r) * ray, lerp(.9, .15, r) * ray, lerp(1, .62, Math.pow(t, 1.5)) * (.86 + .14 * (u % 2))); kind.push(k);
      if (v < nv && u < nu) { const q = b + v * (nu + 1) + u; fi.push(q, q + 1, q + nu + 2, q, q + nu + 2, q + nu + 1); } }
  };
  fan(0, -1.6, 0, 0, -1, 0, .85, 0, .52, 2, .62, 0, .42);
  fan(.5, 1.15, -.05, .72, -.68, .1, .68, .72, 0, 1.5, .5, 1, .1); fan(-.5, 1.15, -.05, -.72, -.68, .1, -.68, .72, 0, 1.5, .5, 2, .1);
  fan(.42, -.35, -.25, .6, -.8, 0, .8, .6, 0, .85, .45, 1, .1); fan(-.42, -.35, -.25, -.6, -.8, 0, -.8, .6, 0, .85, .45, 2, .1);
  fan(0, .3, .62, .25, -.75, .6, 0, .75, .6, 1.15, .75, 3, .1);
  const fg = new T.BufferGeometry(); fg.setAttribute('position', new T.Float32BufferAttribute(fp, 3)); fg.setAttribute('color', new T.Float32BufferAttribute(fc, 4)); fg.setIndex(fi); fg.computeVertexNormals();
  const fins = new T.Mesh(fg, new T.MeshPhysicalMaterial({ vertexColors: true, side: T.DoubleSide, transparent: true, roughness: .3, clearcoat: .6, emissive: '#5a4d48' }));
  const head = new T.Group(), M = (c, s) => new T.MeshPhysicalMaterial({ color: c, roughness: s > 100 ? .05 : .4, clearcoat: s > 100 ? 1 : .6 });
  for (const s of [-1, 1]) {
    const e = new T.Mesh(new T.SphereGeometry(.15, 12, 10), M('#f7e7b0')); e.position.set(s * .4, 1.92, .2); const q = new T.Mesh(new T.SphereGeometry(.1, 10, 8), M('#0c0c10', 200)); q.position.set(s * .5, 1.95, .24); head.add(e, q);
    const w = new T.Mesh(new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(s * .14, 2.28, -.05), new T.Vector3(s * .45, 2.45, 0), new T.Vector3(s * .62, 2.1, .02)), 8, .03, 5), M('#e8b98e')); head.add(w);
  }
  g.add(body, fins, head); g.traverse(o => { o.frustumCulled = false; }); g.renderOrder = 3; body.renderOrder = 3; fins.renderOrder = 3; head.children.forEach(o => o.renderOrder = 3);
  /* 口(吸って吐く)とえらぶた */
  const lip = new T.Mesh(new T.TorusGeometry(.12, .05, 8, 14).rotateX(Math.PI / 2), M('#f2b9a0')); lip.position.set(0, 2.4, .02); const maw = new T.Mesh(new T.CircleGeometry(.11, 14).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: '#4a1512' })); maw.position.set(0, 2.41, .02); head.add(lip, maw);
  const gills = [-1, 1].map(s => { const pv = new T.Group(); const m = new T.Mesh(new T.SphereGeometry(.34, 12, 10), M('#fff3e6', 90)); m.scale.set(.3, 1.15, 1.05); m.position.set(s * .02, -.3, 0); pv.add(m); pv.position.set(s * .53, 1.72, .02); pv.userData.s = s; head.add(pv); return pv; });
  g.add(body, fins, head); g.traverse(o => { o.frustumCulled = false; o.renderOrder = 3; });
  const b0 = Float32Array.from(p), f0 = Float32Array.from(fp);
  let ph = 0, br = 0, rate = 5, amp = .3, turn = 0, tailTurn = 0, fold = 0, kick = 0, was = false;
  /* 進行波で泳ぐ:頭はほとんど振れず、尾へ向かって振幅が増す。m = { effort 0..1, tired, turn -1..1, thrash } */
  g.swim = (dt, m) => {
    const k = (v, r) => Math.min(1, dt * r); const idle = .5 + .5 * Math.sin(br * .23);
    if (m.effort > .02 && !was) kick = 1; was = m.effort > .02; kick = Math.max(0, kick - dt * 2.2); // 押した瞬間の、体をしならせる一蹴り
    rate += ((m.tired ? 3.2 : 5 + idle * 1.4 + m.effort * 17 + kick * 7 + (m.thrash || 0) * 12) - rate) * k(0, 6);
    amp += ((m.tired ? .2 : .27 + idle * .06 + m.effort * .27 + kick * .3 + (m.thrash || 0) * .3) - amp) * k(0, 7);
    turn += (m.turn - turn) * k(0, 9); tailTurn += (turn - tailTurn) * k(0, 4.5); // 頭が先に向き、尾は遅れてついてくる
    fold += ((m.tired ? .1 : .15 + m.effort * .85) - fold) * k(0, 5);
    ph += dt * rate; br += dt * (m.tired ? 9 : 4 + m.effort * 5);
    const wave = m.effort > .3 ? 4.9 : 4.2;
    const off = y => { const s = clamp((Y0 - y) / 5.6, -.05, 1.15), env = .09 - .16 * s + 1.12 * s * s; return Math.sin(ph - s * wave) * amp * env + (turn * .55 - tailTurn * 1.35) * s * s + turn * .16 * (1 - s) * (1 - s); };
    const soft = (y, a) => a * Math.sin(ph - ((Y0 - y) / 5.6) * wave - .9); // ひれの先は体より遅れてなびく
    const A = bg.attributes.position, F = fg.attributes.position, puff = .035 * Math.sin(br);
    for (let i = 0; i < A.count; i++) { const y = b0[i * 3 + 1], q = 1 + puff * Math.exp(-(((y - 1.35) / .5) ** 2)); A.array[i * 3] = b0[i * 3] * q + off(y); A.array[i * 3 + 2] = b0[i * 3 + 2] * q; }
    for (let i = 0; i < F.count; i++) {
      let x = f0[i * 3], y = f0[i * 3 + 1], z = f0[i * 3 + 2]; const kd = kind[i];
      if (kd === 0) { const d = clamp((-1.6 - y) / 2, 0, 1); x = x * (1 - fold * .22) + soft(y, amp * .75) * d * d; z += Math.sin(ph * .5 + x * 2.2) * .13 * d; }
      else if (kd === 3) x += soft(y, .22) * Math.max(0, z - .7);
      else { const sd = kd === 1 ? 1 : -1, d = Math.max(0, Math.abs(x) - .45), row = Math.sin(br * .55 + (sd > 0 ? 0 : 1.3) - d * .9), out = 1 - fold * .5 + turn * sd * .3; x = sd * (.45 + d * out); y -= d * fold * .55; z += row * d * (.42 - fold * .22) - fold * d * .12; }
      F.array[i * 3] = x + off(f0[i * 3 + 1]); F.array[i * 3 + 1] = y; F.array[i * 3 + 2] = z;
    }
    A.needsUpdate = F.needsUpdate = true; bg.computeVertexNormals(); fg.computeVertexNormals();
    head.position.x = off(1.95); head.rotation.z = Math.atan2(off(1.4) - off(2.2), .8);
    const mouth = m.tired ? .5 + .5 * Math.sin(br) : .25 + .25 * Math.sin(br); lip.scale.set(.75 + mouth * .5, 1, .55 + mouth * .75); maw.scale.copy(lip.scale); lip.position.y = maw.position.y = 2.36 + mouth * .07;
    gills.forEach(q => { q.rotation.z = q.userData.s * (.06 + .2 * (.5 + .5 * Math.sin(br + 2.2))); });
  };
  return g;
};

const DRAGONS = { gold: ['#f0b62a', '#fff0b0', '#d8402c'], red: ['#d23a22', '#ffd9a0', '#f2b23a'], blue: ['#2f8f9e', '#dff5ee', '#f0c65a'] };
KG.createDragon = function () {
  const N = 90, A = 18, g = new T.Group(), p = new Float32Array(N * (A + 1) * 3), col = new Float32Array(p.length), ix = [];
  for (let j = 0; j < N - 1; j++) for (let i = 0; i < A; i++) { const k = j * (A + 1) + i; ix.push(k, k + A + 2, k + A + 1, k, k + 1, k + A + 2); }
  const bg = new T.BufferGeometry(); bg.setAttribute('position', new T.BufferAttribute(p, 3)); bg.setAttribute('color', new T.BufferAttribute(col, 3)); bg.setIndex(ix);
  const mat = new T.MeshPhysicalMaterial({vertexColors: true, side: T.DoubleSide, roughness: .34, metalness: .15, clearcoat: .6 });
  const body = new T.Mesh(bg, mat), hot = new T.MeshPhysicalMaterial({ roughness: .34, metalness: .15, clearcoat: .6 }), main = new T.MeshPhysicalMaterial({ roughness: .34, metalness: .15, clearcoat: .6 }), pale = new T.MeshPhysicalMaterial({color: '#fff3d2', roughness: .34, metalness: .15, clearcoat: .6 }), blk = new T.MeshPhysicalMaterial({color: '#101014', roughness: .34, metalness: .15, clearcoat: .6 });
  const spikes = new T.InstancedMesh(new T.ConeGeometry(.55, 2.6, 4), hot, N);
  /* 頭:前が +z、上が +y */
  const head = new T.Group(), add = (geo, m, x, y, z, rx = 0, ry = 0, rz = 0, s = [1, 1, 1]) => { const o = new T.Mesh(geo, m); o.position.set(x, y, z); o.rotation.set(rx, ry, rz); o.scale.set(...s); head.add(o); return o; };
  add(new T.IcosahedronGeometry(2.7, 3), main, 0, .5, .6, 0, 0, 0, [1, .9, 1.15]); add(new T.IcosahedronGeometry(1.7, 3), main, 0, .3, 4, 0, 0, 0, [1, .72, 1.7]); add(new T.IcosahedronGeometry(1.35, 3), pale, 0, -1.5, 3.3, .18, 0, 0, [1, .4, 2]);
  add(new T.SphereGeometry(.75, 8, 6), main, 0, 1.1, 6);
  for (const s of [-1, 1]) {
    add(new T.SphereGeometry(.72, 12, 10), pale, s * 1.75, 1.7, 2.2); add(new T.SphereGeometry(.4, 10, 8), blk, s * 2.05, 1.8, 2.7); add(new T.ConeGeometry(.6, 2.4, 5), hot, s * 1.5, 2.6, 1.9, -1.9, s * .4, 0);
    add(new T.CylinderGeometry(.18, .5, 5.5, 6), pale, s * 1.5, 4.3, -1.6, -.7, 0, s * -.3); add(new T.CylinderGeometry(.08, .28, 2.6, 5), pale, s * 2.3, 5.4, -1.6, .5, 0, s * -.9);
    for (let i = 0; i < 6; i++) add(new T.ConeGeometry(.7, 5 - i * .3, 4), hot, s * (1.9 + (i % 2) * .7), 2 - i * .75, -2, -1.75 - (i % 3) * .14, 0, s * .4);
    for (let i = 0; i < 4; i++) add(new T.ConeGeometry(.18, .8, 4), pale, s * 1, -.9, 3.2 + i * .95, Math.PI);
    head.add(new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3([[s * 1, .4, 6], [s * 4, 1.6, 6.5], [s * 6.5, .2, 3], [s * 8.5, 1.8, -2]].map(v => new T.Vector3(...v))), 20, .13, 5), hot));
  }
  const legs = [16, 17, 46, 47].map((k, i) => { const l = new T.Group(), s = i % 2 ? 1 : -1; const u = new T.Mesh(new T.CylinderGeometry(.45, .8, 4.2, 6), main); u.position.set(s * 1.4, -1.6, 0); u.rotation.z = s * .7; l.add(u); for (let c = -1; c < 2; c++) { const q = new T.Mesh(new T.ConeGeometry(.24, 1.7, 4), pale); q.position.set(s * 2.9 + c * .5, -3.8, c * .3); q.rotation.z = Math.PI - c * .3; l.add(q); } l.userData = { k: k - (i % 2) }; g.add(l); return l; });
  g.add(body, spikes, head); g.traverse(o => o.frustumCulled = false); g.visible = false;
  const P = Array.from({ length: N + 1 }, () => new T.Vector3()), t = new T.Vector3(), r = new T.Vector3(), u = new T.Vector3(), Y = new T.Vector3(0, 1, 0), m4 = new T.Matrix4(), o = new T.Object3D(), start = new T.Vector3(0, KG.H + 40, -18), q = new T.Vector3();
  const path = (a, out) => { if (a < 0) return out.copy(start).setY(start.y + a * 26); const w = a * .5; q.set(Math.sin(w) * 62, KG.H + 62 + Math.sin(w * 1.9 + .3) * 17, -78 - 46 * Math.sin(w * .5) * Math.sin(w * .5) + Math.cos(w * 1.5) * 12); return out.copy(start).setY(start.y + Math.min(a, 1.4) * 14).lerp(q, smooth(0, 2.6, a)); };
  const frame = (a, b) => { t.subVectors(a, b).normalize(); r.crossVectors(Y, t); if (r.lengthSq() < .02) r.set(1, 0, 0); r.normalize(); u.crossVectors(t, r); m4.makeBasis(r, u, t); };
  g.setKind = k => { const [a, b, c] = DRAGONS[k].map(h => new T.Color(h)); main.color.copy(a); hot.color.copy(c); for (const m of [main, hot]) m.emissive.copy(m.color).multiplyScalar(.22); mat.emissive.copy(a).multiplyScalar(.16); const q = new T.Color(); for (let j = 0; j < N; j++) for (let i = 0; i <= A; i++) { const an = Math.sin(i / A * Math.PI * 2); q.copy(a).multiplyScalar((i + j) % 2 ? .66 : 1.1); if (an < -.55) q.copy(b).multiplyScalar(j % 2 ? .85 : 1); q.toArray(col, (j * (A + 1) + i) * 3); } bg.attributes.color.needsUpdate = true; };
  g.fly = a => {
    for (let j = 0; j <= N; j++) path(a - j * .034, P[j]);
    for (let j = 0; j < N; j++) {
      frame(P[j], P[j + 1]); const s = j / (N - 1), R = 2.5 * Math.min(1, .75 + s * 3) * (1 - Math.pow(s, 2.2) * .94);
      for (let i = 0; i <= A; i++) { const an = i / A * Math.PI * 2, x = Math.cos(an) * R, y = Math.sin(an) * R, k = (j * (A + 1) + i) * 3; p[k] = P[j].x + r.x * x + u.x * y; p[k + 1] = P[j].y + r.y * x + u.y * y; p[k + 2] = P[j].z + r.z * x + u.z * y; }
      o.position.copy(P[j]).addScaledVector(u, R + .7 * (1 - s)); o.quaternion.setFromRotationMatrix(m4); o.rotateX(-.5); o.scale.setScalar(j < 2 ? .01 : 1.15 - s * .8); o.updateMatrix(); spikes.setMatrixAt(j, o.matrix);
      if (j === 0) { head.position.copy(P[0]).addScaledVector(t, 1.5); head.quaternion.setFromRotationMatrix(m4); }
      for (const l of legs) if (l.userData.k === j) { l.position.copy(P[j]); l.quaternion.setFromRotationMatrix(m4); }
    }
    bg.attributes.position.needsUpdate = true; spikes.instanceMatrix.needsUpdate = true; bg.computeVertexNormals();
  };
  return g;
};
}
