// Ninguna palabra queda sola en el último renglón de una oración. Primero se intenta que suba, con la letra
// un poco más chica (hasta 9 %); si no cabe, el texto se angosta para que bajen dos palabras o más.
// Solo cambia estilos del cuadro, nunca el texto. Cada renglón separado a propósito (pregunta / respuesta) cuenta aparte.
const TEXTOS = '.frase:not(.dialogo),.globo-d,.hoja,.pide,.tr,.da,.idea h1,.idea p,.ejemplo,.completa,.suelta,.resp h2,.resp p,.pie>span,.ops button,.tq-frase,.tq-pide,.tq-globo,.tq-ops label,.tq-res li,.tq legend,.tq-doc p';
const ACHICA = '.frase,.pide,.tr,.globo-d,.tq-frase,.tq-pide', LETRAS = [.97, .94, .91], PASO = 8, ANGOSTO = .55;

// Renglones de cada oración: [[palabras del renglón 1, del 2...], ...]
function oraciones(el) {
  const todas = [[]], corta = () => { if (todas.at(-1).length) todas.push([]); pegada = false; }, r = document.createRange();
  const pre = /^pre/.test(getComputedStyle(el).whiteSpace); let pegada = false, antes = 0;
  const pon = (x) => {
    const l = todas.at(-1);
    if (!pegada) { if (!l.length || x.left < antes - 1) l.push(1); else l[l.length - 1]++; antes = x.left; }
    pegada = true;
  };
  (function anda(n) {
    for (const h of n.childNodes) {
      if (h.nodeType === 3) {
        for (const m of h.data.matchAll(/[^\s\u00a0]+|\s+|\u00a0+/g)) {
          if (/^[ \t\r\n]/.test(m[0])) { if (pre && m[0].includes('\n')) corta(); pegada = false; continue; }
          r.setStart(h, m.index); r.setEnd(h, m.index + m[0].length); const x = r.getClientRects()[0]; if (x) pon(x);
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
export const solas = (el) => oraciones(el).filter((l) => l.length > 1 && l.at(-1) === 1 && l.reduce((a, b) => a + b) > 2).length;

const limpia = (el) => { if (!('viudas' in el.dataset)) return; for (const p of ['font-size', 'max-width', 'padding-left', 'padding-right']) if (p !== 'font-size' || el.matches(ACHICA)) el.style.removeProperty(p); delete el.dataset.viudas; };
function arregla(el, denuevo) {
  if (!el.offsetWidth) return;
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
  // Un cuadro con el alto ya apartado crece si hizo falta otro renglón.
  if (el.style.height && el.scrollHeight > el.offsetHeight) el.style.height = `${el.scrollHeight + 4}px`;
}
export function viudas(zona = document, denuevo = true) { for (const el of zona.querySelectorAll(TEXTOS)) arregla(el, denuevo); }
// Antes de volver a medir las letras, el texto recupera su ancho.
export function sueltaViudas(zona = document) { zona.querySelectorAll('[data-viudas]').forEach(limpia); }

// Al responder, tapar o traducir cambia el texto: se revisa solo lo que cambió, antes de que se dibuje.
new MutationObserver((l) => {
  const ya = new Set();
  for (const m of l) {
    const t = m.target.nodeType === 1 ? m.target : m.target.parentElement; if (!t?.isConnected) continue;
    const suyo = t.closest(TEXTOS); if (suyo) ya.add(suyo); else for (const n of m.addedNodes) if (n.nodeType === 1) { if (n.matches(TEXTOS)) ya.add(n); n.querySelectorAll(TEXTOS).forEach((x) => ya.add(x)); }
  }
  for (const el of ya) if (el.isConnected) arregla(el, false);
}).observe(document.body, { childList: true, characterData: true, subtree: true });
new MutationObserver((l) => { if (l.some((m) => /\bglosas\b/.test(m.oldValue || '') !== document.body.classList.contains('glosas'))) viudas(); }).observe(document.body, { attributes: true, attributeFilter: ['class'], attributeOldValue: true });
