/* Gutter with closed ends for the home page model, as JSON for home-model.py: x along, y up, z across (m) */
import { Shape, Vector2, ExtrudeGeometry } from 'three';
import { SECTION, FACE, BACK } from './strawberry-profile.js';
const n = FACE.length, ex = (pts, x0, len) => new ExtrudeGeometry(new Shape(pts.map(p => new Vector2(...p))), { depth: len, bevelEnabled: false }).rotateY(Math.PI / 2).translate(x0, 0, 0).scale(.001, .001, .001).toNonIndexed();
const end = [FACE[0], FACE[1], FACE[n - 2], FACE[n - 1], ...BACK.slice().reverse()], P = [], N = [];
[ex(SECTION, -497, 994), ex(end, -500, 3), ex(end, 497, 3)].forEach(g => { g.computeVertexNormals(); P.push(...g.attributes.position.array); N.push(...g.attributes.normal.array); });
console.log(JSON.stringify({ P, N }));
