"""Copias de 180 px de cada figura para donde se ven pequeñas (inicio, camino de cada nivel).
python3 herramientas/chicas.py"""
import glob, os
from PIL import Image
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..'))
for r in glob.glob('figuras/*.webp') + glob.glob('figuras/personas/*.webp'):
    d = r.replace('figuras/', 'figuras/chicas/', 1); os.makedirs(os.path.dirname(d), exist_ok=True)
    im = Image.open(r).convert('RGBA'); im.thumbnail((180, 180), Image.LANCZOS); im.save(d, quality=80, method=6)
