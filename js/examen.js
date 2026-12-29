// Examen final de un nivel: 10, 20 o 30 preguntas de todos sus temas. No se traduce, no se oye
// y no se dice si estuvo bien hasta el final. Lo que falle va a la lista de fallos.
import { empieza, tardo } from './crono.js';
import { LARGOS, armaExamen, suelta } from '../data/examen.js';
import { niveles } from '../data/temas.js';
import { compara } from './ortografia.js';
import * as P from './progreso.js';

export const claveDe = (n) => `examen-${n.toLowerCase()}`;
export const medallaEx = (p, n, largo) => Math.max(0, ...(p.sesiones[claveDe(n)] || []).filter((s) => !largo || s[2] === largo).map((s) => P.medalla(P.quinto(s[1], s[2]))));
const limpio = (t) => t.trim().replace(/[<>&]/g, '');
export function califica(d, dicho) {
  if (!dicho) return 0;
  if (d.tipo !== 'escribe') return dicho === d.buena ? 1 : 0;
  if (suelta(dicho) === suelta(d.buena) || suelta(dicho) === d.otra) return 1;
  const malas = (d.q?.opciones.slice(1) || []).map((o) => o[0].toLowerCase());
  return compara(dicho, d.buena, (w) => malas.includes(w) || w === d.base?.toLowerCase() || d.existe?.(w)).valor;
}

