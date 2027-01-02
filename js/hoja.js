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
