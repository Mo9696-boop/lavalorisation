"""Le papier du site dans Blender : matières, lumière, caméra, fond transparent avec ombre."""
import bpy, math, random
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view as W2C


def lin(h):
    return tuple((c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4) for c in [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]) + (1,)


def mel(a, b, t):
    return tuple(x + (y - x) * t for x, y in zip(a, b))


def scene(la, ha, ech=64, fils=4):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.preferences.addon_enable(module='cycles')
    S = bpy.context.scene
    S.render.engine = 'CYCLES'
    S.cycles.samples = ech
    S.cycles.use_denoising = True
    S.cycles.max_bounces = 6
    S.render.threads_mode = 'FIXED'
    S.render.threads = fils
    S.render.resolution_x, S.render.resolution_y = la, ha
    S.view_settings.view_transform = 'Standard'
    S.render.film_transparent = True
    S.render.image_settings.color_mode = 'RGBA'
    w = bpy.data.worlds.new('w'); S.world = w; w.use_nodes = True
    w.node_tree.nodes['Background'].inputs[0].default_value = (1, .97, .93, 1)
    w.node_tree.nodes['Background'].inputs[1].default_value = .56
    su = bpy.data.lights.new('s', 'SUN'); su.energy = 2.25; su.angle = math.radians(8); su.color = (1, .95, .87)
    so = bpy.data.objects.new('s', su); so.rotation_euler = Vector((.75, .5, -.95)).to_track_quat('-Z', 'Y').to_euler(); S.collection.objects.link(so)
    bpy.ops.mesh.primitive_plane_add(size=80); bpy.context.object.is_shadow_catcher = True
    return S


def camera(S, cible, dist, elev, azim, lens=85):
    cd = bpy.data.cameras.new('c'); cd.lens = lens
    cam = bpy.data.objects.new('c', cd); S.collection.objects.link(cam); S.camera = cam
    e, a, c = math.radians(elev), math.radians(azim), Vector(cible)
    cam.location = c + Vector((math.sin(a) * math.cos(e), -math.cos(a) * math.cos(e), math.sin(e))) * dist
    cam.rotation_euler = (c - cam.location).to_track_quat('-Z', 'Y').to_euler()
    bpy.context.view_layer.update()
    return cam


def px(S, p):
    q = W2C(S, S.camera, Vector(p))
    return [q.x * S.render.resolution_x, (1 - q.y) * S.render.resolution_y]


_m = {}
def mat(h, strates=False, rug=.88):
    """Papier teinté ; `strates` : les tranches de feuilles empilées sur les côtés."""
    k = (h, strates)
    if k in _m:
        return _m[k]
    c = lin(h); m = bpy.data.materials.new(h); m.use_nodes = True; t = m.node_tree; b = t.nodes['Principled BSDF']; N, L = t.nodes.new, t.links.new
    b.inputs['Roughness'].default_value = rug; b.inputs['Specular IOR Level'].default_value = .2; b.inputs['Base Color'].default_value = c
    g = N('ShaderNodeNewGeometry'); no = N('ShaderNodeTexNoise'); no.inputs['Scale'].default_value = 45; no.inputs['Detail'].default_value = 6
    bu = N('ShaderNodeBump'); bu.inputs['Strength'].default_value = .1; bu.inputs['Distance'].default_value = .02
    L(g.outputs['Position'], no.inputs['Vector']); L(no.outputs[0], bu.inputs['Height']); L(bu.outputs[0], b.inputs['Normal'])
    if strates:
        z = N('ShaderNodeSeparateXYZ'); L(g.outputs['Position'], z.inputs[0])
        def op(o, a, v):
            n = N('ShaderNodeMath'); n.operation = o; L(a, n.inputs[0]); n.inputs[1].default_value = v; return n.outputs[0]
        f = op('LESS_THAN', op('FRACT', op('MULTIPLY', z.outputs[2], 20), 0), .24)
        nz = N('ShaderNodeSeparateXYZ'); L(g.outputs['Normal'], nz.inputs[0]); co = op('LESS_THAN', nz.outputs[2], .5)
        p = N('ShaderNodeMath'); p.operation = 'MULTIPLY'; L(f, p.inputs[0]); L(co, p.inputs[1])
        x = N('ShaderNodeMix'); x.data_type = 'RGBA'; L(p.outputs[0], x.inputs[0]); x.inputs[6].default_value = c; x.inputs[7].default_value = tuple(v * .6 for v in c[:3]) + (1,)
        L(x.outputs[2], b.inputs['Base Color'])
    _m[k] = m
    return m


