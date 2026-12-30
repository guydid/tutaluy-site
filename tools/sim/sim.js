/* 3D view of the hanging strawberry gutters. Geometry is rebuilt from the dimensions of the CAD model
   "תעלות תות תלויות על קשת" and "תעלות תות על מתקן עומד" (mm, z up, y along the tunnel). Build: npm run build -> assets/sim.js */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, Group, Mesh, InstancedMesh, Matrix4, Vector2, Vector3, Quaternion,
  BufferGeometry, BufferAttribute, Curve, BoxGeometry, CylinderGeometry, TorusGeometry, LatheGeometry, OctahedronGeometry, SphereGeometry, TubeGeometry,
  ExtrudeGeometry, ShapeGeometry, PlaneGeometry, CatmullRomCurve3, Shape, MeshStandardMaterial, HemisphereLight, DirectionalLight,
  DoubleSide, PCFSoftShadowMap, ACESFilmicToneMapping, CanvasTexture, SRGBColorSpace
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { LEAVES, TRUSSES, BERRIES } from './plant-data.js';

const host = document.getElementById('sim');
if (host) start();

function start() {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  const touch = matchMedia('(hover: none), (pointer: coarse)').matches;
  let renderer;
  try { renderer = new WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' }); }
  catch (e) { host.classList.add('failed'); return; }
  const canvas = renderer.domElement;
  canvas.tabIndex = 0; canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', host.dataset.label || '');
  host.querySelector('.sim-stage').prepend(canvas);
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, touch ? 1.75 : 2));
  renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;

  const scene = new Scene(), camera = new PerspectiveCamera(42, 1, .05, 140);
  scene.fog = new Fog(0, 38, 105);
  const world = new Group(); world.rotation.x = -Math.PI / 2; world.scale.setScalar(.001); scene.add(world);
  const hanging = new Group(); world.add(hanging); let standing = null; const plants = [];

  /* ---------- dimensions ---------- */
  const PITCH = 664.33, ROWS = 14, BAY = 3000, ARCHES = 13, LEN = 36000, HALF = 5000, WALL = 2200, RIDGE = 4500, TZ = 1600, BAR = 400, SPREAD = 1500, BEAM = 2750;
  const rad = d => d * Math.PI / 180, rowX = i => (i - (ROWS - 1) / 2) * PITCH;
  const sP = Math.sin(rad(8)), cP = Math.cos(rad(8)), sT = Math.sin(rad(32)), cT = Math.cos(rad(32));
  const a1 = 1 - sT, a2 = sT - sP, b1 = cT, b2 = cP - cT, rise = RIDGE - WALL;
  const r1 = (HALF * b2 - rise * a2) / (a1 * b2 - b1 * a2), r2 = (HALF - a1 * r1) / a2, cx = -r2 * sP, cz = RIDGE - r2 * cP;
  const archZ = x => cz + Math.sqrt(r2 * r2 - (x - cx) ** 2);

  /* ---------- helpers ---------- */
  const V = (x, y, z) => new Vector3(x, y, z), UP = V(0, 1, 0);
  const rod = (a, b, r, n = 8) => {
    const d = b.clone().sub(a), g = new CylinderGeometry(r, r, d.length(), n, 1);
    g.applyQuaternion(new Quaternion().setFromUnitVectors(UP, d.normalize())); const m = a.clone().add(b).multiplyScalar(.5);
    return g.translate(m.x, m.y, m.z);
  };
  const box = (w, l, h, x, y, z) => new BoxGeometry(w, l, h).translate(x, y, z);
  const strip = (a, b, w, t) => {  /* chain, middle part: two crossed strips */
    const d = b.clone().sub(a), q = new Quaternion().setFromUnitVectors(UP, d.clone().normalize()), m = a.clone().add(b).multiplyScalar(.5);
    return [[w, t], [t, w]].map(([x, z]) => new BoxGeometry(x, d.length(), z).applyQuaternion(q).translate(m.x, m.y, m.z));
  };
  const plain = g => { const o = g.index ? g.toNonIndexed() : g; o.deleteAttribute('uv'); return o; };
  const merge = list => mergeGeometries(list.map(plain));
  const outline = (pts, w) => {  /* constant-width wall around a polyline, mitred */
    const L = [], R = [];
    pts.forEach((p, i) => {
      const a = pts[i - 1] || p, b = pts[i + 1] || p;
      const u = new Vector2(p[0] - a[0], p[1] - a[1]), v = new Vector2(b[0] - p[0], b[1] - p[1]);
      if (!u.length()) u.copy(v); if (!v.length()) v.copy(u); u.normalize(); v.normalize();
      const n = new Vector2(-u.y - v.y, u.x + v.x).normalize(), k = w / 2 / Math.max(.4, n.x * -u.y + n.y * u.x);
      L.push(new Vector2(p[0] + n.x * k, p[1] + n.y * k)); R.unshift(new Vector2(p[0] - n.x * k, p[1] - n.y * k));
    });
    return new Shape(L.concat(R));
  };
  const alongY = (shape, len, y0) => new ExtrudeGeometry(shape, { depth: len, bevelEnabled: false }).rotateX(Math.PI / 2).translate(0, y0 + len, 0);
  const mat = (color, rough, metal, extra) => new MeshStandardMaterial({ color, roughness: rough, metalness: metal, ...extra });
  const M = {
    steel: mat('#b9c1c5', .42, .12), dark: mat('#959ea3', .45, .12), chain: mat('#b3bbbf', .4, .1), pvc: mat('#f4f4ef', .5, 0, { side: DoubleSide }),
    clamp: mat('#b9b8b1', .4, .12), strap: mat('#8f9799', .42, .15), hook: mat('#eef0ef', .32, .05), bolt: mat('#e3e7e9', .3, .2), concrete: mat('#a9a59d', .95, 0), ground: mat('#85786a', 1, 0),
    leaf: mat('#ffffff', .62, 0, { side: DoubleSide, vertexColors: true }), berry: mat('#d11f2d', .32, 0)
  };
  const add = (geo, m, at, parent = world, cast = true) => {
    let o;
    if (at) { o = new InstancedMesh(geo, m, at.length); const t = new Matrix4(); at.forEach((p, i) => o.setMatrixAt(i, p.isMatrix4 ? p : t.makeTranslation(p[0], p[1], p[2]))); o.computeBoundingSphere(); }
    else o = new Mesh(geo, m);
    o.castShadow = cast; o.receiveShadow = true; parent.add(o); return o;
  };
  const archAt = Array.from({ length: ARCHES }, (_, k) => [0, k * BAY, 0]);
  const each = (nx, ny, f) => { const r = []; for (let i = 0; i < nx; i++) for (let k = 0; k < ny; k++) r.push(f(i, k)); return r; };

  /* ---------- frame ---------- */
  const right = [V(HALF, 0, 0), V(HALF, 0, WALL * .5), V(HALF, 0, WALL)];
  for (let d = 80; d >= 35; d -= 9) right.push(V(HALF - r1 + r1 * Math.sin(rad(d)), 0, WALL + r1 * Math.cos(rad(d))));
  for (let d = 32; d >= 8; d -= 4) right.push(V(cx + r2 * Math.sin(rad(d)), 0, cz + r2 * Math.cos(rad(d))));
  right[right.length - 1].x = 0;
  const half = new TubeGeometry(new CatmullRomCurve3(right, false, 'centripetal'), 48, 30, 10);
  const mirror = g => g.clone().rotateZ(Math.PI);
  const pair = g => [g, mirror(g)];
  const sl = Math.tan(rad(8)) * 160;
  const band = x => { const s = (x - cx) / r2, d = V(Math.sqrt(1 - s * s), 0, -s).multiplyScalar(23), c = V(x, 0, archZ(x)); return rod(c.clone().sub(d), c.clone().add(d), 36.5, 14); };
  add(merge(pair(half)), M.steel, archAt);
  add(merge([rod(V(-160, 0, RIDGE - sl), V(0, 0, RIDGE), 36.5, 12), rod(V(0, 0, RIDGE), V(160, 0, RIDGE - sl), 36.5, 12)]), M.dark, archAt);
  /* the 60 x 40 cross beam: clamped to the shoulders, tied up to the arch, two posts under it at each gable.
     The hanging version carries the crop from this beam, so there it sits higher */
  const crossBeam = (parent, z, tiesAt, once = []) => {
    const t = Math.acos(Math.max(0, (z - WALL) / r1)), ax = z > WALL ? HALF - r1 + r1 * Math.sin(t) : HALF, end = ax - 94;
    const tie = x => { const top = archZ(x); return [rod(V(x, 0, z + 30), V(x, 0, top - 30), 16), box(110, 40, 5, x, 0, z + 33)]; };
    const grip = V(-Math.cos(t), 0, Math.sin(t)).multiplyScalar(27), c = V(ax, 0, z);
    add(merge([box(2 * end, 40, 60, 0, 0, z), ...tiesAt.flatMap(tie).flatMap(pair), ...once.flatMap(tie)]), M.steel, archAt, parent);
    add(merge([...[rod(c.clone().sub(grip), c.clone().add(grip), 36, 14), ...[23.5, -23.5].map(y => box(160, 6, 54, ax - 110, y, z)),
      ...[118, 168].map(d => rod(V(ax - d, -34, z), V(ax - d, 34, z), 8.5, 6)), ...tiesAt.map(band)].flatMap(pair), ...once.map(band)]), M.dark, archAt, parent);
    const post = (x, y) => rod(V(x, y, 0), V(x, y, z - 30), 30, 12);
    add(merge([1, -1].flatMap(s => [post(s * PITCH * 2, 0), post(s * PITCH * 2, LEN)])), M.steel, null, parent);
  };
  const sx = cx + (r2 - 51) * sT, sz = cz + (r2 - 51) * cT;
  const brace = (x, y, s) => rod(V(x, y, 250), V(x, y + s * BAY, 2000), 16);
  add(merge([[0, RIDGE - 54], [sx, sz], [-sx, sz]].map(([x, z]) => rod(V(x, -50, z), V(x, LEN + 50, z), 16))
    .concat([1, -1].flatMap(s => [brace(s * 4953, 0, 1), brace(s * 4953, LEN, -1)]))), M.steel);
  add(new CylinderGeometry(150, 150, 60, 24).rotateX(Math.PI / 2).translate(0, 0, 30), M.concrete, archAt.flatMap(p => [[HALF, p[1], 0], [-HALF, p[1], 0]]));

  /* ---------- gutters, clamps, rods, chains ---------- */
  const T = [[81.07, -9.8], [81.07, -1.1], [66.67, -1.1], [63.9, -25.3], [59.4, -25.3], [56.1, -50.2], [46.3, -52.8], [44.9, -54.6], [42.2, -55.5], [37.9, -89.19], [24.3, -89.19], [19.8, -52.23], [10.9, -52.23], [6.3, -89.19]];
  const profile = T.concat(T.slice().reverse().map(([x, z]) => [-x, z]));
  /* rotateX(90deg) sends the shape's y to z and the extrusion to -y */
  
  /* Each row hangs from every beam: an S hook over the beam, a link in its closed eye, a V of chain, a rod between
     neighbouring Vs, and a short chain down to an M5 bolt between the ears of the gutter clamp.
     Rounded parts and whole chains are drawn where the close views look; further away a lighter version stands in. */
  const NEAR = 4, CLOSE = 3;  /* bays with rounded parts; rows, from the right wall, with every chain link */
  const bent = (pts, rad) => {  /* centre line with rounded corners */
    const out = [pts[0]];
    for (let i = 1; i < pts.length - 1; i++) {
      const c = pts[i], a = pts[i - 1].clone().sub(c), b = pts[i + 1].clone().sub(c), la = a.length(), lb = b.length(); a.normalize(); b.normalize();
      const h = a.angleTo(b) / 2, d = Math.min(rad / Math.tan(h), la * .499, lb * .499), m = c.clone().addScaledVector(a.clone().add(b).normalize(), d / Math.cos(h));
      const p = c.clone().addScaledVector(a, d).sub(m), q = c.clone().addScaledVector(b, d).sub(m), ang = p.angleTo(q), axis = p.clone().cross(q).normalize();
      for (let k = 0; k <= 8; k++) out.push(p.clone().applyAxisAngle(axis, ang * k / 8).add(m));
    }
    return out.concat(pts[pts.length - 1]);
  };
  class Path extends Curve {
    constructor(pts) { super(); this.pts = pts; this.at = [0]; pts.slice(1).forEach((p, i) => this.at.push(this.at[i] + p.distanceTo(pts[i]))); }
    getPoint(t) { const L = this.at, d = t * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < d) i++; return this.pts[i - 1].clone().lerp(this.pts[i], (d - L[i - 1]) / (L[i] - L[i - 1] || 1)); }
    getPointAt(t) { return this.getPoint(t); }
  }
  const oval = (x, y, r, seg, n) => {  /* chain link: half width and half length of its centre line */
    const c = Array.from({ length: 24 }, (_, i) => { const a = (i + .5) / 12 * Math.PI; return V(x * Math.cos(a), (y - x) * Math.sign(Math.sin(a)) + x * Math.sin(a), 0); });
    return new TubeGeometry(new Path(c.concat(c[0].clone())), seg, r, n, true);
  };
  const span = (a, b) => Array.from({ length: b - a }, (_, i) => a + i), grid = (rows, list, f) => rows.flatMap(i => list.map(k => f(i, k)));
  const ALL_ROWS = span(0, ROWS), closeRows = span(ROWS - CLOSE, ROWS), farRows = span(0, ROWS - CLOSE);

  const HOLE = 137.5, w = 84.17, S = [[4.65, HOLE], [4.65, 125], [w, 53], [w, -58], [45.6, -58], [45.6, -92]];
  const clamps = list => grid(ALL_ROWS, list, (i, k) => [rowX(i), Math.floor(k / 2) * BAY + (k % 2 ? 2250 : 750), TZ]);
  const ear = s => new CylinderGeometry(12.5, 12.5, 2.8, 16, 1, false, 0, Math.PI).rotateZ(Math.PI / 2).translate(s * 4.65, 0, HOLE);
  add(merge([alongY(outline(S.concat(S.slice().reverse().map(([x, z]) => [-x, z])), 2.8), 25, -12.5), ear(1), ear(-1)]), M.strap, clamps(span(0, 24)), hanging);
  const bolt = (a, b, r, n) => rod(V(a, 0, HOLE), V(b, 0, HOLE), r, n);
  add(merge([bolt(-7, 7, 2.5, 10), bolt(6.05, 7.05, 5, 18), bolt(-7.05, -6.05, 5, 18), bolt(7.05, 9.6, 4.7, 18), bolt(-12, -7.05, 4.6, 6), new SphereGeometry(3.9, 12, 8).translate(-12, 0, HOLE)]), M.bolt, clamps(span(0, NEAR * 2)), hanging);
  add(bolt(-13, 9.6, 4, 6), M.bolt, clamps(span(NEAR * 2, 24)), hanging, false);
  add(merge([rod(V(6.25, -748, BAR + 1), V(6.25, 748, BAR + 1), 2, 8), ...[-756, 756].map(y => new TorusGeometry(8, 2, 6, 16).translate(6.25, y, BAR + 1))]),
    M.steel, each(ROWS, 12, (i, k) => [rowX(i), k * BAY + 1500, TZ]), hanging);

  /* the hook: 150 mm tall, 12 mm rod; then the link in its eye, and the height where the V's legs hang */
  const HT = BEAM + 39.6, HL = HT - 138, LINKZ = HL - 13.7, WIRE = LINKZ - 23;
  const hookLine = [[29.6, BEAM - 36], [29.6, HT], [-29.6, HT], [-29.6, BEAM - 43], [18, BEAM - 54], [18, HL], [-18, HL], [-18, BEAM - 54.4]].map(([y, z]) => V(0, y, z));
  const hook = (seg, n) => merge([new TubeGeometry(new Path(bent(hookLine, 17)), seg, 6, n), ...[hookLine[0], hookLine[7]].map(p => new SphereGeometry(6, n, 6).scale(1, 1, .35).translate(p.x, p.y, p.z))]);
  /* the last beam is pulled from the other side, so its hooks are turned round */
  const hookAt = list => grid(ALL_ROWS, list, (i, k) => (k === ARCHES - 1 ? new Matrix4().makeRotationZ(Math.PI) : new Matrix4()).setPosition(rowX(i), k * BAY, 0));
  const ring = (seg, n) => merge([oval(10, 23, 3, seg, n).rotateX(Math.PI / 2).translate(0, 0, LINKZ), rod(V(10, 0, LINKZ - 9), V(10, 0, LINKZ + 2), 6.2, 6)]);
  [[span(0, NEAR), 72, 12, 36, 8], [span(NEAR, ARCHES), 30, 5, 12, 4]].forEach(([list, a, b, c, d]) => {
    add(hook(a, b), M.hook, hookAt(list), hanging); add(ring(c, d), M.chain, grid(ALL_ROWS, list, (i, k) => [rowX(i), k * BAY, 0]), hanging);
  });

  /* chain sizes: a light and a fine link, pitch, and the strips that stand in for the middle; the V is 4 mm DIN 766 (16 x 13.7) */
  const V4 = [oval(4.85, 10, 2.1, 8, 3), oval(4.85, 10, 2, 18, 6), 16, [11, 4]], THIN = [oval(3, 7, 1.1, 8, 3), oval(3, 7, 1, 18, 5), 12.1, [6.5, 2]];
  const QUICK = oval(6.2, 15.7, 1.75, 20, 6), LAST = oval(4.5, 12, 1, 18, 5), FAR = oval(6.2, 15.7, 1.9, 8, 3), Q = Math.PI / 2;
  const chain = ([light, fine, pitch, flat], a, b, from, to, ends, first, extra) => {  /* links between two distances from a, every other one turned; ends: links drawn at each end, 0 for all; extra: [link, distance, turn] */
    const dir = b.clone().sub(a).normalize(), q = new Quaternion().setFromUnitVectors(UP, dir), out = [], at = d => a.clone().addScaledVector(dir, d);
    const put = (g, d, turn) => { const p = at(d); out.push(g.clone().rotateY(turn).applyQuaternion(q).translate(p.x, p.y, p.z)); };
    extra.forEach(e => put(...e));
    let n = Math.round((to - from) / pitch); if (n % 2 === 0) n++; const step = (to - from) / n;
    for (let i = 0; i <= n; i++) if (!ends || i < ends || i > n - ends) put(ends ? light : fine, from + i * step, (i + first) % 2 ? Q : 0);
    return merge(ends ? out.concat(strip(at(from + (ends - .6) * step), at(to - (ends - .6) * step), ...flat)) : out);
  };
  const legs = ends => {  /* one leg of the V, from the link in the hook to the end of the rod */
    const a = V(2.4, 0, WIRE), b = V(0, SPREAD / 2, TZ + BAR - 4), n = a.distanceTo(b);
    const q = ends === 2 ? FAR : QUICK;
    return chain(V4, a, b, 33, n - 33, ends, 0, [[q, 11, Q], [q, n - 11, 0]]);
  };
  const DROP = BAR - 4 - HOLE, drops = ends => chain(THIN, V(0, 0, BAR - 4), V(0, 0, HOLE), 3.5, DROP - 25.5, ends, 1, [[ends === 2 ? FAR : LAST, DROP - 8.4, Q]]);
  [[0, closeRows, 1, 3], [6, farRows, 1, 3], [6, ALL_ROWS, 0, 1], [2, ALL_ROWS, 3, 12]].forEach(([ends, rows, k0, k1]) => {
    const leg = legs(ends), back = leg.clone().rotateZ(Math.PI), bays = span(k0, k1);
    add(leg, M.chain, grid(rows, bays, (i, k) => [rowX(i), k * BAY, 0]), hanging);
    add(back, M.chain, grid(rows, bays, (i, k) => [rowX(i), (k + 1) * BAY, 0]), hanging);
    add(drops(ends), M.chain, grid(rows, bays.flatMap(k => [k * BAY + 750, k * BAY + 2250]), (i, y) => [rowX(i), y, TZ]), hanging);
  });

  /* frame of the hanging version: a diagonal from beam to arch on each side, and a flat truss under the beams of the end bays */
  crossBeam(hanging, BEAM, [PITCH * 2, PITCH * 5], [210]);
  { const bx = PITCH * 5, ax = PITCH * 2 + 95, z = archZ(ax), z0 = BEAM - 56;
    add(merge([rod(V(bx, 47, BEAM), V(ax, 47, z), 16), rod(V(bx, 20, BEAM), V(bx, 70, BEAM), 6, 6), rod(V(ax, 30, z), V(ax, 70, z), 6, 6)].flatMap(pair)), M.steel, archAt, hanging);
    add(merge([[3212, 4485], [3060, 2060], [664, 1930]].flatMap(([f, t]) => [1, -1].flatMap(s => [[0, BAY], [LEN, LEN - BAY]].flatMap(([y0, y1]) =>
      [rod(V(s * f, y0, z0), V(s * t, y1, z0), 21, 10), box(100, 72, 5, s * f, y0, BEAM - 33), box(100, 72, 5, s * t, y1, BEAM - 33)])))), M.steel, null, hanging); }

  /* ---------- bags and plants ---------- */
  /* the strawberry coco bag: white film, printed logo, 6 + 5 round holes staggered along its two edges, one for each plant */
  const HOLES = TRUSSES.map(t => [Math.sign(t[0][0]), t[0][1]]), BAG = 990;
  const skin = new CatmullRomCurve3([[0, -48], [30, -48], [50, -46], [56, -27], [61, -21], [63.5, 0], [60, 25], [49, 38], [33, 45.5], [16, 48.5], [0, 49.5]].concat(
    [[16, 48.5], [33, 45.5], [49, 38], [60, 25], [63.5, 0], [61, -21], [56, -27], [50, -46], [30, -48]].map(([x, z]) => [-x, z])).map(([x, z]) => V(x, 0, z)), true, 'centripetal');
  const ROUND = skin.getLength(), along = (() => {  /* distance round the bag, from the bottom seam, to a height on the right side */
    const p = skin.getSpacedPoints(400); return z => { for (let i = 20; i < 200; i++) if (p[i].z >= z && p[i].x > 20) return i / 400; return .5; };
  })();
  const bagGeo = (round, ys) => {
    const ring = skin.getSpacedPoints(round), P = [], U = [], I = [], w = round + 1;
    ys.forEach(([y, k], j) => ring.forEach((p, i) => { P.push(p.x * (.5 + k / 2), 5 + y, (p.z + 48) * k - 48 + (1 - k) * 30); U.push(y / BAG, i / round); if (j && i) { const a = j * w + i; I.push(a, a - w - 1, a - 1, a, a - w, a - w - 1); } }));
    [[0, 0, -7], [(ys.length - 1) * w, 1, 7]].forEach(([from, end, out]) => {  /* folded end */
      const c = P.length / 3; P.push(0, 5 + end * BAG + out, 0); U.push(.5, .01);
      for (let i = 0; i <= round; i++) { P.push(P[(from + i) * 3], P[(from + i) * 3 + 1], P[(from + i) * 3 + 2]); U.push(.5, .01); if (i) I.push(...(end ? [c, c + i + 1, c + i] : [c, c + i, c + i + 1])); }
    });
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(U), 2)); g.setIndex(I); g.computeVertexNormals(); return g;
  };
  const print = document.createElement('canvas'); print.width = touch ? 2048 : 3072; print.height = Math.round(print.width * ROUND / BAG);
  const film = new CanvasTexture(print); film.colorSpace = SRGBColorSpace; film.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const paintBag = logo => {
    const c = print.getContext('2d'), k = print.width / BAG, H = print.height, at = v => H * (1 - v); let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    c.fillStyle = '#d5dadc'; c.fillRect(0, 0, print.width, H);
    for (let i = 0; i < 150; i++) {  /* soft creases, denser towards the folded ends */
      const e = rnd() ** 2.2 * .5, x = (rnd() < .5 ? e : 1 - e) * print.width, y = rnd() * H, l = (12 + rnd() * 46) * k, a = (rnd() - .5) * 1.6;
      c.strokeStyle = rnd() < .5 ? 'rgba(120,130,138,.13)' : 'rgba(255,255,255,.4)'; c.lineWidth = (.8 + rnd() * 2.4) * k; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * l * .5, y + Math.sin(a) * l * .5 + (rnd() - .5) * 8 * k, x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke();
    }
    const edge = along(37);
    HOLES.forEach(([side, y]) => {
      const X = Math.min(BAG - 27, Math.max(27, y - 5)) * k, Y = at(side > 0 ? edge : 1 - edge), R = 21 * k;
      const blob = (r, n = 14) => { c.beginPath(); for (let i = 0; i <= n; i++) { const a = i / n * Math.PI * 2, q = r * (1 + .035 * Math.sin(a * 3 + y) + .02 * Math.sin(a * 5)); c.lineTo(X + Math.cos(a) * q, Y + Math.sin(a) * q); } c.closePath(); };
      c.fillStyle = 'rgba(90,98,104,.35)'; blob(R + 3.2 * k, 40); c.fill(); c.fillStyle = '#f7f8f8'; blob(R + 1.8 * k, 40); c.fill();  /* cut edge of the film */
      c.save(); blob(R, 40); c.clip(); c.fillStyle = '#4a2c1a'; c.fillRect(X - R * 1.2, Y - R * 1.2, R * 2.4, R * 2.4);
      for (let i = 0; i < 420; i++) {  /* coco fibre */
        const a = rnd() * 7, d = Math.sqrt(rnd()) * R, t = rnd() * 7, l = (1.5 + rnd() * 6) * k; c.strokeStyle = ['#6d4326', '#83542f', '#9c6a3e', '#38200f', '#5a361e'][rnd() * 5 | 0]; c.lineWidth = (.35 + rnd() * .9) * k;
        c.beginPath(); c.moveTo(X + Math.cos(a) * d, Y + Math.sin(a) * d); c.lineTo(X + Math.cos(a) * d + Math.cos(t) * l, Y + Math.sin(a) * d + Math.sin(t) * l); c.stroke();
      }
      const g = c.createRadialGradient(X, Y, R * .55, X, Y, R); g.addColorStop(0, 'rgba(20,10,4,0)'); g.addColorStop(1, 'rgba(20,10,4,.62)'); c.fillStyle = g; c.fillRect(X - R * 1.2, Y - R * 1.2, R * 2.4, R * 2.4); c.restore();
    });
    if (logo) [1, -1].forEach(side => {  /* one logo between every two holes, upright from each side */
      const ys = HOLES.filter(h => h[0] === side).map(h => h[1] - 5).sort((a, b) => a - b), w = 92 * k, h = w * logo.height / logo.width, v = along(14);
      ys.slice(1).forEach((y, i) => { c.save(); c.translate((y + ys[i]) / 2 * k, at(side > 0 ? v : 1 - v)); if (side < 0) c.rotate(Math.PI); c.drawImage(logo, -w / 2, -h / 2, w, h); c.restore(); });
    });
    film.needsUpdate = true;
  };
  paintBag();
  if (host.dataset.logo) { const i = new Image(); i.onload = () => { paintBag(i); draw(); }; i.src = host.dataset.logo; }
  M.bag = new MeshStandardMaterial({ map: film, roughness: .48, metalness: 0 });
  
  const BLADE = [[3, 0], [3, 44], [25, 40], [37, 56], [29, 76], [14, 78], [11, 100], [0, 110], [-11, 100], [-14, 78], [-29, 76], [-37, 56], [-25, 40], [-3, 44], [-3, 0]];
  const LOW = [[3, 0], [34, 54], [0, 110], [-34, 54], [-3, 0]];
  const paint = (g, c) => { const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.toArray(a, i * 3); g.setAttribute('color', new BufferAttribute(a, 3)); return g; };
  const metre = (blade, full) => {
    const flat = plain(new ShapeGeometry(new Shape(blade.map(p => new Vector2(...p))))), parts = [], c = new Color(), rnd = i => { const s = Math.sin(i * 127.1) * 43758.5; return s - Math.floor(s); };
    LEAVES.forEach((f, i) => {
      const z = V(f[3], f[4], f[5]), x = V(f[6], f[7], f[8]), y = z.clone().cross(x);
      parts.push(paint(flat.clone().applyMatrix4(new Matrix4().makeBasis(x, y, z).setPosition(f[0], f[1], f[2])), c.setHSL(.29 + rnd(i) * .035, .52, .17 + rnd(i + 99) * .08)));
    });
    if (full) HOLES.forEach(([side, y]) => parts.push(paint(plain(rod(V(side * 33, y, 40), V(side * 25, y, 60), 5.5, 6)), c.setHSL(.2, .35, .26))));  /* crown, out of its hole */
    if (full) TRUSSES.forEach(t => { for (let i = 1; i < t.length; i++) parts.push(paint(plain(rod(V(...t[i - 1]), V(...t[i]), 1.5, 4)), c.setHSL(.25, .4, .38))); });
    return mergeGeometries(parts);
  };
  const berries = full => mergeGeometries(BERRIES.map(p => (full
    ? new LatheGeometry([[0, 39], [5, 36], [12, 26], [15, 12], [10, 2], [0, 0]].reverse().map(q => new Vector2(...q)), 9).rotateX(-Math.PI / 2).scale(1, 1, 1)
    : new OctahedronGeometry(15, 0).scale(1, 1, 1.4).translate(0, 0, -18)).translate(...p)).map(plain));
  const G = { gutter: alongY(outline(profile, 2.2), LEN + 120, -60), bag: bagGeo(44, [[0, .8], [7, .9], [18, .97], [40, 1], [BAG / 4, 1], [BAG / 2, 1], [BAG * .75, 1], [BAG - 40, 1], [BAG - 18, .97], [BAG - 7, .9], [BAG, .8]]), bagFar: bagGeo(16, [[0, .85], [20, 1], [BAG - 20, 1], [BAG, .85]]), leaf: metre(BLADE, true), leafFar: metre(LOW, false), berry: berries(true), berryFar: berries(false) };
  const grow = (group, xs, z) => {  /* gutters at these x, rim at height z, full of bags and plants */
    const near = 12, green = new Group(); group.add(green); plants.push(green);
    const cells = (a, b) => { const r = []; xs.forEach((x, i) => { for (let j = a; j < b; j++) { const m = new Matrix4(); /* turn every other metre so the planting does not repeat */
      if ((i + j) % 2) m.makeRotationZ(Math.PI).setPosition(x, (j + 1) * 1000, z); else m.makeTranslation(x, j * 1000, z); r.push(m); } }); return r; };
    add(G.gutter, M.pvc, xs.map(x => [x, 0, z]), group);
    add(G.bag, M.bag, cells(0, near), group); add(G.bagFar, M.bag, cells(near, 36), group);
    add(G.leaf, M.leaf, cells(0, near), green).receiveShadow = false; add(G.berry, M.berry, cells(0, near), green, false);
    add(G.leafFar, M.leaf, cells(near, 36), green).receiveShadow = false; add(G.berryFar, M.berry, cells(near, 36), green, false);
  };
  grow(hanging, Array.from({ length: ROWS }, (_, i) => rowX(i)), TZ);

  /* ---------- standing version: a post in a ground socket every 1.5 m, two bent arms, a gutter on each ---------- */
  const POST = 900, STRUT = 640, OFF = 212.5, RIM = POST - 50 + 90.3, standX = i => (i - 2.5) * 1500;
  const buildStand = () => {
    const g = new Group(); world.add(g); crossBeam(g, 2150, [PITCH * 2, PITCH * 5]);
    const at = each(6, 24, (i, k) => [standX(i), 757 + k * 1500, 0]), top = POST - 20, low = top - 35, inn = OFF - 50, out = OFF + 50;
    const bend = (pts, rad) => {  /* round the corners of the bent rod */
      const v = pts.map(p => V(p[0], 0, p[1])), path = [v[0]];
      for (let i = 1; i < v.length - 1; i++) {
        const a = v[i - 1].clone().sub(v[i]), b = v[i + 1].clone().sub(v[i]), k = Math.min(rad, a.length() * .45, b.length() * .45);
        const p = v[i].clone().addScaledVector(a.normalize(), k), q = v[i].clone().addScaledVector(b.normalize(), k);
        path.push(p, p.clone().add(q).multiplyScalar(.25).addScaledVector(v[i], .5), q);
      }
      path.push(v[v.length - 1]);
      return path.slice(1).flatMap((p, i) => { const d = p.clone().sub(path[i]).normalize(); return [rod(path[i].clone().addScaledVector(d, -.8), p.clone().addScaledVector(d, .8), 5, 8)]; });
    };
    const arm = merge(bend([[8, top - 18], [8, top], [inn, top], [inn, low], [out, low], [out, top], [out + 22, top], [out + 22, low + 5], [27, STRUT], [4, STRUT]], 10));
    add(merge(pair(arm)), M.dark, at, g);
    add(merge([box(35, 35, POST, 0, 0, POST / 2)]), M.steel, at, g);
    add(merge([box(40, 40, 200, 0, 0, 100), ...[50, 150].flatMap(z => [rod(V(0, -29, z), V(0, 29, z), 4, 8), rod(V(0, -26, z), V(0, -20, z), 7.5, 6), rod(V(0, 20, z), V(0, 27, z), 7.5, 6)])]), M.clamp, at, g);
    grow(g, Array.from({ length: 12 }, (_, i) => standX(i >> 1) + (i % 2 ? OFF : -OFF)), RIM);
    return g;
  };

  /* ---------- ground and light ---------- */
  add(new PlaneGeometry(2 * HALF + 700, LEN + 900).translate(0, LEN / 2, 0), M.ground, null, world, false);
  const floorMat = mat('#000', 1, 0), floor = new Mesh(new PlaneGeometry(400, 400), floorMat); floor.rotation.x = -Math.PI / 2; floor.position.y = -.02; floor.receiveShadow = true; scene.add(floor);
  const sky = new HemisphereLight('#ffffff', '#cfc8b8', 1.7), sun = new DirectionalLight('#fff3e2', 2.6); scene.add(sky, sun, sun.target);
  sun.position.set(11, 27, -4); sun.target.position.set(0, 0, -18); sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -24, right: 24, top: 18, bottom: -18, near: 1, far: 60 }); sun.shadow.mapSize.set(touch ? 2048 : 4096, touch ? 2048 : 4096);
  sun.shadow.normalBias = .02; sun.shadow.bias = -.0004; sun.shadow.intensity = .75; renderer.shadowMap.needsUpdate = true;
  const theme = () => {
    const day = document.documentElement.dataset.theme === 'light', bg = new Color(day ? '#dfe2dd' : '#1b1f1d');
    renderer.toneMapping = ACESFilmicToneMapping; scene.background = bg; scene.fog.color.copy(bg); floorMat.color.set(day ? '#c3c6bd' : '#1d211e');
    sky.intensity = day ? 2.2 : 1.5; sun.intensity = day ? 3 : 2.5; draw();
  };

  /* ---------- views ---------- */
  const at = (x, y, z) => V(x / 1000, z / 1000, -y / 1000);
  const aisle = rowX(7) - PITCH / 2;
  const ALL = { p: at(9000, -8200, 5600), t: at(200, 8800, 900), fit: 19 };
  const SETS = { hang: {
    all: ALL,
    rows: { p: at(aisle, 260, 1960), t: at(aisle, 5200, 1700), fit: 0 },
    hang: { p: at(5900, 7480, 2420), t: at(4318, 6060, 2190), fit: 1.15 },
    hook: { p: at(4640, 6330, 2765), t: at(4318, 6000, 2690), fit: .2 },
    clamp: { p: at(4680, 7040, 1850), t: at(4318, 6750, 1690), fit: .33 },
    gutter: { p: at(rowX(7) + 430, -400, 1860), t: at(rowX(7) + 10, 170, 1610), fit: .62 }
  }, stand: {
    all: ALL,
    rows: { p: at(0, 100, 1560), t: at(0, 5200, 980), fit: 0 },
    hang: { p: at(330, -470, 560), t: at(750, 757, 730), fit: .75 },
    gutter: { p: at(120, -430, 1230), t: at(standX(3) - OFF + 20, 170, 930), fit: .75 }
  } };
  let type = 'hang', VIEWS = SETS.hang;
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = !still.matches; controls.dampingFactor = .09; controls.maxPolarAngle = Math.PI * .52; controls.minDistance = .35; controls.maxDistance = 48; controls.enableZoom = false; controls.zoomSpeed = .8;
  let queued = false, fly = null, name = 'all';
  function draw() { if (!queued) { queued = true; requestAnimationFrame(frame); } }
  function frame(now) {
    queued = false;
    if (fly) {
      const k = Math.min(1, (now - fly.t0) / 1100), e = 1 - Math.pow(1 - k, 4);
      camera.position.lerpVectors(fly.p0, fly.p1, e); controls.target.lerpVectors(fly.t0v, fly.t1, e); if (k === 1) fly = null; draw();
    }
    if (controls.update()) draw();
    if (camera.position.y < .25) camera.position.y = .25;
    renderer.render(scene, camera);
  }
  const goal = n => { /* step back on narrow screens so the subject still fits across */
    const v = VIEWS[n], d = v.p.clone().sub(v.t), need = v.fit ? v.fit / 2 / Math.tan(rad(21)) / camera.aspect : 0;
    if (v.fit && need > d.length()) d.setLength(Math.min(need, d.length() * 1.7)); return v.t.clone().add(d);
  };
  const go = (n, jump) => {
    name = n; host.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', b.dataset.view === n));
    if (jump || still.matches) { fly = null; camera.position.copy(goal(n)); controls.target.copy(VIEWS[n].t); }
    else fly = { t0: performance.now(), p0: camera.position.clone(), t0v: controls.target.clone(), p1: goal(n), t1: VIEWS[n].t };
    draw();
  };
  controls.addEventListener('change', draw);
  let moved = false; controls.addEventListener('start', () => { fly = null; moved = true; host.classList.add('used'); });
  host.querySelectorAll('[data-view]').forEach(b => b.addEventListener('click', () => { moved = false; go(b.dataset.view); }));
  const pb = host.querySelector('[data-plants]');
  pb.addEventListener('click', () => { const on = !plants[0].visible; plants.forEach(p => { p.visible = on; }); pb.setAttribute('aria-pressed', on); renderer.shadowMap.needsUpdate = true; draw(); });
  const show = (t, jump) => {  /* swap the model and keep the chosen view, so the two are easy to compare */
    type = t; VIEWS = SETS[t]; if (!VIEWS[name]) name = 'hang';
    if (t === 'stand' && !standing) { standing = buildStand(); plants[1].visible = plants[0].visible; }
    hanging.visible = t === 'hang'; if (standing) standing.visible = t === 'stand';
    host.dataset.type = t; host.querySelectorAll('[data-model]').forEach(b => b.setAttribute('aria-pressed', b.dataset.model === t));
    canvas.setAttribute('aria-label', (t === 'stand' ? host.dataset.labelStand : host.dataset.label) || '');
    renderer.shadowMap.needsUpdate = true; moved = false; go(name, jump);
  };
  host.querySelectorAll('[data-model]').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.model === type) return;
    show(b.dataset.model); try { const u = new URL(location.href); type === 'stand' ? u.searchParams.set('type', 'stand') : u.searchParams.delete('type'); history.replaceState(null, '', u); } catch (e) { /* preview frames */ }
  }));
  const zoom = f => { const d = camera.position.clone().sub(controls.target); fly = null; moved = true; d.setLength(Math.min(48, Math.max(.35, d.length() * f))); camera.position.copy(controls.target).add(d); draw(); };
  host.querySelectorAll('[data-zoom]').forEach(b => b.addEventListener('click', () => zoom(b.dataset.zoom === 'in' ? .78 : 1.28)));
  canvas.addEventListener('keydown', e => {
    const turn = { ArrowLeft: [-.12, 0], ArrowRight: [.12, 0], ArrowUp: [0, -.08], ArrowDown: [0, .08] }[e.key];
    if (turn) {
      const d = camera.position.clone().sub(controls.target), r = d.length(), th = Math.atan2(d.x, d.z) + turn[0], ph = Math.min(1.6, Math.max(.1, Math.acos(d.y / r) + turn[1]));
      fly = null; moved = true; camera.position.copy(controls.target).add(V(r * Math.sin(ph) * Math.sin(th), r * Math.cos(ph), r * Math.sin(ph) * Math.cos(th))); draw();
    } else if (e.key === '+' || e.key === '=') zoom(.85); else if (e.key === '-') zoom(1.18); else return;
    e.preventDefault();
  });

  /* The page must still scroll: a finger scrolls until the model is tapped, the wheel zooms only after a click on it */
  const wake = host.querySelector('.sim-wake'), done = host.querySelector('.sim-done');
  const live = on => { host.classList.toggle('live', on); controls.enabled = on || !touch; controls.enableZoom = on; canvas.style.touchAction = on || !touch ? 'none' : 'pan-y'; };
  if (touch) { host.classList.add('touch'); wake.addEventListener('click', () => live(true)); done.addEventListener('click', () => live(false)); }
  else { canvas.addEventListener('pointerdown', () => { controls.enableZoom = true; }); canvas.addEventListener('pointerleave', () => { controls.enableZoom = false; }); }
  live(false);
  new IntersectionObserver(e => { if (!e[0].isIntersecting && touch) live(false); }).observe(host);

  new ResizeObserver(() => {
    const s = host.querySelector('.sim-stage'), W = s.clientWidth, H = s.clientHeight; if (!W || !H) return;
    renderer.setSize(W, H, false); camera.aspect = W / H; camera.updateProjectionMatrix(); if (!moved) go(name, true); draw();
  }).observe(host.querySelector('.sim-stage'));
  new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
  canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); }); canvas.addEventListener('webglcontextrestored', () => { renderer.shadowMap.needsUpdate = true; draw(); });
  theme(); show(new URLSearchParams(location.search).get('type') === 'stand' ? 'stand' : 'hang', true); host.classList.add('ready');
  const nav = document.querySelector('header nav'), here = nav && nav.querySelector('[aria-current]');
  if (here && nav.scrollWidth > nav.clientWidth) here.scrollIntoView({ inline: 'center', block: 'nearest' });
  host.simInfo = () => renderer.info.render;
}
