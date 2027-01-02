// Sonidos hechos en el momento con Web Audio (sin archivos).
const CLAVE = 'gramatica-sonido';
let ctx, activo = true;
try { activo = localStorage.getItem(CLAVE) !== 'no'; } catch { /* sin almacenamiento */ }
export const encendido = () => activo;

// Volumen de cada cosa, de 0 a 100. El botón de la barra calla todo a la vez.
const VOL = 'gramatica-volumen', vol = { voz: 100, efectos: 80, musica: 35 }, canales = {}, oyentes = new Set();
try { for (const [k, v] of Object.entries(JSON.parse(localStorage.getItem(VOL)) || {})) if (k in vol && v >= 0 && v <= 100) vol[k] = v; } catch { /* sin almacenamiento */ }
export const volumen = (k) => vol[k];
export const alCambiar = (f) => oyentes.add(f);
const fuerza = (k) => (vol[k] / 100) ** 1.5; // en curva, el oído lo siente parejo
export function ponVolumen(k, v) {
  vol[k] = v; try { localStorage.setItem(VOL, JSON.stringify(vol)); } catch { /* sin almacenamiento */ }
  if (canales[k]) canales[k].gain.setTargetAtTime(fuerza(k), ctx.currentTime, 0.03);
  oyentes.forEach((f) => f());
}
// Salida de cada cosa: 'voz', 'efectos' o 'musica'.
export function canal(k) {
  if (!canales[k]) { canales[k] = ctx.createGain(); canales[k].gain.value = fuerza(k); canales[k].connect(ctx.destination); }
  return canales[k];
}
export function alternar() {
  activo = !activo;
  try { localStorage.setItem(CLAVE, activo ? 'si' : 'no'); } catch { /* sin almacenamiento */ }
  if (activo) sonar('bien');
  oyentes.forEach((f) => f());
  return activo;
}
// El navegador solo permite audio después de un toque.
export function preparar() {
  const A = globalThis.AudioContext || globalThis.webkitAudioContext;
  if (!A) return;
  ctx ||= new A();
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
}
function nota(f, en, dur, vol, tipo = 'sine', hasta = f) {
  const t = ctx.currentTime + en, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = tipo; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(hasta, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(canal('efectos')); o.start(t); o.stop(t + dur + 0.02);
}
function soplo(dur, vol, de, a) {
  const n = ctx.sampleRate * dur, b = ctx.createBuffer(1, n, ctx.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.sin((i / n) * Math.PI);
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), t = ctx.currentTime;
  s.buffer = b; f.type = 'bandpass'; f.Q.value = 1.2; f.frequency.setValueAtTime(de, t); f.frequency.exponentialRampToValueAtTime(a, t + dur);
  g.gain.value = vol; s.connect(f).connect(g).connect(canal('efectos')); s.start();
}
// Marimba y campana: cada nota suma parciales afinados que se apagan antes que
// la base. Ataque corto, caída suave y un eco leve; nunca dos veces igual.
let sala;
function salida() {
  if (sala?.c === ctx) return sala.e;
  const e = ctx.createGain(), filtro = ctx.createBiquadFilter(), eco = ctx.createDelay(0.5), vuelve = ctx.createGain(), moja = ctx.createGain();
  filtro.type = 'lowpass'; filtro.frequency.value = 5200; eco.delayTime.value = 0.13; vuelve.gain.value = 0.32; moja.gain.value = 0.22;
  e.connect(filtro).connect(canal('efectos')); e.connect(eco).connect(vuelve).connect(eco); eco.connect(moja).connect(filtro);
  sala = { c: ctx, e }; return e;
}
function tecla(semitonos, en, vol = 0.2, dura = 0.55) {
  const f = 523.25 * 2 ** ((semitonos + (Math.random() - 0.5) * 0.08) / 12), t = ctx.currentTime + en, v = vol * (0.92 + Math.random() * 0.16);
  for (const [n, x, d] of [[1, 1, 1], [2, 0.18, 0.7], [4, 0.26, 0.3], [9.2, 0.05, 0.1]]) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.frequency.value = f * n; g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(v * x, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + dura * d);
    o.connect(g).connect(salida()); o.start(t); o.stop(t + dura * d + 0.02);
  }
}
// Con cada acierto seguido el acorde mayor sube un escalón de la escala
// pentatónica, donde ninguna nota choca; cada cinco, termina en un arpegio largo.
const ESCALA = [0, 2, 4, 7, 9, 12];
let seguidas = 0;
export const racha = (n) => { seguidas = n; };
function acierto() {
  const b = ESCALA[Math.min(Math.max(seguidas - 1, 0), 5)], figura = [[0, 4, 7, 12], [0, 7, 4, 12], [0, 4, 9, 12]][Math.floor(Math.random() * 3)];
  figura.forEach((x, i) => tecla(b + x, i * 0.075, i === 3 ? 0.24 : 0.17, i === 3 ? 0.9 : 0.45));
  tecla(b - 12, 0, 0.12, 0.6);
  if (seguidas && seguidas % 5 === 0) [16, 19, 24].forEach((x, i) => tecla(b + x, 0.34 + i * 0.075, 0.13, 1));
}
const S = {
  clic: () => nota(620, 0, 0.05, 0.08, 'triangle', 420),
  vuela: () => soplo(0.32, 0.16, 500, 2400),
  toc: () => { nota(210, 0, 0.13, 0.35, 'triangle', 95); nota(900, 0, 0.03, 0.1, 'square', 300); },
  bien: acierto,
  mal: () => { tecla(-8, 0, 0.13, 0.28); tecla(-10, 0.12, 0.12, 0.4); }, // dos notas bajas y suaves: avisa sin castigar
  fin: () => { [0, 4, 7, 12, 7, 12, 16, 19].forEach((x, i) => tecla(x, i * 0.1, 0.17, i === 7 ? 1.3 : 0.6)); [-12, -5, 0].forEach((x) => tecla(x, 0.7, 0.09, 1.4)); },
};
// El acierto y el error esperan a que termine de oírse la palabra tocada.
let palabra = Promise.resolve();
export const despuesDe = (p) => { palabra = Promise.race([p.catch(() => {}), new Promise((f) => setTimeout(f, 1300))]); };
const toca = (cual) => { if (activo && ctx?.state === 'running') S[cual]?.(); };
export function sonar(cual) { if (cual === 'bien' || cual === 'mal') palabra.then(() => toca(cual)); else toca(cual); }
export const estrella = (n) => { if (activo && ctx?.state === 'running') { tecla([0, 4, 7, 12, 16][n - 1], 0, 0.18, 0.9); tecla([7, 11, 14, 19, 24][n - 1], 0.07, 0.1, 0.9); } };
// Monedas que caen al saldo, una por cada tiempo de la lista (en segundos). Un tintineo corto que va subiendo
// por la escala, bajito para que muchas no cansen; la última cierra con dos notas. Devuelve cómo cortarlo.
export function monedas(tiempos) {
  if (!activo || ctx?.state !== 'running' || !tiempos.length) return () => {};
  const n = tiempos.length, sube = [0, 2, 4, 7, 9, 12, 14, 16, 19], g = ctx.createGain(), t0 = ctx.currentTime, fuerte = 0.15 / (1 + n / 16);
  const tin = (semis, en, v, dura) => { const f = 1046.5 * 2 ** (semis / 12), t = t0 + en; for (const [m, x, d] of [[1, 1, 1], [2.76, 0.32, 0.45], [5.4, 0.12, 0.18]]) { const o = ctx.createOscillator(), e = ctx.createGain(); o.frequency.value = f * m; e.gain.setValueAtTime(0.0001, t); e.gain.linearRampToValueAtTime(v * x, t + 0.003); e.gain.exponentialRampToValueAtTime(0.0001, t + dura * d); o.connect(e).connect(g); o.start(t); o.stop(t + dura * d + 0.02); } };
  g.connect(salida());
  tiempos.forEach((t, i) => tin(sube[n < 2 ? 4 : Math.round((i / (n - 1)) * Math.min(n + 1, sube.length - 1))], t, fuerte * (0.85 + Math.random() * 0.3), 0.26));
  const fin = tiempos.at(-1) + 0.09; tin(12, fin, 0.09, 0.5); tin(19, fin + 0.08, 0.08, 0.8);
  return () => g.gain.setTargetAtTime(0, ctx.currentTime, 0.03);
}
export const contexto = () => (preparar(), ctx);
// El saludo del zorro: dos notas que suben y un "Hello!" con voz aguda.
let hola;
export async function saludo() {
  if (!activo) return; preparar(); if (!ctx) return;
  hola ||= fetch(new URL('../figuras/zorro/hola.mp3?v=44352480', import.meta.url)).then((r) => { if (!r.ok) throw new Error('sin saludo'); return r.arrayBuffer(); }).then((b) => ctx.decodeAudioData(b)).catch(() => { hola = null; });
  const [b] = await Promise.all([hola, ctx.resume().catch(() => {})]); if (!activo || ctx.state !== 'running') return;
  tecla(7, 0, 0.1, 0.3); tecla(12, 0.09, 0.1, 0.4);
  if (b) { const s = ctx.createBufferSource(); s.buffer = b; s.connect(canal('efectos')); s.start(ctx.currentTime + 0.2); }
}
