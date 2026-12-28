"""Piezas para modelar las figuras del vocabulario con Blender (pip install bpy).
El frente mira hacia -y, z es arriba y el piso está en z = 0."""
import math, sys, bpy
from mathutils import Matrix, Vector, Euler

C = dict(sol='#ffc21a', azul='#1f56e0', rojo='#ea3d2a', verde='#12a06f', rosa='#ff7fb5', morado='#7350f2', naranja='#ff8a1f', turquesa='#00a9bb',
         blanco='#fdfaf2', crema='#ffeec2', gris='#b9bfcc', acero='#8d96a8', oscuro='#2b2a45', madera='#bd7a3e', carton='#d9a066', cafe='#5f3720', piel='#f2b78d', piel2='#a9673f', cielo='#8fd0ff', lima='#8fdc5c', oro='#ffb800')
G = [Matrix()]
MAT = {}

class en:
    """with en(x, y, z, rz=grados, s=escala): mueve todo lo que se dibuja dentro."""
    def __init__(s, x=0, y=0, z=0, rx=0, ry=0, rz=0, e=1): s.m = Matrix.Translation((x, y, z)) @ Euler([math.radians(a) for a in (rx, ry, rz)]).to_matrix().to_4x4() @ Matrix.Scale(e, 4)
    def __enter__(s): G.append(G[-1] @ s.m)
    def __exit__(s, *a): G.pop()

def lin(h):
    return [((v / 12.92) if v <= .04045 else ((v + .055) / 1.055) ** 2.4) for v in (int(h[i:i + 2], 16) / 255 for i in (1, 3, 5))] + [1]
def mat(c):
    if c in MAT: return MAT[c]
    m = bpy.data.materials.new(c); m.use_nodes = True; b = m.node_tree.nodes['Principled BSDF']; i = b.inputs
    luz = c.startswith('luz-'); vid = c.startswith('vidrio'); n = c.split('-')[-1] if '-' in c else c
    i['Base Color'].default_value = lin(C.get(n, C['cielo'] if vid else n)); i['Roughness'].default_value = .38; i['Coat Weight'].default_value = .25; i['Coat Roughness'].default_value = .25
    if n in ('acero', 'oro') or c == 'gris': i['Roughness'].default_value = .27; i['Metallic'].default_value = .35
    if vid: i['Alpha'].default_value = .38; i['Roughness'].default_value = .08
    if luz: i['Emission Color'].default_value = i['Base Color'].default_value; i['Emission Strength'].default_value = .9
    MAT[c] = m; return m
def pon(o, c, loc=(0, 0, 0), rot=(0, 0, 0), esc=(1, 1, 1)):
    o.data.materials.append(mat(c))
    o.matrix_world = G[-1] @ Matrix.Translation(loc) @ Euler([math.radians(a) for a in rot]).to_matrix().to_4x4() @ Matrix.Diagonal((*esc, 1)); return o
def liso(o, bisel=0, seg=4):
    bpy.context.view_layer.objects.active = o
    if bisel: m = o.modifiers.new('b', 'BEVEL'); m.width = bisel; m.segments = seg; m.limit_method = 'ANGLE'; m.angle_limit = .6; m.harden_normals = False
    for p in o.data.polygons: p.use_smooth = True
    if bisel: w = o.modifiers.new('n', 'WEIGHTED_NORMAL')
    return o
def malla(v, f, n='m'):
    d = bpy.data.meshes.new(n); d.from_pydata(v, [], f); d.update(); o = bpy.data.objects.new(n, d); bpy.context.collection.objects.link(o); return o

def box(x, y, z, sx, sy, sz, c, r=.07, rot=(0, 0, 0)):
    a, b, d = sx / 2, sy / 2, sz / 2
    v = [(i * a, j * b, k * d) for i in (-1, 1) for j in (-1, 1) for k in (-1, 1)]
    o = malla(v, [(0, 1, 3, 2), (4, 6, 7, 5), (0, 4, 5, 1), (2, 3, 7, 6), (0, 2, 6, 4), (1, 5, 7, 3)])
    return pon(liso(o, min(r, a * .98, b * .98, d * .98)), c, (x, y, z), rot)
