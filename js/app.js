import { candado } from './candado.js';
import { enteras } from './enteras.js';
import { alineaOir, llenaHoja } from './hoja.js';
import { sueltaViudas, viudas } from './viudas.js';
import { crear, deNivel, huella, niveles, tema, temas } from '../data/temas.js';
import { marcada } from '../data/piezas.js';
import { estaTal, significado } from '../data/diccionario.js';
import { AYUDA, abreHoja, cierraHoja, deLeccion, deTipos, ponAyuda, tapada, verboDe } from './explica.js';
import { palabrasDe } from '../data/figuras.js';
import { porque } from '../data/porque.js';
import { compara, estropea } from './ortografia.js';
import * as P from './progreso.js';
import { conHora, renglones } from './hora.js';
import { ingles } from './ingles.js';
import * as Son from './sonido.js';
import { prepararMusica } from './musica.js';
import * as Nube from './nube.js';
import { cuenta, ofrece, privacidad, puerta } from './cuenta.js';
import { empieza, tardo } from './crono.js';
import { VOCES } from '../data/voces.js';
import { adelantar, alAvanzar, callar, decirPalabra, elegirVoz, vozLista, muestra, quien, sola, traer } from './voz.js';
import { chispas, foto, hazPractica } from './practica.js';
import { hazHistorias } from './historias.js';
import { animaCamino, camino } from './camino.js';
import { enZorro, zorro } from './zorro.js';
import { armaRepaso } from './memoria.js';
import { DE_LECCION, deTema, lluvia, pintaEscena, vale } from './escenas.js';
import { medallaEx, hazExamen } from './examen.js';
import { hazPerfil } from './perfil.js';
import * as Pub from './publico.js';
import { cobrar, logros, TOPE } from './puntos.js';
import { activar, botonVoz, cerrar, en24, es, oir, palabras, poner24, traducir } from './palabras.js';
candado();

const app = document.getElementById('app');
const TIPO = { n: 'noun', v: 'verb', j: 'adjective', r: 'adverb' };
const PISTA = { n: 'la cosa', v: 'la acción', j: 'cómo es', r: 'cómo se hace' };
const TS = Object.keys(TIPO);
const SVG = {
  n: '<rect x="12" y="12" width="76" height="76" rx="6"/>', v: '<circle cx="50" cy="50" r="42"/>',
  j: '<path d="M50 10 94 88H6z"/>', r: '<path d="m50 4 14 31 34 4-25 23 7 34-30-17-30 17 7-34L2 39l34-4z"/>',
};
const icono = (t, extra = 'aria-hidden="true"') => `<svg class="f" viewBox="0 0 100 100" fill="var(--${t})" ${extra}>${SVG[t]}</svg>`;
const tipo = (t) => `<span class="t" lang="en">${icono(t)}${TIPO[t]}</span>`;
const IDS = temas.map((x) => x.id);

// Guardado en este dispositivo. Todo pasa por leer() y guardar(), para poder
// subirlo también a la cuenta (nube.js) sin tocar el resto.
const CLAVE = 'gramatica-progreso', FRASES = 'gramatica-frases';
let prog = leer(); prepara();
function leer() {
  try { const s = localStorage.getItem(CLAVE); return (s && P.importar(btoa(s), IDS)) || P.nuevo(); } catch { return P.nuevo(); }
}
// Pasa a la memoria lo completado antes de que existiera y las fechas del repaso anterior.
function prepara() {
  for (const [id, { e, para }] of Object.entries(prog.caja)) tema[id]?.plantillas.forEach((_, i) => { prog.memoria[`L|${id}|${i}`] ||= [e, para, '', 1, 0]; });
  prog.caja = {};
}
// Las variantes de las lecciones en las que ya se completó "Escribe".
const leccionesHechas = () => temas.filter((x) => P.medalla(prog.pasos[x.id]?.[3] || 0)).flatMap((x) => x.plantillas.map((_, i) => `L|${x.id}|${i}`));
const aprendido = () => [...leccionesHechas(), ...practica.aprendido()];
// Huellas de las frases que ya salieron: una frase usada no vuelve a salir.
let usadas = new Set();
try { usadas = new Set((localStorage.getItem(FRASES) || '').split(',').filter(Boolean)); } catch { /* sin almacenamiento */ }
function guardar() {
  Nube.cambio(); escribeAqui(); Pub.pronto(() => prog, () => perfil.choco());
}
// Puntos: `tenia` es lo conseguido hasta el último cobro y `mejorSerie`, los aciertos seguidos que más valen desde entonces.
let tenia = logros(prog), mejorSerie = prog.seguidas[0], porVer = 0; // porVer: ganado, pero sin mostrar sus monedas
const suma1 = (valor) => { mejorSerie = Math.max(mejorSerie, P.seguir(prog, valor)); };
function cobra() {
  const g = cobrar(prog, tenia, mejorSerie); tenia = g.ahora; mejorSerie = prog.seguidas[0]; if (g.gana) { guardar(); porVer += g.gana; }
}
function escribeAqui() {
  try { localStorage.setItem(CLAVE, JSON.stringify(prog)); localStorage.setItem(FRASES, [...usadas].slice(-30000).join(',')); } catch { /* sin almacenamiento */ }
}
// Cuántas veces ha salido cada variante de una lección: la pista y la respuesta
// ("were", "must"...). Siempre sale la menos practicada, así se ven todas.
const VARIANTES = 'gramatica-variantes';
let salidas = {}; const bolsas = {};
try { salidas = JSON.parse(localStorage.getItem(VARIANTES)) || {}; } catch { /* sin almacenamiento */ }
const rasgos = (q) => [`=${q.buena}`, ...[...q.frase.matchAll(/\[(.+?)\]/g)].map((m) => m[1])].filter((t) => !/[A-Z\d]/.test(t.slice(0, 40)) || t === '=The');
// Reparte las plantillas de una lección sin repetir hasta usarlas todas.
const turno = (id) => { const b = (bolsas[id] ||= []); if (!b.length) b.push(...mezclar(tema[id].plantillas.map((_, i) => i))); return b.pop(); };
// Repite hacer() hasta que salga un texto que no se ha visto nunca.
function unica(hacer, texto) {
  let x, h; for (let i = 0; i < 40; i++) { x = hacer(); h = huella(texto(x)); if (!usadas.has(h)) break; }
  usadas.delete(h); usadas.add(h); return x;
}
function nueva(id, v = turno(id), vale) {
  const s = (salidas[id] ||= {}), q = crear(id, usadas, { v, vale, peso: (c) => rasgos(c).reduce((a, k) => a + (s[k] || 0), 0) });
  for (const k of rasgos(q)) s[k] = (s[k] || 0) + 1;
  const l = Object.keys(s); if (l.length > 90) delete s[l[0]];
  try { localStorage.setItem(VARIANTES, JSON.stringify(salidas)); } catch { /* sin almacenamiento */ }
  guardar();
  const h = (t, suelta) => conHora(t, en24(), suelta);
  return { ...q, frase: h(q.frase), texto: q.texto && h(q.texto), buena: h(q.buena, true), opciones: q.opciones.map(([w, t]) => [h(w, true), t]) };
}
// Una ronda pasa por todas las variantes del tema: al menos cinco preguntas.
function variantes(x, l = x.plantillas.map((_, i) => i)) {
  const r = mezclar(l); while (r.length < 5) r.push(...mezclar(l).slice(0, 5 - r.length)); return r;
}
// Lo que falló se practica otra vez, dos preguntas nuevas de cada variante.
const dobles = (mal) => { const l = [...new Map(mal.map((m) => [JSON.stringify(m), m])).values()]; return mezclar([...l, ...mezclar(l)].slice(0, Math.max(l.length, 12))); };
// En el nivel desde cero cada oración trae su traducción debajo.
const tr = (q) => (q.es ? `<p class="tr">${q.es}</p>` : '');
const facil = (nivel) => /^A/.test(nivel); // con los significados a la vista

// Frase marcada (atlas y reto de piezas) que tampoco ha salido antes.
function frase(nivel, tipo) {
  let f, k;
  for (let i = 0; i < 400; i++) { f = marcada(nivel); k = huella(f.map((w) => w[0]).join(' ')); if (!usadas.has(k) && (!tipo || f.some((w) => w[1] === tipo))) break; }
  usadas.add(k); guardar();
  return f;
}
const junto = (x) => (/[.,]$/.test(x) ? `<span class="nb">${x}</span>` : x);
const dicha = (f) => `${f.map(([w, , c]) => w + c).join(' ')}.`;

// El 3D se carga cuando la primera pantalla que lo usa ya se dibujó; si falla, se quita su espacio.
let tablero, tarea = 0, tecla = null, pide3D;
const libre = (f) => (window.requestIdleCallback ? requestIdleCallback(f, { timeout: 900 }) : setTimeout(f, 200));
const carga = new Promise((ya) => { pide3D = () => { pide3D = () => {}; libre(ya); }; })
  .then(() => document.fonts?.load('600 40px Lexend')).catch(() => {}).then(() => import('./tablero3d.js')).then((m) => { tablero = new m.Tablero(); tablero.sonar = Son.sonar; }).catch(() => { tablero = null; });
function escena(f) {
  const n = tarea, lugar = app.querySelector('.lienzo'); pide3D();
  carga.then(() => {
    if (n !== tarea || !lugar) return;
    if (tablero) f(tablero, lugar); else lugar.style.display = 'none';
  });
}
const pausa = (ms) => new Promise((f) => setTimeout(f, ms));

// Cambia de pantalla. Lo que quedó esperando en la anterior se cancela.
function pantalla(html) {
  tarea++; tecla = null; perfil.corta(); callar(); cerrar(); cierraHoja(); app.innerHTML = renglones(html);
  traer([...app.querySelectorAll('.ops:not(.piezas) button')].map((b) => b.textContent));
  // Los ejercicios ocupan justo la pantalla: nada se mueve al responder.
  document.body.classList.toggle('fija', html.startsWith('<section class="quiz')); scrollTo(0, 0); app.focus({ preventScroll: true }); enteras(app); llenaHoja(app); viudas(app); alineaOir(app); celebra();
}
const ajusta = () => { sueltaViudas(app); enteras(app); llenaHoja(app); viudas(app); alineaOir(app); };
addEventListener('resize', ajusta); document.fonts?.addEventListener('loadingdone', ajusta);

