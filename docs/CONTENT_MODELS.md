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

La interfaz consume `lessonSectionVocabulary`, un listado único de objetos:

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

Aunque el archivo pueda agrupar términos internamente para facilitar la edición,
la interfaz y el examen los tratan como vocabulario único de toda la sección.

## Número japonés

```js
{
  value: 300,
  kana: 'さんびゃく',
  romaji: 'sanbyaku',
  alt: 'Lectura irregular'
}
```

`alt` es opcional. `value` debe ser único. Si se añade un grupo visible nuevo,
sus valores deben existir en `japaneseNumbers`.

## Funciones puras

`learning-utils.js` expone:

- `shuffled(items, random?)`;
- `buildVocabularyQuestions(vocabulary, random?)`;
- `buildNumberQuestions(numbers, limit?, random?)`.

El parámetro opcional `random` permite tests deterministas. Estas funciones no
deben consultar el DOM ni modificar los objetos recibidos.