EJE = {'z': (0, 0, 0), 'x': (0, 90, 0), 'y': (90, 0, 0)}
def cyl(x, y, z, r, h, c, eje='z', r2=None, b=.05, n=48, rot=None):
    """Cilindro (o cono, con r2 arriba) con centro en x, y, z."""
    r2 = r if r2 is None else max(r2, .001); v = []; f = []
    for k, (q, zz) in enumerate(((r, -h / 2), (r2, h / 2))): v += [(q * math.cos(6.28318 * i / n), q * math.sin(6.28318 * i / n), zz) for i in range(n)]
    f = [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)] + [tuple(range(n))[::-1], tuple(range(n, 2 * n))]
    return pon(liso(malla(v, f), min(b, h * .45, r * .6, (r2 * .6 if r2 > .01 else 1)) if n > 12 else b), c, (x, y, z), rot or EJE[eje])
def sph(x, y, z, r, c, s=(1, 1, 1), rot=(0, 0, 0)):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=40, ring_count=24, radius=r); o = bpy.context.object; return pon(liso(o), c, (x, y, z), rot, s)
def tor(x, y, z, R, r, c, eje='z', rot=None):
    bpy.ops.mesh.primitive_torus_add(major_radius=R, minor_radius=r, major_segments=64, minor_segments=20); o = bpy.context.object; return pon(liso(o), c, (x, y, z), rot or EJE[eje])
def tubo(pts, r, c, cerrado=False, suave=True, r2=None):
    d = bpy.data.curves.new('t', 'CURVE'); d.dimensions = '3D'; d.bevel_depth = r; d.bevel_resolution = 6; d.use_fill_caps = True; d.resolution_u = 14
    s = d.splines.new('NURBS' if suave else 'POLY'); s.points.add(len(pts) - 1)
    for i, (p, q) in enumerate(zip(s.points, pts)): p.co = (*q, 1); p.radius = 1 if r2 is None else 1 + (r2 / r - 1) * i / (len(pts) - 1)
    s.use_cyclic_u = cerrado
    if suave: s.order_u = min(4, len(pts)); s.use_endpoint_u = not cerrado
    o = bpy.data.objects.new('t', d); bpy.context.collection.objects.link(o); pon(o, c)
    for p in (pts[0], pts[-1]):
        if not cerrado and r2 is None: sph(*p, r, c)
    return o
def placa(pts, g, c, x=0, y=0, z=0, rot=(0, 0, 0), b=.035, huecos=(), acostada=False, fino=False):
    """Contorno 2D (x, z) con grosor g, parado y mirando al frente."""
    d = bpy.data.curves.new('p', 'CURVE'); d.dimensions = '2D'; d.fill_mode = 'BOTH'; d.extrude = max(g / 2 - b, .001); d.bevel_depth = b; d.bevel_resolution = 4; d.offset = 0 if fino else -b
    for q in (pts, *huecos):
        s = d.splines.new('POLY'); s.points.add(len(q) - 1); s.use_cyclic_u = True
        for p, (u, w) in zip(s.points, q): p.co = (u, w, 0, 1)
    o = bpy.data.objects.new('p', d); bpy.context.collection.objects.link(o)
    M = Matrix() if acostada else Euler((math.radians(90), 0, 0)).to_matrix().to_4x4()
    o.data.materials.append(mat(c)); o.matrix_world = G[-1] @ Matrix.Translation((x, y, z)) @ Euler([math.radians(a) for a in rot]).to_matrix().to_4x4() @ M; return o
def txt(t, x, y, z, s, c, g=.06):
    d = bpy.data.curves.new('x', 'FONT'); d.body = t; d.size = s; d.extrude = g / 2; d.bevel_depth = .012; d.offset = .009 * s; d.align_x = 'CENTER'; d.align_y = 'CENTER'
    o = bpy.data.objects.new('x', d); bpy.context.collection.objects.link(o); return pon(o, c, (x, y, z), (90, 0, 0))

