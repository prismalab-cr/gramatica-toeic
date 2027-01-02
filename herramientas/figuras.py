"""Las 144 figuras del vocabulario, modeladas para esta página.
python3 herramientas/figuras.py carpeta [lado] [muestras] [parte/total] [palabras...]"""
import os, sys, math; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from base3d import *
F = {}
def f(fn): F[fn.__name__.rstrip('_')] = fn; return fn
def vista(az=-24, el=20, piso=True):
    def d(fn): fn.v = (az, el, piso); return fn
    return d
S = dict(suave=False)
def lineas(x, y, z, n, w, c='gris', p=.2, h=.07):
    for i in range(n): box(x - (w * .15 if i == n - 1 else 0), y, z - i * p, w * (.7 if i == n - 1 else 1), .04, h, c, .015)
def mano(x, y, z, c='azul', piel='piel', lado=1, rz=0):
    """Mano que apunta hacia el lado indicado, con manga."""
    with en(x, y, z, rz=rz):
        cyl(-.62 * lado, 0, 0, .24, .5, c, 'x', b=.06); cyl(-.35 * lado, 0, 0, .27, .12, 'blanco', 'x'); box(.02 * lado, 0, 0, .62, .3, .46, piel, .13)
        for i in range(4): tubo([(.25 * lado, -.02, .16 - i * .11), (.62 * lado, -.02, .15 - i * .1)], .065, piel, **S)
        tubo([(-.05 * lado, -.1, .2), (.14 * lado, -.13, .42)], .075, piel, **S)

def avion_plano(x, y, z, e, c, rz=-45, g=.05):
    """Avión visto desde arriba, como símbolo plano. Mide 2 * e de largo."""
    m = [(0, 1), (.13, .8), (.15, .32), (.95, -.22), (.95, -.42), (.15, -.16), (.11, -.62), (.38, -.84), (.38, -1), (0, -.88)]
    placa([(a * e, b * e) for a, b in m + [(-a, b) for a, b in m[-2:0:-1]]], g, c, x, y, z, rot=(0, -rz, 0), b=.01)

# Las figuras se usan para preguntar "¿Cómo se dice?": ninguna lleva escrita su propia palabra.
def casco():
    """Casco de obra: media esfera, visera y tres nervios."""
    n, k = 40, 14; v = [(math.cos(6.2832 * i / n) * math.cos(1.5 * j / k), 1.18 * math.sin(6.2832 * i / n) * math.cos(1.5 * j / k), 1.02 * math.sin(1.5 * j / k)) for j in range(k + 1) for i in range(n)]
    o = malla(v, [(j * n + i, j * n + (i + 1) % n, (j + 1) * n + (i + 1) % n, (j + 1) * n + i) for j in range(k) for i in range(n)] + [tuple(k * n + i for i in range(n))]); pon(liso(o), 'sol')
    placa([(1.12 * math.cos(6.2832 * i / 48), 1.3 * math.sin(6.2832 * i / 48) - (.28 if math.sin(6.2832 * i / 48) < 0 else 0) * abs(math.sin(6.2832 * i / 48))) for i in range(48)], .12, 'sol', 0, 0, .02, b=.05, acostada=True)
    for x in (-.4, 0, .4): r = math.sqrt(1 - x * x); tubo([(x, -1.12 * r * math.cos(a), 1.02 * r * math.sin(a) + .02) for a in [.35 + 2.44 * i / 12 for i in range(13)]], .085, '#e8a200')
    placa(escudo(.24), .1, 'azul', 0, -1.12, .5, rot=(-22, 0, 0), b=.02)

# ---------- A0 ----------
@f
def house():
    box(0, 0, .65, 1.9, 1.5, 1.3, 'crema'); placa([(-1.25, 0), (0, 1.0), (1.25, 0)], 1.8, 'rojo', 0, 0, 1.25, b=.06); box(.6, .2, 2.0, .28, .28, .7, 'naranja')
    box(-.42, -.78, .45, .5, .1, .9, 'azul', .04); sph(-.26, -.86, .45, .05, 'sol'); box(.45, -.77, .72, .55, .08, .5, 'cielo', .03); box(.45, -.82, .72, .05, .04, .5, 'blanco', .01); box(.45, -.82, .72, .55, .04, .05, 'blanco', .01)
    cyl(0, 0, -.06, 1.75, .12, 'lima')
@f
def door():
    for x in (-.72, .72): box(x, 0, 1.25, .18, .34, 2.6, 'blanco', .04)
    box(0, 0, 2.55, 1.62, .34, .18, 'blanco', .04); box(0, .1, 1.22, 1.3, .04, 2.44, 'oscuro', .01); box(0, 0, -.05, 1.9, .8, .1, 'gris')
    with en(-.63, -.12, 0, rz=-38):
        box(.62, 0, 1.22, 1.24, .13, 2.4, 'rojo', .04); [box(.62, -.07, z, .85, .05, h, '#c42a1d', .03) for z, h in ((1.8, .85), (.65, .8))]; sph(1.08, -.15, 1.2, .1, 'sol')
@f
def window():
    box(0, .02, 0, 1.9, .06, 1.9, 'cielo', .02); sph(.4, .0, .4, .22, 'sol', (1, .3, 1)); [sph(-.45 + i * .2, -.02, -.35 + .06 * (i % 2), .2, 'blanco', (1, .3, .8)) for i in range(3)]
    for a, b, c, d in ((-1, 0, .18, 2.18), (1, 0, .18, 2.18), (0, 0, .1, 2), (0, 1, 2.18, .18), (0, -1, 2.18, .18), (0, 0, 2, .1)): box(a, -.06, b, c, .22, d, 'madera', .03)
    box(0, -.24, -1.15, 2.5, .6, .13, 'madera', .04); [placa([(0, 0), (.0, 2.2), (k * -.62, 2.2), (k * -.18, .1)], .1, 'rojo', k * 1.15, -.36, -1.02, b=.03) for k in (-1, 1)]; tubo([(-1.4, -.38, 1.22), (1.4, -.38, 1.22)], .05, 'sol', **S)
@f
def chair():
    box(0, 0, .9, 1.15, 1.1, .16, 'rojo', .06); [box(x, y, .42, .14, .14, .85, 'madera', .03) for x in (-.48, .48) for y in (-.45, .45)]; [box(x, .47, 1.55, .14, .14, 1.3, 'madera', .03) for x in (-.48, .48)]
    [box(0, .47, z, .9, .1, .22, 'madera', .04) for z in (1.4, 1.75, 2.1)]
@f
def bed():
    box(0, 0, .35, 2.7, 1.7, .3, 'madera'); box(0, 0, .62, 2.6, 1.6, .3, 'blanco', .12); box(.35, 0, .68, 1.95, 1.68, .3, 'azul', .13); box(-.55, 0, .8, .28, 1.7, .12, 'cielo', .05); box(-1.0, 0, .86, .5, 1.1, .24, 'blanco', .11)
    box(-1.36, 0, .85, .14, 1.75, 1.4, 'madera', .06); box(1.36, 0, .5, .14, 1.75, .8, 'madera', .06)
house.v = (-24, 18, True); bed.v = (-35, 28, True)
@f
def key():
    with en(rx=0, ry=-35):
        tor(-.85, 0, 0, .48, .15, 'sol', 'y'); box(.45, 0, 0, 1.9, .2, .22, 'sol', .06); box(1.15, 0, -.24, .17, .2, .36, 'sol', .04); box(.8, 0, -.2, .17, .2, .28, 'sol', .04)
