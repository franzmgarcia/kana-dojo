# Guía para asistentes de IA

Este repositorio contiene una aplicación web estática para estudiar japonés.
No usa framework, bundler ni dependencias de producción. Antes de modificarla,
lee `README.md` y los documentos enlazados al final de este archivo.

## Comandos esenciales

```bash
python3 -m http.server 8000
npm test
node --check app.js
node --check learning-utils.js
```

No es necesario ejecutar `npm install`: los tests usan `node:test`.

## Responsabilidad de cada archivo

- `index.html`: pantallas, controles y orden de carga de scripts.
- `styles.css`: estilos globales y responsive. Los breakpoints principales son
  800, 520 y 360 píxeles.
- `app.js`: estado de interfaz, eventos, renderizado y navegación.
- `learning-utils.js`: funciones puras para construir y mezclar preguntas.
- `lesson-data.js`: conceptos y banco de preguntas de la lección.
- `lesson-vocabulary.js`: vocabulario completo de la Sección 1.
- `numbers-data.js`: números, lecturas y reglas de composición.
- `test/`: pruebas de datos, preguntas y contrato de interfaz.

## Reglas de implementación

1. Mantén el proyecto ejecutable como archivos estáticos.
2. No pongas contenido didáctico nuevo directamente en `app.js`.
3. La lógica reutilizable o comprobable debe vivir en `learning-utils.js`.
4. Los scripts exponen variables globales y deben cargarse antes de `app.js`.
5. No cambies un `id` del HTML sin actualizar sus selectores y las pruebas.
6. El test de vocabulario debe preguntar todos los términos exactamente una vez.
7. El test de conceptos de la lección sí está limitado a 10 preguntas.
8. Conserva la navegación especial de `#lesson-quiz-back` y
   `#numbers-quiz-back`; no deben recibir también el manejador genérico.
9. En móvil, evita columnas con `1fr` cuando el contenido japonés pueda forzar
   el ancho. Usa `minmax(0, 1fr)` y `min-width: 0`.
10. Los inputs móviles deben conservar un tamaño de al menos 16 px para evitar
    el zoom automático de Safari.

## Antes de terminar un cambio

- Ejecuta `npm test`.
- Ejecuta `node --check` sobre cada JavaScript modificado.
- Si cambias HTML, comprueba que no haya IDs duplicados.
- Si cambias interfaz, verifica al menos escritorio y un viewport de 390 px.
- Actualiza los tests cuando añadas una nueva pantalla, fuente de datos o
  comportamiento que deba mantenerse.

## Documentación ampliada

- [Arquitectura](docs/ARCHITECTURE.md)
- [Modelos de contenido](docs/CONTENT_MODELS.md)
- [Pruebas y criterios de aceptación](docs/TESTING.md)
