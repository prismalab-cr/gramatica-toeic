// Examen de ubicación estilo TOEIC: Listening con audio grabado que no se repite, Reading con reloj,
// nivel aproximado y repaso de cada error. Se carga solo al abrirlo. Las preguntas están en data/toeic/.
import { porque } from '../data/porque.js';
import { largo } from '../data/porque-largo.js';
import { significado } from '../data/diccionario.js';
import { niveles, tema } from '../data/temas.js';
import { CORTES } from '../data/toeic/cortes.js';
import { reglas, reglasEs } from '../data/toeic/reglas.js';
import { TRUCO } from '../data/toeic/trucos.js';
import { ingles } from './ingles.js';
import { calla } from './musica.js';
import { activar, palabras } from './palabras.js';
import * as P from './progreso.js';
import * as Son from './sonido.js';
import { arma, califica, HAB, MINIMOS, PARTES, preguntas } from './toeic-arma.js';

const CURSO = 'gramatica-toeic-curso', ULTIMO = 'gramatica-toeic-ultimo', LETRAS = ['A', 'B', 'C', 'D'];
const lee = (k) => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } };
const pon = (k, v) => { try { if (v) localStorage.setItem(k, JSON.stringify(v)); else localStorage.removeItem(k); } catch { /* sin almacenamiento */ } };
export const enCurso = () => !!lee(CURSO);
const quieto = matchMedia('(prefers-reduced-motion: reduce)');
const css = document.createElement('link'); css.rel = 'stylesheet'; css.href = new URL('../css/toeic.css?v=d04a22c7', import.meta.url).href;
export const lista = new Promise((f) => { css.onload = css.onerror = f; document.head.append(css); });

const ACENTO = { W1: 'W-Am', W2: 'W-Am', M1: 'M-Am', M2: 'M-Am', W3: 'W-Br', W4: 'W-Br', M3: 'M-Br', M4: 'M-Br' }, CARA = { W1: 'm0', W2: 'm1', W3: 'm2', W4: 'm3', M1: 'h0', M2: 'h1', M3: 'h2', M4: 'h3' };
const CORTE_R = { 1: CORTES.r1, 2: CORTES.r2, 3: CORTES.r3, 4: CORTES.r4 };
const plano = (t) => t.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>').replace(/\*(.+?)\*/g, '<i>$1</i>');
const min = (s) => `${Math.floor(s / 60)}:${String(Math.max(0, Math.floor(s % 60))).padStart(2, '0')}`;
const TOCA = '<svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true"><path d="M7 4.500v15l12.500-7.500z"/></svg>';

/* ---------- Audio: un archivo por pregunta o conversación, con el lugar de cada parte ---------- */
const bajados = new Map();
function traeAudio(n) {
  if (!bajados.has(n)) {
    const p = fetch(new URL(`../toeic/audio/${n}.mp3`, import.meta.url)).then((r) => { if (!r.ok) throw new Error('sin audio'); return r.arrayBuffer(); }).then((b) => new Promise((f, e) => { Son.contexto().decodeAudioData(b, f, e); }));
    p.catch(() => bajados.delete(n)); bajados.set(n, p); if (bajados.size > 6) bajados.delete(bajados.keys().next().value);
  }
  return bajados.get(n);
}
let vez = 0, suena = null;
export function corta() { vez++; try { suena?.stop(); } catch { /* ya terminó */ } suena = null; }
// Toca una parte. Termina cuando se acaba o cuando se corta.
function toca(buf, [ini, dur]) {
  return new Promise((f) => {
    const c = Son.contexto(), s = c.createBufferSource(); s.buffer = buf; s.connect(Son.canal('voz')); s.onended = f; suena = s; s.start(0, Math.max(0, ini - 0.05), dur + 0.15);
  });
}
const espera = (ms) => new Promise((f) => { setTimeout(f, ms); });