const mezclar = (a) => a.map((x) => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
const elige = (a, n) => mezclar(a).slice(0, n);
const marcas = (s) => s.replace(/\[/g, '<mark>').replace(/\]/g, '</mark>');
const conHueco = (s, toca) => (toca ? palabras(marcas(s)) : marcas(s)).replace('___', '<span class="hueco" role="img" aria-label="espacio en blanco">&nbsp;</span>');
const claves = (s) => [...s.matchAll(/\[(.+?)\]/g)].map((m) => m[1]).join(' … ');
const llena = (q) => (q.texto || q.frase).replace(/[[\]]/g, '').replace('___', q.buena);
const sinResolver = (q) => (q.texto || q.frase).replace(/[[\]]/g, '');
const color = (q) => (q.tipo ? `p-${q.tipo}` : 'p-x');
// Palabras junto al hueco, para los bloques del puente.
function vecinos(q) {
  const [a, b] = q.frase.split('___'), corta = (s, fin) => {
    const w = s.replace(/[.,?!"]/g, '').trim().split(' ').filter(Boolean); let r = '';
    while (w.length) { const x = fin ? w.pop() : w.shift(); const n = fin ? `${x} ${r}`.trim() : `${r} ${x}`.trim(); if (r && n.length > 18) break; r = n; }
    return r;
  };
  const ma = [...a.matchAll(/\[(.+?)\]/g)].pop(), mb = b.match(/\[(.+?)\]/);
  // Lo marcado es la pista: va completo. El resto se acorta a las palabras más cercanas.
  const toda = (s) => s.replace(/["“”]/g, '').replace(/[.,?!]+$/, '').trim();
  return [ma ? toda(ma[1]) : corta(a.replace(/.*[.?!]"? /, ''), true), mb ? toda(mb[1]) : corta(b, false)];
}
const ESC = (q) => (t, lugar) => (q.tipo ? t.pregunta(lugar, q.tipo) : t.puente(lugar, ...vecinos(q), q.buena));
const mueve = (q, [w, t], ok, confeti) => (q.tipo ? tablero?.respuesta(t, ok, confeti) : tablero?.poner(w, ok, confeti));

const puntosDe = (h, que) => `<span class="puntos" role="img" aria-label="${h.filter(Boolean).length} de ${h.length} ${que}"><i style="width:${(h.filter(Boolean).length / h.length) * 100}%"></i></span>`;
// Volver es solo una flecha; el destino lo dice la etiqueta para quien usa lector de pantalla.
const atras = (href, a = 'Volver al inicio') => `<a class="atras" href="${href}" aria-label="${a}" title="${a}"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 12H5M11 5.500 4.500 12l6.500 6.500"/></svg></a>`;
// Pantallas que comparten una entrada del menú: se cambia entre ellas con pestañas, junto a la flecha de volver.
const GRUPOS = { perfil: [['yo', 'Perfil'], ['tienda', 'Tienda'], ['ranking', 'Ranking']], progreso: [['progreso', 'Progreso'], ['plan', 'Plan']] };
const cima = (grupo, aqui) => `<div class="cima">${atras('#inicio')}<nav class="hojas" aria-label="Secciones">${GRUPOS[grupo].map(([h, t]) => `<a href="#${h}"${h === aqui ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav></div>`;
const puntos = (id) => puntosDe(P.pasosHechos(prog, id), 'niveles');
const hueco3 = (t) => (t ? icono(t, `role="img" aria-label="${TIPO[t]}"`) : '<svg class="f" viewBox="0 0 100 100" role="img" aria-label="espacio"><rect x="8" y="8" width="84" height="84" rx="20" fill="var(--x)"/></svg>');
const fichas = ([m, , t]) => `<div class="fichas" lang="en">${m.split(/( ?_ ?)/).filter(Boolean).map((x) => (x.includes('_') ? `<span class="fh">${hueco3(t)}</span>` : `<span>${x}</span>`)).join('')}</div>`;
const patron = ([m, w, t]) => `<div class="patron">${fichas([m, w, t])}<p>${m.includes('_') ? `<span lang="en">${m.replace('_', `<b class="c-${t || 'x'}">${w}</b>`)}</span>` : w}</p></div>`;
const cabeza = (i, n, volver, res = [], extra = '') => `<div class="cab"><div class="avance" role="img" aria-label="${i + 1} de ${n}">${Array.from({ length: n }, (_, k) => `<i class="${k < i ? (res[k] > 0 && res[k] < 1 ? 'med' : res[k] || res[k] === undefined ? 'si' : 'no') : k === i ? 'ya' : ''}"></i>`).join('')}</div>${extra}<a class="salir" href="${volver}" aria-label="Salir"><svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg></a></div>`;
// Marco de lo que ya está completo: bronce (1), plata (2) u oro (3). El oro pide 100 en todo.
const marcoDe = (h) => { const l = h.map(Number); return !l.length || l.some((x) => !x) ? 0 : l.every((x) => x === 3) ? 3 : l.reduce((a, b) => a + b) / l.length >= 2 ? 2 : 1; };
const marco = (h) => { const m = marcoDe(h); return m ? ` marco m${m}` : ''; };
const deLeccionH = (x) => P.pasosHechos(prog, x.id);
// Todo lo que hay en un nivel: lecciones, piezas, palabras, slang, conversaciones, lecturas y el examen final.
const deNivelH = (n) => [...deNivel(n).flatMap(deLeccionH), ...P.etapasHechas(prog, n), ...practica.temasDe(n), ...P.vocabHecho(prog, `S${n}-0`), ...historias.etapasDe(n), mejorError(n), medallaEx(prog, n)];
// Un marco de oro se celebra al verlo: la primera vez con todo, después solo con un brillo.
const LOGROS = 'gramatica-logros';
let ojo; function celebra() {
  ojo?.disconnect(); const oro = [...app.querySelectorAll('a.carta.marco.m3, .disco.marco.m3')]; if (!oro.length || quieto.matches) return;
  let vistos = []; try { vistos = JSON.parse(localStorage.getItem(LOGROS)) || []; } catch { /* sin almacenamiento */ }
  ojo = new IntersectionObserver((l) => l.filter((e) => e.isIntersecting).forEach(({ target: c }, i) => {
    ojo.unobserve(c); const id = c.closest('a').getAttribute('href'), estreno = !vistos.includes(id);
    setTimeout(() => {
      if (!c.isConnected) return; c.classList.add('brilla'); if (!estreno) return;
      vistos.push(id); try { localStorage.setItem(LOGROS, JSON.stringify(vistos)); } catch { /* sin almacenamiento */ }
      c.animate([{ transform: 'none' }, { transform: 'scale(1.09) rotate(-2deg)', offset: 0.3 }, { transform: 'scale(.98) rotate(1deg)', offset: 0.65 }, { transform: 'none' }], { duration: 900, easing: 'ease-out' });
      chispas(c, 34); [1, 2, 3, 4, 5].forEach((x) => setTimeout(() => Son.estrella(x), x * 130));
    }, 350 + i * 500);
  }), { threshold: 0.6 });
  oro.forEach((c) => ojo.observe(c));
}
const volverA = (x) => `#nivel-${x.nivel.toLowerCase()}`;

// Reserva el alto de la oración con la opción que más ocupa, para que nada se corra al responder.
function reserva(q) {
  const h = app.querySelector('.hueco'), f = app.querySelector('.frase'); if (!h) return;
  const antes = h.innerHTML, clase = h.className;
  const ya = f.classList.contains('verpista'); f.classList.add('verpista');
  const vacio = f.scrollHeight; h.className = 'hueco lleno';
  const alto = Math.max(vacio, ...q.opciones.map(([w]) => { h.textContent = w; return f.scrollHeight; })); h.innerHTML = antes; h.className = clase; if (!ya) f.classList.remove('verpista');
  f.style.height = `${Math.max(alto + 5, f.offsetHeight)}px`;
}

/* ---------- Pantallas ---------- */
const aparte = () => `<a class="carta ex-v" href="#verbos"><span class="muestra" lang="en"><i>go</i><i>went</i><i>gone</i></span><h3>Verbos</h3><span>${practica.verbos().join(' de ')} completos</span></a>
    <a class="carta ex-p" href="#palabras"><span class="muestra">${figurasDe(nivelDe(), 3)}</span><h3>Palabras con figuras</h3><span>${practica.palabras().join(' de ')} completas</span></a>
    <a class="carta ex-s" href="#slang"><span class="muestra" lang="en"><i>gonna</i><i>call it a day</i></span><h3>Slang</h3><span>Informal y de trabajo</span></a>`;
function menuPracticar() {
  const n = porRepasar();
  pantalla(`<section class="ancho extras">${atras('#inicio')}<h1>Practicar</h1><div class="cartas dos">${aparte()}
    <a class="carta ex-r" href="#repaso"><span class="muestra"><i>${n}</i></span><h3>Repasar fallos</h3><span>${n ? `${n} por corregir` : 'Nada pendiente'}</span></a></div></section>`);
}
const ESTAMPA = { A0: 'house', A1: 'airplane', A2: 'bridge', B1: 'factory', B2: 'headquarters', C1: 'award' };
function inicio() {
  const reco = recomendadas(), sig = siguiente(), pend = porRepasar(), toca = porRecordar(), empezo = Object.keys(prog.temas).length || Object.keys(prog.pasos).length;
  pantalla(`
  <section class="portada con-zorro">
    ${zorro()}
    <div class="texto">
      <h1>Gramática del TOEIC por patrones</h1>
      <p>Desde cero hasta C1. Cada frase es nueva.</p>
      <div class="fila">
        <a class="b" href="${sig ? sig.href : '#simulacro'}">${empezo ? 'Seguir' : 'Empezar'}</a>
        ${aMedias() ? '<a class="b claro" href="#toeic">Seguir mi examen</a>' : ''}
        ${toca ? `<a class="b claro" href="#hoy">Repaso de hoy: ${toca}</a>` : ''}
        ${pend ? `<a class="${toca ? 'enlace' : 'b claro'}" href="#repaso">Repasar ${pend} ${pend === 1 ? 'fallo' : 'fallos'}</a>` : toca || empezo || prog.sesiones.nivel || aMedias() ? '' : '<a class="b claro" href="#toeic">¿Cuál es mi nivel?</a>'}
      </div>
    </div>
  </section>
  ${reco.length ? `<section class="parati"><a href="#para-ti"><img src="figuras/chicas/target.webp" alt=""><span><b>Para ti</b>${reco.map((x) => `<em>${x.d[1]}</em>`).join('')}</span><i class="b">Practicar</i></a></section>` : ''}
  ${perfil.inicio()}
  <section id="niveles">
    <h2>Elige tu nivel</h2>
    <div class="cartas cinco niv">
      ${niveles.map((n) => `<a class="carta n${n.id}${marco(deNivelH(n.id))}" href="#nivel-${n.id.toLowerCase()}"><img class="esquina" src="figuras/chicas/${ESTAMPA[n.id]}.webp" alt="" loading="lazy" decoding="async"><b class="letra">${n.id}</b><div><h3>${n.nombre}</h3><span>${n.puntos ? `TOEIC ${n.puntos}+` : 'Empieza aquí'}</span><div class="mini"><i style="width:${lleno(n.id) * 100}%"></i></div></div></a>`).join('')}
      <a class="carta sim" href="#toeic"><b class="letra">200</b><div><h3>Examen TOEIC</h3><span>${prog.toeic.length ? `Tu último: ${prog.toeic.at(-1)[1] + prog.toeic.at(-1)[2]} puntos` : 'Listening y Reading'}</span></div></a>
      <a class="carta sim" href="#simulacro"><b class="letra">30</b><div><h3>Simulacro</h3><span>Parte 5 con reloj</span></div></a>
    </div>
  </section>
  <section class="extras"><h2>Practica aparte</h2><div class="cartas tres">${aparte()}</div></section>
  <section class="suave atlas" id="atlas"></section>`);
  enZorro(app.querySelector('.zorro'));
  atlas(app.querySelector('#atlas'), frase(prog.sugerido || 'A2'), '');
}

// Atlas: una frase completa con sus piezas marcadas, como una lámina.
function atlas(s, f, filtro) {
  s.innerHTML = `<h2>Atlas</h2>
    <p class="lamina" lang="en">${oir}${f.map(([w, t, c], j) => junto((t ? `<button class="w ${!filtro || filtro === t ? `p p-${t}` : 'p'}">${w}</button>` : palabras(w)) + c + (j === f.length - 1 ? '.' : ''))).join(' ')}</p>
    <div class="fila">${TS.map((t) => `<button class="filtro" data-t="${t}" aria-pressed="${filtro === t}">${icono(t)}<span><b lang="en">${TIPO[t]}</b>${PISTA[t]}</span></button>`).join('')}</div>
    <button class="b" id="otra-frase">Otra frase</button>`;
  s.querySelectorAll('.filtro').forEach((b) => { b.onclick = () => { atlas(s, f, filtro === b.dataset.t ? '' : b.dataset.t); s.querySelector(`[data-t=${b.dataset.t}]`).focus({ preventScroll: true }); }; });
  s.querySelector('#otra-frase').onclick = () => { atlas(s, frase(niveles[Math.floor(Math.random() * niveles.length)].id), filtro); s.querySelector('#otra-frase').focus({ preventScroll: true }); };
  activar(s, () => dicha(f));
}

// Práctica extra del nivel: toca el error, con todos los temas que ya se empezaron mezclados.
const FIG_ERROR = { A0: 'key', A1: 'clipboard', A2: 'scissors', B1: 'toolbox', B2: 'hammer', C1: 'scrutiny' };
const mejorError = (n) => Math.max(0, ...(prog.sesiones[`errores-${n.toLowerCase()}`] || []).map(([, ok, t]) => P.medalla(P.quinto(ok, t))));
const vistos = (n) => deNivel(n).filter((x) => !x.lectura && (prog.temas[x.id] || prog.pasos[x.id]?.some(Boolean) || prog.sesiones[x.id]?.length));
function errores(n) {
  const l = vistos(n.id), aqui = `#nivel-${n.id.toLowerCase()}`, prox = deNivel(n.id).find((x) => !x.lectura);
  pantalla(`<section class="ancho avances">${atras(aqui, `Volver a ${n.id}`)}<h1>Toca el error</h1>
    ${l.length ? `<p>10 oraciones con un error, de ${l.length === 1 ? 'el tema que ya viste' : `los ${l.length} temas que ya viste`} en ${n.id}. Se agregan más a medida que avanzas.</p>
    <div class="fila"><button class="b" id="va">Empezar</button></div>
    <h2>Temas que entran</h2><div class="plan suelto">${l.map((x) => `<a href="#leccion-${x.id}"><span class="chip n${n.id}">${n.id}</span><span>${x.nombre}</span></a>`).join('')}</div>`
    : `<p class="gordo">Todavía no has visto temas de ${n.id}</p><p>Esta práctica mezcla los temas que ya empezaste en el nivel. Haz una lección y vuelve.</p><div class="fila"><a class="b" href="#leccion-${prox.id}">Ir a ${prox.nombre}</a></div>`}</section>`);
  if (l.length) app.querySelector('#va').onclick = () => juegaErrores(n);
}
function juegaErrores(n, plan, arreglo) {
  if (!plan) { // todos los temas por turnos, y dentro de cada uno otra variante
    const l = mezclar(vistos(n.id)).map((x) => [x.id, mezclar(x.plantillas.map((_, i) => i))]);
    plan = Array.from({ length: 10 }, (_, i) => { const [id, v] = l[i % l.length]; return [id, v[Math.floor(i / l.length) % v.length]]; });
  }
  const id = `errores-${n.id.toLowerCase()}`;
  ronda({ volver: `#${id}`, plan, corrige: arreglo, fin(ok, conf, res, mal) {
    const [t, m] = P.trasCorregir(arreglo, ok, plan.length); P.cerrarSesion(prog, id, t, m); guardar();
    cierre({ ok: t, n: m, conf, res, titulo: t / m >= P.META ? 'Errores corregidos' : '', tema: ['@h1', FIG_ERROR[n.id], 'target'], otra: () => juegaErrores(n), salida: [`Volver a ${n.id}`, `#nivel-${n.id.toLowerCase()}`],
      arreglar: mal.length && (() => juegaErrores(n, dobles(mal), { ok: t, n: m })) });
  } }, ([tm, v], ...a) => corrige(nueva(tm, v), ...a));
}

// Un nivel es un camino: cada lección es una parada y entre ellas van las prácticas del nivel.
function paradas(n) {
  const id = n.id.toLowerCase(), ex = medallaEx(prog, n.id), parte = (h) => (h.length ? h.filter(Boolean).length / h.length : 0);
  const parada = (href, nombre, dibujo, h, dice = '') => ({ href: `#${href}`, nombre, dibujo, lleno: parte(h), marco: marco(h), dice });
  const fig = (w) => (w[0] === '@' ? `<img src="figuras/chicas/personas/${w.slice(1)}.webp" alt="" loading="lazy" decoding="async">` : `<img src="figuras/chicas/${w}.webp" alt="" loading="lazy" decoding="async">`), usadas = new Set();
  // La figura de cada parada sale de su lección, sin repetir la de otra si hay de dónde elegir.
  const deLa = (x) => { const l = DE_LECCION[x.id]?.split(' ').filter((w) => w[0] !== '"') || []; const w = l.find((y) => !usadas.has(y)) || l[0]; if (w) usadas.add(w); return w ? fig(w) : `<span class="cuatro">${TS.map((t) => icono(t)).join('')}</span>`; };
  const l = deNivel(n.id).map((x) => parada(`leccion-${x.id}`, x.nombre, x.id === 'a0-contraer' ? '<strong lang="en">I\'m</strong>' : deLa(x), deLeccionH(x), x.clave.replace(/_/g, '…')));
  const pon = (en, p) => l.splice(Math.min(en, l.length), 0, p), t = l.length;
  pon(1, parada(`piezas-${id}`, 'Piezas de la oración', `<span class="cuatro">${TS.map((y) => icono(y)).join('')}</span>`, P.etapasHechas(prog, n.id)));
  pon(3, parada(`palabras-${id}`, 'Palabras con figuras', fig(palabrasDe(n.id)[1].w), practica.temasDe(n.id)));
  pon(Math.ceil(t * 0.6) + 2, parada(`historias-${id}`, 'Conversaciones y lecturas', '<span class="dos"><img src="figuras/chicas/personas/m1.webp" alt=""><img src="figuras/chicas/personas/h2.webp" alt=""></span>', historias.etapasDe(n.id)));
  pon(t + 3, parada(`slang-${id}`, `Slang ${n.id}`, '<strong lang="en">hey!</strong>', P.vocabHecho(prog, `S${n.id}-0`)));
  pon(t + 4, parada(`errores-${id}`, 'Toca el error', fig(FIG_ERROR[n.id]), [mejorError(n.id)]));
  pon(t + 5, parada(`examen-${id}`, `Examen final ${n.id}`, fig(n.id === 'C1' ? 'certificate' : 'award'), [ex]));
  return l;
}
// Lo que sigue, siempre en el orden del camino: lo primero que falta del nivel y, si no queda
// nada, lo primero del nivel siguiente. sin: la parada que se acaba de hacer.
const primera = (n, sin) => paradas(n).find((p) => p.lleno < 1 && p.href !== sin);
function siguiente(desde, sin) {
  const i = Math.max(0, niveles.findIndex((n) => n.id === (desde || prog.sugerido || (Object.keys(prog.temas).length ? 'A1' : 'A0'))));
  for (const n of [...niveles.slice(i), ...niveles.slice(0, i)]) { const p = primera(n, sin); if (p) return { ...p, nivel: n.id }; }
}
const irASigue = (nivel, sin) => { const p = siguiente(nivel, sin); return p ? [p.nivel === nivel ? `Sigue: ${p.nombre}` : `Sigue ${p.nivel}: ${p.nombre}`, () => irA(p.href)] : ['Simulacro', () => irA('#simulacro')]; };
function nivel(n) {
  const van = lleno(n.id), l = paradas(n);
  pantalla(`<section class="franja n${n.id}">${atras('#inicio')}<b class="letra">${n.id}</b><div><h1>${n.nombre}</h1><p>${n.puntos ? `TOEIC ${n.puntos}+` : 'Para quien empieza sin saber nada'}</p></div>
    <div class="lleva" role="img" aria-label="Llevas ${pct(van)} por ciento"><span><i style="width:${van * 100}%"></i></span><b>${pct(van)}%</b></div></section>
  <section class="ruta">${camino(n.id, l)}</section>`);
  animaCamino(app);
}

const total = () => { const h = niveles.flatMap((n) => deNivelH(n.id)); return h.filter(Boolean).length / h.length; };
// Una semana por fila. El color es siempre el del nivel, el mismo en toda la página.
function plan() {
  const sem = []; for (let i = 0; i < temas.length; i += 4) sem.push(temas.slice(i, i + 4));
  const sig = siguiente(), va = sig && (deNivel(sig.nivel).find((x) => P.pasosHechos(prog, x.id).includes(0)) || deNivel(sig.nivel).at(-1)), casa = (href, n, nombre, pie, hecho) => `<a class="casa ${n}${hecho ? ' hecha' : ''}" href="#${href}"><b>${nombre}</b>${pie}</a>`;
  const semana = (i, casas, hoy) => `<li class="${hoy ? 'hoy' : ''}"><div class="num"><b>${i}</b><span>${hoy ? 'Esta semana' : 'Semana'}</span></div><div class="casas">${casas}</div></li>`;
  pantalla(`<section class="ancho">${cima('progreso', 'plan')}<h1>Tu plan de ${sem.length + 1} semanas</h1>
    <p>4 lecciones por semana y 5 minutos de repaso al día.</p>
    <div class="camino" role="img" aria-label="Avance por nivel">${niveles.map((n) => `<span style="flex:${deNivel(n.id).length}"><i class="n${n.id}" style="width:${lleno(n.id) * 100}%"></i><b${n.id === 'C1' && lleno(n.id) > 0.15 ? ' style="color:#fff"' : ''}>${n.id}</b></span>`).join('')}</div>
    <ol class="semanas">${sem.map((l, i) => semana(i + 1,
    l.map((x) => {
      const suyas = deNivel(x.nivel), n = x.nivel, h = n.toLowerCase();
      return (x === suyas[0] ? casa(`piezas-${h}`, `borde b${n}`, `Piezas ${n}`, puntosDe(P.etapasHechas(prog, n), 'etapas'), P.etapasHechas(prog, n).every(Boolean)) : '')
        + casa(`leccion-${x.id}`, `n${n}`, x.nombre, puntos(x.id), P.dominada(prog, x.id))
        + (x === suyas.at(-1) ? casa(`examen-${h}`, `borde b${n}`, `Examen ${n}`, '<span>10, 20 o 30 preguntas</span>', P.aprobada(prog, `examen-${h}`)) : '');
    }).join(''), l.includes(va))).join('')}
      ${semana(sem.length + 1, casa('simulacro', 'sim', 'Simulacros', '<span>30 preguntas con reloj</span>') + casa('repaso', 'sim', 'Repaso', `<span>${porRepasar() ? `${porRepasar()} por corregir` : 'Lo que más te cuesta'}</span>`), !sig)}</ol></section>`);
}

// Reporte: cómo va la semana, qué avanzó y dónde falla.
function reporte() {
  const pc = ([a, b]) => Math.round((a / b) * 100), esta = P.tramo(prog, 7), antes = P.tramo(prog, 7, 7), hoy = P.fecha(), dias = Array.from({ length: 14 }, (_, i) => P.masDias(hoy, i - 13)).map((d) => [d, prog.dias[d] || [0, 0]]);
  const alto = Math.max(10, ...dias.map(([, d]) => d[1])), largo = (d) => new Date(`${d}T12:00`).toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'long' }), dif = antes[1] && esta[1] ? pc(esta) - pc(antes) : 0;
  const flojas = Object.entries(prog.temas).filter(([id, [ok, n]]) => tema[id] && n > 2 && ok / n < 0.9).sort(([, a], [, b]) => a[0] / a[1] - b[0] / b[1]).slice(0, 5), conf = P.confusiones(prog)[0]?.[0];
  if (!Object.keys(prog.dias).length && !flojas.length) return '<p class="vacio">Practica un poco y aquí verás cómo avanzas y qué te cuesta.</p>';
  const dice = !esta[1] ? 'Esta semana todavía no practicas.' : `Esta semana acertaste ${pc(esta)} de cada 100${dif ? `, ${Math.abs(dif)} ${dif > 0 ? 'más' : 'menos'} que la anterior` : ''}.`;
  const dato = (n, t) => `<div class="dato"><b data-n="${n}">${n}</b><span>${t}</span></div>`, [vb, vt] = practica.verbos(), [pb, pt] = practica.palabras(), racha = P.racha(prog);
  const queda = P.recordadas(prog);
  return `<h2>Tu semana</h2><p class="dice">${dice}</p>
    <p class="dice">${queda ? `Recuerdas <b>${queda}</b> ${queda === 1 ? 'palabra o patrón' : 'palabras y patrones'} después de más de dos semanas. Repasar con días de por medio cuesta más, y por eso se queda.` : 'Aquí verás cuánto recuerdas después de dos semanas. Sube con el repaso de hoy.'}</p>
    <div class="datos">${dato(racha, racha === 1 ? 'día seguido' : 'días seguidos')}${dato(esta[1], 'respuestas en 7 días')}${dato(vb, `de ${vt} verbos`)}${dato(pb, `de ${pt} palabras`)}</div>
    <figure class="barras"><figcaption>Respuestas por día, últimas 2 semanas</figcaption><div class="ejes">${dias.map(([d, [ok, n]], i) => `<button class="dia" data-t="${largo(d)}: ${n ? `${n} ${n === 1 ? 'respuesta' : 'respuestas'}, ${pc([ok, n])}% bien` : 'sin práctica'}" aria-label="${largo(d)}: ${n} respuestas, ${ok} bien"><i style="height:${(n / alto) * 100}%;animation-delay:${i * 0.04}s"></i><span>${+d.slice(8)}</span></button>`).join('')}</div><p class="lee" role="status">${dias.some(([, d]) => d[1]) ? 'Toca un día para ver el detalle.' : ''}</p></figure>
    <h2>Avance por nivel</h2><div class="niveles-r">${niveles.map((n) => `<a href="#nivel-${n.id.toLowerCase()}"><b class="chip n${n.id}">${n.id}</b><span class="pista"><i class="n${n.id}" style="width:${lleno(n.id) * 100}%"></i></span><span>${pct(lleno(n.id))}%</span></a>`).join('')}</div>
    ${flojas.length || conf ? `<h2>Dónde fallas más</h2><p><a href="#repaso">Repasar mis fallos</a></p><div class="plan suelto">${flojas.map(([id, [ok, n]]) => `<a href="#leccion-${id}"><span class="chip n${tema[id].nivel}">${tema[id].nivel}</span><span>${tema[id].nombre}<small>${n - ok} ${n - ok === 1 ? 'fallo' : 'fallos'} en ${n} respuestas</small></span><b>Practicar</b></a>`).join('')}</div>${conf ? confundes([[conf[0], conf[1]]]) : ''}` : '<p class="vacio">No tienes temas flojos por ahora.</p>'}`;
}
function moverReporte() {
  const lee = app.querySelector('.lee'), dd = [...app.querySelectorAll('.dia')], ve = (b) => { dd.forEach((x) => x.classList.toggle('ve', x === b)); lee.textContent = b.dataset.t; };
  dd.forEach((b) => { b.onclick = b.onfocus = b.onmouseenter = () => ve(b); });
  if (quieto.matches) return;
  app.querySelectorAll('[data-n]').forEach((b) => { const n = +b.dataset.n, t0 = performance.now(), sube = (t) => { const x = Math.min(1, (t - t0) / 800); b.textContent = Math.round(n * (1 - (1 - x) ** 3)); if (x < 1 && b.isConnected) requestAnimationFrame(sube); }; if (n) requestAnimationFrame(sube); });
}

// Volumen de la voz, los efectos y la música, y cómo se muestran las horas.
const SONIDOS = [['voz', 'Voz', 'Lee palabras y oraciones'], ['efectos', 'Efectos', 'Clics, aciertos y errores'], ['musica', 'Música', 'Piano suave de fondo, sin letra']];
const ondita = (o) => { const t = [...o].map((x, i) => `<rect x="${i * 4}" y="${10 - x}" width="2.4" height="${x * 2}" rx="1.2"/>`).join(''); return `<svg viewBox="0 0 111 20" aria-hidden="true"><g>${t}</g><g class="ya">${t}</g></svg>`; };
// Tocar una voz la presenta y la elige. Si todavía no está descargada, queda apartada para cuando lo esté.
function activaVoces() {
  const bb = [...app.querySelectorAll('.vz')], dice = app.querySelector('#baja small'); let quiere = null;
  const marca = () => bb.forEach((b) => b.setAttribute('aria-pressed', +b.dataset.v === quien()));
  bb.forEach((b) => { b.onclick = () => {
    const v = +b.dataset.v; quiere = null;
    if (vozLista(v)) { elegirVoz(v); marca(); } else { quiere = v; dice.textContent = `Para que ${VOCES[v].nombre} lea tus oraciones, descarga las voces: 103 MB, una sola vez.`; dice.closest('#baja').scrollIntoView({ block: 'nearest', behavior: quieto.matches ? 'auto' : 'smooth' }); }
    bb.forEach((x) => x.classList.remove('suena'));
    if (sola()) muestra(v, (s) => { b.style.setProperty('--dura', `${s}s`); b.classList.add('suena'); }).catch(() => {}).finally(() => b.classList.remove('suena'));
  }; });
  const quita = alAvanzar(() => { if (!bb[0].isConnected) quita(); else if (quiere !== null && vozLista(quiere)) { elegirVoz(quiere); quiere = null; marca(); } });
}
function ajustes() {
  const par = (id, a, b, segundo) => `<div class="par" id="${id}"><button aria-pressed="${!segundo}">${a}</button><button aria-pressed="${segundo}">${b}</button></div>`;
  const dicho = (v) => (v ? `${v} %` : 'Apagado');
  pantalla(`<section class="ancho avances">${atras('#inicio')}<h1>Ajustes</h1>
    <h2>Sonido</h2>
    <label class="lla"><span><b>Todo el sonido</b><small>Apágalo para practicar en silencio</small></span><input type="checkbox" role="switch" id="suena" ${Son.encendido() ? 'checked' : ''}></label>
    ${SONIDOS.map(([k, n, d]) => `<label class="vol"><span><b>${n}</b><small>${d}</small></span><input type="range" min="0" max="100" step="5" value="${Son.volumen(k)}" data-k="${k}" style="--va:${Son.volumen(k)}%" aria-valuetext="${dicho(Son.volumen(k))}"><output>${dicho(Son.volumen(k))}</output></label>`).join('')}
    <h2>Quién lee</h2>
    <div class="voces">${[0, 1].map((h) => `<h3>${h ? 'Hombres' : 'Mujeres'}</h3><div>${VOCES.map((v, i) => (v.hombre !== h ? '' : `<button class="vz" data-v="${i}" aria-pressed="${quien() === i}"><b>${v.nombre}</b><small>${v.es}</small>${ondita(v.onda)}</button>`)).join('')}</div>`).join('')}</div>
    <div class="ajuste" id="baja"><span><b>Voces para todas las oraciones</b><small role="status">Toca una para oírla. Descarga las 10 una sola vez: 103 MB.</small></span></div>
    <h2>Pantalla</h2>
    <div class="ajuste"><span>Hora</span>${par('horas', '12 horas', '24 horas', en24())}</div>
    ${Nube.disponible ? '<h2>Cuenta</h2><div class="ajuste"><span>Tu cuenta</span><a class="b claro" href="#cuenta">Ver</a></div>' : ''}</section>`);
  app.querySelector('#baja').append(bajaVoz); app.querySelector('#suena').onchange = () => Son.alternar();
  const elegir = (id, f) => app.querySelectorAll(`#${id} button`).forEach((b, i, l) => { b.onclick = () => { f(i); l.forEach((y, k) => y.setAttribute('aria-pressed', k === i)); }; });
  elegir('horas', (i) => poner24(!!i)); activaVoces();
  app.querySelectorAll('.vol input').forEach((r) => {
    r.oninput = () => { Son.ponVolumen(r.dataset.k, +r.value); r.style.setProperty('--va', `${r.value}%`); r.setAttribute('aria-valuetext', dicho(+r.value)); r.nextElementSibling.textContent = dicho(+r.value); };
    r.onchange = () => { if (r.dataset.k === 'efectos') Son.sonar('bien'); if (r.dataset.k === 'voz' && sola()) decirPalabra('thank you'); }; // una muestra al soltar
  });
}

function progreso(aviso = '') {
  const pend = porRepasar(), sig = siguiente(), todo = pct(total()), listas = temas.filter((x) => P.dominada(prog, x.id)).length;
  pantalla(`<section class="ancho avances">${cima('progreso', 'progreso')}<h1>Progreso</h1>
    <div class="resumen"><div class="aro" style="--pct:${todo}" role="img" aria-label="${todo} por ciento del curso"><b>${todo}<small>%</small></b></div>
      <div><p class="gordo">${listas} de ${temas.length} lecciones dominadas</p>
      <a class="b" href="${pend ? '#repaso' : sig ? sig.href : '#simulacro'}">${pend ? `Repasar ${pend}` : todo ? 'Seguir' : 'Empezar'}</a></div></div>
    ${reporte()}
    ${Nube.disponible ? '</section>' : `<h2>Tus datos</h2><div class="ajuste"><span>Tu progreso</span><button class="b claro" id="copiar">Copiar</button></div>
    <div class="fila"><button class="enlace" id="tengo">Tengo un progreso copiado</button><span id="aviso" role="status">${aviso}</span></div></section>`}`);
  moverReporte();
  const dice = (t) => { app.querySelector('#aviso').textContent = t; };
  if (Nube.disponible) return;
  app.querySelector('#copiar').onclick = async () => {
    const c = P.exportar(prog);
    try { await navigator.clipboard.writeText(c); dice('Copiado. Pégalo en tu otro dispositivo.'); } catch { pegar(c); }
  };
  // Pide el código. Si el navegador no deja copiar, lo muestra para copiarlo a mano.
  const pegar = (c = '') => {
    app.querySelector('#tengo').parentElement.innerHTML = `<form class="escribe"><input id="codigo" aria-label="Progreso copiado" placeholder="Pégalo aquí" autocomplete="off" spellcheck="false"><button class="b">Usar</button></form><span id="aviso" role="status">${c ? 'Cópialo desde aquí.' : ''}</span>`;
    const e = app.querySelector('#codigo'); e.value = c; e.focus(); e.select();
    e.form.onsubmit = (ev) => { ev.preventDefault(); const p = P.importar(e.value, IDS); if (!p) { dice('Ese código no es válido.'); return; } prog = p; guardar(); progreso('Progreso cargado.'); };
  };
  app.querySelector('#tengo').onclick = () => pegar();
}

// Niveles de cada lección, del más fácil al examen final.
const NIVELES = (x) => [['Entiende', 'El porqué, una idea a la vez'], ['Identifica', x.tipado ? 'De una palabra a toda la oración' : x.lectura ? 'Toca dónde está el dato' : 'Toca la pista'], ['Elige', 'Cuatro opciones'], x.lectura ? ['Contra reloj', 'Un solo intento'] : ['Corrige', 'Toca el error y arréglalo'], ['Escribe', SIN_PISTAS.has(x.id) ? 'Completa las letras, escribe la palabra entera y termina sin pistas' : 'Completa las letras y luego escribe la palabra entera'], ['Examen final', '10 preguntas, sin ayuda'], ['Reto', 'Escribe la oración entera de memoria']];
const abrir = [
  (x) => mira(x),
  (x) => (x.tipado ? leccionR(x, 1, mezclar(TS).map((t, i) => [i < 2 ? 0 : 1, t]).concat([[2, mezclar(TS)[0]], [3, 'v']]), ([k, t], ...a) => piezas(k, x.nivel, ...a, t)) : buscaPista(x)),
  (x) => practicar(x.id, variantes(x).map((v) => [x.id, v])),
  (x) => (x.lectura ? practicar(x.id, Array(5).fill(x.id), { unico: true, reloj: true, alFinal: (ok, res) => finDe(x, 3, res.length, () => abrir[3](x))(ok, [], res, []) }) : leccionR(x, 3, variantes(x), (v, ...a) => corrige(nueva(x.id, v), ...a))),
  (x) => escribeTodo(x),
  (x) => examen(x),
  (x) => deMemoria(x),
];
const seguir = (x, k) => (k < 7 ? [`Nivel ${k + 1}: ${NIVELES(x)[k][0]}`, () => abrir[k](x)] : null);

// El marco de un resultado: bronce desde 80, plata desde 90 y oro con 100.
const METAL = ['', 'bronce', 'plata', 'oro'], metal = (n) => (n ? ` marco m${n}` : '');
// Al terminar, la nota entra con su marco; el oro brilla y suelta chispas.
function estrena() {
  const c = app.querySelector('.nota-m.marco'), n = tarea; if (!c) return; const m = +c.dataset.m;
  for (let i = 0; i < (m === 3 ? 5 : m); i++) setTimeout(() => { if (n === tarea) Son.estrella(i + 1); }, 450 + i * 150);
  if (quieto.matches) return; c.animate([{ transform: 'scale(.6) rotate(-6deg)', opacity: 0 }, { transform: 'scale(1.08) rotate(2deg)', opacity: 1, offset: 0.6 }, { transform: 'none' }], { duration: 700, delay: 150, fill: 'backwards', easing: 'ease-out' });
  if (m === 3) setTimeout(() => { if (n === tarea) { c.classList.add('brilla'); chispas(c, 34); } }, 700);
}
function listaNiveles(l, h, bloqueado) {
  const ahora = h.findIndex((x) => !x);
  return `<ol class="etapas">${l.map(([a, b], i) => `<li><button class="${i === ahora ? 'sigue' : ''}${metal(h[i])}" ${bloqueado(i) ? 'disabled' : ''}><b class="num">${i + 1}</b><span><b>${a}</b>${b}</span><i>${h[i] ? `<span class="oculto">Listo, marco de ${METAL[h[i]]}</span>` : bloqueado(i) ? 'Completa el anterior' : ''}</i></button></li>`).join('')}</ol>`;
}

function leccion(x) {
  const h = [...P.pasosHechos(prog, x.id), P.retoHecho(prog, x.id)];
  pantalla(`<section class="ancho unidad">
    <div class="cabe">${atras(volverA(x), `Volver a ${x.nivel}`)}<span class="chip n${x.nivel}">${x.nivel}</span><h1>${x.nombre}</h1></div>
    <div class="grande">${patron(x.patrones[0])}</div>
    ${listaNiveles(NIVELES(x), h, (i) => i > 0 && !h[i] && !h[i - 1])}
    <p>${P.dominada(prog, x.id) ? '<b>Lección dominada</b>' : 'Cada nivel se abre con 80 o más en el anterior.'}</p>
  </section>`);
  app.querySelectorAll('.etapas button').forEach((b, i) => { b.onclick = () => abrir[i](x); });
}

const texto = (q, toca, suena = toca) => (q.texto ? `<div class="hoja" lang="en">${suena ? oir : ''}${toca ? palabras(marcas(q.texto)) : marcas(q.texto)}</div>` : '');
// Lleva la parte marcada a la vista dentro de la hoja, sin mover la página.
const centra = (hoja) => { const m = hoja.querySelector('mark, .es'); if (m) hoja.scrollTo({ top: m.offsetTop - hoja.clientHeight / 3, behavior: 'smooth' }); };

// Zona fija de abajo. El porqué sale siempre, también al acertar: pudo ser suerte.
// El mensaje a la izquierda y el botón siempre en el mismo sitio.
function responde({ ok, medio, titulo, detalle = '', porque = '', nota = '', boton = 'Siguiente', sigue, largo }) {
  const r = app.querySelector('.resp');
  if (sigue) app.querySelector('.avance .ya')?.classList.add(ok ? 'gano' : medio ? 'casi' : 'erro');
  if (sigue) { const seguidas = prog.seguidas[0]; Son.racha(seguidas); if (ok && seguidas > 2) titulo += ` <span class="racha">${seguidas} seguidas: +${Math.min(seguidas, TOPE)}%</span>`; }
  r.innerHTML = `<div><h2 class="${ok ? 'si' : medio ? 'medio' : 'no'}">${titulo}</h2>${detalle ? `<p>${ingles(detalle)}</p>` : ''}${porque ? `<p>${ingles(porque)}</p>` : ''}${nota ? `<p class="rara"><span class="uso u-i">Poco común</span> ${ingles(nota)}</p>` : ''}</div>${sigue ? `<div class="sigue-c"><button class="b" id="sig">${boton}</button>${largo ? '<button class="enlace" id="largo">Explicación completa</button>' : ''}</div>` : ''}`;
  if (sigue && largo) r.querySelector('#largo').onclick = () => abreHoja(largo(), () => r.querySelector('#sig')?.focus({ preventScroll: true }));
  if (sigue) { const s = r.querySelector('#sig'); s.onclick = sigue; s.focus({ preventScroll: true }); }
}
// Contracciones que se arman a la vista. ·letras· son las que se van; ' marca dónde cae el apóstrofo.
const UNEN = { 'a0-contraer': [["I_'·a·m", "it_'·i·s", "do_n'·o·t"], ["I_'·a·m"], ["they_'·a·re", "we_'·a·re", "you_'·a·re"], ["do_n'·o·t", "is_n'·o·t", "does_n'·o·t"], ["w·ill·+o_n'·o·t", "can·n·'·o·t"], ["it_'·i·s", "he_'·i·s", "she_'·i·s"]] };
async function junta(l, vivo) {
  const z = app.querySelector('.lienzo'), quietas = quieto.matches; z.classList.add('junta');
  for (let k = 0; vivo(); k = (k + 1) % l.length) {
    const partes = []; let va = false;
    for (const c of l[k]) { if (c === '·') va = !va; else partes.push([c, c === '_' ? 'junto-e' : c === "'" ? 'junto-a' : c === '+' ? '' : va ? 'junto-v' : partes.at(-1)?.[0] === '+' ? 'junto-n' : '']); }
    const letras = partes.filter(([c]) => c !== '+'), larga = letras.filter(([, t]) => !/junto-[an]/.test(t)).map(([c]) => (c === '_' ? ' ' : c)).join(''), corta = letras.filter(([, t]) => !/junto-[ev]/.test(t)).map(([c]) => c).join('');
    z.innerHTML = `<div class="junta-l" lang="en" aria-label="${larga}: ${corta}">${letras.map(([c, t]) => `<span class="${t}">${c === '_' ? '&nbsp;' : c}</span>`).join('')}</div><p lang="en"><b>${larga}</b> <i>=</i> <b class="c-x">${corta}</b></p>`;
    const caja = z.firstChild, dila = () => { caja.classList.add('hecha'); if (sola()) decirPalabra(corta).catch(() => {}); };
    if (quietas) { caja.classList.add('hecha'); if (l.length === 1) return; await pausa(3000); continue; }
    await pausa(1100); if (!vivo()) return; caja.classList.add('fuera'); Son.sonar('clic');
    await pausa(750); if (!vivo()) return; caja.classList.add('cierra');
    await pausa(520); if (!vivo()) return; Son.sonar('toc'); dila();
    await pausa(2600);
  }
}
// Nivel 1: la idea, un porqué por patrón y dos oraciones de ejemplo.
function mira(x, i = 0, q = null) {
  const [idea, cuidado, motivos] = porque[x.id], np = x.patrones.length, total = np + 3, ult = i === total - 1, ej = i > np;
  if (ej && !q) q = nueva(x.id);
  const pt = x.patrones[i - 1];
  pantalla(`<section class="quiz">${cabeza(i, total, `#leccion-${x.id}`, [], ej ? traducir : '')}
    ${ej && q.texto ? texto(q, true, true) : '<div class="lienzo"></div>'}
    ${i === 0 ? `<div class="idea"><h1>${ingles(idea)}</h1><p><b>Cuidado:</b> ${ingles(cuidado)}</p></div>`
      : !ej ? `<div class="idea">${fichas(pt)}<h1>${ingles(motivos[i - 1])}</h1></div>`
        : `<p class="frase centro ${q.texto ? '' : 'verpista'}" lang="en">${q.texto ? palabras(q.frase) : oir + conHueco(q.frase, true)}</p>${tr(q)}<div class="pie" aria-live="polite"></div>`}
    <div class="fila centro botones">${i ? '<button class="b claro" id="ant">Anterior</button>' : ''}<button class="b" id="sig">${ult ? 'Nivel 2: Identifica' : 'Siguiente'}</button></div>
  </section>`);
  if (ult) { P.paso(prog, x.id, 0, 1); guardar(); cobra(); }
  const ant = app.querySelector('#ant'); if (ant) ant.onclick = () => mira(x, i - 1);
  app.querySelector('#sig').onclick = () => (ult ? abrir[1](x) : mira(x, i + 1));
  const n = tarea, vivo = () => n === tarea;
  if (!ej && UNEN[x.id]) { junta(UNEN[x.id][i], vivo); return; }
  if (!ej) {
    const [m, w, t] = pt || x.patrones[0], [a, b] = m.includes('_') ? m.split('_') : [m, ''], limpio = (s) => s.replace(/[.,?;]|\(.*?\)/g, '').trim();
    escena((tb, lugar) => { if (t) tb.pregunta(lugar, t); else tb.puente(lugar, limpio(a), limpio(b), w); });
    if (i) carga.then(async () => { await pausa(900); if (vivo()) mueve({ tipo: t }, [w, t], true); });
    return;
  }
  reserva(q);
  const leer = activar(app, () => llena(q), facil(x.nivel)), h = app.querySelector('.hueco'), p = app.querySelector('.pie');
  if (q.texto) {
    (async () => {
      await pausa(1200); if (!vivo()) return;
      app.querySelector('.hoja').classList.add('verpista'); Son.sonar('toc'); centra(app.querySelector('.hoja'));
      await pausa(700); if (!vivo()) return;
      Son.sonar('bien'); p.innerHTML = `<b class="p p-x" lang="en">${q.buena}</b><span>${ingles(q.porque)}</span>`;
    })();
    return;
  }
  escena(ESC(q));
  carga.then(async () => {
    await pausa(1100); if (!vivo()) return;
    if (!ult) { // el primer ejemplo prueba antes una opción que no cabe
      const otra = q.opciones[1]; h.innerHTML = `<s>${otra[0]}</s>`;
      await Promise.all([mueve(q, otra, false), pausa(1200)]); if (!vivo()) return;
    }
    await Promise.all([mueve(q, q.opciones[0], true), pausa(700)]); if (!vivo()) return;
    pon(q);
    p.innerHTML = `${q.tipo ? tipo(q.tipo) : ''}<span>${ingles(q.porque)}</span>${q.nota ? `<p class="rara"><span class="uso u-i">Poco común</span> ${ingles(q.nota)}</p>` : ''}`;
    await pausa(600); if (vivo() && sola()) leer();
  });
}
// Escribe la respuesta correcta en el espacio de la oración.
function pon(q, toca = true) {
  const h = app.querySelector('.hueco'); if (!h) return;
  h.removeAttribute('role'); h.removeAttribute('aria-label');
  h.innerHTML = toca ? palabras(q.buena) : q.buena; h.className = `hueco lleno ${color(q)}`;
  const f = h.closest('.frase'); if (f?.style.height && f.scrollHeight > f.offsetHeight) f.style.height = `${f.scrollHeight + 4}px`; // si aun así no cupo, crece en vez de cortarse
}

// Corre una ronda. plan: qué toca en cada pregunta.
// r = { volver, plan, fin(puntos, conf, detalle, fallado) }; pinta(que, ...) dibuja cada pregunta.
const claveL = (q) => `L|${q.tema}|${q.v}`;
function ronda(r, pinta) {
  const total = r.plan.length, res = [], conf = [], detalle = [], fallado = [];
  const sig = () => {
    const i = res.length;
    if (i === total) return r.fin(Math.round(res.reduce((a, b) => a + b, 0) * 100) / 100, conf, detalle, fallado);
    // m = { titulo, detalle, porque, conf: [[buena, dicha]], q, dicho, clase }
    empieza(); pinta(r.plan[i], i, total, res, r.volver, (valor, m) => {
      if (res.length > i) return;
      const ms = tardo(), escrita = app.querySelector('.escribe input'); valor = +valor; res.push(valor); if (valor < 1) fallado.push(r.plan[i]);
      for (const [b, d] of m.conf || []) { P.confundir(prog, b, d); conf.push([b, d]); }
      if (m.q) { detalle.push({ q: m.q, ok: valor === 1, dicho: m.dicho, clase: m.clase }); P.responder(prog, m.q.tema, valor > 0); } else P.contar(prog, valor > 0);
      suma1(valor);
      m.detalle = (m.detalle || '') + (r.alResponder?.(valor, r.plan[i]) || '');
      const clave = m.q ? claveL(m.q) : r.clave?.(r.plan[i]), claves = m.claves || [clave];
      const suya = clave || claves[0]; if (suya) P.medir(prog, suya, suya[0] === 'H' ? `H${suya.split('|')[2]}` : m.q?.texto ? 'lee' : escrita ? 'escribe' : 'elige', valor, m.claves ? 0 : ms);
      for (const k of claves) if (k) { if (valor < 1) P.fallar(prog, k); else if (r.corrige) P.corregir(prog, k); }
      guardar();
      responde({ ok: valor === 1, medio: valor > 0 && valor < 1, titulo: m.titulo || 'Correcto', detalle: m.detalle, porque: m.porque, nota: m.nota || m.q?.nota, sigue: sig, largo: m.largo || (m.q && (() => deLeccion(m.q, m.dicho?.[0]))) });
    });
  };
  sig();
}
// Fin de los niveles 2, 4 y 5 de una lección (k = 1, 3, 4). El siguiente se abre con
// todo bien; si algo falló, basta con corregir esas variantes. arreglo: es esa corrección.
const finDe = (x, k, n, otra, arreglar, arreglo) => (ok, conf, res, fallado) => {
  const [t, m] = P.trasCorregir(arreglo, ok, n), v = P.quinto(t, m), todo = P.medalla(v); P.paso(prog, x.id, k === 1 ? 1 : k - 1, v); guardar();
  cierre({ x, ok: t, n: m, conf, res, titulo: todo ? `Nivel ${k + 1} listo` : '', otra, arreglar: fallado.length && (() => arreglar(dobles(fallado), { ok: t, n: m })), sig: todo && seguir(x, k + 1) });
};
function leccionR(x, k, plan, pinta, arreglo) {
  const va = () => leccionRonda(x, k, plan, pinta, arreglo);
  if (k === 4) presenta(delPlan(plan), `#leccion-${x.id}`, va); else va();
}
// Las palabras que pide un plan de escritura: el verbo con las formas que se van a usar.
function delPlan(plan) {
  const m = new Map();
  for (const [, , , w] of plan.filter((y) => y.length > 3)) {
    const v = verboDe(w), solo = v && !AUX.test(v.b) && v.b !== 'do', k = solo ? v.b : w.toLowerCase(), c = m.get(k) || { w: solo ? v.b : /^I\b/.test(w) ? w : w[0].toLowerCase() + w.slice(1), es: solo ? v.es.split(',').slice(0, 2).join(',') : w.split(' ').map((y) => significado(y)?.es.split(';')[0]).filter(Boolean).join(' + '), formas: new Set() };
    if (solo && w !== v.b) c.formas.add(w); m.set(k, c);
  }
  return [...m.values()].map((c) => ({ ...c, formas: [...c.formas] }));
}
// Antes de escribir se presentan las palabras una por una: aparecen, se oyen y se pueden
// tocar para repetirlas. l = [{ w, es, formas, arriba }]
function presenta(l, volver, sigue) {
  if (!l.length) { sigue(); return; }
  pantalla(`<section class="quiz presenta">${cabeza(0, 1, volver)}
    <h1 class="pide">Vas a escribir ${l.length === 1 ? 'esta palabra' : `estas ${l.length} palabras`}</h1>
    <div class="baraja ${l.length > 6 ? 'muchas' : ''}">${l.map((c, i) => `<button class="naipe" data-w="${c.w}">${c.arriba || ''}<b lang="en">${c.w}</b><span>${c.es}</span>${c.formas?.length ? `<i lang="en">${c.formas.join(' · ')}</i>` : ''}</button>`).join('')}</div>
    <p class="da">Toca una para oírla otra vez.</p>
    <div class="fila centro botones"><button class="b" id="sig">Empezar</button></div></section>`);
  const n = tarea, naipes = [...app.querySelectorAll('.naipe')]; let toco = false;
  const brinca = (b) => { if (!quieto.matches) b.animate([{ scale: 1 }, { scale: 1.07, offset: 0.4 }, { scale: 1 }], { duration: 380, easing: 'ease-out' }); };
  naipes.forEach((b) => { b.onclick = () => { toco = true; brinca(b); decirPalabra(b.dataset.w).catch(() => {}); }; });
  app.querySelector('#sig').onclick = sigue;
  if (quieto.matches) return;
  naipes.forEach((b) => b.classList.add('tapado'));
  (async () => {
    for (const b of naipes) {
      if (n !== tarea) return; b.classList.remove('tapado'); Son.sonar('clic');
      b.animate([{ opacity: 0, transform: 'perspective(600px) rotateY(-80deg) translateY(18px)' }, { opacity: 1, transform: 'perspective(600px) rotateY(10deg)', offset: 0.7 }, { opacity: 1, transform: 'none' }], { duration: 480, easing: 'ease-out' });
      if (sola() && !toco) await Promise.race([decirPalabra(b.dataset.w).catch(() => {}), pausa(1500)]);
      await pausa(toco ? 60 : 260);
    }
  })();
}
function leccionRonda(x, k, plan, pinta, arreglo) {
  ronda({ volver: `#leccion-${x.id}`, plan, corrige: arreglo, fin: finDe(x, k, plan.length, () => abrir[k](x), (l, antes) => leccionR(x, k, l, pinta, antes), arreglo) }, pinta);
}

/* ---------- Niveles 4 y 5 y examen final ---------- */
// Corrige: la oración trae una palabra equivocada. Se toca y se cambia.
function corrige(q, i, total, res, volver, fin, serio) {
  const mala = mezclar(q.opciones.slice(1))[0], ops = mezclar(q.opciones.filter((o) => o !== mala));
  const trozos = q.frase.split(/(\[.+?\]|___)/).filter(Boolean).flatMap((s) => (s === '___' ? [['error', mala[0]]] : s[0] === '[' ? [['marca', s.slice(1, -1)]] : s.split(/(\s+)/).filter(Boolean).map((y) => ['no', y])));
  const pieza = ([k, s]) => { if (k === 'marca') return `<mark>${serio ? s : palabras(s)}</mark>`; const m = s.match(/^([^\wÀ-ÿ$]*)(.*?)([.,?!;:"]*)$/s); return m[2] ? `${m[1]}<span class="nb"><button class="toca" data-k="${k}"${es(m[2])}>${m[2]}</button>${m[3]}</span>` : s; };
  pantalla(`<section class="quiz">${cabeza(i, total, volver, res, serio ? '' : traducir)}
    <div class="lienzo"></div>
    <h1 class="pide">Lo amarillo está bien. Toca el error.</h1>
    <p class="frase centro verpista" lang="en">${serio ? '' : oir}${trozos.map(pieza).join('')}</p>${tr(q)}
    <div class="ops tres ${ops.some(([w]) => w.length > (innerWidth > 480 ? 11 : 7)) ? 'una' : ''} espera" lang="en">${ops.map(([w]) => `<button disabled${es(w)}>${w}</button>`).join('')}</div>
    <div class="resp" aria-live="polite"></div></section>`);
  let listo = false;
  if (!serio) activar(app, () => (listo ? llena(q) : q.frase.replace(/[[\]]/g, '').replace('___', mala[0])), facil(tema[q.tema].nivel));
  const tocas = [...app.querySelectorAll('.toca')], err = app.querySelector('[data-k=error]'), f = app.querySelector('.frase');
  err.className = 'toca p'; // reserva el alto con la opción que más ocupa
  const alto = Math.max(...q.opciones.map(([w]) => { err.textContent = w; return f.scrollHeight; })); err.className = 'toca'; err.textContent = mala[0]; f.style.height = `${Math.max(alto, f.scrollHeight) + 4}px`;
  const bot = [...app.querySelectorAll('.ops button')], zona = app.querySelector('.ops');
  escena((t, lugar) => (q.tipo ? t.pregunta(lugar, q.tipo) : t.puente(lugar, ...vecinos(q), q.buena)));
  const cierra = (valor, m) => {
    listo = true; bot.forEach((b, j) => { b.disabled = true; if (ops[j][0] === q.buena) b.classList.add('bien'); }); zona.classList.remove('espera');
    err.className = `toca p ${color(q)}`; err.textContent = q.buena; delete err.dataset.es;
    fin(valor, { ...m, porque: q.porque, q, clase: 'corrige' });
    carga.then(() => mueve(q, q.opciones[0], true, valor === 1));
  };
  tocas.forEach((b) => { b.onclick = () => {
    tocas.forEach((y) => { y.disabled = true; });
    if (b !== err) { b.classList.add('nope'); cierra(0, { titulo: `El error era <span lang="en">${mala[0]}</span>`, dicho: [b.textContent] }); return; }
    err.classList.add('error'); Son.sonar('toc'); app.querySelector('.pide').textContent = 'Ese es. Ahora elige la correcta.';
    zona.classList.remove('espera'); bot.forEach((y) => { y.disabled = false; });
  }; });
  const elegir = (j) => {
    if (listo || !bot[j] || bot[j].disabled) return;
    const o = ops[j], ok = o[0] === q.buena; if (!ok) bot[j].classList.add('falla');
    cierra(ok ? 1 : 0.5, { titulo: ok ? '' : 'Medio punto', detalle: ok ? '' : `Encontraste el error, pero va <b lang="en">${q.buena}</b>.`, dicho: o, conf: !ok && q.tipo && o[1] && o[1] !== q.tipo ? [[q.tipo, o[1]]] : [] });
  };
  bot.forEach((b, j) => { b.onclick = () => elegir(j); }); tecla = elegir;
}

const existe = (w) => estaTal(w) || (!!significado(w) && !/([sxz]|sh|ch)s$|[^aeiou]ys$/.test(w));
const FORMA = '<form class="escribe" autocomplete="off"><input type="text" lang="en" aria-label="Escribe en inglés" autocapitalize="off" autocorrect="off" autocomplete="off" spellcheck="false" enterkeyhint="done" maxlength="40"><button class="b">Revisar</button></form>';
// La palabra correcta con las letras falladas en negro y lo que se escribió.
const letras = (l, c) => l.map(([y, mal]) => (mal ? `<b>${y}</b>` : y)).join('').replace(/^/, `<span class="${c}" lang="en">`) + '</span>';
function calificar(c, buena, otraForma) {
  if (c.valor === 1) return {};
  if (c.valor === 0.75) return { titulo: 'Solo faltó el apóstrofo', detalle: `${letras(c.correcta, 'letras')}<small>Ganas 0.75 de punto.</small>` };
  if (c.valor === 0.5) return { titulo: 'Medio punto', detalle: `${letras(c.correcta, 'letras')}<small>Escribiste ${letras(c.tuya, 'tuya')}</small>` };
  return { titulo: `Es <span lang="en">${buena}</span>`, detalle: otraForma ? 'Esa palabra existe, pero aquí va otra forma.' : c.cerca ? letras(c.correcta, 'letras') : '' };
}
const AUX = /^(has|have|had|will|would|be|been|is|are|was|were|to|that|the|a|an|of)$/i;
function pistaEscrita(q) {
  const w = q.buena.split(' '), fuertes = w.filter((y) => !AUX.test(y)), s = (fuertes.length ? fuertes : w).map((y) => significado(y)?.es.split(';')[0]).filter(Boolean).join(' + ');
  return `<span lang="en">${w.map((y) => `${y[0]}…`).join(' ')}</span> ${s}`;
}
// Escribe: se completa la oración con la palabra escrita.
// oida: se escucha la oración completa y se escribe la palabra que falta.
// solo: sin ninguna pista a la vista; hay que deducir la palabra de la oración.
function escribe(q, i, total, res, volver, fin, serio, media, oida, solo) {
  pantalla(`<section class="quiz">${cabeza(i, total, volver, res, serio ? '' : traducir)}
    ${oida ? '<h1 class="pide">Escucha y escribe lo que falta</h1>' : solo ? '<h1 class="pide">Sin pistas: analiza y escribe la palabra</h1>' : ''}<p class="frase centro" lang="en">${serio ? '' : oir}${conHueco(q.frase, !serio)}</p>${tr(q)}
    ${solo ? '' : `<p class="da">${oida ? 'Toca el altavoz para oírla otra vez.' : media ? `<span class="tapada" lang="en">${tapada(q.buena)}</span>` : pistaEscrita(q)}${serio ? '' : ` ${AYUDA}`}</p>`}
    ${FORMA}
    <div class="resp" aria-live="polite"></div>
    <div class="lienzo"></div></section>`);
  reserva(q);
  let listo = false, vista = false; const leer = serio ? null : activar(app, () => (listo || oida ? llena(q) : sinResolver(q)), q.tema.startsWith('a0-')), n = tarea;
  if (oida) setTimeout(() => { if (n === tarea && !listo && sola()) leer(); }, 500);
  escena(ESC(q)); ponAyuda(app, { buena: q.buena, regla: porque[q.tema][0], alVer: () => { vista = true; } });
  const f = app.querySelector('form'), e = f.querySelector('input'); e.focus({ preventScroll: true });
  f.onsubmit = (ev) => {
    ev.preventDefault(); if (listo || !e.value.trim()) return;
    const malas = q.opciones.slice(1).map((o) => o[0].toLowerCase()), otra = (w) => malas.includes(w) || w.split(' ').every(existe);
    const c = compara(e.value, q.buena, otra), dicho = e.value.trim().replace(/[<>&]/g, '');
    listo = true; e.disabled = f.querySelector('button').disabled = true; app.querySelector('.frase').classList.add('verpista'); pon(q, !serio); app.querySelector('#ayuda')?.remove();
    const nota = calificar(c, q.buena, c.valor === 0 && c.cerca); if (vista && c.valor === 1) { c.valor = 0.5; nota.titulo = 'Bien, con ayuda'; }
    fin(c.valor, { ...nota, porque: q.porque, q, dicho: [dicho], clase: 'escribe' });
    carga.then(() => mueve(q, q.opciones[0], true, c.valor > 0));
  };
}
// Mal escrita: una palabra de la oración tiene un error de letras.
function malEscrita(x, i, total, res, volver, fin) {
  let f, j, mal;
  for (let k = 0; k < 30 && !mal; k++) { f = frase(x.nivel); const l = mezclar(f.map((w, y) => y).filter((y) => y && f[y][0].length > 4)); for (j of l) { mal = estropea(f[j][0], existe); if (mal) break; } }
  const buena = f[j][0];
  pantalla(`<section class="quiz">${cabeza(i, total, volver, res, traducir)}
    <h1 class="pide">Una palabra está mal escrita. Tócala.</h1>
    <p class="frase centro" lang="en">${oir}${f.map(([w, , c], y) => junto(`<button class="toca" data-j="${y}"${es(w)}>${y === j ? mal : w}</button>${c}${y === f.length - 1 ? '.' : ''}`)).join(' ')}</p>
    ${FORMA.replace('class="escribe"', 'class="escribe espera"')}
    <div class="resp" aria-live="polite"></div>
    <div class="lienzo"></div></section>`);
  activar(app, () => dicha(f), facil(x.nivel)); escena((t, lugar) => t.identificar(lugar, null));
  const fo = app.querySelector('form'), e = fo.querySelector('input'), bot = [...app.querySelectorAll('.toca')], b0 = bot[j]; let listo = false;
  e.disabled = true;
  const cierra = (v, m) => { listo = true; e.disabled = fo.querySelector('button').disabled = true; b0.className = 'toca p p-x'; b0.textContent = buena; Son.sonar(v ? 'bien' : 'mal'); fin(v, m); };
  bot.forEach((b) => { b.onclick = () => {
    bot.forEach((y) => { y.disabled = true; });
    if (b !== b0) { b.classList.add('nope'); cierra(0, { titulo: `Era <span lang="en">${mal}</span>`, detalle: letras(compara(mal, buena).correcta, 'letras') }); return; }
    b0.classList.add('error'); app.querySelector('.pide').textContent = 'Esa es. Escríbela bien.';
    fo.classList.remove('espera'); e.disabled = false; e.focus({ preventScroll: true });
  }; });
  fo.onsubmit = (ev) => { ev.preventDefault(); if (listo || !e.value.trim()) return; const c = compara(e.value, buena); if (c.valor < 1) c.valor = Math.max(0.5, c.valor); cierra(c.valor, calificar(c, buena)); };
}

// Lecciones anteriores del mismo nivel, para combinar.
const previas = (x) => { const l = deNivel(x.nivel).filter((y) => !y.lectura); return l.slice(0, x.lectura ? undefined : l.indexOf(x)); };
const mezcla = (x) => { const l = previas(x); return l.length ? elige(l, 1)[0].id : x.id; };
// Preguntas cuya respuesta se puede escribir: hasta tres palabras.
const sePuede = (q) => { const b = q.buena.split(':')[0]; return /^[a-z'’ -]+$/i.test(b) && b.split(' ').length < 4; };
const suBuena = (c) => c.buena.split(/:(?=[nvjr]$)/)[0];
const escribible = (id, v, cual) => nueva(id, v, (c) => sePuede(c) && (!cual || suBuena(c) === cual));
// Cinco palabras o más del tema, distintas mientras se pueda: [variante, palabra].
function porEscribir(x, v) {
  const ya = new Set();
  return variantes(x, v).slice(0, Math.max(5, v.length)).map((i) => {
    let w; for (let k = 0; k < 40; k++) { const c = x.plantillas[i](); if (!sePuede(c)) continue; w = suBuena(c); if (!ya.has(w)) break; }
    ya.add(w); return [i, w];
  });
}
// Primero se completan las letras de varias palabras; después esas mismas se escriben
// enteras en otras oraciones. Cierra con una palabra mal escrita y una lección anterior.
const SIN_PISTAS = new Set(['preguntas']);
function escribeTodo(x) {
  const v = x.lectura ? [] : x.plantillas.map((_, i) => i).filter((i) => Array.from({ length: 6 }, () => x.plantillas[i]()).some(sePuede));
  // Todo se decide antes de empezar, para poder presentar las palabras: [cómo, lección, variante, palabra].
  const deOtra = () => { const y = tema[mezcla(x)], vs = y.plantillas.map((_, i) => i).filter((i) => Array.from({ length: 6 }, () => y.plantillas[i]()).some(sePuede)); return vs.length ? ['entera', y.id, ...porEscribir(y, [elige(vs, 1)[0]])[0]] : null; };
  const plan = (x.lectura ? [deOtra(), deOtra(), ['letras'], deOtra(), deOtra()] : ((l) => [...l.map((y) => ['media', x.id, ...y]), ...mezclar(l).map((y) => ['entera', x.id, ...y]), ['letras'], deOtra()])(porEscribir(x, v))).filter(Boolean);
  // En Who, when, where, las mismas palabras y las demás de la lección se escriben al final sin pistas.
  if (SIN_PISTAS.has(x.id)) {
    const todas = new Map(); x.plantillas.forEach((f, i) => { for (let k = 0; k < 60; k++) { const c = f(); if (sePuede(c)) todas.set(suBuena(c), i); } });
    plan.splice(plan.findLastIndex((y) => y[0] === 'entera' && y[1] === x.id) + 1, 0, ...mezclar([...todas]).map(([w, i]) => ['sola', x.id, i, w]));
  }
  leccionR(x, 4, plan, ([que, id, i, w], ...a) => (que === 'letras' ? malEscrita(x, ...a) : escribe(escribible(id, i, w), ...a, false, que === 'media', false, que === 'sola')));
}

// Una pregunta de opciones a un solo intento, para el examen final.
function opcion(q, i, total, res, volver, fin) {
  const ops = mezclar(q.opciones);
  pantalla(`<section class="quiz">${cabeza(i, total, volver, res)}
    ${q.texto ? texto(q) : '<div class="lienzo"></div>'}
    <p class="frase" lang="en">${q.texto ? q.frase : conHueco(q.frase)}</p>${tr(q)}
    <div class="ops ${ops.some(([w]) => w.length > 16) ? 'una' : ''}" lang="en">${ops.map(([w]) => `<button>${w}</button>`).join('')}</div>
    <div class="resp" aria-live="polite"></div></section>`);
  reserva(q); if (!q.texto) escena(ESC(q));
  const bot = [...app.querySelectorAll('.ops button')];
  tecla = (k) => {
    if (!bot[k] || bot[k].disabled) return;
    const o = ops[k], ok = o[0] === q.buena, z = app.querySelector(q.texto ? '.hoja' : '.frase');
    bot.forEach((b, j) => { b.disabled = true; if (ops[j][0] === q.buena) b.classList.add('bien'); else if (j === k) b.classList.add('falla'); });
    z.classList.add('verpista'); if (q.texto) { centra(z); Son.sonar(ok ? 'bien' : 'mal'); } else pon(q, false);
    fin(ok, { titulo: ok ? '' : `Es <span lang="en">${q.buena}</span>`, porque: q.porque, q, dicho: o, clase: 'elige', conf: !ok && q.tipo && o[1] && o[1] !== q.tipo ? [[q.tipo, o[1]]] : [] });
    if (!q.texto) carga.then(async () => { await mueve(q, o, ok); if (!ok) await mueve(q, q.opciones[0], true, false); });
  };
  bot.forEach((b, k) => { b.onclick = () => tecla?.(k); });
}

// Nivel 6: diez preguntas de todo lo anterior. Al final dice qué repasar.
function examen(x) {
  const m = () => mezcla(x), propio = x.id;
  const plan = x.lectura ? [[opcion, propio], [opcion, propio], [corrige, m()], [opcion, m()], [opcion, propio], [escribe, m()], [corrige, m()], [opcion, propio], [escribe, m()], [opcion, propio]]
    : [[opcion, propio], [opcion, propio], [corrige, propio], [opcion, m()], [escribe, propio], [corrige, propio], [opcion, propio], [corrige, m()], [escribe, propio], [corrige, propio]];
  ronda({
    volver: `#leccion-${x.id}`, plan,
    fin(ok, conf, res) {
      P.paso(prog, x.id, 4, ok); guardar();
      const pasa = ok / 10 >= P.META;
      cierre({ x, ok, n: 10, conf, res, recomienda: recomendar(x, ok, conf, res), titulo: pasa ? 'Lección dominada' : 'Todavía no', otra: () => examen(x),
        sig: pasa && irASigue(x.nivel, `#leccion-${x.id}`) });
    },
  }, ([f, id], ...a) => f(f === escribe ? escribible(id) : nueva(id), ...a, true));
}
// Una oración entera: no cuentan las mayúsculas ni los signos. html marca lo que faltó.
function calificaFrase(escrito, t) {
  const s = (w) => w.toLowerCase().replace(/[’‘`´]/g, "'").replace(/[^\p{L}\d\s'$%:.-]|[.](?=\s|$)/gu, '').replace(/\s+/g, ' ').trim(), c = compara(s(escrito), s(t)), mias = s(escrito).split(' ');
  const ok = c.valor >= 0.75 ? c.valor : c.cerca ? 0.5 : 0;
  return { ok, titulo: ok === 1 ? '' : ok === 0.75 ? 'Solo faltó el apóstrofo' : ok ? 'Medio punto' : 'Compárala con la original', html: t.split(' ').map((w) => (mias.includes(s(w)) ? w : `<mark>${w}</mark>`)).join(' ') };
}
// Nivel 7: se ve y se oye la oración, se esconde y se escribe entera.
function deMemoria(x, plan, arreglo) {
  const uno = () => { const id = x.lectura ? mezcla(x) : x.id, l = Array.from({ length: 6 }, () => nueva(id)); return l.sort((a, b) => llena(a).length - llena(b).length)[0]; };
  plan ||= Array(5).fill(0);
  const n = plan.length;
  ronda({ volver: `#leccion-${x.id}`, plan, corrige: arreglo, fin(ok, conf, res, mal) {
    const [t, m] = P.trasCorregir(arreglo, ok, n), v = P.quinto(t, m), todo = P.medalla(v); P.paso(prog, x.id, 5, v); guardar();
    cierre({ x, ok: t, n: m, conf, res, titulo: todo ? 'Reto superado' : '', otra: () => deMemoria(x), arreglar: mal.length && (() => deMemoria(x, dobles(mal).concat(mal).slice(0, mal.length * 2), { ok: t, n: m })), sig: todo && irASigue(x.nivel, `#leccion-${x.id}`) });
  } }, (_, i, total, res, volver, fin) => {
    const q = uno(), t = llena(q), pistas = t.split(' ').map((w) => `${w[0] === '"' ? '"' : ''}${w.match(/[\w$]/)?.[0] || w[0]}…${w.endsWith('?') ? '?' : ''}`).join(' ');
    pantalla(`<section class="quiz">${cabeza(i, total, volver, res, traducir)}
      <h1 class="pide">Memoriza la oración</h1>
      <p class="frase centro" lang="en">${oir}${palabras(t)}</p>${tr(q)}
      <div class="fila centro botones"><button class="b" id="tapa">Ya la tengo</button></div>
      ${FORMA.replace('class="escribe"', 'class="escribe espera"').replace('maxlength="40"', 'maxlength="200"')}
      <div class="resp" aria-live="polite"></div><div class="lienzo"></div></section>`);
    const f = app.querySelector('.frase'), fo = app.querySelector('form'), e = fo.querySelector('input'), b = app.querySelector('#tapa'); let listo = false, tapada = false;
    f.style.height = `${f.scrollHeight}px`; const leer = activar(app, () => t, facil(x.nivel)); escena(ESC(q));
    const visto = f.innerHTML; const tapar = (si) => {
      tapada = si; f.innerHTML = si ? renglones(`<span class="iniciales">${pistas}</span>`) : visto; f.animate?.([{ opacity: 0, transform: 'scaleY(.6)' }, { opacity: 1, transform: 'none' }], { duration: quieto.matches ? 0 : 260 });
      app.querySelector('.pide').textContent = si ? 'Ahora escríbela completa' : 'Memoriza la oración'; b.textContent = si ? 'Verla otra vez' : 'Ya la tengo'; b.classList.toggle('claro', si);
      fo.classList.toggle('espera', !si); if (si) { callar(); e.focus({ preventScroll: true }); } else { f.querySelector('.oir').onclick = leer; }
    };
    b.onclick = () => tapar(!tapada);
    fo.onsubmit = (ev) => {
      ev.preventDefault(); if (listo || !tapada || !e.value.trim()) return;
      const { ok, titulo, html } = calificaFrase(e.value, t); listo = true; e.disabled = fo.querySelector('button').disabled = b.disabled = true;
      f.innerHTML = renglones(html); f.classList.add('verpista');
      if (sola()) leer(); fin(ok, { titulo, porque: q.porque, q, dicho: [e.value.trim().replace(/[<>&]/g, '')], clase: 'escribe' });
      carga.then(() => mueve(q, q.opciones[0], ok > 0, ok === 1));
    };
  });
}
// De lo fallado a la parte exacta que conviene repasar, de más a menos urgente.
function recomendar(x, ok, conf, res) {
  const mal = res.filter((r) => !r.ok), mios = mal.filter((r) => r.q.tema === x.id), l = [], N = NIVELES(x);
  const nivel = (k, por) => l.push([`Nivel ${k + 1}: ${N[k][0]}`, por, () => abrir[k](x)]), fallos = (c) => mios.filter((r) => r.clase === c).length, cuantos = (n) => (n === 1 ? '1 fallo' : `${n} fallos`);
  if (mios.length >= res.filter((r) => r.q.tema === x.id).length / 2) nivel(0, 'Conviene ver otra vez el porqué');
  if (conf.length) nivel(1, 'Confundiste el tipo de palabra');
  if (fallos('elige')) nivel(2, `${cuantos(fallos('elige'))} al elegir`);
  if (fallos('corrige')) nivel(3, `${cuantos(fallos('corrige'))} al corregir`);
  if (fallos('escribe')) nivel(4, `${cuantos(fallos('escribe'))} al escribir`);
  for (const id of new Set(mal.map((r) => r.q.tema).filter((t) => t !== x.id))) l.push([tema[id].nombre, `Otra lección de ${tema[id].nivel}`, () => { location.hash = `leccion-${id}`; }]);
  const n = niveles.findIndex((v) => v.id === x.nivel);
  if (ok < 4 && n) l.push([`Volver a ${niveles[n - 1].id}`, 'Este nivel todavía se siente difícil', () => { location.hash = `nivel-${niveles[n - 1].id.toLowerCase()}`; }]);
  return l.slice(0, 5);
}

/* ---------- Piezas: de una palabra a toda la oración ---------- */
const ETAPAS = [['Una palabra', 'Di qué pieza es'], ['Encuéntrala', 'Tócala en la oración'], ['Dos piezas', 'Marca todas las que veas'], ['Oración completa', 'Marca cada palabra'], ['Escribe', 'Escribe la pieza que falta']];
function reto(n) {
  const h = P.etapasHechas(prog, n.id);
  pantalla(`<section class="ancho unidad">
    <div class="cabe">${atras(`#nivel-${n.id.toLowerCase()}`, `Volver a ${n.id}`)}<span class="chip n${n.id}">${n.id}</span><h1>Piezas de la oración</h1></div>
    <div class="leyenda">${TS.map((t) => `<span>${tipo(t)}<small>${PISTA[t]}</small></span>`).join('')}</div>
    ${listaNiveles(ETAPAS, h, (i) => i > 0 && !h[i] && !h[i - 1])}
  </section>`);
  app.querySelectorAll('.etapas button').forEach((b, i) => { b.onclick = () => etapa(n, i); });
}
// La etapa de escribir decide sus cuatro palabras antes, para presentarlas.
function etapa(n, k, plan, arreglo, dichas = {}) {
  if (k !== 4) { etapaRonda(n, k, plan, arreglo, dichas); return; }
  for (const t of TS) if (!dichas[t]) { const f = frase(n.id, t), l = f.filter((w, y) => y && w[1] === t); dichas[t] = { w: (elige(l, 1)[0] || f.find((w) => w[1] === t))[0].toLowerCase(), f, nueva: true }; }
  const usa = plan ? [...new Set(plan.map((y) => y[0]))] : TS;
  presenta(usa.map((t) => ({ w: dichas[t].w, es: significado(dichas[t].w)?.es.split(';')[0] || '', arriba: tipo(t) })), `#piezas-${n.id.toLowerCase()}`, () => etapaRonda(n, k, plan, arreglo, dichas));
}
function etapaRonda(n, k, plan = k === 4 ? [...mezclar(TS).map((t) => [t, 'media', t]), ...mezclar(TS).map((t) => [t, 'entera', t])] : [...mezclar(TS), mezclar(TS)[0]], arreglo = false, dichas = {}) {
  const volver = `#piezas-${n.id.toLowerCase()}`;
  ronda({
    volver, plan, corrige: arreglo, clave: (y) => `T|${n.id}|${[y].flat()[0]}`,
    fin(ok, conf, res, fallado) {
      const [t, m] = P.trasCorregir(arreglo, ok, plan.length), v = P.quinto(t, m), todo = P.medalla(v); P.etapa(prog, n.id, k, v); guardar();
      cierre({ ok: t, n: m, conf, salida: [n.id, volver], titulo: todo ? `Etapa ${k + 1} lista` : '', otra: () => etapa(n, k), arreglar: fallado.length && (() => etapa(n, k, dobles(fallado), { ok: t, n: m }, dichas)), sig: todo && (k < 4 ? [ETAPAS[k + 1][0], () => etapa(n, k + 1)] : null) });
    },
  }, (t, ...a) => (k === 4 ? escribePieza(n.id, ...a, t[0], t[1] === 'media', dichas) : piezas(k, n.id, ...a, t)));
}

// Etapa 5: falta una pieza. Primero se completan sus letras y luego la misma palabra
// se escribe entera, en otra oración si aparece. dichas: la palabra y la oración de cada tipo.
function escribePieza(nivel, i, total, res, volver, fin, t, media, dichas) {
  let f = null; const d = dichas[t], esta = (w) => w[1] === t && w[0].toLowerCase() === d.w;
  if (d?.nueva) { f = d.f; d.nueva = false; } else if (d) { for (let k = 0; k < 600 && !f; k++) { const g = marcada(nivel); if (g.some((w, y) => y && esta(w))) f = g; } f ||= d.f; }
  const repite = !!f; f ||= frase(nivel, t);
  const j = repite ? f.findIndex((w, y) => y && esta(w)) : mezclar(f.map((w, y) => y).filter((y) => y && f[y][1] === t))[0] ?? f.findIndex((w) => w[1] === t), buena = f[j][0].toLowerCase(); dichas[t] = { w: buena, f };
  pantalla(`<section class="quiz">${cabeza(i, total, volver, res, traducir)}
    <h1 class="pide">Escribe el ${tipo(t)} que falta</h1>
    <p class="frase centro" lang="en">${oir}${f.map(([w, , c], y) => junto((y === j ? '<span class="hueco" role="img" aria-label="espacio en blanco">&nbsp;</span>' : palabras(w)) + c + (y === f.length - 1 ? '.' : ''))).join(' ')}</p>
    <p class="da">${media ? `<span class="tapada" lang="en">${tapada(buena)}</span>` : `<span lang="en">${buena[0]}…</span>`} ${significado(buena)?.es.split(';')[0] || ''} ${AYUDA}</p>
    ${FORMA}
    <div class="resp" aria-live="polite"></div>
    <div class="lienzo"></div></section>`);
  let listo = false, vista = false; ponAyuda(app, { buena, regla: `Falta un ${tipo(t)}: dice ${PISTA[t]}.`, alVer: () => { vista = true; } });
  activar(app, () => (listo ? dicha(f) : dicha(f.map((w, y) => (y === j ? ['___', '', w[2]] : w)))), facil(nivel));
  escena((tb, lugar) => tb.identificar(lugar, null));
  const fo = app.querySelector('form'), e = fo.querySelector('input'); e.focus({ preventScroll: true });
  fo.onsubmit = (ev) => {
    ev.preventDefault(); if (listo || !e.value.trim()) return;
    const c = compara(e.value, buena, existe); listo = true; e.disabled = fo.querySelector('button').disabled = true;
    const h = app.querySelector('.hueco'); h.className = `hueco lleno p-${t}`; h.textContent = f[j][0];
    if (c.valor === 1) P.acertar(prog, t); tablero?.encajar(t, c.valor ? t : TS.find((y) => y !== t)); if (!tablero) Son.sonar(c.valor ? 'bien' : 'mal');
    const nota = calificar(c, buena, c.valor === 0 && c.cerca); if (vista && c.valor === 1) { c.valor = 0.5; nota.titulo = 'Bien, con ayuda'; } app.querySelector('#ayuda')?.remove();
    fin(c.valor, { ...nota, porque: `<b lang="en">${f[j][0]}</b> dice ${PISTA[t]}.`, largo: () => deTipos([t], pintada(f)) });
  };
}

// La oración con cada pieza de su color, para la explicación completa.
const pintada = (f) => `${f.map(([w, t, c]) => (t ? `<b class="p p-${t}">${w}</b>` : w) + c).join(' ')}.`;
function piezas(k, nivel, i, total, res, volver, fin, t) {
  const f = frase(nivel, t), marca = f.map((w, j) => (w[1] ? j : -1)).filter((j) => j >= 0), foco = f.findIndex((w) => w[1] === t);
  const otroT = mezclar(TS.filter((y) => y !== t && f.some((w) => w[1] === y)))[0], usa = k === 3 ? TS : k === 2 ? TS.filter((y) => y === t || y === otroT) : [];
  const pide = [`¿Qué pieza es la palabra marcada?`, `Toca un ${tipo(t)}`, `Marca cada ${usa.map(tipo).join(' y cada ')}`, 'Marca todas las piezas'][k];
  pantalla(`<section class="quiz">${cabeza(i, total, volver, res, traducir)}
    <div class="lienzo"></div>
    <h1 class="pide">${pide}</h1>
    <p class="frase centro" lang="en">${oir}${f.map(([w, y, c], j) => junto((y && k ? `<button class="pinta" data-j="${j}"${es(w)}>${w}</button>` : k === 0 && j === foco ? `<button class="w foco">${w}</button>` : palabras(w)) + c + (j === f.length - 1 ? '.' : ''))).join(' ')}</p>
    ${k === 1 ? '' : `<div class="ops piezas">${(k ? usa : TS).map((y) => `<button data-t="${y}">${tipo(y)}</button>`).join('')}</div>`}
    <div class="resp" aria-live="polite"></div></section>`);
  activar(app, () => dicha(f), facil(nivel));
  const bot = [...app.querySelectorAll('.piezas button')], pal = [...app.querySelectorAll('.pinta')], tipoDe = (b) => f[b.dataset.j][1];
  const nombre = (y) => `<span lang="en">${TIPO[y]}</span>`;

  if (k === 0) {
    const elegir = (y) => {
      if (bot[0].disabled) return;
      bot.forEach((b) => { b.disabled = true; if (b.dataset.t === t) b.classList.add('bien'); else if (b.dataset.t === y) b.classList.add('falla'); });
      app.querySelector('.foco').className = `w p p-${t}`;
      if (y === t) P.acertar(prog, t);
      fin(y === t, { titulo: y === t ? '' : `Es ${nombre(t)}`, detalle: `<b lang="en">${f[foco][0]}</b> dice ${PISTA[t]}: es ${nombre(t)}.${y === t ? '' : ` Un ${nombre(y)} diría ${PISTA[y]}.`}`, conf: y === t ? [] : [[t, y]], largo: () => deTipos([...new Set([t, y])], pintada(f)) });
      tablero?.encajar(t, y);
    };
    bot.forEach((b) => { b.onclick = () => elegir(b.dataset.t); });
    tecla = (j) => elegir(TS[j]);
    escena((tb, lugar) => tb.identificar(lugar, elegir));
    return;
  }
  if (k === 1) {
    pal.forEach((b) => { b.onclick = () => {
      const y = tipoDe(b), ok = y === t;
      pal.forEach((z) => { z.disabled = true; if (tipoDe(z) === t) z.classList.add('p', `p-${t}`); });
      if (!ok) b.classList.add('nope'); else P.acertar(prog, t);
      fin(ok, { titulo: ok ? '' : `<span lang="en">${b.textContent}</span> es ${nombre(y)}`, detalle: `<b lang="en">${b.textContent}</b> dice ${PISTA[y]}.${ok ? ` Por eso es ${nombre(t)}.` : ` Un ${nombre(t)} dice ${PISTA[t]}.`}`, conf: ok ? [] : [[y, t]], largo: () => deTipos([...new Set([t, y])], pintada(f)) });
      tablero?.encajar(t, y);
    }; });
    escena((tb, lugar) => tb.identificar(lugar, null));
    return;
  }
  // Etapas 3 y 4: se elige una pieza abajo y se tocan sus palabras.
  let activa = usa[0]; const puesto = {}, meta = marca.filter((j) => usa.includes(f[j][1])).length, r = app.querySelector('.resp');
  const pintar = () => {
    bot.forEach((b) => { b.setAttribute('aria-pressed', b.dataset.t === activa); });
    pal.forEach((b) => { const y = puesto[b.dataset.j]; b.className = `pinta${y ? ` p p-${y}` : ''}`; b.setAttribute('aria-label', b.textContent + (y ? `, ${TIPO[y]}` : '')); });
    const n = Object.keys(puesto).length;
    r.querySelector('#van').textContent = `${n} de ${meta}`; r.querySelector('#revisa').disabled = n < meta;
  };
  const usar = (y) => { if (!usa.includes(y) || bot[0].disabled) return; activa = y; tablero?.salta(y); pintar(); };
  r.innerHTML = '<div><p id="van"></p></div><button class="b" id="revisa">Revisar</button>';
  bot.forEach((b) => { b.onclick = () => usar(b.dataset.t); });
  pal.forEach((b) => { b.onclick = () => {
    const j = b.dataset.j;
    if (puesto[j] === activa) delete puesto[j]; else if (puesto[j] || Object.keys(puesto).length < meta) puesto[j] = activa;
    Son.sonar('clic'); pintar();
  }; });
  r.querySelector('#revisa').onclick = () => {
    const conf = [], falla = new Set(); let bien = 0;
    pal.forEach((b) => {
      const y = tipoDe(b), d = puesto[b.dataset.j]; b.disabled = true;
      if (d === y) { bien++; P.acertar(prog, y); return; }
      if (!d && !usa.includes(y)) return;
      falla.add(usa.includes(y) ? y : d); if (d) conf.push([y, d]);
      b.className = `pinta p p-${y} era`;
    });
    bot.forEach((b) => { b.disabled = true; b.removeAttribute('aria-pressed'); });
    const perfecto = !falla.size;
    fin(perfecto ? 1 : bien / meta >= P.META ? 0.5 : 0, { titulo: `${bien} de ${meta}`, detalle: `${perfecto ? '' : 'Las subrayadas ya tienen su color correcto. '}${usa.map((z) => `<span class="nb">${nombre(z)}: ${PISTA[z]}</span>`).join(', ')}.`, conf, largo: () => deTipos(usa, pintada(f)) });
      tablero?.revisar(usa.filter((z) => !falla.has(z)), [...falla]);
  };
  tecla = (j) => usar(usa[j]);
  escena((tb, lugar) => tb.identificar(lugar, usar));
  pintar();
}
const cap = (s) => s[0].toUpperCase() + s.slice(1);

// Paso 2 en los demás temas: toca la palabra que da la pista.
function buscaPista(x) {
  leccionR(x, 1, variantes(x), (v, i, total, res, volver, fin) => {
    const q = nueva(x.id, v), base = q.texto || q.frase;
    const trozos = base.split(/(\[.+?\]|___)/).filter(Boolean).flatMap((s) => (s === '___' ? [['=', q.buena]] : s[0] === '[' ? [['si', s.slice(1, -1)]] : q.texto ? s.split(/(?<=[.!?:]["]?\s|\n)/).map((y) => ['no', y]) : s.split(/(\s+)/).filter(Boolean).map((y) => ['no', y])));
    const pieza = ([k, s]) => (k === '=' ? `<span class="p p-x">${s}</span>` : /^[\s—.,?!"]*$/.test(s) && k === 'no' ? s : `${s.match(/^\s*/)[0]}<button class="toca" data-k="${k}"${es(s)}>${s.trim()}</button>${s.trim() ? s.match(/\s*$/)[0] : ''}`);
    pantalla(`<section class="quiz">${cabeza(i, total, volver, res, traducir)}
      ${q.texto ? `<div class="pide"><h1 lang="en">${palabras(q.frase)}</h1><p>Toca la parte del texto que da la respuesta.</p></div><div class="hoja" lang="en">${oir}${trozos.map(pieza).join('')}</div>` : `<div class="lienzo"></div><div class="pide"><h1>¿Qué palabra te hace usar <b class="c-x" lang="en">${q.buena}</b>?</h1>${i ? '' : '<p>La respuesta ya está puesta en morado. Toca la palabra que obliga a usarla: esa es la pista.</p>'}</div><p class="frase centro" lang="en">${oir}${trozos.map(pieza).join('')}</p>${tr(q)}`}
      <div class="resp" aria-live="polite"></div></section>`);
    activar(app, () => llena(q), facil(x.nivel) && !q.texto);
    const bot = [...app.querySelectorAll('.toca')];
    if (!q.texto) escena((t, lugar) => t.sinPista(lugar, ...vecinos(q), q.buena));
    bot.forEach((b) => {
      b.onclick = () => {
        const ok = b.dataset.k === 'si';
        bot.forEach((y) => { y.disabled = true; if (y.dataset.k === 'si') y.classList.add('es'); });
        if (!ok) b.classList.add('nope');
        if (q.texto) Son.sonar(ok ? 'bien' : 'mal');
        if (q.texto) centra(app.querySelector('.hoja'));
        fin(ok, { largo: () => deLeccion(q), nota: q.nota, titulo: ok ? '' : q.texto ? 'Estaba en lo amarillo' : `<span lang="en">${b.textContent.replace(/[.,?!]/g, '')}</span> no lo decide`, detalle: ok ? q.porque : !q.texto ? `La pista es <b lang="en">${claves(q.frase)}</b>. ${q.porque}` : `Por eso la respuesta es <b lang="en">${q.buena}</b>. ${q.porque}` });
        if (!q.texto) tablero?.mostrarPista(ok);
      };
    });
  });
}

// Paso 3, exámenes y simulacro. unico: un solo intento y sin ayudas.
// ids: lecciones, o [lección, variante].
function practicar(modo, ids, { unico = false, reloj = false, alFinal, arreglo } = {}) {
  const res = [], x = tema[modo], inicioT = Date.now(), volver = x ? `#leccion-${x.id}` : '#inicio';
  const tiempo = () => { const s = Math.floor((Date.now() - inicioT) / 1000); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
  const paso = () => {
    const i = res.length;
    if (i === ids.length) return alFinal ? alFinal(res.filter((r) => r.ok).length, res) : terminar(modo, res, reloj && tiempo(), arreglo);
    const q = nueva(...[ids[i]].flat()), ops = mezclar(q.opciones); let intentos = 0, listo = false;
    pantalla(`<section class="quiz">${cabeza(i, ids.length, volver, res.map((r) => r.ok), (reloj ? `<span class="reloj" role="timer">${tiempo()}</span>` : '') + (unico ? '' : traducir))}
      ${q.texto ? texto(q, !unico) : '<div class="lienzo"></div>'}
      <p class="frase" lang="en">${q.texto ? (unico ? q.frase : palabras(q.frase)) : (unico ? '' : oir) + conHueco(q.frase, !unico)}</p>${tr(q)}
      <div class="ops ${ops.some(([w]) => w.length > 16) ? 'una' : ''}" lang="en">${ops.map(([w]) => `<button${unico ? '' : es(w)}>${w}</button>`).join('')}</div>
      <div class="resp" aria-live="polite"></div>
    </section>`);
    // Antes de responder, el espacio solo suena como un toque; después, la oración completa.
    if (!unico) activar(app, () => (listo ? llena(q) : sinResolver(q)), q.tema.startsWith('a0-'));
    const n = tarea, frase = app.querySelector(q.texto ? '.hoja' : '.frase'), bot = [...app.querySelectorAll('.ops button')];
    reserva(q); empieza();
    const etiqueta = (b, t) => t && b.insertAdjacentHTML('beforeend', icono(t, `role="img" aria-label="${TIPO[t]}"`));
    if (reloj) { const id = setInterval(() => { if (n !== tarea) clearInterval(id); else app.querySelector('.reloj').textContent = tiempo(); }, 1000); }
    if (!q.texto) escena(ESC(q));
    const ver = () => { frase.classList.add('verpista'); if (q.texto) centra(frase); };
    const pistaTexto = q.texto ? 'Mira la parte marcada.' : `Mira <b lang="en">${claves(q.frase)}</b>`;
    const elegir = (k) => {
      if (listo || !bot[k] || bot[k].disabled) return;
      const [w, t] = ops[k], ok = w === q.buena;
      intentos++;
      if (intentos === 1) { suma1(+ok); P.medir(prog, claveL(q), q.texto ? 'lee' : 'elige', +ok, tardo()); P.responder(prog, q.tema, ok); guardar(); res.push({ q, ok, dicho: ops[k] }); if (!ok) P.fallar(prog, claveL(q)); else if (ok && arreglo) P.corregir(prog, claveL(q)); guardar(); if (q.tipo) { if (ok) P.acertar(prog, q.tipo); else if (t && t !== q.tipo) P.confundir(prog, q.tipo, t); guardar(); } }
      ver(); bot[k].disabled = true; bot[k].classList.add(ok ? 'bien' : 'falla'); etiqueta(bot[k], t);
      if (q.texto) Son.sonar(ok ? 'bien' : 'mal'); else {
        const ultima = !ok && (intentos > 1 || unico);
        carga.then(async () => {
          if (n !== tarea) return;
          if (!tablero) { Son.sonar(ok ? 'bien' : 'mal'); return; }
          await mueve(q, ops[k], ok);
          if (ultima && n === tarea) mueve(q, q.opciones[0], true, false); // muestra la correcta
        });
      }
      if (!ok && intentos === 1 && !unico) {
        responde({ titulo: 'Otra vez', detalle: q.tipo ? `<b lang="en">${claves(q.frase)}</b> pide ${tipo(q.tipo)}${t === q.tipo ? ', en otra forma' : ''}` : pistaTexto });
        return;
      }
      listo = true;
      bot.forEach((b, j) => { if (!b.disabled) { b.disabled = true; etiqueta(b, ops[j][1]); if (ops[j][0] === q.buena) b.classList.add('bien'); } });
      pon(q, !unico);
      if (!unico) adelantar(llena(q));
      responde({ ok, titulo: ok ? 'Correcto' : `Es <span lang="en">${q.buena}</span>`, porque: q.porque, nota: q.nota, sigue: paso, largo: () => deLeccion(q, ops[k][0]) });
    };
    bot.forEach((b, k) => { b.onclick = () => elegir(k); });
    tecla = elegir;
  };
  paso();
}
addEventListener('keydown', (e) => { if (tecla && !e.target.matches('input,textarea') && /^[1-4]$/.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) tecla(e.key - 1); });

function terminar(modo, res, tiempo, arreglo) {
  const x = tema[modo], [ok, n] = P.trasCorregir(arreglo, res.filter((r) => r.ok).length, res.length);
  P.cerrarSesion(prog, modo, ok, n);
  let titulo, sig, otra, arreglar;
  if (x) {
    otra = () => abrir[2](x);
    if (ok / n >= P.META) { titulo = 'Nivel 3 listo'; sig = seguir(x, 3); }
    if (ok < n) { arreglar = () => practicar(x.id, dobles(res.filter((r) => !r.ok).map((r) => [x.id, r.q.v])), { arreglo: { ok, n } }); }
  } else otra = () => especial(modo);
  guardar();
  const conf = res.filter((r) => !r.ok && r.q.tipo && r.dicho[1] && r.dicho[1] !== r.q.tipo).map((r) => [r.q.tipo, r.dicho[1]]);
  cierre({ x, ok, n, res, conf, titulo, tiempo, sig, otra, arreglar });
}

// "Confundes adverb con adjective", una vez por pareja, con lo que dice cada uno.
function confundes(conf) {
  const v = [...new Set(conf.map((c) => c.join('')))].slice(0, 3);
  return v.length ? `<div class="lio"><h2>Piezas que se te confunden</h2>${v.map(([b, d]) => `<p>${tipo(b)}<span>${PISTA[b]}</span><b>≠</b>${tipo(d)}<span>${PISTA[d]}</span></p>`).join('')}</div>` : '';
}

// Ir a una pantalla aunque su dirección ya sea la actual: ahí el navegador no avisa y hay que dibujarla.
const irA = (h) => { if (location.hash === h) ruta(); else location.hash = h; };
// Cierre: primero qué repasar, con el botón para hacerlo, y luego lo que ya sale.
// Cuánto de un nivel está completo, y cuánto lo estaba al empezar, para ver subir la barra.
const pct = (v) => (v && v < 0.01 ? 1 : Math.floor(v * 100)); // el mismo número en todas las pantallas
const lleno = (n) => { const h = deNivelH(n); return h.filter(Boolean).length / h.length; }, pctAntes = {};
// El nivel de la pantalla, según su dirección: da el color del fondo.
function nivelDeRuta(h) {
  const l = h.startsWith('leccion-') ? tema[h.slice(8)]?.nivel : h.startsWith('verbo-') ? practica.nivelDeVerbo(h.slice(6)) : h.match(/^(?:nivel|piezas|palabras|historias|figuras|hablar|leer|slang|examen)-([abc]\d)/)?.[1].toUpperCase();
  return niveles.some((n) => n.id === l) ? l : '';
}
function cierre({ x, ok, n, res = [], conf = [], recomienda = [], titulo, tiempo, sig, otra, otraTexto = 'Otra vez, frases nuevas', salida, arreglar, tema: figs, dice }) {
  for (const k of aprendido()) if (!prog.memoria[k]) P.aprender(prog, k); guardar(); // lo recién completado vuelve mañana
  cobra(); const monedas = porVer; porVer = 0;
  const buena = ok / n >= P.META, m = P.medalla(P.quinto(ok, n)), porTema = {}, niv = document.documentElement.dataset.nivel;
  for (const r of res) { const a = (porTema[r.q.tema] ||= [0, 0]); a[1]++; if (r.ok) a[0]++; }
  const flojos = x ? [] : Object.keys(porTema).filter((id) => porTema[id][0] < porTema[id][1]).sort((a, b) => porTema[a][0] / porTema[a][1] - porTema[b][0] / porTema[b][1]);
  const errores = x ? res.filter((r) => !r.ok) : [];
  // Un solo botón principal: seguir o, si no pasó, corregir. Después otra vez y volver al inicio.
  const prin = sig || (arreglar && ['Corregir lo que falló', arreglar]) || (niv && buena && irASigue(niv)) || (salida && [salida[0], () => irA(salida[1])]);
  const linea = ({ q, dicho }) => `<li><p lang="en">${palabras(marcas(q.texto ? `${q.frase} ` : q.frase.replace('___', '\u0001'))).replace('\u0001', `<b class="c-${q.tipo || 'x'}">${palabras(q.buena)}</b>`)}${q.texto ? `<b class="c-x">${palabras(q.buena)}</b>` : ''}</p><p class="dijo">Pusiste <s lang="en">${dicho[0]}</s>. ${ingles(q.porque)}${q.nota ? ` ${ingles(q.nota)}` : ''}</p></li>`;
  const van = niv && lleno(niv), antes = niv ? pctAntes[niv] ?? van : 0, completo = van === 1 && antes < 1; if (niv) pctAntes[niv] = van;
  pantalla(`<section class="ancho fin">
    <div class="lienzo"></div>
    <div><div class="nota-m${metal(m)}" data-m="${m}"><p class="cifra">${ok}<span> de ${n}${tiempo ? ` en ${tiempo}` : ''}</span></p></div>
    <h1>${completo ? `Nivel ${niv} completo` : titulo || (buena ? elige(['Muy bien', 'Así se hace', 'Qué buen trabajo', 'Vas avanzando'], 1)[0] : `Llevas ${Math.floor((ok / n) * 100)} de 100`)}</h1>${dice ? `<p>${dice}</p>` : buena ? '' : '<p>Se pasa con 80.</p>'}
    ${niv ? `<div class="sube-n" role="img" aria-label="Llevas ${pct(van)} por ciento del nivel ${niv}"><b class="chip n${niv}">${niv}</b><span><i style="width:${antes * 100}%"></i></span><b>${pct(van)}%</b></div>` : ''}</div>
    <div class="fila">${prin ? '<button class="b" id="sigue"></button>' : ''}${otra ? `<button class="b ${prin ? 'claro' : ''}" id="otra">${otraTexto}</button>` : ''}<a class="b claro" href="#inicio">Volver al inicio</a></div>
    ${porRepasar() && !/^#repaso/.test(location.hash) && prin?.[0] !== REPASA ? `<p class="nota"><a href="#repaso">Repasar tus fallos</a> (${porRepasar()})</p>` : ''}
    ${recomienda.length ? `<div><h2>Te recomiendo repasar</h2><div class="plan suelto recs">${recomienda.map(([a, b]) => `<button><b>${a}</b><span>${b}</span></button>`).join('')}</div></div>` : ''}
    ${flojos.length ? `<details><summary>Lecciones por repasar (${flojos.length})</summary><div class="plan suelto">${flojos.slice(0, 8).map((id) => `<a href="#leccion-${id}"><span class="chip n${tema[id].nivel}">${tema[id].nivel}</span><span>${tema[id].nombre}</span><b>${porTema[id].join(' de ')}</b></a>`).join('')}</div></details>` : ''}
    ${errores.length ? `<details><summary>Ver lo que falló (${errores.length})</summary><ul class="err">${errores.map(linea).join('')}</ul>${confundes(conf)}</details>` : confundes(conf)}
  </section>`);
  const lugar = app.querySelector('.fin .lienzo'), t = figs || (x && DE_LECCION[x.id]?.split(' '));
  if (t) { pintaEscena(lugar, t.length > 5 ? deTema(t) : t); Son.sonar(buena ? 'fin' : 'toc'); } else escena((tb, l) => tb.fiesta(l, buena));
  perfil.vuela(monedas); estrena(); if (buena) lluvia(completo ? 160 : m === 3 ? 90 : 36);
  requestAnimationFrame(() => setTimeout(() => { const i = app.querySelector('.sube-n i'); if (i) i.style.width = `${van * 100}%`; }, 500));
  app.querySelectorAll('.recs button').forEach((b, i) => { b.onclick = recomienda[i][2]; });
  if (prin) { const b = app.querySelector('#sigue'); b.textContent = prin[0]; b.onclick = prin[1]; }
  if (otra) app.querySelector('#otra').onclick = otra;
}

const sinLectura = (n) => deNivel(n).filter((x) => !x.lectura).map((x) => x.id);
function especial(modo) {
  if (modo === 'simulacro') return practicar(modo, mezclar([...elige(sinLectura('A2'), 4), ...elige(sinLectura('B1'), 10), ...elige(sinLectura('B2'), 10), ...elige(sinLectura('C1'), 6)]), { unico: true, reloj: true });
}

// Verbos y palabras con figuras viven en practica.js y usan estas mismas pantallas.
let estrenado = '';
const practica = hazPractica({ presenta,
  app, pantalla, cabeza, ronda, responde, cierre, listaNiveles, metal, marco, activar, palabras, oir, traducir, es, FORMA, calificar, existe, dobles, puntosDe, atras, guardar,
  ALTAVOZ: oir.match(/<svg.*<\/svg>/s)[0], unica, prog: () => prog, tarea: () => tarea, teclas: (f) => { tecla = f; }, estrena: (v = '') => { const a = estrenado; estrenado = v; return a; },
});
const historias = hazHistorias({
  app, pantalla, cabeza, ronda, cierre, listaNiveles, activar, palabras, oir, traducir, FORMA, dobles, puntosDe, atras, guardar, presenta, practica, foto, marco, calificaFrase,
  unica, prog: () => prog, tarea: () => tarea, teclas: (f) => { tecla = f; },
});
const examenNivel = hazExamen({ atras, app, pantalla, cabeza, cierre, FORMA, foto, marcas, ingles, metal, guardar, seguir: suma1, historias, nueva, unica, existe, prog: () => prog, teclas: (f) => { tecla = f; } });
const perfil = hazPerfil({ app, pantalla, cima, guardar, prog: () => prog, repinta: () => { if (!document.body.classList.contains('fija')) ruta(); } });
const nivelDe = () => prog.sugerido || (Object.keys(prog.temas).length ? 'A1' : 'A0');
const figurasDe = (n, c) => palabrasDe(n).slice(0, c).map((x) => `<img src="figuras/chicas/${x.w}.webp" alt="" loading="lazy" width="48" height="48">`).join('');

/* ---------- Repasar fallos ---------- */
const porRepasar = () => P.fallosDe(prog).filter(([k]) => nombreDe(k)).length;
// [nivel, qué es, detalle, grupo] de una clave de la lista, o null si ya no existe.
function nombreDe(k) {
  const [c, a, b] = k.split('|');
  if (c === 'L') { const x = tema[a]; return x && x.plantillas[b] ? [x.nivel, x.nombre, ingles(porque[a][2][b] || porque[a][0]), 'Lecciones'] : null; }
  if (c === 'T') return PISTA[b] ? [a, `Reconocer ${tipo(b)}`, `Dice ${PISTA[b]}`, 'Piezas de la oración'] : null;
  return c === 'H' ? historias.nombreDe(a, +b) : practica.nombreDe(c, a, b);
}
function repaso() {
  const l = P.fallosDe(prog).map(([k, n]) => [k, n, nombreDe(k)]).filter((x) => x[2]), toca = porRecordar(), grupos = [...new Set(l.map((x) => x[2][3]))];
  pantalla(`<section class="ancho avances">${atras('#inicio')}<h1>Repasar fallos</h1>
    ${l.length ? `<p class="gordo">${l.length === 1 ? 'Te queda 1 fallo' : `Te quedan ${l.length} fallos`} por corregir</p><p>Cada uno vuelve en oraciones nuevas. Sale de la lista cuando lo aciertas tantas veces como lo fallaste, hasta 3.</p>
    <div class="fila"><button class="b" id="todos">Corregir ${Math.min(10, l.length) === 1 ? 'ahora' : `${Math.min(10, l.length)} ahora`}</button></div>
    ${grupos.map((g) => { const de = l.filter((x) => x[2][3] === g); return `<h2>${g} <small>${de.length}</small></h2><div class="plan suelto fallos">${de.slice(0, 40).map(([k, n, [nivel, que, det]]) => `<button data-k="${k}"><span class="chip n${nivel}">${nivel}</span><span>${que}<small>${det}</small></span><b >${n === 1 ? 'Falta 1' : `Faltan ${n}`}</b></button>`).join('')}</div>`; }).join('')}` : '<p class="gordo">No tienes fallos pendientes</p><p>Lo que falles en cualquier práctica aparecerá aquí para corregirlo.</p>'}
    ${toca ? `<h2>Repaso de hoy</h2><p>Lo que ya aprendiste, para que no se olvide.</p><div class="fila"><a class="b ${l.length ? 'claro' : ''}" href="#hoy">Repasar ${toca} ahora</a></div>` : ''}
    ${l.length || toca ? '' : '<div class="fila"><a class="b" href="#inicio">Volver al inicio</a></div>'}</section>`);
  const va = (id, f) => { const b = app.querySelector(id); if (b) b.onclick = f; };
  va('#todos', () => corrigeFallos(l.slice(0, 10).map((x) => [x[0], x[1]]))); 
  app.querySelectorAll('.fallos button').forEach((b) => { b.onclick = () => corrigeFallos([[b.dataset.k, 3]]); });
}
// Una ronda con los fallos elegidos. Si son pocos, cada uno sale más de una vez.
function corrigeFallos(l) {
  const plan = mezclar(l.map((x) => x[0])); for (let v = 1; v < 3; v++) for (const [k, n] of mezclar(l)) if (n > v && plan.length < 10) plan.push(k);
  ronda({ volver: '#repaso', plan, corrige: true, clave: (k) => k, fin(ok, conf, res) {
    const quedan = porRepasar();
    cierre({ ok, n: plan.length, conf, dice: P.fallosDe(prog).length ? 'Cada fallo corregido vuelve mañana, en otra forma.' : 'Corregidos. Mañana los verás otra vez, en otra forma.', titulo: P.fallosDe(prog).length ? `Te queda${quedan === 1 ? '' : 'n'} ${quedan} por corregir` : 'Lista de fallos vacía', tema: quedan ? ['@m2', 'toolbox', 'target'] : ['award', '@h2', '@m1'], salida: ['Ver la lista', '#repaso'], sig: P.fallosDe(prog).length && ['Seguir corrigiendo', () => corrigeFallos(P.fallosDe(prog).filter(([k]) => nombreDe(k)).slice(0, 10))] });
  } }, pintaClave);
}
// Una pregunta nueva sobre una clave.
function pintaClave(k, ...a) {
  const [c, x, b] = k.split('|');
  if (c === 'L') { const y = tema[x]; if (y.lectura) opcion(nueva(x, +b), ...a); else { const q = nueva(x, +b); if (sePuede(q) && Math.random() < 0.5) escribe(q, ...a, false, true); else corrige(q, ...a); } }
  else if (c === 'T') piezas(1, x, ...a, b); else if (c === 'H') historias.una(x, +b, ...a); else practica.una(c, x, b, ...a);
}

/* ---------- Para ti: lo que más cuesta, según lo que se falla y lo que se tarda ---------- */
// [nivel, nombre, dirección] de un área, o null si ya no existe.
function areaDe(k) {
  const [c, a] = k.split('|');
  if (c === 'L') return tema[a] ? [tema[a].nivel, tema[a].nombre, `leccion-${a}`] : null;
  if (c === 'T') return niveles.some((n) => n.id === a) ? [a, 'Piezas de la oración', `piezas-${a.toLowerCase()}`] : null;
  if (c !== 'H') return practica.areaDe(c, a);
  const h = historias.nombreDe(a, 0); return h && [h[0], h[1], `historias-${h[0].toLowerCase()}`];
}
const clavesDe = (k) => { const [c, a] = k.split('|'); return c === 'L' ? tema[a].plantillas.map((_, i) => `${k}|${i}`) : c === 'T' ? TS.map((t) => `${k}|${t}`) : c === 'H' ? [0, 1, 2, 3, 4].map((e) => `${k}|${e}`) : practica.clavesDe(c, a); };
// Cuando ya no hay recomendaciones: corregir los fallos pendientes o seguir con la próxima lección.
const REPASA = 'Repasar mis fallos';
function despues() {
  const n = porRepasar(), sig = siguiente();
  if (n) return { dice: `Ya vas bien en lo recomendado. Te ${n === 1 ? 'queda 1 fallo' : `quedan ${n} fallos`} por corregir.`, sig: [REPASA, () => irA('#repaso')] };
  return { dice: 'Ya vas bien en lo recomendado.', sig: sig ? ['Seguir con las lecciones', () => irA(sig.href)] : ['Hacer un simulacro', () => irA('#simulacro')] };
}
const recomendadas = () => P.flojas(prog).map(([k, n, f, l]) => ({ k, n, f, l, d: areaDe(k) })).filter((x) => x.d).slice(0, 3);
const motivo = ({ n, f, l }) => (f * 2 >= l ? `Aciertas ${Math.round((1 - f / n) * 100)} de cada 100` : 'La sabes, pero te toma más tiempo');
function paraTi() {
  const l = recomendadas();
  pantalla(`<section class="ancho avances">${atras('#inicio')}<h1>Para ti</h1>
    ${l.length ? `<p>Lo que más te cuesta ahora. Cambia según cómo respondes.</p>
    <div class="fila"><button class="b" id="va">Practicar ahora</button></div>
    <h2>Lecciones recomendadas</h2><div class="plan suelto">${l.map((x) => `<a href="#${x.d[2]}"><span class="chip n${x.d[0]}">${x.d[0]}</span><span>${x.d[1]}<small>${motivo(x)}</small></span><b>Ver</b></a>`).join('')}</div>`
    : `<p class="gordo">No hay recomendaciones por ahora</p><p>Aquí aparece lo que más te cuesta a medida que practicas.</p><div class="fila"><button class="b" id="sigue">${despues().sig[0]}</button><a class="b claro" href="#inicio">Volver al inicio</a></div>`}</section>`);
  const b = app.querySelector('#va'), s = app.querySelector('#sigue'); if (b) b.onclick = () => practicaParaTi(l); if (s) [, s.onclick] = despues().sig;
}
// Mezcla las áreas recomendadas: en cada una, primero lo que ya falló.
function practicaParaTi(l) {
  const de = l.map((x) => mezclar(clavesDe(x.k)).sort((a, b) => (prog.fallos[b]?.[0] || 0) - (prog.fallos[a]?.[0] || 0))), plan = [];
  for (let i = 0; plan.length < (l.length > 1 ? 10 : 6); i++) { const d = de[i % de.length]; plan.push(d[Math.floor(i / de.length) % d.length]); }
  ronda({ volver: '#para-ti', plan, corrige: true, clave: (k) => k, fin(ok, conf, res) {
    const quedan = recomendadas(); cierre({ ok, n: plan.length, conf, res, titulo: 'Práctica para ti lista', tema: ['@m2', 'target', 'toolbox'], ...(quedan.length ? { dice: 'Las próximas recomendaciones ya toman en cuenta esta práctica.', sig: ['Ver recomendaciones', () => irA('#para-ti')], otra: () => practicaParaTi(quedan), otraTexto: 'Practicar más' } : despues()) });
  } }, pintaClave);
}

/* ---------- Repaso de hoy: lo aprendido vuelve a 1, 3, 7, 16, 35 y 75 días ---------- */
const vivas = () => P.debidas(prog).filter(({ k }) => { const [c, a, b] = k.split('|'); return c === 'L' ? tema[a]?.plantillas[b] : practica.nombreDe(c, a, c === 'V' ? 'es' : b); });
const porRecordar = () => Math.min(10, vivas().length); // nunca se enseña una cuenta enorme
function formatosDe(k) {
  const [c, a, b] = k.split('|'); if (c !== 'L') return practica.formatosDe(k);
  if (tema[a].lectura) return { facil: ['elige'], fuerte: [] };
  return { facil: ['elige'], fuerte: ['corrige', ...(Array.from({ length: 6 }, () => tema[a].plantillas[b]()).some(sePuede) ? ['escribe', ...(sola() ? ['oye'] : [])] : [])] };
}
const nombreM = (k) => nombreDe(k.replace(/^(V.*)todo$/, '$1es'));
function deHoy() {
  const plan = armaRepaso(vivas(), 10, formatosDe);
  if (!plan.length) {
    const prox = Object.values(prog.memoria).map((m) => m[1]).sort()[0], cuando = prox && new Date(`${prox}T12:00`).toLocaleDateString('es', { weekday: 'long', day: 'numeric', month: 'long' });
    pantalla(`<section class="ancho avances">${atras('#inicio')}<h1>Repaso de hoy</h1><p class="gordo">${prox ? 'Ya está todo por hoy' : 'Todavía no hay nada que repasar'}</p><p>${prox ? `Lo próximo toca el ${cuando}.` : 'Cuando completes palabras, verbos o lecciones, volverán aquí antes de que se te olviden.'}</p><div class="fila"><a class="b" href="#inicio">Volver al inicio</a></div></section>`); return;
  }
  const dificil = () => plan.map((y) => y.k).find((k) => k[0] === 'W' && prog.memoria[k]?.[4] >= 3 && !prog.trucos[k]);
  ronda({ volver: '#inicio', plan, clave: (y) => y.clave || y.k,
    alResponder(valor, y) {
      P.repasar(prog, y.k, valor, y.f); const t = prog.trucos[y.k];
      if (valor < 1) return t ? `<small>Tu truco: ${t[0]}</small>` : '';
      return y.k[0] !== 'L' && sola() && Math.random() < 0.25 ? '<small class="di">Ahora dilo en voz alta</small>' : '';
    },
    fin(ok, conf) {
      const quedan = porRecordar(), n = plan.length, d = dificil(), figs = plan.filter((y) => y.k[0] === 'W').map((y) => y.k.split('|')[2]).filter(vale).slice(0, 4);
      cierre({ ok, n, conf, titulo: 'Repaso de hoy listo', dice: ok === n ? 'Lo recordaste todo. Vuelve más adelante.' : 'Lo que recordaste vuelve más adelante. Lo que falló, mañana.', tema: figs.length > 1 ? figs : [`@${elige(['m0', 'm1', 'm2', 'm3'], 1)[0]}`, 'calendar', 'target'], sig: quedan && [`Seguir con ${quedan} más`, deHoy] });
      if (!d) return;
      // Solo para lo que ya falló tres repasos: la persona inventa su propio truco.
      const [, que, det] = nombreM(d); app.querySelector('.fin').insertAdjacentHTML('beforeend', `<form class="truco"><p><b>${que}</b> se te resiste (${det}). Escribe algo que te ayude a recordar, como una palabra en español que suene parecido.</p><div class="escribe"><input aria-label="Tu truco para recordarla" maxlength="90" autocomplete="off"><button class="b claro">Guardar</button></div></form>`);
      const fo = app.querySelector('.truco'); fo.onsubmit = (ev) => { ev.preventDefault(); const t = P.truco(fo.querySelector('input').value); if (!t) return; prog.trucos[d] = [t, Date.now()]; guardar(); fo.innerHTML = '<p>Guardado. Lo verás si vuelve a fallar.</p>'; };
    } }, (y, ...a) => {
    const [c, id, v] = y.k.split('|'); if (c !== 'L') { practica.repasa(y, ...a); return; }
    if (y.f === 'elige') opcion(nueva(id, +v), ...a); else if (y.f === 'corrige') corrige(nueva(id, +v), ...a); else escribe(escribible(id, +v), ...a, false, false, y.f === 'oye');
  });
}

/* ---------- Examen de ubicación estilo TOEIC: se baja solo al abrirlo ---------- */
let toeic;
const aMedias = () => { try { return !!localStorage.getItem('gramatica-toeic-curso'); } catch { return false; } };
async function examenToeic(h) {
  pantalla('<section class="ancho"><p>Cargando…</p></section>'); const n = tarea;
  try { const m = await import('./toeic.js'); await m.lista; toeic ||= m.hazToeic({ app, pantalla, atras, guardar, prog: () => prog, practica: (ids) => practicaParaTi(ids.map((id) => ({ k: `L|${id}` }))) }); if (n === tarea) toeic.ruta(h); } catch (e) {
    console.error(e); if (n === tarea) { pantalla(`<section class="ancho">${atras('#inicio')}<h1>No se pudo abrir el examen</h1><p>Revisa tu conexión e inténtalo otra vez.</p><div class="fila"><button class="b" id="otra">Intentar otra vez</button></div></section>`); app.querySelector('#otra').onclick = () => location.reload(); }
  }
}

const LIBRES = /^(cuenta|entrar|privacidad)$/;
function ruta() {
  const h = location.hash.slice(1), x = h.startsWith('leccion-') && tema[h.slice(8)], n = niveles.find((v) => h === `nivel-${v.id.toLowerCase()}`), pz = niveles.find((v) => h === `piezas-${v.id.toLowerCase()}`), er = niveles.find((v) => h === `errores-${v.id.toLowerCase()}`);
  // Para practicar hay que entrar. La cuenta y el aviso de privacidad se ven sin haber entrado.
  const cerrada = !Nube.abierta() && !LIBRES.test(h);
  if (cerrada && Nube.estado().modo === 'sin-verificar') { location.replace('#cuenta'); return; }
  puerta(cerrada, ruta); porVer = 0; perfil.pide(); toeic?.para();
  const color = cerrada ? '' : nivelDeRuta(h); document.documentElement.dataset.nivel = color; if (color) pctAntes[color] = lleno(color);
  if (cerrada) inicio();
  else if (x) leccion(x);
  else if (n) nivel(n);
  else if (pz) reto(pz);
  else if (er) errores(er);
  else if (practica.ruta(h) || historias.ruta(h) || perfil.ruta(h) || examenNivel.ruta(h)) { /* ya se dibujó */ }
  else if (h === 'practicar') menuPracticar();
  else if (h === 'plan') plan();
  else if (h === 'ajustes') ajustes();
  else if (h === 'progreso') progreso();
  else if ((h === 'cuenta' || h === 'entrar') && Nube.disponible) cuenta(app, pantalla, h === 'entrar' ? 'entrar' : 'crear');
  else if (h === 'privacidad') privacidad(pantalla);
  else if (/^(nivel|toeic|toeic-creditos)$/.test(h)) examenToeic(h);
  else if (h === 'simulacro') especial(h);
  else if (h === 'repaso') repaso();
  else if (h === 'hoy') deHoy();
  else if (h === 'para-ti') paraTi();
  else { inicio(); if (/^(niveles|atlas)$/.test(h)) document.getElementById(h).scrollIntoView(); }
}
addEventListener('hashchange', ruta);
// Salir de un paso hacia la misma lección no cambia el hash: se atiende aquí.
app.addEventListener('click', (e) => { const a = e.target.closest('a[href^="#"]'); if (a && a.hash === location.hash) { e.preventDefault(); ruta(); } });
prepararMusica(); addEventListener('pointerdown', Son.preparar, true); addEventListener('keydown', Son.preparar, true);
addEventListener('click', (e) => { if (e.target.closest('a,button') && !e.target.closest('.ops,.toca,.pinta,.w,#globo,.zorro')) Son.sonar('clic'); });
// Cada botón responde al toque con un pequeño salto; el borde de foco solo sale al usar el teclado.
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
addEventListener('pointerdown', (e) => {
  document.documentElement.classList.remove('teclado');
  const b = e.target.closest('button,a,summary'); if (!b || b.disabled || quieto.matches) return;
  b.animate([{ scale: 1 }, { scale: 0.94, offset: 0.3 }, { scale: b.offsetWidth > 260 ? 1.012 : 1.05, offset: 0.7 }, { scale: 1 }], { duration: 300, easing: 'ease-out' });
}, true);
addEventListener('keydown', (e) => { if (/^(Tab|Arrow)/.test(e.key)) document.documentElement.classList.add('teclado'); }, true);
// El botón para bajar la voz natural es uno solo: se coloca en Ajustes cada vez que se abre.
const bajaVoz = document.createElement('button'); bajaVoz.id = 'voz'; bajaVoz.innerHTML = '<span></span>'; botonVoz(bajaVoz);

// Cuenta: al cambiar de estado se actualiza el icono y la pantalla de la cuenta,
// y al llegar avance de otro dispositivo se repinta lo que no sea un ejercicio.
const ic = document.getElementById('cuenta'), pf = document.getElementById('perfil');
pf.onclick = (e) => { if (e.target.closest('a')) pf.hidePopover?.(); };
let antes = '', modo = 'fuera', abierta = true;
Nube.alCambiar(() => {
  const e = Nube.estado(), ahora = JSON.stringify(e); ic.classList.toggle('dentro', e.modo === 'dentro');
  if (e.guardado !== 'guardando' && Nube.pregunta()) ofrece();
  perfil.pide();
  if (ahora === antes) return; antes = ahora;
  if (e.invitado || e.guardado === 'si') Pub.pronto(() => prog, () => perfil.choco());
  const era = modo, enCuenta = /^#(cuenta|entrar)$/.test(location.hash), cambia = abierta !== Nube.abierta(); modo = e.modo; abierta = Nube.abierta();
  if (enCuenta && e.modo === 'dentro' && era === 'sin-verificar') location.hash = 'inicio';
  else if (enCuenta ? e.modo !== era || !app.querySelector('form:focus-within') : cambia) ruta();
});
Nube.iniciar({ ids: IDS, leer: () => prog, suelta: Pub.suelta, despide: Pub.despide, poner: (p) => { prog = p; tenia = logros(p); mejorSerie = p.seguidas[0]; prepara(); P.sembrar(prog, aprendido()); escribeAqui(); perfil.arriba(); if (!document.body.classList.contains('fija') && /^#?(inicio|plan|progreso|yo|tienda|nivel-.*)?$/.test(location.hash)) ruta(); } });
abierta = Nube.abierta(); if (Nube.estado().invitado) Pub.pronto(() => prog, () => perfil.choco());
if (P.sembrar(prog, aprendido())) escribeAqui();
ruta();
