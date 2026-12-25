"""Envelope 3D (Blender/Cycles via `pip install bpy`): papel, selo de cera, aba articulada e cartão que vem à câmera.
Uso: convite_envelope3d.py <trabalho> <saida> <escala%> <amostras> <quadros "0-134" ou "0,40"> [threads]
Quadro 0 = 4,6 s do convite. Precisa de <trabalho>/altura.png e mono.png (convite_materiais.py papel mono)."""
import bpy, sys, math, os, numpy as np
from mathutils import Vector, Matrix, Euler
W, OUT, ESC, AM, QD = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4]), sys.argv[5]
TH = int(sys.argv[6]) if len(sys.argv) > 6 else 0
os.makedirs(OUT, exist_ok=True)
bpy.ops.wm.read_factory_settings(use_empty=True); sc = bpy.context.scene; N = 135
def lin(h):
    c = [int(h[i:i+2], 16)/255 for i in (1, 3, 5)]; return [((x+.055)/1.055)**2.4 if x > .04 else x/12.92 for x in c]+[1]
def s5(x): x = min(1, max(0, x)); return x*x*x*(x*(6*x-15)+10)
def fase(f, a, b): return s5((f-a)/(b-a))
ALT = bpy.data.images.load(f"{W}/altura.png"); ALT.colorspace_settings.name = "Non-Color"
def mat(nome, cor, rug=.75, metal=0, bump=.0, esc=1.0, var=.0, brilho=0, trans=0):
    m = bpy.data.materials.new(nome); m.use_nodes = True; t = m.node_tree; b = next(n for n in t.nodes if n.type == "BSDF_PRINCIPLED"); L = t.links.new
    b.inputs["Base Color"].default_value = lin(cor); b.inputs["Roughness"].default_value = rug; b.inputs["Metallic"].default_value = metal
    if brilho: b.inputs["Sheen Weight"].default_value = brilho
    g = t.nodes.new("ShaderNodeNewGeometry"); o = t.nodes.new("ShaderNodeTexCoord")
    if bump:
        mp = t.nodes.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (esc,)*3; L(o.outputs["Object"], mp.inputs[0])
        im = t.nodes.new("ShaderNodeTexImage"); im.image = ALT; L(mp.outputs[0], im.inputs[0])
        bp = t.nodes.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = bump; bp.inputs["Distance"].default_value = .004; L(im.outputs[0], bp.inputs["Height"]); L(bp.outputs[0], b.inputs["Normal"])
    if var:
        n = t.nodes.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = 7; n.inputs["Detail"].default_value = 6; L(o.outputs["Object"], n.inputs["Vector"])
        mx = t.nodes.new("ShaderNodeHueSaturation"); mx.inputs["Color"].default_value = lin(cor); r = t.nodes.new("ShaderNodeMapRange"); r.inputs["To Min"].default_value = 1-var; r.inputs["To Max"].default_value = 1+var
        L(n.outputs[0], r.inputs[0]); L(r.outputs[0], mx.inputs["Value"]); L(mx.outputs[0], b.inputs["Base Color"])
    return m
M = dict(mesa=mat("mesa", "#EFE8DB", .85, bump=.55, esc=.42, var=.02), marrom=mat("marrom", "#644536", .72, bump=.55, esc=1.3, var=.10, brilho=.12), marrom2=mat("marrom2", "#573A2D", .74, bump=.55, esc=1.3, var=.10, brilho=.12),
         forro=mat("forro", "#D8C4A8", .55, bump=.35, esc=1.3, var=.04), dentro=mat("dentro", "#3f2a20", .85), cartao=mat("cartao", "#F6F0E5", .8, bump=.40, esc=1.0),
         ouro=mat("ouro", "#C09A5E", .30, 1), cera=mat("cera", "#C9A871", .33, .82, bump=.12, esc=3), oliva=mat("oliva", "#66745B", .55, var=.25), galho=mat("galho", "#6b5138", .7), baga=mat("baga", "#7a4630", .35))
def malha(nome, V, F, m, esp=0, suave=True, pai=None, chanfro=0):
    me = bpy.data.meshes.new(nome); me.from_pydata([tuple(map(float, v)) for v in V], [], F); me.update(); me.materials.append(m); o = bpy.data.objects.new(nome, me); sc.collection.objects.link(o)
    if suave: me.polygons.foreach_set("use_smooth", [True]*len(me.polygons))
    if esp: q = o.modifiers.new("e", "SOLIDIFY"); q.thickness = esp; q.offset = 0
    if chanfro: q = o.modifiers.new("c", "BEVEL"); q.width = chanfro; q.segments = 2; q.limit_method = "ANGLE"
    if pai: o.parent = pai
    return o
