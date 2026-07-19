# Kana Dojo

Juego web para estudiar hiragana, katakana y números japoneses, con una ruta de
estudio interactiva y preguntas de práctica para una primera lección de
gramática y conversación.

El contenido didáctico de la lección vive en `lesson-data.js`; `app.js` conserva la
lógica de interfaz, navegación y evaluación. Cada tema ofrece explicación,
ejemplos comentados, errores frecuentes y una práctica de recuperación.

El vocabulario completo de la Sección 1 está centralizado en
`lesson-vocabulary.js`. Se presenta como un único listado consultable y su test
pregunta todos los términos, sin el límite de diez del test de conceptos.

La sección independiente de números utiliza `numbers-data.js` e incluye reglas
de composición, tarjetas con pronunciación y un test de reconocimiento.

## Ejecutar en localhost

Desde esta carpeta:

```bash
python3 -m http.server 8000
```

Después abre [http://localhost:8000](http://localhost:8000).

No requiere instalación ni dependencias.

## Tests

La suite usa el runner integrado de Node y no instala dependencias:

```bash
npm test
```

Comprueba la integridad de los datos, que el test incluya todo el vocabulario,
la generación de preguntas, el contrato básico del HTML y las reglas móviles.

## Documentación técnica

Para entender o extender el proyecto:

- [`AGENTS.md`](AGENTS.md): guía rápida y reglas para asistentes de IA.
- [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md): pantallas, estado y flujos.
- [`docs/CONTENT_MODELS.md`](docs/CONTENT_MODELS.md): contratos de los datos.
- [`docs/TESTING.md`](docs/TESTING.md): estrategia y criterios de aceptación.
