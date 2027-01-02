// La hoja que se abre encima del ejercicio: explicación completa y ayuda para
// recordar una palabra, para no tener que salir a buscar nada.
import { significado } from '../data/diccionario.js';
import { porque } from '../data/porque.js';
import { FORMAS_LARGO, largo, TIPOS_LARGO } from '../data/porque-largo.js';
import { tema } from '../data/temas.js';
import { verbos } from '../data/verbos.js';
import { renglones } from './hora.js';
import { ingles } from './ingles.js';
import { decirPalabra } from './voz.js';

const FORMAS = ['b', 's', 'p', 'pp', 'g'], TIPO = { n: 'noun', v: 'verb', j: 'adjective', r: 'adverb' };
const deForma = new Map(); for (const v of verbos) for (const f of FORMAS) if (!deForma.has(v[f])) deForma.set(v[f], v);
for (const [w, b] of [['am', 'be'], ['are', 'be'], ['were', 'be']]) deForma.set(w, verbos.find((v) => v.b === b));
const en = (t) => `<b lang="en">${t}</b>`;
const AUX = /^(has|have|had|will|would|be|been|is|are|am|was|were)$/;
// El verbo que hay en una respuesta, sin contar los ayudantes si hay otro.
export function verboDe(t) { const l = t.toLowerCase().split(' ').filter((w) => deForma.has(w)); return deForma.get(l.filter((w) => !AUX.test(w)).at(-1) || l[0]); }
export const tapada = (t) => t.split(' ').map((w) => (w.length < 3 ? `${w[0]}${'_'.repeat(w.length - 1)}` : [...w].map((c, i) => (i && i % 2 && /\p{L}/u.test(c) ? '_' : c)).join(''))).map((w) => `<span class="nb">${[...w].join(' ')}</span>`).join(' &nbsp; ');

export function tablaVerbo(v, activa) {
  return `<table class="tabla"><caption>${en(v.b)}: ${v.es}</caption>${FORMAS.map((f) => `<tr${f === activa ? ' class="esta"' : ''}><th>${FORMAS_LARGO[f][0]}</th><td><button class="dila" data-w="${v[f]}" lang="en">${v[f]}</button></td></tr>`).join('')}</table>`;
}
const dice = (w) => { const s = significado(w); return s ? `${en(w)}: ${s.es}${s.nota ? ` <small>(${ingles(s.nota)})</small>` : ''}` : ''; };

let hoja;
export function abreHoja(html, alCerrar) {
  if (!hoja) { hoja = document.createElement('dialog'); hoja.className = 'explica'; document.body.append(hoja); hoja.addEventListener('click', (e) => { if (e.target === hoja) hoja.close(); }); }
  hoja.innerHTML = `<div class="dentro">${renglones(html)}</div><div class="fila"><button class="b" id="cierra">Entendido</button></div>`;
  hoja.onclose = () => alCerrar?.();
  hoja.querySelector('#cierra').onclick = () => hoja.close();
  hoja.querySelectorAll('.dila').forEach((b) => { b.onclick = () => decirPalabra(b.dataset.w).catch(() => {}); });
  hoja.showModal(); hoja.querySelector('.dentro').scrollTop = 0;
  return hoja;
}
export const cierraHoja = () => { if (hoja?.open) { hoja.onclose = null; hoja.close(); } };

