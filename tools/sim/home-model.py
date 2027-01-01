"""Fits assets/system.glb (home page) to the two-channel gutter. Run once on the three-channel model, from tools/sim:
   python3 home-model.py <old.glb> ../../assets/system.glb
Replaces the gutter, narrows the clamps, and tucks the bag in below the rim so it sits between the new walls."""
import json, struct, subprocess, sys
import numpy as np
src, out = sys.argv[1:]
d = open(src, 'rb').read(); n = struct.unpack('<I', d[12:16])[0]; j = json.loads(d[20:20 + n]); b = bytearray(d[28 + n:])
CT = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32}
def view(i):
    a = j['accessors'][i]; v = j['bufferViews'][a['bufferView']]; t = np.dtype(CT[a['componentType']]); k = {'SCALAR': 1, 'VEC3': 3, 'VEC4': 4}[a['type']]
    return np.ndarray((a['count'], k), t, b, v['byteOffset'], (v.get('byteStride', t.itemsize * k), t.itemsize))
node = lambda name: next(x for x in j['nodes'] if x.get('name') == name)
prim = lambda name: j['meshes'][node(name)['mesh']]['primitives'][0]
def bounds(i, q): j['accessors'][i].update(min=[float(v) for v in q.min(0)], max=[float(v) for v in q.max(0)])
def edit(name, f):
    o = node(name); i = prim(name)['attributes']['POSITION']; q = view(i); s, t = o['scale'][0], np.array(o['translation'])
    q[:] = np.round((f(q / 32767 * s + t) - t) / s * 32767); bounds(i, q)
def strap(p):
    z = np.abs(p[:, 2]); m = z > .03
    p[m, 2] = np.sign(p[m, 2]) * np.interp(z[m], [.0442, .047, .0828, .0856], [.0355, .0383, .07446, .07726])
    p[m, 1] = np.interp(p[m, 1], [-.0934, -.0906, -.0594, -.0566, .0524, .0536], [-.0878, -.085, -.0572, -.0544, .0524, .0536]); return p
def bag(p):
    wall = np.interp(p[:, 1], [-.05, -.045, -.03, -.02, 0, .03, .045], [.047, .0495, .0525, .0542, .0578, .0605, .0642])
    was = np.interp(p[:, 1], [-.05, -.04, -.03, -.02, -.01, 0, .01, .045], [.0543, .0556, .061, .061, .0627, .0642, .0642, .0642])
    p[:, 2] *= np.minimum(1, wall / was); return p
edit('gutter_steel', strap); edit('bag_film', bag); edit('bag_coco', bag)
g = json.loads(subprocess.run(['node', 'home-gutter.mjs'], capture_output=True, text=True, check=True).stdout)
P = np.array(g['P']).reshape(-1, 3); N = np.array(g['N']).reshape(-1, 3); m = prim('gutter_pvc'); o = node('gutter_pvc')
t = (P.min(0) + P.max(0)) / 2; s = float(np.abs(P - t).max()); o['translation'], o['scale'] = t.tolist(), [s] * 3
c = len(P); col = bytes(view(m['attributes']['COLOR_0'])[0]) * c
q = np.zeros((c, 4), np.int16); q[:, :3] = np.round((P - t) / s * 32767); nn = np.zeros((c, 4), np.int8); nn[:, :3] = np.round(N * 127)
def put(i, data, **k):
    while len(b) % 4: b.append(0)
    a = j['accessors'][i]; j['bufferViews'][a['bufferView']].update(byteOffset=len(b), byteLength=len(data)); a['count'] = k.pop('count'); a.update(k); b.extend(data)
A = m['attributes']; put(A['POSITION'], q.tobytes(), count=c); bounds(A['POSITION'], q[:, :3]); put(A['NORMAL'], nn.tobytes(), count=c); put(A['COLOR_0'], col, count=c)
put(m['indices'], np.arange(c, dtype=CT[j['accessors'][m['indices']]['componentType']]).tobytes(), count=c)
for k in ('min', 'max'): j['accessors'][m['indices']].pop(k, None)
while len(b) % 4: b.append(0)
j['buffers'][0]['byteLength'] = len(b); js = json.dumps(j, separators=(',', ':')).encode(); js += b' ' * (-len(js) % 4)
open(out, 'wb').write(struct.pack('<4sII', b'glTF', 2, 28 + len(js) + len(b)) + struct.pack('<I4s', len(js), b'JSON') + js + struct.pack('<I4s', len(b), b'BIN\0') + b)
print('gutter vertices', c, 'bytes', len(b))
