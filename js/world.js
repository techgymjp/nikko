/* 華厳の滝の地形・水・空・木々。1メートル = 3ユニット(落差97m = 291、幅7m = 21) */
window.KG = {};
{
const T = THREE;
const S = 3, H = 97 * S;
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
const rng = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const hash = (x, y) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
const noise = (x, y) => {
  const i = Math.floor(x), j = Math.floor(y), u = smooth(0, 1, x - i), v = smooth(0, 1, y - j);
  return lerp(lerp(hash(i, j), hash(i + 1, j), u), lerp(hash(i, j + 1), hash(i + 1, j + 1), u), v);
};
const fbm = (x, y) => noise(x, y) * .55 + noise(x * 2.1 + 7, y * 2.1) * .3 + noise(x * 4.3, y * 4.3 + 3) * .15;

/* 滝の水面。落ち口から放物線を描いて落ちる */
const fallZ = y => 2 + 8 * Math.sqrt(clamp(1 - y / H, 0, 1));
const fallHalf = y => lerp(13.5, 10.5, clamp(y / H, 0, 1));

const SEASONS = {
  spring: { name: '新緑', sky: ['#2f86c9', '#cfe9f2'], fog: '#c3dde6', sun: '#fff3da', sunI: 3.1, hemi: ['#d8efff', '#5d6b45', 1.9],
    trees: ['#5f9c35', '#7db540', '#3f7f35', '#94c353', '#4c8c3c'], accent: '#e58bb0', accentP: .09, ground: '#5e7d3c', moss: '#5d8238', mount: '#5a8a5c', snow: 0, water: '#8fc3d4', drift: '#f3b3cc', cloud: .55 },
  autumn: { name: '紅葉', sky: ['#2a6fb5', '#f3e3cf'], fog: '#dccfc4', sun: '#ffe2b5', sunI: 3.3, hemi: ['#e8ecf5', '#7d5a3a', 1.8],
    trees: ['#c8391f', '#e0702a', '#e6a532', '#a82a22', '#d9882b', '#7a7f35'], accent: '#f2c33d', accentP: .12, ground: '#8a6a35', moss: '#8f7436', mount: '#a1683f', snow: 0, water: '#86b4c8', drift: '#e2502a', cloud: .45 },
  winter: { name: '氷瀑', sky: ['#5b87ad', '#e6eef4'], fog: '#d3e0ea', sun: '#fff6ea', sunI: 2.5, hemi: ['#e6f1ff', '#8294a5', 2.2],
    trees: ['#e9f0f5', '#c9d6df', '#8b8d8c', '#f6fafc', '#6f7b76'], accent: '#3f5a50', accentP: .2, ground: '#e4ecf2', moss: '#dfe9f1', mount: '#eef4f8', snow: 1, water: '#9ccbe4', drift: '#ffffff', cloud: .8 },
};

const COMMON = `
uniform float uT; uniform vec3 uFogC; uniform float uFogD;
float h21(vec2 p){p=fract(p*vec2(123.34,345.45));p+=dot(p,p+34.345);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){return vn(p)*.55+vn(p*2.1+7.)*.3+vn(p*4.3+3.)*.15;}
vec3 fogIt(vec3 c,float d){float f=1.-exp(-uFogD*uFogD*d*d);return mix(c,uFogC,f);}
`;

KG.createWorld = function (scene) {
  const U = { uT: { value: 0 }, uFogC: { value: new T.Color() }, uFogD: { value: .00062 }, uTint: { value: new T.Color() },
    uKoi: { value: new T.Vector3(0, -99, 0) }, uSurge: { value: new T.Vector4(0, 9999, 9999, 0) }, uIce: { value: 0 },
    uSkyA: { value: new T.Color() }, uSkyB: { value: new T.Color() }, uCloud: { value: .5 }, uDrift: { value: new T.Color() }, uSnow: { value: 0 } };
  scene.fog = new T.FogExp2('#ffffff', .00062);
  const shader = (o) => new T.ShaderMaterial(Object.assign({ uniforms: Object.assign({}, U, o.own || {}) }, { vertexShader: COMMON + o.v, fragmentShader: COMMON + o.f, transparent: !!o.transparent, depthWrite: o.depthWrite !== false, side: o.side || T.FrontSide, blending: o.blending || T.NormalBlending }));
  const END = `\n#include <colorspace_fragment>\n}`;

  /* 光 */
  const sun = new T.DirectionalLight(); sun.position.set(130, 260, 220); scene.add(sun);
  const hemi = new T.HemisphereLight(); scene.add(hemi);

  /* 空 */
  const sky = new T.Mesh(new T.SphereGeometry(2600, 32, 20), shader({ side: T.BackSide, depthWrite: false,
    v: `varying vec3 vP;void main(){vP=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    f: `uniform vec3 uSkyA,uSkyB;uniform float uCloud;varying vec3 vP;void main(){vec3 d=normalize(vP);float h=clamp(d.y,0.,1.);
      vec3 c=mix(uSkyB,uSkyA,pow(h,.55));vec2 q=d.xz/(d.y+.18)*1.6+uT*.006;float n=fb(q)+.25*fb(q*3.);
      c=mix(c,vec3(1.),smoothstep(1.02-uCloud*.62,1.3-uCloud*.5,n+.12)*smoothstep(.01,.16,d.y)*.9);
      c=mix(c,uFogC,1.-smoothstep(-.02,.09,d.y));gl_FragColor=vec4(c,1.);` + END }));
  sky.renderOrder = -10; sky.frustumCulled = false; scene.add(sky);

  /* 岩肌の細かい模様 */
  const cv = document.createElement('canvas'); cv.width = cv.height = 256;
  { const g = cv.getContext('2d'), im = g.createImageData(256, 256);
    for (let y = 0; y < 256; y++) for (let x = 0; x < 256; x++) {
      const a = Math.min(1, Math.min(x, 255 - x) / 24), b = Math.min(1, Math.min(y, 255 - y) / 24);
      let v = fbm(x / 14, y / 40) * .5 + fbm(x / 5, y / 7) * .5; v = lerp(.5, v, a * b);
      const c = clamp(165 + (v - .5) * 230, 60, 255), k = (y * 256 + x) * 4; im.data[k] = im.data[k + 1] = im.data[k + 2] = c; im.data[k + 3] = 255;
    } g.putImageData(im, 0, 0); }
  const rockTex = new T.CanvasTexture(cv); rockTex.wrapS = rockTex.wrapT = T.RepeatWrapping; rockTex.colorSpace = T.SRGBColorSpace; rockTex.anisotropy = 4;

  /* 崖(円形劇場のように滝を囲む)。上半分は柱状節理 */
  const cliffZ = (x, y) => {
    const a = Math.abs(x), t = clamp(y / H, 0, 1);
    return -7 + 5 * t + 6.5 * smooth(11.5, 20, a) + 100 * Math.pow(clamp((a - 12) / 150, 0, 1.4), 1.75)
      + 26 * Math.pow(1 - t, 3) * smooth(18, 60, a) - 5 * smooth(.28, .36, t) * (1 - smooth(.4, .5, t)) * smooth(14, 26, a);
  };
  const rim = x => { const a = Math.abs(x); return lerp(H - 2.5, H + 3 + 11 * fbm(x * .05, 3) + 16 * smooth(20, 120, a), smooth(10.5, 15, a)); };
  const xs = []; { const r = rng(5); let x = -178; while (x < 178) { const w = 2.8 + r() * 3.2; for (const u of [.03, .3, .72, .97]) xs.push({ x: x + w * u, d: u < .1 || u > .9 ? -1 : 0, id: xs.length >> 2 }); x += w; } }
  const NX = xs.length, NY = 150, cliffCol = [], cliffMeta = [];
  const grid = (nx, ny, fn, uvS) => {
    const p = [], uv = [], ix = [];
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const v = fn(i, j); p.push(...v); uv.push(v[0] / uvS, (uvS === 13 ? v[1] : v[2]) / uvS); }
    for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { const a = j * nx + i, b = a + 1, c = a + nx, d = c + 1; ix.push(a, b, d, a, d, c); }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    g.setAttribute('color', new T.Float32BufferAttribute(new Float32Array(nx * ny * 3), 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
  };
  const cliffG = grid(NX, NY, (i, j) => {
    const c = xs[i], v = j / (NY - 1), top = rim(c.x), y = lerp(-6, top, v), t = y / H;
    const col = smooth(.36, .46, t), band = Math.floor(y / (13 + 9 * hash(c.id, 2)) + hash(c.id, 9) * 3);
    const step = (hash(c.id, band) - .5) * 4.6, rough = (fbm(c.x * .09, y * .07) - .5) * 15 + (fbm(c.x * .35, y * .3) - .5) * 5;
    const near = smooth(11, 20, Math.abs(c.x));
    let z = cliffZ(c.x, y) + lerp(rough * lerp(.25, 1, near), step * lerp(.35, 1, near) + c.d * 1.7 + (fbm(c.x * .04, y * .02) - .5) * 9 * near, col);
    if (Math.abs(c.x) < 14) z = Math.min(z, fallZ(y) - 3.5);
    if (j === NY - 1) z -= 1.5;
    cliffMeta.push(c.d < 0 ? .55 * col : 0, hash(c.id, band)); return [c.x, y, z];
  }, 13);
  const rockMat = new T.MeshLambertMaterial({ vertexColors: true, map: rockTex, flatShading: true });
  scene.add(new T.Mesh(cliffG, rockMat));

  /* 滝の上の台地 */
  const topRow = i => { const k = ((NY - 1) * NX + i) * 3, p = cliffG.attributes.position.array; return [p[k], p[k + 1], p[k + 2]]; };
  const NP = 26, platY = (x, z, y0, k) => {
    const a = Math.abs(x), ch = smooth(10.5, 16, a), hill = H + 2 + 13 * fbm(x * .03, z * .03) + 14 * smooth(20, 120, a);
    const land = lerp(lerp(y0, hill, smooth(0, .12, k)), H - 5, smooth(.72, .97, k + (fbm(x * .02, 1) - .5) * .2));
    return lerp(H - 3, land, ch);
  };
  const platG = grid(NX, NP, (i, j) => { const [x, y0, z0] = topRow(i), k = j / (NP - 1), z = lerp(z0, -175, k); return [x * (1 + k * .7), j ? platY(x, z, y0, k) : y0, z]; }, 20);
  scene.add(new T.Mesh(platG, rockMat));

  /* 谷底と大谷川 */
  const riverX = z => z < 70 ? 0 : 34 * Math.sin((z - 70) / 105);
  const floorY = (x, z) => {
    const hw = lerp(40, 13, smooth(48, 100, z)), d = Math.abs(x - riverX(z)) - hw;
    if (d < 0) return -4 + 3 * smooth(-10, 0, d);
    return Math.min(262, -1 + d * .22 + .5 * Math.pow(d, 1.27) + (fbm(x * .05, z * .05) - .4) * Math.min(d * .5, 26));
  };
  const floorG = grid(110, 100, (i, j) => { const x = lerp(-330, 330, i / 109), z = lerp(520, -14, j / 99); return [x, floorY(x, z), z]; }, 21);
  scene.add(new T.Mesh(floorG, rockMat));

  /* 谷の両脇に続く尾根 */
  const sideY = (x, z) => lerp(H + 10, 252, smooth(-120, 260, z)) + (fbm(x * .02, z * .02) - .4) * 46 - 16 * smooth(210, 160, Math.abs(x));
  const sideG = [-1, 1].map(s => { const g = grid(34, 26, (i, j) => { const x = (s < 0 ? lerp(-1000, -160, 1 - Math.pow(1 - i / 33, 1.6)) : lerp(160, 1000, Math.pow(i / 33, 1.6))), z = lerp(360, -190, j / 25); return [x, sideY(x, z), z]; }, 21); scene.add(new T.Mesh(g, rockMat)); return g; });

  /* 滝本体:湖からの流れ → 落ち口 → 滝壺 を一枚の水面で */
  const waterStrip = (rows, cols) => {
    const p = [], uv = [], ix = [];
    rows.forEach((r, j) => { for (let i = 0; i <= cols; i++) { const u = i / cols * 2 - 1; p.push(r.x + u * r.w, r.y, r.z + (r.b || 0) * (1 - u * u)); uv.push(u, r.s); } if (j) for (let i = 0; i < cols; i++) { const a = (j - 1) * (cols + 1) + i, c = a + cols + 1; ix.push(a, c + 1, a + 1, a, c, c + 1); } });
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('uv', new T.Float32BufferAttribute(uv, 2)); g.setIndex(ix); return g;
  };
  const rows = [];
  for (let i = 0; i <= 16; i++) { const z = lerp(-170, 2, i / 16); rows.push({ x: 0, y: H - .2, z, w: lerp(26, 11, smooth(0, .5, i / 16)), s: 2 - z }); }
  for (let i = 1; i <= 110; i++) { const d = Math.pow(i / 110, 1.7) * (H + 2), y = H - .2 - d; rows.push({ x: 0, y, z: fallZ(y), w: fallHalf(y), b: 1.4 * smooth(0, .1, i / 110), s: -d }); }
  const fallMat = own => shader({ transparent: true, depthWrite: false, side: T.DoubleSide, own,
    v: `varying vec2 vU;varying vec3 vW;varying float vD;void main(){vU=uv;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vec4 m=viewMatrix*w;vD=-m.z;gl_Position=projectionMatrix*m;}`,
    f: `uniform vec3 uTint,uKoi;uniform vec4 uSurge;uniform float uIce,uThin,uSeed;varying vec2 vU;varying vec3 vW;varying float vD;
    void main(){float x=vU.x*mix(11.,1.6,uThin)+uSeed,s=vU.y;float sp=mix(27.,17.,uThin)*(1.-uIce*uThin*.97);
      float w=fb(vec2(x*.16,s*.02+uT*.25))*2.2;
      float a=fb(vec2(x*1.15+w,(s+uT*sp)*.055)),b=fb(vec2(x*3.1-w,(s+uT*sp*1.35)*.085+9.)),c=vn(vec2(x*.42,(s+uT*sp*.8)*.03));
      float foam=smoothstep(.36,.82,a*.55+b*.45+(c-.5)*.35);
      float band=(1.-smoothstep(3.2,4.4,abs(vW.x-uSurge.x)))*smoothstep(uSurge.y,uSurge.y+7.,vW.y)*(1.-smoothstep(uSurge.z,uSurge.z+16.,vW.y))*uSurge.w*(1.-uThin);
      float bs=fb(vec2(x*2.2,(s+uT*46.)*.06));
      vec3 deep=uTint*mix(.34,.58,c),lit=mix(uTint,vec3(1.),.72);
      vec3 col=mix(deep,lit,foam);col=mix(col,vec3(1.),smoothstep(.7,1.,foam)*.6);
      vec3 sc=mix(uTint*.75,vec3(1.),smoothstep(.25,.6,bs));col=mix(col,sc,band*.92);
      vec2 k=vW.xy-uKoi.xy;col*=1.-.42*(1.-uThin)*uKoi.z*exp(-dot(k*vec2(1.,.62),k*vec2(1.,.62))*.09);float near=(1.-uThin)*uKoi.z;
      float wake=smoothstep(.9,0.,abs(abs(k.x)-(1.+max(0.,-k.y)*.2)))*smoothstep(-15.,-1.,k.y)*(1.-smoothstep(1.,3.,k.y));
      col=mix(col,vec3(1.),wake*near*.8*(.45+b));
      col=mix(col,vec3(1.),(1.-uThin)*(1.-smoothstep(0.,26.,vW.y))*.6);
      float e=1.-abs(vU.x),al=smoothstep(0.,mix(.2,.75,uThin),e+(b-.55)*mix(.3,.9,uThin));al*=mix(1.,.55+foam*.45,uThin);
      col*=.97;gl_FragColor=vec4(fogIt(col,vD),al);` + END });
  const fall = new T.Mesh(waterStrip(rows, 18), fallMat({ uThin: { value: 0 }, uSeed: { value: 0 } })); fall.frustumCulled = false; fall.renderOrder = 1; scene.add(fall);

  /* 十二滝:岩の中ほどから湧き出す細い滝 */
  { const r = rng(12);
    for (let i = 0; i < 12; i++) {
      const sd = i % 2 ? 1 : -1, x = sd * (21 + (i >> 1) * 8.5 + r() * 4), y0 = 96 + r() * 20, w = .7 + r() * 1.1, rr = [], z0 = cliffZ(x, y0) + 3;
      for (let k = 0; k <= 26; k++) { const t = k / 26, y = lerp(y0, 1, t * t * .6 + t * .4), z = Math.max(z0 + 6 * Math.sqrt(t), cliffZ(x, y) + 5.5); rr.push({ x: x + sd * t * 1.5, y, z, w: w * (1 + t * 1.6), b: .5, s: y }); }
      const m = new T.Mesh(waterStrip(rr, 5), fallMat({ uThin: { value: 1 }, uSeed: { value: i * 13.7 } })); m.renderOrder = 1; scene.add(m);
    } }

  /* 滝壺・川・湖 */
  const flat = (w, d, x, y, z, lake) => {
    const m = new T.Mesh(new T.PlaneGeometry(w, d, 1, 1).rotateX(-Math.PI / 2), shader({ own: { uLake: { value: lake } },
      v: `varying vec3 vW;varying float vD;void main(){vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;vec4 m=viewMatrix*w;vD=-m.z;gl_Position=projectionMatrix*m;}`,
      f: `uniform vec3 uTint,uSkyA,uSkyB;uniform float uLake;varying vec3 vW;varying float vD;void main(){vec2 p=vW.xz;
        vec3 v=normalize(cameraPosition-vW);float fr=pow(1.-clamp(v.y,0.,1.),2.5);
        if(uLake>.5){float n=fb(p*vec2(.05,.16)+uT*.25);vec3 c=mix(uTint*vec3(.1,.3,.5),mix(uSkyB,uSkyA,.4),.22+fr*.62);c+=smoothstep(.6,.8,n)*.13;gl_FragColor=vec4(fogIt(c,vD),1.);}
        else{float r=length((p-vec2(0.,13.))*vec2(1.,.9));float n=fb(p*.22+vec2(sin(uT*.6)*.2,-uT*1.1)),q=fb(vec2(r*.35-uT*2.4,atan(p.x,p.y-13.)*5.));
        vec3 c=mix(uTint*vec3(.13,.36,.42),uTint*.8,fr*.5+n*.3);float f=smoothstep(.74,.3,r/52.+(.5-q)*.75);f=max(f,smoothstep(.6,.76,n)*.55);
        c=mix(c,vec3(.97),f);gl_FragColor=vec4(fogIt(c,vD),1.);}` + END }));
    m.position.set(x, y, z); scene.add(m); return m;
  };
  flat(420, 560, 0, .2, 255, 0); flat(3400, 1000, 0, H - .7, -165 - 500, 1);

  /* 男体山と湖畔の山並み */
  const mounts = [];
  const mountain = (cx, cz, R, h, sharp, seed) => {
    const nr = 34, na = 72, p = [], ix = [], hs = [];
    for (let j = 0; j <= nr; j++) for (let i = 0; i <= na; i++) {
      const r = j / nr, a = i / na * Math.PI * 2, ridge = Math.abs(noise(Math.cos(a) * 4 + seed, Math.sin(a) * 4 + seed) * 2 - 1) + .5 * Math.abs(noise(Math.cos(a) * 11 + seed, Math.sin(a) * 11) * 2 - 1);
      const y = h * (Math.pow(1 - r, sharp) - (ridge - .5) * .2 * Math.sin(Math.PI * Math.min(1, r * 1.15)) * (1 - r)) - (r < .05 ? h * .02 * (1 - r / .05) : 0);
      p.push(Math.cos(a) * r * R, Math.max(-4, y), Math.sin(a) * r * R); hs.push(clamp(y / h, 0, 1));
      if (j < nr && i < na) { const k = j * (na + 1) + i; ix.push(k, k + 1, k + na + 2, k, k + na + 2, k + na + 1); }
    }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T.Float32BufferAttribute(new Float32Array(p.length), 3)); g.setIndex(ix); g.computeVertexNormals();
    const m = new T.Mesh(g, new T.MeshLambertMaterial({ vertexColors: true })); m.position.set(cx, H - 2, cz); scene.add(m); mounts.push({ g, hs });
  };
  mountain(250, -1080, 520, 305, 1.32, 3);
  [[-420, -1250, 420, 170], [-820, -1150, 480, 215], [780, -1200, 420, 190], [-1200, -800, 460, 180], [1180, -900, 460, 190], [-520, -520, 260, 95], [560, -480, 270, 100], [-40, -1500, 520, 200]].forEach((m, i) => mountain(m[0], m[1], m[2], m[3], 1.15, i * 7 + 11));

  /* 木々 */
  const blob = (r, y, sq, sd) => { const g = new T.IcosahedronGeometry(r, 1), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), yy = p.getY(i), z = p.getZ(i), k = .82 + .36 * hash(Math.round(x * 50) + sd, Math.round(yy * 50) + Math.round(z * 50)); p.setXYZ(i, x * k, yy * k * sq + y, z * k); } return g; };
  const merge = gs => { const p = [], n = []; gs.forEach(g => { g = g.index ? g.toNonIndexed() : g; g.computeVertexNormals(); p.push(...g.attributes.position.array); n.push(...g.attributes.normal.array); }); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new T.Float32BufferAttribute(n, 3)); return g; };
  KG.merge = merge;
  const leafG = merge([blob(1, 1.3, 1, 1), blob(.7, 2.1, .9, 5)]), pineG = merge([new T.ConeGeometry(.85, 1.9, 7).translate(0, 1.3, 0), new T.ConeGeometry(.62, 1.6, 7).translate(0, 2.3, 0)]);
  const spots = [], pines = [], R = rng(77);
  for (let i = 0; i < 620; i++) { const c = Math.floor(R() * NX), k = Math.floor((.03 + R() * .72) * NP), n = (k * NX + c) * 3, p = platG.attributes.position.array; if (Math.abs(p[n]) < 18 || p[n + 1] < H + 1) continue; (R() < .2 ? pines : spots).push([p[n] + R() * 4, p[n + 1] - .5, p[n + 2] + R() * 5, 3 + R() * 3.4]); }
  for (let i = 0; i < 1500; i++) { const x = (R() - .5) * 640, z = -5 + R() * 500, y = floorY(x, z); if (y < 7 || Math.abs(x) > 325) continue; if (z < cliffZ(x, y) + 3 && Math.abs(x) < 178) continue; (R() < .17 ? pines : spots).push([x, y - .6, z, 3.4 + R() * 4]); }
  for (let i = 0; i < 620; i++) { const sd = R() < .5 ? -1 : 1, x = sd * (178 + R() * R() * 520), z = 300 - R() * 480; (R() < .2 ? pines : spots).push([x, sideY(x, z) - 1, z, 4 + R() * 4.5]); }
  for (let i = 0; i < 520; i++) { const c = Math.floor(R() * NX), j = Math.floor(Math.pow(R(), .8) * (NY - 6)) + 3, n = (j * NX + c) * 3, p = cliffG.attributes.position.array; if (Math.abs(p[n]) < 24) continue; if (fbm(p[n] * .05, p[n + 1] * .05) < .46) continue; spots.push([p[n], p[n + 1] - .8, p[n + 2] + .4, 1 + R() * 1.7]); }
  const inst = (g, list) => { const m = new T.InstancedMesh(g, new T.MeshLambertMaterial({ flatShading: true }), list.length), o = new T.Object3D(); list.forEach((s, i) => { o.position.set(s[0], s[1], s[2]); o.rotation.set(0, i * 2.4, 0); o.scale.set(s[3], s[3] * (.85 + hash(i, 1) * .4), s[3]); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.frustumCulled = false; scene.add(m); return m; };
  const leaves = inst(leafG, spots), pinesM = inst(pineG, pines);

  /* 川原の岩 */
  { const l = []; for (let i = 0; i < 260; i++) { const z = 14 + R() * 330, sd = R() < .5 ? -1 : 1, hw = lerp(40, 13, smooth(48, 100, z)), x = riverX(z) + sd * (hw - 5 + R() * 13); l.push([x, Math.max(0, floorY(x, z)), z, .8 + R() * R() * 5]); }
    const m = inst(merge([blob(1, .1, .75, 9)]), l); m.material.color.set('#7b7d7c'); }

  /* 氷柱(冬だけ) */
  const ice = (() => { const l = [], o = new T.Object3D(); for (let i = 0; i < 420; i++) { const sd = R() < .5 ? -1 : 1, x = sd * (15 + Math.pow(R(), 1.5) * 85), y = 60 + R() * 215; l.push([x, y, cliffZ(x, y) + 3.6 + R() * 1.6, .5 + R() * .8, 6 + R() * 16]); }
    const m = new T.InstancedMesh(new T.ConeGeometry(1, 1, 6).rotateX(Math.PI).translate(0, -.5, 0), new T.MeshPhongMaterial({ color: '#cfeaf8', emissive: '#5f93ad', emissiveIntensity: .35, shininess: 90, flatShading: true }), l.length);
    l.forEach((s, i) => { o.position.set(s[0], s[1], s[2]); o.scale.set(s[3], s[4], s[3]); o.updateMatrix(); m.setMatrixAt(i, o.matrix); }); m.frustumCulled = false; scene.add(m); return m; })();

  /* 観瀑台と見物客 */
  { const g = new T.Group(), M = c => new T.MeshLambertMaterial({ color: c }), box = (w, h, d, x, y, z, c) => { const m = new T.Mesh(new T.BoxGeometry(w, h, d), M(c)); m.position.set(x, y, z); g.add(m); };
    box(38, 1.2, 13, 0, 0, 0, '#b9b5ab'); box(38, 1.2, 9, 0, 7, 5, '#c8c4ba'); box(38, 26, 2, 0, -13, 4, '#8d8a82'); box(11, 13, 9, 13, 13, 8, '#d9d4c8'); box(12.5, 1, 10.5, 13, 20, 8, '#5b4a40');
    for (const [y, z] of [[0, -6.2], [7, .8]]) { for (let i = 0; i <= 12; i++) box(.35, 3, .35, -18.6 + i * 3.1, y + 2, z, '#54433a'); box(38, .4, .4, 0, y + 3.4, z, '#54433a'); box(38, .3, .3, 0, y + 2.1, z, '#54433a'); }
    const cs = ['#d8402c', '#2f6f9f', '#f0c040', '#f4f0e6', '#4b8a52', '#8c4a86']; KG.crowd = [];
    for (let i = 0; i < 22; i++) { const up = i % 2, p = new T.Group(), b = new T.Mesh(new T.CapsuleGeometry(.6, 1.8, 3, 7), M(cs[i % 6])), h = new T.Mesh(new T.SphereGeometry(.55, 8, 6), M('#edc9a6')); h.position.y = 2; p.add(b, h); p.position.set(-17 + (i >> 1) * (up ? 2 : 3.1) + hash(i, 1), (up ? 7 : 0) + 2, up ? 2.6 : -4 + hash(i, 4) * 3); g.add(p); KG.crowd.push(p); }
    g.position.set(74, 38, 132); g.rotation.y = .52; scene.add(g); }

  /* 滝壺のしぶき・霧 */
  { const n = 150, a = new Float32Array(n * 3), s = new Float32Array(n * 2); for (let i = 0; i < n; i++) { a[i * 3] = (R() - .5) * 56; a[i * 3 + 1] = R() * 5; a[i * 3 + 2] = 8 + R() * 28; s[i * 2] = R(); s[i * 2 + 1] = 14 + R() * 24; }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(a, 3)); g.setAttribute('aS', new T.BufferAttribute(s, 2));
    const m = new T.Points(g, shader({ transparent: true, depthWrite: false, own: { uPx: KG.uPx = { value: 900 } },
      v: `attribute vec2 aS;uniform float uPx;varying float vA;void main(){float l=fract(aS.x+uT*(.06+aS.x*.05));vec3 p=position;p.y+=l*46.;p.x*=1.+l*.9;p.z+=l*26.;vec4 m=viewMatrix*vec4(p,1.);vA=sin(l*3.14159)*.24*smoothstep(8.,34.,-m.z);gl_PointSize=min(700.,aS.y*(1.+l)*uPx/-m.z);gl_Position=projectionMatrix*m;}`,
      f: `varying float vA;void main(){float d=length(gl_PointCoord-.5)*2.;float a=pow(max(0.,1.-d),1.6)*vA;gl_FragColor=vec4(mix(vec3(1.),uFogC,.15),a);` + END }));
    m.frustumCulled = false; m.renderOrder = 5; scene.add(m); }

  /* 落ちる水滴の筋 + 季節の舞い物(どちらもカメラ周辺を循環) */
  { const n = 460, a = new Float32Array(n * 6), e = new Float32Array(n * 2); for (let i = 0; i < n; i++) { const x = (R() - .5) * 2, y = R() * 130, z = R() * R() * 4; for (const k of [0, 1]) { a.set([x, y, z], i * 6 + k * 3); e[i * 2 + k] = k; } }
    const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(a, 3)); g.setAttribute('aE', new T.BufferAttribute(e, 1));
    const m = new T.LineSegments(g, shader({ transparent: true, depthWrite: false,
      v: `attribute float aE;varying float vA;void main(){vec3 p=position;float v=30.+p.z*5.,b=cameraPosition.y-30.;float y=b+mod(p.y-uT*v-b,130.);float t=clamp(1.-y/${H.toFixed(1)},0.,1.);vA=(y>0.&&y<${(H - 2).toFixed(1)})?.55*(1.-aE):0.;gl_Position=projectionMatrix*viewMatrix*vec4(p.x*(11.+3.*t),y+aE*2.6,3.4+8.*sqrt(t)+p.z,1.);}`,
      f: `varying float vA;void main(){gl_FragColor=vec4(1.,1.,1.,vA);` + END }));
    m.frustumCulled = false; m.renderOrder = 4; scene.add(m);
    const k = 260, q = new Float32Array(k * 3); for (let i = 0; i < k * 3; i++) q[i] = R();
    const g2 = new T.BufferGeometry(); g2.setAttribute('position', new T.BufferAttribute(q, 3));
    const d = new T.Points(g2, shader({ transparent: true, depthWrite: false, own: { uPx: KG.uPx },
      v: `uniform float uPx,uSnow;varying float vR;void main(){vec3 s=vec3(90.,80.,70.),b=cameraPosition-s*.5;vec3 p=position*s;p.y-=uT*(3.+position.x*3.);p.x+=sin(uT*.8+position.z*30.)*5.;p.z+=cos(uT*.6+position.x*30.)*4.;p=b+mod(p-b,s);vR=uT*(1.+position.x*2.)+position.y*6.;vec4 m=viewMatrix*vec4(p,1.);gl_PointSize=-m.z<16.?0.:uPx*mix(.5,.34,uSnow)/-m.z;gl_Position=projectionMatrix*m;}`,
      f: `uniform vec3 uDrift;uniform float uSnow;varying float vR;void main(){vec2 p=(gl_PointCoord-.5)*2.;float c=cos(vR),s=sin(vR);vec2 q=mat2(c,-s,s,c)*p;q.y*=mix(1.6+.9*sin(vR*2.3),1.,uSnow);if(length(q)>.9)discard;gl_FragColor=vec4(uDrift*(.75+.3*q.x*(1.-uSnow)+.2*uSnow),.92);` + END }));
    d.frustumCulled = false; d.renderOrder = 6; scene.add(d); }

  /* 岩燕 */
  const birdG = new T.BufferGeometry(); birdG.setAttribute('position', new T.Float32BufferAttribute([0, 0, .7, -.18, 0, -.6, .18, 0, -.6, 0, 0, .3, -1.7, .35, -.5, -.1, 0, -.25, 0, 0, .3, .1, 0, -.25, 1.7, .35, -.5], 3)); birdG.computeVertexNormals();
  const birds = new T.InstancedMesh(birdG, new T.MeshBasicMaterial({ color: '#1d232b', side: T.DoubleSide }), 26); birds.frustumCulled = false; scene.add(birds);
  const bo = new T.Object3D(), bn = new T.Vector3();
  const birdPos = (i, t, o) => { const a = t * (.42 + hash(i, 1) * .25) + i * 1.7, r = 24 + hash(i, 2) * 34; return o.set(Math.sin(a) * r * 1.25, KG.birdY + 20 * Math.sin(a * .7 + i) + (hash(i, 3) - .3) * 60, 44 + Math.cos(a * 1.3) * r * .5); };
  KG.birdY = 180;

  /* 季節の塗り替え */
  const c1 = new T.Color(), c2 = new T.Color(), c3 = new T.Color();
  function setSeason(id) {
    const s = SEASONS[id];
    U.uSkyA.value.set(s.sky[0]); U.uSkyB.value.set(s.sky[1]); U.uFogC.value.set(s.fog); scene.fog.color.set(s.fog); U.uTint.value.set(s.water); U.uCloud.value = s.cloud; U.uDrift.value.set(s.drift); U.uSnow.value = s.snow; U.uIce.value = s.snow;
    sun.color.set(s.sun); sun.intensity = s.sunI; hemi.color.set(s.hemi[0]); hemi.groundColor.set(s.hemi[1]); hemi.intensity = s.hemi[2]; ice.visible = !!s.snow; birds.visible = !s.snow;
    const moss = new T.Color(s.moss), ground = new T.Color(s.ground), paint = (g, fn) => { const p = g.attributes.position, n = g.attributes.normal, c = g.attributes.color; for (let i = 0; i < p.count; i++) { fn(i, p.getX(i), p.getY(i), p.getZ(i), n.getY(i), n.getZ(i)); c.setXYZ(i, c1.r, c1.g, c1.b); } c.needsUpdate = true; };
    paint(cliffG, (i, x, y, z, ny) => {
      const t = y / H, up = smooth(.36, .46, t), h = cliffMeta[i * 2 + 1], n = fbm(x * .06, y * .05);
      c1.set('#8d8172').lerp(c2.set('#a89c8d'), h * up).lerp(c2.set('#6d5647'), (1 - up) * n);
      c1.multiplyScalar((1 - cliffMeta[i * 2]) * lerp(1.12, .42, 1 - smooth(13, 30, Math.abs(x))));
      const m = smooth(.5, .68, fbm(x * .045 + 4, y * .035) + ny * .35 + (1 - up) * .08) * smooth(17, 34, Math.abs(x));
      c1.lerp(moss, m * .85);
    });
    paint(platG, (i, x, y) => { c1.copy(ground).multiplyScalar(.6 + .5 * fbm(x * .1, y * .3)); if (Math.abs(x) < 15) c1.lerp(c2.set('#5d5852'), .7); });
    sideG.forEach(g => paint(g, (i, x, y, z) => { c1.copy(ground).multiplyScalar(.6 + .5 * fbm(x * .05, z * .05)); }));
    paint(floorG, (i, x, y, z) => { const n = fbm(x * .04, z * .04); c1.set('#8b8880').lerp(c2.copy(ground).multiplyScalar(.7 + n * .5), smooth(1, 9, y)); });
    mounts.forEach(m => { const mc = c3.set(s.mount), c = m.g.attributes.color; for (let i = 0; i < c.count; i++) { const h = m.hs[i]; c1.copy(mc).multiplyScalar(.75 + .35 * hash(i % 73, i / 73 | 0)); if (!s.snow) c1.lerp(c2.set('#80807a'), smooth(.8, 1, h) * .5); c.setXYZ(i, c1.r, c1.g, c1.b); } c.needsUpdate = true; });
    for (let i = 0; i < leaves.count; i++) { c1.set(hash(i, 8) < s.accentP ? s.accent : s.trees[Math.floor(hash(i, 5) * s.trees.length)]).multiplyScalar(.85 + hash(i, 6) * .35); leaves.setColorAt(i, c1); } leaves.instanceColor.needsUpdate = true;
    for (let i = 0; i < pinesM.count; i++) { c1.set(s.snow ? '#a9bdc2' : '#2f5b41').multiplyScalar(.8 + hash(i, 6) * .4); pinesM.setColorAt(i, c1); } pinesM.instanceColor.needsUpdate = true;
  }

  return { U, setSeason, floorY, update(t, cam) {
    U.uT.value = t; sky.position.copy(cam.position);
    if (birds.visible) { for (let i = 0; i < 26; i++) { birdPos(i, t, bo.position); birdPos(i, t + .1, bn); bo.lookAt(bn); bo.scale.set(1, Math.sin(t * 13 + i * 2) * 3, 1); bo.updateMatrix(); birds.setMatrixAt(i, bo.matrix); } birds.instanceMatrix.needsUpdate = true; }
    KG.crowd.forEach((p, i) => { p.position.y += ((i % 2 ? 7 : 0) + 2 + Math.max(0, Math.sin(t * 5 + i * 1.9)) * (KG.cheer || .12) - p.position.y) * .5; });
  } };
};
Object.assign(KG, { S, H, SEASONS, fallZ, fallHalf, clamp, lerp, smooth, rng, hash, noise });
}
