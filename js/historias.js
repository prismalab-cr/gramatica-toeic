// Conversaciones y lecturas de cada tema de palabras. Cada vez que se empieza una etapa
// sale otro guion, o el mismo con otros nombres, lugares y datos. Va de entender a escribir
// las oraciones enteras. Usa las rondas y pantallas de app.js, que llegan en `k`.
import { ELLAS, ELLOS } from '../data/cero.js';
import { figura, figuras as todas } from '../data/figuras.js';
import { armaGuion, guiones } from '../data/historias.js';
import { niveles } from '../data/temas.js';
import { AYUDA, ponAyuda, tapada } from './explica.js';
import { enOraciones } from './hora.js';
import * as P from './progreso.js';
import * as Son from './sonido.js';
import { sola, traerFrases } from './voz.js';

const figuras = todas.filter((f) => guiones[f.id]); // los temas que ya tienen conversaciones y lecturas
const mezclar = (a) => a.map((x) => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
const uno = (a) => a[Math.floor(Math.random() * a.length)];
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const llano = (t) => t.replace(/\[(?:[^\]:]+:)?([^\]]+)\]/g, '$1');
const oraciones = enOraciones;
// Las palabras del tema que hay en un texto: [{ w: la del tema, dicha: como sale, en: posición }]
const delTema = (t) => [...t.matchAll(/\[(?:([^\]:]+):)?([^\]]+)\]/g)].map((m) => ({ w: (m[1] || m[2]).toLowerCase(), dicha: m[2], en: m.index, largo: m[0].length }));
const conEspacio = (t, m) => llano(`${t.slice(0, m.en)}___${t.slice(m.en + m.largo)}`);

const ETAPAS = {
  C: [['Entiende', 'Escucha la conversación y responde'], ['Completa', 'Elige la palabra que falta'], ['Escribe palabras', 'Primero las letras, luego entera'], ['Ordena', 'Arma lo que dice cada persona'], ['Tu turno', 'Escribe todo lo que dice tu personaje']],
  L: [['Entiende', 'Lee y responde'], ['Completa', 'Elige la palabra que falta'], ['Escribe palabras', 'Primero las letras, luego entera'], ['Ordena', 'Arma oraciones del texto'], ['Escribe', 'Oraciones enteras, de memoria']],
};
const NOMBRE = { C: 'Conversación', L: 'Lectura' };

