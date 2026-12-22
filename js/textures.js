/* 質感をすべて計算で作る(画像ファイルなし):岩、葉、枝、針葉樹、樹皮、うろこ */
{
const T = THREE, { rng, clamp, lerp } = KG;
KG.low = matchMedia('(pointer: coarse)').matches || (navigator.hardwareConcurrency || 8) < 4; // スマホ向けの軽量設定
const wrap = (a, p) => ((a % p) + p) % p;
const h2 = (x, y, s) => { let n = Math.imul(x + 17 * s, 374761393) ^ Math.imul(y + 31 * s, 668265263); n = Math.imul(n ^ (n >>> 13), 1274126177); return ((n ^ (n >>> 16)) >>> 0) / 4294967296; };
/* 継ぎ目の出ない周期ノイズ */
const pn = (x, y, p, s) => { const i = Math.floor(x), j = Math.floor(y); let u = x - i, v = y - j; u = u * u * (3 - 2 * u); v = v * v * (3 - 2 * v); const a = wrap(i, p), b = wrap(i + 1, p), c = wrap(j, p), d = wrap(j + 1, p); return lerp(lerp(h2(a, c, s), h2(b, c, s), u), lerp(h2(a, d, s), h2(b, d, s), u), v); };
const pf = (u, v, p, o, s) => { let a = .5, r = 0, n = 0; for (let i = 0; i < o; i++) { r += a * pn(u * p, v * p, p, s + i); n += a; a *= .5; p *= 2; } return r / n; };
/* 割れた岩の面:区画ごとに違う向きへ傾いた平面。[縁までの距離, 面の高さ] */
const facet = (u, v, p, s) => { const x = u * p, y = v * p, i = Math.floor(x), j = Math.floor(y); let a = 9, b = 9, h = 0; for (let m = -1; m < 2; m++) for (let n = -1; n < 2; n++) { const ci = wrap(i + m, p), cj = wrap(j + n, p), dx = x - (i + m + h2(ci, cj, s)), dy = y - (j + n + h2(ci, cj, s + 1)), d = Math.abs(dx) * .8 + Math.abs(dy) * .55 + Math.hypot(dx, dy) * .4; if (d < a) { b = a; a = d; h = .5 + (h2(ci, cj, s + 2) - .5) * .7 + dx * (h2(ci, cj, s + 3) - .5) * 1.1 + dy * (h2(ci, cj, s + 4) - .5) * 1.1; } else if (d < b) b = d; } return [b - a, h]; };
/* 高さの配列 → RG=法線 B=高さ */
const packNormal = (N, h, k) => { const d = new Uint8Array(N * N * 4), at = (x, y) => h[wrap(y, N) * N + wrap(x, N)]; for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const dx = (at(x - 1, y) - at(x + 1, y)) * k, dy = (at(x, y - 1) - at(x, y + 1)) * k, l = Math.hypot(dx, dy, 1), i = (y * N + x) * 4; d[i] = (dx / l * .5 + .5) * 255; d[i + 1] = (dy / l * .5 + .5) * 255; d[i + 2] = clamp(at(x, y), 0, 1) * 255; d[i + 3] = 255; } const t = new T.DataTexture(d, N, N, T.RGBAFormat); t.wrapS = t.wrapT = T.RepeatWrapping; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = KG.low ? 2 : 8; t.needsUpdate = true; return t; };
const RN = KG.low ? 256 : 512, rh = new Float32Array(RN * RN);
for (let y = 0; y < RN; y++) for (let x = 0; x < RN; x++) { const u = x / RN, v = y / RN, wx = (pf(u, v, 6, 2, 5) - .5) * .05, wy = (pf(u, v, 6, 2, 9) - .5) * .05, [e, a] = facet(u + wx, v + wy, 6, 3), [, b] = facet(u + wx * 1.4, v + wy * 1.4, 15, 12), [, c] = facet(u + wx, v - wy, 37, 30), f = pf(u, v, 5, 7, 1), g = pf(u, v, 64, 3, 40), k = pf(u, v, 4, 2, 50);
  rh[y * RN + x] = .5 + (a - .5) * .34 + (b - .5) * .2 + (c - .5) * .08 + (f - .5) * .62 + (g - .5) * .2 - .05 * Math.max(0, 1 - e * 22) * (k > .6 ? 1 : 0); }
KG.rockTex = packNormal(RN, rh, RN / 512 * 8);
KG.gRock = { uRock: { value: KG.rockTex }, uSnowG: { value: 0 } };

