// Práctica de verbos y vocabulario con figuras. Usa las rondas y pantallas de app.js,
// que llegan en `k`, para que todo se responda y se guarde igual que en las lecciones.
import { figura, figuras, usoRaro } from '../data/figuras.js';
import { guiones } from '../data/historias.js';
import { oracion } from '../data/oraciones.js';
import { slang, USOS } from '../data/slang.js';
import { niveles } from '../data/temas.js';
import { mas, TIEMPOS, todos as losVerbos, verbo, verbos } from '../data/verbos.js';
import { enNivel, formasEn, sencilla } from '../data/verbos-niveles.js';
import { compara } from './ortografia.js';
import { AYUDA, deVerbo, ponAyuda, tapada } from './explica.js';
import { ingles } from './ingles.js';
import * as P from './progreso.js';
import * as Son from './sonido.js';
import { tomaDicha } from './palabras.js';
import { decirPalabra, sola } from './voz.js';

const mezclar = (a) => a.map((x) => [Math.random(), x]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
// Aviso de que algo es correcto pero poco común. Las oraciones de verbos lo traen en su porqué.
const aviso = (d) => { const formal = /\.? Es formal$/; return { porque: d.porque?.replace(formal, '.'), nota: d.nota || usoRaro[d.di || d.buena] || (formal.test(d.porque) ? 'Es correcta, pero muy formal: se ve en textos y exámenes, casi no al hablar.' : '') }; };
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const CHECK = '<svg class="listo" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5 10 17.500 19 7" fill="none" stroke="currentColor" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></svg>';
export const foto = (x, clase = '') => `<img class="figura ${clase}" src="figuras/${clase === 'grande' ? '' : 'chicas/'}${x.w}.webp" alt="" width="96" height="96">`;

// Chispas de colores que salen de un elemento.
export function chispas(el, n = 16) {
  if (!el || quieto.matches) return;
  const c = el.getBoundingClientRect(), x = c.left + c.width / 2, y = c.top + c.height / 2, caja = document.createElement('div'); caja.className = 'chispas';
  document.body.append(caja);
  for (let i = 0; i < n; i++) {
    const s = document.createElement('i'), a = (i / n) * 6.283 + Math.random() * 0.4, r = 60 + Math.random() * 90; caja.append(s);
    s.style.cssText = `left:${x}px;top:${y}px;background:var(--${['n', 'v', 'j', 'r', 'sol'][i % 5]});border-radius:${i % 2 ? '50%' : '3px'}`;
    s.animate([{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 1 }, { transform: `translate(${Math.cos(a) * r}px,${Math.sin(a) * r}px) scale(1) rotate(${r * 3}deg)`, opacity: 1, offset: 0.6 }, { transform: `translate(${Math.cos(a) * r * 1.15}px,${Math.sin(a) * r + 70}px) scale(.6) rotate(${r * 5}deg)`, opacity: 0 }], { duration: 900 + Math.random() * 300, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'forwards' });
  }
  setTimeout(() => caja.remove(), 1300);
}
const salta = (el, ok) => { if (el && !quieto.matches) el.animate(ok ? [{ transform: 'scale(1)' }, { transform: 'scale(1.18) rotate(-4deg)', offset: 0.35 }, { transform: 'scale(.96) rotate(2deg)', offset: 0.7 }, { transform: 'scale(1)' }] : [0, -9, 8, -6, 4, 0].map((x) => ({ transform: `translateX(${x}px)` })), { duration: ok ? 520 : 380, easing: 'ease-out' }); };

export function hazPractica(k) {
  const { app, pantalla, cabeza, ronda, responde, cierre, listaNiveles, activar, palabras, oir, traducir, es, FORMA, calificar, existe, dobles } = k;
  const HUECO = '<span class="hueco" role="img" aria-label="espacio en blanco">&nbsp;</span>';
  const llena = (frase, w) => frase.replace('___', w);
  // Una oración sola, o un diálogo con un personaje por persona. El personaje dice quién
  // habla y también la voz: [m0] mujer, [h1] hombre.
  const globo = (t, lado, nombre = '') => `<p class="turno ${lado ? 'der' : ''}"><span class="cara"><img src="figuras/chicas/personas/${t.slice(1, 3)}.webp" alt="${nombre ? '' : t[1] === 'm' ? 'Ella' : 'Él'}" width="52" height="60">${nombre && `<small>${nombre}</small>`}</span><span class="globo-d">${palabras(t.slice(4)).replaceAll('___', HUECO)}</span></p>`;
  const escrita = (frase) => (/^\[/.test(frase) ? `<div class="frase dialogo" lang="en">${oir}<div>${frase.split(' // ').map((t, i) => globo(t, i % 2)).join('')}</div></div>` : `<p class="frase centro" lang="en">${oir}${palabras(frase).replace('___', HUECO)}</p>`);
  const reparto = () => { const a = `m${Math.floor(Math.random() * 4)}`, b = `h${Math.floor(Math.random() * 4)}`; return Math.random() < 0.5 ? [a, b] : [b, a]; };
  const conPersonas = (frase, g = reparto()) => (frase.includes(' // ') ? frase.split(' // ').map((t, i) => `[${g[i % 2]}]${t.replace(/^- /, '')}`).join(' // ') : frase);
  // Cada vez que se pide una oración sale otra: rota las escenas de la palabra y no
  // repite ninguna que ya se vio.
  let escenas = {}; try { escenas = JSON.parse(localStorage.getItem('gramatica-escenas')) || {}; } catch { /* sin almacenamiento */ }
  const deX = (x, slang) => { const f = k.unica(() => oracion(x, slang, escenas), (t) => t); try { localStorage.setItem('gramatica-escenas', JSON.stringify(escenas)); } catch { /* sin almacenamiento */ } return conPersonas(f); };
  const tiempo = (v, t) => k.unica(() => (v.grado ? enNivel(v, v.grado, t) : v.mas ? sencilla(v, t) : TIEMPOS[t](v)), (x) => x[0]);
  const pon = (w) => { const h = app.querySelector('.hueco'); if (!h) return; h.className = 'hueco lleno p-x'; h.removeAttribute('role'); h.removeAttribute('aria-label'); h.textContent = w; };
  // Lo que pasa al responder: sonido, movimiento de la tarjeta y la palabra dicha.
  const reaccion = (valor, w) => { const c = app.querySelector('.tarjeta'); Son.sonar(valor ? 'bien' : 'mal'); salta(c, valor > 0); if (valor === 1) chispas(c); 
    // Al tocar ya se dijo la respuesta: si era la correcta no se repite; si no, se espera y se dice la correcta.
    const ya = tomaDicha(); if (!sola() || ya?.t === w) return;
    const n = k.tarea(); Promise.all([ya?.fin.catch(() => {}), new Promise((f) => setTimeout(f, 450))]).then(() => { if (n === k.tarea() && sola()) decirPalabra(w).catch(() => {}); });
  };

  // Pregunta de opciones. d = { pide, arriba, frase, ops, buena, porque, dice, en: idioma de las opciones }
  function elige(d, i, total, res, volver, fin) {
    pantalla(`<section class="quiz">${cabeza(i, total, volver, res, d.frase ? traducir : '')}
      ${d.arriba ? `<div class="tarjeta">${d.arriba}</div>` : ''}
      <h1 class="pide">${d.pide}</h1>
      ${d.frase ? escrita(d.frase) : ''}
      <div class="ops ${d.ops.some((o) => o.length > 26) ? 'una' : ''}" ${d.en === false ? '' : 'lang="en"'}>${d.ops.map((o) => `<button${d.en === false ? ' data-mudo' : d.frase && !d.sinEs ? es(o) : ''}>${o}</button>`).join('')}</div>
      <div class="resp" aria-live="polite"></div></section>`);
    let listo = false; if (d.frase) app.querySelector('.hueco')?.scrollIntoView({ block: 'nearest' }); if (d.frase) activar(app, () => llena(d.frase, listo ? d.buena : '___'), d.facil);
    const bot = [...app.querySelectorAll('.ops button')];
    const elegir = (j) => {
      if (listo || !bot[j]) return; listo = true; const ok = d.ops[j] === d.buena;
      bot.forEach((b, z) => { b.disabled = true; if (d.ops[z] === d.buena) b.classList.add('bien'); else if (z === j) b.classList.add('falla'); });
      pon(d.buena); reaccion(ok ? 1 : 0, d.di || d.buena);
      fin(ok, { titulo: ok ? '' : `Es <span lang="en">${d.buena}</span>`, detalle: aviso(d).porque, nota: aviso(d).nota, largo: d.largo });
    };
    bot.forEach((b, j) => { b.onclick = () => elegir(j); }); k.teclas(elegir);
  }
  // Sin pistas, pero con reloj: a los 10 segundos sale la figura (o el significado, o la regla del
  // verbo) y desde los 20, una letra cada 20 segundos, menos la última. La figura no quita
  // puntos; cada letra resta su parte de la palabra. Devuelve cuánto se ha restado.
  // Se detiene al responder, con la ayuda abierta o si la página no está a la vista.
  function conReloj(d, listo) {
    const c = app.querySelector('.tarjeta'), r = c.querySelector('.cuenta-r'), num = r.querySelector('i'), lugar = app.querySelector('#letras'), n = [...d.buena].filter((y) => y !== ' ').length; let s = 0, resta = 0;
    if (d.arriba) c.classList.add('con-verbo');
    const pinta = (falta, de) => { num.textContent = falta; r.style.setProperty('--va', `${(1 - falta / de) * 100}%`); r.setAttribute('aria-label', `${falta} segundos para la próxima ayuda`); };
    const id = setInterval(() => {
      if (!r.isConnected || listo()) { clearInterval(id); r.remove(); return; }
      if (document.hidden || document.querySelector('dialog[open]')) return;
      s++;
      if (s === 10) {
        r.classList.add('chico'); Son.sonar('toc'); if (d.arriba) lugar.innerHTML = `${ingles(d.reloj)} `; else { c.insertAdjacentHTML('afterbegin', d.reloj); salta(c.firstElementChild, true); }
      }
      if (s >= 20 && s % 20 === 0) {
        const van = Math.min(s / 20, n - 1); let y = 0; if (van > 0) { resta = van / n; c.querySelector('.vale')?.remove(); c.insertAdjacentHTML('beforeend', `<span class="vale">Vale ${(1 - resta).toFixed(2)}</span>`); Son.sonar('toc'); lugar.innerHTML = `<b class="letras-r" lang="en">${[...d.buena].map((l) => (l === ' ' ? '&nbsp; ' : y++ < van ? l : '_')).join(' ')}</b>`; }
        if (van >= n - 1) { clearInterval(id); r.remove(); return; }
      }
      if (s < 10) pinta(10 - s, 10); else if (s < 20) pinta(20 - s, 10); else pinta(20 - (s % 20), 20);
    }, 1000);
    new Image().src = d.reloj.match(/src="([^"]+)"/)?.[1] || 'data:,'; return () => resta;
  }
  // Pregunta para escribir. d.oye: se escucha la palabra en vez de verla.
  function escribe(d, i, total, res, volver, fin) {
    pantalla(`<section class="quiz">${cabeza(i, total, volver, res, d.frase ? traducir : '')}
      <div class="tarjeta">${d.arriba}${d.reloj ? '<span class="cuenta-r" role="timer"><b>?</b><i>10</i></span>' : ''}</div>
      <h1 class="pide">${d.pide}</h1>
      ${d.frase ? escrita(d.frase) : ''}
      <p class="da">${d.reloj ? '<span id="letras" aria-live="polite"></span>' : ''}${d.pista ? ingles(d.pista) : ''} ${AYUDA}</p>
      ${FORMA}
      <div class="resp" aria-live="polite"></div></section>`);
    let listo = false, vista = false; if (d.frase) app.querySelector('.hueco')?.scrollIntoView({ block: 'nearest' }); if (d.frase) activar(app, () => llena(d.frase, listo ? d.buena : '___'), d.facil);
    ponAyuda(app, { buena: d.buena, es: d.es, regla: d.regla, alVer: () => { vista = true; } });
    const resta = d.reloj ? conReloj(d, () => listo) : () => 0;
    const f = app.querySelector('form'), e = f.querySelector('input'), oye = app.querySelector('#oye'); e.focus({ preventScroll: true });
    if (oye) { const di = () => { salta(oye, true); decirPalabra(d.buena).catch(() => {}); e.focus({ preventScroll: true }); }; oye.onclick = di; setTimeout(() => { if (oye.isConnected && sola()) di(); }, 500); }
    f.onsubmit = (ev) => {
      ev.preventDefault(); if (listo || !e.value.trim()) return; listo = true; e.disabled = f.querySelector('button').disabled = true;
      const c = compara(e.value, d.buena, (w) => (d.otras || []).includes(w) || existe(w)); app.querySelector('#ayuda')?.remove();
      const nota = calificar(c, d.buena, c.valor === 0 && c.cerca); if (vista && c.valor === 1) { c.valor = 0.5; nota.titulo = 'Bien, con ayuda'; }
      if (c.valor && resta()) { c.valor = Math.max(0, Math.round((c.valor - resta()) * 100) / 100); if (!nota.titulo) nota.titulo = 'Bien, con letras de ayuda'; nota.detalle = `${nota.detalle || ''}<small>Ganas ${c.valor} de punto.</small>`.replace('<small>Ganas 0.75 de punto.</small>', ''); }
      pon(d.buena); reaccion(c.valor, d.buena); fin(c.valor, { ...nota, ...aviso(d), largo: d.largo });
    };
  }

  /* ---------- Verbos ---------- */
  const carta = (v, dentro) => `<div class="verbo-c n${v.nivel}"><b lang="en">${dentro || v.b}</b><span>${v.es}</span></div>`;
  // Los esenciales salen de entrada; con el filtro se ven los demás. Se recuerda lo que se eligió.
  const VER = { esenciales: ['Esenciales', verbos], otros: ['No esenciales', mas], todos: ['Todos', losVerbos] }, GUARDA_V = 'gramatica-verbos-ver';
  let ver = 'esenciales', busca = ''; try { if (localStorage.getItem(GUARDA_V) in VER) ver = localStorage.getItem(GUARDA_V); } catch { /* sin almacenamiento */ }
  const listosDe = (l) => l.filter((v) => P.verboListo(k.prog(), v.b)).length;
  // El que sigue, del mismo grupo que se está practicando.
  const proximo = (desde, l = desde ? (ver === 'todos' ? losVerbos : desde.mas ? mas : verbos) : VER[ver][1]) => { const o = niveles.flatMap((n) => l.filter((v) => v.nivel === n.id)), i = desde ? o.indexOf(desde) + 1 : Math.max(0, o.findIndex((v) => v.nivel === (k.prog().sugerido || 'A0'))); return [...o.slice(i), ...o.slice(0, i)].find((v) => v !== desde && !P.verboListo(k.prog(), v.b)); };
  const rayas = (x) => `<i class="rayas" aria-hidden="true">${niveles.map((n, i) => `<i class="${i < x ? `n${n.id}` : ''}"></i>`).join('')}</i>`;
  const ficha = (v) => { const x = P.verboVan(k.prog(), v.b), ya = x === P.GRADOS_V; return `<a class="verbo c${v.nivel}${ya ? ' lleno' : ''}" href="#verbo-${v.b}" aria-label="${v.b}: ${v.es}, ${ya ? 'completo' : `${x} de ${P.GRADOS_V} niveles`}"><b lang="en">${v.b}</b><span>${v.es.split(',')[0]}</span>${ya ? CHECK : rayas(x)}</a>`; };
  const llano = (t) => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
  function lista(estrena) {
    if (estrena && ver !== 'todos') ver = verbo[estrena]?.mas ? 'otros' : 'esenciales'; busca = '';
    pantalla(`<section class="ancho">${k.atras('#inicio')}<h1>Verbos</h1><p>Cada verbo tiene 6 niveles, de A0 a C1. Complétalos todos para llenarlo de color.</p>
      <div class="ver-v" role="group" aria-label="Qué verbos ver">${Object.entries(VER).map(([id, [t, l]]) => `<button data-ver="${id}"><b>${t}</b><span>${l.length.toLocaleString('es-MX')}</span></button>`).join('')}</div>
      <div id="cuenta-v"></div>
      <div class="busca-v"><input type="search" placeholder="Buscar en inglés o español" aria-label="Buscar un verbo" autocomplete="off" autocapitalize="off" spellcheck="false"><nav aria-label="Ir a un nivel">${niveles.map((n) => `<button class="chip n${n.id}" data-ir="${n.id}">${n.id}</button>`).join('')}</nav></div>
      <div id="lista-v" aria-live="polite"></div></section>`);
    const pinta = () => {
      const l = VER[ver][1], hechos = listosDe(l), sig = proximo(), q = llano(busca.trim()), va = (v) => !q || [v.b, v.p, v.pp].some((w) => w.startsWith(q)) || llano(v.es).split(/[ ,(]+/).some((w) => w.startsWith(q)) || llano(v.es).startsWith(q);
      app.querySelectorAll('[data-ver]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.ver === ver));
      app.querySelector('#cuenta-v').innerHTML = `<div class="cuenta-v"><b>${hechos}</b><span>de ${l.length} verbos</span><div class="medidor"><i style="width:${(hechos / l.length) * 100}%"></i></div></div>
        ${sig ? `<div class="fila"><a class="b" href="#verbo-${sig.b}"><span>Practicar <span lang="en">${sig.b}</span></span></a></div>` : ''}`;
      app.querySelector('#lista-v').innerHTML = niveles.map((n) => {
        const suyos = l.filter((v) => v.nivel === n.id), se = suyos.filter(va); if (!se.length) return '';
        const grupos = ver === 'todos' ? [['Esenciales', se.filter((v) => !v.mas)], ['No esenciales', se.filter((v) => v.mas)]].filter(([, g]) => g.length) : [['', se]];
        return `<h2 class="nivel-v" id="v-${n.id}"><span class="chip n${n.id}">${n.id}</span>${n.nombre}<small>${listosDe(suyos)} de ${suyos.length}</small></h2>${grupos.map(([t, g]) => `${t ? `<h3 class="grupo-v">${t}</h3>` : ''}<div class="verbos">${g.map(ficha).join('')}</div>`).join('')}`;
      }).join('') || `<p class="nada-v">${ver === 'todos' ? 'No está en la lista. Prueba con la forma base, como <b lang="en">go</b>.' : 'No está en este grupo. <button class="enlace" id="en-todos">Buscar en todos</button>'}</p>`;
      const t = app.querySelector('#en-todos'); if (t) t.onclick = () => elegirVer('todos');
    };
    const elegirVer = (x) => { ver = x; try { localStorage.setItem(GUARDA_V, x); } catch { /* sin almacenamiento */ } pinta(); };
    app.querySelectorAll('[data-ver]').forEach((b) => { b.onclick = () => elegirVer(b.dataset.ver); });
    app.querySelectorAll('[data-ir]').forEach((b) => { b.onclick = () => app.querySelector(`#v-${b.dataset.ir}`)?.scrollIntoView({ behavior: quieto.matches ? 'auto' : 'smooth' }); });
    app.querySelector('.busca-v input').oninput = (e) => { busca = e.target.value; pinta(); };
    pinta();
    if (estrena) { const t = app.querySelector(`[href="#verbo-${estrena}"].verbo`); if (t) { t.scrollIntoView({ block: 'center' }); setTimeout(() => { salta(t, true); chispas(t); }, 350); } }
  }
  const FORMAS = [['b', 'base'], ['s', 'he, she, it'], ['p', 'pasado'], ['pp', 'participio'], ['g', '-ing']];
  const DE_GRADO = ['Presente y pasado, oraciones cortas', 'Planes, horas y oraciones con because', 'Experiencias, consejos y condiciones', 'Situaciones y lo que alguien contó', 'Suposiciones y lo que pudo pasar', 'Inglés formal, con orden invertido'];
  function verboPant(v) {
    const h = P.verboHecho(k.prog(), v.b), ya = h.every(Boolean), toca = ya ? 0 : h.indexOf(0), g = niveles[ya ? niveles.length - 1 : toca].id, t = enNivel(v, g, formasEn(v.b, g)[0]), dicho = llena(t[0], t[1]);
    pantalla(`<section class="ancho unidad"><div class="cabe">${k.atras('#verbos', 'Volver a los verbos')}<span class="chip n${v.nivel}">${v.nivel}</span><h1><span lang="en">${v.b}</span></h1><p>${v.es}</p></div>
      <div class="formas${k.metal(ya ? Math.min(...h) : 0)}">${FORMAS.map(([f, n], i) => `<button class="forma n${v.nivel}" style="animation-delay:${i * 0.07}s" data-w="${v[f]}"><b lang="en">${v[f]}</b><span>${n}</span></button>`).join('')}</div>
      <p class="ejemplo" lang="en">${oir}${palabras(dicho)}</p>
      ${listaNiveles(niveles.map((n, i) => [n.nombre, DE_GRADO[i]]), h, (i) => i > 0 && !h[i] && !h[i - 1]).replace(/<b class="num">(\d)<\/b>/g, (m, i) => `<b class="chip n${niveles[i - 1].id}">${niveles[i - 1].id}</b>`).replaceAll('Completa el anterior', '')}
      <p>${ya ? '<b>Verbo completo</b>' : 'Cada nivel se abre con 80 o más en el anterior. El verbo se completa al pasar los 6.'}</p></section>`);
    app.querySelectorAll('.forma').forEach((b) => { b.onclick = () => { salta(b, true); decirPalabra(b.dataset.w).catch(() => {}); }; });
    activar(app.querySelector('.ejemplo'), () => dicho);
    app.querySelectorAll('.etapas button').forEach((b, i) => { b.onclick = () => practicaVerbo(v, i); });
  }
  const formasDe = (v, buena) => { const l = [...new Set([v.b, v.s, v.p, v.pp, v.g])].filter((w) => w !== buena); while (l.length < 3) l.push(`to ${v.b}`); return mezclar([buena, ...mezclar(l).slice(0, 3)]); };
  
  // De marcar a escribir: cada paso quita una ayuda.
  const PASOS = {
    es: (v) => ({ pide: '¿Qué significa?', arriba: carta({ ...v, es: '' }), ops: mezclar([v.es, ...mezclar((v.mas ? losVerbos : verbos).filter((x) => x.nivel === v.nivel && !x.es.split(', ').some((e) => v.es.includes(e)) && !v.es.split(', ').some((e) => x.es.includes(e)))).slice(0, 3).map((x) => x.es)]), buena: v.es, di: v.b, en: false, porque: `<b lang="en">${v.b}</b> es ${v.es}.`, largo: () => deVerbo(v) }),
    pasado: (v) => ({ pide: '¿Cuál es el pasado?', arriba: carta(v), ops: formasDe(v, v.p), buena: v.p, porque: v.irregular ? `<b lang="en">${v.b}</b> cambia a <b lang="en">${v.p}</b>.` : `Es regular: <b lang="en">${v.p}</b>.`, largo: () => deVerbo(v, 'p', '', v.p) }),
    elige: (v, t) => { const [frase, buena, porque] = tiempo(v, t); return { pide: 'Elige la forma correcta', arriba: carta(v), frase, ops: formasDe(v, buena), buena, porque, facil: /^A/.test(v.nivel), largo: () => deVerbo(v, t, frase, buena) }; },
    media: (v, t) => { const [frase, buena, porque] = tiempo(v, t); return { pide: 'Completa las letras', arriba: carta(v, tapada(buena)), frase, pista: porque, regla: porque, buena, otras: [v.b, v.s, v.p, v.pp, v.g], porque, facil: /^A/.test(v.nivel), largo: () => deVerbo(v, t, frase, buena) }; },
    escribe: (v, t) => { const [frase, buena, porque] = tiempo(v, t); return { pide: 'Ahora escríbela entera', arriba: carta(v), frase, pista: `<span lang="en">${buena[0]}…</span> ${porque}`, regla: porque, buena, otras: [v.b, v.s, v.p, v.pp, v.g], porque, facil: /^A/.test(v.nivel), largo: () => deVerbo(v, t, frase, buena) }; },
    oye: (v, t) => ({ pide: 'Escribe lo que oyes', arriba: `<button id="oye" class="n${v.nivel}" aria-label="Escuchar otra vez">${k.ALTAVOZ}</button>`, pista: `Es una forma de <b lang="en">${v.b}</b>.`, regla: `${FORMAS.find((f) => f[0] === t)[1]} de <b lang="en">${v.b}</b>`, largo: () => deVerbo(v, t, '', v[t]), buena: v[t], otras: [v.b, v.s, v.p, v.pp, v.g].filter((w) => w !== v[t]), porque: `<b lang="en">${v[t]}</b>: ${FORMAS.find((f) => f[0] === t)[1]} de <b lang="en">${v.b}</b>.` }),
    solo: (v, t) => { const [frase, buena, porque] = tiempo(v, t); return { pide: 'Ahora sin pista', arriba: carta(v), frase, pista: '', reloj: porque, regla: porque, buena, otras: [v.b, v.s, v.p, v.pp, v.g], porque, largo: () => deVerbo(v, t, frase, buena) }; },
  };
  // Se marca, se completan letras, se escriben esas mismas formas enteras, se escribe de oído y al final sin pista.
  const cuatro = (v) => ['s', 'p', 'pp', v.quieto ? 'b' : 'g'];
  // El nivel A0 empieza por el significado y el pasado. El dictado queda fuera en los no esenciales
  // mientras sus palabras no estén grabadas (voz/palabras/pendientes.txt). Los demás van directo a las oraciones, y desde B1 con menos ayudas.
  function planVerbo(v, i) {
    const f = formasEn(v.b, niveles[i].id), de = (n) => Array.from({ length: Math.ceil(n / f.length) }, () => mezclar(f)).flat().slice(0, n), con = (p, n) => de(n).map((t) => [p, t]);
    return i ? [...con('elige', i < 3 ? 3 : 2), ...con('media', 2), ...con('escribe', 3), ...con('solo', i < 3 ? 2 : 3)] : [['es'], ['pasado'], ...con('elige', 3), ...con('media', 3), ...con('escribe', 3), ...(v.mas ? con('escribe', 1) : [['oye', mezclar(cuatro(v))[0]]]), ...con('solo', 2)];
  }
  // i: el nivel, de 0 (A0) a 5 (C1). Las tarjetas toman el color de ese nivel.
  function practicaVerbo(v, i, plan = planVerbo(v, i), arreglo) {
    const n = plan.length, g = niveles[i].id, x = { ...v, nivel: g, grado: g };
    ronda({ volver: `#verbo-${v.b}`, plan, corrige: arreglo, clave: ([p, t]) => `V|${v.b}|${t === 'g' && v.quieto ? 'b' : t || p}`, fin(ok, conf, res, mal) {
      const [t, m] = P.trasCorregir(arreglo, ok, n), nota = P.quinto(t, m), paso = P.medalla(nota), antes = P.verboListo(k.prog(), v.b); P.verboA(k.prog(), v.b, i, nota); k.guardar();
      const van = P.verboVan(k.prog(), v.b), todo = P.verboListo(k.prog(), v.b), s = proximo(v), falta = P.verboHecho(k.prog(), v.b).indexOf(0);
      cierre({ ok: t, n: m, salida: ['Ver los niveles', `#verbo-${v.b}`], tema: [`"${v.b}`, `"${v.p}`, ...(v.pp === v.p ? [] : [`"${v.pp}`]), `@${mezclar(['m0', 'm1', 'm2', 'm3', 'h0', 'h1', 'h2', 'h3'])[0]}`], titulo: !paso ? '' : todo && !antes ? `<span lang="en">${v.b}</span> completo` : `<span lang="en">${v.b}</span>: nivel ${g} listo`, dice: paso && !todo ? `Llevas ${van} de ${P.GRADOS_V} niveles de este verbo.` : '', otra: () => practicaVerbo(v, i), arreglar: mal.length && (() => practicaVerbo(v, i, dobles(mal), { ok: t, n: m })), sig: paso && (todo ? s && [`Siguiente verbo: ${s.b}`, () => { location.hash = `verbo-${s.b}`; }] : [`Seguir con ${niveles[falta].id}`, () => practicaVerbo(v, falta)]) });
      if (todo && !antes) { app.querySelector('.fin').insertAdjacentHTML('beforeend', `<div class="verbos una"><span class="verbo c${v.nivel}" id="nuevo"><b lang="en">${v.b}</b><span>${v.es.split(',')[0]}</span>${CHECK}</span></div>`); const z = app.querySelector('#nuevo'); setTimeout(() => { z.classList.add('lleno'); salta(z, true); chispas(z, 24); }, 700); k.estrena(v.b); }
    } }, ([p, t], ...a) => (/^(es|pasado|elige)$/.test(p) ? elige : escribe)(PASOS[p](p === 'es' ? { ...x, nivel: v.nivel } : x, t), ...a));
  }

  /* ---------- Vocabulario con figuras ---------- */
  const ETAPAS = [['Asocia', 'Une cada figura con su palabra'], ['Reconoce', 'Figura, palabra y significado'], ['En la oración', 'Elige la palabra que cabe'], ['Escribe', 'Mira la figura y escríbela'], ['Sin pistas', 'Solo la oración. Cada letra de ayuda resta']];
  const ETAPAS_S = [['Significa', 'Qué quiere decir'], ['En la oración', 'Elige la expresión que cabe'], ['Dilo formal', 'Cómo lo dirías en el trabajo'], ['Escribe', 'Completa y luego escríbela entera'], ['Sin pistas', 'Solo la oración. Cada letra de ayuda resta']];
  const temasDe = (n) => figuras.filter((f) => f.nivel === n).flatMap((f) => P.vocabHecho(k.prog(), f.id));
  const etapasDe = (f) => (f.slang ? ETAPAS_S : ETAPAS), dirDe = (f) => (f.slang ? `slang-${f.nivel.toLowerCase()}` : `figuras-${f.id.toLowerCase()}`);
  const mosaico = (f) => `<a class="carta mosaico${k.marco(P.vocabHecho(k.prog(), f.id))}" href="#figuras-${f.id.toLowerCase()}"><span class="ocho">${f.palabras.map((x) => foto(x).replace('<img ', '<img loading="lazy" decoding="async" ')).join('')}</span><h3>${f.nombre}</h3>${k.puntosDe(P.vocabHecho(k.prog(), f.id), 'etapas')}</a>`;
  const sabidas = (l) => [l.reduce((a, f) => a + (P.vocabHecho(k.prog(), f.id)[3] ? 8 : 0), 0), l.length * 8];
  // Un tema vuelve a la lista de donde se abrió: la de todos los niveles o la de uno.
  let todos = false;
  const aTemas = (f) => (f.slang ? 'slang' : todos ? 'palabras' : `palabras-${f.nivel.toLowerCase()}`);
  function todasLasPalabras() {
    todos = true; const [van, hay] = sabidas(figuras);
    pantalla(`<section class="ancho">${k.atras('#inicio')}<h1>Palabras con figuras</h1><p>Elige un tema de cualquier nivel.</p>
      <div class="cuenta-v"><b>${van}</b><span>de ${hay} palabras</span><div class="medidor"><i style="width:${(van / hay) * 100}%"></i></div></div>
      ${niveles.map((n) => { const l = figuras.filter((f) => f.nivel === n.id); return `<h2 class="nivel-v"><span class="chip n${n.id}">${n.id}</span>${n.nombre}<small>${sabidas(l).join(' de ')}</small></h2><div class="cartas tres">${l.map(mosaico).join('')}</div>`; }).join('')}</section>`);
  }
  function vocabulario(n) {
    todos = false;
    pantalla(`<section class="franja n${n.id}">${k.atras(`#nivel-${n.id.toLowerCase()}`, `Volver a ${n.id}`)}<b class="letra">${n.id}</b><div><h1>Palabras con figuras</h1><p>Las verás en las oraciones de este nivel.</p></div></section>
      <section><div class="cartas tres">${figuras.filter((f) => f.nivel === n.id).map(mosaico).join('')}</div></section>`);
  }
  function slangs() {
    pantalla(`<section class="ancho">${k.atras('#inicio')}<h1>Slang</h1><p>Expresiones que no se entienden palabra por palabra.</p>
      <div class="usos">${Object.entries(USOS).map(([u, t]) => `<span class="uso u-${u}">${t}</span>`).join('')}</div>
      <div class="cartas tres">${slang.map((f) => `<a class="carta n${f.nivel}${k.marco(P.vocabHecho(k.prog(), f.id))}" href="#${dirDe(f)}"><b class="letra">${f.nivel}</b><div><h3 lang="en">${f.palabras[0].w}, ${f.palabras[1].w}…</h3>${k.puntosDe(P.vocabHecho(k.prog(), f.id), 'etapas')}</div></a>`).join('')}</div></section>`);
  }
  function tema(f) {
    const h = P.vocabHecho(k.prog(), f.id);
    pantalla(`<section class="ancho unidad"><div class="cabe">${k.atras(`#${aTemas(f)}`, 'Volver a los temas')}<span class="chip n${f.nivel}">${f.nivel}</span><h1>${f.nombre}</h1></div>
      <div class="album ${f.slang ? 'dichos' : ''}">${f.palabras.map((x, i) => `<button class="cromo" style="animation-delay:${i * 0.05}s" data-w="${x.w}">${f.slang ? '' : foto(x)}<b lang="en">${x.w}</b><span>${x.es}</span>${f.slang ? `<small class="uso u-${x.uso}">${USOS[x.uso]}</small>` : ''}</button>`).join('')}</div>
      ${listaNiveles(etapasDe(f), h, (i) => i > 0 && !h[i] && !h[i - 1])}${!guiones[f.id] ? '' : `<div class="fila"><a class="b claro" href="#hablar-${f.id.toLowerCase()}">Conversar con ellas</a><a class="b claro" href="#leer-${f.id.toLowerCase()}">Leerlas en un texto</a></div>`}<p>Cada nivel se abre con 80 o más en el anterior.</p></section>`);
    app.querySelectorAll('.cromo').forEach((b) => { b.onclick = () => { salta(b.querySelector('img') || b, true); decirPalabra(b.dataset.w).catch(() => {}); }; });
    app.querySelectorAll('.etapas button').forEach((b, i) => { b.onclick = () => etapa(f, i); });
  }
  function etapa(f, e, plan, arreglo) {
    const todas = mezclar(f.palabras.map((x) => x.w));
    plan ||= e === 3 ? [...todas.map((w) => ['media', w]), ...mezclar(todas).map((w) => ['entera', w])] : e || f.slang ? todas : [todas.slice(0, 4), todas.slice(4)];
    const n = plan.length, va = () => ronda({ volver: `#${dirDe(f)}`, plan, corrige: arreglo, clave: (y) => (e || f.slang ? `W|${f.id}|${e === 3 ? y[1] : y}` : null), fin(ok, conf, res, mal) {
      const [t, m] = P.trasCorregir(arreglo, ok, n), v = P.quinto(t, m), todo = P.medalla(v); P.vocabA(k.prog(), f.id, e, v); k.guardar();
      cierre({ ok: t, n: m, salida: [f.nombre, `#${dirDe(f)}`], tema: f.slang ? [`@${mezclar(['m0', 'm1', 'm2', 'm3'])[0]}`, `"${mezclar(f.palabras.filter((y) => y.w.length < 12))[0].w}`, `@${mezclar(['h0', 'h1', 'h2', 'h3'])[0]}`] : f.palabras.map((y) => y.w), titulo: todo ? (e === 4 ? 'Tema completo' : `Etapa ${e + 1} lista`) : '', otra: () => etapa(f, e), arreglar: mal.length && (() => etapa(f, e, dobles(mal), { ok: t, n: m })), sig: todo && (e < 4 ? [etapasDe(f)[e + 1][0], () => etapa(f, e + 1)] : f.slang || temasDe(f.nivel).every(Boolean) ? null : [`Más palabras ${f.nivel}`, () => { location.hash = aTemas(f); }]) });
    } }, (que, i, ...a) => (f.slang ? preguntaS(f, e, que, i, ...a) : e === 0 ? asocia(f, que, i, ...a) : pregunta(f, e, que, i, ...a)));
    if (e !== 3) { va(); return; }
    const usa = new Set(plan.map((y) => y[1])); // antes de escribir se ven las palabras que van a salir
    k.presenta(f.palabras.filter((x) => usa.has(x.w)).map((x) => ({ w: x.w, es: x.es, arriba: f.slang ? '' : foto(x) })), `#${dirDe(f)}`, va);
  }
  // Al escribir, primero se completan las letras de las 8 y luego se escriben enteras.
  const partes = (que, w, x) => ({ pide: que === 'media' ? 'Completa las letras' : 'Ahora escríbela entera', pista: `<span class="tapada" lang="en">${que === 'media' ? tapada(w) : w.split(' ').map((y) => `${y[0]}…`).join(' ')}</span> ${x.es}`, es: x.es });
  // Última etapa: ni figura, ni significado, ni letras. Queda la ayuda, que vale medio punto.
  const aciegas = (x, slang) => ({ pide: '¿Qué va en el espacio?', arriba: '', pista: '', es: x.es, reloj: slang ? `<b class="suelta es">${x.es}</b>` : foto(x, 'grande') });
  const lisa = (t) => t.split(' // ').map((y, i, l) => (l.length > 1 ? `${'AB'[i % 2]}: ${y.replace(/^- |^\[[mh]\d\]/, '')}` : y)).join('<br>');
  const largoW = (f, x, frase) => () => `<h2><b lang="en">${x.w}</b></h2><p>${x.es}</p><p class="completa" lang="en">${lisa(frase || x.frase).replace('___', `<b class="p p-x">${x.w}</b>`)}</p>${x.formal ? `<h3>Cómo decirlo formal</h3><p><b lang="en">${x.formal}</b></p><p class="completa" lang="en">${lisa(frase || x.frase).replace('___', `<b class="p p-x">${x.formal}</b>`)}</p><h3>Cuándo usarlo</h3><p>${{ t: 'Es informal pero común en el trabajo. Es del tipo de expresión que puede salir en el TOEIC, sobre todo al escuchar.', i: 'Se dice al hablar con gente de confianza. En un correo de trabajo escribe la forma formal.', c: 'Es de la calle o de amigos. No la uses en el trabajo ni esperes verla en el examen.' }[x.uso]}</p><h3>Cuidado</h3><p>No la traduzcas palabra por palabra: el significado es de la expresión completa.</p>` : ''}<h3>${x.formal ? 'Las otras de este nivel' : 'Las otras de este tema'}</h3><ul>${f.palabras.filter((y) => y !== x).map((y) => `<li><b lang="en">${y.w}</b>${y.es}</li>`).join('')}</ul>`;
  function pregunta(f, e, que, i, ...a) {
    const w = e === 3 ? que[1] : que, x = f.palabras.find((y) => y.w === w), otras = mezclar(f.palabras.filter((y) => y !== x)).slice(0, 3), porque = `<b lang="en">${w}</b> es ${x.es}.`, grande = foto(x, 'grande'), frase = e > 1 ? deX(x) : '', largo = largoW(f, x, frase);
    if (e === 1) elige(i % 2 ? { pide: '¿Qué significa?', arriba: `<b class="suelta" lang="en">${w}</b>`, ops: mezclar([x, ...otras]).map((y) => y.es), buena: x.es, di: w, en: false, porque, largo } : { pide: '¿Cómo se dice?', arriba: grande, ops: mezclar([x, ...otras]).map((y) => y.w), buena: w, porque, largo }, i, ...a);
    else if (e === 2) elige({ pide: '¿Qué palabra cabe?', arriba: '<b class="suelta">?</b>', frase, ops: mezclar([x, ...otras]).map((y) => y.w), buena: w, porque, largo, facil: /^A/.test(f.nivel) }, i, ...a);
    else if (e === 4) escribe({ ...aciegas(x), frase, largo, buena: w, otras: f.palabras.map((y) => y.w).filter((y) => y !== w), porque }, i, ...a);
    else escribe({ ...partes(que[0], w, x), arriba: grande, frase, largo, buena: w, otras: f.palabras.map((y) => y.w).filter((y) => y !== w), porque, facil: /^A/.test(f.nivel) }, i, ...a);
  }
  const alInicio = (frase, g) => (/(^|[.!?] |\])___/.test(frase) ? g[0].toUpperCase() + g.slice(1) : g);
  function preguntaS(f, e, que, i, ...a) {
    const w = e === 3 ? que[1] : que, x = f.palabras.find((y) => y.w === w), otras = mezclar(f.palabras.filter((y) => y !== x)).slice(0, 3), arriba = `<b class="suelta" lang="en">${w}</b>`, frase = e ? deX(x, true) : '', largo = largoW(f, x, frase), facil = /^A/.test(f.nivel);
    const porque = `<b lang="en">${w}</b>: ${x.es}. Formal: <b lang="en">${x.formal}</b>. <span class="uso u-${x.uso}">${USOS[x.uso]}</span>`, en = (g) => alInicio(frase, g);
    if (e === 0) elige({ pide: '¿Qué quiere decir?', arriba, ops: mezclar([x, ...otras]).map((y) => y.es), buena: x.es, di: w, en: false, porque, largo }, i, ...a);
    else if (e === 1) elige({ pide: '¿Qué expresión cabe?', sinEs: true, /* palabra por palabra engaña: hang out no es colgar fuera */ arriba: `<b class="suelta es">${x.es}</b>`, frase, ops: mezclar([x, ...otras]).map((y) => en(y.w)), buena: en(w), porque, largo, facil }, i, ...a);
    else if (e === 2) elige({ pide: 'Dilo de manera formal', arriba, frase, ops: mezclar([x, ...otras]).map((y) => en(y.formal)), buena: en(x.formal), porque, largo, facil }, i, ...a);
    else if (e === 4) escribe({ ...aciegas(x, true), frase, buena: en(w), porque, largo }, i, ...a);
    else escribe({ ...partes(que[0], w, x), arriba: `<b class="suelta" lang="en">${x.formal}</b>`, frase, buena: en(w), porque, largo, facil }, i, ...a);
  }
  // Une figuras y palabras tocando una de cada columna.
  function asocia(f, ws, i, total, res, volver, fin) {
    const l = ws.map((w) => f.palabras.find((y) => y.w === w)), izq = mezclar(l), der = mezclar(l);
    pantalla(`<section class="quiz">${cabeza(i, total, volver, res)}
      <h1 class="pide">Toca una figura y su palabra</h1>
      <div class="asocia">${izq.map((x, j) => `<button class="fig" data-w="${x.w}" style="grid-column:1;grid-row:${j + 1}" aria-label="Figura ${j + 1}: ${x.es}">${foto(x)}</button>`).join('')}${der.map((x, j) => `<button class="pal" data-w="${x.w}" lang="en" style="grid-column:2;grid-row:${j + 1}">${x.w}</button>`).join('')}<svg class="hilos" aria-hidden="true"></svg></div>
      <div class="resp" aria-live="polite"></div></section>`);
    let a = null, fallos = 0, van = 0; const malas = new Set(); const caja = app.querySelector('.asocia'), hilos = app.querySelector('.hilos');
    const une = (x, y) => {
      const c = caja.getBoundingClientRect(), p = x.getBoundingClientRect(), q = y.getBoundingClientRect(), li = document.createElementNS('http://www.w3.org/2000/svg', 'path');
      const x1 = p.right - c.left, y1 = p.top + p.height / 2 - c.top, x2 = q.left - c.left, y2 = q.top + q.height / 2 - c.top;
      li.setAttribute('d', `M${x1} ${y1}C${(x1 + x2) / 2} ${y1} ${(x1 + x2) / 2} ${y2} ${x2} ${y2}`); li.style.stroke = `var(--${['n', 'v', 'r', 'x'][van % 4]})`; hilos.append(li);
      const n = li.getTotalLength(); li.style.strokeDasharray = n; if (!quieto.matches) li.animate([{ strokeDashoffset: n }, { strokeDashoffset: 0 }], { duration: 380, easing: 'ease-out' });
    };
    caja.querySelectorAll('button').forEach((b) => { b.onclick = () => {
      if (!a || a.className[0] === b.className[0]) { a?.classList.remove('elegida'); a = b; b.classList.add('elegida'); if (b.classList.contains('pal') && sola()) decirPalabra(b.dataset.w).catch(() => {}); else Son.sonar('clic'); return; }
      const fig = b.classList.contains('fig') ? b : a, pal = fig === b ? a : b; a.classList.remove('elegida'); a = null;
      if (fig.dataset.w !== pal.dataset.w) { fallos++; malas.add(fig.dataset.w); Son.sonar('mal'); salta(fig, false); salta(pal, false); return; }
      une(fig, pal); [fig, pal].forEach((z) => { z.disabled = true; z.classList.add('unida', `u${van % 4}`); }); van++; Son.sonar('bien'); salta(fig, true); chispas(pal, 10); if (pal === b && sola()) setTimeout(() => decirPalabra(pal.dataset.w).catch(() => {}), 250);
      if (van === l.length) fin(fallos ? (fallos === 1 ? 0.5 : 0) : 1, { titulo: fallos ? (fallos === 1 ? 'Un fallo' : `${fallos} fallos`) : '', detalle: l.map((x) => `<span class="nb"><b lang="en">${x.w}</b> ${x.es.split(/[,;]/)[0]}</span>`).join(', ') + '.', claves: [...malas].map((w) => `W|${f.id}|${w}`) });
    }; });
  }

  // Para repasar fallos: el nombre de cada uno y una pregunta nueva de lo mismo.
  const temaDe = (id) => figura[id] || slang.find((x) => x.id === id), DE = { s: 'he, she, it', p: 'pasado', pp: 'participio', g: '-ing', b: 'forma base', es: 'significado', pasado: 'pasado' };
  function nombreDe(c, a, b) {
    if (c === 'V') { const v = verbo[a]; return v && (PASOS[b] || TIEMPOS[b]) ? [v.nivel, `<b lang="en">${v.b}</b>`, `${v.es}: ${DE[b] || 'forma'}`, 'Verbos'] : null; }
    const f = temaDe(a), x = f?.palabras.find((y) => y.w === b); return x ? [f.nivel, `<b lang="en">${x.w}</b>`, x.es, f.slang ? 'Slang' : 'Palabras'] : null;
  }
  // Un verbo o un tema entero: [nivel, nombre, dirección], y las claves de todo lo que tiene.
  function areaDe(c, a) { if (c === 'V') { const v = verbo[a]; return v ? [v.nivel, `Verbo <b lang="en">${v.b}</b>`, `verbo-${v.b}`] : null; } const f = temaDe(a); return f ? [f.nivel, f.slang ? `Slang ${f.nivel}` : f.nombre, dirDe(f)] : null; }
  const clavesDe = (c, a) => (c === 'V' ? [...cuatro(verbo[a]), 'es'].map((t) => `V|${a}|${t}`) : temaDe(a).palabras.map((x) => `W|${a}|${x.w}`));
  function una(c, a, b, ...r) {
    if (c === 'V') { const v = verbo[a]; if (b === 'es' || b === 'pasado') elige(PASOS[b](v), ...r); else if (Math.random() < 0.4) elige(PASOS.elige(v, b), ...r); else escribe(PASOS.media(v, b), ...r); return; }
    const f = temaDe(a), e = Math.random() < 0.4 ? (f.slang ? 1 : 2) : 3; (f.slang ? preguntaS : pregunta)(f, e, e === 3 ? ['media', b] : b, ...r);
  }

  // Para el repaso con fecha: los formatos de cada cosa, fáciles (elegir) y de recordar (escribir).
  // Lo oído solo sale con la voz encendida.
  const cuantas = (w) => `${w.split(' ').map((y) => y.replace(/[^a-z]/gi, '').length).join(' + ')} letras`;
  function formatosDe(clave) {
    const [c, a] = clave.split('|'), sinGrabar = c === 'V' && verbo[a].mas, oido = sola() && !sinGrabar ? ['oye'] : []; // sinGrabar: verbos no esenciales, que están en voz/palabras/pendientes.txt
    if (c === 'V') return { facil: ['elige', 'significado'], fuerte: ['escribe', ...(a === 'be' ? [] : ['pasado', 'participio']), ...oido] };
    return temaDe(a).slang ? { facil: ['significado', 'elige', 'formal'], fuerte: ['escribe', 'informal', ...oido] } : { facil: ['significado', 'elige'], fuerte: ['escribe', 'figura', ...oido] };
  }
  const boton = (n) => `<button id="oye" class="n${n}" aria-label="Escuchar otra vez">${k.ALTAVOZ}</button>`;
  // y = { k: clave, f: formato }. Deja en y.clave lo que hay que anotar si falla.
  function repasa(y, ...r) {
    const [c, a, w] = y.k.split('|'); y.clave = y.k;
    if (c === 'V') {
      const v = verbo[a], t = y.f === 'pasado' ? 'p' : y.f === 'participio' ? 'pp' : mezclar(cuatro(v))[0]; y.clave = `V|${a}|${y.f === 'significado' ? 'es' : t}`;
      if (y.f === 'significado') elige(PASOS.es(v), ...r); else if (y.f === 'elige') elige(PASOS.elige(v, t), ...r); else if (y.f === 'oye') escribe(PASOS.oye(v, t), ...r);
      else if (y.f === 'escribe') escribe({ ...PASOS.escribe(v, t), pide: 'Escribe el verbo como va aquí', pista: '' }, ...r);
      else escribe({ pide: `Escribe el ${y.f}`, arriba: carta(v), pista: '', regla: `${DE[t]} de <b lang="en">${a}</b>`, buena: v[t], otras: [v.b, v.s, v.p, v.pp, v.g].filter((z) => z !== v[t]), porque: `<b lang="en">${a}, ${v.p}, ${v.pp}</b>`, largo: () => deVerbo(v, t, '', v[t]) }, ...r);
      return;
    }
    const f = temaDe(a), x = f.palabras.find((z) => z.w === w), fn = f.slang ? preguntaS : pregunta;
    if (y.f === 'significado') { fn(f, f.slang ? 0 : 1, w, ...r); return; }
    if (y.f === 'elige' || y.f === 'formal') { fn(f, f.slang ? (y.f === 'formal' ? 2 : 1) : 2, w, ...r); return; }
    const frase = y.f === 'escribe' ? deX(x, f.slang) : '', buena = f.slang && frase ? alInicio(frase, w) : w;
    escribe({ pide: { oye: 'Escribe lo que oyes', figura: 'Escribe cómo se llama', informal: 'Escríbelo de forma informal', escribe: '¿Qué va en el espacio?' }[y.f], frase, buena, es: x.es, pista: `${x.es}. ${cuantas(w)}`,
      arriba: y.f === 'oye' ? boton(f.nivel) : y.f === 'figura' ? foto(x, 'grande') : y.f === 'informal' ? `<b class="suelta" lang="en">${x.formal}</b>` : '<b class="suelta">?</b>',
      otras: f.palabras.map((z) => z.w).filter((z) => z !== w), porque: `<b lang="en">${w}</b> es ${x.es}.`, largo: largoW(f, x, frase), facil: /^A/.test(f.nivel) }, ...r);
  }
  // Todo lo que ya se completó, con las claves de la memoria.
  const aprendido = () => { const p = k.prog(); return [...losVerbos.filter((v) => P.verboVan(p, v.b)).map((v) => `V|${v.b}|todo`), ...[...figuras, ...slang].filter((f) => P.vocabHecho(p, f.id)[3]).flatMap((f) => f.palabras.map((x) => `W|${f.id}|${x.w}`))]; };

  // Devuelve true si la dirección es de esta parte.
  function ruta(h) {
    if (h === 'verbos') { lista(k.estrena()); return true; }
    if (h.startsWith('verbo-') && verbo[h.slice(6)]) { verboPant(verbo[h.slice(6)]); return true; }
    if (h === 'palabras') { todasLasPalabras(); return true; }
    const n = niveles.find((v) => h === `palabras-${v.id.toLowerCase()}`); if (n) { vocabulario(n); return true; }
    const f = h.startsWith('figuras-') && figura[h.slice(8).toUpperCase()]; if (f) { tema(f); return true; }
    if (h === 'slang') { slangs(); return true; }
    const s = slang.find((x) => h === dirDe(x)); if (s) { tema(s); return true; }
    return false;
  }
  return { ruta, nivelDeVerbo: (b) => verbo[b]?.nivel, nombreDe, areaDe, clavesDe, una, formatosDe, repasa, aprendido, globo, conPersonas, reparto, escribe, elige, HUECO, verbos: () => [verbos.filter((v) => P.verboListo(k.prog(), v.b)).length, verbos.length], palabras: () => sabidas(figuras), temasDe };
}
