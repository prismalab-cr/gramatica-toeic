// Ninguna palabra se parte en dos renglones: si la más larga de un grupo de tarjetas no cabe,
// baja la letra de todo el grupo, para que las tarjetas sigan iguales entre sí.
const GRUPOS = { '.baraja': '.naipe b', '.album': '.cromo b', '.tira': 'b', '.formas': '.forma b', '.verbos': '.verbo b', '.asocia': '.pal', '.ops': 'button' };
const MINIMA = 12, lapiz = document.createElement('canvas').getContext('2d');

export function enteras(app) {
  const pone = [];
  for (const [grupo, cual] of Object.entries(GRUPOS)) for (const g of app.querySelectorAll(grupo)) {
    const l = [...g.querySelectorAll(cual)]; l.forEach((b) => { b.style.fontSize = ''; });
    let parte = 1, letra = 0;
    for (const b of l) {
      const c = getComputedStyle(b), cabe = b.clientWidth - parseFloat(c.paddingLeft) - parseFloat(c.paddingRight); if (cabe <= 0) continue;
      letra = parseFloat(c.fontSize); lapiz.font = `${c.fontWeight} ${letra}px ${c.fontFamily}`;
      for (const w of b.textContent.split(/\s+/)) parte = Math.min(parte, (cabe - 1) / lapiz.measureText(w).width);
    }
    if (parte < 1) pone.push([l, Math.max(MINIMA, Math.floor(letra * parte * 10) / 10)]);
  }
  for (const [l, t] of pone) for (const b of l) b.style.fontSize = `${t}px`;
}
