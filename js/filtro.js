// Nombres de usuario. Como en Roblox, solo letras sin tilde, números y un guion bajo: así no hay
// alfabetos ni símbolos para esconder nada, y lo demás se compara con groserías de muchos idiomas.
import { BIEN, DENTRO, SOLA } from '../data/filtro.js';

export const MIN = 3, MAX = 16;
// Huella de 6 letras (base 36, unos 31 bits) para no traer las palabras escritas en la página.
export function huella(w) {
  let a = 0xdeadbeef, b = 0x41c6ce57; for (let i = 0; i < w.length; i++) { const c = w.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909); return ((a >>> 0) % 2176782336).toString(36).padStart(6, '0');
}
// Letras repetidas ("fuuu") y letras que suenan o se ven igual (k y c, v y b, 4 y a).
export const junta = (w) => w.replace(/(.)\1+/g, '$1');
const CIFRAS = { 0: 'o', 1: 'i', 2: 'z', 3: 'e', 4: 'a', 5: 's', 6: 'g', 7: 't', 8: 'b', 9: 'g' }, SUENA = { k: 'c', q: 'c', v: 'b', z: 's', y: 'i' };
export const iguala = (w) => w.replace(/\d/g, (c) => CIFRAS[c]).replace(/ph/g, 'f').replace(/[kqvzy]/g, (c) => SUENA[c]);

const trozos = (s) => new Set(s.match(/.{6}/g)), dentro = trozos(DENTRO), solas = trozos(SOLA), bien = new RegExp(BIEN.split(' ').join('|'), 'g');
const formas = (w) => { const l = w.replace(/1/g, 'l'), u = w.replace(/v/g, 'u'); return new Set([w, l, u].flatMap((x) => [iguala(x), iguala(junta(x))])); };
const tiene = (w) => { for (let i = 0; i < w.length; i++) for (let j = i + 3; j <= w.length; j++) if (dentro.has(huella(w.slice(i, j)))) return true; return false; };

export function grosero(nombre) {
  const bajo = nombre.toLowerCase(), pega = bajo.replace(/_/g, '');
  if (/kkk|1488|x{3}/.test(pega)) return true;
  // Palabra por palabra: separadas por guion, número o mayúscula; y el nombre entero, con y sin números.
  const suelta = [pega, pega.replace(/\d+/g, ''), pega.replace(/^\d+|\d+$/g, ''), pega.replace(/^x+|x+$/g, ''), ...bajo.split('_'), ...nombre.split(/_|\d+|(?<=[a-z])(?=[A-Z])/).map((w) => w.toLowerCase())].filter((w) => w.length > 1);
  if (suelta.some((w) => [...formas(w)].some((f) => solas.has(huella(f))))) return true;
  // En cualquier parte, después de quitar palabras normales que contienen alguna ("computadora").
  return [pega, pega.replace(/\d/g, '')].some((w) => w.replace(bien, '.').split('.').some((x) => [...formas(x)].some(tiene)));
}

// Devuelve por qué no sirve, o '' si está bien.
export function revisa(nombre) {
  if (!/^[A-Za-z0-9_]*$/.test(nombre)) return 'Usa solo letras sin tilde, números y guion bajo.';
  if (nombre.length < MIN) return `Usa ${MIN} letras o más.`;
  if (nombre.length > MAX) return `Usa ${MAX} letras o menos.`;
  if (/^_|_$|_.*_/.test(nombre)) return 'Usa un solo guion bajo, y no al inicio ni al final.';
  if (!/[a-z]/i.test(nombre)) return 'Agrega al menos una letra.';
  if (/\d{7}/.test(nombre)) return 'Por tu seguridad, no pongas números de teléfono.';
  return grosero(nombre) ? 'Ese nombre no se permite. Prueba con otro.' : '';
}

const A = 'Tucan Panda Zorro Colibri Jaguar Delfin Puma Lince Koala Halcon Tigre Buho Quetzal Iguana'.split(' '), B = 'Veloz Genial Audaz Feliz Sabio Brillante Curioso Valiente Solar Lunar'.split(' ');
export const sugiere = () => { const de = (l) => l[Math.floor(Math.random() * l.length)]; let n; do n = `${de(A)}${de(B)}${10 + Math.floor(Math.random() * 90)}`; while (revisa(n)); return n; };
