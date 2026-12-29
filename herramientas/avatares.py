"""Avatares de la tienda: python3 herramientas/avatares.py carpeta [lado] [nombres...]
Guarda figuras/avatares/*.webp si la carpeta es figuras/avatares; si no, solo los PNG."""
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from base3d import *
F = {}
def f(fn): F[fn.__name__] = fn; return fn
K = (-1, 1); S = dict(suave=False)

def cuerpo(c, cuello=None): cyl(0, 0, -.12, .62, .6, c, r2=.4, b=.2); cyl(0, 0, .3, .22, .3, cuello or c)
def ojos(z=1.02, x=.23, y=-.55, r=.085, c='oscuro'):
    for k in K: sph(k * x, y, z, r, c, (1, .7, 1.15)); sph(k * x + .025, y - .055, z + .035, r * .32, 'blanco')
def rubor(z=.82, x=.38, y=-.47): [sph(k * x, y, z, .08, 'rosa', (1, .4, .7)) for k in K]
def boca(z=.7, w=.13, y=-.6, c='#7a2b2b'): tubo([(-w, y + .03, z + .05), (0, y, z - .03), (w, y + .03, z + .05)], .024, c)
def orejas(c, dentro, x=.42, z=1.5, r=.2, h=.42, g=18):
    for k in K: cyl(k * x, .02, z, r, h, c, r2=.03, rot=(0, k * g, 0), b=.04); cyl(k * x, -.07, z - .02, r * .62, h * .74, dentro, r2=.02, rot=(0, k * g, 0), b=.02)
def redondas(c, dentro, x=.47, z=1.45, r=.22):
    for k in K: sph(k * x, .03, z, r, c, (1, .6, 1)); sph(k * x, -.08, z, r * .6, dentro, (1, .5, 1))

@f
def gato():
    c = '#f0a04b'; cuerpo('azul', c); sph(0, 0, .95, .62, c, (1.06, .95, .95)); orejas(c, 'rosa'); ojos(); rubor()
    [sph(k * .1, -.55, .8, .13, 'blanco', (1, .6, .8)) for k in K]; sph(0, -.64, .87, .05, 'rosa')
    [tubo([(k * .28, -.55, .8 + j), (k * .72, -.5, .82 + j * 2.6)], .014, 'oscuro', **S) for k in K for j in (-.03, .03)]
    [box(x, -.32, 1.45 - abs(x) * .3, .07, .3, .2, '#c9722a', .03, (-38, 0, 0)) for x in (-.16, 0, .16)]
@f
def perro():
    c = '#c98545'; cuerpo('rojo', c); sph(0, 0, .97, .6, c, (1, .95, 1.02)); [sph(k * .58, .02, .98, .22, 'cafe', (.55, .8, 1.75), (0, -k * 12, 0)) for k in K]
    sph(0, -.48, .78, .25, 'blanco', (1.15, .8, .85)); sph(0, -.69, .88, .085, 'oscuro', (1.2, .8, .85)); ojos(1.08); sph(0, -.6, .6, .09, 'rosa', (.8, .5, 1.1)); sph(.23, -.48, 1.12, .17, '#e6b27c', (1, .4, 1.1)); ojos(1.08)
@f
def conejo():
    c = '#f4eee6'; cuerpo('rosa', c); sph(0, 0, .92, .6, c, (1, .95, .98))
    for k in K: sph(k * .24, .05, 1.72, .17, c, (1, .6, 2.6), (0, k * 9, 0)); sph(k * .24, -.04, 1.72, .1, 'rosa', (1, .5, 2.8), (0, k * 9, 0))
    ojos(.98); rubor(.8); sph(0, -.6, .84, .055, 'rosa', (1.2, .7, .8)); boca(.72, .09); box(0, -.58, .64, .13, .05, .13, 'blanco', .02)
@f
def rana():
    c = '#5cc24a'; cuerpo('sol', c); sph(0, 0, .85, .64, c, (1.12, .95, .82))
    for k in K: sph(k * .33, -.08, 1.32, .23, c); sph(k * .33, -.22, 1.35, .16, 'blanco'); sph(k * .33, -.36, 1.36, .08, 'oscuro')
    tubo([(-.4, -.47, .82), (-.2, -.6, .7), (.2, -.6, .7), (.4, -.47, .82)], .026, '#22602a'); rubor(.86, .5, -.36)
