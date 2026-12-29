// Música de fondo: una pieza de 80 segundos hecha para esta página
// (herramientas/musica.py) que se repite sin corte. Empieza con el primer toque,
// calla con la pestaña oculta y baja mientras habla la voz.
import { alCambiar, canal, contexto, encendido, volumen } from './sonido.js';

let pieza, fuente, puerta, pidiendo = false, hablando = 0, callada = false;
const debe = () => !callada && encendido() && volumen('musica') > 0 && !document.hidden;
async function empieza() {
  const c = contexto(); if (!c || fuente || pidiendo || !debe()) return;
  pidiendo = true;
  try {
    pieza ||= await fetch(new URL('../musica/calma.mp3', import.meta.url)).then((r) => { if (!r.ok) throw new Error('sin música'); return r.arrayBuffer(); }).then((b) => c.decodeAudioData(b));
    if (!debe() || fuente) return;
    fuente = c.createBufferSource(); fuente.buffer = pieza; fuente.loop = true; fuente.loopStart = 0.4; fuente.loopEnd = 80.4;
    puerta = c.createGain(); puerta.gain.value = 0; fuente.connect(puerta).connect(canal('musica')); fuente.start(0, 0.4); nivel(2.5);
  } catch { /* sin conexión: la página sigue sin música */ } finally { pidiendo = false; }
}
function nivel(s) { if (puerta) puerta.gain.setTargetAtTime(hablando ? 0.3 : 1, contexto().currentTime, s / 3); }
function para() { if (!fuente) return; const f = fuente; puerta.gain.setTargetAtTime(0, contexto().currentTime, 0.12); fuente = puerta = null; setTimeout(() => f.stop(), 600); }
const revisa = () => { if (debe()) empieza(); else para(); };

// En el examen TOEIC no hay música.
export function calla(si) { callada = si; revisa(); }
// La voz avisa cuándo empieza y cuándo termina.
export function habla(si) { hablando = Math.max(0, hablando + (si ? 1 : -1)); nivel(si ? 0.25 : 1.2); }
export function prepararMusica() {
  addEventListener('pointerdown', revisa); addEventListener('keydown', revisa);
  document.addEventListener('visibilitychange', () => { if (fuente || document.hidden || contexto()?.state === 'running') revisa(); });
  alCambiar(revisa);
}