LX, LY = 1.0, .70
puff = lambda x, y: .050*max(0, 1-abs(x)**2.6)*max(0, 1-abs(y/LY)**2.6)
def grade(fn, nu, nv):
    V = [fn(i/nu, j/nv) for j in range(nv+1) for i in range(nu+1)]; k = nu+1
    return V, [(j*k+i, j*k+i+1, (j+1)*k+i+1, (j+1)*k+i) for j in range(nv) for i in range(nu)]
def tri(p0, p1, tip, z, arr=.07, inset=0):
    """aba triangular com ponta arredondada, acompanhando o volume do envelope"""
    p0, p1, tip = map(np.array, (p0, p1, tip)); c = (p0+p1)/2
    def f(u, v):
        s = u*2-1; v = 1-(1-v)**2.2; t = (1-v)/arr; larg = 1-v if t > 1 else arr*math.sqrt(t)*(.5+.5*t)
        q = c+(p1-c)*s*larg*(1-inset)+(tip-c)*v*(1-inset*.8); return (q[0], q[1], z+puff(q[0], q[1]))
    return grade(f, 40, 64)
# corpo
def cx(a, b, z): return grade(lambda u, v: ((u*2-1)*a, (v*2-1)*b, z), 2, 2)
malha("fundo", *cx(LX, LY, .010), M["marrom"], .012, False); malha("forro_int", *cx(LX*.985, LY*.985, .018), M["forro"], 0, False)
for s in (-1, 1): malha("lado", *tri((s*LX, -LY), (s*LX, LY), (s*.10, 0), .048), M["marrom2"], .008)
malha("baixo", *tri((-LX, -LY), (LX, -LY), (0, .13), .060), M["marrom"], .009)
# aba superior
piv = bpy.data.objects.new("dobra", None); sc.collection.objects.link(piv); piv.location = (0, LY, .030)
def aba(nome, inset, dz, m, esp):
    V, F = tri((-LX, LY), (LX, LY), (0, -.13), 0, inset=inset); V = [(x, y-LY, z+dz+.047*min(1, (LY-y)/.07)) for x, y, z in V]; o = malha(nome, V, F, m, esp, pai=piv)
    o.shape_key_add(name="b"); k = o.shape_key_add(name="curva"); pl = o.shape_key_add(name="plano")
    for i, (x, y, z) in enumerate(V): k.data[i].co = (x, y, z+.34*(y/.83)**2); pl.data[i].co = (x, y, dz)
    return o, (k, pl)
A1, K1 = aba("aba", 0, .006, M["marrom"], .009); A2, K2 = aba("aba_forro", .055, -.0005, M["forro"], .001); A3, K3 = aba("aba_filete", .035, .0006, M["ouro"], .0012)
# selo de cera
im = bpy.data.images.load(f"{W}/mono.png"); px = np.array(im.pixels[:], "f4").reshape(im.size[1], im.size[0], 4)[..., 0]
import random; random.seed(4); fz = [(k, random.uniform(-1, 1)*.022/k**.35, random.uniform(0, 6.3)) for k in range(2, 9)]
NR, NA = 150, 420; V = []
for i in range(NR+1):
    for j in range(NA):
        a = j/NA*2*math.pi; r = i/NR; R = .165*(1+sum(c*math.cos(k*a+p) for k, c, p in fz)); x, y = r*R*math.cos(a), r*R*math.sin(a); rr = math.hypot(x, y)/.165
        borda = .036*(1-max(0, (r-.86)/.14)**2.4)**.5 if r > .86 else .036
        z = borda-.013*(1-s5((rr-.66)/.10))+.004*math.exp(-((rr-.63)/.016)**2)
        if rr < .66:
            u, w = x/.165*.62+.5, y/.165*.62+.5; q, t = int(u*999), int(w*999); z += .0085*float(px[max(0, t-3):t+4, max(0, q-3):q+4].mean())
        V.append((x, y, z))
F = [(i*NA+j, (i+1)*NA+j, (i+1)*NA+(j+1) % NA, i*NA+(j+1) % NA) for i in range(NR) for j in range(NA)]
F.append(tuple(NR*NA+j for j in reversed(range(NA))))
selo = malha("selo", V, F, M["cera"], pai=piv)
SV = -.735; SY = SV; selo.location = (0, SY, puff(0, SY+LY)+.047+.012); Z0 = selo.location.z
# cartão
CW, CH = .955, .66; cart = malha("cartao", *grade(lambda u, v: ((u*2-1)*CW, (v*2-1)*CH, 0), 2, 2), M["cartao"], .010, False, chanfro=.002)
for a, b, c, d in [(-1, 1, 1, 1), (-1, -1, 1, -1), (-1, -1, -1, 1), (1, -1, 1, 1)]:
    e = .045; x0, y0, x1, y1 = a*(CW-e), b*(CH-e), c*(CW-e), d*(CH-e); t = .0022
    malha("filete", [(min(x0, x1)-t, min(y0, y1)-t, .0056), (max(x0, x1)+t, min(y0, y1)-t, .0056), (max(x0, x1)+t, max(y0, y1)+t, .0056), (min(x0, x1)-t, max(y0, y1)+t, .0056)], [(0, 1, 2, 3)], M["ouro"], pai=cart)
