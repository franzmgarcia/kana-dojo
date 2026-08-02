# Modelos de contenido

El contenido didáctico se mantiene separado de la interfaz. Para extenderlo,
respeta los siguientes contratos.

## Concepto de la lección

Cada entrada de `lessonConcepts` tiene esta forma:

```js
{
  id: 'identificador-unico',
  label: 'Gramática',
  title: 'Título visible',
  summary: 'Resumen corto',
  explanation: ['Párrafo uno', 'Párrafo dos'],
  pattern: 'Estructura o fórmula',
  examples: [
    { jp: 'Texto japonés', es: 'Traducción', clue: 'Comentario' }
  ],
  traps: ['Error frecuente'],
  drill: {
    prompt: 'Consigna',
    hint: 'Pista',
    answer: 'Respuesta'
  }
}
```

Los tests esperan como mínimo dos explicaciones, tres ejemplos, dos errores
frecuentes y una práctica completa.

## Pregunta de conceptos

```js
{
  topic: 'GRAMÁTICA',
  prompt: 'Pregunta',
  options: ['A', 'B', 'C', 'D'],
  answer: 2,
  why: 'Explicación de la respuesta'
}
```

`answer` es el índice base cero dentro de `options`.

## Vocabulario de sección

La interfaz consume `lessonVocabularyByLesson`, un objeto indexado por número
de lección. Cada valor es un listado de objetos:

```js
const lessonVocabularyByLesson = {
  1: [{ jp: 'がくせい', reading: 'gakusei', es: 'estudiante' }],
  2: [{ jp: 'これ', reading: 'kore', es: 'esto; este objeto' }]
};
```

Cada término tiene este contrato:

```js
{
  jp: 'がくせい',
  reading: 'gakusei',
  es: 'estudiante'
}
```

Requisitos:

- `jp` debe ser único;
- todos los campos son obligatorios;
- el significado debe distinguirse de las otras opciones;
- toda entrada añadida aparecerá automáticamente en el listado y en el test;
- el total no debe codificarse manualmente en HTML o JavaScript.

La unicidad de `jp` se exige dentro de cada lección. La interfaz y el examen
tratan cada listado como una unidad independiente.

## Funciones puras

`learning-utils.js` expone:

- `shuffled(items, random?)`;
- `buildVocabularyQuestions(vocabulary, random?)`.

El parámetro opcional `random` permite tests deterministas. Estas funciones no
deben consultar el DOM ni modificar los objetos recibidos.
