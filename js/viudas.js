// Ninguna palabra queda sola en el último renglón de una oración. Primero se intenta que suba, con la letra
// un poco más chica (hasta 9 %); si no cabe, el texto se angosta para que bajen dos palabras o más.
// Solo cambia estilos del cuadro, nunca el texto. Cada renglón separado a propósito (pregunta / respuesta) cuenta aparte.
const TEXTOS = '.frase:not(.dialogo),.globo-d,.hoja,.pide,.tr,.da,.idea h1,.idea p,.ejemplo,.completa,.suelta,.resp h2,.resp p,.pie>span,.ops button,.tq-frase,.tq-pide,.tq-globo,.tq-ops label,.tq-res li,.tq legend,.tq-doc p,.tq-dice,.tq-ref,.tq-linea p,.tq-no span,.tq-regla p';
const ACHICA = '.frase,.pide,.tr,.globo-d,.tq-frase,.tq-pide', LETRAS = [.97, .94, .91], PASO = 8, ANGOSTO = .55;

// Un signo nunca se separa de su palabra. El navegador sí corta entre un botón o un espacio en blanco y el punto
// que le sigue, así que van juntos en un .nb. Si la palabra es la última de un grupo marcado, los une U+2060.
const AIRE = /^(BR|IMG|svg|INPUT)$/, DE_LETRAS = /[\p{L}\p{N}]/u;
const bloque = (e) => /^(inline-block|inline-flex)$/.test(getComputedStyle(e).display);
const orilla = (e, cual) => { let x = e; while (x && x.nodeType === 1 && !bloque(x)) x = x[cual]; return x?.nodeType === 1; };
function pega(el) {
  const textos = [], w = document.createTreeWalker(el, NodeFilter.SHOW_TEXT); while (w.nextNode()) textos.push(w.currentNode);
  for (let t of textos) {
    if (t.parentElement.closest('.nb,.hueco,.tq-hueco,.tq-cae,button')) continue;
    const guion = t.data.replace(/(^|[\s(])-(?=\p{L})/gu, '$1-\u2060'); if (guion !== t.data) t.data = guion; // -ing y -s tampoco se parten
    const a = t.previousSibling, pre = t.data.match(/^[^\s\u2060]+/)?.[0];
    if (a?.nodeType === 1 && pre && !AIRE.test(a.nodeName) && !a.matches('.oir') && orilla(a, 'lastChild')) {
      if (bloque(a) || a.matches('.nb')) {
        let n = a; if (!a.matches('.nb')) { n = document.createElement('span'); n.className = 'nb'; a.replaceWith(n); n.append(a); }
        n.append(pre); t.data = t.data.slice(pre.length);
      } else t.data = `\u2060${t.data}`;
    }
    const b = t.nextSibling, fin = t.data.match(/[^\s\u2060]+$/)?.[0];
    if (b?.nodeType === 1 && fin && !AIRE.test(b.nodeName) && !b.matches('.oir') && orilla(b, 'firstChild')) {
      if (bloque(b) || b.matches('.nb')) {
        let n = b; if (!b.matches('.nb')) { n = document.createElement('span'); n.className = 'nb'; b.replaceWith(n); n.append(b); }
        n.prepend(fin); t.data = t.data.slice(0, -fin.length);
      } else t.data += '\u2060';
    }
  }
}

// Renglones de cada oración: [[palabras del renglón 1, del 2...], ...]. Un signo suelto cuenta 0 palabras.
// l.aire es el espacio que va antes de la última palabra.
function oraciones(el) {
  const todas = [[]], corta = () => { if (todas.at(-1).length) todas.push([]); pegada = false; aire = null; }, r = document.createRange();
  const pre = /^pre/.test(getComputedStyle(el).whiteSpace); let pegada = false, cuenta = false, antes = 0, aire = null;
  const pon = (x, letras) => {
    const l = todas.at(-1), baja = !l.length || x.left < antes - 1;
    if (baja) { l.push(0); cuenta = false; } else if (!pegada) cuenta = false;
    if (letras && !cuenta) { l[l.length - 1]++; cuenta = true; if (!pegada) l.aire = aire; }
    antes = x.left; pegada = true;
  };
  (function anda(n) {
    for (const h of n.childNodes) {
      if (h.nodeType === 3) {
        const vacio = !!h.parentElement.closest('.hueco,.tq-hueco');
        for (const m of h.data.matchAll(vacio ? /[^]+/g : /[^\s\u2060]+|\s+/g)) {
          if (!vacio && /^\s/.test(m[0])) { if (pre && m[0].includes('\n')) corta(); else aire = [h, m.index, m[0].length]; pegada = false; continue; }
          r.setStart(h, m.index); r.setEnd(h, m.index + m[0].length); const x = r.getClientRects()[0]; if (x) pon(x, vacio || DE_LETRAS.test(m[0]));
        }
      } else if (h.nodeName === 'BR') corta();
      else if (h.nodeType === 1 && !/^(svg|IMG|INPUT)$/.test(h.nodeName) && !h.matches('.oir')) {
        const b = h !== el && /^(block|grid|flex|list-item)$/.test(getComputedStyle(h).display);
        if (b) corta(); anda(h); if (b) corta();
      }
    }
  })(el);
  return todas.filter((l) => l.length);
}
// Cuántas oraciones terminan con una palabra sola. Dos palabras en dos renglones no tienen arreglo al angostar.
const sola = (l) => l.length > 1 && (l.at(-1) === 0 || (l.at(-1) === 1 && l.reduce((a, b) => a + b) > 2));
export const solas = (el) => oraciones(el).filter(sola).length;

const limpia = (el) => { if (!('viudas' in el.dataset)) return; for (const p of ['font-size', 'max-width', 'padding-left', 'padding-right']) if (p !== 'font-size' || el.matches(ACHICA)) el.style.removeProperty(p); delete el.dataset.viudas; };
function arregla(el, denuevo) {
  if (!el.offsetWidth) return;
  pega(el);
  if (denuevo) limpia(el); else if ('viudas' in el.dataset && !solas(el)) return;
  limpia(el);
  let mejor = solas(el); if (!mejor) return;
  const c = getComputedStyle(el), letra = parseFloat(c.fontSize), izq = parseFloat(c.paddingLeft), der = parseFloat(c.paddingRight), ancho = el.clientWidth, alto = el.scrollHeight;
  const cabia = alto <= el.clientHeight + 1, globo = el.matches('.globo-d'), centro = c.textAlign === 'center', hoja = el.matches('.hoja');
  el.dataset.viudas = '';
  if (el.matches(ACHICA)) { for (const t of LETRAS) { if (letra * t < 14) break; el.style.fontSize = `${letra * t}px`; if (!solas(el)) return; } el.style.fontSize = ''; }
  const angosta = (x) => {
    if (globo) { el.style.maxWidth = x ? `${ancho - x}px` : ''; return; }
    el.style.paddingRight = x ? `${der + (centro ? x / 2 : x)}px` : ''; if (centro) el.style.paddingLeft = x ? `${izq + x / 2}px` : '';
  };
  let va = 0; const tope = ancho * (hoja ? .2 : 1 - ANGOSTO);
  for (let x = PASO; x <= tope && mejor; x += PASO) {
    angosta(x); if (el.scrollWidth > el.clientWidth + 1 || (hoja && cabia && el.scrollHeight > el.clientHeight + 1)) break;
    const n = solas(el); if (n < mejor) { mejor = n; va = x; }
  }
  angosta(va);
  // Lo que todavía falte se arregla por oración: las dos últimas palabras quedan unidas, si caben juntas.
  if (mejor) for (const l of oraciones(el).filter(sola)) {
    if (!l.aire) continue; const [n, i, k] = l.aire, era = n.data; n.data = `${era.slice(0, i)}\u00a0${era.slice(i + k)}`; if (el.scrollWidth > el.clientWidth + 1) n.data = era;
  }
  // Un cuadro con el alto ya apartado crece si hizo falta otro renglón.
  if (el.style.height && el.scrollHeight > el.offsetHeight) el.style.height = `${el.scrollHeight + 4}px`;
}
export function viudas(zona = document, denuevo = true) { for (const el of zona.querySelectorAll(TEXTOS)) arregla(el, denuevo); mira.takeRecords(); }
// Antes de volver a medir las letras, el texto recupera su ancho.
export function sueltaViudas(zona = document) { zona.querySelectorAll('[data-viudas]').forEach(limpia); }

// Al responder, tapar o traducir cambia el texto: se revisa solo lo que cambió, antes de que se dibuje.
const mira = new MutationObserver((l) => {
  const ya = new Set();
  for (const m of l) {
    const t = m.target.nodeType === 1 ? m.target : m.target.parentElement; if (!t?.isConnected) continue;
    const suyo = t.closest(TEXTOS); if (suyo) ya.add(suyo); else for (const n of m.addedNodes) if (n.nodeType === 1) { if (n.matches(TEXTOS)) ya.add(n); n.querySelectorAll(TEXTOS).forEach((x) => ya.add(x)); }
  }
  for (const el of ya) if (el.isConnected) arregla(el, false);
  mira.takeRecords(); // lo que se acaba de acomodar no cuenta como cambio
});
mira.observe(document.body, { childList: true, characterData: true, subtree: true });
new MutationObserver((l) => { if (l.some((m) => /\bglosas\b/.test(m.oldValue || '') !== document.body.classList.contains('glosas'))) viudas(); }).observe(document.body, { attributes: true, attributeFilter: ['class'], attributeOldValue: true });
