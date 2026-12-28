// Cuánto se tarda en responder. Una pregunta que se dejó a medias (cambió de pestaña o
// pasaron más de dos minutos) no cuenta: ese tiempo no dice nada.
let inicio = 0, limpio = false;
export function empieza() { inicio = performance.now(); limpio = !document.hidden; }
export function tardo() { const ms = Math.round(performance.now() - inicio); return limpio && ms < 12e4 ? ms : 0; }
globalThis.document?.addEventListener('visibilitychange', () => { if (document.hidden) limpio = false; });