# ---- contornos ----
def arco(cx, cz, r, a, b, n=20, rz=None): return [(cx + r * math.cos(math.radians(a + (b - a) * i / n)), cz + (rz or r) * math.sin(math.radians(a + (b - a) * i / n))) for i in range(n + 1)]
def redondo(w, h, r, cx=0, cz=0):
    a, b = w / 2 - r, h / 2 - r
    return arco(cx + a, cz + b, r, 0, 90, 8) + arco(cx - a, cz + b, r, 90, 180, 8) + arco(cx - a, cz - b, r, 180, 270, 8) + arco(cx + a, cz - b, r, 270, 360, 8)
def circulo(r, cx=0, cz=0): return arco(cx, cz, r, 0, 354, 60)
def estrella(r, n=5, q=.48, cx=0, cz=0): return [(cx + (r if i % 2 == 0 else r * q) * math.sin(math.pi * i / n), cz + (r if i % 2 == 0 else r * q) * math.cos(math.pi * i / n)) for i in range(2 * n)]
def corazon(s): return [(s * .062 * 16 * math.sin(t) ** 3, s * .062 * (13 * math.cos(t) - 5 * math.cos(2 * t) - 2 * math.cos(3 * t) - math.cos(4 * t))) for t in (6.28318 * i / 60 for i in range(60))]
def rueda(r, n=8, d=.24):
    p = []
    for i in range(n):
        a = 6.28318 * i / n; w = 6.28318 / n
        for q, k in ((-.30, 0), (-.20, d), (.20, d), (.30, 0)): p.append(((r + k) * math.cos(a + q * w), (r + k) * math.sin(a + q * w)))
    return p

# ---- signos ----
def visto(x, y, z, s, c='verde', r=.09): tubo([(x - .5 * s, y, z), (x - .12 * s, y, z - .38 * s), (x + .55 * s, y, z + .45 * s)], r, c, suave=False); sph(x - .12 * s, y, z - .38 * s, r, c)
def equis(x, y, z, s, c='rojo', r=.09):
    for k in (-1, 1): tubo([(x - .4 * s, y, z - .4 * s * k), (x + .4 * s, y, z + .4 * s * k)], r, c, suave=False)
def mas(x, y, z, s, c='rojo', g=.12): box(x, y, z, s, g, s * .34, c, .04); box(x, y - .008, z, s * .34, g, s, c, .04)
def flecha(pts, r, c, punta=2.6, suave=True):
    a, b = Vector(pts[-2]), Vector(pts[-1]); d = (b - a).normalized(); tubo([*pts[:-1], tuple(b)], r, c, suave=suave)
    e = d.to_track_quat('Z', 'Y').to_euler(); q = b + d * r * punta * .7; cyl(*q, r * punta, r * punta * 1.7, c, r2=.02, b=.03, rot=[math.degrees(k) for k in e])
def gira(x, y, z, R, r, c, a=60, b=350, eje='y'):
    """Flecha circular vista de frente."""
    p = [(x + R * math.cos(math.radians(t)), y, z + R * math.sin(math.radians(t))) for t in [a + (b - a) * i / 24 for i in range(25)]]; flecha(p, r, c)

# ---- objetos que se repiten ----
def persona(x=0, y=0, c='azul', e=1, piel='piel', pelo='cafe', z=0, brazo=None):
    with en(x, y, z, e=e):
        cyl(0, 0, .42, .36, .84, c, r2=.25, b=.12); sph(0, 0, .84, .25, c, (1, 1, .55)); sph(0, 0, 1.2, .29, piel)
        sph(0, .05, 1.29, .3, pelo, (1.03, 1, .8)); [sph(k * .1, -.275, 1.2, .034, 'oscuro') for k in (-1, 1)]; tubo([(-.08, -.275, 1.1), (0, -.29, 1.07), (.08, -.275, 1.1)], .016, 'oscuro')
        if brazo:
            for k, (dx, dz) in brazo.items(): tubo([(.27 * k, -.04, .78), (.27 * k + dx, -.12, .78 + dz)], .085, c); sph(.27 * k + dx, -.12, .78 + dz, .105, piel)
