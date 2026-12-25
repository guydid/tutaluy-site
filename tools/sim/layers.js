/* home page: the five layers of the growing system in 3D. The model comes from the 3D Builds design
   "מערכת גידול תות בחמש שכבות" (assets/system.glb: metres, y up, front +z, one node per layer).
   Scrolling lifts the layers apart, a sideways drag turns the model, a tap on a layer opens its page.
   Build: npm run build:layers -> assets/layers.js */
import { WebGLRenderer, Scene, PerspectiveCamera, Vector2, Vector3, Raycaster, HemisphereLight, DirectionalLight, Mesh, BufferGeometry,
  Float32BufferAttribute, MeshStandardMaterial, TextureLoader, SRGBColorSpace, PCFSoftShadowMap, NeutralToneMapping, PMREMGenerator } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const stage = document.getElementById('stage');
if (stage) start();

function start() {
  const still = matchMedia('(prefers-reduced-motion: reduce)');
  let renderer;
  try { renderer = new WebGLRenderer({ antialias: true, alpha: true }); } catch (e) { return; }  /* the image layers stay */
  const canvas = renderer.domElement, section = stage.closest('.anatomy'), lines = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  canvas.setAttribute('role', 'img'); canvas.setAttribute('aria-label', stage.dataset.label); canvas.tabIndex = 0;
  lines.setAttribute('aria-hidden', 'true'); lines.innerHTML = '<path/>';
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 2));
  renderer.toneMapping = NeutralToneMapping; renderer.toneMappingExposure = 1;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = PCFSoftShadowMap; renderer.shadowMap.autoUpdate = false;

  const scene = new Scene(), cam = new PerspectiveCamera(24, 1, .1, 20);
  /* soft room light for the plastics and steel, plus one sun for the shadows */
  const pm = new PMREMGenerator(renderer); scene.environment = pm.fromScene(new RoomEnvironment(), .04).texture; scene.environmentIntensity = .5; pm.dispose();
  scene.add(new HemisphereLight('#ffffff', '#6f6a62', .15));
  const sun = new DirectionalLight('#fffaf2', 1.75); sun.position.set(-1.6, 3.4, 2.6); sun.target.position.set(0, .55, 0); sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -1.1, right: 1.1, top: 1.2, bottom: -1.2, near: .5, far: 7 });
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0004; sun.shadow.normalBias = .002; sun.shadow.radius = 4;
  scene.add(sun, sun.target);
  const rim = new DirectionalLight('#dfeaff', .5); rim.position.set(1.6, 1.2, -2); scene.add(rim);

  /* layer: how high it rises (m), and the point its label's line runs to */
  const LAYERS = {
    gutter: { up: 0, at: [-.5, -.005, .082] }, bag: { up: .3, at: [-.46, 0, .063] }, drip: { up: .53, at: [-.535, .071, 0] },
    plants: { up: .74, at: [-.48, .15, -.04] }, fruit: { up: 1.28, at: [-.41, -.01, .11] }
  };
  const names = Object.keys(LAYERS), smooth = x => x * x * (3 - 2 * x), clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  names.forEach(n => { LAYERS[n].link = stage.querySelector('[data-layer=' + n + ']'); LAYERS[n].lift = 0; });

  const V = new Vector3();
  let W = 1, H = 1, p = 0, held = false, ty = 0, focus = null, queued = 0, shown = -1;
  function draw() {
    const e = smooth(p);
    names.forEach((n, i) => {                                   /* the top layer leaves first */
      const q = smooth(clamp(p * 1.5 - (names.length - 1 - i) * .125, 0, 1)), l = LAYERS[n];
      l.node.position.set(0, l.up * q, 0); l.q = q;
    });
    if (shown !== p) { shown = p; renderer.shadowMap.needsUpdate = true; }
    const yaw = -.56 + .1 * e + ty, pitch = .3 + .12 * e, t = Math.tan(cam.fov * Math.PI / 360);
    const w = 1.12 + .3 * e, h = .7 + 1.18 * e, cy = .06 + .64 * e, d = Math.max(h / 2 / t, w / 2 / t / cam.aspect) + .2;
    cam.setViewOffset(W, H, -W * .11 * e, 0, W, H);
    cam.position.set(d * Math.sin(yaw) * Math.cos(pitch), cy + d * Math.sin(pitch), d * Math.cos(yaw) * Math.cos(pitch));
    cam.lookAt(0, cy, 0); cam.updateMatrixWorld();
    renderer.render(scene, cam);

    const open = clamp((p - .78) / .16, 0, 1); let path = '';
    names.forEach(n => {
      const l = LAYERS[n], el = l.link;
      V.fromArray(l.at); V.y += l.node.position.y; V.project(cam);
      const x = (V.x + 1) / 2 * W, y = (1 - V.y) / 2 * H, r = el.offsetLeft + el.offsetWidth;
      el.style.transform = `translateY(${y}px) translateY(-50%)`;
      el.style.opacity = open; el.style.pointerEvents = open > .5 ? 'auto' : 'none';
      if (x - r > 8) path += `M${r + 3} ${y}H${x - 3}`;
    });
    lines.firstChild.setAttribute('d', path); lines.style.opacity = open * .55 * clamp(1.6 - 4 * Math.abs(ty), 0, 1);  /* turned by hand, the lines would cross the model */
  }
  const ask = () => { if (!queued) queued = requestAnimationFrame(() => { queued = 0; draw(); }); };
  function scrolled() {
    if (held) return;
    const r = section.getBoundingClientRect(), run = r.height - innerHeight;
    const n = still.matches || run < 40 ? 1 : clamp((-r.top / run - .04) / .62, 0, 1);
    if (n !== p) { p = n; ask(); }
  }
  function mark(n) {
    if (n === focus) return; focus = n;
    names.forEach(k => {
      LAYERS[k].link.classList.toggle('hot', k === n);
      LAYERS[k].mats.forEach(m => m.emissiveIntensity = k === n ? .13 : 0);
    });
    ask();
  }
  function size() {
    W = stage.clientWidth; H = stage.clientHeight; if (!W || !H) return;
    renderer.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix(); draw();
  }

  /* the logo is laid on the bag's front face, between the planting holes, so it follows the film */
  function logos(bag, tex) {
    const film = []; bag.traverse(o => { if (o.isMesh && /film/.test(o.name)) film.push(o); });
    const ray = new Raycaster(), dir = new Vector3(0, .1, .995), up = new Vector3(0, .995, -.1), nx = 14, ny = 8, w = .128, h = w * 307 / 720;
    const mat = new MeshStandardMaterial({ map: tex, transparent: true, roughness: .7, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
    [-.3, -.15, 0, .15, .3].forEach(cx => {
      const P = [], U = [], I = []; let miss = false;
      for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) {
        const o = new Vector3(cx + (i / nx - .5) * w, .013, .063).addScaledVector(up, (j / ny - .5) * h).addScaledVector(dir, .2);
        ray.set(o, dir.clone().negate()); const hit = ray.intersectObjects(film, false)[0];
        if (!hit) { miss = true; P.push(0, 0, 0); } else { const q = hit.point.addScaledVector(dir, .0008); P.push(q.x, q.y, q.z); }
        U.push(i / nx, j / ny);
      }
      if (miss) return;
      for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; I.push(a, a + 1, b, a + 1, b + 1, b); }
      const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(P, 3)); g.setAttribute('uv', new Float32BufferAttribute(U, 2));
      g.setIndex(I); g.computeVertexNormals(); const m = new Mesh(g, mat); m.receiveShadow = true; bag.add(m);
    });
  }

  const wait = (loader, url) => new Promise((ok, no) => loader.load(url, ok, undefined, no));
  Promise.all([wait(new GLTFLoader(), stage.dataset.model), wait(new TextureLoader(), stage.dataset.logo)]).then(([g, tex]) => {
    tex.colorSpace = SRGBColorSpace; tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy());
    scene.add(g.scene); g.scene.updateMatrixWorld(true);
    names.forEach(n => {
      const l = LAYERS[n], set = new Set(); l.node = g.scene.getObjectByName(n);
      l.node.traverse(o => {
        if (!o.isMesh) return;
        o.castShadow = !/seed|heart/.test(o.name); o.receiveShadow = true; o.userData.layer = n;
        o.material = o.material.clone(); o.material.emissive.set('#ffffff'); o.material.emissiveIntensity = 0;
        if (n === 'gutter' || /film/.test(o.name)) o.material.color.multiplyScalar(.86);   /* white plastic, kept below clipping so its folds read */
        set.add(o.material);
      });
      l.mats = set;
    });
    logos(LAYERS.bag.node, tex);
    stage.prepend(canvas); stage.append(lines); stage.classList.remove('x', 'scrub'); stage.classList.add('gl');
    scrolled(); size();
    new ResizeObserver(size).observe(stage);
    addEventListener('scroll', scrolled, { passive: true }); addEventListener('resize', scrolled);

    const ray = new Raycaster(), M = new Vector2();
    const pick = e => {
      const r = canvas.getBoundingClientRect(); M.set((e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2);
      ray.setFromCamera(M, cam); const hit = ray.intersectObject(g.scene, true).find(h => h.object.userData.layer); return hit ? hit.object.userData.layer : null;
    };
    let sx = null, x0 = 0, moved = false;
    canvas.addEventListener('pointerdown', e => { if (e.button) return; sx = x0 = e.clientX; moved = false; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', e => {
      if (sx === null) { if (e.pointerType === 'mouse' && p > .7) { const n = pick(e); mark(n); canvas.style.cursor = n ? 'pointer' : 'grab'; } return; }
      if (Math.abs(e.clientX - x0) > 6) moved = true;
      if (moved) { ty = clamp(ty - (e.clientX - sx) * .006, -1, 1.5); ask(); } sx = e.clientX;
    });
    canvas.addEventListener('pointerup', e => { if (sx === null) return; sx = null; if (!moved && p > .7) { const n = pick(e); if (n) LAYERS[n].link.click(); } });
    canvas.addEventListener('pointercancel', () => { sx = null; });
    canvas.addEventListener('pointerleave', () => mark(null));
    canvas.addEventListener('keydown', e => { const k = { ArrowLeft: .12, ArrowRight: -.12 }[e.key]; if (!k) return; e.preventDefault(); ty = clamp(ty + k, -1, 1.5); ask(); });
    names.forEach(n => {
      const a = LAYERS[n].link;
      a.addEventListener('pointerenter', () => mark(n)); a.addEventListener('pointerleave', () => mark(null));
      a.addEventListener('focus', () => { if (a.matches(':focus-visible')) { held = true; p = 1; mark(n); ask(); } });
      a.addEventListener('blur', () => { held = false; mark(null); scrolled(); });
    });
  }).catch(() => {});
}
