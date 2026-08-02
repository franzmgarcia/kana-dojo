# Kana Dojo

Juego web para estudiar japonés mediante tres rutas principales: Escritura,
Vocabulario y Gramática. Cada ruta anida sus lecciones y modos de estudio.

El contenido didáctico de la lección vive en `lesson-data.js`; `app.js` conserva la
lógica de interfaz, navegación y evaluación. Cada tema ofrece explicación,
ejemplos comentados, errores frecuentes y una práctica de recuperación.

El vocabulario completo de cada lección está centralizado en
`lesson-vocabulary.js`. Cada lección se presenta como un listado consultable y
su test pregunta todos sus términos, sin el límite de diez del test de conceptos.

Los números forman parte del vocabulario de la Lección 1; no existe una ruta
independiente para ellos.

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
- [`sources/README.md`](sources/README.md): organización de las páginas fuente
  que se conservan únicamente en local.
