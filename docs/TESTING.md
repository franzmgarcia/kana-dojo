# Pruebas y criterios de aceptación

## Ejecución

```bash
npm test
```

Se utiliza el runner incorporado en Node. No hay instalación ni servicios
externos necesarios.

## Organización

### `test/data.test.js`

Valida que los datos didácticos sean completos, únicos y coherentes.

### `test/quiz.test.js`

Ejecuta las funciones puras de preguntas con una fuente aleatoria fija.
Comprueba especialmente que el examen de vocabulario incluya todas las palabras
una vez y produzca opciones válidas.

### `test/ui-contract.test.js`

Protege acuerdos entre HTML, CSS y JavaScript:

- IDs únicos;
- orden de scripts;
- controles indispensables;
- reglas responsive para iPhone.

### `test/navigation.test.js`

Protege la jerarquía de los tres menús, su estado inicial, la correspondencia
entre controles y paneles, y las rutas de estudio y desafío por lección.

## Qué probar al añadir funcionalidad

| Cambio | Prueba mínima |
| --- | --- |
| Nuevo dato | Campos obligatorios y unicidad |
| Nuevo tipo de pregunta | Cantidad, opciones y respuesta válida |
| Nueva pantalla | ID único y scripts requeridos |
| Cambio de navegación | Pantalla final y ausencia de doble transición |
| Cambio móvil | 390 px y, cuando aplique, 360 px |
| Nuevo vocabulario | El total de preguntas crece en la misma cantidad |

## Validación manual recomendada

Los tests no sustituyen la revisión visual. Para cambios de interfaz:

1. Inicia `python3 -m http.server 8000`.
2. Abre la aplicación en escritorio.
3. Repite el flujo a 390 × 844 px.
4. Abre cada menú principal y verifica que los demás se cierren.
5. Entra a estudiar y al desafío desde Escritura, Vocabulario y Gramática.
6. Busca una palabra japonesa y otra española.
7. Inicia el test, responde una pregunta y vuelve al modo de estudio correcto.
8. Comprueba que no exista desplazamiento horizontal.

## Definición de terminado

Un cambio está listo cuando:

- `npm test` termina sin fallos;
- los JavaScript modificados pasan `node --check`;
- la funcionalidad nueva tiene al menos una prueba de regresión;
- el flujo móvil no desborda la pantalla;
- la documentación de arquitectura sigue describiendo el comportamiento real.
