# Crea la música de fondo de la página: python3 herramientas/musica.py salida.wav
# Pieza original, sin letra ni melodía que seguir: acordes largos, 60 pulsos por
# minuto, notas suaves de la escala pentatónica y poca energía donde vive la voz.
import sys, wave
import numpy as np
HZ, T = 44100, 80  # el final empalma con el inicio: todo se escribe en círculo
N = HZ * T
azar = np.random.default_rng(7)
hz = lambda n: 440 * 2 ** ((n - 69) / 12)

def pon(pista, s, en, izq, der):
    i = (int(en * HZ) + np.arange(len(s))) % N
    np.add.at(pista[0], i, s * izq); np.add.at(pista[1], i, s * der)

def colchon(n, dura, vol):
    m = int(dura * HZ); t = np.arange(m) / HZ
    env = np.sin(np.pi * np.clip(t / dura, 0, 1)) ** 1.3
    s = sum(a * np.sin(2 * np.pi * hz(n) * k * t * (1 + d) + azar.uniform(0, 6.28)) for k, a in ((1, 1), (2, .22), (3, .06)) for d in (-.0012, .0012))
    return s * env * vol * (1 + .08 * np.sin(2 * np.pi * .19 * t))

def piano(n, vol):
    dura = 4.5; t = np.arange(int(dura * HZ)) / HZ
    s = sum(a * np.sin(2 * np.pi * hz(n) * k * (1 + .0004 * k * k) * t) * np.exp(-t * c) for k, a, c in ((1, 1, 1.1), (2, .28, 1.9), (3, .09, 3), (4, .03, 4.5)))
    return s * np.minimum(1, t / .018) * vol * np.minimum(1, (dura - t) / .3)

# Diez acordes de ocho segundos, en do mayor; nunca hay tensión que pida atención.
ACORDES = [(36, 55, 59, 62, 64), (33, 55, 60, 64, 67), (41, 57, 60, 64, 67), (43, 57, 60, 62, 67), (40, 55, 59, 62, 67),
           (33, 57, 60, 64, 71), (38, 57, 60, 65, 69), (43, 55, 60, 62, 69), (41, 57, 60, 67, 69), (43, 59, 62, 64, 69)]
base, notas = np.zeros((2, N)), np.zeros((2, N))
for i, (bajo, *voces) in enumerate(ACORDES):
    pon(base, colchon(bajo, 11, .07), i * 8 - 1.5, 1, 1)
    for j, n in enumerate(voces):
        x = .3 + .4 * j / 3
        pon(base, colchon(n, 11.5, .075), i * 8 - 1.7 + j * .15, np.cos(x * 1.57), np.sin(x * 1.57))
    alta = [n + 12 for n in voces if (n % 12) in (0, 2, 4, 7, 9)]
    for paso in sorted(azar.choice([0, 1, 2, 3, 4, 5, 6, 7], 3, replace=False)):
        x = azar.uniform(.3, .7)
        pon(notas, piano(int(azar.choice(alta)), azar.uniform(.05, .085)), i * 8 + paso + azar.uniform(0, .03), np.cos(x * 1.57), np.sin(x * 1.57))

# Sala grande: ruido que se apaga, aplicado en círculo para que no haya corte.
m = int(4 * HZ); t = np.arange(m) / HZ; f = np.fft.rfftfreq(N, 1 / HZ)
def filtra(x, corte, orden=2): return np.fft.irfft(np.fft.rfft(x) / (1 + (f / corte) ** (2 * orden)) ** .5, N)
sala = np.zeros((2, N)); sala[:, :m] = azar.normal(size=(2, m)) * np.exp(-t * 1.9) * np.minimum(1, t / .03)
fin = np.zeros((2, N))
for c in (0, 1):
    seco = base[c] * .8 + notas[c]; r = np.fft.rfft(filtra(sala[c], 2600)); r /= np.sqrt((np.fft.irfft(r, N) ** 2).sum())
    fin[c] = filtra(seco + .55 * np.fft.irfft(np.fft.rfft(base[c] * .35 + notas[c] * 1.3) * r, N), 4200)
fin -= fin.mean(1, keepdims=True); fin *= .5 / np.abs(fin).max()
# Medio segundo repetido a cada lado: el reproductor da la vuelta en esa zona.
b = HZ // 2; fin = np.concatenate([fin[:, -b:], fin, fin[:, :b]], 1)
with wave.open(sys.argv[1], 'wb') as w:
    w.setnchannels(2); w.setsampwidth(2); w.setframerate(HZ); w.writeframes((fin.T * 32767).astype('<i2').tobytes())
