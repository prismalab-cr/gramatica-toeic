// El texto de una lectura va tan grande como quepa en su cuadro. Si es largo no baja de MINIMA: se desliza.
const MINIMA = 20, MAXIMA = 36;

export function llenaHoja(zona = document) {
  for (const h of zona.querySelectorAll('.quiz .hoja')) {
    // En una pantalla angosta el tope es menor, para que quepan varias palabras por renglón.
    let chica = MINIMA, grande = Math.max(MINIMA + 2, Math.min(MAXIMA, Math.floor(h.clientWidth * 0.066)));
    const cabe = (t) => { h.style.fontSize = `${t}px`; return h.scrollHeight <= h.clientHeight && h.scrollWidth <= h.clientWidth; };
    if (cabe(grande)) continue;
    while (grande - chica > 1) { const t = (chica + grande) >> 1; if (cabe(t)) chica = t; else grande = t; }
    h.style.fontSize = `${chica}px`;
  }
}

// En una conversación, el altavoz va a la altura del primer renglón del primer globo. Se usa offsetTop
// porque no cambia mientras los globos entran, y se vuelve a medir si el renglón crece al traducir.
const arriba = (e) => { let y = 0; for (; e; e = e.offsetParent) y += e.offsetTop; return y; };
let mira;
export function alineaOir(zona = document) {
  mira?.disconnect();
  const o = zona.querySelector(':is(.charla,.dialogo)>.oir'), col = o?.nextElementSibling; if (!col) return;
  const pon = () => {
    const g = col.querySelector('.globo-d'), w = g?.querySelector('.w') || g; if (!w) return;
    const c = getComputedStyle(w), alto = w.querySelector('.arma') ? w.clientHeight - 2 * parseFloat(c.paddingTop) : parseFloat(c.lineHeight);
    o.style.marginTop = `${Math.max(0, Math.round(arriba(w) - arriba(col) + parseFloat(c.paddingTop) + alto / 2 - o.offsetHeight / 2))}px`;
  };
  mira = new ResizeObserver(pon); mira.observe(col); pon();
}