@f
def clock(): reloj(0, 0, 0, 1.1, 'rojo', (-.28, .3), (.0, .55))
@f
def phone():
    with en(ry=8): box(0, 0, 0, 1.15, .16, 2.2, 'oscuro', .09); box(0, -.075, 0, 1.0, .04, 1.95, 'cielo', .03); box(0, -.1, .86, .3, .03, .07, 'oscuro', .02); [box(-.3 + .3 * (i % 3), -.105, .5 - .32 * (i // 3), .22, .04, .22, c, .05) for i, c in enumerate(('rojo', 'sol', 'verde', 'morado', 'naranja', 'azul'))]; cyl(0, -.1, -.6, .24, .05, 'verde', 'y'); tubo([(-.1, -.15, -.52), (-.07, -.15, -.66), (.1, -.15, -.7)], .035, 'blanco')
clock.v = key.v = phone.v = (-18, 10, False)
@f
def bread():
    box(.25, 0, .5, 2.0, .95, .85, '#c9803a', .22); box(.25, 0, .93, 2.06, 1.03, .36, '#a85f24', .17); [box(-.35 + .5 * i, -.0, 1.09, .08, .7, .06, 'crema', .02) for i in range(3)]
    with en(-1.25, -.25, 0, rz=-12, ry=-9): placa(redondo(.95, .72, .2, 0, .42) , .2, '#a85f24', b=.05, rot=(0, 0, 90)); placa(redondo(.8, .58, .16, 0, .42), .23, 'crema', b=.03, rot=(0, 0, 90))
bread.v = (-38, 24, True)
@f
def milk():
    box(-.45, 0, .8, .95, .95, 1.6, 'blanco', .04); placa([(-.48, 0), (0, .5), (.48, 0)], .95, 'azul', -.45, 0, 1.6, b=.02); box(-.45, 0, 2.15, .95, .1, .22, 'azul', .02); box(-.45, -.48, .5, .97, .03, .55, 'azul', .01); 
    with en(-.45, -.52, .5, e=.62): # cara de vaca en la etiqueta
        [sph(k * .42, 0, .14, .17, 'oscuro', (1.25, .35, .7), (0, k * 18, 0)) for k in (-1, 1)]; [sph(k * .2, 0, .36, .09, 'crema', (.7, .5, 1.3)) for k in (-1, 1)]; sph(0, 0, .04, .34, 'blanco', (.95, .35, 1.05)); sph(.15, -.06, .16, .15, 'oscuro', (.9, .5, 1.1)); sph(0, -.09, -.17, .24, 'rosa', (1.15, .4, .72)); [sph(k * .1, -.19, -.16, .035, 'oscuro') for k in (-1, 1)]; sph(-.14, -.13, .13, .045, 'oscuro'); sph(.14, -.15, .13, .045, 'blanco')
    cyl(.75, -.35, .5, .36, 1.0, 'vidrio', r2=.42, b=.03); cyl(.75, -.35, .42, .33, .78, 'blanco', r2=.38, b=.03)
@f
def egg(): sph(-.45, 0, .72, .56, '#f7dfc0', (1, 1, 1.28)); cyl(.75, -.3, .06, .74, .08, 'blanco', b=.04); sph(.75, -.3, .12, .3, 'sol', (1, 1, .75)); tor(-.45, 0, .16, .34, .12, 'azul')
@f
def apple():
    sph(-.22, 0, .8, .74, 'rojo', (.95, .95, 1)); sph(.22, 0, .8, .74, 'rojo', (.95, .95, 1)); tubo([(0, 0, 1.4), (.03, 0, 1.65), (.14, 0, 1.85)], .06, 'cafe'); placa([(0, 0), (.2, .22), (.55, .28), (.72, .2), (.5, .0), (.22, -.06)], .08, 'verde', .1, 0, 1.6, b=.03)
@f
def coffee():
    cyl(0, 0, .1, 1.05, .1, 'blanco', r2=1.15); cyl(0, 0, .62, .5, .95, 'rojo', r2=.7, b=.06); cyl(0, 0, 1.08, .61, .06, 'cafe', b=.02); tor(.78, 0, .68, .28, .09, 'rojo', 'y'); [tubo([(x, 0, 1.3), (x + .12, 0, 1.5), (x - .1, 0, 1.72), (x + .05, 0, 1.95)], .05, 'blanco') for x in (-.28, .02, .3)]
@f
def rice():
    import random; q = random.Random(3); cyl(0, 0, .45, .5, .85, 'azul', r2=1.05, b=.05); cyl(0, 0, .04, .5, .12, 'azul'); sph(0, 0, .86, .96, 'blanco', (1, 1, .55))
    for i in range(170):
        a, b = q.random() * 6.28, q.random() ** .5 * .93; h = .86 + .53 * math.sqrt(max(0, 1 - (b / .96) ** 2)); sph(b * math.cos(a), b * math.sin(a), h, .075, 'blanco' if i % 3 else 'crema', (1.7, .75, .75), (q.random() * 50, q.random() * 50, q.random() * 180))
    for y in (-.1, .12): tubo([(-.3, y - .1, 1.3), (1.6, y + .35, 2.1)], .045, 'rojo', **S)
rice.v = (-20, 34, True)
@f
def fish():
    sph(0, 0, 0, .85, 'naranja', (1.25, .5, .85)); placa([(0, 0), (.75, .62), (.6, 0), (.75, -.62)], .16, 'rojo', .92, 0, 0, b=.05); placa([(-.45, 0), (-.1, .5), (.5, .3), (.45, 0)], .12, 'rojo', 0, 0, .62, b=.04); placa([(0, .15), (.5, .32), (.45, -.3)], .1, 'rojo', -.1, -.42, -.05, b=.03); sph(-.62, -.33, .18, .16, 'blanco'); sph(-.67, -.46, .19, .085, 'oscuro'); tubo([(-1.02, -.1, -.12), (-.92, -.22, -.18), (-.78, -.3, -.15)], .03, 'cafe'); [sph(-1.35 - .16 * i, 0, .4 + .32 * i, .08 + .03 * i, 'cielo') for i in range(3)]
@f
def water():
    cyl(-.35, 0, .85, .55, 1.7, 'vidrio', r2=.68, b=.04); cyl(-.35, 0, .65, .52, 1.2, '#3aa0ff', r2=.61, b=.03); [box(x, y, 1.2, .3, .3, .3, 'cielo', .05, (20, r, r)) for x, y, r in ((-.5, -.1, 20), (-.15, .1, 50))]
    placa([(0, .85)] + arco(0, 0, .45, 25, -205, 24), .28, '#1f8bff', .95, -.2, .5, b=.12)
fish.v = (-20, 12, False)
@f
def car(): carro('rojo')
@f
def bus():
    box(0, 0, .98, 3.0, 1.05, 1.35, 'sol', .14); [box(-1.0 + i * .52, -.53, 1.22, .42, .05, .5, 'cielo', .04) for i in range(4)]; box(1.12, -.53, .9, .42, .05, 1.1, 'cielo', .04); box(-1.5, 0, 1.2, .06, .85, .6, 'cielo', .04); box(0, -.53, .72, 3.02, .04, .1, 'oscuro', .01); [llanta(x, y, .32, .32, .2) for x in (-.9, .85) for y in (-.45, .45)]; [sph(-1.5, y, .62, .09, 'blanco') for y in (-.35, .35)]; box(-1.42, 0, 1.68, .3, .7, .16, 'oscuro', .04); box(0, -.53, .52, 3.02, .04, .07, 'blanco', .01)
car.v = bus.v = (-38, 20, True)
def perro(paso=None):
    """El perro mira a la izquierda. paso: de 0 a 1 dentro de un ciclo al caminar, o None si está quieto."""
    c = '#c98545'; o = 'cafe'; t = 0 if paso is None else 2 * math.pi * paso; anda = paso is not None
    b = .03 * math.cos(2 * t) if anda else 0 # el cuerpo sube y baja dos veces por ciclo
    sph(.35, .1, .62 + b, .5, c, (1.25, .85, .95))
    for x, y, fase in ((0, -.18, 0), (0, .35, .5), (.75, -.18, .5), (.75, .35, 0)): # las patas van en diagonal, como al trotar
        g = .5 * math.sin(t + 2 * math.pi * fase) if anda else 0; sube = .09 * max(0, math.cos(t + 2 * math.pi * fase)) if anda else 0
        px, pz = x - .5 * math.sin(g), .5 - .5 * math.cos(g) + sube
        tubo([(x, y, .5 + b), (px, y, pz + .06)], .13, c, **S); sph(px - .02, y - .06, pz + .06, .15, 'blanco', (1.1, 1.2, .6))
    m = .16 * math.sin(2 * t) if anda else 0
    tubo([(.95, .1, .85 + b), (1.25, .1 + m * .5, 1.05 + b), (1.25, .1 + m, 1.35 + b)], .09, c)
    z = b * .6; hx, hy, hz = -.35, -.05, 1.25 + z; sph(hx, hy, hz, .5, c); sph(-.62, -.3, 1.1 + z, .26, 'blanco', (1.1, 1, .8)); sph(-.82, -.42, 1.2 + z, .1, 'oscuro')
    for k in (-1, 1): # los dos ojos sobre la cara, a cada lado del hocico
        a = math.radians(223 + 31 * k); r = .47; e = math.radians(24); x, y, w = r * math.cos(a) * math.cos(e), r * math.sin(a) * math.cos(e), r * math.sin(e)
        sph(hx + x, hy + y, hz + w, .078, 'oscuro'); sph(hx + x * 1.15 - .015, hy + y * 1.15, hz + w * 1.15 + .02, .022, 'blanco')
    [sph(x, y, 1.18 + z, .2, o, (.6, .8, 1.7), (0, r, 0)) for x, y, r in ((-.72, .18, 12), (.06, -.18, -14))]; tor(-.22, 0, .86 + z, .36, .07, 'rojo'); cyl(-.45, -.32, .74 + z, .09, .05, 'sol', 'y'); sph(-.66, -.52, .97 + z, .09, 'rosa', (.8, .5, 1.2))
@f
def dog(): perro()
@f
def cat():
    c = 'gris'; g = '#6d7690'
    sph(.1, .1, .6, .5, g, (.95, .85, 1.15)); [sph(x, -.3, .1, .16, 'blanco', (1, 1.3, .7)) for x in (-.15, .32)]; tubo([(.5, .3, .2), (1.0, .2, .2), (1.15, .1, .6), (.95, .1, .95)], .09, g); sph(.08, -.05, 1.4, .5, g, (1.1, .9, .92))
    [cyl(.08 + k * .34, -.02, 1.88, .2, .36, g, r2=.01, rot=(0, k * 14, 0)) for k in (-1, 1)]; [cyl(.08 + k * .34, -.09, 1.86, .12, .26, 'rosa', r2=.01, rot=(0, k * 14, 0)) for k in (-1, 1)]
    [sph(.08 + k * .2, -.42, 1.46, .1, 'sol') for k in (-1, 1)]; [sph(.08 + k * .2, -.5, 1.46, .05, 'oscuro', (.6, 1, 1.4)) for k in (-1, 1)]; sph(.08, -.45, 1.26, .16, 'blanco', (1.2, .7, .75)); sph(.08, -.57, 1.33, .05, 'rosa')
    [tubo([(.08 + k * .16, -.52, 1.27 + j), (.08 + k * .68, -.5, 1.3 + j * 2.4)], .014, 'oscuro', **S) for k in (-1, 1) for j in (-.03, .03)]
@f
def school():
    box(0, 0, .6, 3.0, 1, 1.2, 'naranja', .04); box(0, 0, 1.25, 3.1, 1.1, .12, 'blanco'); box(0, -.1, .95, .95, 1.1, 1.9, 'crema', .04); placa([(-.65, 0), (0, .55), (.65, 0)], 1.25, 'rojo', 0, -.1, 1.88, b=.04); cyl(0, -.68, 1.55, .24, .08, 'blanco', 'y'); tubo([(0, -.74, 1.55), (0, -.74, 1.68)], .025, 'oscuro', **S); tubo([(0, -.74, 1.55), (.1, -.74, 1.55)], .025, 'oscuro', **S)
    [box(k * .13, -.67, .4, .24, .06, .75, 'azul', .02) for k in (-1, 1)]; [box(x, -.51, .68, .36, .05, .48, 'cielo', .02) for x in (-1.2, -.72, .72, 1.2)]; bandera(0, -.1, 2.4, .85, 'verde', .5); box(0, -.7, 1.08, .95, .05, .24, 'oscuro', .02); txt('ABC', 0, -.75, 1.08, .24, 'blanco')
@f
def hospital():
    box(0, 0, .95, 2.4, 1, 1.9, 'blanco', .05); box(0, 0, 1.95, 2.5, 1.1, .12, 'turquesa'); box(0, -.05, 2.35, .9, .5, .75, 'rojo', .06); mas(0, -.34, 2.35, .52, 'blanco'); [box(x, -.51, z, .42, .05, .36, 'cielo', .02) for x in (-.8, -.0, .8) for z in (1.05, 1.55) ]; [box(x, -.51, .45, .42, .05, .4, 'cielo', .02) for x in (-.8, .8)]; box(0, -.53, .36, .6, .06, .7, 'turquesa', .02); box(0, -.75, .8, .95, .6, .1, 'rojo', .03)
school.v = hospital.v = (-22, 18, True)
@f
def tree(): arbol(0, 0, 1.2); cyl(0, 0, -.02, .8, .08, 'lima')
@f
def shoe():
    placa([(-1.25, 0), (-1.3, .3), (-1.0, .52), (-.35, .68), (.05, 1.15), (.4, 1.2), (.75, 1.1), (1.05, 1.25), (1.15, .5), (1.12, 0)], .85, 'azul', 0, 0, .22, b=.2); box(-.08, 0, .16, 2.55, .95, .26, 'blanco', .12); [tubo([(-.62 + i * .22, -.36, .82 + i * .16), (-.42 + i * .22, .3, .9 + i * .16)], .05, 'blanco', **S) for i in range(4)]; placa([(0, 0), (.9, .32), (.95, .5), (.1, .2)], .06, 'sol', -.2, -.44, .45, b=.02); cyl(.55, 0, 1.38, .36, .12, 'oscuro', b=.02)
shoe.v = (-30, 28, True)

# ---------- A1 ----------
@f
def luggage():
    box(-.2, 0, .95, 1.3, .7, 1.7, 'morado', .15); [box(-.2 + x, -.35, .95, .08, .05, 1.35, '#5433c4', .02) for x in (-.35, 0, .35)]; [tubo([(-.2 + x, .1, 1.8), (-.2 + x, .1, 2.45)], .045, 'gris', **S) for x in (-.3, .3)]; tubo([(-.52, .1, 2.45), (.12, .1, 2.45)], .07, 'oscuro', **S); [llanta(-.2 + x, y, .08, .11, .1) for x in (-.5, .5) for y in (-.2, .2)]
    box(1.05, -.25, .5, .95, .6, .85, 'naranja', .15); tubo([(.8, -.25, .92), (.85, -.25, 1.2), (1.25, -.25, 1.2), (1.3, -.25, .92)], .06, 'cafe'); box(1.05, -.56, .45, .5, .06, .35, '#c9640c', .03)
@f
def passport():
    with en(ry=7): # pasaporte de Costa Rica: avión dorado y la bandera
        box(.05, .1, 0, 1.6, .06, 2.15, 'blanco', .03); box(0, 0, 0, 1.65, .16, 2.25, '#1b3f9e', .06); txt('COSTA RICA', 0, -.1, .84, .22, 'oro')
        tor(0, -.1, .14, .5, .03, 'oro', 'y'); avion_plano(0, -.11, .14, .39, 'oro')
        box(0, -.085, -.74, .88, .04, .54, 'oro', .02); z = -.5
        for c, h in (('#1f56e0', .08), ('blanco', .08), ('rojo', .16), ('blanco', .08), ('#1f56e0', .08)): box(0, -.105, z - h / 2, .82, .04, h, c, .004); z -= h
@f
def map_():
    for i, c in enumerate(('#bfe8a8', '#d9f0c4', '#bfe8a8')):
        with en(-.86 + .86 * i, 0, 0, rz=(-18 if i % 2 else 18)): box(0, 0, 0, .92, .05, 1.75, c, .015)
    tubo([(-1.2, -.25, .4), (-.6, -.12, .15), (.0, -.15, .5), (.5, -.15, .1), (1.2, -.28, .2)], .06, '#3aa0ff'); [box(-1.0 + .37 * i, -.17 - .1 * abs(i % 2 - .5), -.55 + .06 * i, .18, .04, .07, 'rojo', .01) for i in range(4)]
    cyl(.72, -.35, .32, .02, .62, 'rojo', r2=.27, b=.01); sph(.72, -.35, .72, .3, 'rojo'); sph(.72, -.6, .74, .11, 'blanco')
@f
def airplane():
    with en(ry=16):
        cyl(0, 0, 0, .34, 2.2, 'blanco', 'x', b=.05); sph(-1.1, 0, 0, .34, 'blanco', (1.7, 1, 1)); cyl(1.45, 0, .06, .34, .75, 'blanco', 'x', r2=.12); placa([(-.35, 0), (.35, 0), (1.0, 1.7), (.6, 1.7)], .1, 'azul', 0, -.2, -.1, rot=(90, 0, 0), b=.04, acostada=False) if False else None
        for k in (-1, 1): malla_ala(k)
        placa([(1.2, .15), (1.75, .15), (1.95, 1.05), (1.65, 1.05)], .1, 'rojo', b=.04); box(-1.35, 0, .16, .3, .5, .14, 'cielo', .05); [cyl(-.75 + .3 * i, -.33, .08, .07, .05, 'cielo', 'y', b=.01) for i in range(6)]; [cyl(.0, k * .9, -.28, .16, .5, 'gris', 'x') for k in (-1, 1)]
def malla_ala(k):
    d = [(-.45, .2), (.3, .2), (.95, 1.75), (.6, 1.75)]; t = [(1.35, .1), (1.7, .1), (1.95, .75), (1.7, .75)]
    for p, z in ((d, -.08), (t, .12)):
        q = [(x, y * k) for x, y in p]; q = q if k > 0 else q[::-1]; placa(q, .1, 'azul', 0, 0, z, b=.03, acostada=True)
passport.v = map_.v = (-16, 14, False); airplane.v = (-35, 30, False)
@f
def umbrella():
    n = 8; R = 1.35
    with en(rx=-8, ry=12):
        for i in range(n):
            a0, a1 = 6.283 * i / n, 6.283 * (i + 1) / n; v = []; ff = []; K = 7
            for j in range(K + 1):
                t = 1.45 * j / K
                for q in range(5): a = a0 + (a1 - a0) * q / 4; r = R * math.sin(t) * (1 - .05 * math.sin(math.pi * q / 4) * j / K); v.append((r * math.cos(a), r * math.sin(a), .95 * R * math.cos(t) * .85))
            ff = [(j * 5 + q, (j + 1) * 5 + q, (j + 1) * 5 + q + 1, j * 5 + q + 1) for j in range(K) for q in range(4)]; o = malla(v, ff); m = o.modifiers.new('s', 'SOLIDIFY'); m.thickness = .04; pon(liso(o), 'rojo' if i % 2 else 'blanco', (0, 0, .75))
        tubo([(0, 0, 1.95), (0, 0, -.95)], .05, 'madera', **S); tubo([(0, 0, -.9), (0, 0, -1.2), (.18, 0, -1.35), (.38, 0, -1.2), (.38, 0, -1.05)], .075, 'cafe')
    [sph(x, -.3, z, .1, '#1f8bff', (.8, .8, 1.5)) for x, z in ((-1.5, .3), (-1.15, -.25), (1.35, .1), (1.6, -.45))]
@f
def camera():
    box(0, 0, .75, 2.2, .75, 1.35, 'oscuro', .14); box(0, -.01, .75, 2.22, .77, .62, 'rojo', .03); box(0, 0, 1.52, .75, .6, .35, 'oscuro', .1); cyl(0, -.5, .72, .58, .5, 'gris', 'y'); cyl(0, -.75, .72, .47, .12, 'oscuro', 'y'); sph(0, -.72, .72, .36, '#3a63c9', (1, .4, 1)); sph(-.12, -.88, .84, .07, 'blanco'); cyl(-.78, 0, 1.5, .16, .14, 'sol'); box(.8, -.38, 1.2, .3, .06, .2, 'blanco', .02)
def tren_plano(x, y, z, e):
    """Frente de un tren, como símbolo plano."""
    with en(x, y, z, e=e): placa(redondo(1.1, 1.35, .28), .1, 'blanco', 0, 0, .1, b=.02); box(0, -.06, .3, .8, .06, .45, 'azul', .02); [cyl(k * .3, -.07, -.28, .11, .06, 'sol', 'y', b=.01) for k in (-1, 1)]; [tubo([(k * .25, 0, -.62), (k * .48, 0, -.95)], .06, 'blanco', **S) for k in (-1, 1)]
@f
def ticket():
    m = lambda w: [(-w, .62)] + [(w, .62)] + arco(w, 0, .16, 90, 270, 10) + [(w, -.62), (-w, -.62)] + arco(-w, 0, .16, 270, 450, 10)
    with en(ry=-14): placa(m(1.45), .09, 'rojo', b=.02); [box(.72, -.05, .5 - i * .165, .04, .03, .08, 'blanco', .005) for i in range(7)]; tren_plano(-.92, -.06, .02, .42); [box(x, -.05, z, w, .03, .1, c, .01) for x, z, w, c in ((.04, .27, .95, 'blanco'), (-.08, .03, .7, 'blanco'), (.04, -.27, .95, 'sol'))]; placa(estrella(.23), .05, 'sol', 1.08, -.06, 0, b=.01)
    with en(.15, .2, .28, ry=8): placa(m(1.45), .09, 'azul', b=.02)
@f
def hotel():
    box(0, 0, 1.25, 1.8, 1, 2.5, 'turquesa', .05); box(0, 0, 2.55, 1.95, 1.15, .12, 'blanco'); [box(x, -.51, z, .34, .05, .34, 'luz-sol', .02) for x in (-.55, 0, .55) for z in (1.05, 1.55)]; box(0, -.6, .35, .7, .1, .7, 'cafe', .02); box(0, -.8, .78, 1.15, .7, .12, 'rojo', .03); box(0, -.6, 2.08, 1.65, .16, .5, 'rojo', .05); box(0, -.7, 2.04, .9, .06, .12, 'blanco', .02); box(-.47, -.7, 2.09, .08, .06, .36, 'blanco', .02); box(.45, -.7, 1.98, .08, .06, .18, 'blanco', .02); cyl(-.3, -.7, 2.18, .085, .06, 'blanco', 'y', b=.01); placa(redondo(.6, .16, .06), .06, 'blanco', .13, -.7, 2.16, b=.01); [placa(estrella(.16), .08, 'sol', x, -.4, 2.8, b=.015) for x in (-.4, 0, .4)]; [box(.95, y, z, .05, .2, .3, 'cielo', .01) for y in (-.2, .25) for z in (.9, 1.5, 2.1)]
camera.v = (-22, 16, True); ticket.v = (-14, 10, False); umbrella.v = (-20, 8, False)
@f
def calendar():
    with en(rx=-8):
        box(0, 0, 0, 2.1, .16, 2.0, 'blanco', .06); box(0, -.02, .78, 2.12, .18, .48, 'rojo', .05); [cyl(x, -.06, 1.05, .07, .36, 'gris') for x in (-.6, .6)]
        for i in range(5):
            for j in range(4):
                if i + 5 * j < 19: box(-.76 + .38 * i, -.09, .3 - .34 * j, .24, .05, .2, 'gris', .03)
        tor(0, -.14, -.04, .24, .045, 'rojo', 'y'); box(0, -.095, -.04, .24, .06, .2, 'azul', .03)
@f
def envelope():
    box(0, 0, 0, 2.3, .14, 1.5, 'crema', .04); placa([(-1.13, .73), (0, -.18), (1.13, .73)], .08, '#ffdf94', 0, -.09, 0, b=.02); [tubo([(k * 1.1, -.09, -.7), (k * .25, -.09, .02)], .018, '#d9b35c', **S) for k in (-1, 1)]; cyl(0, -.15, -.06, .2, .07, 'rojo', 'y'); placa(corazon(.09), .04, 'blanco', 0, -.2, -.06, b=.008)
@f
def newspaper():
    with en(ry=6):
        box(.1, .1, -.06, 1.9, .1, 2.35, 'gris', .02); box(0, 0, 0, 1.9, .1, 2.35, 'blanco', .02); box(0, -.055, .98, 1.7, .04, .2, 'oscuro', .01); box(-.25, -.055, .76, 1.2, .04, .1, 'oscuro', .01); box(0, -.05, .62, 1.7, .03, .04, 'oscuro', .005); box(-.42, -.055, .14, .85, .04, .75, 'cielo', .01); placa([(-.4, 0), (-.1, .4), (.08, .18), (.2, .32), (.4, 0)], .04, 'verde', -.42, -.08, -.2, b=.005); sph(-.2, -.07, .35, .09, 'sol', (1, .3, 1))
        lineas(.47, -.055, .46, 5, .72, 'acero', .155, .06); lineas(-.42, -.055, -.4, 5, .8, 'acero', .155, .06); lineas(.47, -.055, -.4, 5, .72, 'acero', .155, .06)
@f
def printer():
    box(0, 0, .55, 2.2, 1.2, .85, '#5b6480', .12); box(0, .1, 1.02, 1.9, .9, .16, 'oscuro', .05); box(0, .35, 1.45, 1.35, .06, .95, 'blanco', .02, (-12, 0, 0)); box(0, -.62, .55, 1.55, .08, .16, 'oscuro', .02)
    with en(0, -.95, .42, rx=10): box(0, 0, 0, 1.35, .95, .05, 'blanco', .015); [box(-.1 * (i == 3), .3 - .17 * i, .035, .95 - .3 * (i == 3), .06, .03, 'azul', .01) for i in range(4)]
    [sph(.65 + .18 * i, -.6, .85, .06, c) for i, c in enumerate(('verde', 'sol', 'rojo'))]
printer.v = (-28, 30, True); calendar.v = envelope.v = newspaper.v = (-16, 10, False)
@f
def briefcase(): box(0, 0, .75, 2.2, .65, 1.45, '#8a4b22', .12); box(0, 0, .95, 2.22, .67, .08, 'cafe', .02); [box(x, -.35, .95, .26, .08, .28, 'oro', .03) for x in (-.6, .6)]; tubo([(-.42, 0, 1.45), (-.4, 0, 1.85), (.4, 0, 1.85), (.42, 0, 1.45)], .075, 'cafe'); [box(k * 1.02, -.01, .22, .2, .68, .3, 'cafe', .04) for k in (-1, 1)]
@f
def badge():
    placa(redondo(1.6, 2.0, .16), .12, 'blanco', b=.04); box(0, -.05, .72, 1.58, .1, .42, 'azul', .02); txt('STAFF', 0, -.12, .72, .3, 'blanco')
    with en(0, -.1, -.3, e=.55): cyl(0, 0, .15, .6, .5, 'rojo', r2=.35, b=.12); sph(0, 0, .85, .42, 'piel'); sph(0, .06, .98, .44, 'cafe', (1.03, 1, .8))
    box(0, -.06, -.55, 1.15, .05, .12, 'oscuro', .02); box(0, -.06, -.78, .8, .05, .08, 'gris', .02); box(0, 0, 1.08, .3, .14, .22, 'gris', .04); [tubo([(0, 0, 1.18), (k * .45, .1, 1.75), (k * .75, .15, 2.35)], .06, 'rojo') for k in (-1, 1)]
@f
def scissors():
    for k in (-1, 1): placa([(-.1, -.15), (.16, -.1), (.1, 1.0), (0, 1.55), (-.12, .8)], .1, 'acero', 0, -.06 * k, 0, rot=(0, k * 17, 0), b=.03); tubo([(-k * .02, -.06 * k, -.1), (-k * .28, -.06 * k, -.5)], .11, 'rojo', **S); tor(-k * .5, -.06 * k, -.92, .36, .11, 'rojo', 'y')
    cyl(0, 0, 0, .1, .34, 'sol', 'y')
@f
def computer():
    box(0, 0, 1.3, 2.4, .14, 1.55, 'oscuro', .07); box(0, -.06, 1.33, 2.2, .05, 1.32, '#2f6bff', .02); lineas(-.4, -.1, 1.7, 4, 1.1, 'blanco', .2, .08); box(.65, -.1, 1.45, .55, .04, .55, 'sol', .04); box(0, .05, .42, .3, .14, .45, 'gris'); box(0, .05, .14, 1.0, .6, .08, 'gris'); box(-.15, -.85, .1, 1.9, .6, .1, 'blanco', .04); [box(-.93 + .195 * i, -1.02 + .17 * j, .17, .15, .12, .05, 'gris', .02) for i in range(9) for j in range(3)]; sph(1.15, -.85, .12, .2, 'blanco', (.75, 1.1, .6))
badge.v = scissors.v = (-14, 8, False)
@f
def medicine():
    cyl(-.45, 0, .75, .58, 1.4, '#ff7a1a', b=.08); cyl(-.45, 0, 1.6, .64, .34, 'blanco'); cyl(-.45, 0, .72, .6, .8, 'blanco', b=.01); mas(-.52, -.6, .74, .48, 'rojo', .1)
    with en(.75, -.45, .2, rz=-35): cyl(-.2, 0, 0, .19, .4, 'rojo', 'x', b=.02); cyl(.2, 0, 0, .19, .4, 'blanco', 'x', b=.02); sph(-.4, 0, 0, .19, 'rojo'); sph(.4, 0, 0, .19, 'blanco')
    cyl(.95, -1.0, .08, .24, .14, 'azul'); cyl(.35, -1.0, .08, .24, .14, 'sol')
@f
def thermometer():
    with en(ry=18): cyl(0, 0, .35, .26, 2.3, 'vidrio', b=.2); sph(0, 0, -.95, .42, 'rojo'); cyl(0, 0, -.05, .11, 1.6, 'rojo', b=.05); [box(.33, -.1, -.3 + .28 * i, .22 if i % 2 else .34, .05, .06, 'oscuro', .01) for i in range(6)]
    tubo([(1.35, 0, 1.0), (1.35, 0, 1.0001)], .01, 'rojo', **S) if False else None
@f
def bandage():
    with en(ry=-35): placa(redondo(2.7, .85, .42), .16, '#eaa66f', b=.05); box(0, -.06, 0, .8, .12, .72, '#fbd9b5', .04); [sph(k * (.72 + .22 * i), -.09, j * .18, .045, '#c57b45') for k in (-1, 1) for i in range(2) for j in (-1, 1)]; [sph(-.2 + .2 * i, -.13, -.2 + .2 * j, .035, '#dc9a65') for i in range(3) for j in range(3)]
@f
def glove():
    with en(ry=-6):
        box(0, 0, -.1, 1.15, .45, 1.1, 'rojo', .2); [tubo([(-.42 + .28 * i, 0, .3), (-.48 + .32 * i, 0, [.95, 1.2, 1.2, 1.0][i])], .17, 'rojo', **S) for i in range(4)]; tubo([(.45, 0, -.2), (.82, 0, .1), (.98, 0, .45)], .18, 'rojo'); box(0, 0, -.82, 1.25, .56, .42, 'blanco', .14); [placa(estrella(.26, 6, .35), .05, 'blanco', -.02, -.24, .05, b=.01)]
@f
def helmet(): casco()
helmet.v = (-28, 14, True); thermometer.v = bandage.v = glove.v = (-16, 8, False)
@f
def ladder():
    with en(rx=-12): [box(x, 0, 1.4, .13, .16, 2.8, 'naranja', .04) for x in (-.5, .5)]; [box(0, -.02, .35 + .42 * i, 1.0, .22, .1, 'gris', .03) for i in range(6)]
    with en(0, 1.15, 0, rx=12): [box(x, 0, 1.4, .1, .12, 2.75, '#c9640c', .03) for x in (-.5, .5)]; [box(0, 0, z, 1.0, .08, .08, '#c9640c', .02) for z in (.6, 1.6)]
    box(0, .57, 2.78, 1.2, .5, .12, 'rojo')
ladder.v = (-38, 14, True)
@f
def toolbox():
    box(0, 0, .5, 2.4, .95, .95, 'rojo', .07); box(0, 0, 1.02, 2.45, 1.0, .1, 'oscuro', .03); [box(x, 0, 1.45, .12, .3, .85, 'rojo', .03) for x in (-1.1, 1.1)]; tubo([(-1.1, 0, 1.8), (1.1, 0, 1.8)], .08, 'oscuro', **S); [box(x, -.5, .8, .24, .08, .28, 'oro', .03) for x in (-.6, .6)]
    with en(-.55, -.1, 1.25, ry=-22): cyl(0, 0, .2, .06, 1.0, 'madera'); box(0, 0, .75, .62, .22, .24, 'acero', .05)
    with en(.5, .05, 1.2, ry=18): cyl(0, 0, .55, .05, .7, 'acero'); cyl(0, 0, 0, .13, .6, 'azul', b=.05)
@f
def basket():
    cyl(0, 0, .55, .8, 1.0, '#c98a45', r2=1.1, b=.05); [tor(0, 0, .15 + .2 * i, .84 + .06 * i, .06, '#a8682b') for i in range(5)]; tor(0, 0, 1.05, 1.08, .1, '#c98a45'); tubo([(-1.05, 0, 1.05), (-.95, 0, 1.9), (0, 0, 2.3), (.95, 0, 1.9), (1.05, 0, 1.05)], .08, '#a8682b'); [sph(*p, .33, c) for *p, c in ((-.4, -.3, 1.15, 'rojo'), (.35, -.35, 1.15, 'verde'), (0, .2, 1.25, 'sol'), (.55, .25, 1.1, 'rojo'), (-.55, .3, 1.1, 'naranja'))]

# ---------- A2 ----------
@f
def receipt():
    z = [(-.65 + .13 * i, -1.35 + (.12 if i % 2 else 0)) for i in range(11)]
    placa(z + [(.65, 1.25), (-.65, 1.25)], .06, 'blanco', b=.01); txt('SHOP', 0, -.05, .98, .32, 'oscuro')
    for i in range(4): box(-.28, -.045, .6 - .24 * i, .52, .03, .08, 'acero', .01); box(.38, -.045, .6 - .24 * i, .25, .03, .08, 'acero', .01)
    box(0, -.045, -.36, 1.05, .03, .03, 'oscuro', .005); txt('TOTAL', -.25, -.05, -.58, .2, 'oscuro'); txt('$25', .38, -.05, -.58, .24, 'rojo'); [box(-.45 + .09 * i, -.045, -.95, .035 + .025 * (i % 3 == 0), .03, .26, 'oscuro', .003) for i in range(11)]
@f
def wallet():
    billete(-.1, .16, 1.15, 1.7, (0, -6, 0)); billete(.15, .08, 1.0, 1.7, (0, 5, 0)); box(0, .2, .65, 2.2, .12, 1.3, 'cafe', .06); box(0, -.08, .6, 2.2, .3, 1.2, '#8a4b22', .1); box(.85, -.26, .62, .65, .12, .42, 'cafe', .05); cyl(.72, -.34, .62, .1, .06, 'oro', 'y'); [tubo([(-1.0, -.24, z), (.45, -.24, z)], .014, 'crema', **S) for z in (.14, 1.06)]
@f
def gift():
    box(0, 0, .6, 1.7, 1.7, 1.2, 'rosa', .05); box(0, 0, 1.3, 1.85, 1.85, .32, 'morado', .05); box(0, 0, .6, .3, 1.74, 1.22, 'sol', .02); box(0, 0, .6, 1.74, .3, 1.22, 'sol', .02); box(0, 0, 1.31, .3, 1.9, .34, 'sol', .02); box(0, 0, 1.31, 1.9, .3, .34, 'sol', .02); [tor(k * .36, 0, 1.78, .27, .09, 'sol', rot=(90, 0, 0)) for k in (-1, 1)]; sph(0, 0, 1.6, .16, 'sol')
gift.v = (-32, 24, True); receipt.v = (-14, 8, False)
@f
def label():
    with en(ry=-22): placa([(-1.0, 0), (-.55, .62), (1.3, .62), (1.3, -.62), (-.55, -.62)], .14, 'sol', b=.04, huecos=[circulo(.13, -.55, 0)[::-1]]); txt('$20', .4, -.09, .12, .55, 'oscuro'); box(.4, -.08, -.32, 1.0, .03, .08, 'oscuro', .01); tubo([(-.55, -.12, 0), (-1.0, -.1, .3), (-1.4, 0, .1), (-1.65, 0, .5), (-1.3, .05, .75)], .035, 'rojo')
@f
def package():
    carton(0, 0, 0, 1.9, 1.35, 1.5); box(.55, -.76, .85, .62, .03, .42, 'blanco', .01); lineas(.55, -.785, .95, 3, .42, 'oscuro', .1, .04); [flecha([(-.65 + .24 * i, -.77, .35), (-.65 + .24 * i, -.77, .75)], .03, 'cafe', 2.6, False) for i in range(2)]
package.v = (-32, 26, True)
@f
def coin(): moneda(-.35, 0, .85, .85, .2, rz=-10, s='1'); cyl(.85, -.45, .1, .62, .17, 'oro'); cyl(.85, -.45, .19, .5, .06, 'sol', b=.01)
@f
def necklace():
    P = [(1.05 * math.cos(t) * (1 if math.sin(t) < 0 else .8), 0, 1.35 * math.sin(t) * (1 if math.sin(t) < 0 else .55)) for t in [math.pi / 2 + 6.283 * i / 34 for i in range(35)]]; [sph(*p, .095, 'oro') for p in P]
    placa(corazon(.42), .22, 'rojo', 0, -.04, -1.72, b=.012, fino=True); tor(0, 0, -1.42, .09, .035, 'oro', 'y')
@f
def dress():
    placa([(-.32, .95), (-.28, 1.3), (-.18, 1.3), (-.15, 1.0), (.15, 1.0), (.18, 1.3), (.28, 1.3), (.32, .95), (.42, .75), (.27, .2), (1.0, -1.15), (.6, -1.28), (.2, -1.2), (-.2, -1.28), (-.6, -1.2), (-1.0, -1.15), (-.27, .2), (-.42, .75)], .4, 'rojo', b=.12); box(0, 0, .2, .66, .46, .13, 'sol', .04); placa([(0, 0), (.2, .13), (.2, -.13)], .07, 'sol', 0, -.25, .2, b=.02); placa([(0, 0), (-.2, .13), (-.2, -.13)], .07, 'sol', 0, -.25, .2, b=.02)
    tubo([(-.6, .05, 1.28), (0, .05, 1.62), (.6, .05, 1.28), (-.6, .05, 1.28)], .035, 'madera', **S); tubo([(0, .05, 1.6), (0, .05, 1.8), (.13, .05, 1.9), (.1, .05, 2.03), (-.08, .05, 2.0)], .03, 'gris')
label.v = necklace.v = dress.v = (-14, 8, False)
@f
def truck(): camion('azul', 'naranja')
truck.v = (-36, 20, True)
@f
def bridge():
    box(0, 0, -.05, 4.2, 2.0, .1, '#3aa0ff', .03); box(0, 0, .85, 4.2, .75, .13, 'oscuro', .02); [box(x, y, 1.0, .14, .14, 2.0, 'rojo', .03) for x in (-1.05, 1.05) for y in (-.42, .42)]; [box(x, 0, 1.9, .14, .9, .12, 'rojo', .03) for x in (-1.05, 1.05)]
    for y in (-.42, .42): tubo([(-2.05, y, .95), (-1.05, y, 1.98)], .035, 'rojo', **S); tubo([(2.05, y, .95), (1.05, y, 1.98)], .035, 'rojo', **S); q = [(-1.05 + 2.1 * i / 12, y, 1.08 + .9 * (2 * i / 12 - 1) ** 2) for i in range(13)]; tubo(q, .035, 'rojo'); [tubo([p, (p[0], y, .9)], .015, 'rojo', **S) for p in q[1:-1:2]]
    carro('sol', -.35, 0, .27, .91); [box(k * 2.0, 0, .35, .35, 1.3, 1.0, 'verde', .1) for k in (-1, 1)]
@f
def ferry():
    box(0, 0, -.12, 4.0, 2.0, .12, '#3aa0ff', .04); placa([(-1.75, .72), (1.6, .72), (1.45, 0), (-1.35, 0)], 1.05, 'azul', b=.08); box(0, 0, .75, 3.1, .95, .08, 'blanco', .02); box(.25, 0, 1.05, 1.9, .8, .5, 'blanco', .06); box(.4, 0, 1.48, 1.2, .65, .38, 'blanco', .05); [box(-.45 + .35 * i, -.41, 1.08, .22, .04, .22, 'cielo', .02) for i in range(5)]; cyl(.65, 0, 1.95, .2, .6, 'rojo'); cyl(.65, 0, 2.2, .21, .12, 'oscuro', b=.02); carro('sol', -1.15, 0, .3, .78); box(0, -.53, .45, 3.0, .04, .08, 'blanco', .01)
bridge.v = ferry.v = (-30, 22, True)
@f
def fuel():
    box(-.2, 0, 1.0, 1.15, .75, 2.0, 'rojo', .1); box(-.2, 0, .06, 1.4, 1.0, .12, 'gris'); box(-.2, -.38, 1.45, .8, .05, .5, 'blanco', .03); txt('$ 40', -.2, -.42, 1.45, .3, 'oscuro'); placa([(0, .36)] + arco(0, 0, .2, 25, -205, 20), .08, 'oscuro', -.2, -.4, .65, b=.02); tubo([(.35, 0, .55), (.8, 0, .4), (.95, 0, 1.0), (.8, -.05, 1.6)], .055, 'oscuro'); box(.68, -.05, 1.62, .2, .16, .5, 'oscuro', .05); tubo([(.68, -.05, 1.8), (1.05, -.05, 1.95), (1.2, -.05, 1.75)], .05, 'gris')
@f
def ambulance():
    box(.4, 0, 1.0, 1.85, 1.05, 1.3, 'blanco', .1); box(-.85, 0, .7, .85, 1.0, .85, 'blanco', .14); box(-1.0, 0, .92, .5, 1.02, .36, 'cielo', .06); box(.0, -.01, .62, 2.6, 1.07, .16, 'rojo', .02); mas(.45, -.56, 1.15, .5, 'rojo', .08); box(-.2, 0, 1.75, .42, .75, .18, 'luz-azul', .06); [llanta(x, y, .3, .3, .2) for x in (-.8, .9) for y in (-.44, .44)]; [sph(-1.27, y, .62, .08, 'sol') for y in (-.3, .3)]
@f
def anchor():
    tor(0, 0, 1.45, .24, .09, 'azul', 'y'); tubo([(0, 0, 1.2), (0, 0, -1.15)], .13, 'azul', **S); tubo([(-.6, 0, .85), (.6, 0, .85)], .1, 'azul', **S); tubo([(-1.15, 0, -.35), (-.95, 0, -1.0), (0, 0, -1.4), (.95, 0, -1.0), (1.15, 0, -.35)], .13, 'azul'); [placa([(-.28, -.1), (0, .42), (.28, -.1)], .16, 'azul', k * 1.15, 0, -.3, rot=(0, k * -8, 0), b=.04) for k in (-1, 1)]; tubo([(.1, -.12, 1.45), (.6, -.2, 1.2), (.35, -.25, .4), (-.4, -.25, -.1), (.2, -.25, -.7), (1.3, -.2, -1.35)], .06, 'crema')
@f
def helicopter():
    sph(-.3, 0, .85, .72, 'verde', (1.25, .85, .9)); sph(-.72, 0, .95, .52, 'cielo', (1, .95, .85)); cyl(1.0, 0, 1.0, .2, 1.7, 'verde', 'x', r2=.1); placa([(1.6, .95), (1.95, .95), (2.1, 1.65), (1.85, 1.65)], .1, 'sol', b=.03); box(1.9, -.15, 1.25, .08, .05, .7, 'oscuro', .02, (0, 30, 0)); cyl(-.3, 0, 1.55, .08, .35, 'gris'); box(-.3, 0, 1.74, 3.4, .18, .05, 'oscuro', .02, (0, 0, 18)); box(-.3, 0, 1.74, .18, 3.0, .05, 'oscuro', .02, (0, 0, 18)); [tubo([(-1.2, y, .12), (-1.05, y, .02), (.6, y, .02)], .05, 'gris', **S) for y in (-.5, .5)]; [tubo([(x, y * .7, .4), (x, y, .02)], .04, 'gris', **S) for x in (-.7, .2) for y in (-.5, .5)]
@f
def seat():
    box(0, 0, .55, 1.4, 1.2, .4, 'azul', .16); box(0, .6, 1.5, 1.4, .38, 1.9, 'azul', .17, (-8, 0, 0)); box(0, .62, 2.55, .85, .32, .45, 'cielo', .13, (-8, 0, 0)); [box(k * .82, .1, .95, .22, 1.05, .2, 'oscuro', .07) for k in (-1, 1)]; [box(k * .82, .4, .6, .16, .2, .6, 'gris', .03) for k in (-1, 1)]; box(0, .2, .2, .9, .6, .35, 'gris'); [box(k * .33, -.1, .78, .55, .16, .06, 'sol', .02) for k in (-1, 1)]; box(0, -.14, .8, .2, .22, .09, 'acero', .02)
ambulance.v = (-36, 20, True); anchor.v = (-16, 8, False); helicopter.v = (-34, 18, True); seat.v = (-32, 20, True)
@f
def battery():
    cyl(-.4, 0, 1.0, .52, 1.95, 'oscuro', b=.06); cyl(-.4, 0, 1.6, .53, .75, 'sol', b=.03); cyl(-.4, 0, 2.03, .2, .18, 'gris'); mas(-.4, -.54, 1.6, .36, 'oscuro', .08); box(-.4, -.54, .5, .3, .06, .1, 'blanco', .02); placa([(.1, .7), (-.35, -.05), (-.02, -.05), (-.12, -.7), (.38, .15), (.05, .15)], .16, 'luz-sol', .85, -.3, 1.0, b=.03)
@f
def flashlight():
    with en(0, 0, .5, rz=20): cyl(.75, 0, 0, .24, 1.5, 'rojo', 'x'); cyl(-.2, 0, 0, .44, .5, 'oscuro', 'x', r2=.26, b=.03); cyl(-.46, 0, 0, .4, .06, 'luz-sol', 'x'); box(.65, 0, .25, .35, .16, .1, 'blanco', .04); cyl(-1.35, 0, 0, .95, 1.6, 'vidrio-sol', 'x', r2=.42, b=.01); cyl(1.5, 0, 0, .27, .12, 'oscuro', 'x')
@f
def lock(): box(0, 0, 0, 1.6, .6, 1.3, 'sol', .15); tubo([(-.5, 0, .5), (-.5, 0, 1.2), (-.3, 0, 1.6), (.3, 0, 1.6), (.5, 0, 1.2), (.5, 0, .5)], .13, 'acero'); cyl(0, -.31, .1, .18, .06, 'oscuro', 'y'); placa([(-.08, 0), (.08, 0), (.15, -.4), (-.15, -.4)], .06, 'oscuro', 0, -.325, .08, b=.01)
@f
def chart():
    box(0, .2, 1.05, 2.6, .1, 2.1, 'blanco', .04); [box(-.85 + .56 * i, 0, .15 + h / 2, .38, .34, h, c, .04) for i, (h, c) in enumerate(((.5, 'azul'), (.95, 'verde'), (.75, 'sol'), (1.5, 'rojo')))]; box(0, 0, .1, 2.6, .55, .1, 'oscuro', .02); box(-1.25, .05, 1.0, .07, .2, 1.8, 'oscuro', .02)
@f
def folder():
    placa([(-1.25, 0), (-1.25, 1.75), (-.4, 1.75), (-.2, 1.5), (1.25, 1.5), (1.25, 0)], .1, '#e8a200', 0, .2, 0, b=.03); hoja(.1, .1, .95, 2.0, 1.6, 3); placa([(-1.25, 0), (-1.25, 1.2), (1.25, 1.2), (1.25, 0)], .1, 'sol', 0, -.12, 0, rot=(14, 0, 0), b=.03)
@f
def hammer():
    with en(ry=32): cyl(0, 0, -.3, .13, 2.3, 'madera', b=.05); cyl(0, 0, -1.05, .17, .8, 'rojo', b=.06); box(.0, 0, .85, .42, .38, .4, 'acero', .06); cyl(-.45, 0, .85, .17, .5, 'acero', 'x'); cyl(-.72, 0, .85, .25, .18, 'acero', 'x'); [placa([(.15, .16), (.6, .12), (1.0, -.2), (.65, -.08), (.15, -.12)], .12, 'acero', 0, y, .85, b=.03) for y in (-.1, .1)]
@f
def bell():
    sph(0, 0, .55, .62, 'oro', (1, 1, 1.05)); cyl(0, 0, .15, .95, .85, 'oro', r2=.62, b=.05); tor(0, 0, -.26, .93, .11, 'oro'); sph(0, 0, -.42, .2, 'naranja'); tor(0, 0, 1.28, .17, .07, 'oro', 'y'); [tubo([(k * 1.25, 0, -.1), (k * 1.45, 0, .3), (k * 1.3, 0, .75)], .05, 'rojo') for k in (-1, 1)]
@f
def clipboard():
    with en(ry=6): box(0, 0, 0, 1.75, .12, 2.4, 'madera', .08); box(0, -.08, -.1, 1.45, .05, 1.95, 'blanco', .02); box(0, -.12, 1.05, .75, .16, .3, 'acero', .06); cyl(0, -.12, 1.25, .16, .14, 'acero', 'y'); [(visto(-.45, -.14, .5 - .45 * i, .26, 'verde', .035), box(.18, -.12, .48 - .45 * i, .75, .04, .09, 'gris', .02)) for i in range(4)]
battery.v = (-18, 12, True); flashlight.v = (-24, 26, True); lock.v = hammer.v = bell.v = clipboard.v = (-16, 8, False); chart.v = (-24, 16, True); folder.v = (-20, 14, True)

# ---------- B1 ----------
@f
def agreement():
    hoja(0, .35, .15, 1.9, 2.2, 5, rot=(-6, 0, 0), arriba='azul'); mano(-.42, -.25, -.2, 'azul', 'piel', 1); mano(.42, -.42, -.2, 'rojo', 'piel2', -1); visto(.95, -.2, 1.0, .5)
@f
def signature():
    hoja(0, 0, 0, 2.4, 1.9, 3); tubo([(-.9, -.06, -.45), (-.7, -.06, -.1), (-.6, -.06, -.55), (-.35, -.06, -.2), (-.25, -.06, -.5), (0, -.06, -.3), (.15, -.06, -.5), (.4, -.06, -.35)], .04, 'azul'); box(-.2, -.05, -.65, 1.6, .03, .03, 'oscuro', .005)
    with en(.45, -.12, -.36, ry=38, rx=16): cyl(0, 0, .12, .01, .25, 'sol', r2=.1, b=.005); cyl(0, 0, .85, .11, 1.25, 'rojo'); cyl(0, 0, 1.55, .12, .2, 'oscuro')
@f
def salary():
    persona(-.75, .1, 'azul', 1.15); mano(1.35, -.1, 1.25, 'oscuro', 'piel2', -1); billete(.52, -.25, 1.38, .95, (0, -10, 0)); billete(.55, -.32, 1.22, .95, (0, 6, 0)); box(.4, -.4, .3, 1.0, .1, .62, 'blanco', .03); txt('PAY', .4, -.47, .42, .26, 'verde'); lineas(.4, -.47, .2, 2, .7, 'gris', .12, .05)
@f
def announcement():
    with en(-.35, 0, .3, ry=-14, rz=12): cyl(.35, 0, 0, .32, 1.1, 'blanco', 'x', r2=.85, b=.03); cyl(.95, 0, 0, .9, .14, 'rojo', 'x'); cyl(-.35, 0, 0, .34, .42, 'rojo', 'x'); tubo([(-.2, 0, -.3), (-.1, 0, -.85)], .13, 'oscuro', **S); cyl(1.0, 0, 0, .7, .05, 'oscuro', 'x')
    [tubo([(1.15 + .28 * i, -.1, .95 - .0 * i + (.12 * i)), (1.4 + .34 * i, -.1, .45), (1.25 + .28 * i, -.1, -.15 - .12 * i)], .065, 'sol') for i in range(3)]
@f
def deadline():
    box(-.35, .1, .05, 2.1, .16, 2.0, 'blanco', .05); box(-.35, .08, .85, 2.12, .18, .42, 'rojo', .04); [cyl(x, .0, 1.1, .06, .3, 'gris') for x in (-.95, .25)]
    [equis(-1.05 + .46 * (i % 4), -.02, .4 - .45 * (i // 4), .28, 'gris', .03) for i in range(7)]; box(-.35 + .67, 0, -.06, .4, .08, .38, 'rojo', .04); reloj(.95, -.35, -.6, .62, 'naranja', (0, .3), (0, .45))
@f
def agenda():
    with en(ry=5):
        box(0, 0, 0, 1.9, .2, 2.4, 'azul', .08); box(.08, -.1, 0, 1.62, .08, 2.2, 'blanco', .03); [tor(-.85, -.08, -.9 + .3 * i, .11, .03, 'gris', rot=(90, 90, 0)) for i in range(7)]; box(.12, -.15, .85, 1.0, .04, .2, 'rojo', .03)
        for i in range(4): cyl(-.45, -.15, .45 - .42 * i, .13, .05, ('sol', 'verde', 'naranja', 'rosa')[i], 'y'); txt(str(i + 1), -.45, -.19, .45 - .42 * i, .2, 'oscuro'); box(.28, -.15, .45 - .42 * i, .95 - .2 * (i % 2), .04, .1, 'acero', .02)
@f
def award():
    cyl(0, 0, .15, .6, .3, 'oscuro'); cyl(0, 0, .38, .42, .18, 'madera'); cyl(0, 0, .72, .13, .55, 'oro', b=.03); cyl(0, 0, 1.45, .3, 1.0, 'oro', r2=.78, b=.06); tor(0, 0, 1.95, .77, .06, 'oro'); [tubo([(k * .68, 0, 1.8), (k * 1.15, 0, 1.8), (k * 1.05, 0, 1.25), (k * .5, 0, 1.15)], .08, 'oro') for k in (-1, 1)]; placa(estrella(.34), .1, 'rojo', 0, -.66, 1.5, rot=(10, 0, 0), b=.03)
@f
def suggestion():
    persona(-.95, 0, 'verde', 1.1, brazo={1: (.22, .35)}); globo(.65, 0, 1.7, 1.7, 1.45, 'blanco', -1); bombilla(.65, -.25, 1.42, .55)
agreement.v = signature.v = agenda.v = (-14, 10, False); announcement.v = deadline.v = (-14, 10, False); suggestion.v = salary.v = (-14, 10, True)
@f
def factory():
    box(0, 0, .55, 2.8, 1.2, 1.1, 'naranja', .04); [placa([(0, 0), (0, .55), (.88, 0)], 1.2, 'rojo', -1.38 + .92 * i, 0, 1.08, b=.02) for i in range(3)]; [(cyl(x, .1, 1.7 + h, .19, 1.4, 'blanco', r2=.15), cyl(x, .1, 2.28 + h, .175, .18, 'rojo', b=.02)) for x, h in ((-.95, .1), (-.4, -.1))]; [sph(-.95 + .22 * i, .1, 2.75 + .2 * i, .2 + .07 * i, 'gris') for i in range(3)]; [box(x, -.61, .62, .4, .05, .36, 'luz-sol', .02) for x in (-1.0, -.45, .1)]; box(.9, -.62, .4, .7, .06, .75, 'oscuro', .02)
@f
def shipment():
    box(0, 0, -.1, 4.0, 1.9, .1, '#3aa0ff', .03); placa([(-1.8, .65), (1.75, .65), (1.5, 0), (-1.4, 0)], .95, 'oscuro', b=.06); box(0, -.01, .12, 2.95, .97, .14, 'rojo', .02); box(1.35, 0, 1.15, .45, .8, 1.05, 'blanco', .04); box(1.3, 0, 1.45, .5, .82, .18, 'cielo', .02)
    for i in range(4):
        for j in range(3 if i in (1, 2) else 2): box(-1.25 + .6 * i, 0, .86 + .37 * j, .56, .8, .34, ('naranja', 'verde', 'sol', 'azul', 'rojo')[(i * 2 + j) % 5], .02); [box(-1.42 + .6 * i + .11 * q, -.41, .86 + .37 * j, .03, .02, .26, 'oscuro', .003) for q in range(4)]
@f
def crop():
    box(0, 0, .1, 2.8, 1.8, .3, 'cafe', .08)
    for y in (-.6, 0, .6):
        for i in range(5):
            x = -1.05 + .52 * i; cyl(x, y, .75, .035, 1.0, 'verde', b=.01); [sph(x, y, 1.15 + .13 * j, .1, 'sol', (1.15, 1.15, .8)) for j in range(4)]; sph(x, y, 1.68, .06, 'sol'); [tubo([(x, y, .45), (x + k * .15, y - .03, .7), (x + k * .25, y - .05, .68)], .035, 'lima') for k in (-1, 1)]
@f
def equipment():
    box(0, .15, .35, 2.6, 1.0, .7, 'azul', .06); [(sph(x, -.0, .0, .001, 'gris')) for x in ()]; cyl(.15, .1, 1.15, .28, .9, 'verde', b=.08); cyl(.15, .1, 1.68, .1, .2, 'gris'); tubo([(.15, .1, 1.75), (.5, -.05, 1.6), (.6, -.1, 1.1)], .04, 'oscuro')
    with en(-.75, 0, .76, e=.48): casco()
    placa(rueda(.34, 8, .13), .16, 'acero', .95, -.05, 1.15, b=.03, huecos=[circulo(.14)[::-1]]); box(0, -.36, .35, 1.6, .05, .28, 'blanco', .02); [cyl(x, -.4, .35, .08, .05, c, 'y') for x, c in ((-.5, 'rojo'), (-.2, 'sol'), (.1, 'verde'))]; box(.5, -.4, .35, .3, .04, .1, 'oscuro', .02)
@f
def warning():
    placa([(-1.1, -.75), (0, 1.15), (1.1, -.75)], .16, 'oscuro', b=.05); placa([(-.92, -.65), (0, .95), (.92, -.65)], .2, 'sol', b=.04); box(0, -.12, .15, .19, .1, .72, 'oscuro', .07); sph(0, -.12, -.42, .13, 'oscuro', (1, .5, 1)); cyl(0, .1, -1.25, .06, 1.2, 'gris')
@f
def recycling():
    box(.0, 0, .75, 1.35, 1.0, 1.4, 'verde', .08); box(0, 0, 1.52, 1.5, 1.12, .14, '#0c7a55', .05); [llanta(k * .55, .3, .1, .14, .12) for k in (-1, 1)]
    for i in range(3):
        a = math.radians(90 + 120 * i); p = [(math.cos(a + t) * .4, -.53, .75 + math.sin(a + t) * .4) for t in (-.75, -.3, .15, .55)]; flecha(p, .06, 'blanco', 2.4)
    cyl(1.15, -.35, .4, .17, .75, 'vidrio'); cyl(1.15, -.35, .85, .08, .16, 'azul'); box(-1.05, -.35, .3, .5, .08, .6, 'blanco', .02, (0, 0, 20)); lineas(-1.05, -.42, .45, 3, .32, 'gris', .13, .05)
factory.v = shipment.v = (-28, 20, True); crop.v = (-28, 24, True); equipment.v = (-20, 18, True); warning.v = (-14, 8, False); recycling.v = (-18, 16, True)
@f
def crane():
    for x in (-.17, .17):
        for y in (-.17, .17): box(-.6 + x, y, 1.45, .07, .07, 2.9, 'sol', .01)
    for i in range(7): z = .3 + .38 * i; tubo([(-.77, -.18, z), (-.43, -.18, z + .36)], .025, 'sol', **S); tubo([(-.77, -.18, z + .36), (-.43, -.18, z + .36)], .025, 'sol', **S)
    box(-.6, 0, .1, 1.2, 1.0, .2, 'gris'); box(.55, 0, 2.95, 3.0, .22, .16, 'sol', .03); box(-1.35, 0, 2.8, .45, .4, .45, 'oscuro', .05); box(-.35, -.15, 2.62, .4, .4, .42, 'rojo', .05); tubo([(-.6, 0, 3.0), (-.6, 0, 3.5), (1.7, 0, 3.05)], .025, 'oscuro', **S); tubo([(-.6, 0, 3.5), (-1.4, 0, 3.05)], .025, 'oscuro', **S); tubo([(1.5, 0, 2.9), (1.5, 0, 1.75)], .025, 'oscuro', **S); box(1.5, 0, 1.5, .95, .5, .22, 'rojo', .03); tubo([(1.1, 0, 1.62), (1.5, 0, 1.85), (1.9, 0, 1.62)], .02, 'oscuro', **S)
    edificio(1.3, .3, .9, 1.0, 'cielo', 2, 2, .7, 'blanco', 'azul', False)
@f
def brick():
    c = ('#d2492e', '#b93a22'); [box(-.62 + .64 * i + (.32 if j % 2 else 0), .25, .15 + .3 * j, .6, .4, .26, c[(i + j) % 2], .025) for j in range(4) for i in range(3 if j < 3 else 2)]
    with en(.35, -.75, 0, rz=-18): box(0, 0, .28, 1.25, .62, .52, '#d2492e', .04); [cyl(x, 0, .55, .12, .04, 'cafe', b=.005) for x in (-.36, 0, .36)]
crane.v = (-20, 10, True); brick.v = (-26, 30, True)
@f
def prescription():
    with en(ry=6): box(0, 0, 0, 1.7, .1, 2.3, 'blanco', .03); box(0, -.03, .92, 1.72, .1, .46, 'turquesa', .02); mas(-.5, -.1, .92, .3, 'blanco', .06); txt('Rx', -.4, -.07, .38, .6, 'turquesa'); lineas(.15, -.065, -.12, 4, 1.0, 'acero', .2, .07); tubo([(.0, -.08, -.92), (.15, -.08, -.75), (.25, -.08, -.98), (.42, -.08, -.8), (.6, -.08, -.92)], .025, 'azul')
    with en(1.0, -.4, -.75): cyl(0, 0, 0, .34, .8, '#ff7a1a', b=.05); cyl(0, 0, .5, .38, .22, 'blanco'); box(0, -.33, 0, .4, .06, .35, 'blanco', .02)
@f
def laboratory():
    cyl(-.55, 0, .55, .75, 1.05, 'vidrio', r2=.18, b=.04); cyl(-.55, 0, 1.3, .18, .55, 'vidrio'); cyl(-.55, 0, .35, .7, .62, 'verde', r2=.42, b=.04); tor(-.55, 0, 1.58, .2, .05, 'cielo'); [sph(-.55 + x, -.1, z, .08, 'lima') for x, z in ((0, .9), (.1, 1.15), (-.08, 1.4), (.05, 1.85))]
    box(.95, 0, .5, 1.1, .5, .12, 'madera', .03); box(.95, 0, .06, 1.1, .5, .12, 'madera', .03); [box(.95 + k * .5, 0, .3, .1, .5, .5, 'madera', .03) for k in (-1, 1)]
    for i, c in enumerate(('rojo', 'azul', 'sol')): cyl(.62 + .33 * i, -.05, .72, .12, 1.15, 'vidrio', b=.1); cyl(.62 + .33 * i, -.05, .5, .1, .7, c, b=.08)
@f
def emergency():
    cyl(0, 0, .12, .95, .24, 'oscuro'); cyl(0, 0, .7, .72, .95, 'luz-rojo', b=.1); sph(0, 0, 1.15, .72, 'luz-rojo', (1, 1, .6)); [tubo([(math.cos(a) * 1.15, 0, .95 + math.sin(a) * 1.05), (math.cos(a) * 1.65, 0, .95 + math.sin(a) * 1.5)], .09, 'naranja', **S) for a in [math.radians(x) for x in (0, 36, 72, 108, 144, 180)]]; txt('SOS', 0, -.75, .7, .5, 'blanco')
@f
def audience():
    box(0, 1.0, .95, 3.0, .12, 1.7, 'rojo', .04); [placa([(0, 0), (.0, 1.75), (k * -.55, 1.75), (k * -.2, 0)], .1, '#b3240f', k * 1.5, .85, .1, b=.03) for k in (-1, 1)]; box(0, .75, .15, 2.4, .4, .3, 'madera', .03)
    cs = ('azul', 'sol', 'verde', 'morado', 'naranja', 'rosa', 'turquesa'); ps = ('cafe', 'oscuro', 'naranja', '#e6b450')
    for j, (y, n) in enumerate(((-.1, 4), (-.75, 5))):
        for i in range(n): x = (i - (n - 1) / 2) * .66; box(x, y - .18, .1, .5, .15, .75, 'oscuro', .06); cyl(x, y, .25, .26, .55, cs[(i + j * 3) % 7], r2=.2, b=.1); sph(x, y, .72, .22, 'piel' if (i + j) % 2 else 'piel2'); sph(x, y - .04, .78, .225, ps[(i + j) % 4], (1.03, 1, .85))
    persona(0, .8, 'blanco', .55, z=.3, brazo={1: (.25, .35), -1: (-.25, .35)})
@f
def performance():
    box(0, .1, .1, 3.0, 1.3, .22, 'madera', .04); box(0, .7, 1.25, 2.9, .08, 2.1, '#6b1420', .02)
    for k in (-1, 1): [cyl(k * (1.35 - .17 * i), .5 - .02 * i, 1.25, .12, 2.1, 'rojo', r2=.1) for i in range(4)]
    box(0, .45, 2.3, 3.1, .3, .35, 'rojo', .08); [sph(-1.2 + .48 * i, .28, 2.12, .2, 'rojo', (1.1, .5, .8)) for i in range(6)]; persona(0, .05, 'sol', .95, z=.2, brazo={1: (.3, .15), -1: (-.12, .1)}); cyl(-.32, -.35, .95, .03, .95, 'oscuro', b=.005); sph(-.32, -.35, 1.45, .1, 'oscuro'); cyl(0, 0, .22, .75, .02, 'luz-sol', b=.003)
@f
def exhibition():
    box(0, .3, 1.2, 3.2, .14, 2.4, 'crema', .03); box(0, 0, .04, 3.2, 1.6, .08, 'madera', .02)
    for x, w, c in ((-.85, 1.1, 'cielo'), (.75, 1.25, 'rosa')): box(x, .18, 1.45, w + .16, .1, 1.1, 'oro', .04); box(x, .12, 1.45, w, .06, .94, c, .01)
    placa([(-.5, 0), (-.15, .5), (.05, .25), (.2, .4), (.5, 0)], .05, 'verde', -.85, .07, 1.0, b=.01); sph(-.6, .08, 1.68, .11, 'sol', (1, .4, 1)); placa(circulo(.26), .05, 'azul', .55, .07, 1.5, b=.01); placa([(-.25, 0), (0, .45), (.25, 0)], .05, 'sol', .95, .06, 1.15, b=.01)
    persona(-.1, -.45, 'azul', .62); 
    for x in (-.75, .55): cyl(x, -.6, .45, .04, .85, 'oro', b=.01); sph(x, -.6, .9, .07, 'oro')
    tubo([(-.75, -.6, .82), (-.1, -.7, .55), (.55, -.6, .82)], .035, 'rojo')
@f
def beverage():
    cyl(-.1, 0, .85, .5, 1.65, 'vidrio', r2=.66, b=.04); cyl(-.1, 0, .72, .47, 1.3, '#ff8a1f', r2=.59, b=.04); [box(-.1 + x, y, 1.38, .3, .3, .3, 'cielo', .05, (r, 20, r)) for x, y, r in ((-.2, -.12, 20), (.2, 0, 50))]; tubo([(.05, .1, .4), (.3, .1, 2.0), (.65, .1, 2.35)], .06, 'rojo', **S); cyl(-.68, -.05, 1.72, .42, .1, 'naranja', 'y'); cyl(-.68, -.11, 1.72, .35, .04, 'sol', 'y', b=.005); [tubo([(-.68, -.15, 1.72), (-.68 + .3 * math.cos(a), -.15, 1.72 + .3 * math.sin(a))], .015, 'blanco', **S) for a in [1.047 * i for i in range(6)]]
@f
def reservation():
    cyl(-.65, -.45, .1, .62, .14, 'oscuro'); sph(-.65, -.45, .17, .5, 'oro', (1, 1, .85)); sph(-.65, -.45, .64, .08, 'oro'); box(.55, .2, .85, 1.5, .14, 1.55, 'blanco', .05); box(.55, .18, 1.45, 1.52, .16, .36, 'azul', .04); [box(.02 + .35 * (i % 4), .11, 1.08 - .32 * (i // 4), .24, .05, .2, 'gris', .03) for i in range(11)]; visto(.72, -.05, .75, .75, 'verde', .085)
prescription.v = (-14, 10, False); emergency.v = performance.v = exhibition.v = (-12, 12, True); audience.v = (-14, 26, True); beverage.v = (-16, 12, True); reservation.v = (-14, 16, True); laboratory.v = (-16, 14, True)

# ---------- B2 ----------
def tienda(x=0, y=0, e=1, c='turquesa'):
    with en(x, y, 0, e=e):
        box(0, 0, .75, 1.7, .9, 1.5, 'crema', .04); [box(-.68 + .27 * i, -.62, 1.35, .27, .5, .12, c if i % 2 == 0 else 'blanco', .03, (22, 0, 0)) for i in range(6)]; box(-.4, -.46, .55, .5, .05, 1.0, 'cafe', .02); box(.35, -.46, .65, .75, .05, .65, 'cielo', .02); box(0, -.4, 1.75, 1.3, .15, .36, c, .04); txt('SHOP', 0, -.5, 1.75, .3, 'blanco')
@f
def refund():
    tienda(-1.05, .2, .95, 'rojo'); persona(1.3, .1, 'azul', .95); flecha([(-.5, -.75, .7), (.1, -.9, 1.15), (.8, -.75, .85)], .08, 'verde', 2.6); moneda(.1, -.95, 1.5, .34, .12); box(.1, -.8, .25, .7, .5, .45, 'carton', .03); flecha([(.35, -1.15, .25), (.05, -1.2, .22), (-.6, -1.1, .25)], .06, 'rojo', 2.6)
@f
def growth():
    [box(-1.15 + .62 * i, 0, .15 + h / 2, .44, .44, h, 'verde', .05) for i, h in enumerate((.4, .75, 1.15, 1.6))]; box(-.2, 0, .08, 2.8, .8, .14, 'oscuro', .03); flecha([(-1.35, -.35, .95), (-.6, -.35, 1.3), (-.15, -.35, 1.45), (1.1, -.35, 2.5)], .09, 'sol', 2.6)
@f
def decline():
    [box(-1.15 + .62 * i, 0, .15 + h / 2, .44, .44, h, 'rojo', .05) for i, h in enumerate((1.6, 1.15, .75, .4))]; box(-.2, 0, .08, 2.8, .8, .14, 'oscuro', .03); flecha([(-1.15, -.35, 2.3), (-.4, -.35, 1.6), (.05, -.35, 1.45), (1.2, -.35, .5)], .09, 'oscuro', 2.6)
@f
def target():
    [cyl(0, -.05 * i, 0, r, .16, c, 'y') for i, (r, c) in enumerate(((1.15, 'rojo'), (.88, 'blanco'), (.6, 'rojo'), (.32, 'blanco'), (.14, 'rojo')))]
    with en(0, -.3, 0, rx=0, rz=-38, ry=-25): tubo([(0, 0, 0), (1.55, 0, 0)], .05, 'madera', **S); [placa([(1.2, 0), (1.35, .22), (1.75, .22), (1.6, 0), (1.75, -.22), (1.35, -.22)], .04, 'azul', b=.01)]
    [box(k * .6, .25, -1.2, .12, .12, .9, 'madera', .03, (0, k * -12, 0)) for k in (-1, 1)]
@f
def invoice():
    with en(ry=5): box(0, 0, 0, 1.9, .1, 2.4, 'blanco', .03); placa(rueda(.19, 8, .07), .05, 'azul', -.6, -.07, .9, b=.01); cyl(-.6, -.11, .9, .08, .04, 'blanco', 'y', b=.01); box(.35, -.06, .98, .9, .04, .12, 'azul', .02); box(.5, -.06, .8, .6, .04, .08, 'gris', .02); [(box(-.3, -.06, .5 - .27 * i, .95, .04, .09, 'gris', .02), box(.6, -.06, .5 - .27 * i, .4, .04, .09, 'gris', .02)) for i in range(4)]; box(0, -.06, -.52, 1.6, .03, .03, 'oscuro', .005); box(.3, -.07, -.8, 1.05, .05, .32, 'sol', .03); txt('PAY $', .3, -.11, -.8, .26, 'oscuro')
    moneda(1.0, -.35, -1.0, .38, .12)
@f
def investment():
    cyl(0, 0, .4, .55, .8, 'naranja', r2=.78, b=.05); tor(0, 0, .78, .78, .09, 'naranja'); cyl(0, 0, .78, .7, .06, 'cafe'); tubo([(0, 0, .8), (.05, 0, 1.4), (0, 0, 2.2)], .07, 'verde'); [placa([(0, 0), (k * .25, .2), (k * .62, .22), (k * .45, -.02), (k * .2, -.08)], .07, 'lima', 0, 0, z, b=.02) for k, z in ((-1, 1.25), (1, 1.5))]; moneda(0, 0, 2.45, .4, .13); moneda(-.68, 0, 1.75, .28, .1); moneda(.72, 0, 2.0, .28, .1); pila(1.15, -.35, 3, .28); pila(-1.15, -.35, 2, .28)
@f
def lawsuit():
    cyl(-.55, 0, .1, .55, .18, 'madera'); cyl(-.55, 0, 1.15, .07, 2.1, 'oro'); sph(-.55, 0, 2.25, .12, 'oro'); tubo([(-1.45, 0, 1.8), (.35, 0, 2.1)], .055, 'oro', **S)
    for x, z in ((-1.45, 1.8), (.35, 2.1)): [tubo([(x, 0, z), (x + k * .34, 0, z - .75)], .018, 'oro', **S) for k in (-1, 1)]; sph(x, 0, z - .78, .4, 'oro', (1, 1, .28))
    with en(1.0, -.55, .55, ry=-38): cyl(0, 0, .35, .3, .8, 'cafe', 'x', b=.08); [cyl(k * .3, 0, .35, .32, .1, 'oro', 'x') for k in (-1, 1)]; cyl(0, 0, -.35, .075, 1.2, 'cafe')
    cyl(1.0, -.75, .08, .5, .16, 'cafe')
@f
def savings():
    sph(0, 0, .95, .82, 'rosa', (1.2, .9, .92)); [cyl(x, y, .2, .16, .4, 'rosa') for x in (-.5, .5) for y in (-.35, .35)]; cyl(-1.0, 0, .92, .27, .25, '#f0629f', 'x'); [sph(-1.13, y, .95, .06, '#8f2f5c') for y in (-.1, .1)]; [sph(-.68, y, 1.2, .07, 'oscuro') for y in (-.38, )]; [cyl(-.5, y, 1.62, .17, .32, '#f0629f', r2=.02, rot=(0, -20, 0)) for y in (-.3, .3)]; tubo([(.95, 0, 1.0), (1.2, 0, 1.15), (1.15, 0, .95), (1.35, 0, 1.05)], .05, '#f0629f'); box(.1, 0, 1.7, .55, .1, .06, 'oscuro', .02); moneda(.1, 0, 2.05, .33, .1)
refund.v = growth.v = decline.v = (-16, 14, True); target.v = (-22, 10, False); invoice.v = (-14, 10, False); investment.v = lawsuit.v = (-14, 12, True); savings.v = (-28, 14, True)
@f
def headquarters():
    edificio(0, 0, 1.25, 2.7, 'azul', 6, 3, 1.0); bandera(0, 0, 2.75, 1.0, 'rojo', .65); [edificio(k * 1.5, .1, .75, .95, 'cielo', 2, 2, .7, 'blanco', 'azul', False) for k in (-1, 1)]; [tubo([(k * .75, -.35, .5), (k * 1.1, -.4, .5)], .05, 'sol', **S) for k in (-1, 1)]; placa(estrella(.26), .1, 'sol', 0, -.6, 2.45, b=.02)
@f
def obstacle():
    box(0, 0, -.05, 3.6, 1.5, .1, 'oscuro', .03); [box(x, 0, .02, .4, .1, .03, 'blanco', .005) for x in (-1.4, -.7, 1.4)]
    [box(.35, y, .5, .14, .12, 1.0, 'blanco', .03) for y in (-.55, .55)]
    for z in (.45, .85): [box(.28, -.6 + .24 * i + .12, z, .1, .24, .24, 'rojo' if i % 2 else 'blanco', .01) for i in range(5)]
    sph(1.05, .15, .6, .72, '#8d96a8', (.85, .95, .95)); sph(.95, -.5, .3, .36, '#a5adbd'); sph(1.35, -.6, .2, .25, '#8d96a8'); persona(-1.05, -.1, 'azul', .85, brazo={1: (.2, .3), -1: (-.2, .3)})
@f
def warehouse():
    box(0, .3, .85, 3.2, 1.4, 1.7, 'gris', .03); placa([(-1.75, 0), (0, .65), (1.75, 0)], 1.55, 'azul', 0, .3, 1.68, b=.04); box(0, -.4, .7, 2.2, .1, 1.35, 'oscuro', .02); [carton(x, -.62, z, .55, .45, .45) for x, z in ((-.75, 0), (-.15, 0), (-.45, .45), (.45, 0))]; [box(.9, -.47, 1.28 - .12 * i, .45, .05, .1, 'blanco', .01) for i in range(1)]
    with en(1.35, -.95, 0): box(0, 0, .35, .5, .4, .4, 'sol', .06); [llanta(k * .18, -.18, .12, .12, .1) for k in (-1, 1)]; box(-.3, 0, .55, .06, .35, 1.1, 'oscuro', .01); box(-.55, 0, .12, .5, .3, .04, 'oscuro', .01); carton(-.55, 0, .15, .4, .35, .35); [box(.12 * k, 0, .8, .05, .35, .5, 'oscuro', .01) for k in (-1, 1)]; box(0, 0, 1.05, .4, .42, .06, 'sol', .01)
@f
def component():
    placa(rueda(.75, 9, .2), .25, 'azul', -.55, .05, .85, b=.04, huecos=[circulo(.28)[::-1]]); placa(rueda(.5, 7, .18), .25, 'gris', .72, .05, 1.35, b=.04, huecos=[circulo(.18)[::-1]]); placa(rueda(.42, 7, .16), .28, 'luz-naranja', .95, -.75, .28, b=.04, huecos=[circulo(.15)[::-1]]); flecha([(1.25, -.45, .7), (1.2, -.3, .85), (.95, -.15, 1.0)], .05, 'rojo', 2.6) if False else None; tor(.95, -.75, .28, .78, .045, 'rojo', 'y')
@f
def procedure():
    for i, c in enumerate(('azul', 'verde', 'sol')):
        x = -1.25 + 1.25 * i; box(x, 0, 1.0 - .0 * i, .85, .16, .85, c, .1); txt(str(i + 1), x, -.12, 1.0, .65, 'blanco' if i < 2 else 'oscuro')
        if i < 2: flecha([(x + .47, 0, 1.0), (x + .74, 0, 1.0)], .05, 'oscuro', 2.6, False)
        box(x, 0, .28, .8, .1, .32, 'blanco', .03); lineas(x, -.06, .34, 2, .55, 'gris', .13, .05)
    visto(1.75, -.1, 1.65, .55, 'verde', .09); box(0, .12, .68, 3.7, .08, 1.7, 'crema', .06)
@f
def inventory():
    [box(x, .2, 1.05, .1, .7, 2.1, 'acero', .02) for x in (-1.4, .65)]; [box(-.375, .2, z, 2.1, .7, .08, 'acero', .02) for z in (.1, .8, 1.5)]; [carton(-1.0 + .62 * i, .15, z + .04, .5, .45, .5, c) for i, z, c in ((0, .1, 'carton'), (1, .1, 'carton'), (2, .1, 'azul'), (0, .8, 'verde'), (1, .8, 'carton'), (0, 1.5, 'carton'), (2, 1.5, 'rojo'))]
    with en(1.25, -.5, .95): box(0, 0, 0, 1.1, .1, 1.5, 'madera', .05); box(0, -.06, -.04, .92, .04, 1.25, 'blanco', .01); box(0, -.08, .68, .45, .12, .18, 'acero', .04); [(visto(-.27, -.1, .36 - .28 * i, .2, 'verde', .03), txt(t, .15, -.09, .36 - .28 * i, .22, 'oscuro')) for i, t in enumerate(('x 12', 'x 8', 'x 25', 'x 3'))]
@f
def expiration():
    box(-.45, 0, .8, .95, .95, 1.6, 'blanco', .04); placa([(-.48, 0), (0, .5), (.48, 0)], .95, 'verde', -.45, 0, 1.6, b=.02); box(-.45, 0, 2.15, .95, .1, .22, 'verde', .02); box(-.45, -.49, 1.05, .8, .05, .5, 'sol', .03); txt('MAY 5', -.45, -.53, 1.05, .27, 'oscuro'); 
    box(.95, -.1, .95, 1.05, .1, 1.15, 'blanco', .04); box(.95, -.12, 1.4, 1.07, .12, .26, 'rojo', .03); txt('MAY', .95, -.2, 1.4, .2, 'blanco'); txt('6', .95, -.17, .88, .75, 'rojo'); equis(-.45, -.55, .42, .5, 'rojo', .07)
@f
def certificate():
    box(0, 0, 0, 2.7, .1, 1.95, 'oro', .03); box(0, -.03, 0, 2.48, .1, 1.73, 'blanco', .02); box(0, -.09, .5, 1.5, .03, .17, 'azul', .02); [placa(estrella(.12), .04, 'sol', k * .95, -.1, .5, b=.008) for k in (-1, 1)]; lineas(0, -.09, .16, 3, 1.6, 'gris', .2, .06); box(-.6, -.09, -.6, .8, .03, .03, 'oscuro', .005)
    [placa([(-.13, 0), (.13, 0), (.2, -.62), (.05, -.5), (-.1, -.64)], .05, 'rojo', .85 + k * .12, -.12, -.5, rot=(0, k * 12, 0), b=.01) for k in (-1, 1)]; placa(rueda(.28, 14, .06), .1, 'rojo', .85, -.17, -.42, b=.02); placa(estrella(.18), .06, 'sol', .85, -.25, -.42, b=.01)
headquarters.v = (-22, 16, True); obstacle.v = (-38, 20, True); warehouse.v = (-24, 18, True); component.v = procedure.v = inventory.v = expiration.v = (-14, 12, True); certificate.v = (-14, 8, False)
@f
def itinerary():
    box(0, .1, 0, 2.9, .1, 2.1, 'blanco', .04); P = [(-1.0, .55), (.1, .15), (-.55, -.45), (.95, -.6)]
    pts = [(-1.0, 0, .5), (-.5, 0, .75), (.0, 0, .2), (-.3, 0, -.15), (-.6, 0, -.5), (.1, 0, -.95), (.9, 0, -.65)]; [sph(pts[i][0] * (1 - t) + pts[i + 1][0] * t, 0, pts[i][2] * (1 - t) + pts[i + 1][2] * t, .045, 'azul') for i in range(6) for t in (0, .25, .5, .75)]
    for n, ((x, z), c) in enumerate(zip(((-1.0, .5), (0, .2), (-.6, -.5), (.95, -.62)), ('rojo', 'sol', 'verde', 'morado'))): cyl(x, -.15, z + .14, .02, .34, c, r2=.17, b=.005); cyl(x, -.15, z + .4, .22, .16, c, 'y'); txt(str(n + 1), x, -.26, z + .4, .27, 'blanco' if c != 'sol' else 'oscuro')
    [box(.95, .02, .75 - .2 * i, .62, .05, .09, 'gris', .02) for i in range(4)]
@f
def feedback():
    persona(-1.05, .1, 'naranja', .95); persona(1.05, .1, 'turquesa', .95, 'piel2', 'oscuro'); globo(-.55, -.1, 2.05, 1.5, .8, 'blanco', -1); [placa(estrella(.17), .08, 'sol', -.95 + .27 * i, -.26, 2.05, b=.015) for i in range(4)]; globo(.95, .0, 1.95, .9, .75, 'azul', 1)
    with en(.95, -.16, 1.9, e=.32): box(-.42, 0, 0, .28, .2, .7, 'blanco', .05); box(.1, 0, -.02, .75, .2, .66, 'blanco', .15); tubo([(-.05, 0, .25), (.12, 0, .75)], .15, 'blanco', **S)
@f
def brochure():
    for i, (rz, x) in enumerate(((22, -.86), (-22, 0), (22, .86))):
        with en(x, 0, 0, rz=rz):
            box(0, 0, 0, .95, .06, 2.0, 'blanco', .015)
            if i == 0: box(0, -.04, .35, .8, .04, 1.05, 'cielo', .01); sph(.18, -.06, .62, .13, 'sol', (1, .3, 1)); box(0, -.06, -.02, .8, .04, .3, '#1f8bff', .01); placa([(-.4, 0), (-.1, .42), (.25, 0)], .04, 'verde', 0, -.06, .12, b=.005); lineas(0, -.045, -.45, 3, .65, 'gris', .17, .07)
            if i == 1: box(0, -.04, .72, .8, .04, .3, 'rojo', .02); txt('TOUR', 0, -.07, .72, .24, 'blanco'); lineas(0, -.045, .38, 6, .65, 'gris', .19, .07); 
            if i == 2: box(0, -.04, .5, .8, .04, .7, 'sol', .01); placa([(-.25, 0), (-.25, .3), (0, .5), (.25, .3), (.25, 0)], .05, 'rojo', 0, -.07, .22, b=.01); lineas(0, -.045, -.05, 3, .65, 'gris', .18, .07); box(0, -.05, -.72, .6, .05, .26, 'azul', .04)
@f
def accommodation():
    box(0, .75, 1.2, 3.0, .1, 2.4, 'crema', .02); box(0, 0, -.05, 3.0, 1.7, .1, 'madera', .02); box(-.35, .1, .3, 1.9, 1.25, .35, 'blanco', .1); box(-.35, -.15, .4, 1.92, .85, .3, 'turquesa', .1); [box(-.35 + k * .45, .5, .55, .7, .3, .22, 'blanco', .1) for k in (-1, 1)]; box(-.35, .68, .75, 2.0, .1, .8, 'cafe', .05); box(1.0, .5, .3, .45, .45, .55, 'madera', .03); cyl(1.0, .5, .75, .05, .35, 'oro', b=.01); cyl(1.0, .5, 1.05, .26, .32, 'luz-sol', r2=.17, b=.02)
    box(.95, .68, 1.75, .8, .06, .75, 'cielo', .02); [box(.95, .64, 1.75, *s, 'blanco', .01) for s in ((.05, .05, .75), (.8, .05, .05))]; box(1.05, -.5, .42, .5, .32, .75, 'rojo', .08); tubo([(.9, -.5, .8), (.9, -.5, 1.05), (1.2, -.5, 1.05), (1.2, -.5, .8)], .03, 'oscuro', **S); placa(estrella(.13), .05, 'sol', -.75, .66, 1.9, b=.01); [placa(estrella(.13), .05, 'sol', -.75 + .3 * i, .66, 1.9, b=.01) for i in range(1, 4)]
@f
def vehicle():
    carro('verde', -.75, .55, .85); 
    with en(1.0, .45, 0, e=.75): camion('naranja', 'blanco')
    with en(.0, -.95, 0): [tor(x, 0, .3, .26, .07, 'oscuro', 'y') for x in (-.55, .55)]; box(0, 0, .5, .6, .24, .28, 'morado', .08); tubo([(-.55, 0, .3), (-.35, 0, .85), (-.5, 0, 1.0)], .05, 'gris', **S); tubo([(.55, 0, .3), (.2, 0, .55)], .05, 'gris', **S); box(.2, 0, .72, .55, .24, .13, 'oscuro', .06); box(-.12, 0, .72, .32, .26, .22, 'morado', .08); sph(-.46, -.0, .82, .1, 'sol')
@f
def souvenir():
    cyl(0, 0, .18, .85, .36, 'rojo', r2=.72); sph(0, 0, 1.15, .95, 'vidrio'); sph(0, 0, .55, .72, 'blanco', (1, 1, .3)); box(-.05, 0, .95, .38, .38, .55, 'crema', .02); placa([(-.32, 0), (0, .35), (.32, 0)], .5, 'rojo', -.05, 0, 1.2, b=.02); arbol(.4, -.1, .38, 'verde', .6); [sph(math.cos(i * 2.4) * (.3 + .05 * i % .4), math.sin(i * 2.4) * .45 - .1, .9 + .11 * i % 1.0 + .1, .035, 'blanco') for i in range(16)]; txt('PARIS', 0, -.83, .18, .28, 'blanco')
@f
def passenger():
    box(0, .5, .55, 1.15, .95, .3, 'azul', .1); box(0, .95, 1.35, 1.15, .3, 1.7, 'azul', .13); [box(k * .68, .5, .85, .16, .85, .16, 'oscuro', .05) for k in (-1, 1)]; persona(0, .45, 'sol', 1.05, z=.55); [tubo([(k * .2, .1, .75), (k * .22, -.35, .72), (k * .22, -.4, .15)], .12, 'oscuro') for k in (-1, 1)]; tubo([(-.35, .15, 1.45), (.3, .05, .9)], .05, 'gris', **S)
    box(1.15, .1, .5, .55, .45, .85, 'rojo', .1); tubo([(1.0, .1, .9), (1.0, .1, 1.15), (1.3, .1, 1.15), (1.3, .1, .9)], .035, 'oscuro', **S); box(-.95, .95, 1.6, .5, .1, .85, 'cielo', .1); tor(-.95, .9, 1.6, .001, .001, 'gris') if False else None
@f
def appliance():
    box(-.8, .1, 1.15, .95, .85, 2.3, 'cielo', .1); box(-.8, -.34, 1.5, .9, .04, .03, 'acero', .01); [box(-.5, -.38, z, .06, .08, .4, 'acero', .02) for z in (1.85, 1.1)]; box(.45, .1, .62, 1.15, .85, 1.25, 'blanco', .08); cyl(.45, -.35, .55, .38, .08, 'acero', 'y'); cyl(.45, -.39, .55, .29, .06, '#3a63c9', 'y'); box(.45, -.34, 1.1, .95, .04, .18, 'gris', .02); [sph(.75 + .13 * i, -.37, 1.1, .045, c) for i, c in enumerate(('rojo', 'verde'))]
    box(.45, .1, 1.5, .85, .5, .5, 'rojo', .08); box(.36, -.16, 1.5, .5, .04, .34, 'oscuro', .02); [sph(.75, -.17, 1.6 - .16 * i, .035, 'blanco') for i in range(2)]
itinerary.v = brochure.v = (-10, 12, False); feedback.v = (-12, 10, True); accommodation.v = (-22, 24, True); vehicle.v = (-34, 26, True); souvenir.v = passenger.v = appliance.v = (-20, 14, True)

# ---------- C1 ----------
@f
def breakthrough():
    c = ('#8d96a8', '#a5adbd')
    for j in range(6):
        for i in range(6):
            x = -1.3 + .5 * i + (.25 if j % 2 else 0)
            if (x - .0) ** 2 + (.2 + .38 * j - 1.15) ** 2 > .5: box(x, .25, .2 + .38 * j, .48, .3, .35, c[(i + j) % 2], .03)
    persona(.0, -.35, 'rojo', 1.15, brazo={1: (.28, .5), -1: (-.28, .5)}); [box(x, y, z, .24, .2, .18, c[0], .03, (r, r, r)) for x, y, z, r in ((-.95, -.8, .1, 20), (.95, -.75, .1, 50), (1.4, -.55, .12, 10), (-.55, -.95, .1, 70))]; [tubo([(math.cos(a) * .85, .4, 1.2 + math.sin(a) * .85), (math.cos(a) * 1.15, .4, 1.2 + math.sin(a) * 1.15)], .001, 'sol', **S) for a in ()]; cyl(0, .6, 1.15, .95, .06, 'luz-sol', 'y')
@f
def milestone():
    q = [(-1.6, -.5, .02), (-.7, -.6, .02), (0, -.1, .02), (.6, .2, .02), (1.4, .1, .02)]; tubo([(x, y, 0) for x, y, _ in q], .22, 'oscuro'); [cyl(x, y, .25, .12, .03, 'blanco', b=.005) for x, y in ((-1.35, -.55), (-.85, -.6), (-.35, -.38), (.1, -.05))]
    placa([(-.45, 0), (-.45, .8)] + arco(0, .8, .45, 180, 0, 16) + [(.45, 0)], .35, 'gris', .75, .55, 0, b=.06); txt('100', .75, .35, .75, .45, 'rojo'); txt('km', .75, .35, .35, .28, 'oscuro'); bandera(1.45, .45, 0, 2.1, 'verde', .8); persona(-.35, .35, 'azul', .8, brazo={1: (.2, .4), -1: (-.2, .4)}) ; cyl(0, 0, -.12, 1.95, .14, 'lima')
@f
def incentive():
    persona(-1.05, 0, 'azul', 1.0, brazo={1: (.32, .28)}); tubo([(-1.45, .25, .5), (-1.2, .25, 2.1), (.55, .1, 2.45)], .05, 'madera'); tubo([(.55, .1, 2.45), (.55, .1, 1.85)], .02, 'oscuro', **S)
    with en(.55, 0, 1.45): placa(redondo(1.0, .62, .1), .14, 'verde', b=.03); txt('BONUS', 0, -.09, .1, .23, 'blanco'); txt('$$$', 0, -.09, -.14, .24, 'sol')
    moneda(1.25, -.1, 1.75, .22, .09); moneda(1.3, -.1, 1.15, .22, .09); flecha([(-.35, -.35, .25), (.75, -.35, .25)], .07, 'naranja', 2.6, False)
@f
def scrutiny():
    hoja(-.1, .15, 0, 1.9, 2.4, 7, arriba='azul', tinta='acero'); lupa(.2, -.35, .1, .72, c='rojo'); sph(.2, -.4, .1, .42, 'blanco', (1.15, .25, .68)); sph(.2, -.5, .1, .2, 'azul', (1, .4, 1)); sph(.2, -.57, .1, .1, 'oscuro', (1, .4, 1))
@f
def leverage():
    placa([(-.42, 0), (0, .75), (.42, 0)], .7, 'oscuro', -.55, 0, 0, b=.05)
    with en(-.55, 0, .82, ry=-13): box(.75, 0, 0, 3.3, .42, .12, 'madera', .03)
    with en(-1.3, 0, 1.08): cyl(0, 0, .35, .5, .75, 'acero', r2=.36, b=.06); tor(0, 0, .82, .17, .05, 'acero', 'y'); txt('1 TON', 0, -.5, .32, .25, 'blanco')
    persona(1.75, 0, 'rojo', .72, z=.42) if False else None; mano_abajo()
def mano_abajo():
    persona(2.0, .05, 'rojo', .95, brazo={-1: (-.25, .0)}); flecha([(1.45, -.45, 1.55), (1.45, -.45, .85)], .08, 'sol', 2.5, False); flecha([(-1.3, -.55, 2.15), (-1.3, -.55, 2.75)], .08, 'verde', 2.5, False)
@f
def turnover():
    edificio(0, .35, 1.3, 1.9, 'cielo', 3, 3, .8, 'azul', 'blanco'); persona(-1.35, -.35, 'verde', .75); persona(1.35, -.35, 'rojo', .75); box(1.75, -.55, .2, .42, .3, .35, 'carton', .03); flecha([(-1.0, -.85, .3), (-.5, -.8, .3), (-.25, -.65, .3)], .07, 'verde', 2.6, False); flecha([(.25, -.65, .3), (.5, -.8, .3), (1.0, -.95, .3)], .07, 'rojo', 2.6, False); gira(0, -.1, 2.55, .38, .07, 'naranja', 60, 340)
@f
def merger():
    edificio(-1.25, 0, .85, 1.35, 'azul', 3, 2, .7); edificio(1.25, 0, .85, 1.35, 'rojo', 3, 2, .7); flecha([(-1.2, -.1, 1.65), (-1.05, -.1, 2.1), (-.7, -.1, 2.25)], .07, 'azul', 2.6); flecha([(1.2, -.1, 1.65), (1.05, -.1, 2.1), (.7, -.1, 2.25)], .07, 'rojo', 2.6)
    box(-.24, .3, 1.35, .48, .7, 2.7, 'azul', .03); box(.24, .3, 1.35, .48, .7, 2.7, 'rojo', .03); [box(x, -.06, .6 + .42 * j, .2, .05, .24, 'blanco', .02) for x in (-.24, .24) for j in range(5)]; box(0, .3, 2.75, 1.05, .8, .12, 'sol', .03)
@f
def setback():
    [box(-1.2 + .62 * i, .1, .2 + .2 * i, .62, 1.0, .4 + .4 * i, 'cielo', .03) for i in range(4)]
    with en(.05, -.05, 1.05, ry=48): persona(0, 0, 'rojo', .85, brazo={1: (.3, .3), -1: (-.3, .3)})
    flecha([(1.0, -.6, 2.2), (.2, -.65, 2.35), (-.85, -.6, 1.6), (-1.35, -.6, .85)], .08, 'rojo', 2.6); bandera(.95, .3, 1.6, .85, 'verde', .5)
breakthrough.v = (-14, 14, True); milestone.v = (-14, 26, True); incentive.v = leverage.v = merger.v = turnover.v = setback.v = (-12, 12, True); scrutiny.v = (-12, 8, False)
@f
def compliance():
    with en(-.2, 0, 0): box(0, 0, 0, 1.8, .14, 2.3, 'azul', .08); box(0, -.08, -.05, 1.5, .05, 1.95, 'blanco', .02); txt('RULES', 0, -.12, .68, .36, 'azul'); [(box(-.5, -.11, .3 - .42 * i, .28, .05, .28, 'verde', .05), visto(-.5, -.16, .32 - .42 * i, .2, 'blanco', .03), box(.2, -.11, .3 - .42 * i, .85, .04, .09, 'acero', .02)) for i in range(3)]
    placa(escudo(.52), .18, 'verde', .95, -.35, -.65, b=.06); visto(.95, -.5, -.65, .5, 'blanco', .065)
@f
def liability():
    persona(-1.0, .1, 'azul', 1.0, brazo={1: (.3, .15)}); carro('sol', 1.05, .1, .62); [box(.42, y, .35, .1, .12, .16, 'oscuro', .02, (30, 20, 0)) for y in (-.15, .1)]; placa(estrella(.42, 8, .5), .1, 'rojo', .35, -.3, .75, b=.02); box(.35, -.42, .8, .07, .06, .28, 'blanco', .02); sph(.35, -.42, .58, .045, 'blanco'); hoja(-.35, -.55, .4, .62, .8, 2); txt('$', -.35, -.6, .62, .3, 'rojo'); 
    with en(.55, .2, 1.95, e=.9): globo(-.9, 0, 0, 1.0, .62, 'blanco', -1); txt('ME', -.9, -.14, 0, .36, 'rojo')
@f
def warranty():
    placa(escudo(1.1), .25, 'azul', b=.09); placa(escudo(.92), .28, 'cielo', b=.05); box(0, -.25, -.05, .8, .14, 1.15, 'oscuro', .06); box(0, -.32, 0, .66, .05, .9, 'blanco', .02); placa(rueda(.2, 8, .07), .05, 'naranja', 0, -.37, .15, b=.01, huecos=[circulo(.08)[::-1]]); visto(0, -.37, -.25, .28, 'verde', .04)
    with en(.75, -.35, -.85): placa(rueda(.42, 14, .07), .12, 'sol', b=.03); txt('2', 0, -.1, .08, .36, 'oscuro'); txt('YEARS', 0, -.1, -.2, .15, 'oscuro')
@f
def surplus():
    box(-.2, .1, .05, 1.8, 1.3, .1, 'madera', .03); [box(k, .1, .6, .08, 1.3, 1.1, 'madera', .02) for k in (-1.1, .7)]; box(-.2, .72, .6, 1.8, .08, 1.1, 'madera', .02); box(-.2, -.52, .35, 1.8, .08, .6, 'madera', .02)
    import random; q = random.Random(5); [sph(-.95 + .37 * i + q.random() * .06, -.3 + .38 * j, .3 + .33 * k + .1, .22, 'naranja' if (i + j + k) % 3 else 'sol') for k in range(3) for i in range(5) for j in range(3)]; [sph(-.75 + .37 * i, -.15 + .35 * j, 1.5, .22, 'naranja') for i in range(4) for j in range(2)]; [sph(-.4 + .37 * i, 0, 1.82, .22, 'sol') for i in range(2)]
    [sph(x, y, .22, .22, 'naranja') for x, y in ((1.1, -.5), (1.45, -.1), (1.3, -.85), (.5, -.95), (-.3, -.95), (1.65, -.6))]; mas(1.5, -.1, 1.4, .6, 'verde', .14)
@f
def reimbursement():
    hoja(-1.05, 0, 1.0, 1.0, 1.5, 3); txt('TAXI', -1.05, -.07, 1.55, .27, 'oscuro'); txt('$30', -1.05, -.07, .5, .32, 'rojo'); flecha([(-.4, -.1, 1.1), (.1, -.1, 1.1)], .08, 'oscuro', 2.6, False); persona(1.0, .1, 'morado', 1.05, brazo={-1: (-.3, .12)}); billete(.42, -.35, 1.15, .7, (0, 10, 0)); billete(.45, -.42, 1.0, .7, (0, -5, 0)); gira(1.0, -.1, 2.1, .33, .06, 'verde', 60, 340); txt('$', 1.0, -.1, 2.1, .32, 'verde')
@f
def bankruptcy():
    tienda(-.35, .2, 1.15, 'gris'); [box(-.8 + .25 * 0, -.42, .65, .7, .05, .14, 'madera', .02, (0, r, 0)) for r in (35, -35)]; box(.05, -.42, .75, .95, .05, .14, 'madera', .02, (0, 25, 0)); box(.05, -.44, .75, .95, .05, .14, 'madera', .02, (0, -25, 0))
    box(.95, -.75, .8, 1.05, .1, .55, 'rojo', .04, (0, -8, 0)); txt('CLOSED', .95, -.83, .8, .25, 'blanco'); cyl(.95, -.68, .3, .04, .6, 'madera'); persona(1.7, 0, 'azul', .85); 
    with en(-1.35, -.75, .35): box(0, 0, 0, .75, .22, .5, 'cafe', .06, (0, 180, 0)); [box(k * .2, -.12, -.1, .16, .04, .3, 'blanco', .02) for k in ()]; txt('$0', 0, -.14, 0, .3, 'blanco')
@f
def tenant():
    edificio(-.55, .3, 1.7, 2.3, 'naranja', 3, 3, .9); box(-.55, -.2, 1.42, .42, .1, .42, 'luz-sol', .03); persona(1.05, -.25, 'verde', 1.0, brazo={-1: (-.3, .3)})
    with en(.42, -.45, 1.35, ry=-50, e=.42): tor(-.55, 0, 0, .32, .12, 'sol', 'y'); box(.3, 0, 0, 1.2, .16, .18, 'sol', .05); box(.75, 0, -.2, .14, .16, .28, 'sol', .03)
    hoja(1.55, -.6, .42, .62, .8, 2); txt('RENT', 1.55, -.65, .68, .17, 'rojo')
@f
def subsidiary():
    edificio(0, .3, 1.15, 2.2, 'azul', 5, 3, .8); [edificio(x, -.55, .68, .85, c, 2, 2, .55) for x, c in ((-1.35, 'cielo'), (1.35, 'luz-sol'))]; [flecha([(k * .6, -.1, 1.7), (k * 1.35, -.2, 1.7), (k * 1.35, -.45, 1.1)], .06, 'oscuro' if k < 0 else 'rojo', 2.6, False) for k in (-1, 1)]; placa(estrella(.2), .08, 'sol', 0, -.2, 2.55, b=.02); placa(estrella(.13), .06, 'azul', 1.35, -.85, .98, b=.01) if False else None
compliance.v = warranty.v = (-14, 8, False); liability.v = reimbursement.v = bankruptcy.v = tenant.v = subsidiary.v = (-12, 14, True); surplus.v = (-22, 26, True)
@f
def consensus():
    cyl(0, 0, .55, 1.05, .12, 'madera'); cyl(0, 0, .28, .2, .5, 'cafe')
    for i, (a, c) in enumerate(((35, 'rojo'), (90, 'azul'), (145, 'verde'), (-160, 'sol'), (-20, 'morado'))):
        x, y = 1.45 * math.cos(math.radians(a)), 1.0 * math.sin(math.radians(a)); persona(x, y, c, .85, 'piel' if i % 2 else 'piel2', ('cafe', 'oscuro', 'naranja', 'oscuro', 'cafe')[i]); globo(x, y, 1.72, .56, .46, 'blanco', -1 if x < 0 else 1, .1); visto(x, y - .1, 1.72, .28, 'verde', .045)
@f
def expertise():
    persona(-.45, 0, 'azul', 1.35); box(-.45, .02, 2.02, 1.0, 1.0, .08, 'oscuro', .02, (0, 0, 45)); cyl(-.45, .02, 1.9, .33, .2, 'oscuro'); tubo([(-.45, -.0, 2.07), (.1, -.25, 2.03), (.15, -.28, 1.7)], .025, 'sol', **S); [box(.95, 0, .13 + .24 * i, 1.0 - .08 * i, .7, .22, c, .04) for i, c in enumerate(('rojo', 'verde', 'morado'))]; placa(rueda(.3, 8, .11), .14, 'naranja', .95, -.05, 1.25, b=.03, huecos=[circulo(.12)[::-1]]); [placa(estrella(.19), .08, 'sol', .55 + .4 * i, -.05, 2.0 - .12 * abs(i - 1) * 1.0, b=.015) for i in range(3)]
@f
def resignation():
    box(.95, .2, .75, 1.3, .8, .12, 'madera', .03); [box(.95 + k * .55, .2, .35, .12, .7, .7, 'cafe', .03) for k in (-1, 1)]; hoja(.95, -.05, 1.2, .75, .85, 2, rot=(-14, 0, 0)); txt('I QUIT', .95, -.13, 1.42, .2, 'rojo'); persona(-.6, -.1, 'azul', 1.05); carton(-.62, -.62, .25, .8, .42, .45, cinta='carton'); arbol(-.88, -.6, .17, 'verde', .66); box(-.45, -.6, .76, .22, .06, .3, 'sol', .02); flecha([(-1.2, -.5, .2), (-1.95, -.5, .2)], .08, 'rojo', 2.6, False); box(-1.75, .5, .95, .85, .1, 1.9, 'verde', .03); sph(-1.45, .42, .9, .06, 'sol')
@f
def endorsement():
    persona(-.65, 0, 'rojo', 1.25); placa(estrella(.22), .06, 'sol', -.65, -.45, .62, b=.015); box(1.0, -.1, .75, .75, .5, 1.1, 'azul', .06); placa(estrella(.22), .06, 'blanco', 1.0, -.38, .8, b=.01)
    with en(.35, -.35, 1.6, e=.62): box(0, 0, 0, .55, .3, .5, 'piel', .13); tubo([(-.05, 0, .2), (.02, 0, .72)], .12, 'piel', **S); [tubo([(-.1, -.17, .15 - .13 * i), (.25, -.17, .15 - .13 * i)], .075, 'piel', **S) for i in range(4)]
    tubo([(-.35, -.05, 1.0), (.05, -.25, 1.05), (.32, -.32, 1.38)], .11, 'rojo'); [placa(estrella(.16), .06, 'sol', .55 + .32 * i, -.1, 2.15, b=.012) for i in range(4)]
@f
def venue():
    placa([(-1.6, 0), (-1.6, .8), (-1.1, 1.35), (0, 1.6), (1.1, 1.35), (1.6, .8), (1.6, 0)], 1.1, 'morado', b=.08); box(0, -.58, .5, 2.4, .08, .85, 'oscuro', .02); [box(-.95 + .48 * i, -.63, .42, .34, .05, .68, 'luz-sol', .02) for i in range(5)]; box(0, -.75, 1.12, 2.0, .2, .4, 'rojo', .05); txt('EVENT', 0, -.88, 1.12, .33, 'blanco'); [bandera(x, 0, 1.3, .8, c, .4) for x, c in ((-.8, 'sol'), (0, 'verde'), (.8, 'azul'))]; 
    with en(1.75, -.7, 0): cyl(0, 0, .5, .02, .85, 'rojo', r2=.3, b=.01); sph(0, 0, 1.02, .33, 'rojo'); sph(0, -.28, 1.04, .12, 'blanco')
    cyl(0, -.1, -.05, 2.0, .1, 'gris')
@f
def draft():
    with en(ry=5):
        box(.12, .1, -.06, 1.9, .06, 2.4, 'gris', .02); box(0, 0, 0, 1.9, .08, 2.4, 'blanco', .02); box(-.2, -.05, .88, 1.1, .04, .18, 'gris', .02); tubo([(-.8, -.1, .84), (-.45, -.1, .93), (-.1, -.1, .83), (.25, -.1, .93), (.42, -.1, .86)], .035, 'rojo'); lineas(0, -.05, .45, 6, 1.5, 'acero', .26, .08); [tubo([(a, -.09, z), (b, -.09, z + .02)], .035, 'rojo', **S) for a, b, z in ((-.65, .1, .19), (.0, .7, -.33))]; tor(.35, -.08, .45, .3, .035, 'rojo', rot=(90, 0, 0)); tubo([(-.7, -.09, -.75), (-.55, -.09, -.6), (-.45, -.09, -.8), (-.3, -.09, -.62)], .03, 'rojo')
    with en(.55, -.15, -.72, ry=40, rx=14): cyl(0, 0, .1, .02, .22, 'piel', r2=.12, b=.005); cyl(0, 0, .8, .13, 1.2, 'sol', b=.02, n=6); cyl(0, 0, 1.46, .135, .14, 'gris'); cyl(0, 0, 1.6, .13, .18, 'rosa')
@f
def outage():
    edificio(-.95, .2, 1.0, 1.75, '#454a66', 3, 2, .8, '#5b6480', 'oscuro'); edificio(.2, .3, .9, 1.25, '#3b3f5a', 2, 2, .8, '#5b6480', 'oscuro', False); cyl(1.35, 0, 1.1, .07, 2.2, 'madera'); box(1.35, 0, 1.95, .9, .1, .1, 'madera', .02); tubo([(1.0, 0, 2.0), (.8, 0, 1.6), (.72, -.2, 1.1)], .025, 'oscuro'); tubo([(1.7, 0, 2.0), (1.85, 0, 1.4), (1.8, -.3, .3)], .025, 'oscuro'); placa(estrella(.17, 6, .4), .05, 'luz-sol', .72, -.25, 1.05, b=.01)
    with en(.3, -.65, 2.5, e=.75): sph(0, 0, .3, .55, 'gris'); cyl(0, 0, -.28, .27, .3, 'acero'); sph(0, 0, -.45, .15, 'oscuro'); equis(0, -.6, .3, 1.3, 'rojo', .1)
@f
def workforce():
    g = (('azul', 'sol', 'piel', 1), ('naranja', 'blanco', 'piel2', 0), ('verde', 'rojo', 'piel', 1), ('morado', 'sol', 'piel2', 1), ('rojo', 'blanco', 'piel', 0), ('turquesa', 'naranja', 'piel2', 1))
    for i, (c, h, p, k) in enumerate(g):
        x, y = -1.05 + 1.05 * (i % 3) + (.0 if i < 3 else .0), (.55 if i < 3 else -.45); z = .3 if i < 3 else 0
        if i < 3: box(x, y, .15, 1.0, .7, .3, 'gris', .03)
        persona(x, y, c, .95, p, z=z)
        if k: sph(x, y, z + 1.27, .32, h, (1, 1.05, .8)); cyl(x, y - .03, z + 1.24, .38, .06, h, b=.02)
consensus.v = (-12, 26, True); expertise.v = resignation.v = endorsement.v = venue.v = outage.v = workforce.v = (-12, 14, True); draft.v = (-12, 8, False)

def web(png, n=.11):
    """Guarda la copia .webp que va en figuras/: la sombra del piso se desvanece antes del borde del cuadro."""
    from PIL import Image
    im = Image.open(png).convert('RGBA'); l = im.size[0]; A = im.getchannel('A')
    for y in range(l):
        for x in range(l):
            a, k = A.getpixel((x, y)), min(x, y, l - 1 - x, l - 1 - y) / (l * n)
            if a < 160 and k < 1: A.putpixel((x, y), int(a * k * k))
    im.putalpha(A); im.save(png[:-3] + 'webp', quality=86, method=6)

def corre(F, ruta, k, n, solo):
    for i, (w, fn) in enumerate(F.items()):
        if i % n != k or (solo and w not in solo) or (not solo and os.path.exists(f'{ruta}/{w}.png')): continue
        limpia()
        try: fn(); render(f'{ruta}/{w}.png', *getattr(fn, 'v', (-24, 18, True))); web(f'{ruta}/{w}.png')
        except Exception as e: print('FALLA', w, repr(e), flush=True)
    print('listo', k, flush=True)

if __name__ == '__main__':
    a = sys.argv[1:]; ruta = a[0]; lado = int(a[1]) if len(a) > 1 else 360; m = int(a[2]) if len(a) > 2 else 48; k, n = map(int, a[3].split('/')) if len(a) > 3 else (0, 1); solo = a[4:]
    escena(lado, m)
    if solo == ['camina']: # tira de 8 cuadros del perro caminando: figuras/anda/dog.webp
        from PIL import Image, ImageChops
        def borde(im, n=.09): # la sombra se desvanece antes del borde del cuadro
            m = Image.new('L', im.size); w = im.size[0]; m.putdata([int(255 * min(1, min(x, w - 1 - x, w - 1 - y) / (w * n))) for y in range(w) for x in range(w)]); im.putalpha(ImageChops.multiply(im.getchannel('A'), m)); return im
        fija, tira = {}, Image.new('RGBA', (lado * 8, lado))
        for i in range(8): limpia(); perro(i / 8); render(f'{ruta}/anda{i}.png', fija=fija); tira.paste(borde(Image.open(f'{ruta}/anda{i}.png')), (i * lado, 0))
        tira.save(f'{ruta}/dog-anda.webp', quality=70, alpha_quality=70, method=6); sys.exit()
    corre(F, ruta, k, n, solo)