export function hazHistorias(k) {
  const { app, pantalla, cabeza, ronda, cierre, listaNiveles, activar, palabras, oir, traducir, FORMA, foto, puntosDe, presenta, practica, calificaFrase } = k;
  const facil = (f) => /^A/.test(f.nivel), dir = (c, f) => `${c === 'C' ? 'hablar' : 'leer'}-${f.id.toLowerCase()}`;

  const etapasDe = (n) => figuras.filter((f) => f.nivel === n).flatMap((f) => ['C', 'L'].flatMap((c) => P.vocabHecho(k.prog(), c + f.id)));

  // Cuántas veces salió cada guion: siempre sigue el menos usado.
  let usos = {}; try { usos = JSON.parse(localStorage.getItem('gramatica-historias')) || {}; } catch { /* sin almacenamiento */ }
  function nueva(c, f) {
    traerFrases(`${c.toLowerCase()}${f.id.toLowerCase()}`, c === 'C' ? [0, 1] : undefined);
    const l = guiones[f.id][c === 'C' ? 'C' : 'T'], u = (usos[c + f.id] ||= l.map(() => 0)), x = uno(l.map((_, i) => i).filter((i) => u[i] === Math.min(...u))); u[x]++;
    try { localStorage.setItem('gramatica-historias', JSON.stringify(usos)); } catch { /* sin almacenamiento */ }
    const g = practica.reparto(), nombres = g.map((y) => uno(y[0] === 'm' ? ELLAS : ELLOS));
    const h = k.unica(() => armaGuion(l[x], nombres), (y) => y.lineas.map((z) => z[1]).join(' '));
    return { ...h, g, nombres };
  }
  const turno = (h, i, t = llano(h.lineas[i][1])) => `[${h.g[h.lineas[i][0] === 'A' ? 0 : 1]}]${t}`;
  const quien = (h, i) => h.nombres[h.lineas[i][0] === 'A' ? 0 : 1];
  const todo = (h) => (h.titulo ? llano(h.lineas.map((l) => l[1]).join(' ')) : h.lineas.map((_, i) => turno(h, i)).join(' // '));
  const pinta = (h) => (h.titulo ? `<div class="hoja" lang="en">${oir}<b>${palabras(h.titulo)}</b><br>${palabras(todo(h))}</div>`
    : `<div class="charla" lang="en">${oir}<div>${h.lineas.map((l, i) => practica.globo(turno(h, i), l[0] === 'B', quien(h, i))).join('')}</div></div>`);
  // La línea i con un espacio, y antes lo que dijo la otra persona.
  const enCharla = (h, i, t) => (i ? `${turno(h, i - 1)} // ${turno(h, i, t)}` : turno(h, i, t));

  /* ---------- Pantallas ---------- */
  function indice(n) {
    const l = figuras.filter((f) => f.nivel === n.id), fila = (c, titulo) => `<h2>${titulo}</h2><div class="cartas tres">${l.map((f) => `<a class="carta mosaico${k.marco(P.vocabHecho(k.prog(), c + f.id))}" href="#${dir(c, f)}"><span class="ocho">${f.palabras.slice(0, 4).map((x) => foto(x)).join('')}</span><h3>${f.nombre}</h3>${puntosDe(P.vocabHecho(k.prog(), c + f.id), 'etapas')}</a>`).join('')}</div>`;
    pantalla(`<section class="franja n${n.id}">${k.atras(`#nivel-${n.id.toLowerCase()}`, `Volver a ${n.id}`)}<b class="letra">${n.id}</b><div><h1>Conversaciones y lecturas</h1><p>Usan las palabras de cada tema. Cada vez son diferentes.</p></div></section>
      <section>${fila('C', 'Conversaciones')}${fila('L', 'Lecturas')}</section>`);
  }
  function tema(c, f) {
    const h = P.vocabHecho(k.prog(), c + f.id);
    pantalla(`<section class="ancho unidad"><div class="cabe">${k.atras(`#historias-${f.nivel.toLowerCase()}`, 'Volver a los temas')}<span class="chip n${f.nivel}">${f.nivel}</span><h1>${NOMBRE[c]}: ${f.nombre.toLowerCase()}</h1></div>
      <div class="tira">${f.palabras.map((x) => `<span>${foto(x)}<b lang="en">${x.w}</b></span>`).join('')}</div>
      ${listaNiveles(ETAPAS[c], h, (i) => i > 0 && !h[i] && !h[i - 1])}<p>¿No conoces estas palabras? <a href="#figuras-${f.id.toLowerCase()}">Practícalas primero</a>.</p></section>`);
    app.querySelectorAll('.etapas button').forEach((b, i) => { b.onclick = () => etapa(c, f, i); });
  }
  // Se presenta completa antes de cada etapa: los turnos aparecen uno por uno y se oye.
  function presentaH(h, f, volver, sigue, pide) {
    pantalla(`<section class="quiz">${cabeza(0, 1, volver, [], traducir)}<h1 class="pide">${pide}</h1>${pinta(h)}<div class="fila centro botones"><button class="b" id="sig">Empezar</button></div></section>`);
    const leer = activar(app, () => todo(h), facil(f)); app.querySelector('#sig').onclick = sigue;
    if (!quieto.matches) app.querySelectorAll('.turno').forEach((t, i) => t.animate([{ opacity: 0, transform: 'translateY(22px) scale(.92)' }, { opacity: 1, transform: 'none' }], { duration: 420, delay: i * 420, fill: 'backwards', easing: 'cubic-bezier(.2,.9,.3,1.2)' }));
    const n = k.tarea(); setTimeout(() => { if (n === k.tarea() && sola()) leer(); }, 500);
  }

  /* ---------- Etapas ---------- */
  function etapa(c, f, e, plan, arreglo) {
    const volver = `#${dir(c, f)}`, id = c + f.id; let antes;
    if (!plan) {
      const h = nueva(c, f); [plan, antes] = PLANES[e](h, c, f);
      const pide = e === 4 && c === 'C' ? `Tú serás ${plan[0].yo}. Escucha lo que dice` : c === 'C' ? 'Escucha la conversación' : 'Lee el texto';
      const va = antes ? () => presenta(antes, volver, () => corre()) : () => corre();
      presentaH(h, f, volver, va, pide);
    } else corre();
    function corre() {
      const n = plan.length;
      ronda({ volver, plan, corrige: arreglo, clave: (d) => (d.m ? `W|${f.id}|${d.m.w}` : `H|${id}|${e}`), fin(ok, conf, res, mal) {
        const [t, m] = P.trasCorregir(arreglo, ok, n), v = P.quinto(t, m), bien = P.medalla(v); P.vocabA(k.prog(), id, e, v); k.guardar();
        cierre({ ok: t, n: m, salida: [f.nombre, volver], tema: c === 'C' ? ['@m1', '@h2', ...mezclar(f.palabras).slice(0, 2).map((y) => y.w)] : f.palabras.map((y) => y.w), titulo: bien ? (e === 4 ? `${NOMBRE[c]} completa` : `Etapa ${e + 1} lista`) : '', otraTexto: c === 'C' ? 'Otra conversación' : 'Otra lectura', otra: () => etapa(c, f, e), arreglar: mal.length && (() => etapa(c, f, e, mal, { ok: t, n: m })),
          sig: bien && (e < 4 ? [ETAPAS[c][e + 1][0], () => etapa(c, f, e + 1)] : c === 'C' ? ['Ahora una lectura', () => { location.hash = dir('L', f); }] : etapasDe(f.nivel).every(Boolean) ? null : ['Más temas', () => { location.hash = `historias-${f.nivel.toLowerCase()}`; }]) });
      } }, (d, ...a) => dibuja(d, f, ...a));
    }
  }
  const dibuja = (d, f, ...a) => (d.pinta === 'entiende' ? entiende(d, f, ...a) : d.pinta === 'ordena' ? ordena(d, f, ...a) : d.pinta === 'frase' ? escribeFrase(d, f, ...a) : practica[d.pinta](pregunta(d, f), ...a));
  // Para repasar fallos: una pregunta de la misma etapa con otro guion. Escribir de memoria pide
  // haberlo visto, así que ahí se ordena.
  function una(id, e, ...a) { const c = id[0], f = figura[id.slice(1)], h = nueva(c, f); dibuja(uno(PLANES[e === 0 ? 0 : 3](h, c, f)[0]), f, ...a); }
  function nombreDe(id, e) { const f = figura[id.slice(1)]; return f && ETAPAS[id[0]]?.[e] ? [f.nivel, `${NOMBRE[id[0]]}: ${f.nombre.toLowerCase()}`, ETAPAS[id[0]][e][1], 'Conversaciones y lecturas'] : null; }
  const forma = (m, w) => { const [b, d] = [m.w, m.dicha], s = d.toLowerCase() === b ? w : /s$/.test(d) ? (/(s|x|ch|sh)$/.test(w) ? `${w}es` : /[^aeiou]y$/.test(w) ? `${w.slice(0, -1)}ies` : `${w}s`) : w; return /^[A-Z]/.test(d) ? s[0].toUpperCase() + s.slice(1) : s; };
  function pregunta(d, f) {
    const x = f.palabras.find((y) => y.w === d.m.w), w = d.m.dicha, base = { frase: d.frase, buena: w, facil: facil(f), es: x.es, porque: `<b lang="en">${x.w}</b> es ${x.es}.` };
    if (d.pinta === 'elige') return { ...base, pide: '¿Qué palabra falta?', ops: mezclar([w, ...mezclar(f.palabras.filter((y) => y !== x && !d.sale.includes(y.w))).concat(mezclar(f.palabras.filter((y) => y !== x && d.sale.includes(y.w)))).slice(0, 3).map((y) => forma(d.m, y.w))]) };
    return { ...base, pide: d.media ? 'Completa las letras' : 'Ahora escríbela entera', arriba: foto(x, 'grande'), pista: `<span class="tapada" lang="en">${d.media ? tapada(w) : `${w[0]}…`}</span> ${x.es}`, otras: f.palabras.map((y) => y.w).filter((y) => y !== x.w) };
  }
  const marcasDe = (h) => h.lineas.flatMap(([, t], i) => (h.titulo ? oraciones(t) : [t]).flatMap((o) => delTema(o).map((m) => ({ m, frase: h.titulo ? conEspacio(o, m) : enCharla(h, i, conEspacio(o, m)) }))));
  // Las oraciones que se pueden armar o escribir: ni sueltas ni larguísimas.
  const cortas = (h, max) => h.lineas.flatMap(([q, t], i) => oraciones(llano(t)).map((o) => ({ o, i, q }))).filter(({ o }) => { const n = o.split(' ').length; return n > 2 && n <= max; });
  const PLANES = [
    (h) => [h.pide.map((q) => ({ pinta: 'entiende', h, q })), null],
    (h) => { const l = marcasDe(h), sale = l.map((y) => y.m.w); return [mezclar(l).slice(0, 6).map((y) => ({ pinta: 'elige', sale, ...y })), null]; },
    (h, c, f) => { const l = [...new Map(marcasDe(h).map((y) => [y.m.w, y])).values()].slice(0, 6), us = l.map((y) => y.m.w); return [[...l.map((y) => ({ pinta: 'escribe', media: true, ...y })), ...mezclar(l).map((y) => ({ pinta: 'escribe', ...y }))], f.palabras.filter((x) => us.includes(x.w)).map((x) => ({ w: x.w, es: x.es, arriba: foto(x) }))]; },
    (h) => [(h.titulo ? mezclar(cortas(h, 11)) : cortas(h, 10)).slice(0, 5).map((y) => ({ pinta: 'ordena', h, ...y })), null],
    (h) => { if (h.titulo) { const l = cortas(h, 12); return [(l.length < 3 ? cortas(h, 18) : l).slice(0, 4).map((y) => ({ pinta: 'frase', h, ...y })), null]; }
      const q = uno(['A', 'B']); return [h.lineas.map(([z, t], i) => ({ pinta: 'frase', h, o: llano(t), i, q: z, yo: h.nombres[q === 'A' ? 0 : 1] })).filter((y) => y.q === q), null]; },
  ];

  // La conversación o el texto a la vista, y una pregunta.
  function entiende({ h, q }, f, i, total, res, volver, fin) {
    const ops = mezclar([q.buena, ...q.malas]);
    pantalla(`<section class="quiz">${cabeza(i, total, volver, res, traducir)}${pinta(h)}
      <h1 class="pide" lang="en">${palabras(q.pide)}</h1>
      <div class="ops ${ops.some((o) => o.length > 24) ? 'una' : ''}" lang="en">${ops.map((o) => `<button>${o}</button>`).join('')}</div><div class="resp" aria-live="polite"></div></section>`);
    activar(app, () => todo(h), facil(f)); let listo = false; const bot = [...app.querySelectorAll('.ops button')];
    const elegir = (j) => { if (listo || !bot[j]) return; listo = true; const ok = ops[j] === q.buena; bot.forEach((b, z) => { b.disabled = true; if (ops[z] === q.buena) b.classList.add('bien'); else if (z === j) b.classList.add('falla'); }); Son.sonar(ok ? 'bien' : 'mal'); fin(ok, { titulo: ok ? '' : `Es: <span lang="en">${q.buena}</span>`, detalle: ok ? '' : h.titulo ? 'Búscalo en el texto antes de seguir.' : 'Búscalo en la conversación antes de seguir.' }); };
    bot.forEach((b, j) => { b.onclick = () => elegir(j); }); k.teclas(elegir);
  }
  const contexto = ({ h, i }) => (!h.titulo && i ? practica.globo(turno(h, i - 1), 0, quien(h, i - 1)) : '');
  const mia = ({ h, i }, dentro) => (h.titulo ? `<p class="frase centro" lang="en">${oir}${dentro}</p>` : practica.globo(turno(h, i, '\u0001'), 1, quien(h, i)).replace('\u0001', dentro));
  const marco = (d, dentro) => (d.h.titulo ? mia(d, dentro) : `<div class="frase dialogo" lang="en">${oir}<div>${contexto(d)}${mia(d, dentro)}</div></div>`);
  const dicha = (d) => (d.h.titulo ? d.o : turno(d.h, d.i, d.o));

  // Fichas revueltas: se tocan en orden para armar la oración.
  function ordena(d, f, i, total, res, volver, fin) {
    const l = d.o.split(' '); let orden; do orden = mezclar(l.map((_, j) => j)); while (orden.every((j, z) => l[j] === l[z]));
    pantalla(`<section class="quiz">${cabeza(i, total, volver, res, traducir)}
      <h1 class="pide">Toca las palabras en orden</h1>${marco(d, '<span class="arma"></span>').replace('frase centro', 'frase centro ordena')}
      <p class="da">Toca el altavoz para oírla.</p>
      <div class="fichero" lang="en">${orden.map((j) => `<button data-j="${j}">${l[j]}</button>`).join('')}</div>
      <div class="fila centro botones"><button class="b" id="revisa" disabled>Revisar</button></div><div class="resp" aria-live="polite"></div></section>`);
    let listo = false; const leer = activar(app, () => dicha(d), facil(f));
    const arma = app.querySelector('.arma'), rev = app.querySelector('#revisa'), puestas = [];
    const pon = () => { arma.innerHTML = puestas.map((b, j) => `<button data-p="${j}" aria-label="Quitar ${b.textContent}">${b.textContent}</button>`).join(' '); rev.disabled = puestas.length < l.length; arma.querySelectorAll('button').forEach((b) => { b.onclick = () => { if (listo) return; const [q] = puestas.splice(+b.dataset.p, 1); q.disabled = false; Son.sonar('clic'); pon(); }; }); };
    app.querySelectorAll('.fichero button').forEach((b) => { b.onclick = () => { b.disabled = true; puestas.push(b); Son.sonar('clic'); pon(); }; });
    rev.onclick = () => { listo = true; rev.disabled = true; const ok = puestas.map((b) => b.textContent).join(' ') === d.o; arma.innerHTML = palabras(d.o); app.querySelector('.da').hidden = app.querySelector('.fichero').hidden = rev.parentElement.hidden = true; Son.sonar(ok ? 'bien' : 'mal'); if (sola()) leer(); fin(ok, { titulo: ok ? '' : 'Así va', detalle: ok ? '' : `Pusiste <s lang="en">${puestas.map((b) => b.textContent).join(' ')}</s>` }); };
  }
  // Una línea o una oración entera: quedan las iniciales y se puede oír.
  function escribeFrase(d, f, i, total, res, volver, fin) {
    const pistas = d.o.split(' ').map((w) => `${w.match(/[\w$]/)?.[0] || w[0]}…`).join(' ');
    pantalla(`<section class="quiz">${cabeza(i, total, volver, res, traducir)}
      <h1 class="pide">${d.h.titulo ? 'Escribe la oración completa' : `Escribe lo que dice ${d.yo}`}</h1>${marco(d, `<span class="iniciales">${pistas}</span>`)}
      <p class="da">Toca el altavoz para oírla. ${AYUDA}</p>
      ${FORMA.replace('maxlength="40"', 'maxlength="220"')}<div class="resp" aria-live="polite"></div></section>`);
    let listo = false, vista = false; const leer = activar(app, () => dicha(d), facil(f));
    ponAyuda(app, { buena: d.o, es: d.h.titulo ? 'La oración está en el texto que leíste.' : 'Es lo que se dijo en la conversación.', alVer: () => { vista = true; } });
    const fo = app.querySelector('form'), e = fo.querySelector('input'), n = k.tarea(); e.focus({ preventScroll: true });
    setTimeout(() => { if (n === k.tarea() && !listo && sola()) leer(); }, 500);
    fo.onsubmit = (ev) => {
      ev.preventDefault(); if (listo || !e.value.trim()) return; listo = true; e.disabled = fo.querySelector('button').disabled = true; app.querySelector('#ayuda')?.remove();
      const c = calificaFrase(e.value, d.o); if (vista && c.ok === 1) { c.ok = 0.5; c.titulo = 'Bien, con ayuda'; }
      app.querySelector('.iniciales').outerHTML = `<span class="verpista">${c.html}</span>`; Son.sonar(c.ok ? 'bien' : 'mal'); if (sola()) leer();
      fin(c.ok, { titulo: c.titulo, detalle: c.ok === 1 ? '' : `Escribiste <s lang="en">${e.value.trim().replace(/[<>&]/g, '')}</s>` });
    };
  }

  // Una pregunta de comprensión para el examen: el texto va sin audio ni significados.
  function deExamen(f) {
    const c = uno(['C', 'L']), h = nueva(c, f), q = uno(h.pide);
    return { html: pinta(h).replace(oir, '').replace(/<button class="w"[^>]*>(.*?)<\/button>/g, '$1'), pide: q.pide, buena: q.buena, ops: mezclar([q.buena, ...q.malas]), porque: h.titulo ? 'El dato está en el texto.' : 'El dato está en la conversación.', clave: `H|${c}${f.id}|0` };
  }

  function ruta(h) {
    const n = niveles.find((v) => h === `historias-${v.id.toLowerCase()}`); if (n) { indice(n); return true; }
    const m = h.match(/^(hablar|leer)-(.+)$/), f = m && figura[m[2].toUpperCase()]; if (f && guiones[f.id]) { tema(m[1] === 'hablar' ? 'C' : 'L', f); return true; }
    return false;
  }
  return { ruta, una, deExamen, nombreDe, etapasDe, hechas: (n) => figuras.filter((f) => f.nivel === n).flatMap((f) => ['C', 'L'].map((c) => P.vocabHecho(k.prog(), c + f.id).every(Boolean))) };
}