/* 岩・地面の材質。三方向から貼るので伸びない。obj=true は動く物用 */
KG.rockMat = (o = {}) => {
  const m = new T.MeshStandardMaterial(Object.assign({ roughness: .96, metalness: 0 }, o.mat)), S = (o.scale || 24).toFixed(2), obj = !!o.obj, wet = !!o.wet;
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, KG.gRock);
    s.vertexShader = 'varying vec3 vRP,vRN;\n' + s.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
      ${obj ? 'vRP=position;vRN=normal;' : `mat4 rM=modelMatrix;
      #ifdef USE_INSTANCING
      rM=modelMatrix*instanceMatrix;
      #endif
      vRP=(rM*vec4(position,1.)).xyz;vRN=normalize(mat3(rM)*normal);`}`);
    s.fragmentShader = `varying vec3 vRP,vRN;uniform sampler2D uRock;uniform float uSnowG;${obj ? 'uniform mat3 normalMatrix;' : ''}
      vec3 rTri(vec3 p,vec3 n,vec3 w,out float h){vec3 a=texture2D(uRock,p.zy).xyz,b=texture2D(uRock,p.xz).xyz,c=texture2D(uRock,p.xy).xyz;h=a.z*w.x+b.z*w.y+c.z*w.z;a.xy=a.xy*2.-1.;b.xy=b.xy*2.-1.;c.xy=c.xy*2.-1.;return vec3(0.,a.y,a.x)*w.x+vec3(b.x,0.,b.y)*w.y+vec3(c.x,c.y,0.)*w.z;}
      ` + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      vec3 rn=normalize(vRN),rw=pow(abs(rn),vec3(4.));rw/=rw.x+rw.y+rw.z;float h1,h2;vec3 d1=rTri(vRP/${S}${KG.low ? '*1.7' : ''},rn,rw,h1),d2=${KG.low ? 'd1*.35;h2=h1;' : `rTri(vRP/${S}*4.3+.37,rn,rw,h2);`}
      vec3 rNw=normalize(rn+d1*${(o.bump || 1).toFixed(2)}+d2*${((o.bump || 1) * .75).toFixed(2)});float rh=h1*.6+h2*.4;float rWet=0.;
      diffuseColor.rgb*=.38+1.2*rh;
      ${wet ? `float st=texture2D(uRock,vec2(vRP.x*.021,vRP.y*.0017)).z;diffuseColor.rgb*=mix(1.,smoothstep(.2,.62,st)*.75+.38,smoothstep(.75,.2,abs(rn.y)));
      rWet=(1.-smoothstep(15.,40.+st*30.,abs(vRP.x)))*(1.-smoothstep(45.,80.,vRP.z));diffuseColor.rgb*=1.-.5*rWet;` : ''}
      ${o.snow === false ? '' : `float sn=smoothstep(.36,.62,rNw.y+(rh-.5)*.5)*uSnowG*(1.-rWet*.6);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.9,.95),sn);`}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.34+rh*.25,rWet);`)
      .replace('#include <normal_fragment_maps>', obj ? 'normal=normalize(normalMatrix*rNw);' : 'normal=normalize((viewMatrix*vec4(rNw,0.)).xyz);');
  };
  m.customProgramCacheKey = () => 'rock' + S + obj + wet + (o.bump || 1) + (o.snow !== false); return m;
};