export function hazToeic(k) {
  const { app, pantalla, atras, guardar } = k;
  let ex, curso, reloj;
  const para = () => { corta(); clearInterval(reloj); calla(false); };
  const guarda = () => pon(CURSO, curso);

  /* ---------- Entrada ---------- */
  function portada() {
    para(); const c = lee(CURSO), h = k.prog().toeic, u = h.at(-1), rev = lee(ULTIMO);
    pantalla(`<section class="ancho tq">${atras('#inicio')}<h1>Examen de ubicación</h1>
      <p>Las mismas partes, tiempos y tipos de pregunta que el TOEIC Listening and Reading. Al final ves tu puntaje y nivel aproximados, y el porqué de cada error.</p>
      ${c ? `<div class="tq-sigue"><p><b>Tienes un examen a medias</b><span>${c.fase === 'escucha' ? 'Vas en Listening' : `Vas en Reading, te quedan ${min(c.queda)}`}</span></p><div class="fila"><button class="b" id="seguir">Seguir</button><button class="b claro" id="borra">Descartarlo</button></div></div>` : ''}
      <div class="tq-dos">
        <button class="carta sim" data-l="200"><b class="letra">200</b><div><h3>Completo</h3><span>2 horas, igual que el real</span></div></button>
        <button class="carta nB1" data-l="50"><b class="letra">50</b><div><h3>Corto</h3><span>Unos 35 minutos, menos exacto</span></div></button>
      </div>
      ${u ? `<h2>Tus resultados</h2><div class="plan suelto">${h.slice(-5).reverse().map((x) => `<div class="tq-pasado"><span class="chip n${x[4]}">${x[4]}</span><span>${new Date(`${x[0]}T12:00`).toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' })}<small>${x[3]} preguntas</small></span><b>${x[1] + x[2]}</b></div>`).join('')}</div>${rev ? '<div class="fila tq-aire"><button class="b claro" id="ver">Revisar el último</button></div>' : ''}` : ''}
      <h2>Qué trae</h2>
      <ol class="tq-partes">${[1, 2, 3, 4, 5, 6, 7].map((p) => `<li><b>${p}</b><span>${PARTES[p]}<small>${reglasEs[p]}</small></span></li>`).join('')}</ol>
      <p class="nota">Las preguntas son originales, escritas con el modelo de las muestras que publica ETS. Este examen no es oficial. <a href="#toeic-creditos">Créditos de fotos y voces</a></p></section>`);
    app.querySelectorAll('.tq-dos button').forEach((b) => { b.onclick = () => antes(b.dataset.l === '50'); });
    const va = (id, f) => { const b = app.querySelector(id); if (b) b.onclick = f; };
    va('#seguir', () => { curso = c; ex = arma(c.semilla, c.corto); if (c.fase === 'escucha') prueba(); else lectura(); });
    va('#borra', () => { pon(CURSO, null); portada(); });
    va('#ver', () => { const e = arma(rev.semilla, rev.corto); ex = e; resultado(califica(e, rev.resp), true); });
  }
  function creditos() {
    pantalla(`<section class="ancho tq">${atras('#toeic', 'Volver al examen')}<h1>Créditos</h1><h2>Fotos</h2><ul class="tq-cred">${[['A Bunch of Canoes', 'Tim Green', 'https://www.flickr.com/photos/atoach/2508867279'], ['Caroline painting house 7-7-13', 'Steven Depolo', 'https://www.flickr.com/photos/stevendepolo/9237411956'], ['Sarah shopping at Krogers', 'David Leo Veksler', 'https://www.flickr.com/photos/heroiclife/419596719/'], ['Libreria Della Spada, Firenze', 'Monica Arellano-Ongpin', 'https://www.flickr.com/photos/maong/3588079287'], ['Manchester Central Library, March 2010', 'Ricardo', 'https://www.flickr.com/photos/16712259@N04/4487635324'], ['Take your time', 'moedusa', 'https://www.flickr.com/photos/moedusa/3890522480']].map(([t, a, u]) => `<li><a href="${u}" target="_blank" rel="noopener">${t}</a>, de ${a}</li>`).join('')}</ul><p>Todas con licencia <a href="https://creativecommons.org/licenses/by/2.0/" target="_blank" rel="noopener">CC BY 2.0</a>. Se cambió el tamaño.</p>
      <h2>Voces</h2><p>Son sintéticas, creadas con Kokoro 82M (licencia Apache 2.0). Hay cuatro con acento de Estados Unidos y cuatro con acento británico. El examen real también usa acentos de Canadá y Australia.</p>
      <h2>Puntaje</h2><p>Los mínimos de cada nivel son los de la <a href="https://www.ets.org/pdfs/toeic/toeic-mapping-cefr-reference.pdf" target="_blank" rel="noopener">tabla de ETS</a>. El paso de aciertos a puntos es una aproximación, porque ETS lo ajusta en cada examen y no lo publica. TOEIC es una marca registrada de ETS, que no patrocina ni respalda este sitio.</p></section>`);
  }
  function antes(corto) {
    curso = { semilla: Math.floor(Math.random() * 2 ** 31), corto, resp: {}, marcas: [], fase: 'escucha', i: 0, queda: 0 }; ex = arma(curso.semilla, corto); curso.queda = ex.minutos * 60; prueba();
  }
  // Prueba de sonido: además, el navegador necesita un toque para dejar sonar el audio.
  function prueba() {
    const mudo = Son.volumen('voz') === 0;
    pantalla(`<section class="ancho tq tq-previa">${atras('#toeic', 'Volver')}<h1>Prueba tu sonido</h1>
      <div class="tq-ondas" aria-hidden="true">${'<i></i>'.repeat(24)}</div>
      <div class="fila"><button class="b claro" id="probar">${TOCA}&nbsp;Escuchar</button></div>${mudo ? '<p class="tq-aviso">La voz está en 0. Al tocar Escuchar se enciende.</p>' : ''}
      <ul class="tq-reglas"><li>Cada audio suena <b>una sola vez</b> y el examen avanza solo.</li><li>En Listening no se puede volver atrás.</li><li>En Reading tienes ${ex.minutos} minutos y te mueves como quieras.</li><li>Contesta todas: fallar no resta puntos.</li></ul>
      <div class="fila"><button class="b" id="va">${curso.i ? 'Seguir' : 'Empezar'} Listening</button></div></section>`);
    app.querySelector('#probar').onclick = async () => {
      if (Son.volumen('voz') === 0) Son.ponVolumen('voz', 100);
      corta(); calla(true); const o = app.querySelector('.tq-ondas'), yo = vez; try { const b = await traeAudio('r1'); if (yo !== vez) return; o.classList.add('suena'); await toca(b, CORTE_R[1][0]); } catch { avisa('No se pudo cargar el audio. Revisa tu conexión.'); } o.classList.remove('suena');
    };
    app.querySelector('#va').onclick = () => { if (Son.volumen('voz') === 0) Son.ponVolumen('voz', 100); escucha(); };
    traeAudio('r1').catch(() => {}); traeAudio(ex.escucha[curso.i]?.n).catch(() => {});
  }
  function avisa(t) { const v = document.createElement('p'); v.className = 'tq-flota'; v.setAttribute('role', 'alert'); v.textContent = t; document.body.append(v); setTimeout(() => v.remove(), 4000); }
  function pregunta(titulo, texto, si, f, no = 'Seguir en el examen') {
    const d = document.createElement('dialog'); d.className = 'tq-dialogo'; d.innerHTML = `<h2>${titulo}</h2><p>${texto}</p><div class="fila"><button class="b" value="si">${si}</button><button class="b claro" value="no">${no}</button></div>`; document.body.append(d);
    d.querySelectorAll('button').forEach((b) => { b.onclick = () => { d.close(); if (b.value === 'si') f(); }; }); d.onclose = () => d.remove(); d.showModal();
  }

  /* ---------- Piezas que se repiten ---------- */
  const barra = (titulo, van, n, extra = '') => `<header class="tq-barra"><b>${titulo}</b><span class="tq-avance" role="img" aria-label="${van} de ${n}"><i style="width:${(van / n) * 100}%"></i></span>${extra}<button class="enlace" id="salir">Salir</button></header>`;
  const opciones = (q, corto) => `<div class="tq-ops${corto ? ' solas' : ''}" role="radiogroup" lang="en">${q.ops.map((o, j) => `<label><input type="radio" name="q${q.n}" value="${j}"${curso.resp[q.n] === j ? ' checked' : ''}><b>${LETRAS[j]}</b>${corto ? '' : `<span>${o}</span>`}</label>`).join('')}</div>`;
  const tabla = (t, titulo = '') => `<table class="tq-tabla" lang="en">${titulo ? `<caption>${titulo}</caption>` : ''}${t.map((f, i) => `<tr>${f.map((c) => (i ? `<td>${c}</td>` : `<th scope="col">${c}</th>`)).join('')}</tr>`).join('')}</table>`;
  // marca(texto) deja resaltar la prueba al revisar.
  function documento(d, marca = (x) => x, hueco) {
    const cuerpo = (t) => plano(marca(t)).split('\n\n').map((p) => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('');
    let t = d.texto ? cuerpo(d.texto) : ''; if (hueco) t = t.replace(/\[(\d)\]/g, (_, i) => hueco(+i)); else t = t.replace(/\[(\d)\]/g, '<b class="tq-pos">[$1]</b>');
    return `<article class="tq-doc" lang="en">${d.cabe?.length ? `<dl>${d.cabe.map(([a, b]) => `<div><dt>${a}:</dt><dd>${marca(b)}</dd></div>`).join('')}</dl>` : ''}${d.tabla ? tabla(d.tabla.map((f) => f.map(marca))) : ''}${d.chat ? `<div class="tq-chat">${d.chat.map(([q, h, m]) => `<p><b>${q}</b> <small>${h}</small><br>${marca(m)}</p>`).join('')}</div>` : ''}${t}</article>`;
  }
  function alElegir(f) { app.querySelectorAll('.tq input[type=radio]').forEach((x) => { x.onchange = () => { curso.resp[+x.name.slice(1)] = +x.value; guarda(); f?.(+x.name.slice(1)); }; }); }
  const salir = () => { app.querySelector('#salir').onclick = () => pregunta('¿Salir del examen?', curso.fase === 'escucha' ? 'Se guarda lo que llevas. Al volver, este audio empieza otra vez.' : 'Se guarda lo que llevas y el reloj se detiene.', 'Salir', () => { guarda(); para(); location.hash = 'inicio'; }); };

  /* ---------- Listening: avanza solo ---------- */
  const PAUSA = { 1: 5, 2: 5, 3: 8, 4: 8 };
  async function escucha() {
    corta(); calla(true); const yo = vez, vivo = () => yo === vez && app.querySelector('.tq-corre');
    guarda();
    const total = ex.escucha.length;
    for (; curso.i < total; curso.i++, guarda()) {
      const x = ex.escucha[curso.i], previo = ex.escucha[curso.i - 1];
      if (previo?.parte !== x.parte) { if (!(await regla(x.parte, yo))) return; }
      pintaEscucha(x); if (!vivo()) return;
      let b; while (!b) { try { b = await traeAudio(x.n); } catch { if (!vivo()) return; await new Promise((f) => { pregunta('No se pudo cargar el audio', 'Revisa tu conexión. El examen te espera.', 'Intentar otra vez', f, 'Cerrar'); setTimeout(f, 15000); }); } if (!vivo()) return; }
      traeAudio(ex.escucha[curso.i + 1]?.n || x.n).catch(() => {});
      if (!(await corre(x, b, vivo))) return;
    }
    curso.fase = 'lee'; guarda(); finEscucha();
  }
  async function regla(p, yo) {
    pantalla(`<section class="tq tq-corre">${barra(`Part ${p}`, curso.i, ex.escucha.length)}<div class="tq-regla"><b class="letra">${p}</b><h1 lang="en">${reglas[p][0].replace(/^Part \d\. |\.$/g, '')}</h1><p lang="en">${reglas[p][1]}</p><p class="nota">${reglasEs[p]}</p><button class="b claro" id="salta">Saltar las instrucciones</button></div></section>`); salir();
    let salta; const ya = new Promise((f) => { salta = f; }); app.querySelector('#salta').onclick = () => { try { suena?.stop(); } catch { /* ya terminó */ } salta('salta'); };
    traeAudio(ex.escucha[curso.i].n).catch(() => {});
    try { const b = await Promise.race([traeAudio(`r${p}`), ya]); if (b !== 'salta') for (const c of CORTE_R[p]) { if (yo !== vez) return false; if ((await Promise.race([toca(b, c), ya])) === 'salta') break; } } catch { await Promise.race([espera(9000), ya]); }
    await espera(500); return yo === vez && !!app.querySelector('.tq-corre');
  }
  function pintaEscucha(x) {
    const q = x.ps[0], cab = barra(`Part ${x.parte}`, curso.i, ex.escucha.length);
    const cuerpo = x.parte === 1 ? `<figure class="tq-foto"><img src="toeic/fotos/${x.foto}.webp" alt="Fotografía de la pregunta ${x.n}"></figure>` : x.parte === 2 ? '' : x.tabla ? tabla(x.tabla.filas, x.tabla.t) : '';
    pantalla(`<section class="tq tq-corre p${x.parte}">${cab}<div class="tq-oye"><span class="tq-ondas" aria-hidden="true">${'<i></i>'.repeat(9)}</span><b>${x.parte < 3 ? `Pregunta ${x.n}` : `Preguntas ${x.n} a ${x.n + 2}`}</b><span class="tq-cuenta" hidden><i></i></span></div>
      ${cuerpo}${x.parte < 3 ? opciones(q, true) : `<div class="tq-tres">${x.ps.map((y) => `<fieldset data-n="${y.n}"><legend lang="en"><b>${y.n}.</b> ${y.texto}</legend>${opciones(y)}</fieldset>`).join('')}</div>`}</section>`);
    salir(); alElegir();
  }
  async function corre(x, b, vivo) {
    const onda = (si) => app.querySelector('.tq-oye .tq-ondas')?.classList.toggle('suena', si), c = x.cortes;
    const di = async (l) => { onda(true); for (const y of l) { if (!vivo()) return false; await toca(b, c[y]); if (!vivo()) return false; await espera(180); } onda(false); return vivo(); };
    const calmo = async (s) => { const e = app.querySelector('.tq-cuenta'), i = e?.firstElementChild; if (e) { e.hidden = false; i.style.animation = 'none'; void i.offsetWidth; i.style.animation = `tq-baja ${s}s linear forwards`; } await espera(s * 1000); if (e) e.hidden = true; return vivo(); };
    await espera(400); if (!vivo()) return false;
    if (x.parte < 3) {
      const o = x.ps[0].orden, m = o.length, letra = x.parte === 1 ? 1 : 2; if (!(await di([0]))) return false; await espera(600);
      if (x.parte === 2) { if (!(await di([1]))) return false; await espera(500); }
      for (let j = 0; j < m; j++) if (!(await di([letra + j, letra + m + o[j]]))) return false;
      return calmo(PAUSA[x.parte]);
    }
    const n = x.lineas.length; if (!(await di([0]))) return false; await espera(700);
    if (!(await di(x.lineas.map((_, j) => j + 1)))) return false; await espera(900);
    for (let j = 0; j < 3; j++) {
      const f = [...app.querySelectorAll('fieldset')]; f.forEach((e, z) => e.classList.toggle('toca-ya', z === j)); f[j]?.scrollIntoView({ block: 'nearest', behavior: quieto.matches ? 'auto' : 'smooth' });
      if (!(await di([n + 1 + j]))) return false; if (!(await calmo(x.ps[j].hab === 'grafico' ? 12 : PAUSA[x.parte]))) return false;
    }
    return true;
  }
  function finEscucha() {
    para(); Son.sonar('fin');
    pantalla(`<section class="ancho tq tq-previa"><h1>Terminaste Listening</h1><p>Sigue Reading: ${ex.lee.reduce((a, x) => a + x.ps.length, 0)} preguntas en ${ex.minutos} minutos. En el examen real no hay descanso. Aquí el reloj empieza cuando toques el botón.</p><div class="fila"><button class="b" id="va">Empezar Reading</button></div></section>`);
    app.querySelector('#va').onclick = () => lectura();
  }

  /* ---------- Reading: con reloj y navegación libre ---------- */
  function lectura(i = curso.p || 0) {
    corta(); calla(true); clearInterval(reloj); curso.p = i; guarda(); const x = ex.lee[i], todas = ex.lee.flatMap((y) => y.ps), van = () => todas.filter((q) => curso.resp[q.n] !== undefined).length;
    const hueco = (j) => { const q = x.ps[j - 1], r = curso.resp[q.n]; return `<span class="tq-hueco${r === undefined ? '' : ' lleno'}" data-h="${q.n}">${r === undefined ? q.n : q.ops[r]}</span>`; };
    const cuestion = (q) => `<fieldset data-n="${q.n}"><legend lang="en"><b>${q.n}.</b> ${q.texto.replace(/-{3,}/, '<span class="tq-raya">-------</span>')}</legend><button class="tq-marca" aria-pressed="${curso.marcas.includes(q.n)}" aria-label="Marcar la pregunta ${q.n} para volver" title="Marcar para volver"><svg viewBox="0 0 24 24" width="20" height="20" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round" aria-hidden="true"><path d="M6 21V4h12l-3 4.500L18 13H6"/></svg></button>${opciones(q)}</fieldset>`;
    const primera = ex.lee.findIndex((y) => y.parte === x.parte) === i;
    pantalla(`<section class="tq tq-corre tq-lee">${barra(`Part ${x.parte}`, van(), todas.length, `<button class="tq-reloj" id="mapa" title="Ver todas las preguntas"><time>${min(curso.queda)}</time></button>`)}
      ${primera ? `<p class="tq-dice" lang="en">${reglas[x.parte][1]}</p>` : ''}
      <div class="${x.textos.length ? 'tq-lados' : ''}">${x.textos.length ? `<div class="tq-textos"><p class="tq-ref" lang="en"><b>Questions ${x.n}-${x.n + x.ps.length - 1}</b> refer to the following ${x.textos.map((d) => d.tipo).join(', ').replace(/, ([^,]*)$/, ' and $1')}.</p>${x.textos.map((d) => documento(d, undefined, x.parte === 6 ? hueco : null)).join('')}</div>` : ''}<div class="tq-tres">${x.ps.map(cuestion).join('')}</div></div>
      <footer class="tq-pie"><button class="b claro" id="ant"${i ? '' : ' disabled'}>Anterior</button><button class="b claro" id="todas">Ver todas</button><button class="b" id="sig">${i + 1 < ex.lee.length ? 'Siguiente' : 'Terminar'}</button></footer></section>`);
    salir();
    alElegir((n) => { app.querySelector('.tq-avance i').style.width = `${(van() / todas.length) * 100}%`; const h = app.querySelector(`[data-h="${n}"]`); if (h) { h.textContent = x.ps.find((q) => q.n === n).ops[curso.resp[n]]; h.classList.add('lleno'); } });
    app.querySelectorAll('.tq-marca').forEach((b) => { b.onclick = () => { const n = +b.parentElement.dataset.n, si = !curso.marcas.includes(n); curso.marcas = si ? [...curso.marcas, n] : curso.marcas.filter((y) => y !== n); b.setAttribute('aria-pressed', si); guarda(); }; });
    app.querySelector('#ant').onclick = () => lectura(i - 1); app.querySelector('#sig').onclick = () => (i + 1 < ex.lee.length ? lectura(i + 1) : entrega()); app.querySelector('#todas').onclick = app.querySelector('#mapa').onclick = mapa;
    // El reloj cuenta tiempo real: si el navegador duerme la pestaña, al volver se descuenta.
    let ultimo = Date.now(); const yo = vez; reloj = setInterval(() => {
      const t = app.querySelector('.tq-reloj time'); if (!t || yo !== vez) { clearInterval(reloj); return; }
      const a = Date.now(), antes = curso.queda; curso.queda -= (a - ultimo) / 1000; ultimo = a; t.textContent = min(curso.queda); t.parentElement.classList.toggle('poco', curso.queda < 300);
      if (antes >= 300 && curso.queda < 300) avisa('Quedan 5 minutos'); if (Math.floor(curso.queda / 5) !== Math.floor(antes / 5)) guarda();
      if (curso.queda <= 0) { document.querySelectorAll('.tq-dialogo').forEach((d) => d.close()); termina(); avisa('Se acabó el tiempo'); }
    }, 500);
  }
  function mapa() {
    const d = document.createElement('dialog'); d.className = 'tq-dialogo ancha';
    d.innerHTML = `<h2>Todas las preguntas</h2><div class="tq-mapa">${ex.lee.flatMap((x, i) => x.ps.map((q) => `<button data-i="${i}" data-n="${q.n}" class="${curso.resp[q.n] === undefined ? '' : 'si'}${curso.marcas.includes(q.n) ? ' mira' : ''}">${q.n}</button>`)).join('')}</div><p class="nota">Las oscuras ya están contestadas. El punto amarillo es una que marcaste.</p><div class="fila"><button class="b claro" id="cierra">Volver</button><button class="b" id="fin">Terminar el examen</button></div>`;
    document.body.append(d); d.onclose = () => d.remove(); d.querySelector('#cierra').onclick = () => d.close(); d.querySelector('#fin').onclick = () => { d.close(); entrega(); };
    d.querySelectorAll('[data-i]').forEach((b) => { b.onclick = () => { d.close(); lectura(+b.dataset.i); app.querySelector(`fieldset[data-n="${b.dataset.n}"]`)?.scrollIntoView({ block: 'center' }); }; }); d.showModal();
  }
  function entrega() {
    const f = ex.lee.flatMap((x) => x.ps).filter((q) => curso.resp[q.n] === undefined).length;
    pregunta('¿Terminar el examen?', f ? `Te ${f === 1 ? 'queda 1 pregunta' : `quedan ${f} preguntas`} sin contestar. Fallar no resta puntos, así que conviene contestar todas.` : 'Contestaste todas las preguntas de Reading.', 'Terminar', termina);
  }
  function termina() {
    para(); const r = califica(ex, curso.resp), p = k.prog(), hechas = r.l.filter((q) => q.dijo !== null);
    pon(ULTIMO, { semilla: curso.semilla, corto: curso.corto, resp: curso.resp }); pon(CURSO, null);
    for (const q of hechas) { P.contar(p, q.ok); if (tema[q.lec]) P.medir(p, `L|${q.lec}`, 'elige', +q.ok); }
    p.toeic = [...p.toeic, [P.fecha(), r.L, r.R, r.l.length, r.nivel]].slice(-20); p.sugerido = r.estudia; P.cerrarSesion(p, 'nivel', r.l.filter((q) => q.ok).length, r.l.length); guardar();
    resultado(r);
  }

  /* ---------- Resultado ---------- */
  const nombreLec = (id) => (tema[id] ? tema[id].nombre : 'Conversaciones y lecturas'), nivelLec = (id, r) => tema[id]?.nivel || (r.estudia === 'A0' ? 'A1' : r.estudia), irLec = (id, r) => (tema[id] ? `#leccion-${id}` : `#historias-${nivelLec(id, r).toLowerCase()}`);
  function resultado(r, viejo) {
    para(); const T = r.L + r.R, mal = r.l.filter((q) => !q.ok).length, margen = ex.corto ? 100 : 50, abajo = Math.max(10, T - margen), arriba = Math.min(990, T + margen), bien = r.l.length - mal;
    const seccion = (cual, nombre, p, [ok, n], niv) => `<div class="tq-sec"><h3>${nombre}</h3><p><b data-sube="${p}">${p}</b><span>de 495</span><b class="chip n${niv}">${niv}</b></p><div class="tq-regla-n" role="img" aria-label="${p} de 495, nivel ${niv}"><i style="--w:${(p / 495) * 100}%"></i>${MINIMOS[cual].map(([id, m]) => `<em style="left:${(m / 495) * 100}%"><s></s>${id}</em>`).join('')}</div><small>${ok} de ${n} correctas</small></div>`;
    const fila = ([nombre, [ok, n]], i) => `<div class="tq-fila"><span>${nombre}</span><span class="tq-tira"><i style="--w:${(ok / n) * 100}%;--i:${i}"></i></span><b>${ok} de ${n}</b></div>`;
    const nivel = niveles.find((n) => n.id === r.nivel), grupos = r.lec.slice(0, 8);
    pantalla(`<section class="ancho tq tq-fin">${viejo ? atras('#toeic', 'Volver al examen') : ''}
      <div class="tq-total n${r.nivel}"><div><p>Puntaje aproximado</p><p class="cifra" data-sube="${T}">${T}</p><p>Entre ${abajo} y ${arriba} de 990</p></div><div class="tq-nivel"><b class="letra">${r.nivel}</b><span>${nivel.nombre}</span></div></div>
      <p class="nota">No es un resultado oficial.${ex.corto ? ' El examen corto trae menos preguntas, por eso el margen es más grande.' : ''} El nivel general es el más bajo de las dos secciones.</p>
      <div class="tq-secs">${seccion('L', 'Listening', r.L, r.bienL, r.nivelL)}${seccion('R', 'Reading', r.R, r.bienR, r.nivelR)}</div>
      <div class="fila">${mal ? `<button class="b" id="errores">Ver mis ${mal} errores</button>` : ''}<button class="b claro" id="todo">Ver todas</button><a class="b claro" href="#nivel-${r.estudia.toLowerCase()}">Estudiar en ${r.estudia}</a></div>
      ${grupos.length ? `<h2>Qué repasar primero</h2><div class="plan suelto tq-lecs">${grupos.map((g, i) => `<a href="${irLec(g.id, r)}" style="--i:${i}"><span class="chip n${nivelLec(g.id, r)}">${nivelLec(g.id, r)}</span><span>${nombreLec(g.id)}<small>${g.mal === 1 ? '1 error' : `${g.mal} errores`} en ${g.n} ${g.n === 1 ? 'pregunta' : 'preguntas'}</small></span><b>Repasar</b></a>`).join('')}</div>${grupos.some((g) => tema[g.id] && !tema[g.id].lectura) ? '<div class="fila tq-aire"><button class="b claro" id="practica">Practicar lo que fallé</button></div>' : ''}` : ''}
      <div class="tq-secs"><div><h2>Por parte</h2>${Object.entries(r.partes).map(([p, v]) => [`${p}. ${PARTES[p]}`, v]).map(fila).join('')}</div><div><h2>Por habilidad</h2>${Object.entries(r.habs).sort(([, a], [, b]) => a[0] / a[1] - b[0] / b[1]).map(([h, v]) => [HAB[h], v]).map(fila).join('')}</div></div>
      <div class="fila tq-aire"><a class="b claro" href="#inicio">Volver al inicio</a></div></section>`);
    if (!viejo) Son.sonar(bien / r.l.length > 0.5 ? 'fin' : 'toc');
    if (!quieto.matches) app.querySelectorAll('[data-sube]').forEach((b) => { const n = +b.dataset.sube, t0 = performance.now(), sube = (t) => { const x = Math.min(1, Math.max(0, t - t0) / 1300); b.textContent = Math.round(n * (1 - (1 - x) ** 3)); if (x < 1 && b.isConnected) requestAnimationFrame(sube); }; requestAnimationFrame(sube); });
    const va = (id, f) => { const b = app.querySelector(id); if (b) b.onclick = f; };
    va('#errores', () => revisa(r, r.l.filter((q) => !q.ok))); va('#todo', () => revisa(r, r.l)); va('#practica', () => k.practica(r.lec.filter((g) => tema[g.id] && !tema[g.id].lectura).slice(0, 5).map((g) => g.id)));
  }

  /* ---------- Repaso: una pregunta por pantalla, primero lo corto ---------- */
  const conocidas = (t) => t.replace(/<[^>]*>|&#?\w+;|[A-Za-z][A-Za-z']*/g, (w) => (w[0] === '<' || w[0] === '&' || !significado(w) ? w : palabras(w)));
  function revisa(r, l, i = 0) {
    corta(); const q = l[i], x = q.de, dijo = q.dijo, cuando = (s) => `style="--i:${s}"`;
    const prueba = (t) => { let s = t, hay = false; for (const e of q.prueba) if (s.includes(e)) { s = s.replace(e, `\u0001${e}\u0002`); hay = true; } s = conocidas(s); return hay ? s.replace(/\u0001/g, '<mark class="tq-prueba">').replace(/\u0002/g, '</mark>') : s; };
    const voz = (c, t) => `<button class="tq-toca" data-c="${c}" aria-label="${t}" title="${t}">${TOCA}</button>`;
    let contexto = '';
    if (x.parte === 1) contexto = `<figure class="tq-foto"><img src="toeic/fotos/${x.foto}.webp" alt="${x.ve}"></figure>`;
    else if (x.parte === 2) contexto = `<div class="tq-globo">${voz('1', 'Escuchar la pregunta')}<p lang="en">${conocidas(x.dice)}</p></div>`;
    else if (x.parte < 5) contexto = `${x.tabla ? tabla(x.tabla.filas, x.tabla.t) : ''}<div class="tq-guion"><button class="b claro" id="entero">${TOCA}&nbsp;Escuchar todo</button>${x.lineas.map(([v, t], j) => `<div class="tq-linea" data-l="${j + 1}"><img src="figuras/chicas/personas/${CARA[x.voces[v]]}.webp" alt="" width="40" height="40"><div><small>${ACENTO[x.voces[v]]}</small><p lang="en">${prueba(t)}</p></div>${voz(j + 1, 'Escuchar esta parte')}</div>`).join('')}</div>`;
    else if (x.parte === 5) contexto = `<p class="tq-frase" lang="en">${conocidas(q.texto).replace(/-{3,}/, `<span class="tq-cae">${dijo !== null && !q.ok ? `<s>${q.ops[dijo]}</s>` : ''}<b>${q.ops[q.buena]}</b></span>`)}</p>`;
    else if (x.parte === 6) contexto = documento(x.textos[0], conocidas, (j) => { const y = x.ps[j - 1]; return y.n === q.n ? `<span class="tq-cae">${dijo !== null && !q.ok ? `<s>${q.ops[dijo]}</s>` : ''}<b>${q.ops[q.buena]}</b></span>` : `<b>${y.ops[y.buena]}</b>`; });
    else contexto = x.textos.map((d) => documento(d, prueba)).join('');
    // En las partes 1 y 2 las opciones son los cortes 5 en adelante.
    const suenaOp = (j) => (x.parte < 3 ? voz(5 + q.orden[j], 'Escuchar esta opción') : '');
    const ops = `<ol class="tq-res" lang="en">${q.ops.map((o, j) => `<li class="${j === q.buena ? 'bien' : j === dijo ? 'mal' : ''}"><b>${LETRAS[j]}</b><span>${x.parte < 3 ? conocidas(o) : o}</span>${j === q.buena ? '<em lang="es">Correcta</em>' : j === dijo ? '<em lang="es">La tuya</em>' : ''}${suenaOp(j)}</li>`).join('')}</ol>`;
    const lec = tema[q.lec], frase = q.es || x.es || (x.parte === 1 ? x.ve : '');
    const pasos = [
      frase && [x.parte === 1 ? 'Qué se ve' : 'Qué dice', `<p>${frase}</p>`],
      ['La pista', `<p>${q.p}</p>${q.prueba.length ? `<blockquote lang="en">${q.prueba.map((e) => `<mark class="tq-prueba">${e}</mark>`).join('<br>')}</blockquote>` : ''}`],
      [`Por qué no las otras`, `<ul class="tq-no">${q.ops.map((o, j) => (j === q.buena ? '' : `<li${j === dijo ? ' class="mia"' : ''}><b lang="en">${LETRAS[j]}. ${o}</b><span>${q.notas[j]}</span></li>`)).join('')}</ul>`],
      lec && !lec.lectura && q.parte !== 7 ? ['El patrón', `<p>${ingles(porque[q.lec][0])}</p><p>${ingles(largo[q.lec])}</p><p class="tq-ojo"><b>Cuidado.</b> ${ingles(porque[q.lec][1])}</p>`] : null,
      ['Truco para el examen', `<p>${TRUCO[q.hab]}</p>`],
    ].filter(Boolean);
    pantalla(`<section class="tq tq-rev"><header class="tq-barra"><button class="enlace" id="vuelve">Resultado</button><span class="tq-avance" role="img" aria-label="${i + 1} de ${l.length}"><i style="width:${((i + 1) / l.length) * 100}%"></i></span><b>${i + 1} de ${l.length}</b></header>
      <div class="tq-cual"><span>Part ${q.parte}, pregunta ${q.n}</span><span>${HAB[q.hab]}</span></div>
      <div class="tq-lados"><div class="tq-textos">${contexto}</div>
      <div>${q.texto && x.parte > 2 && x.parte !== 5 ? `<h1 class="tq-pide" lang="en">${conocidas(q.texto)}</h1>` : ''}${ops}
        <div class="tq-corto ${q.ok ? 'si' : 'no'}"><h2>${q.ok ? 'La acertaste' : dijo === null ? 'La dejaste en blanco' : 'Por qué'}</h2><p>${q.p}</p>${!q.ok && dijo !== null ? `<p class="tq-tuya"><b lang="en">${LETRAS[dijo]}</b>${q.notas[dijo]}</p>` : ''}</div>
        <button class="b claro tq-mas" aria-expanded="false">Explicación completa</button>
        <div class="tq-largo" hidden>${pasos.map(([t, h], j) => `<section ${cuando(j)}><h3><i>${j + 1}</i>${t}</h3>${h}</section>`).join('')}</div>
        <a class="tq-lec" href="${irLec(q.lec, r)}"><span class="chip n${nivelLec(q.lec, r)}">${nivelLec(q.lec, r)}</span><span><small>Repasa esta lección</small>${nombreLec(q.lec)}</span><b>Ir</b></a></div></div>
      <footer class="tq-pie"><button class="b claro" id="ant"${i ? '' : ' disabled'}>Anterior</button><button class="b" id="sig">${i + 1 < l.length ? 'Siguiente' : 'Ver qué repasar'}</button></footer></section>`);
    activar(app, () => '');
    app.querySelector('#vuelve').onclick = () => { corta(); resultado(r, true); }; app.querySelector('#ant').onclick = () => revisa(r, l, i - 1); app.querySelector('#sig').onclick = () => (i + 1 < l.length ? revisa(r, l, i + 1) : (corta(), resultado(r, true)));
    const mas = app.querySelector('.tq-mas'), zona = app.querySelector('.tq-largo'); mas.onclick = () => { zona.hidden = !zona.hidden; mas.setAttribute('aria-expanded', !zona.hidden); mas.textContent = zona.hidden ? 'Explicación completa' : 'Ocultar la explicación'; if (!zona.hidden) zona.scrollIntoView({ block: 'nearest', behavior: quieto.matches ? 'auto' : 'smooth' }); };
    // Al oír, se pinta la línea que está sonando.
    const lineas = [...app.querySelectorAll('.tq-linea')];
    const oye = async (cs) => { if (Son.volumen('voz') === 0) Son.ponVolumen('voz', 100); corta(); const yo = vez; try { calla(true); const b = await traeAudio(x.n); for (const c of cs) { if (yo !== vez) return; lineas.forEach((e) => e.classList.toggle('suena', +e.dataset.l === c)); await toca(b, x.cortes[c]); } } catch { avisa('No se pudo cargar el audio. Revisa tu conexión.'); } if (yo === vez) { lineas.forEach((e) => e.classList.remove('suena')); calla(false); } };
    app.querySelectorAll('.tq-toca').forEach((b) => { b.onclick = () => oye([+b.dataset.c]); }); const en = app.querySelector('#entero'); if (en) en.onclick = () => oye(x.lineas.map((_, j) => j + 1));
    app.querySelector('.tq-textos .tq-prueba')?.closest('.tq-linea')?.classList.add('clave');
  }
  return { ruta: (h) => { if (h === 'toeic' || h === 'nivel') portada(); else creditos(); }, para, preguntas };
}
