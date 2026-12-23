# Cornucopia horn: rebuild the game's exact horn surface, make a much finer detailed copy, and bake
# base colour / normal / roughness+AO onto the game's own (u = around, v = along) layout.
import bpy, bmesh, math, numpy as np, sys, os
OUT = '/tmp/bl/out'; os.makedirs(OUT, exist_ok=True)
RES_U, RES_V = int(sys.argv[-2]) if len(sys.argv) > 2 else 2048, int(sys.argv[-1]) if len(sys.argv) > 2 else 1024

def horn_at(t):
    s = max(0.0, t)
    x = -6.5 + math.sin(s*1.5)*10.8 + s*2; y = 1.3 + s*s*4.6 + math.sin(s*3)*.4; z = -2.5 + s*3.2 - s*s*2.6; r = .55 + s*s*3.6
    if t < 0:
        u = -t/.3; a = u*4.4
        x += -math.sin(a)*(1.5-u*.75)*1.1; y += (1-math.cos(a))*(1.0-u*.45)+.1*u; z += u*.75; r = .55*(1-u*.9)
    return np.array([x, y, z]), r

def frames(N):
    """the same parallel-transport frames the game uses"""
    pu = np.array([0., 1., 0.]); out = []
    for i in range(N+1):
        t = -.3 + 1.3*i/N; p, r = horn_at(t); q, _ = horn_at(t+.004)
        T = q-p; T /= np.linalg.norm(T); A = np.cross(T, pu); A /= np.linalg.norm(A); U = np.cross(A, T); U /= np.linalg.norm(U); pu = U
        out.append((t, p, r, A, U))
    return out

def surf(N, SG, detail):
    F = frames(N); I = len(F)
    t = np.array([f[0] for f in F])[:, None]; Pc = np.array([f[1] for f in F])[:, None, :]; r = np.array([f[2] for f in F])[:, None]
    A = np.array([f[3] for f in F])[:, None, :]; U = np.array([f[4] for f in F])[:, None, :]
    j = np.arange(SG+1)[None, :]; a = j/SG*2*np.pi; n = (t+.3)/1.3; tw = a+n*5.5
    k = 1+.045*np.abs(np.sin(tw*9))**.6-.02
    hp = np.exp(-(((t*9) % 1-.5)/.07)**2); k = k+np.where((t > .02) & (t < .97), hp*.055, 0)
    fl = np.maximum(0., (t-.9)/.1); k = k+fl*fl*.20+fl*fl*.035*np.cos(a*18)
    if detail:
        seam = np.exp(-(((tw*9/(2*np.pi)) % 1-.5)/.02)**2)*.006
        hv = ((t*9) % 1-.5)/.07; band = np.abs(np.abs(hv)-.75) < .35
        cu = (a*(np.maximum(r, .3)*8)/(2*np.pi)) % 1-.5
        riv = np.where(band & (t > .02) & (t < .97), np.maximum(0., 1-(cu*cu+((np.abs(hv)-.75)/.35)**2*.25)/.09)*.012, 0)
        D = np.zeros((I, SG+1)); rng = np.random.default_rng(7)
        for du, dv, sz, dp in rng.uniform(0, 1, (2600, 4)):
            ru, rv = .006+.008*sz, .004+.006*sz
            j0, j1 = int((du-ru)*SG), int((du+ru)*SG)+2; i0, i1 = max(0, int((dv-rv)*(I-1))), min(I, int((dv+rv)*(I-1))+2)
            jj = np.arange(max(0, j0), min(SG+1, j1)); ii = np.arange(i0, i1)
            if not len(jj) or not len(ii): continue
            q2 = ((jj[None, :]/SG-du)/ru)**2+((ii[:, None]/(I-1)-dv)/rv)**2
            D[np.ix_(ii, jj)] -= np.where(q2 < 1, (1-q2)**2, 0)*(.003+.005*dp)
        grain = np.sin(j*1.7+t*900)*np.sin(j*.9-t*610)*.0006
        k = k+(riv-seam+D+grain)/np.maximum(r, .2)
    rr = (r*k)[..., None]
    P = Pc+(A*np.cos(a)[..., None]+U*np.sin(a)[..., None])*rr
    UV = np.stack([np.broadcast_to(j/SG, k.shape), np.broadcast_to(n, k.shape)], -1)
    return P, UV

def mesh(name, P, UV):
    N, S = P.shape[0]-1, P.shape[1]-1
    me = bpy.data.meshes.new(name); verts = P.reshape(-1, 3).tolist(); faces = []
    for i in range(N):
        for j in range(S):
            a = i*(S+1)+j; faces.append((a, a+S+1, a+S+2, a+1))
    me.from_pydata(verts, [], faces); me.update()
    uvl = me.uv_layers.new(name='UV'); flat = UV.reshape(-1, 2)
    for poly in me.polygons:
        for li in poly.loop_indices: uvl.data[li].uv = flat[me.loops[li].vertex_index]
    for p in me.polygons: p.use_smooth = True
    ob = bpy.data.objects.new(name, me); bpy.context.scene.collection.objects.link(ob); return ob

bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene; sc.render.engine = 'CYCLES'; sc.cycles.device = 'CPU'; sc.cycles.samples = 16
low = mesh('low', *surf(190, 72, False))
hi = mesh('hi', *surf(760, 360, True))
# flip normals outward check: the game's faces wind a,d,a+1 -> outward; Blender from_pydata keeps our order
for ob in (low, hi):
    bpy.context.view_layer.objects.active = ob; ob.select_set(True)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.mesh.normals_make_consistent(inside=False); bpy.ops.object.mode_set(mode='OBJECT'); ob.select_set(False)

def img(name, col=True):
    im = bpy.data.images.new(name, RES_U, RES_V, alpha=False, float_buffer=not col)
    if not col: im.colorspace_settings.name = 'Non-Color'
    return im

# material on the low mesh with an image node to bake into
mat = bpy.data.materials.new('bake'); mat.use_nodes = True; low.data.materials.append(mat); hi.data.materials.append(mat)
nt = mat.node_tree; tn = nt.nodes.new('ShaderNodeTexImage')
def bake(kind, im, **kw):
    tn.image = im; nt.nodes.active = tn
    bpy.ops.object.select_all(action='DESELECT'); hi.select_set(True); low.select_set(True); bpy.context.view_layer.objects.active = low
    bpy.ops.object.bake(type=kind, use_selected_to_active=True, cage_extrusion=.25, max_ray_distance=.5, margin=8, **kw)
    return np.array(im.pixels[:], np.float32).reshape(RES_V, RES_U, 4)

nrm = bake('NORMAL', img('nrm', False), normal_space='TANGENT')
ao = bake('AO', img('ao', False))
np.save(OUT+'/horn_nrm.npy', nrm[..., :3]); np.save(OUT+'/horn_ao.npy', ao[..., 0])
print('BAKED', nrm.shape, float(ao[..., 0].mean()))
