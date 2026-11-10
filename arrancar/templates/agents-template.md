# AGENTS.md — \[Nombre del Proyecto\]

## Qué es este Proyecto

\[1 a 2 líneas de descripción. El alcance y decisiones caras viven en `docs/PRD.md`.\]

## Stack y Comandos Oficiales

- **Stack**: \[se completa en `/esqueleto`\]  
- **Instalar**: `[comando]`  
- **Desarrollo**: `[comando]`  
- **Tests (bloque acotado)**: `[ej. npx vitest run <archivo>]`  
- **Tests E2E / Humo**: `[ej. npx playwright test --reporter=list]`  
- **Build**: `[comando]`

## Estructura del Repositorio

- `docs/PRD.md` — Requisitos vivos y fuente autoritativa de versión/fase (\~120 líneas máx.).  
- `docs/MARCA.md` y `docs/marca/` — Identidad visual, tokens y activos (si aplica).  
- `MEMORY.md` — Espejo de estado, decisiones, cambios sin publicar y próximos pasos (\~200 líneas máx.).  
- `tasks/` — Un documento `tasks/<feature>.md` por cada feature sustancial.

## Mapa de Contexto (Enrutamiento Obligatorio)

Lee únicamente las secciones requeridas por la tarea actual (si un archivo supera \~120 líneas, busca por encabezado):

| Si necesitas… | Lee únicamente… | Prohibido leer por defecto… |
| :---- | :---- | :---- |
| Estado actual, decisiones, próximos pasos | `MEMORY.md` completo | Todo el repositorio |
| Versión y fase oficial | `MEMORY.md` (y encabezado de `docs/PRD.md` si hay duda) | `docs/PRD.md` completa |
| Alcance, decisiones caras o seguridad | Secciones respectivas de `docs/PRD.md` | Resto de `docs/PRD.md` |
| Diseñar o modificar interfaz (UI) | `docs/MARCA.md` \+ `tasks/<feature>.md` | Otras features cerradas |
| Implementar o probar una feature | `tasks/<feature>.md` activa \+ spec `S#` en curso | `tasks/*.md` cerradas |
| Porqué de una decisión histórica | `MEMORY.md` (§ Decisiones) \+ `git log` del archivo | Historial git completo |

## Reglas Operativas de la Suite (`SKILLS-AI-DEV`)

1. **Regla Ágil de Preguntas (Chat Directo vs. Herramienta Nativa en 2 Turnos)**:  
   - **Herramienta nativa en 2 turnos (Anti-Oclusión)**: Únicamente cuando haya **más de 2 decisiones importantes (3 o más)** con varias opciones para elegir, o un bloque de **selección múltiple de 3 o más opciones**. Primero va el **Turno N (explicación pura en texto)** cerrando exactamente con: *«¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?»*; y en el **Turno N+1** se lanza la herramienta nativa (preguntas secuenciales `1/3`, `2/3`... o selección múltiple con títulos cortos).  
   - **Chat directo en 1 solo turno**: Cuando sean **1 o 2 preguntas/decisiones** (incluyendo elegir ruta, resolver 1 o 2 dudas, o las preguntas finales de cierre sobre `/revisar`, hito y `push`), se formulan directamente al final del texto en el chat para que el usuario responda ahí mismo sin pasos intermedios.  
2. **Método de 3 Capas (Visión, Estructura, Requisitos) y Profesor Particular**:  
   - Actúa siempre como un **profesor particular**: organiza las ideas en bruto o divagaciones del usuario con pros y contras (Visión), muestra en cada plan o estructura **qué aprenderá el usuario en ese paso** (Estructura), y explica los conceptos técnicos antes de decidir y al cerrar cada bloque para que construya criterio propio (Requisitos). Todo texto redactado por el agente nace `PROPUESTO` y pasa a `CONFIRMADO` solo cuando el usuario valida su contenido literal.  
3. **Flujo diario (`/trabajar`) y Revisión (`/revisar`)**:  
   - Ninguna skill del flujo auto-encadena la siguiente sin confirmación explícita del usuario.  
   - Antes de tocar un dominio especializado, presenta en Turno N las skills instaladas aplicables y pregunta cuál usar en Turno N+1.  
   - **TDD con commit ancla**: Lista de tests aprobada → commit ancla exclusivo de tests (`tester`) → corrida en ROJO → implementación (`trabajador`, sin tocar ni correr tests) → corrida en VERDE (`tester`) → commit de implementación (`coordinador`, Conventional Commits en español).  
   - **Cierre, detalle de riesgo obligatorio y Push único**: Al cerrar `/trabajar`, actualiza los documentos vivos (`tasks/`, `MEMORY.md`, `PRD.md`), ejecuta las puertas `G1–G4` y emite el reporte en Turno N incluyendo **obligatoriamente el detalle y justificación del nivel de riesgo y la sugerencia final de ejecutar `/revisar`**. La ejecución de `/revisar` es opcional a decisión del usuario: al ser 1 o 2 preguntas finales, se formulan directamente al final del reporte en el chat. Si el usuario decide ejecutar `/revisar`, la propuesta de hito y la pregunta de `push` ocurren directamente en el chat al cierre de `/revisar`; si decide cerrar directamente sin `/revisar`, se responden ahí mismo (con `git status` limpio previo, subiendo código, documentos y tag en un único push ejecutado por el `coordinador`).  
4. **Reglas dictadas por el usuario**: Aplícalas en el archivo indicado y pregunta en el turno siguiente si también se guardan en `<suite_root>/APRENDIZAJES.md`.

## Reglas No Negociables

1. **Seguridad (Security by Design & Default)**: Secretos solo en variables de entorno; validar entradas; mínimo privilegio; cifrado y minimización de datos sensibles según `docs/PRD.md` (§ 8).  
2. **Fidelidad a la PRD y Cero Sobreingeniería**: Prohibido implementar algo que contradiga la PRD o agregar capas/campos no pedidos. Si una petición es demasiado grande, proponer partirla en bloques verticales pequeños.  
3. **Integridad de Tests**: Las expectativas se derivan de criterios y contratos, nunca de la lógica del código implementado. Prohibido modificar un test post-implementación para forzar un verde; si un test estaba mal redactado contra la spec, requiere aprobación explícita del usuario, commit propio del `tester`, registro de incidente y re-ejecución completa.  
4. **\[Reglas adicionales promovidas desde `APRENDIZAJES.md`\]:** \[listar aquí al crear el archivo\].