def moneda(x, y, z, r=.4, g=.13, rz=0, ry=0, s='$'):
    with en(x, y, z, rz=rz, ry=ry):
        cyl(0, 0, 0, r, g, 'oro', 'y'); cyl(0, -g * .35, 0, r * .78, g * .5, 'sol', 'y', b=.02)
        if s == '*': placa(estrella(r * .5), .06, 'oro', 0, -g * .62, 0, b=.015)
        elif s: txt(s, 0, -g * .64, 0, r * 1.15, '#b26a00', .04)
def pila(x, y, n, r=.36, z=0):
    for i in range(n): cyl(x + .02 * (i % 2), y, z + .07 + .14 * i, r, .13, 'oro' if i % 2 else 'sol', b=.035)
def billete(x, y, z, w=1.1, rot=(0, 0, 0)):
    with en(x, y, z, *rot): box(0, 0, 0, w, .06, w * .5, '#4cb56f', .025); box(0, -.02, 0, w * .86, .045, w * .37, '#a9e0b0', .02); cyl(0, -.04, 0, w * .13, .04, '#2f9457', 'y', b=.01)
def hoja(x, y, z, w=1.3, h=1.75, lineas=4, c='blanco', rot=(0, 0, 0), arriba=None, tinta='gris'):
    with en(x, y, z, *rot):
        box(0, 0, 0, w, .07, h, c, .03); t = h * .5 - .24
        if arriba: box(-w * .16, -.05, t, w * .5, .04, .15, arriba, .015); t -= .32
        for i in range(lineas): box(-w * (.0 if i < lineas - 1 else .14), -.045, t - i * .23, w * (.74 if i < lineas - 1 else .46), .035, .075, tinta, .015)
def edificio(x, y, w, h, c, filas=4, cols=3, d=.8, techo='blanco', luz='cielo', puerta=True):
    box(x, y, h / 2, w, d, h, c, .05); box(x, y, h + .05, w + .1, d + .1, .12, techo, .04); a = w / cols; b0 = .62 if puerta else .15; b = (h - b0 - .1) / filas
    for i in range(cols):
        for j in range(filas): box(x - w / 2 + a * (i + .5), y - d / 2 - .01, b0 + b * (j + .5), a * .56, .06, b * .56, luz, .02)
    for j in range(filas):
        for k in (-.22, .22): box(x - w / 2 - .01, y + k * d / .8, b0 + b * (j + .5), .06, .22, b * .56, luz, .02)
    if puerta: box(x, y - d / 2 - .02, .26, min(.42, w * .4), .08, .52, 'oscuro', .03)
def llanta(x, y, z, r=.27, g=.2): cyl(x, y, z, r, g, 'oscuro', 'y', b=.07); cyl(x, y - g * .42, z, r * .5, .06, 'gris', 'y', b=.02)
def carro(c='rojo', x=0, y=0, e=1, z=0):
    with en(x, y, z, e=e):
        box(0, 0, .5, 2.3, .98, .46, c, .18); placa([(-.75, 0), (-.5, .52), (.42, .52), (.82, 0)], .84, c, 0, 0, .68, b=.09)
        placa([(-.58, .05), (-.4, .42), (-.06, .42), (-.06, .05)], .9, 'cielo', 0, 0, .7, b=.02); placa([(.04, .05), (.04, .42), (.36, .42), (.62, .05)], .9, 'cielo', 0, 0, .7, b=.02)
        [llanta(k * .7, j * .43, .27, .28, .2) for k in (-1, 1) for j in (-1, 1)]; [sph(-1.13, j * .3, .55, .09, 'sol') for j in (-1, 1)]; [box(1.13, j * .3, .55, .07, .2, .12, '#a51d10', .03) for j in (-1, 1)]; box(-1.13, 0, .38, .08, .5, .12, 'gris', .03)
