# Arquitectura

## Resumen

Kana Dojo es una SPA estática implementada con HTML, CSS y JavaScript clásico.
Todas las pantallas existen simultáneamente en `index.html`; la navegación
consiste en activar una y ocultar las demás.

```text
index.html
 ├─ numbers-data.js
 ├─ lesson-vocabulary.js
 ├─ lesson-data.js
 ├─ learning-utils.js
 └─ app.js
```

El orden es contractual: `app.js` consume los datos y `LearningUtils`, por lo
que debe cargarse al final.

## Pantallas

La función `show(id)` de `app.js` elimina `.active` de todas las `.screen` y la
añade únicamente a la pantalla solicitada.

| ID | Responsabilidad |
| --- | --- |
| `home` | Entrada a kana, números y la lección |
| `study` | Tarjetas de hiragana o katakana |
| `quiz` | Test escrito de kana |
| `numbers-study` | Reglas y tarjetas numéricas |
| `numbers-quiz` | Test de números |
| `numbers-results` | Resultado del test numérico |
| `lesson-study` | Vocabulario completo y conceptos |
| `lesson-quiz` | Test de conceptos o vocabulario |
| `lesson-results` | Resultado del test de la lección |
| `results` | Resultado del test de kana |

## Flujos principales

### Kana

`start-study` muestra las tarjetas. El usuario puede seleccionar kana y generar
un test personalizado, o iniciar una ronda aleatoria de 10 elementos.

### Números

`numbers-data.js` alimenta las tarjetas. `LearningUtils.buildNumberQuestions`
crea una ronda de 10 preguntas alternando japonés→cifra y cifra→japonés.

### Lección 1

La pantalla combina dos recursos independientes:

- conceptos extensibles procedentes de `lesson-data.js`;
- un único vocabulario de sección procedente de `lesson-vocabulary.js`.

El test de conceptos elige 10 preguntas del banco. El test de vocabulario usa
`LearningUtils.buildVocabularyQuestions` y genera una pregunta por cada término.

## Estado

El estado vive en variables de módulo global dentro de `app.js`. Cada dominio
tiene su propio índice, puntuación y bandera de respuesta:

- kana: `quizIndex`, `score`, `lives`, `locked`;
- números: `numberIndex`, `numberCorrect`, `numberAnswered`;
- lección: `lessonIndex`, `lessonCorrect`, `lessonAnswered`, `lessonQuizMode`.

No hay persistencia entre recargas. Si se añade `localStorage`, debe ser
progresivo: la aplicación debe seguir funcionando cuando no esté disponible.

## Accesibilidad y móvil

- Los botones desplegables actualizan `aria-expanded`.
- Los resultados usan regiones `aria-live`.
- Las tarjetas reproducibles tienen una etiqueta accesible.
- Safari móvil requiere inputs de 16 px y grids con columnas encogibles.
- `prefers-reduced-motion` desactiva animaciones y transiciones.
