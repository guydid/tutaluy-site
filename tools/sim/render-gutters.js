/* Still renders of the growing gutters for gutters.html, from the same profiles and clamp as sim.js / sim-veg.js (CAD, mm).
   Build and shoot: python3 render-gutters.py -> assets/img/r-*.webp */
import { WebGLRenderer, LineSegments, EdgesGeometry, LineBasicMaterial, Scene, PerspectiveCamera, Group, Mesh, Vector2, Vector3, Box3, Shape, ExtrudeGeometry, CylinderGeometry, MeshStandardMaterial,
  HemisphereLight, DirectionalLight, DoubleSide, PCFSoftShadowMap, ACESFilmicToneMapping } from 'three';
const mirrorPts = T => T.concat(T.slice().reverse().map(([x, z]) => [-x, z]));
const STRAW = mirrorPts([[81.07, -9.8], [81.07, -1.1], [66.67, -1.1], [63.9, -25.3], [59.4, -25.3], [56.1, -50.2], [46.3, -52.8], [44.9, -54.6], [42.2, -55.5], [37.9, -89.19], [24.3, -89.19], [19.8, -52.23], [10.9, -52.23], [6.3, -89.19]]);
const VEG = mirrorPts([[93.46, 75.2], [93.46, 79.4], [85.4, 79.4], [84.5, 61.4], [82.6, 61.4], [81.7, 43.4], [79.7, 43.4], [78.6, 24.4], [67.8, 24.4], [66.1, 11.1], [64.3, 11.1], [62.8, 1.1], [53.4, 1.1], [44.7, 24.4], [32.9, 24.4], [24.3, 1.1], [15.7, 1.1], [6.9, 24.4]]);
const HOLE = 137.5, w = 84.17, CLAMP = mirrorPts([[4.65, HOLE], [4.65, 125], [w, 53], [w, -58], [45.6, -58], [45.6, -92]]);
const outline = (pts, t) => {
  const L = [], R = [];
  pts.forEach((p, i) => {
    const a = pts[i - 1] || p, b = pts[i + 1] || p, u = new Vector2(p[0] - a[0], p[1] - a[1]), v = new Vector2(b[0] - p[0], b[1] - p[1]);
    if (!u.length()) u.copy(v); if (!v.length()) v.copy(u); u.normalize(); v.normalize();
    const n = new Vector2(-u.y - v.y, u.x + v.x).normalize(), k = t / 2 / Math.max(.4, n.x * -u.y + n.y * u.x);
    L.push(new Vector2(p[0] + n.x * k, p[1] + n.y * k)); R.unshift(new Vector2(p[0] - n.x * k, p[1] - n.y * k));
  });
  return new Shape(L.concat(R));
};
/* here x is across, y up, z towards the viewer */
window.shoot = (name, W, H) => {
  const renderer = new WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
  renderer.setSize(W, H); renderer.toneMapping = ACESFilmicToneMapping; renderer.toneMappingExposure = 1.06;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFSoftShadowMap;
  document.body.replaceChildren(renderer.domElement);
  const scene = new Scene(), g = new Group(); scene.add(g);
  const pvc = new MeshStandardMaterial({ color: '#f4f4ef', roughness: .5, side: DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 }), steel = new MeshStandardMaterial({ color: '#7f8a8c', roughness: .42, metalness: .05 }), bolt = new MeshStandardMaterial({ color: '#e3e7e9', roughness: .3, metalness: .2 });
  const ink = new LineBasicMaterial({ color: '#4a524e' });
  const put = (geo, m) => { const o = new Mesh(geo, m); o.castShadow = o.receiveShadow = true; g.add(o); if (m !== bolt) g.add(new LineSegments(new EdgesGeometry(geo, 18), ink)); };
  const ex = (pts, t, len, z) => new ExtrudeGeometry(outline(pts, t), { depth: len, bevelEnabled: false }).translate(0, 0, z);
  const S = { straw: { p: STRAW, len: 420, cam: [170, 235, 560] }, veg: { p: VEG, len: 420, cam: [-185, 285, 560] }, hang: { p: STRAW, len: 1300, cam: [1250, 560, 900] } }[name];
  put(ex(S.p, 2.2, S.len, -S.len / 2), pvc);
  if (name === 'hang') [-450, 450].forEach(z => {
    put(ex(CLAMP, 2.8, 25, z - 12.5), steel);
    [1, -1].forEach(s => put(new CylinderGeometry(12.5, 12.5, 2.8, 24).rotateZ(Math.PI / 2).translate(s * 4.65, HOLE, z), steel));
    put(new CylinderGeometry(4, 4, 24, 16).rotateZ(Math.PI / 2).translate(0, HOLE, z), bolt);
  });
  const box = new Box3().setFromObject(g), c = box.getCenter(new Vector3()), size = box.getSize(new Vector3()).length();
  const cam = new PerspectiveCamera(name === 'hang' ? 20 : 30, W / H, 10, 9000), d = new Vector3(...S.cam).normalize();
  scene.add(new HemisphereLight('#ffffff', '#c6c0b5', 1.6));
  const sun = new DirectionalLight('#fff3e2', 2.5); sun.position.copy(c).add(new Vector3(name === 'veg' ? 500 : -500, 900, 500)); sun.target.position.copy(c);
  Object.assign(sun.shadow.camera, { left: -800, right: 800, top: 800, bottom: -800, near: 10, far: 3000 }); sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -.0006; sun.shadow.normalBias = 1.2; sun.shadow.radius = 3; scene.add(sun, sun.target);
  const fill = new DirectionalLight('#eef3ff', .45); fill.position.copy(c).add(new Vector3(name === 'veg' ? -700 : 700, 250, 700)); fill.target.position.copy(c); scene.add(fill, fill.target);
  cam.position.copy(c).addScaledVector(d, size * (name === 'hang' ? 3 : 2.1)); cam.lookAt(c); renderer.render(scene, cam);
};
