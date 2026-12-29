// Las horas se escriben siempre en 12 horas con a.m. o p.m., como en el TOEIC.
// Quien prefiera 24 horas las ve convertidas.
export const HORA = /\b(\d{1,2}):(\d\d) ([ap])\.m\./;
const a24 = (h, m, x) => `${String((h % 12) + (x === 'p' ? 12 : 0)).padStart(2, '0')}:${m}`;
export function a12(t) { const [h, m] = t.split(':'); return `${h % 12 || 12}:${m} ${h < 12 ? 'a' : 'p'}.m.`; }

// suelta: la hora es una opción sola, no el final de una oración.
export function conHora(s, en24, suelta = false) {
  s = s.replace(/([ap]\.m\.)(\]?)\./g, '$1$2');
  if (!en24) return s;
  return s.replace(/\b(\d{1,2}):(\d\d) ([ap])\.m\.(\]?)/g, (todo, h, m, x, c, en) => {
    const termina = /^( [A-Z]|\n|$)/.test(s.slice(en + todo.length));
    return a24(h, m, x) + c + (termina && !suelta ? '.' : '');
  });
}
// Para leer en voz alta siempre se dice en 12 horas.
export const paraVoz = (s) => s.replace(/\b(\d\d:\d\d)\b(?! ?[ap]\.m\.)/g, (_, t) => a12(t));

// Una respuesta va en su propio renglón, debajo de la pregunta: Who sold it? / "Mr. Garcia."
export const renglones = (html) => html.replace(/(\?["”]?(?:<\/[^>]+>)*)\s+(?=(?:<[^>]+>)*["“])/g, '$1<br>');

// Las oraciones de un texto, sin cortar en "Ms.", "Dr." o "a.m." ni antes de 'said Nina'.
const FIN = /\n+|(?<=[.!?]["”]?)(?<!\b(?:Mr|Ms|Mrs|Dr|[ap]\.m)\.)\s+(?![a-z])|(?<=\b[ap]\.m\.)\s+(?=["“]?[A-Z])/;
export const enOraciones = (t) => t.split(FIN).map((x) => x.trim()).filter(Boolean);