def verre():
    m = bpy.data.materials.new('verre'); m.use_nodes = True; t = m.node_tree; t.nodes.clear(); N, L = t.nodes.new, t.links.new
    tr = N('ShaderNodeBsdfTransparent'); gl = N('ShaderNodeBsdfGlossy'); gl.inputs['Roughness'].default_value = .12
    lw = N('ShaderNodeLayerWeight'); lw.inputs[0].default_value = .35; mu = N('ShaderNodeMath'); mu.operation = 'MULTIPLY_ADD'; mu.inputs[1].default_value = .6; mu.inputs[2].default_value = .08
    mx = N('ShaderNodeMixShader'); o = N('ShaderNodeOutputMaterial')
    L(lw.outputs['Facing'], mu.inputs[0]); L(mu.outputs[0], mx.inputs[0]); L(tr.outputs[0], mx.inputs[1]); L(gl.outputs[0], mx.inputs[2]); L(mx.outputs[0], o.inputs[0])
    return m


def _fin(o, m, biseau=0, lisse=False):
    o.data.materials.append(m if not isinstance(m, str) else mat(m))
    if biseau:
        b = o.modifiers.new('b', 'BEVEL'); b.width = biseau; b.segments = 2; b.limit_method = 'ANGLE'
    if lisse:
        for f in o.data.polygons:
            f.use_smooth = True
    return o


def boite(x, y, z, l, p, h, m, rz=0, biseau=.012):
    """Posée sur z."""
    bpy.ops.mesh.primitive_cube_add(size=1, location=(x, y, z + h / 2), rotation=(0, 0, rz)); o = bpy.context.object; o.scale = (l, p, h)
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    return _fin(o, m, biseau)


def cyl(x, y, z, r, h, m, r2=None, n=48, biseau=.01):
    bpy.ops.mesh.primitive_cone_add(vertices=n, radius1=r, radius2=r if r2 is None else r2, depth=h, location=(x, y, z + h / 2))
    o = bpy.context.object
    for f in o.data.polygons:
        f.use_smooth = abs(f.normal.z) < .9
    return _fin(o, m, biseau)


def boule(x, y, z, r, m):
    bpy.ops.mesh.primitive_uv_sphere_add(radius=r, location=(x, y, z), segments=40, ring_count=24)
    return _fin(bpy.context.object, m, 0, True)


def tube(pts, r, m, ferme=False):
    cu = bpy.data.curves.new('t', 'CURVE'); cu.dimensions = '3D'; cu.bevel_depth = r; cu.bevel_resolution = 5; cu.use_fill_caps = True
    sp = cu.splines.new('POLY'); sp.points.add(len(pts) - 1); sp.use_cyclic_u = ferme
    for i, p in enumerate(pts):
        sp.points[i].co = (*p, 1)
    sp.use_smooth = True
    o = bpy.data.objects.new('t', cu); bpy.context.scene.collection.objects.link(o); cu.materials.append(m if not isinstance(m, str) else mat(m))
    return o


def plaque(poly, h, m, loc=(0, 0, 0), rot=(0, 0, 0), biseau=.01):
    """Une forme découpée, d'épaisseur h."""
    cu = bpy.data.curves.new('p', 'CURVE'); cu.dimensions = '2D'; cu.fill_mode = 'BOTH'; cu.extrude = h / 2; cu.bevel_depth = biseau; cu.bevel_resolution = 2
    for q in poly:
        sp = cu.splines.new('POLY'); sp.points.add(len(q) - 1); sp.use_cyclic_u = True
        for i, (x, y) in enumerate(q):
            sp.points[i].co = (x, y, 0, 1)
    o = bpy.data.objects.new('p', cu); o.location = loc; o.rotation_euler = rot
    bpy.context.scene.collection.objects.link(o); cu.materials.append(m if not isinstance(m, str) else mat(m))
    return o


def tour(profil, x, y, z, m, n=64):
    """Une forme tournée autour de son axe : [(rayon, hauteur)…]."""
    v = [(r * math.cos(2 * math.pi * k / n) + x, r * math.sin(2 * math.pi * k / n) + y, h + z) for r, h in profil for k in range(n)]
    f = [(i * n + k, i * n + (k + 1) % n, (i + 1) * n + (k + 1) % n, (i + 1) * n + k) for i in range(len(profil) - 1) for k in range(n)]
    me = bpy.data.meshes.new('l'); me.from_pydata(v, [], f); o = bpy.data.objects.new('l', me); bpy.context.scene.collection.objects.link(o)
    return _fin(o, m, 0, True)


def rendre(S, chemin):
    S.render.filepath = chemin; bpy.ops.render.render(write_still=True)
