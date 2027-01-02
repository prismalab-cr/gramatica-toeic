// Tocar una palabra muestra qué significa y la pronuncia, sin decir qué tipo es.
import { significado } from '../data/diccionario.js';
import { apellidos, ciudades, empresas, nombresPila } from '../data/vocabulario.js';
import { a12, conHora, HORA } from './hora.js';
import { llenaHoja } from './hoja.js';
import { despuesDe, ponVolumen, volumen } from './sonido.js';
import * as Voz from './voz.js';

const NOMBRES = new Set([...apellidos, ...nombresPila, ...ciudades, ...empresas].flatMap((x) => x.split(' ')));
const ALTAVOZ = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/></svg>';
const TRADUCE = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 5h10M8 3v2M11.5 5C10.5 10 7 13 3 15M5 9c1.5 3 4 5 7 6M12 21l4.5-11L21 21M13.7 17h5.700"/></svg>';

let de24 = false;
try { de24 = localStorage.getItem('gramatica-hora') === '24'; } catch { /* sin almacenamiento */ }
export const en24 = () => de24;
export function poner24(si) { de24 = si; try { localStorage.setItem('gramatica-hora', si ? '24' : '12'); } catch { /* sin almacenamiento */ } }

// Convierte cada palabra de un texto (o HTML) en un botón.
export const palabras = (html) => html.replace(/<[^>]*>|&#?\w+;|\S+@\S+|\b\d{1,2}:\d\d(?: [ap]\.m\.)?|\b[ap]\.m\.|[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'’]*(?:-[A-Za-zÀ-ÿ'’]+)*[.,!?;:"”]*/g, (m) => {
  if (/^[<&]|@/.test(m)) return m;
  const [, w, fin] = m.match(/^(\d+:\d\d(?: [ap]\.m\.)?|[ap]\.m\.|.*?)([.,!?;:"”]*)$/), b = `<button class="w"${es(w)}>${w}</button>`;
  return fin ? `<span class="nb">${b}${fin}</span>` : b; // el punto no se va solo a otra línea
});

function explica(w) {
  if (/^\d/.test(w)) { const t = HORA.test(w) ? w : a12(w), [, h, , x] = t.match(HORA); return { es: `${h === '1' ? 'la' : 'las'} ${t.split(' ')[0]} de la ${x === 'a' ? 'mañana' : h === '12' || h < 7 ? 'tarde' : 'noche'}`, nota: HORA.test(w) ? `En 24 horas: ${conHora(t, true, true)}` : `En 12 horas: ${t}` }; }
  if (/^[ap]\.m\.$/.test(w)) return { es: w[0] === 'a' ? 'de la mañana' : 'de la tarde o noche', nota: '' };
  const s = significado(w);
  if (/^[A-ZÀ-Ý]/.test(w) && NOMBRES.has(w)) return { es: 'nombre propio', nota: s ? s.es.split(/[;,]/)[0] : '' };
  return s || { es: 'nombre propio', nota: '' };
}

// Significado corto de una o varias palabras, para verlo debajo sin tocar nada.
export const glosa = (t) => {
  const l = (t.match(/[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'’-]*/g) || []).map((w) => { const x = explica(w); return /nombre propio/.test(x.es) ? w : x.es.replace(/\(.*?\)/g, '').split(/[;,]/)[0].trim(); });
  return l.length ? l.join(' ') : '';
};
export const es = (t) => { const g = glosa(t); return g && g !== t ? ` data-es="${g.replace(/"/g, '')}"` : ''; };

const existe = (t) => !(t.match(/[A-Za-zÀ-ÿ'’-]+/g) || []).some((w) => /no existe/.test(explica(w).es));

/* ---------- Globo con el significado ---------- */
const globo = document.createElement('div');
globo.id = 'globo'; globo.hidden = true; globo.setAttribute('role', 'status');
document.body.append(globo);
let de = null;
export function cerrar() { globo.hidden = true; de?.classList.remove('viendo'); de = null; }
function abrir(el, texto) {
  cerrar(); de = el; el.classList.add('viendo');
  const l = texto.match(/\b\d{1,2}:\d\d(?: [ap]\.m\.)?|\b[ap]\.m\.|[A-Za-zÀ-ÿ][A-Za-zÀ-ÿ'’-]*/g) || [], una = l.length === 1;
  globo.innerHTML = `<button class="u" aria-label="Escuchar ${texto}">${ALTAVOZ}</button><div>${l.map((w) => { const { es, nota } = explica(w); return `<p><b lang="en">${w}</b> <span>${es}</span>${una && nota ? `<small>${nota}</small>` : ''}</p>`; }).join('')}</div>`;
  globo.hidden = false;
  const c = el.getBoundingClientRect(), g = globo.getBoundingClientRect();
  const y = c.top - g.height - 8 > 6 ? c.top - g.height - 8 : c.bottom + 8;
  globo.style.left = `${Math.max(8, Math.min(innerWidth - g.width - 8, c.left + c.width / 2 - g.width / 2))}px`;
  globo.style.top = `${Math.max(6, Math.min(innerHeight - g.height - 6, y))}px`;
  const b = globo.querySelector('button'); if (!existe(texto)) { b.remove(); return; }
  const suena = async (pide) => { b.classList.add('ocupa'); const ok = await Voz.decirPalabra(texto).catch(() => true); b.classList.remove('ocupa'); if (!ok && pide) preguntar(() => suena()); };
  b.onclick = () => { if (hayVoz(() => suena(true))) suena(true); }; if (Voz.sola()) suena();
}

const RESPUESTAS = '.ops:not(.piezas) button, .toca, .pinta';
// Al elegir una respuesta se oye esa palabra, sea o no la correcta. Las que no
// existen en inglés y los trozos largos de lectura no se leen.
// Con la voz en 0, tocar un icono de escuchar ofrece subirla en vez de no hacer nada.
function hayVoz(luego) {
  if (volumen('voz') > 0) return true;
  ventana.innerHTML = '<h2 id="bajar-t">La voz está en 0</h2><p>Puedes cambiarla cuando quieras en Ajustes.</p><div class="fila"><button class="b" id="si">Encender la voz</button><button class="b claro" id="no">Dejarla así</button></div>';
  ventana.querySelector('#no').onclick = cierra; ventana.querySelector('#si').onclick = () => { ponVolumen('voz', 100); cierra(); luego(); };
  ventana.showModal(); return false;
}
let ultima = null;
// Lo que se acaba de decir al tocar, para no repetirlo al calificar.
export const tomaDicha = () => { const u = ultima; ultima = null; return u; };
function dila(b) {
  ultima = null;
  const t = (b.dataset.dice || b.textContent).trim().replace(/\s+/g, ' ');
  if (b.disabled || t.split(' ').length > 6 || 'mudo' in b.dataset || !existe(t) || !Voz.sola()) return;
  const fin = Voz.decirPalabra(t); despuesDe(fin); ultima = { t, fin };
}
// El botón Traducir pone el significado debajo de cada palabra. Tocar sigue siendo responder.
// Lo que la persona elige con el botón vale en todas las pantallas, hasta que lo
// vuelva a tocar. Mientras no elija, los niveles bajos empiezan con traducción.
const CLAVE_TR = 'gramatica-traduccion';
let traduce = false, eleccion = null;
try { eleccion = localStorage.getItem(CLAVE_TR); } catch { /* sin almacenamiento */ }
document.body.classList.toggle('sin-tr', eleccion === '0');
function elegir(si) {
  eleccion = si ? '1' : '0'; try { localStorage.setItem(CLAVE_TR, eleccion); } catch { /* sin almacenamiento */ }
  document.body.classList.toggle('sin-tr', !si); modo(si);
}
function modo(si) {
  traduce = si; document.body.classList.toggle('glosas', si);
  document.querySelectorAll('.tra').forEach((b) => b.setAttribute('aria-pressed', si));
  const f = document.querySelector('.frase'); if (f?.style.height) f.style.height = 'auto';
  llenaHoja();
}
document.addEventListener('click', (e) => {
  if (e.target.closest('#globo')) return;
  const w = e.target.closest('.w');
  if (w) { e.stopPropagation(); e.preventDefault(); if (w === de) cerrar(); else abrir(w, w.textContent.trim()); return; }
  cerrar();
  const r = e.target.closest(RESPUESTAS); if (r) dila(r);
}, true);
addEventListener('keydown', (e) => { if (e.key === 'Escape') cerrar(); });
addEventListener('scroll', cerrar, { passive: true, capture: true });

/* ---------- Escuchar la oración ---------- */
const ventana = document.createElement('dialog');
ventana.id = 'bajar'; ventana.setAttribute('aria-labelledby', 'bajar-t');
document.body.append(ventana);
const cierra = () => ventana.close();
export function preguntar(luego = () => {}) {
  ventana.innerHTML = `<h2 id="bajar-t">Escucha las oraciones con voz natural</h2><p>Son 10 voces, de mujer y de hombre. Se descargan una sola vez: 103 MB. Después eliges la tuya en Ajustes.</p>
    <div class="fila"><button class="b" id="si">Descargar</button><button class="b claro" id="no">Ahora no</button></div>`;
  ventana.querySelector('#no').onclick = cierra;
  ventana.querySelector('#si').onclick = async () => {
    ventana.innerHTML = '<h2 id="bajar-t">Descargando las voces</h2><progress max="1" value="0"></progress><p role="status">Puedes seguir practicando mientras termina.</p><div class="fila"><button class="b" id="fuera">Seguir practicando</button></div>';
    ventana.querySelector('#fuera').onclick = cierra;
    const quita = Voz.alAvanzar((x) => { const p = ventana.querySelector('progress'); if (p) p.value = x; if (x >= 1) { const t = ventana.querySelector('[role=status]'); if (t) t.textContent = 'Preparando las voces.'; } });
    try { await Voz.descargar(); if (ventana.open) { cierra(); luego(); } }
    catch {
      ventana.innerHTML = '<h2 id="bajar-t">No se pudo descargar</h2><p>Revisa tu conexión e inténtalo otra vez.</p><div class="fila"><button class="b" id="otra">Intentar otra vez</button><button class="b claro" id="fuera">Usar la voz de mi dispositivo</button></div>';
      ventana.querySelector('#otra').onclick = () => { cierra(); preguntar(luego); ventana.querySelector('#si').click(); };
      ventana.querySelector('#fuera').onclick = () => { Voz.usarDispositivo(); cierra(); luego(); };
      if (!ventana.open) ventana.showModal();
    } finally { quita(); }
  };
  if (!ventana.open) ventana.showModal();
}

// Botón de Ajustes: descarga el paquete de voces, muestra la descarga y desaparece al terminar.
export function botonVoz(b) {
  const pinta = (x) => { const m = Voz.estado(); b.hidden = m === 'lista' || Voz.yaBajada(); b.querySelector('span').innerHTML = m === 'bajando' ? `${Math.round((x || 0) * 100)} %` : 'Descargar voces'; b.style.setProperty('--va', m === 'bajando' ? x || 0 : 0); };
  b.onclick = () => (Voz.estado() === 'bajando' ? null : preguntar()); Voz.alAvanzar(pinta); pinta(0);
}

// Icono al inicio de la oración, y el de traducir en la barra de arriba.
export const oir = `<button class="oir" aria-label="Escuchar la oración" title="Escuchar">${ALTAVOZ}</button>`;
export const traducir = `<button class="tra" aria-pressed="false" title="Ver el significado de cada palabra">${TRADUCE}<span>Traducir</span></button>`;

// Activa los iconos de una pantalla. dice() devuelve lo que se debe leer ahora.
// ver: empieza con los significados a la vista (niveles bajos).
export function activar(zona, dice, ver = false) {
  modo(eleccion ? eleccion === '1' : ver); cerrar();
  const t = zona.querySelector('.tra'); if (t) t.onclick = () => elegir(!traduce);
  const o = zona.querySelector('.oir'); if (!o) return () => {};
  const leer = async (pide = true) => { o.classList.add('ocupa'); try { await Voz.hablar(dice()); } catch { if (pide) preguntar(leer); } finally { o.classList.remove('ocupa'); } };
  o.onclick = () => (!hayVoz(() => o.click()) ? null : Voz.estado() === 'falta' && !Voz.yaBajada() && !Voz.grabado(dice()) ? preguntar(leer) : leer(true));
  if (Voz.estado() === 'falta' && Voz.yaBajada()) Voz.descargar().catch(() => {});
  Voz.adelantar(dice());
  return () => { if (/lista|dispositivo/.test(Voz.estado()) || Voz.grabado(dice())) leer(false); }; // lectura automática
}
