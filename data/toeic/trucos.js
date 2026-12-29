// Un consejo corto por tipo de pregunta, para la explicación completa.
const e = (t) => `<b lang="en">${t}</b>`;
export const TRUCO = {
  foto: `Antes de oír, nombra lo que ves: quién, qué hace y qué cosas hay. Desconfía de ${e('is being')} + participio: solo vale si alguien lo está haciendo en la foto.`,
  responde: 'Fíjate en la primera palabra de la pregunta. Una respuesta que repite una palabra, o que tiene una muy parecida, casi siempre es la trampa.',
  idea: 'El tema suele salir en la primera o segunda oración. Descarta las que solo mencionan un detalle.',
  dato: 'Lee la pregunta antes de oír o leer el texto y busca solo eso. La respuesta correcta suele decirlo con otras palabras.',
  infiere: 'No está escrito tal cual, pero tiene que haber una prueba. Si no puedes señalar la frase, no es esa.',
  intencion: 'La frase sola no basta. Mira qué se dijo justo antes: la persona está contestando a eso.',
  sigue: `Casi siempre está en la última línea. Busca ${e("I'll")}, ${e('let me')} o ${e('please')}.`,
  grafico: 'Mira la tabla antes del audio. Lo que se oye nunca es la respuesta: es la pista para buscar la fila.',
  gram: 'Mira qué hay antes y después del espacio. Muchas veces no hace falta entender toda la oración.',
  vocab: 'Prueba cada palabra con la que tiene al lado. En inglés muchas van en pareja fija.',
  completa: 'Lee una oración antes y una después del espacio. La respuesta tiene que seguir la idea de las dos.',
  palabra: 'Cambia la palabra por cada opción y lee la oración. El sentido más conocido suele ser la trampa.',
  inserta: `Busca en la oración palabras que apuntan a algo ya dicho, como ${e('this')}, ${e('then')} o ${e('they')}. Va justo después de eso.`,
  cruza: 'La mitad de la respuesta está en un texto y la mitad en otro. Busca el dato que se repite: una fecha, un precio o un nombre.',
};