@f
def buho():
    c = '#8a5a3a'; cuerpo('morado', c); sph(0, 0, .95, .62, c, (1.02, .95, 1.02)); orejas(c, '#6b4027', .4, 1.5, .16, .36, 24)
    for k in K: sph(k * .24, -.42, 1.02, .25, 'crema', (1, .55, 1)); sph(k * .24, -.56, 1.02, .14, 'sol', (1, .5, 1)); sph(k * .24, -.62, 1.02, .075, 'oscuro')
    cyl(0, -.62, .8, .09, .22, 'naranja', r2=.01, rot=(155, 0, 0))
@f
def pinguino():
    c = '#27335c'; cuerpo(c); sph(0, -.24, -.05, .42, 'blanco', (.95, .7, .8)); sph(0, 0, .95, .61, c); [sph(k * .19, -.2, .97, .39, 'blanco', (.85, 1, 1.05)) for k in K]; sph(0, -.24, .74, .35, 'blanco', (1.1, 1, .8))
    ojos(1.04, .2, -.575, .075); cyl(0, -.7, .86, .11, .26, 'naranja', r2=.02, rot=(100, 0, 0)); rubor(.84, .36, -.5)
    tor(0, 0, .36, .34, .1, 'rojo'); box(.22, -.34, .16, .16, .1, .36, 'rojo', .04, (0, 10, 0))
@f
def oso():
    c = '#8d5a34'; cuerpo('verde', c); sph(0, 0, .95, .62, c); redondas(c, '#d9a978'); sph(0, -.45, .8, .27, '#e2b98a', (1.1, .75, .85)); sph(0, -.65, .9, .08, 'oscuro', (1.25, .8, .8)); boca(.75, .1, -.66); ojos(1.08)
@f
def zorro():
    c = '#ee7328'; cuerpo('turquesa', c); sph(0, 0, .97, .6, c, (1.08, .95, .95)); orejas(c, 'oscuro', .44, 1.5, .21, .5)
    [sph(k * .3, -.28, .8, .32, 'blanco', (1, .8, .75)) for k in K]; cyl(0, -.6, .82, .2, .36, 'blanco', r2=.07, rot=(98, 0, 0)); sph(0, -.8, .85, .075, 'oscuro'); ojos(1.06)
@f
def panda():
    cuerpo('lima', 'blanco'); sph(0, 0, .95, .62, 'blanco', (1.05, .95, .97)); redondas('oscuro', 'oscuro')
    for k in K: sph(k * .24, -.45, 1.0, .18, 'oscuro', (.9, .5, 1.2), (0, k * 24, 0)); sph(k * .24, -.555, 1.07, .042, 'blanco')
    sph(0, -.6, .84, .07, 'oscuro', (1.2, .7, .8)); boca(.74, .1); rubor(.78)
@f
def perezoso():
    c = '#a58763'; cuerpo('#7a5d3f', c); sph(0, .02, .95, .62, c, (1.02, .95, 1)); sph(0, -.2, .92, .48, '#ecd9b4', (1, .85, .95))
    for k in K: sph(k * .25, -.52, .96, .17, '#5f452c', (1.25, .5, .7), (0, k * 26, 0)); sph(k * .22, -.6, .98, .06, 'oscuro'); sph(k * .24, -.65, 1.0, .02, 'blanco')
    sph(0, -.62, .82, .09, 'oscuro', (1.3, .7, .8)); tubo([(-.26, -.5, .74), (0, -.6, .64), (.26, -.5, .74)], .024, '#5f3720'); [sph(x, -.2, 1.5, .13, c, (.8, 1, 1.2), (0, x * 90, 0)) for x in (-.18, 0, .18)]
@f
def tucan():
    c = '#22253f'; cuerpo(c); sph(0, -.22, .02, .42, 'sol', (.95, .7, .9)); sph(0, 0, 1.0, .58, c); sph(0, -.2, .82, .42, 'sol', (1, .85, .8))
    for k in K: sph(k * .3, -.42, 1.14, .16, 'turquesa', (.8, .5, 1)); sph(k * .3, -.5, 1.14, .08, 'oscuro'); sph(k * .3 + .02, -.56, 1.17, .025, 'blanco')
    sph(.0, -.72, .98, .26, 'lima', (.8, 1.35, .75), (12, 0, 0)); sph(.0, -1.0, .88, .16, 'rojo', (.8, 1, .85)); sph(0, -.66, .84, .2, 'naranja', (.85, 1.2, .5), (12, 0, 0))
