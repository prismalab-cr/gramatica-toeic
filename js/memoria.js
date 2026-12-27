// Arma el "Repaso de hoy": mezcla lecciones, palabras, verbos y slang, y pide cada cosa
// de una forma distinta a la última vez. Funciones puras.
const grupo = (k) => (k[0] === 'V' ? 'V' : k.replace(/\|[^|]*$/, ''));

// Los formatos que valen para algo: al principio la mitad de las veces se elige; desde la
// etapa 2 se escribe. Nunca el mismo de su repaso anterior, si hay otro.
export function opciones({ e, f }, { facil, fuerte }, azar = Math.random) {
  const l = facil.length && (!fuerte.length || (e < 2 && azar() < 0.5)) ? facil : fuerte, otras = l.filter((x) => x !== f);
  return otras.length ? otras : [...facil, ...fuerte].filter((x) => x !== f).concat(l).slice(0, 1);
}
// l: lo que toca, de más a menos urgente. Nunca dos temas ni dos formatos iguales seguidos,
// mientras haya de dónde elegir.
export function armaRepaso(l, n, formatosDe, azar = Math.random) {
  const quedan = l.map((x) => ({ ...x, g: grupo(x.k), ops: opciones(x, formatosDe(x.k), azar) })), plan = [];
  while (plan.length < n && quedan.length) {
    const u = plan.at(-1), otro = (x) => x.ops.some((f) => f !== u?.f);
    let i = quedan.findIndex((x) => x.g !== u?.g && otro(x)); if (i < 0) i = quedan.findIndex(otro); if (i < 0) i = 0;
    const [x] = quedan.splice(i, 1), ops = x.ops.filter((f) => f !== u?.f), de = ops.length ? ops : x.ops;
    plan.push({ k: x.k, g: x.g, f: de[Math.floor(azar() * de.length)] });
  }
  return plan;
}