# mesa e ramo de oliveira
malha("mesa", *cx(9, 9, 0), M["mesa"], 0, False)
def folha(L, l, m, arq=.25):
    return grade(lambda u, v: ((u*2-1)*l/2*math.sin(math.pi*min(.999, v*.97+.02)**.85)**.8, v*L, arq*L*(v*(1-v))*1.2+abs(u*2-1)*l*.12), 8, 16)
def ramo(orig, ang, n, passo, esc, seed, z=.02, m=None, curva=.05):
    random.seed(seed); raiz = bpy.data.objects.new("ramo", None); sc.collection.objects.link(raiz); raiz.location = orig; p = Vector((0, 0, z)); a = ang; pts = [p.copy()]
    for j in range(n):
        p = p+Vector((math.cos(a), math.sin(a), 0))*passo; pts.append(p.copy())
        for sg in (-1, 1):
            if j == n-1 and sg == 1: continue
            L = esc*random.uniform(.8, 1.1)*(1-.45*j/n); o = malha("folha", *folha(L, L*random.uniform(.30, .38), M["oliva"]), m or M["oliva"], .002, pai=raiz)
            o.location = p+Vector((0, 0, random.uniform(0, .02))); o.rotation_euler = (random.uniform(.02, .22), random.uniform(-.25, .25), a-math.pi/2+sg*random.uniform(.5, .95))
        a += curva+random.uniform(-.05, .05)
    cu = bpy.data.curves.new("g", "CURVE"); cu.dimensions = "3D"; cu.bevel_depth = .006*esc/.3; s = cu.splines.new("POLY"); s.points.add(len(pts)-1)
    for q, w in zip(s.points, pts): q.co = (*w, 1)
    cu.materials.append(M["galho"]); g = bpy.data.objects.new("g", cu); g.parent = raiz; sc.collection.objects.link(g); return raiz, pts
r1, pts = ramo((-1.42, -1.28, 0), .34, 6, .25, .40, 3)
for k, q in enumerate((pts[1], pts[3], pts[4])):
    for d in ((.03, .02), (-.025, .035)):
        bpy.ops.mesh.primitive_uv_sphere_add(segments=32, ring_count=16, radius=.030); b = bpy.context.object; b.parent = r1; b.location = q+Vector((d[0], d[1], .035)); b.data.materials.append(M["baga"]); bpy.ops.object.shade_smooth()
# iluminação: sol lateral através de folhagem (gobo) + céu suave + faixa para o reflexo do selo
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True; bg = next(n for n in w.node_tree.nodes if n.type == "BACKGROUND"); bg.inputs[0].default_value = lin("#FCF9F4"); bg.inputs[1].default_value = .42
def lampada(tipo, loc, alvo, e, cor, **k):
    l = bpy.data.lights.new("l", tipo); l.energy = e; l.color = lin(cor)[:3]
    for a, b in k.items(): setattr(l, a, b)
    o = bpy.data.objects.new("l", l); sc.collection.objects.link(o); o.location = loc; o.rotation_euler = (Vector(alvo)-Vector(loc)).to_track_quat("-Z", "Y").to_euler(); return o
sol = lampada("SUN", (-6, 5, 7.0), (0, 0, 0), 2.15, "#FFF4E7", angle=.035)
lampada("AREA", (-3.5, 2.5, 4.5), (0, 0, 0), 34, "#FFFAF2", size=3.0)
faixa = lampada("AREA", (-3, 1.0, 3.2), (0, 0, 0), 22, "#FFEFD6", shape="RECTANGLE", size=.35, size_y=2.6)
gob = []
D = Vector((-6, 5, 7.0)).normalized()
for k, (x, y, a, h, e) in enumerate([(-2.3, 1.9, -.35, 2.4, .62), (-1.9, -.2, -.1, 3.0, .7), (-2.2, 3.1, -.55, 2.7, .7), (.9, 2.9, -1.9, 3.4, .75)]):
    g, _ = ramo(Vector((x, y, 0))+D*(h/D.z), a, 6, .46, e*1.15, 20+k, 0, curva=-.04); gob.append(g)
    for c in g.children: c.visible_camera = False; c.visible_glossy = False