tucan.v = (-34, 8)
@f
def robot():
    cuerpo('acero', 'oscuro'); box(0, 0, .98, 1.15, .9, .95, 'cielo', .2); box(0, -.42, 1.02, .88, .14, .56, 'oscuro', .12); [cyl(k * .2, -.5, 1.06, .1, .06, 'luz-sol', 'y') for k in K]; tubo([(-.14, -.5, .86), (0, -.5, .82), (.14, -.5, .86)], .024, 'luz-sol')
    [cyl(k * .62, 0, .98, .16, .16, 'naranja', 'x') for k in K]; cyl(0, 0, 1.58, .035, .3, 'acero'); sph(0, 0, 1.78, .11, 'rojo'); cyl(0, -.42, -.05, .1, .1, 'rojo', 'y')
@f
def fantasma():
    c = '#f3f0ff'; sph(0, 0, .8, .64, c, (1, .92, 1.25)); cyl(0, 0, .25, .66, .9, c, r2=.6, b=.02); [sph(.47 * math.cos(a), .47 * math.sin(a), -.2, .2, c) for a in [math.pi * i / 4 for i in range(8)]]
    ojos(1.0, .22, -.52, .11); sph(0, -.6, .74, .1, 'oscuro', (.9, .5, 1.1)); rubor(.82, .42, -.46); [sph(k * .72, -.2, .5, .17, c, (1.2, .9, .8), (0, -k * 30, 0)) for k in K]
@f
def extraterrestre():
    c = '#8fdc5c'; cuerpo('morado', c); sph(0, 0, 1.0, .62, c, (1.08, .92, 1.0)); sph(0, -.08, .7, .4, c, (1, .95, .8))
    for k in K: sph(k * .26, -.48, 1.02, .19, 'oscuro', (.85, .5, 1.25), (0, k * 24, 0)); sph(k * .21, -.6, 1.12, .045, 'blanco'); tubo([(k * .2, 0, 1.5), (k * .3, 0, 1.8), (k * .4, -.05, 1.9)], .035, c); sph(k * .4, -.05, 1.92, .09, 'sol')
    boca(.62, .1, -.52, '#2f6a2a')
@f
def pirata():
    p = 'piel2'; cuerpo('rojo', p); sph(0, 0, .95, .6, p, (.97, .95, 1.03)); sph(0, 0, 1.32, .62, 'oscuro', (1.05, 1, .55)); placa([(-.85, 0), (-.55, .42), (0, .58), (.55, .42), (.85, 0), (0, .1)], .16, 'oscuro', 0, -.46, 1.28, b=.05); sph(0, -.6, 1.6, .11, 'blanco'); [sph(k * .04, -.7, 1.61, .025, 'oscuro') for k in K]; [tubo([(-.14, -.6, 1.46 + (.08 if k > 0 else 0)), (.14, -.6, 1.46 + (.08 if k < 0 else 0))], .025, 'blanco', **S) for k in K]
    sph(-.22, -.54, 1.0, .08, 'oscuro'); sph(-.2, -.6, 1.03, .025, 'blanco'); cyl(.22, -.54, 1.0, .15, .06, 'oscuro', 'y'); tubo([(.33, -.5, 1.08), (.56, -.2, 1.22)], .024, 'oscuro', **S); sph(0, -.6, .87, .075, p); sph(0, -.38, .62, .34, 'cafe', (1.05, .7, .7)); boca(.7, .13, -.62, '#fdfaf2'); tor(-.6, -.05, .78, .09, .025, 'oro', 'x')
@f
def ninja():
    c = '#2b2a45'; cuerpo(c); sph(0, 0, .95, .62, c); sph(0, -.1, 1.0, .57, 'piel', (1.0, .98, .36)); ojos(1.0, .21, -.62, .085); [box(k * .22, -.62, 1.14, .22, .05, .05, c, .02, (0, k * 16, 0)) for k in K]
    tor(0, 0, 1.24, .575, .075, 'rojo'); box(.55, .3, 1.2, .5, .06, .16, 'rojo', .03, (0, 24, 30)); box(.55, .3, 1.02, .5, .06, .16, 'rojo', .03, (0, 50, 30))