// Explicación completa de una pregunta de lección. dicho: lo que respondió la persona.
export function deLeccion(q, dicho) {
  const x = tema[q.tema], [idea, cuidado, motivos] = porque[q.tema], v = !q.texto && verboDe(q.buena), pista = [...(q.texto || q.frase).matchAll(/\[(.+?)\]/g)].map((m) => m[1]).join(' … ');
  const suya = dicho && dicho.toLowerCase() !== q.buena.toLowerCase() && dicho.split(' ').length < 4 ? dicho.split(' ').map(dice).filter(Boolean).join('<br>') : '';
  return `<h2>Por qué va ${en(q.buena)}</h2>
    ${q.texto ? '' : `<p class="completa" lang="en">${q.frase.replace(/\[/g, '<mark>').replace(/\]/g, '</mark>').replace('___', `<b class="p p-${q.tipo || 'x'}">${q.buena}</b>`)}</p>`}${q.es ? `<p>${q.es}</p>` : ''}
    <h3>La pista</h3><p>${pista.length < 90 ? `Mira ${en(pista)}. ` : ''}${ingles(q.porque)}</p>
    ${q.nota ? `<h3>¿Suena raro?</h3><p>${ingles(q.nota)}</p>` : ''}
    ${suya ? `<h3>Lo que pusiste</h3><p>${suya}</p>` : ''}
    <h3>Cómo funciona</h3><p>${ingles(idea)}</p><p>${ingles(largo[q.tema])}</p>
    <h3>Los casos de este tema</h3><ul>${x.patrones.map((p, i) => `<li><span lang="en">${p[0].replace('_', en(p[1]))}</span>${ingles(motivos[i])}</li>`).join('')}</ul>
    ${v ? `<h3>Las formas del verbo</h3>${tablaVerbo(v)}` : ''}
    <h3>Cuidado</h3><p>${ingles(cuidado)}</p>`;
}
export const deTipos = (tipos, frase) => `<h2>Cómo reconocer cada pieza</h2>${frase ? `<p class="completa" lang="en">${frase}</p>` : ''}${tipos.map((t) => `<h3 lang="en" class="c-${t}">${TIPO[t]}</h3><ul>${TIPOS_LARGO[t].map((l) => `<li>${ingles(l)}</li>`).join('')}</ul>`).join('')}`;
export const deVerbo = (v, f, frase, buena) => `<h2>${f ? `Por qué va ${en(buena)}` : en(v.b)}</h2>${frase ? `<p class="completa" lang="en">${frase.replace('___', `<b class="p p-v">${buena}</b>`)}</p>` : ''}
  ${f ? `<h3>${FORMAS_LARGO[f][0]}</h3><p>${ingles(FORMAS_LARGO[f][1])}</p>` : ''}<p>${v.irregular ? `${en(v.b)} es irregular: su pasado y su participio se aprenden de memoria.` : `${en(v.b)} es regular: el pasado y el participio son iguales y llevan ${en('-ed')}.`}${v.quieto ? ' Casi nunca se usa con -ing.' : ''}</p>
  <h3>Todas sus formas</h3>${tablaVerbo(v, f)}<h3>Cuándo se usa cada una</h3><ul>${FORMAS.map((k) => `<li>${en(v[k])}${ingles(FORMAS_LARGO[k][1])}</li>`).join('')}</ul>`;

// Botón "¿No te acuerdas?": significado, formas y la mitad de las letras. Si pide ver
// la palabra entera, alVer() lo anota: vale medio punto y vuelve a salir.
export const AYUDA = '<button class="enlace" type="button" id="ayuda">¿No te acuerdas?</button>';
export function ponAyuda(zona, { buena, es, regla = '', alVer }) {
  const b = zona.querySelector('#ayuda'), e = zona.querySelector('.escribe input'); if (!b) return;
  b.onclick = () => {
    const v = verboDe(buena), s = es || buena.split(' ').map(dice).filter(Boolean).join('<br>');
    // La tabla no marca cuál va: eso lo dice la regla.
    const h = abreHoja(`<h2>Ayuda</h2><p class="completa" lang="en">${tapada(buena)}</p><h3>Qué significa</h3><p>${es ? s : s.replaceAll(new RegExp(`<b lang="en">${buena.split(' ').join('|')}</b>`, 'gi'), en('…'))}</p>${v ? `<h3>Las formas del verbo</h3>${tablaVerbo(v)}` : ''}${regla ? `<h3>La regla</h3><p>${ingles(regla)}</p>` : ''}<p><button class="b claro" id="verla">Ver la palabra</button></p><p class="nota">Si la ves, vale medio punto y la practicas otra vez.</p>`, () => e?.focus({ preventScroll: true }));
    h.querySelector('#verla').onclick = (ev) => { alVer(); ev.target.outerHTML = `<b class="completa" lang="en">${buena}</b>`; decirPalabra(buena).catch(() => {}); };
  };
}