# câmera
cd = bpy.data.cameras.new("c"); cam = bpy.data.objects.new("c", cd); sc.collection.objects.link(cam); sc.camera = cam; cd.sensor_fit = "VERTICAL"; cd.sensor_height = 36; cd.lens = 50; cd.dof.use_dof = True; cd.dof.aperture_fstop = .075
for f in range(-1, N+1):
    u = fase(f, -20, 62); v = fase(f, 88, 128); inc = math.radians(33-9*u-6*v); d = 6.75-1.15*u; alvo = Vector((0, .02+.10*u+.34*fase(f, 50, 100), 0))
    cam.location = alvo+Vector((.10*(1-u), -math.sin(inc)*d, math.cos(inc)*d)); R = (alvo-cam.location).to_track_quat("-Z", "Y"); cam.rotation_mode = "QUATERNION"; cam.rotation_quaternion = R
    ab = fase(f, 48, 82); piv.rotation_euler = (-math.radians(181.2)*ab, 0, 0); pl = fase(f, 58, 82); c = math.sin(math.pi*ab)*.55+.08*fase(f, 44, 52)*(1-ab)
    for K in (K1, K2, K3):
        for q, val in zip(K, (c, pl)): q.value = val; q.keyframe_insert("value", frame=f)
    selo.location.z = Z0*(1-pl)+.01*pl+.34*c*(SY/.83)**2; selo.rotation_euler = (math.atan(2*.34*c*SY/.83**2), 0, 0)
    # cartão: desliza para fora e vem ao encontro da câmera
    p1 = Vector((0, -.015+1.42*fase(f, 72, 106), .037)); q1 = Euler((0, 0, 0)).to_quaternion(); k = fase(f, 98, 134)
    fr = R@Vector((0, 0, -1)); df = 1.02*50/36; p2 = cam.location+fr*df; cart.rotation_mode = "QUATERNION"; cart.location = p1.lerp(p2, k**1.35)+Vector((0, 0, .35*math.sin(math.pi*k))); cart.rotation_quaternion = q1.slerp(R, s5(k*1.15))
    foco = Vector((0, 0, .06)).lerp(cart.location, fase(f, 80, 104)); cd.dof.focus_distance = max(.5, (foco-cam.location).dot(fr))
    faixa.location = (-3.4+6.4*fase(f, 16, 50), 1.6, 3.0); faixa.rotation_euler = (Vector((0, -.05, .1))-faixa.location).to_track_quat("-Z", "Y").to_euler()
    for i, g in enumerate(gob): g.rotation_euler = (.03*math.sin(f/30*1.1+i), .04*math.sin(f/30*.9+i*2), .045*math.sin(f/30*1.25+i*1.7)); g.keyframe_insert("rotation_euler", frame=f)
    r1.rotation_euler = (0, 0, .010*math.sin(f/30*1.3)); r1.keyframe_insert("rotation_euler", frame=f)
    for o, ks in ((cam, ("location", "rotation_quaternion")), (cart, ("location", "rotation_quaternion")), (piv, ("rotation_euler",)), (selo, ("location", "rotation_euler")), (faixa, ("location", "rotation_euler"))):
        for q in ks: o.keyframe_insert(q, frame=f)
    cd.dof.keyframe_insert("focus_distance", frame=f)
r = sc.render; r.engine = "CYCLES"; r.resolution_x, r.resolution_y, r.resolution_percentage = 2160, 3840, ESC; r.fps = 30; r.use_motion_blur = True; r.motion_blur_shutter = .5; r.use_persistent_data = True
if TH: r.threads_mode = "FIXED"; r.threads = TH
c = sc.cycles; c.samples = AM; c.use_adaptive_sampling = True; c.adaptive_threshold = .03; c.use_denoising = True; c.denoiser = "OPENIMAGEDENOISE"; c.denoising_quality = "BALANCED"; c.denoising_prefilter = "FAST"; c.max_bounces = 4; c.diffuse_bounces = 2; c.glossy_bounces = 2; c.sample_clamp_indirect = 3; c.caustics_reflective = False; c.caustics_refractive = False
sc.view_settings.view_transform = "Standard"; sc.view_settings.exposure = float(os.environ.get("EXPO", "0.12"))
r.image_settings.file_format = "PNG"
fs = [int(x) for x in QD.split(",")] if "," in QD else (lambda a, b, *p: range(int(a), int(b)+1, int(p[0]) if p else 1))(*QD.split("-"))
for f in fs:
    d = f"{OUT}/{f:04d}.png"
    if os.path.exists(d): continue
    r.use_motion_blur = 52 <= f <= 78 or f >= 96; sc.frame_set(f); r.filepath = d; bpy.ops.render.render(write_still=True)
