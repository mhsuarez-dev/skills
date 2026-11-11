# Revisión fresca de la PRD — `/arrancar`

Pasada adversarial con contexto fresco sobre `docs/PRD.md` recién generada, antes de proponer pasar a `/esqueleto`. La ejecuta un subagente que NO participó en la entrevista ni en la redacción.

## Entrada (lo único que recibe el revisor)
- El texto completo de `docs/PRD.md`.
- Ninguna parte de la conversación de descubrimiento.

## Mandato del revisor (solo lectura, sin cortesía)
1. **Supuestos sin prueba**: toda afirmación presentada como hecho sin evidencia citada (precios, capacidades, integraciones, comportamiento de terceros).
2. **Huecos funcionales**: casos de uso, errores y estados que un usuario real encontrará y la PRD no menciona.
3. **Contradicciones internas**: ítems que se pisan entre secciones (alcance vs. presupuesto, historias vs. decisiones caras).
4. **Ambigüedad operativa**: frases que dos implementadores razonables construirían de forma distinta.

## Salida (formato único)
Una lista numerada `RF-<n>`: hallazgo, sección de la PRD afectada y pregunta o corrección exacta que lo resolvería. Sin elogios ni relleno: la sección sin hallazgos no se comenta.

## Qué hace el coordinador con la salida
- Presenta los hallazgos en el reporte de cierre de `/arrancar`, como ítems `PENDIENTES` o preguntas en 2 turnos según la regla de preguntas.
- La PRD no se declara cerrada con hallazgos `RF` sin respuesta del usuario: se resuelven, se aceptan como riesgo declarado o se postergan a `MEMORY.md`.
- La pasada se omite solo si el usuario la declina expresamente; la omisión queda registrada en el reporte.
