# Fuentes locales de contenido

Las páginas originales utilizadas para preparar vocabulario y gramática se
guardan en `sources/private/`. Esa carpeta está excluida de Git porque contiene
copias de material de referencia que no debe publicarse con la aplicación.

## Organización

```text
sources/private/
├── lesson-01/
└── lesson-02/
```

Cada archivo es un PDF de una sola página y conserva el número de página del
PDF de origen, por ejemplo `page-066.pdf`.

El archivo [`manifest.json`](manifest.json) indica qué páginas se usaron para
cada lección y sección. Si se añade una fuente nueva, actualiza el manifiesto y
mantén el archivo original dentro de `private/`.
