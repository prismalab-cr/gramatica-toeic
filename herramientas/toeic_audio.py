"""Graba los audios del Listening con Kokoro 82M (Apache 2.0) y los corta por partes.
  pip install kokoro-onnx soundfile imageio-ffmpeg sherpa-onnx
  node herramientas/toeic_guion.mjs > guion.json
  python3 herramientas/toeic_audio.py guion.json carpeta_modelos toeic/audio [archivos...]
Deja un mp3 por pregunta o conversación y carpeta/cortes/*.json con [inicio, duración] de cada parte.
Cada parte se transcribe con Whisper; si no se entiende igual, se graba otra vez más despacio."""
import sys, json, os, re, subprocess, difflib
from multiprocessing import Pool
import numpy as np
VOZ = dict(N='am_michael', W1='af_heart', W2='af_bella', M1='am_fenrir', M2='am_puck', W3='bf_emma', W4='bf_isabella', M3='bm_george', M4='bm_fable')
SR = 24000
def prepara(mod):
    global K, R
    import onnxruntime as ort, sherpa_onnx, glob
    from kokoro_onnx import Kokoro
    o = ort.SessionOptions(); o.intra_op_num_threads = 1
    K = Kokoro.from_session(ort.InferenceSession(f'{mod}/kokoro-v1.0.onnx', o, providers=['CPUExecutionProvider']), f'{mod}/voices-v1.0.bin')
    d = glob.glob(f'{mod}/sherpa-onnx-whisper-base.en/')[0]
    R = sherpa_onnx.OfflineRecognizer.from_whisper(encoder=d+'base.en-encoder.int8.onnx', decoder=d+'base.en-decoder.int8.onnx', tokens=d+'base.en-tokens.txt', num_threads=1)
NUM = {w: str(i) for i, w in enumerate('zero one two three four five six seven eight nine ten eleven twelve'.split())}
def llano(t):
    t = re.sub(r"[^a-z0-9 ]", '', t.lower().replace('-', ' ')); t = re.sub(r'\bnumber\b', '', t); return ''.join(NUM.get(w, w) for w in t.split())
def oye(a):
    s = R.create_stream(); s.accept_waveform(SR, np.concatenate([np.zeros(6000, 'f4'), a, np.zeros(6000, 'f4')])); R.decode_stream(s); return s.result.text.strip()
def dice(voz, t):
    v = VOZ[voz]; lang = 'en-gb' if v[0] == 'b' else 'en-us'
    if re.fullmatch(r'[A-D]\.', t):  # una letra sola sale mal: se dice dentro de una frase y se corta en la pausa
        if voz == 'M4': return dice('M3', t)  # esta voz pronuncia mal las letras
        fin = {'W3': '! Ten people came.', 'W4': ': on the table.', 'M3': ': on the table.'}.get(voz, '. The answer is here.')
        a, _ = K.create(t[0] + fin, voice=v, speed=.85, lang=lang); c = recorta(primera(a)); cola = recorta(K.create('The answer is here.', voice=v, speed=.95, lang=lang)[0])
        x = oye(np.concatenate([c, np.zeros(4500, 'f4'), cola])); bien = re.match({'A': 'a|hey', 'B': 'be?', 'C': 'c|see', 'D': 'd'}[t[0]] + r'\b', x.lower()); return c, 1 if bien and len(c) < SR else 0, x
    mejor = None
    for vel in (0.96, 0.9, 1.0, 0.86):
        a, _ = K.create(t, voice=v, speed=vel, lang=lang); a = recorta(a); x = oye(a) if len(a) < 28*SR else t
        s = difflib.SequenceMatcher(None, llano(t), llano(x)).ratio()
        if not mejor or s > mejor[1]: mejor = (a, s, x)
        if s > .93: break
    return mejor
def primera(a):
    e = np.array([np.sqrt(np.mean(a[i:i+240]**2)) for i in range(0, len(a)-240, 240)]); m = e > .012*max(1, e.max()/.12); i = int(np.argmax(m))
    for k in range(i+13, len(m)-5):
        if not m[k:k+5].any(): return a[max(0, i*240-500):k*240+500]
    return a
def recorta(a):
    m = np.where(np.abs(a) > .012)[0]; a = a[max(0, m[0]-600): m[-1]+1800].astype('f4')
    fuerte = np.sqrt(np.mean(a[np.abs(a) > .02]**2)); a = a * min(.11/fuerte, .97/np.abs(a).max()); n = 360; a[:n] *= np.linspace(0, 1, n); a[-n:] *= np.linspace(1, 0, n); return a
def hace(x):
    nombre, partes, sal = x; aire = np.zeros(int(.35*SR), 'f4'); todo, cortes, avisos, t = [aire], [], [], len(aire)
    for v, texto in partes:
        a, s, oido = dice(v, texto); cortes.append([round(t/SR, 2), round(len(a)/SR, 2)]); todo += [a, aire]; t += len(a)+len(aire)
        if s < .93: avisos.append([nombre, round(s, 2), texto, oido])
    import imageio_ffmpeg
    subprocess.run([imageio_ffmpeg.get_ffmpeg_exe(), '-y', '-loglevel', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '48k', f'{sal}/{nombre}.mp3'], input=np.concatenate(todo).tobytes(), check=True)
    json.dump(cortes, open(f'{sal}/cortes/{nombre}.json', 'w')); return avisos
if __name__ == '__main__':
    guion, mod, sal, *solo = sys.argv[1:]; os.makedirs(f'{sal}/cortes', exist_ok=True)
    l = [(n, p, sal) for n, p in json.load(open(guion)) if (n in solo if solo else not os.path.exists(f'{sal}/cortes/{n}.json'))]
    with Pool(4, prepara, (mod,)) as pool:
        for av in pool.imap_unordered(hace, sorted(l, key=lambda x: -sum(len(p[1]) for p in x[1]))):
            for a in av: print(a, flush=True)
    # Los cortes de todos quedan en data/toeic/cortes.js, que es lo que lee la página.
    js = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../data/toeic/cortes.js'); C = {}
    if os.path.exists(js): C = json.loads(open(js).read().split('CORTES = ')[1].rstrip(';\n'))
    for f in os.listdir(f'{sal}/cortes'): C[f[:-5]] = json.load(open(f'{sal}/cortes/{f}'))
    open(js, 'w').write('// Lo escribe herramientas/toeic_audio.py: [inicio, duración] en segundos de cada parte de toeic/audio/*.mp3.\nexport const CORTES = ' + json.dumps(dict(sorted(C.items())), separators=(',', ':')) + ';\n')
    print('listo', len(l))
