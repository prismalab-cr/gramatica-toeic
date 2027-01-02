// El texto del curso no se selecciona, copia, arrastra, guarda ni imprime. Donde la persona escribe todo sigue normal.
// Frena lo directo, no es una protección total: lo que un navegador muestra siempre se puede sacar con herramientas.
// La selección y la impresión se quitan en css/estilo.css ("Candado").
const escribe = (t) => !!(t?.nodeType === 1 ? t : t?.parentElement)?.closest('input,textarea');
export function candado() {
  for (const e of ['selectstart', 'copy', 'cut', 'contextmenu', 'dragstart'])
    document.addEventListener(e, (ev) => { if (!escribe(ev.target)) ev.preventDefault(); });
  // Guardar la página, imprimirla y ver su código
  document.addEventListener('keydown', (ev) => { if ((ev.ctrlKey || ev.metaKey) && !ev.altKey && 'spu'.includes(ev.key?.toLowerCase() || '-')) ev.preventDefault(); });
}