@f
def astronauta():
    p = 'piel'; cuerpo('blanco'); box(0, -.42, -.05, .42, .16, .26, 'azul', .05); [sph(x, -.51, -.05, .045, c) for x, c in ((-.1, 'rojo'), (0, 'sol'), (.1, 'lima'))]; tor(0, 0, .3, .42, .1, 'gris')
    sph(0, .08, .95, .74, 'blanco'); sph(0, -.26, .95, .55, 'oscuro', (1.05, .8, .95)); sph(0, -.3, .93, .5, p, (1, .85, .92)); sph(0, -.28, 1.2, .43, 'cafe', (1.02, .9, .5)); ojos(.96, .19, -.7, .07); rubor(.82, .3, -.64); boca(.76, .11, -.71); sph(0, -.72, .87, .055, p); [cyl(k * .74, .05, .95, .17, .14, 'naranja', 'x') for k in K]
@f
def unicornio():
    c = '#fbf3ff'; cuerpo('turquesa', c); sph(0, 0, 1.0, .58, c, (.98, .95, 1.02)); sph(0, -.42, .76, .32, '#ffd3e6', (1.05, .85, .8)); [sph(k * .1, -.68, .8, .035, '#b0628c') for k in K]; boca(.66, .1, -.66, '#b0628c'); orejas(c, 'rosa', .38, 1.55, .13, .34, 14)
    cyl(0, -.3, 1.76, .13, .62, 'oro', r2=.01, rot=(16, 0, 0)); [sph(x, y, z, r, q) for x, y, z, r, q in ((.0, .1, 1.6, .24, 'rosa'), (.26, .18, 1.52, .22, 'morado'), (.5, .22, 1.3, .22, 'cielo'), (.6, .24, 1.02, .21, 'rosa'), (.62, .22, .74, .2, 'morado'), (-.24, .14, 1.55, .2, 'cielo'))]; ojos(1.06, .24, -.5)
@f
def dragon():
    c = '#19a974'; cuerpo(c); sph(0, -.24, -.05, .4, 'sol', (.9, .7, .85)); sph(0, 0, .98, .6, c, (1.02, .95, 1)); sph(0, -.45, .76, .34, '#4cc994', (1.1, .9, .72)); [sph(k * .14, -.74, .85, .045, 'oscuro') for k in K]; tubo([(-.25, -.62, .68), (0, -.76, .6), (.25, -.62, .68)], .024, 'oscuro'); [cyl(k * .13, -.72, .57, .04, .1, 'blanco', r2=.005, rot=(180, 0, 0), b=.01) for k in K]
    ojos(1.1, .25, -.5, .1); [cyl(k * .34, .06, 1.62, .11, .46, 'crema', r2=.01, rot=(-10, k * 22, 0)) for k in K]; [cyl(0, -.2 + i * .22, 1.6 - i * i * .05, .11, .26, 'naranja', r2=.01, rot=(-i * 24 + 10, 0, 0)) for i in range(3)]; [placa([(0, 0), (.5, .42), (.46, .08), (.6, -.1), (.3, -.12)], .06, 'naranja', k * .3, .2, .16, (0, 0, 0) if k > 0 else (0, 0, 180)) for k in K]
@f
def corona():
    p = 'piel2'; cuerpo('morado', p); tor(0, 0, .26, .4, .12, 'blanco'); sph(0, 0, .95, .6, p, (.97, .95, 1.03)); [sph(k * .5, .12, .8, .26, 'oscuro', (.8, 1, 1.9)) for k in K]; sph(0, .1, 1.18, .61, 'oscuro', (1.03, 1, .7)); sph(-.14, -.34, 1.38, .24, 'oscuro', (1.6, .7, .55), (0, -14, 0)); ojos(.98, .22); rubor(.8); boca(.72); sph(0, -.6, .87, .065, p)
    cyl(0, 0, 1.6, .42, .18, 'oro', r2=.46, b=.03); [cyl(.42 * math.cos(a), .42 * math.sin(a), 1.8, .12, .3, 'oro', r2=.02, b=.02) for a in [math.pi * i / 4 for i in range(8)]]; [sph(.44 * math.cos(a), .44 * math.sin(a), 1.98, .06, 'rojo') for a in [math.pi * i / 4 for i in range(8)]]; sph(0, -.47, 1.6, .075, 'turquesa')

if __name__ == '__main__':
    ruta, lado, solo = sys.argv[1], int(sys.argv[2]) if len(sys.argv) > 2 else 240, sys.argv[3:]; os.makedirs(ruta, exist_ok=True); escena(lado, 24)
    for n, fn in F.items():
        if solo and n not in solo: continue
        limpia(); fn(); render(f'{ruta}/{n}.png', *getattr(fn, 'v', (-14, 6)), False)
