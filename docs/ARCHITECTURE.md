# Arquitectura

## Resumen

Kana Dojo es una SPA estática implementada con HTML, CSS y JavaScript clásico.
Todas las pantallas existen simultáneamente en `index.html`; la navegación
consiste en activar una y ocultar las demás.

```text
index.html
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
| `home` | Menús anidados de Escritura, Vocabulario y Gramática |
| `study` | Tarjetas de hiragana o katakana |
| `quiz` | Test escrito de kana |
| `lesson-study` | Vocabulario o gramática, según la ruta elegida |
| `lesson-quiz` | Test de conceptos o vocabulario |
| `lesson-results` | Resultado del test de la lección |
| `results` | Resultado del test de kana |

## Flujos principales

### Escritura

El submenú permite seleccionar hiragana o katakana y después estudiar o iniciar
el desafío. Kanji aparece como próxima ampliación, sin alterar los flujos kana.

### Vocabulario

Cada lección ofrece estudio y desafío. `lesson-vocabulary.js` expone los
listados por número de lección; `activeLesson` selecciona el listado que se
muestra y examina. El test pregunta cada término de la lección activa.

### Gramática

Cada lección ofrece estudio y desafío. La Lección 1 presenta conceptos
extensibles de `lesson-data.js`; su test elige 10 preguntas del banco.

## Estado

El estado vive en variables de módulo global dentro de `app.js`. Cada dominio
tiene su propio índice, puntuación y bandera de respuesta:

- kana: `quizIndex`, `score`, `lives`, `locked`;
- lección: `activeLesson`, `lessonIndex`, `lessonCorrect`, `lessonAnswered`,
  `lessonQuizMode` y `lessonStudyMode`.

## Fuentes locales

`sources/manifest.json` registra las páginas usadas para cada lección. Las
copias de esas páginas viven en `sources/private/`, fuera del control de
versiones, para evitar publicar el material de referencia.

No hay persistencia entre recargas. Si se añade `localStorage`, debe ser
progresivo: la aplicación debe seguir funcionando cuando no esté disponible.

## Accesibilidad y móvil

- Los botones desplegables actualizan `aria-expanded`.
- Los resultados usan regiones `aria-live`.
- Las tarjetas reproducibles tienen una etiqueta accesible.
- Safari móvil requiere inputs de 16 px y grids con columnas encogibles.
- `prefers-reduced-motion` desactiva animaciones y transiciones.