def camion(c='azul', caja='blanco'):
    box(.42, 0, .98, 1.75, 1.05, 1.28, caja, .08); box(-.9, 0, .72, .78, .98, .92, c, .14); box(-1.02, 0, .95, .58, 1.0, .34, 'cielo', .06); box(-.1, 0, .27, 2.4, .8, .16, 'oscuro', .05); box(-1.28, 0, .36, .1, .9, .18, 'gris', .04)
    [llanta(k, j * .43, .27, .28, .2) for k in (-.85, .35, .95) for j in (-1, 1)]
def carton(x=0, y=0, z=0, w=1, h=.8, d=.9, c='carton', cinta='crema', rz=0):
    with en(x, y, z, rz=rz): box(0, 0, h / 2, w, d, h, c, .035); box(0, 0, h / 2, w * .2, d + .02, h + .02, cinta, .015)
def lupa(x, y, z, R=.5, rot=(0, 0, 0), c='azul'):
    with en(x, y, z, *rot): cyl(0, 0, 0, R, .05, 'vidrio', 'y', b=.02); tor(0, 0, 0, R, .085, 'acero', 'y'); tubo([(R * .74, 0, -R * .74), (R * .95, 0, -R * .95)], .08, 'acero', suave=False); tubo([(R * .98, 0, -R * .98), (R * 1.75, 0, -R * 1.75)], .125, c, suave=False)
def bandera(x, y, z, h, c='rojo', w=.7): cyl(x, y, z + h / 2, .045, h, 'gris'); sph(x, y, z + h, .075, 'sol'); placa([(0, 0), (w, .02), (w * .82, .22), (w, .46), (0, .48)], .07, c, x + .03, y, z + h - .56, b=.02)
def reloj(x, y, z, R=.8, c='rojo', h=(-.25, .3), m=(.32, .32)):
    cyl(x, y, z, R, .24, c, 'y', b=.09); cyl(x, y - .1, z, R * .82, .1, 'blanco', 'y', b=.02)
    for i in range(12): a = math.pi * i / 6; box(x + R * .68 * math.sin(a), y - .155, z + R * .68 * math.cos(a), .05 * R * 1.3, .03, (.17 if i % 3 == 0 else .09) * R, 'oscuro', .01, (0, math.degrees(a), 0))
    tubo([(x, y - .19, z), (x + h[0] * R / .8, y - .19, z + h[1] * R / .8)], .05 * R / .8, 'oscuro', suave=False); tubo([(x, y - .19, z), (x + m[0] * R / .8, y - .19, z + m[1] * R / .8)], .036 * R / .8, 'azul', suave=False); sph(x, y - .19, z, .075 * R / .8, 'rojo')
def globo(x, y, z, w, h, c, cola=-1, g=.2): placa(redondo(w, h, h * .32), g, c, x, y, z, b=.06); placa([(0, 0), (.36, 0), (.06 if cola < 0 else .3, -.34)], g, c, x + cola * w * .24 - .18, y, z - h / 2 + .06, b=.05)
def escudo(s): return [(0, s), (.42 * s, .86 * s), (.82 * s, .8 * s)] + [(.82 * s * math.cos(t) , -.1 * s - 1.0 * s * math.sin(t) * .95) for t in [1.45 * i / 14 for i in range(15)]] + [(0, -1.1 * s)] + [(-.82 * s * math.cos(t), -.1 * s - 1.0 * s * math.sin(t) * .95) for t in [1.45 * (14 - i) / 14 for i in range(15)]] + [(-.82 * s, .8 * s), (-.42 * s, .86 * s)]
def arbol(x, y, e=1, c='verde', z=0):
    with en(x, y, z, e=e): cyl(0, 0, .4, .15, .85, 'madera', r2=.11); [sph(*p, c) for p in ((0, 0, 1.35, .55), (-.42, -.05, 1.08, .4), (.42, -.05, 1.08, .4), (0, -.25, 1.0, .4), (.12, .05, 1.72, .36))]
