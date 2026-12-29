"""Carte de France en relief : hauteur = nombre d'organisations. blender -b --factory-startup -P carte.py -- regions.json sortie.png largeur"""
import bpy,sys,json,re,math
from mathutils import Vector
from bpy_extras.object_utils import world_to_camera_view as W2C
J,OUT,LA=sys.argv[sys.argv.index('--')+1:][:3]; LA=int(LA); RG=json.load(open(J,encoding='utf8'))
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.preferences.addon_enable(module='cycles'); S=bpy.context.scene; S.render.engine='CYCLES'
S.cycles.samples=48; S.cycles.use_denoising=True; S.cycles.max_bounces=5; S.render.resolution_x=LA; S.render.resolution_y=int(LA*.74); S.view_settings.view_transform='Standard'
def lin(h): return tuple((c/12.92 if c<=.04045 else ((c+.055)/1.055)**2.4) for c in [int(h[i:i+2],16)/255 for i in (0,2,4)])+(1,)
mel=lambda a,b,t:tuple(x+(y-x)*t for x,y in zip(a,b))
def mat(nom,c,strates=True):
    m=bpy.data.materials.new(nom); m.use_nodes=True; t=m.node_tree; b=t.nodes['Principled BSDF']; b.inputs['Roughness'].default_value=.9; b.inputs['Specular IOR Level'].default_value=.15; N=t.nodes.new; L=t.links.new
    no=N('ShaderNodeTexNoise'); no.inputs['Scale'].default_value=45; no.inputs['Detail'].default_value=6; bu=N('ShaderNodeBump'); bu.inputs['Strength'].default_value=.10; bu.inputs['Distance'].default_value=.02; g=N('ShaderNodeNewGeometry'); L(g.outputs['Position'],no.inputs['Vector']); L(no.outputs[0],bu.inputs['Height']); L(bu.outputs[0],b.inputs['Normal']); b.inputs['Base Color'].default_value=c
    if strates:   # tranches de feuilles empilées sur les côtés
        z=N('ShaderNodeSeparateXYZ'); L(g.outputs['Position'],z.inputs[0]); a=N('ShaderNodeMath'); a.operation='MULTIPLY'; a.inputs[1].default_value=1/.05; L(z.outputs[2],a.inputs[0]); f=N('ShaderNodeMath'); f.operation='FRACT'; L(a.outputs[0],f.inputs[0]); k=N('ShaderNodeMath'); k.operation='LESS_THAN'; k.inputs[1].default_value=.24; L(f.outputs[0],k.inputs[0])
        nz=N('ShaderNodeSeparateXYZ'); L(g.outputs['Normal'],nz.inputs[0]); co=N('ShaderNodeMath'); co.operation='LESS_THAN'; co.inputs[1].default_value=.5; L(nz.outputs[2],co.inputs[0]); p=N('ShaderNodeMath'); p.operation='MULTIPLY'; L(k.outputs[0],p.inputs[0]); L(co.outputs[0],p.inputs[1])
        x=N('ShaderNodeMix'); x.data_type='RGBA'; L(p.outputs[0],x.inputs[0]); x.inputs[6].default_value=c; x.inputs[7].default_value=tuple(v*.55 for v in c[:3])+(1,); L(x.outputs[2],b.inputs['Base Color'])
    return m
PL,BL,MX=lin('fdfaf4'),lin('275de5'),max(r['n'] for r in RG); V=lambda x,y,z:Vector(((x-363)/100,(300-y)/100,z)); H=lambda n:.09+.78*n/MX; et=[]
for r in RG:
    h=H(r['n']); cu=bpy.data.curves.new(r['cle'],'CURVE'); cu.dimensions='2D'; cu.fill_mode='BOTH'; cu.extrude=h/2; cu.bevel_depth=.005; cu.bevel_resolution=2; cu.offset=-.006
    for q in r['poly']:
        sp=cu.splines.new('POLY'); sp.points.add(len(q)-1); sp.use_cyclic_u=True
        for i,(x,y) in enumerate(q): sp.points[i].co=(*V(x,y,0)[:2],0,1)
    o=bpy.data.objects.new(r['cle'],cu); o.location.z=h/2; S.collection.objects.link(o); t=(r['n']/MX)**.62; cu.materials.append(mat(r['cle'],mel(PL,lin('9db9f8'),t/.62) if t<.62 else mel(lin('9db9f8'),BL,(t-.62)/.38))); cx,cy=r['centre']; et.append((r,cx,cy,h,t))
bpy.ops.mesh.primitive_plane_add(size=60); bpy.context.object.data.materials.append(mat('fond',lin('f3ede2'),False))
w=bpy.data.worlds.new('w'); S.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(1,.97,.93,1); w.node_tree.nodes['Background'].inputs[1].default_value=.55
su=bpy.data.lights.new('s','SUN'); su.energy=2.5; su.angle=math.radians(7); su.color=(1,.95,.87); so=bpy.data.objects.new('s',su); so.rotation_euler=Vector((.75,-.42,-.72)).to_track_quat('-Z','Y').to_euler(); S.collection.objects.link(so)
cd=bpy.data.cameras.new('c'); cd.lens=85; cam=bpy.data.objects.new('c',cd); S.collection.objects.link(cam); S.camera=cam; ci=Vector((.28,-.05,.1)); e=math.radians(57); cam.location=ci+Vector((0,-math.cos(e),math.sin(e)))*18.6; cam.rotation_euler=(ci-cam.location).to_track_quat('-Z','Y').to_euler(); bpy.context.view_layer.update()
def px(p): q=W2C(S,cam,p); return [q.x*LA,(1-q.y)*S.render.resolution_y]
json.dump([{'nom':r['nom'],'n':r['n'],'t':t,'p':px(V(x,y,h)),'cadre':[px(V(r['cadre'][0]+r['cadre'][2],r['cadre'][1]+r['cadre'][3]/2,0))] if r.get('cadre') else None} for r,x,y,h,t in et],open(OUT+'.json','w'))
if '--masque' in sys.argv:      # une couleur unie par région : sert à découper les zones cliquables visibles
    S.cycles.samples=1; S.cycles.use_denoising=False; S.cycles.pixel_filter_type='BOX'; S.cycles.filter_width=.01; S.view_settings.view_transform='Raw'; w.node_tree.nodes['Background'].inputs[1].default_value=0
    for i,o in enumerate([o for o in S.objects if o.type in('CURVE','MESH')]):
        m=bpy.data.materials.new('id'); m.use_nodes=True; m.node_tree.nodes.clear(); e=m.node_tree.nodes.new('ShaderNodeEmission'); k=0 if o.type=='MESH' else (1+[r['cle'] for r in RG].index(o.name))*12/255; e.inputs[0].default_value=(k,k,k,1); u=m.node_tree.nodes.new('ShaderNodeOutputMaterial'); m.node_tree.links.new(e.outputs[0],u.inputs[0]); o.data.materials.clear(); o.data.materials.append(m)
S.render.filepath=OUT; bpy.ops.render.render(write_still=True); print('FINI')