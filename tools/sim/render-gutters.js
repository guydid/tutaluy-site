/* Still renders of the growing gutters for gutters.html, in mm. STRAW is the two-channel profile drawing Guy supplied
   (147.71 x 85, wall 2.5), traced along its top face; VEG is the centre line used in sim-veg.js.
   Build and shoot: python3 render-gutters.py -> assets/img/r-*.webp */
import { WebGLRenderer, LineSegments, EdgesGeometry, LineBasicMaterial, Scene, PerspectiveCamera, Group, Mesh, Vector2, Vector3, Box3, Shape, ExtrudeGeometry, MeshStandardMaterial,
  HemisphereLight, DirectionalLight, DoubleSide, PCFSoftShadowMap, ACESFilmicToneMapping } from 'three';
const mirrorPts = T => T.concat(T.slice().reverse().map(([x, z]) => [-x, z]));
const STRAW = mirrorPts([[73.86, -8], [73.86, 0], [58.86, 0], [52.5, -45.32], [42.1, -47.7], [42.1, -49.8], [32.27, -52], [27.04, -82.5], [9.58, -82.5], [4.35, -52]]);
const VEG = mirrorPts([[93.46, 75.2], [93.46, 79.4], [85.4, 79.4], [84.5, 61.4], [82.6, 61.4], [81.7, 43.4], [79.7, 43.4], [78.6, 24.4], [67.8, 24.4], [66.1, 11.1], [64.3, 11.1], [62.8, 1.1], [53.4, 1.1], [44.7, 24.4], [32.9, 24.4], [24.3, 1.1], [15.7, 1.1], [6.9, 24.4]]);
/* wall of thickness t: centred on the line, or all of it below/outside the line when it traces the top face */
const outline = (pts, t, face) => {
  const L = [], R = [];
  pts.forEach((p, i) => {
    const a = pts[i - 1] || p, b = pts[i + 1] || p, u = new Vector2(p[0] - a[0], p[1] - a[1]), v = new Vector2(b[0] - p[0], b[1] - p[1]);
    if (!u.length()) u.copy(v); if (!v.length()) v.copy(u); u.normalize(); v.normalize();
    const n = new Vector2(-u.y - v.y, u.x + v.x).normalize(), k = t / 2 / Math.max(.4, n.x * -u.y + n.y * u.x);
    const l = face ? 2 * k : k, r = face ? 0 : k;
    L.push(new Vector2(p[0] + n.x * l, p[1] + n.y * l)); R.unshift(new Vector2(p[0] - n.x * r, p[1] - n.y * r));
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
  const pvc = new MeshStandardMaterial({ color: '#f4f4ef', roughness: .5, side: DoubleSide, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1 });
  const ink = new LineBasicMaterial({ color: '#4a524e' });
  const put = (geo, m) => { const o = new Mesh(geo, m); o.castShadow = o.receiveShadow = true; g.add(o); g.add(new LineSegments(new EdgesGeometry(geo, 18), ink)); };
    const S = { straw: { p: STRAW, t: 2.5, face: true, len: 420, cam: [170, 235, 560] }, veg: { p: VEG, t: 2.2, len: 420, cam: [-185, 285, 560] } }[name];
  put(new ExtrudeGeometry(outline(S.p, S.t, S.face), { depth: S.len, bevelEnabled: false }).translate(0, 0, -S.len / 2), pvc);
  const box = new Box3().setFromObject(g), c = box.getCenter(new Vector3()), size = box.getSize(new Vector3()).length();
  const cam = new PerspectiveCamera(30, W / H, 10, 9000), d = new Vector3(...S.cam).normalize();
  scene.add(new HemisphereLight('#ffffff', '#c6c0b5', 1.6));
  const sun = new DirectionalLight('#fff3e2', 2.5); sun.position.copy(c).add(new Vector3(name === 'veg' ? 500 : -500, 900, 500)); sun.target.position.copy(c);
  Object.assign(sun.shadow.camera, { left: -800, right: 800, top: 800, bottom: -800, near: 10, far: 3000 }); sun.shadow.mapSize.set(4096, 4096); sun.shadow.bias = -.0006; sun.shadow.normalBias = 1.2; sun.shadow.radius = 3; scene.add(sun, sun.target);
  const fill = new DirectionalLight('#eef3ff', .45); fill.position.copy(c).add(new Vector3(name === 'veg' ? -700 : 700, 250, 700)); fill.target.position.copy(c); scene.add(fill, fill.target);
  cam.position.copy(c).addScaledVector(d, size * 2.1); cam.lookAt(c); renderer.render(scene, cam);
};
