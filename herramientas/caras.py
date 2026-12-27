"""Personajes de los diálogos: python3 herramientas/caras.py carpeta"""
import os, sys; sys.path.insert(0, os.path.dirname(__file__))
from base3d import *
def cara(ropa, piel, pelo, corte, gafas=False):
    cyl(0,0,-.12,.62,.6,ropa,r2=.4,b=.2); cyl(0,0,.3,.2,.3,piel); sph(0,0,.95,.62,piel,(1,.95,1.05))
    if corte=='corto': sph(0,.1,1.2,.64,pelo,(1.03,1,.72)); sph(.12,-.34,1.48,.26,pelo,(1.6,.8,.6),(0,14,0))
    if corte=='largo': sph(0,.12,1.18,.66,pelo,(1.06,1,.78)); [sph(k*.55,.12,.62,.27,pelo,(.8,1,2.3)) for k in(-1,1)]; sph(-.14,-.36,1.47,.25,pelo,(1.7,.75,.6),(0,-14,0))
    if corte=='mono': sph(0,.12,1.18,.65,pelo,(1.05,1,.76)); sph(0,.2,1.86,.28,pelo); sph(.0,-.36,1.5,.22,pelo,(2.1,.6,.5))
    if corte=='rizo': [sph(.55*math.cos(t),.05+.12*math.sin(3*t),1.28+.42*math.sin(t),.25,pelo) for t in [math.pi*i/9 for i in range(10)]]; sph(0,.2,1.25,.6,pelo)
    if corte=='barba': sph(0,.12,1.22,.64,pelo,(1.03,1,.7)); sph(0,-.1,.58,.44,pelo,(1.1,1,.7)); 
    for k in(-1,1): sph(k*.22,-.55,1.0,.07,'oscuro'); sph(k*.24,-.6,1.03,.02,'blanco'); sph(k*.6,0,.92,.12,piel); box(k*.22,-.57,1.17,.18,.05,.045,pelo,.02,(0,k*8,0)); sph(k*.36,-.5,.8,.08,'rosa',(1,.35,.7))
    sph(0,-.62,.88,.07,piel); tubo([(-.15,-.56,.72),(0,-.6,.65),(.15,-.56,.72)],.028,'#b5383a')
    if gafas: [tor(k*.22,-.6,1.0,.16,.025,'oscuro','y') for k in(-1,1)]; box(0,-.62,1.0,.12,.03,.03,'oscuro',.01)
L=[('m0','rojo','piel','cafe','largo'),('m1','turquesa','piel2','oscuro','rizo'),('m2','morado','piel','naranja','mono'),('m3','sol','piel2','oscuro','mono',True),
   ('h0','azul','piel2','oscuro','corto'),('h1','verde','piel','cafe','barba'),('h2','naranja','piel','oscuro','corto',True),('h3','rosa','piel2','cafe','rizo')]
escena(200,24)
for n,*a in L: limpia(); cara(*a); render(f'{sys.argv[1]}/{n}.png',-14,6,False)