/* 透明部分の色を葉の色で埋め、縁が黒くならないようにする */
const cutout = (w, h, f, bg) => { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); f(g, w, h); const im = g.getImageData(0, 0, w, h).data, d = new Uint8Array(w * h * 4); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = (y * w + x) * 4, o = ((h - 1 - y) * w + x) * 4, a = im[i + 3]; for (let k = 0; k < 3; k++) d[o + k] = a > 40 ? im[i + k] : bg; d[o + 3] = a; } const t = new T.DataTexture(d, w, h, T.RGBAFormat); t.colorSpace = T.SRGBColorSpace; t.magFilter = T.LinearFilter; t.minFilter = T.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = KG.low ? 2 : 4; t.needsUpdate = true; return t; };
const canvas = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = KG.low ? 2 : 4; return t; };
const solid = g => { g.fillStyle = '#8d8077'; g.fillRect(0, 0, 10, 10); }; // 幹はこの隅の色を使う
/* 葉の茂り:奥を暗く、手前を明るく何層も重ねる */
KG.leafTex = cutout(512, 512, g => { const r = rng(3); for (let i = 0; i < 1500; i++) { const k = i / 1500, a = r() * 6.283, d = Math.pow(r(), .55) * (188 + 34 * Math.sin(a * 3 + 1) + 26 * Math.sin(a * 7)), x = 256 + Math.cos(a) * d, y = 256 + Math.sin(a) * d, L = 128 + 118 * k * (.7 + r() * .4) - y * .06, s = 8 + r() * 9; g.save(); g.translate(x, y); g.rotate(r() * 6.283); g.fillStyle = `rgb(${L},${L},${L * .94})`; g.beginPath(); g.moveTo(-s, 0); g.quadraticCurveTo(-s * .1, -s * .62, s, 0); g.quadraticCurveTo(-s * .1, s * .62, -s, 0); g.fill(); if (i % 3 === 0) { g.rotate(1.1); g.fillRect(-s * .8, -s * .16, s * 1.6, s * .32); g.rotate(1); g.fillRect(-s * .7, -s * .14, s * 1.4, s * .28); } g.restore(); } solid(g); }, 165);
/* 冬の枝 */
KG.twigTex = cutout(512, 512, g => { const r = rng(8); g.lineCap = 'round'; const br = (x, y, a, l, w) => { if (l < 9) return; const x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l, v = 120 + r() * 60; g.strokeStyle = `rgb(${v * .86},${v * .8},${v * .77})`; g.lineWidth = w; g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke(); g.strokeStyle = 'rgba(250,252,255,.95)'; g.lineWidth = w * .55; g.beginPath(); g.moveTo(x, y - w * .4); g.lineTo(x2, y2 - w * .4); g.stroke(); for (let i = 0; i < 3; i++) br(lerp(x, x2, .45 + r() * .55), lerp(y, y2, .45 + r() * .55), a + (r() - .5) * 1.7, l * (.6 + r() * .2), Math.max(2.4, w * .66)); }; for (let i = 0; i < 9; i++) br(256, 290, -1.57 + (i - 4) * .62 + r() * .3, 84, 8); solid(g); }, 185);
/* 針葉樹の立ち姿 */
KG.pineTex = cutout(256, 512, (g, w, h) => { const r = rng(4); g.fillStyle = '#6a5a4c'; g.fillRect(124, 60, 8, 452); for (let i = 0; i < 1500; i++) { const k = i / 1500, t = Math.pow(r(), .75), y = 14 + t * 470, m = (8 + t * 112) * (.72 + .28 * Math.sin(y * .19)), s = r() < .5 ? -1 : 1, x0 = 128 + s * r() * m * .7, L = 70 + 130 * k * (.6 + r() * .5), l = 12 + t * 26; g.strokeStyle = `rgb(${L},${L},${L})`; g.lineWidth = 2.6; g.beginPath(); g.moveTo(x0, y); g.quadraticCurveTo(x0 + s * l * .6, y + l * .15, x0 + s * l, y + l * .55); g.stroke(); } solid(g); }, 120);
KG.barkTex = canvas(256, 256, g => { const r = rng(6); g.fillStyle = '#6b4a33'; g.fillRect(0, 0, 256, 256); for (let i = 0; i < 700; i++) { const v = r(), x = r() * 256, y = r() * 256; g.strokeStyle = v < .5 ? `rgba(38,24,16,${.25 + r() * .5})` : `rgba(168,128,92,${.15 + r() * .3})`; g.lineWidth = 1 + r() * 3; g.beginPath(); g.moveTo(x, y); g.quadraticCurveTo(x + r() * 8 - 4, y + 18, x + r() * 6 - 3, y + 20 + r() * 40); g.stroke(); } });
KG.ringTex = canvas(128, 128, g => { g.fillStyle = '#c99a66'; g.fillRect(0, 0, 128, 128); for (let i = 0; i < 15; i++) { g.strokeStyle = i % 2 ? 'rgba(110,66,34,.55)' : 'rgba(150,100,58,.45)'; g.lineWidth = 1.6; g.beginPath(); g.ellipse(62, 66, i * 4.2 + 2, i * 4 + 2, .3, 0, 7); g.stroke(); } });
/* うろこの凹凸 */
{ const N = 512, h = new Float32Array(N * N); for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const v = y / N, u = x / N * 24; let q = .5; if (v > .19) { const row = v * 46; let best = 0; for (let d = 0; d < 2; d++) { const j = Math.floor(row) - d, cx = Math.round(u - (j % 2) * .5) + (j % 2) * .5, dx = (u - cx) * 1.7, dy = row - j; const rr = Math.hypot(dx, dy * .86 - .15); if (rr < 1) best = Math.max(best, (1 - rr * rr * .55) * .5 + (1 - d) * .12 + dy * .22); } q = best; } h[y * N + x] = q * .7 + .04 * pf(x / N, y / N, 16, 2, 2); } KG.scaleTex = packNormal(N, h, 1.6); }

/* 葉の材質:面の裏表に関係なく樹冠の丸みで陰影をつけ、風で揺らす */
KG.foliageMat = (map, uT) => { const m = new T.MeshLambertMaterial({ map, vertexColors: true, side: T.DoubleSide, alphaTest: .4 }); m.onBeforeCompile = s => { s.uniforms.uT = uT;
  s.vertexShader = 'uniform float uT;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
    #ifdef USE_INSTANCING
    float ws=instanceMatrix[3].x*.13+instanceMatrix[3].z*.11;transformed.xz+=vec2(sin(uT*1.3+ws+position.y),cos(uT*1.1+ws))*.035*max(0.,position.y-.6);
    #endif`);
  s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
    vec2 tx=vMapUv*512.;float lod=max(0.,.5*log2(max(dot(dFdx(tx),dFdx(tx)),dot(dFdy(tx),dFdy(tx)))));diffuseColor.a*=1.+lod*.32;`).replace('#include <normal_fragment_begin>', 'float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;'); }; return m; };
}
