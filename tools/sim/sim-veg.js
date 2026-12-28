/* 3D view of the tomato greenhouse, on its own page. Geometry is rebuilt from the dimensions of the CAD model
   "תעלות עגבניות בחממת מרזבים" (mm, z up, y along the greenhouse). The strawberry pages use sim.js.
   Build: npm run build -> assets/sim-veg.js */
import {
  WebGLRenderer, Scene, PerspectiveCamera, Color, Fog, Group, Mesh, InstancedMesh, Matrix4, Vector2, Vector3, Quaternion,
  BufferGeometry, BufferAttribute, BoxGeometry, CylinderGeometry, TorusGeometry, LatheGeometry, OctahedronGeometry, TubeGeometry,
  ExtrudeGeometry, ShapeGeometry, PlaneGeometry, CatmullRomCurve3, Shape, MeshStandardMaterial, HemisphereLight, DirectionalLight,
  DoubleSide, PCFSoftShadowMap, ACESFilmicToneMapping, CanvasTexture, SRGBColorSpace
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { LEAVES, STEMS, STRINGS, FRUIT } from './tomato-data.js';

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
  scene.fog = new Fog(0, 48, 125);
  const world = new Group(); world.rotation.x = -Math.PI / 2; world.scale.setScalar(.001); scene.add(world);
  /* ---------- helpers ---------- */
  const V = (x, y, z) => new Vector3(x, y, z), UP = V(0, 1, 0);
  const rod = (a, b, r, n = 8) => {
    const d = b.clone().sub(a), g = new CylinderGeometry(r, r, d.length(), n, 1);
    g.applyQuaternion(new Quaternion().setFromUnitVectors(UP, d.normalize())); const m = a.clone().add(b).multiplyScalar(.5);
    return g.translate(m.x, m.y, m.z);
  };
  const box = (w, l, h, x, y, z) => new BoxGeometry(w, l, h).translate(x, y, z);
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
    steel: mat('#b9c1c5', .42, .12), dark: mat('#959ea3', .45, .12), rain: mat('#c3cacd', .45, .1, { side: DoubleSide }), wire: mat('#a9b1b5', .4, .1), pvc: mat('#f4f4ef', .5, 0, { side: DoubleSide }),
    string: mat('#f2efe4', .8, 0), concrete: mat('#b3aea6', .95, 0), ground: mat('#85786a', 1, 0),
    leaf: mat('#ffffff', .62, 0, { side: DoubleSide, vertexColors: true }), fruit: mat('#d5331f', .3, 0)
  };
  const add = (geo, m, at, parent = world, cast = true) => {
    let o;
    if (at) { o = new InstancedMesh(geo, m, at.length); const t = new Matrix4(); at.forEach((p, i) => o.setMatrixAt(i, p.isMatrix4 ? p : t.makeTranslation(p[0], p[1], p[2]))); o.computeBoundingSphere(); }
    else o = new Mesh(geo, m);
    o.castShadow = cast; o.receiveShadow = true; parent.add(o); return o;
  };
  const each = (nx, ny, f) => { const r = []; for (let i = 0; i < nx; i++) for (let k = 0; k < ny; k++) r.push(f(i, k)); return r; };
  const mirror = g => g.clone().rotateZ(Math.PI), pair = g => [g, mirror(g)];

  /* ---------- dimensions: two 7.5 m spans, ten 4 m bays ---------- */
  const SPAN = 7500, BAY = 4000, LEN = 40000, HIGH = 3500, RIDGE = 5300, WIRE = 3200, APART = 600, ROWS = 8, BAGS = 36, FRONT = 2500;
  const rad = d => d * Math.PI / 180, rowX = i => (i - 3.5) * SPAN / 4, mid = s => (s - .5) * SPAN;
  const HALF = 3620, BEND = HIGH + 200, sP = Math.sin(rad(8)), cP = Math.cos(rad(8)), sT = Math.sin(rad(32)), cT = Math.cos(rad(32));
  const a1 = 1 - sT, a2 = sT - sP, b1 = cT, b2 = cP - cT, climb = RIDGE - BEND;
  const r1 = (HALF * b2 - climb * a2) / (a1 * b2 - b1 * a2), r2 = (HALF - a1 * r1) / a2, cx = -r2 * sP, cz = RIDGE - r2 * cP;

  /* ---------- frame ---------- */
  const columns = each(3, 11, (i, k) => [(i - 1) * SPAN, k * BAY, 0]);
  add(merge([box(80, 80, HIGH - 6, 0, 0, (HIGH - 6) / 2), box(120, 140, 6, 0, 0, HIGH - 3)]), M.steel, columns);
  add(new CylinderGeometry(170, 170, 60, 24).rotateX(Math.PI / 2).translate(0, 0, 30), M.concrete, columns);
  const lines3 = [-SPAN, 0, SPAN].map(x => [x, 0, 0]);
  add(alongY(outline([[-162, HIGH + 119], [-94, HIGH + 119], [-58, HIGH + 1], [58, HIGH + 1], [94, HIGH + 119], [162, HIGH + 119]], 2), LEN + 260, -60), M.rain, lines3);
  const lid = new Shape([[-93, HIGH + 117], [-58, HIGH + 1], [58, HIGH + 1], [93, HIGH + 117]].map(p => new Vector2(...p)));
  add(merge([alongY(lid, 3, -60), alongY(lid, 3, LEN + 197)]), M.rain, lines3);
  add(new TubeGeometry(new CatmullRomCurve3([V(0, LEN + 130, HIGH), V(0, LEN + 130, 1800), V(0, LEN + 130, 320), V(0, LEN + 165, 215), V(0, LEN + 270, 160), V(0, LEN + 420, 120)], false, 'centripetal'), 24, 55, 12), M.dark, lines3);
  const arc = [V(HALF, 0, HIGH + 125), V(HALF, 0, HIGH + 160), V(HALF, 0, BEND)];
  for (const d of [80, 70, 60, 50, 40, 35]) arc.push(V(HALF - r1 + r1 * Math.sin(rad(d)), 0, BEND + r1 * Math.cos(rad(d))));
  for (const d of [32, 29, 26, 23, 20, 17, 14, 11, 8]) arc.push(V(cx + r2 * Math.sin(rad(d)), 0, cz + r2 * Math.cos(rad(d))));
  arc[arc.length - 1].x = 0;
  const arches = each(2, 21, (s, k) => [mid(s), k * BAY / 2, 0]), sl = Math.tan(rad(8)) * 160;
  add(merge([...pair(new TubeGeometry(new CatmullRomCurve3(arc, false, 'centripetal'), 40, 30, 10)), ...pair(box(64, 120, 6, HALF, 0, HIGH + 123))]), M.steel, arches);
  add(merge([rod(V(-160, 0, RIDGE - sl), V(0, 0, RIDGE), 36.5, 12), rod(V(0, 0, RIDGE), V(160, 0, RIDGE - sl), 36.5, 12)]), M.dark, arches);
  add(box(7490, 40, 60, 0, -60.2, HIGH - 90), M.steel, each(2, 11, (s, k) => [mid(s), k * BAY, 0]));
  const px = cx + (r2 + 47) * Math.sin(rad(23)), pz = cz + (r2 + 47) * Math.cos(rad(23));
  add(merge([[0, RIDGE + 54], [px, pz], [-px, pz]].map(([x, z]) => rod(V(x, -50, z), V(x, LEN + 50, z), 16))), M.steel, [[mid(0), 0, 0], [mid(1), 0, 0]]);
  const diag = (x, y0) => [rod(V(x, y0, 330), V(x, y0 + BAY, HIGH - 330), 21, 10), box(6, 80, 130, x + Math.sign(x) * 20, y0, 330), box(6, 80, 130, x + Math.sign(x) * 20, y0 + BAY, HIGH - 330)];
  add(merge([SPAN - 63, 63 - SPAN].flatMap(x => [...diag(x, 0), ...diag(x, LEN - BAY)])), M.dark);

  /* ---------- crop support: clip and hook under every inner arch, two wires a row, stayed end posts ---------- */
  const under = each(2, 19, (s, k) => [mid(s), (k + 1) * BAY / 2, 0]), hangX = [1, 3].flatMap(k => [k * SPAN / 8 - APART / 2, k * SPAN / 8 + APART / 2]);
  add(merge(hangX.flatMap(x => {
    const s = (x - cx) / r2, c = Math.sqrt(1 - s * s), z0 = cz + r2 * c, hole = z0 - 31.6 / c - 22, d = V(c, 0, -s).multiplyScalar(12.5), o = V(x, 0, z0);
    return [rod(o.clone().sub(d), o.clone().add(d), 33.2, 14), box(24, 4, 36, x, 6.5, hole + 4), box(18, 10, 24, x, 0, z0 + 31.8 / c + 8),
      rod(V(x, 0, hole + 6), V(x, 0, WIRE - 4), 2.5, 6), rod(V(x, 0, WIRE - 4), V(x - 13, 0, WIRE - 4), 2.5, 6), rod(V(x - 13, 0, WIRE - 4), V(x - 13, 0, WIRE + 20), 2.5, 6), rod(V(x, 0, hole + 6), V(x, 13, hole + 6), 2.5, 6), rod(V(x, 13, hole + 6), V(x, 13, hole - 18), 2.5, 6)];
  }).flatMap(pair)), M.dark, under);
  const rowsAt = Array.from({ length: ROWS }, (_, i) => [rowX(i), 0, 0]);
  add(merge([-1, 1].map(s => rod(V(s * APART / 2, 0, WIRE), V(s * APART / 2, LEN, WIRE), 1.5, 5))), M.wire, rowsAt);
  const ends = rowsAt.flatMap(p => [new Matrix4().makeTranslation(...p), new Matrix4().makeRotationZ(Math.PI).setPosition(p[0], LEN, 0)]);
  add(merge([rod(V(0, 0, 0), V(0, 0, WIRE - 25), 30, 14), box(APART + 60, 50, 50, 0, 0, WIRE), rod(V(0, -58, WIRE - 32), V(0, 28 - WIRE, 62), 6, 6), rod(V(0, 1034 - WIRE, 1060), V(0, 1274 - WIRE, 1300), 15, 8), box(8, 32, 40, 0, -40, WIRE - 12)]), M.steel, ends);
  add(box(500, 500, 60, 0, 28 - WIRE, 30), M.concrete, ends);

  /* ---------- gutters on the ground, bags, drain ---------- */
  const T = [[93.46, 75.2], [93.46, 79.4], [85.4, 79.4], [84.5, 61.4], [82.6, 61.4], [81.7, 43.4], [79.7, 43.4], [78.6, 24.4], [67.8, 24.4], [66.1, 11.1], [64.3, 11.1], [62.8, 1.1], [53.4, 1.1], [44.7, 24.4], [32.9, 24.4], [24.3, 1.1], [15.7, 1.1], [6.9, 24.4]];
  add(alongY(outline(T.concat(T.slice().reverse().map(([x, z]) => [-x, z])), 2.2), LEN - 525 - FRONT, FRONT), M.pvc, rowsAt);
  /* the vegetable coco bag: white film, printed logo, four square openings on top, one for each plant */
  const BAG = 990, HOLES = STEMS.filter(t => t[2] > 4).map(t => t[0][1]), LOW_Z = 25.6;
  const half = [[0, 0], [30, 0], [58, 1], [70, 6], [74, 16], [76, 45], [76.5, 80], [75.5, 118], [73, 137], [66, 146], [54, 149.5], [28, 150.5]];
  const skin = new CatmullRomCurve3(half.concat([[0, 151]], half.slice(1).reverse().map(([x, z]) => [-x, z])).map(([x, z]) => V(x, 0, z + LOW_Z)), true, 'centripetal');
  const ROUND = skin.getLength(), along = (() => {  /* distance round the bag, from the bottom seam, to a height on the right side */
    const p = skin.getSpacedPoints(400); return z => { for (let i = 40; i < 200; i++) if (p[i].z >= z) return i / 400; return .5; };
  })();
  const bagGeo = (round, ys) => {
    const ring = skin.getSpacedPoints(round), P = [], U = [], I = [], w = round + 1;
    ys.forEach(([y, k], j) => ring.forEach((p, i) => { P.push(p.x * (.4 + k * .6), y, LOW_Z + (p.z - LOW_Z) * k); U.push(y / BAG, i / round); if (j && i) { const a = j * w + i; I.push(a, a - w - 1, a - 1, a, a - w, a - w - 1); } }));
    [[0, 0, -9], [(ys.length - 1) * w, 1, 9]].forEach(([from, end, out]) => {  /* folded end */
      const c = P.length / 3; P.push(0, end * BAG + out, 90); U.push(.5, .01);
      for (let i = 0; i <= round; i++) { P.push(P[(from + i) * 3], P[(from + i) * 3 + 1], P[(from + i) * 3 + 2]); U.push(.5, .01); if (i) I.push(...(end ? [c, c + i + 1, c + i] : [c, c + i, c + i + 1])); }
    });
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('uv', new BufferAttribute(new Float32Array(U), 2)); g.setIndex(I); g.computeVertexNormals(); return g;
  };
  const print = document.createElement('canvas'); print.width = touch ? 1536 : 2560; print.height = Math.round(print.width * ROUND / BAG);
  const film = new CanvasTexture(print); film.colorSpace = SRGBColorSpace; film.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
  const paintBag = logo => {
    const c = print.getContext('2d'), k = print.width / BAG, H = print.height, at = v => H * (1 - v); let seed = 11; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
    c.fillStyle = '#d5dadc'; c.fillRect(0, 0, print.width, H);
    for (let i = 0; i < 190; i++) {  /* soft creases, denser towards the folded ends */
      const e = rnd() ** 2.2 * .5, x = (rnd() < .5 ? e : 1 - e) * print.width, y = rnd() * H, l = (14 + rnd() * 60) * k, a = (rnd() - .5) * 1.6;
      c.strokeStyle = rnd() < .5 ? 'rgba(110,120,128,.14)' : 'rgba(255,255,255,.4)'; c.lineWidth = (.8 + rnd() * 2.8) * k; c.lineCap = 'round';
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + Math.cos(a) * l * .5, y + Math.sin(a) * l * .5 + (rnd() - .5) * 8 * k, x + Math.cos(a) * l, y + Math.sin(a) * l); c.stroke();
    }
    HOLES.forEach(y => {
      const X = y * k, Y = at(.5), w = 47 * k, h = 52 * k, sq = m => { c.beginPath(); c.moveTo(X - w - m, Y - h - m * .7); c.lineTo(X + w + m * .8, Y - h - m); c.lineTo(X + w + m, Y + h + m * .8); c.lineTo(X - w - m * .8, Y + h + m); c.closePath(); };
      c.fillStyle = 'rgba(90,98,104,.35)'; sq(4 * k); c.fill(); c.fillStyle = '#f4f5f5'; sq(2.2 * k); c.fill();  /* cut edge of the film */
      c.save(); sq(0); c.clip(); c.fillStyle = '#4a2c1a'; c.fillRect(X - w * 1.2, Y - h * 1.2, w * 2.4, h * 2.4);
      for (let i = 0; i < 1500; i++) {  /* coco fibre */
        const x = X + (rnd() * 2 - 1) * w, z = Y + (rnd() * 2 - 1) * h, t = rnd() * 7, l = (2 + rnd() * 8) * k; c.strokeStyle = ['#6d4326', '#83542f', '#9c6a3e', '#38200f', '#5a361e'][rnd() * 5 | 0]; c.lineWidth = (.4 + rnd() * 1.1) * k;
        c.beginPath(); c.moveTo(x, z); c.lineTo(x + Math.cos(t) * l, z + Math.sin(t) * l); c.stroke();
      }
      c.strokeStyle = 'rgba(20,10,4,.3)'; [14, 8, 4].forEach(q => { c.lineWidth = q * k; sq(0); c.stroke(); }); c.restore();
    });
    if (logo) [1, -1].forEach(side => {  /* upright from each side, above the gutter's rim */
      const w = 132 * k, h = w * logo.height / logo.width, v = along(LOW_Z + 101);
      for (let i = 0; i < 5; i++) { c.save(); c.translate((99 + i * 198) * k, at(side > 0 ? v : 1 - v)); if (side < 0) c.rotate(Math.PI); c.drawImage(logo, -w / 2, -h / 2, w, h); c.restore(); }
    });
    film.needsUpdate = true;
  };
  paintBag();
  if (host.dataset.logo) { const i = new Image(); i.onload = () => { paintBag(i); draw(); }; i.src = host.dataset.logo; }
  M.bag = new MeshStandardMaterial({ map: film, roughness: .48, metalness: 0 });
  const bagAt = (a, b) => { const r = []; for (let i = 0; i < ROWS; i++) for (let j = a; j < b; j++) r.push([rowX(i), FRONT + 105 + j * 1000, 0]); return r; };
  add(bagGeo(48, [[0, .84], [8, .93], [22, .98], [50, 1], [BAG / 2, 1], [BAG - 50, 1], [BAG - 22, .98], [BAG - 8, .93], [BAG, .84]]), M.bag, bagAt(0, 11));
  add(bagGeo(20, [[0, .88], [24, 1], [BAG - 24, 1], [BAG, .88]]), M.bag, bagAt(11, BAGS));
  add(box(2 * SPAN - 520, 150, 4, 0, LEN - 535, 3), M.dark);

  /* ---------- plants ---------- */
  const BLADE = [[4, 0], [8, 40], [62, 70], [30, 110], [80, 150], [34, 185], [64, 225], [20, 250], [0, 320], [-20, 250], [-64, 225], [-34, 185], [-80, 150], [-30, 110], [-62, 70], [-8, 40], [-4, 0]];
  const LOW = [[6, 0], [72, 140], [0, 320], [-72, 140], [-6, 0]];
  const paint = (g, c) => { const n = g.attributes.position.count, a = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.toArray(a, i * 3); g.setAttribute('color', new BufferAttribute(a, 3)); return g; };
  const greens = (blade, full) => {
    const flat = plain(new ShapeGeometry(new Shape(blade.map(p => new Vector2(...p))))), c = new Color(), rnd = i => { const s = Math.sin(i * 127.1) * 43758.5; return s - Math.floor(s); };
    return mergeGeometries([...LEAVES.map((f, i) => {
      const z = V(f[3], f[4], f[5]), x = V(f[6], f[7], f[8]), y = z.clone().cross(x);
      return paint(flat.clone().scale(1, f[9] / 320, 1).applyMatrix4(new Matrix4().makeBasis(x, y, z).setPosition(f[0], f[1], f[2])), c.setHSL(.29 + rnd(i) * .035, .5, .17 + rnd(i + 99) * .08));
    }), ...STEMS.filter(t => full || t[2] > 4).map(t => paint(plain(rod(V(...t[0]), V(...t[1]), t[2], full ? 6 : 3)), c.setHSL(.27, .38, .3)))]);
  };
  const FP = [[0, -29.7], [20.5, -25.7], [33, -4], [27.1, 19.1], [9.9, 28.4], [0, 26.4]];
  const fruits = full => mergeGeometries(FRUIT.map(p => plain((full ? new LatheGeometry(FP.map(q => new Vector2(...q)), 10).rotateX(Math.PI / 2) : new OctahedronGeometry(33, 0)).scale(p[3] / 33, p[3] / 33, p[3] / 33).translate(p[0], p[1], p[2]))));
  const crop = new Group(), NEAR = 11; world.add(crop);
  add(greens(BLADE, true), M.leaf, bagAt(0, NEAR), crop).receiveShadow = false; add(greens(LOW, false), M.leaf, bagAt(NEAR, BAGS), crop).receiveShadow = false;
  add(fruits(true), M.fruit, bagAt(0, NEAR), crop, false); add(fruits(false), M.fruit, bagAt(NEAR, BAGS), crop, false);
  add(merge(STRINGS.map(t => rod(V(...t[0]), V(...t[1]), t[2], 4))), M.string, bagAt(0, BAGS), crop, false);

  /* ---------- ground and light ---------- */
  add(new PlaneGeometry(2 * SPAN + 900, LEN + 7600).translate(0, LEN / 2, 0), M.ground, null, world, false);
  const floorMat = mat('#000', 1, 0), floor = new Mesh(new PlaneGeometry(400, 400), floorMat); floor.rotation.x = -Math.PI / 2; floor.position.y = -.02; floor.receiveShadow = true; scene.add(floor);
  const sky = new HemisphereLight('#ffffff', '#cfc8b8', 1.7), sun = new DirectionalLight('#fff3e2', 2.6); scene.add(sky, sun, sun.target);
  sun.position.set(11, 27, -6); sun.target.position.set(0, 0, -20); sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -27, right: 27, top: 18, bottom: -18, near: 1, far: 64 }); sun.shadow.mapSize.set(touch ? 2048 : 4096, touch ? 2048 : 4096);
  sun.shadow.normalBias = .02; sun.shadow.bias = -.0004; sun.shadow.intensity = .75; renderer.shadowMap.needsUpdate = true;
  const theme = () => {
    const day = document.documentElement.dataset.theme === 'light', bg = new Color(day ? '#dfe2dd' : '#1b1f1d');
    renderer.toneMapping = ACESFilmicToneMapping; scene.background = bg; scene.fog.color.copy(bg); floorMat.color.set(day ? '#c3c6bd' : '#1d211e');
    sky.intensity = day ? 2.2 : 1.5; sun.intensity = day ? 3 : 2.5; draw();
  };

  /* ---------- views ---------- */
  const at = (x, y, z) => V(x / 1000, z / 1000, -y / 1000);
  const VIEWS = {
    all: { p: at(15000, -15000, 9200), t: at(300, 11000, 300), fit: 27 },
    rows: { p: at(1875, 1300, 1750), t: at(1875, 7500, 1620), fit: 0 },
    hang: { p: at(1650, 8420, 2700), t: at(2700, 9950, 3230), fit: 1.5 },
    gutter: { p: at(1640, 1830, 700), t: at(930, 2860, 175), fit: 1 }
  };
  const controls = new OrbitControls(camera, canvas);
  controls.enableDamping = !still.matches; controls.dampingFactor = .09; controls.maxPolarAngle = Math.PI * .52; controls.minDistance = .35; controls.maxDistance = 60; controls.enableZoom = false; controls.zoomSpeed = .8;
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
  pb.addEventListener('click', () => { const on = crop.visible = !crop.visible; pb.setAttribute('aria-pressed', on); renderer.shadowMap.needsUpdate = true; draw(); });
  const zoom = f => { const d = camera.position.clone().sub(controls.target); fly = null; moved = true; d.setLength(Math.min(60, Math.max(.35, d.length() * f))); camera.position.copy(controls.target).add(d); draw(); };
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
  theme(); go('all', true); host.classList.add('ready');
  const nav = document.querySelector('header nav'), here = nav && nav.querySelector('[aria-current]');
  if (here && nav.scrollWidth > nav.clientWidth) here.scrollIntoView({ inline: 'center', block: 'nearest' });
  host.simInfo = () => renderer.info.render;
}
