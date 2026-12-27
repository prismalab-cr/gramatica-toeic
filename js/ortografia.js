// Compara lo escrito con la palabra correcta, letra por letra.
const limpia = (s) => s.trim().replace(/[’‘`´]/g, "'").replace(/\s+/g, ' ').replace(/[.,;:!?]+$/, '').toLowerCase();

// Distancia de edición con intercambio de letras vecinas, y qué letras fallaron.
function alinea(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => Array.from({ length: b.length + 1 }, (_, j) => (i && j ? 0 : i + j)));
  const cruza = (i, j) => i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1] && a[i - 1] !== b[j - 1];
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) {
    d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1), cruza(i, j) ? d[i - 2][j - 2] + 1 : Infinity);
  }
  const sobra = new Set(), falta = new Set(); let i = a.length, j = b.length;
  while (i || j) {
    if (i && j && a[i - 1] === b[j - 1] && d[i][j] === d[i - 1][j - 1]) { i--; j--; }
    else if (cruza(i, j) && d[i][j] === d[i - 2][j - 2] + 1) { sobra.add(i - 1).add(i - 2); falta.add(j - 1).add(j - 2); i -= 2; j -= 2; }
    else if (i && j && d[i][j] === d[i - 1][j - 1] + 1) { sobra.add(--i); falta.add(--j); }
    else if (j && d[i][j] === d[i][j - 1] + 1) falta.add(--j);
    else sobra.add(--i);
  }
  return { n: d[a.length][b.length], sobra, falta };
}

// valor: 1 exacta, 0.75 si solo falta el apóstrofo, 0.5 es la palabra pero con errores de letras, 0 es otra.
// esOtra(palabra) dice si lo escrito es una palabra real distinta (eso es
// gramática, no ortografía). correcta y tuya: [[letra, falló], ...].
export function compara(escrito, buena, esOtra = () => false) {
  const a = limpia(escrito), b = limpia(buena), { n, sobra, falta } = alinea(a, b), largo = b.replace(/ /g, '').length;
  const cerca = n <= (largo < 4 ? 0 : largo < 8 ? 1 : largo < 14 ? 2 : 3);
  const sinAp = n && !a.includes("'") && a === b.replace(/'/g, '');
  return {
    valor: !n ? 1 : sinAp ? 0.75 : cerca && !esOtra(a) ? 0.5 : 0, cerca: cerca || !!sinAp,
    correcta: [...buena].map((c, k) => [c, falta.has(k)]), tuya: [...a].map((c, k) => [c, sobra.has(k)]),
  };
}

// Una palabra con un error de ortografía común: letra doble perdida, letras
// cambiadas de orden o una vocal equivocada. null si no se le puede hacer.
export function estropea(w, existe, azar = Math.random) {
  const l = [], pon = (x) => { if (x !== w && !existe(x)) l.push(x); };
  for (let i = 1; i < w.length - 1; i++) {
    if (w[i] === w[i + 1]) for (let k = 0; k < 4; k++) pon(w.slice(0, i) + w.slice(i + 1));
    else if (/[aeiou]/.test(w[i]) && /[aeiou]/.test(w[i + 1])) pon(w.slice(0, i) + w[i + 1] + w[i] + w.slice(i + 2));
    if (i > 1 && /[aei]/.test(w[i])) pon(w.slice(0, i) + { a: 'e', e: 'a', i: 'e' }[w[i]] + w.slice(i + 1));
  }
  return l.length ? l[Math.floor(azar() * l.length)] : null;
}