def bombilla(x, y, z, e=1):
    with en(x, y, z, e=e): sph(0, 0, .95, .56, 'luz-sol'); cyl(0, 0, .42, .26, .34, 'sol', r2=.42, b=.02); [cyl(0, 0, .22 - i * .11, .25 - .02 * i, .1, 'acero', b=.04) for i in range(3)]; sph(0, 0, -.06, .13, 'oscuro')

def escena(lado, muestras):
    s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.samples = muestras; s.cycles.use_denoising = True; s.cycles.use_adaptive_sampling = True; s.cycles.adaptive_threshold = .04; s.cycles.adaptive_min_samples = 16; s.cycles.device = 'CPU'; s.cycles.max_bounces = 5
    s.render.film_transparent = True; s.render.resolution_x = s.render.resolution_y = lado; s.view_settings.view_transform = 'Standard'; s.render.image_settings.file_format = 'PNG'; s.render.image_settings.color_mode = 'RGBA'
    s.render.use_persistent_data = False
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; w.node_tree.nodes['Background'].inputs[0].default_value = (1, .97, .93, 1); w.node_tree.nodes['Background'].inputs[1].default_value = .62
def limpia():
    for o in list(bpy.data.objects): bpy.data.objects.remove(o, do_unlink=True)
    for d in (bpy.data.meshes, bpy.data.curves, bpy.data.lights, bpy.data.cameras):
        for x in list(d): d.remove(x)
def render(ruta, az=-24, el=20, piso=True, fija=None):
    """fija: un diccionario que guarda el encuadre del primer cuadro, para que una animación no tiemble."""
    s = bpy.context.scene; bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); P = []
    for o in bpy.context.collection.objects:
        e = o.evaluated_get(dg); P += [o.matrix_world @ v.co for v in (e.data if o.type == 'MESH' else e.to_mesh()).vertices]
    a, b = math.radians(az), math.radians(el); d = Vector((math.sin(a) * math.cos(b), -math.cos(a) * math.cos(b), math.sin(b))); q = d.to_track_quat('Z', 'Y'); R = q.to_matrix(); ux, uy = R.col[0], R.col[1]
    X = [p @ ux for p in P]; Y = [p @ uy for p in P]; cx, cy = (min(X) + max(X)) / 2, (min(Y) + max(Y)) / 2; t = max(max(X) - min(X), max(Y) - min(Y)); f = t / 2.2; base = min(p.z for p in P)
    m = sum((p @ d for p in P)) / len(P)
    if fija is not None: cx, cy, t, f, base, m = fija.setdefault('e', (cx, cy, t * 1.06, f, 0, m))
    c = ux * cx + uy * cy + d * m
    k = bpy.data.cameras.new('c'); k.type = 'ORTHO'; k.ortho_scale = t * 1.13; k.clip_end = 200; o = bpy.data.objects.new('c', k); o.location = c + d * 30; o.rotation_euler = q.to_euler(); s.collection.objects.link(o); s.camera = o
    for (x, y, z), fuerza, tam in (((-3.6, -4.2, 6.2), 430, 3), ((5, -3.5, 2.5), 110, 5), ((1, 5, 5), 210, 4)):
        l = bpy.data.lights.new('l', 'AREA'); l.energy = fuerza * f * f; l.size = tam * f; o = bpy.data.objects.new('l', l); o.location = c + Vector((x, y, z)) * f; o.rotation_euler = (Vector((x, y, z))).to_track_quat('Z', 'Y').to_euler(); s.collection.objects.link(o)
    if piso:
        bpy.ops.mesh.primitive_plane_add(size=60, location=(0, 0, base - .001)); bpy.context.object.is_shadow_catcher = True
    s.render.filepath = ruta; bpy.ops.render.render(write_still=True)