export function hazExamen(k) {
  const { app, pantalla, cabeza, cierre, FORMA, foto, marcas, ingles, metal, guardar, historias } = k;
  const HUECO = '<span class="hueco" role="img" aria-label="espacio en blanco">&nbsp;</span>', plano = (t) => t.replace(/[[\]]/g, '');
  const frase = (t) => `<p class="frase centro" lang="en">${plano(t).replace('___', HUECO)}</p>`;

  function elegir(n) {
    const dir = claveDe(n.id);
    pantalla(`<section class="ancho unidad"><div class="cabe">${k.atras(`#nivel-${n.id.toLowerCase()}`, `Volver a ${n.id}`)}<span class="chip n${n.id}">${n.id}</span><h1>Examen final ${n.id}</h1></div>
      <p>Entran todos los temas del nivel. No hay pistas, traducción ni audio, y las respuestas se ven al final. Se pasa con 80.</p>
      <h2>¿Cuántas preguntas?</h2>
      <div class="largos">${LARGOS.map((l) => { const e = medallaEx(k.prog(), n.id, l), s = (k.prog().sesiones[dir] || []).filter((x) => x[2] === l); return `<button class="carta n${n.id}${metal(e)}" data-l="${l}"><b class="letra">${l}</b><span>${s.length ? `Tu mejor nota: ${Math.floor(Math.max(...s.map((x) => x[1] / x[2])) * 100)}` : 'preguntas'}</span></button>`; }).join('')}</div>
      <p class="nota">Si no sabes una, déjala y sigue. En las de escribir, casi bien vale medio punto y si solo falta el apóstrofo, 0.75.</p></section>`);
    app.querySelectorAll('.largos button').forEach((b) => { b.onclick = () => corre(n, armaExamen(n.id, +b.dataset.l, { nueva: k.nueva, historia: historias.deExamen, unica: k.unica })); });
  }

  const PIDE = { elige: 'Elige la respuesta', escribe: 'Escribe lo que falta', oracion: '¿Cuál oración está bien escrita?', palabra: '¿Cómo se dice?' };
  function corre(n, l) {
    const dichas = [], tiempos = [];
    const paso = () => {
      const i = dichas.length; if (i === l.length) { termina(n, l, dichas, tiempos); return; }
      const d = l[i], escribe = d.tipo === 'escribe'; let dicho = '';
      const arriba = d.tipo === 'historia' ? d.html : d.tipo === 'palabra' ? `<div class="tarjeta">${foto(d.figura, 'grande').replace(/alt="[^"]*"/, 'alt="Figura"')}</div>` : d.texto ? `<div class="hoja" lang="en">${plano(d.texto)}</div>` : '';
      const cuerpo = d.tipo === 'historia' || d.texto ? `<h1 class="pide" lang="en">${plano(d.pide || d.frase)}</h1>` : `<h1 class="pide">${PIDE[d.tipo]}</h1>${d.frase ? frase(d.frase) : ''}`;
      const oracion = (o) => plano(d.q.frase).replace('___', o);
      const ops = d.ops && `<div class="ops ${d.tipo === 'oracion' || d.ops.some((o) => o.length > (d.html ? 22 : 16)) ? 'una' : ''}" lang="en">${d.ops.map((o) => `<button aria-pressed="false">${d.tipo === 'oracion' ? oracion(o) : o}</button>`).join('')}</div>`;
      const pista = escribe ? `<p class="da">${d.es ? `${d.es}<br>` : ''}${d.base ? `Usa <b lang="en">${d.base}</b> en la forma correcta. ` : ''}${d.buena.split(' ').length > 1 ? `Son ${d.buena.split(' ').length} palabras.` : 'Es 1 palabra.'}</p>` : '';
      pantalla(`<section class="quiz examen">${cabeza(i, l.length, `#${claveDe(n.id)}`)}${arriba}${cuerpo}${pista}${ops || FORMA.replace(/<button.*<\/button>/, '')}
        <div class="resp"><div><button class="enlace" id="nose">No la sé</button></div><button class="b" id="sig" disabled>${i + 1 === l.length ? 'Entregar' : 'Siguiente'}</button></div></section>`);
      const sig = app.querySelector('#sig'), va = () => { tiempos.push(tardo()); dichas.push(dicho); paso(); };
      empieza(); sig.onclick = va; app.querySelector('#nose').onclick = () => { dicho = ''; va(); };
      if (escribe) {
        const e = app.querySelector('.escribe input'); e.focus({ preventScroll: true }); e.oninput = () => { dicho = limpio(e.value); sig.disabled = !dicho; };
        app.querySelector('.escribe').onsubmit = (ev) => { ev.preventDefault(); if (dicho) va(); };
      } else {
        const bot = [...app.querySelectorAll('.ops button')], marca = (j) => { if (!bot[j]) return; dicho = d.ops[j]; bot.forEach((b, z) => b.setAttribute('aria-pressed', z === j)); sig.disabled = false; };
        bot.forEach((b, j) => { b.onclick = () => marca(j); }); k.teclas(marca);
      }
    };
    paso();
  }

  function termina(n, l, dichas, tiempos) {
    const p = k.prog(), notas = l.map((d, i) => califica({ ...d, existe: k.existe }, dichas[i])), ok = notas.reduce((a, b) => a + b, 0), conf = [], res = [];
    l.forEach((d, i) => {
      if (d.q) {
        P.responder(p, d.q.tema, notas[i] > 0); const o = d.q.opciones.find((y) => y[0] === dichas[i]) || [dichas[i]]; res.push({ q: d.q, ok: notas[i] === 1, dicho: o });
        if (d.q.tipo && o[1] && o[1] !== d.q.tipo) { P.confundir(p, d.q.tipo, o[1]); conf.push([d.q.tipo, o[1]]); }
      } else P.contar(p, notas[i] > 0);
      k.seguir(notas[i]); P.medir(p, d.clave, `x_${d.tipo}`, notas[i], tiempos[i]);
      if (notas[i] < 1) P.fallar(p, d.clave);
    });
    P.cerrarSesion(p, claveDe(n.id), ok, l.length); guardar();
    const pasa = ok / l.length >= P.META, sigue = niveles[niveles.indexOf(n) + 1], mal = l.map((d, i) => [d, dichas[i], notas[i]]).filter((x) => x[2] < 1);
    cierre({ ok, n: l.length, conf, res, titulo: pasa ? `Examen ${n.id} aprobado` : '', tema: pasa ? ['certificate', '@m3', 'award', '@h1'] : ['@m3', 'clipboard', 'target'], salida: [`Volver a ${n.id}`, `#nivel-${n.id.toLowerCase()}`], otraTexto: 'Otro examen', otra: () => elegir(n),
      sig: mal.length ? ['Corregir mis fallos', () => { location.hash = 'repaso'; }] : sigue && [`Ir a ${sigue.id}`, () => { location.hash = `nivel-${sigue.id.toLowerCase()}`; }] });
    if (!mal.length) return;
    const bien = (d) => (d.tipo === 'palabra' ? `<b>${d.buena}</b>` : d.tipo === 'historia' || d.texto ? `${plano(d.pide || d.frase)} <b>${d.buena}</b>` : marcas(d.frase || d.q.frase).replace('___', `<b>${d.buena}</b>`));
    app.querySelector('.fin .fila').insertAdjacentHTML('afterend', `<details class="revisa" open><summary>Lo que fallaste (${mal.length})</summary><ul class="err">${mal.map(([d, dicho, v]) => `<li><p class="verpista" lang="en">${bien(d)}</p><p class="dijo">${dicho ? `Pusiste <s lang="en">${dicho}</s>${v ? ` y ganaste ${v}` : ''}.` : 'La dejaste en blanco.'} ${d.porque ? ingles(d.porque) : ''}</p></li>`).join('')}</ul></details>`);
  }
  return { ruta: (h) => { const n = niveles.find((v) => h === claveDe(v.id)); if (n) elegir(n); return !!n; } };
}
