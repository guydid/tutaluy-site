/* The strawberry gutter, two channels, from the profile drawing Guy supplied on 2027-01-01 (147.71 x 85 mm, wall 2.5).
   FACE traces the top face, right to left, rim at 0; the wall lies below it. Used by sim.js, render-gutters.js and home-gutter.mjs. */
export const WALL_T = 2.5, DEPTH = 85;
const half = [[73.86, -8], [73.86, 0], [58.86, 0], [52.5, -45.32], [42.1, -47.7], [42.1, -49.8], [32.27, -52], [27.04, -82.5], [9.58, -82.5], [4.35, -52]];
export const FACE = half.concat(half.slice().reverse().map(([x, z]) => [-x, z]));
/* the other side of the wall, mitred, point for point */
export const BACK = FACE.map((p, i) => {
  const a = FACE[i - 1] || p, b = FACE[i + 1] || p, dir = (q, r) => { const x = r[0] - q[0], y = r[1] - q[1], l = Math.hypot(x, y); return l ? [x / l, y / l] : null; };
  const u = dir(a, p) || dir(p, b), v = dir(p, b) || u; let n = [-u[1] - v[1], u[0] + v[0]]; const l = Math.hypot(...n); n = [n[0] / l, n[1] / l];
  const k = WALL_T / Math.max(.4, n[1] * u[0] - n[0] * u[1]); return [p[0] + n[0] * k, p[1] + n[1] * k];
});
export const SECTION = BACK.concat(FACE.slice().reverse());
/* clamp and hanger strap that fits it (centre line, half) */
export const STRAP = [[75.86, 53], [75.86, -55.8], [36.9, -55.8], [36.9, -86.4]];
