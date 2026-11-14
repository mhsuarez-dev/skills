---
name: trabajar
description: "Flujo diario de desarrollo de la suite: autorizar, análisis previo y ruta, explorar, resolver incertidumbre, detallar justo a tiempo, implementar por bloques con TDD (commit ancla → rojo → código → verde) y cerrar con puertas G1–G4 y evidencia real. Incluye Modo cambio. Usar para construir, modificar o corregir cualquier funcionalidad."
triggers:
  - "/trabajar"
  - "pedido del usuario de construir, implementar, corregir o cambiar una funcionalidad, con comando o en lenguaje natural con intención clara"
---
# `/trabajar` — El Flujo Diario por Bloques Verticales

Principio rector: **el proceso crece solo si la tarea lo necesita**. Lo simple se ejecuta por ruta directa; lo sustancial gana documento de feature, contrato y subagentes (`tester` \+ `trabajador`).

## Regla de Preguntas (Agilidad en Chat vs. Herramienta Nativa en 2 Turnos)

- **Herramienta Nativa en 2 Turnos (solo para más de 2 decisiones importantes o 3 o más opciones en selección múltiple)**: Cuando haya que tomar **3 o más decisiones importantes** con varias opciones, o aprobar en **selección múltiple un bloque de 3 o más ítems** (ej. 3 o más criterios de aceptación o 3 o más tests en la lista):  
  - **Turno N (Explicación pura en texto)**: Presenta el análisis, la estructura (qué construimos y qué aprendes en este bloque) y la explicación de cada ítem como profesor particular, cerrando el texto exactamente con la frase: **«¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?»**. Prohibido invocar la herramienta nativa en este turno.  
  - **Turno N+1 (Herramienta nativa)**: Tras la respuesta del usuario, lanza las preguntas secuenciales numeradas (1/3, 2/3, 3/3..., cada una con sus opciones y la recomendada marcada) o la selección múltiple con títulos cortos (lo no marcado pasa a discusión).  
- **Chat Directo en 1 solo turno (para 1 o 2 preguntas/decisiones)**: Cuando solo haya **1 o 2 preguntas** (ej. confirmar ruta en Fase 0, elegir 1 skill en Fase 1, resolver 1 o 2 dudas de producto en Fase 2, aprobar solo 1 o 2 criterios/tests en Fase 4, o las preguntas finales de cierre sobre /revisar, hito y push en Fase 6), se formulan directamente en texto al final del mismo turno y el usuario las responde en el chat sin pasos intermedios.

## Fase 0 — Autorizar y Análisis Previo

1. **Modo lectura vs. construcción**: Si el pedido es de consulta o explicación, opera en solo lectura hasta que el usuario autorice implementar.  
2. **Lectura enrutada**: Lee según el mapa de contexto de `AGENTS.md`: `MEMORY.md` completo (incluyendo próximos pasos dejados por `/revisar` e hitos/observaciones diferidas), las secciones pertinentes de `docs/PRD.md`, `docs/MARCA.md` (si toca UI) y `tasks/<feature>.md` (si existe). Prohibido cargar la PRD entera por defecto.  
3. **Análisis previo y elección de ruta**: Declara en el chat los archivos estimados a tocar, tamaño/impacto, nivel de riesgo preliminar, qué aprenderá el usuario en este paso (Capa 2 de estructura), estrategia de verificación propuesta y la ruta recomendada (Directa / Directa asistida / Con flujo). Al ser 1 o 2 decisiones, pregunta directamente al final del mismo turno en el chat si confirma la ruta y estrategia (solo usa 2 turnos con herramienta nativa si se juntan 3 o más decisiones simultáneas).

## Fase 1 — Explorar (Proporcional) y Descubrir Skills

- **Quién explora**:  
  - **Por defecto explora el `coordinador` (agente principal)** mediante **lectura dirigida** de los archivos concretos y diffs puntuales. *(El subagente `trabajador` jamás explora).*  
  - **Por excepción justificada explora el subagente `explorador`** (`references/agent-template.md`, creado al cerrar `/arrancar`): solo cuando hay **volumen** (barrer múltiples carpetas, trazar dependencias complejas, armar mapa de impacto en Modo cambio) o **investigación en internet** (el `coordinador` nunca navega la web por su cuenta). Antes de encargar una investigación que requiera consultar documentación de librerías o frameworks, verifica que Context7 — la herramienta sugerida de la suite — esté disponible; si no lo está, sugiérele al usuario instalarlo antes de lanzar el encargo, y solo si el usuario decide no instalarlo se trabaja con búsqueda web.  
- **Búsqueda de reuso y contraste diseño↔código (obligatorio si existe código)**: antes de consolidar, el `coordinador` reporta — en `Contexto de tarea` si la tarea es sustancial, en el chat si es menor — (1) qué componentes, utilidades o dependencias existentes cubren total o parcialmente lo pedido: proponer código nuevo sin esta búsqueda queda prohibido; y (2) qué afirmaciones del diseño aplicable (`docs/PRD.md`, `tasks/<feature>.md`) el código real contradice, citando el archivo que lo prueba. Sin código existente, se declara `NO APLICA` con su motivo.
- **Descubrimiento de skills de dominio**: Si la tarea toca un dominio especializado (frontend, diseño, testing, etc.), verifica las skills instaladas:  
  - **Turno N (Texto)**: Explica en un párrafo conciso qué aportaría cada skill aplicable (o informa si no hay ninguna instalada).  
  - **Turno N+1 (Herramienta nativa)**: Pregunta cuál aplicar (con `(Recomendada)` marcada) o si autoriza buscar/instalar una. La tarea no inicia sin respuesta y el encargo debe nombrar la decisión.  
- **Consolidación**: Si la tarea es sustancial, vuelca los hallazgos en la sección `Contexto de tarea` de `tasks/<feature>.md`.

## Fase 2 — Resolver Incertidumbre y Challenge de Premisas

- **Huecos de producto**: Por cada decisión abierta con impacto, explica las opciones e implicaciones en modo tutor en **Turno N (texto)** y lanza la pregunta individual en **Turno N+1 (herramienta nativa)**.  
- **Challenge de premisas críticas**: Si una suposición incierta tiene alto costo de fallo: (1) enuncia qué se rompería si es falsa, (2) define el umbral cuantitativo de éxito antes de probar, (3) ejecuta un *spike* acotado, (4) registra el veredicto en `tasks/<feature>.md`, y (5) si se refuta, detente y consulta alternativas en 2 turnos (explicación → pregunta nativa).

## Fase 3 — Clasificar por Tamaño y Estrategia de Verificación

Criterio operativo: *¿Se podría retomar este trabajo mañana solo con el prompt y el `git diff`?*

- **Chica (Ruta Directa / Directa asistida)**: Sí alcanza → sin documento en `tasks/`. Ejecuta el `coordinador` (o delega pasos puntuales) manteniendo las mismas reglas de aprobación de tests, commit ancla y puertas `G1–G4` si lleva tests.  
- **Sustancial (Ruta Con flujo)**: No alcanza → crea o actualiza `tasks/<feature>.md` desde `templates/feature-template.md` con specs numeradas (`S1`, `S2`...) fieles al pedido y el `Contexto de tarea` completo.  
- **Estrategia de testing según impacto**:  
  - *Sin tests automatizados*: Ajustes visuales triviales o prototipos sin lógica ni datos sensibles (evidencia \= build \+ captura/verificación visual).  
  - *Tests puntuales*: Lógica aislada, formateos o regresiones acotadas.  
  - *Tests formales*: Lógica de negocio, cálculos, auth, pagos, datos sensibles o integraciones (requiere lista aprobada, commit ancla, rojo y verde oficial).  
  - *Interfaz web*: Verificación mediante automatización de navegador (Playwright, consola con 0 errores y capturas en `docs/evidencias-tests/`). Todo bug escapado exige test de regresión.

## Fase 4 — Detalle Justo a Tiempo (Trabajo Sustancial o con Tests)

*(Exención: Tareas chicas sin lógica ni tests automatizados saltan a Fase 5 mínima).*

- **Puerta de testeabilidad**: Ninguna spec o criterio se aprueba si no puede formularse cómo se verificará.  
- **Secuencia de aprobación (aplicando la Regla de Preguntas: 1 o 2 ítems directo en chat; 3 o más decisiones o 3 o más ítems de selección múltiple en 2 turnos cerrando el texto con «¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?» y lanzando la herramienta nativa en el turno siguiente)**:  
  1. **Decisiones de diseño abiertas (Nivel A)**: Turno N explicación tutor → Turno N+1 pregunta individual con `(Recomendada)`.  
  2. **Criterios de aceptación (Nivel B)**: En formato `Dado / Cuando / Entonces` (máx. 3 por tarea). Turno N: mini-plan (máx. 5 bullets, incluyendo en 1 línea **qué concepto técnico aprenderá el usuario en este bloque**) \+ texto completo de criterios \+ explicación única. Turno N+1: herramienta nativa en selección múltiple con títulos cortos (lo no marcado pasa a discusión).  
  3. **Contrato técnico (Nivel C / sincronización)**: Fija en `tasks/<feature>.md` las firmas exactas (lógica: nombre, inputs, outputs, errores) o selectores (`data-testid` y `role` en UI) para que `tester` y `trabajador` no inventen identificadores incompatibles.  
  4. **Lista de tests (obligatoria antes de escribir cualquier test)**: Expectativas derivadas de criterios y contrato, jamás de la implementación.  
     - *Riesgo bajo/medio (Nivel B)*: Turno N presenta la lista completa en texto (nombre \+ qué verifica \+ qué fallo detecta); Turno N+1 lanza selección múltiple con identificadores cortos.  
     - *Riesgo alto (Nivel A)*: Aprobación test por test (Turno N explicación → Turno N+1 pregunta nativa por cada test).  
     - *Pasada adversarial (Tests formales o Nivel A)*: Antes de presentar la lista, el `coordinador` encarga a un subagente con contexto fresco (que no participó en el diseño; recibe solo criterios, contrato y `tasks/<feature>.md`) la generación de casos adversariales según `references/personas-adversariales.md`. El `tester` filtra los casos: los derivables de criterios y contrato entran en la lista con marca `ADV` y siguen esta misma secuencia de aprobación; los que exijan comportamiento no definido se registran como hallazgo y vuelven a los pasos 2–3 de esta fase, jamás se convierten en test inventando el resultado esperado.  
- **Revisión fresca del detalle (solo trabajo sustancial)**: antes del registro de trazabilidad, un subagente con contexto fresco — recibe solo `tasks/<feature>.md` completo — aplica el mandato de `arrancar/references/revision-fresca-prd.md` al detalle: supuestos sin prueba, criterios que el contrato no puede cumplir y contradicciones internas. Cada hallazgo vuelve a los pasos 1–3 de esta fase; ningún hallazgo sin respuesta del usuario pasa a Fase 5.
- **Registro de trazabilidad**: Completa la tabla `criterio ↔ verificación` en `tasks/<feature>.md` (insumo de la puerta `G4`).

## Fase 5 — Implementar por Bloques (Secuencial)

En **Ruta Con flujo**, intervienen `tester` y `trabajador` de forma **estrictamente secuencial** (prohibido ejecutarlos en paralelo sobre el mismo contrato). En **Ruta Directa**, el `coordinador` ejecuta los pasos respetando idéntica secuencia de commits y puertas.

### Ciclo estricto por bloque:

2. **Encargo al `tester` — Escritura y Commit Ancla**:  
   - Recibe encargo cerrado: `tasks/<feature>.md`, criterios, lista de tests aprobada, contrato y `Contexto de tarea` (archivos de test a tocar, archivo patrón, comando exacto acotado y ruta de config de Vitest/Playwright). Si falta algo, devuelve el encargo sin explorar.  
   - Escribe únicamente los tests aprobados y crea el **commit ancla** (`test: <bloque>`), verificando que incluya **exclusivamente archivos de test** (`*.test.*`, `*.spec.*` o carpeta de tests definida; prohibido incluir `tasks/*` o código de producción).  
3. **Primera corrida — ROJO Oficial (`tester`)**:  
   - Ejecuta solo los tests del bloque por nombre (`vitest run <archivo>`, nunca en modo watch ni la suite entera). Si necesita incluir tests de módulos compartidos, declara la cantidad antes y espera autorización del `coordinador`.  
   - Debe fallar (**RED**) por ausencia de la funcionalidad. Entrega la salida cruda y el `coordinador` la relata al usuario. *(Si da verde sin código, es un **incidente grave**: detenerse y auditar el test).*  
4. **Encargo al `trabajador` — Implementación Acotada**:  
   - Recibe: `tasks/<feature>.md`, spec `S#` literal, contrato, evidencia del rojo, skill de dominio elegida y `Contexto de tarea` (archivos permitidos y archivo patrón).  
   - **Límites del `trabajador`**: No explora el repo, **jamás ejecuta ni toca archivos de test**, implementa únicamente la spec `S#` dentro de los archivos permitidos y verifica que el `build` compile. Entrega sus cambios listos en el árbol de trabajo.  
5. **Segunda corrida — VERDE Oficial (`tester`) y Commit de Implementación (`coordinador`)**:  
   - El `tester` re-ejecuta exactamente el mismo conjunto de tests del paso 2 y, si toca interfaz web, el recorrido funcional en navegador (Playwright `--reporter=list`, capturas en `docs/evidencias-tests/` y consola con 0 errores).  
   - Si algún test falla, el `tester` entrega la salida cruda y el `coordinador` re-encarga la corrección del código al `trabajador`.  
   - Confirmado el **GREEN oficial** por el `tester`, el **`coordinador` ejecuta directamente el commit de implementación** (`feat: ...` / `fix: ...` en español) sin re-invocar al `trabajador` (ahorrando tokens de una invocación extra).

### Reglas de parada en Fase 5:

- Detenerse y consultar al usuario (en 2 turnos: explicación → pregunta nativa) ante: decisión fuera de spec, 2 intentos fallidos con el mismo error, bloque que supera \~400 líneas, o test que contradice la spec (modificar un test post-ancla exige aprobación explícita del usuario, commit propio justificado del `tester` y re-ejecución íntegra; alterar un test para forzar verde es un **incidente inaprobable**).

## Fase 6 — Cierre y Puertas Mecánicas (Obligatorio)

### 1\. Autochequeo preliminar de Puertas (`G1–G4`) por el Coordinador

Ejecuta en terminal antes de redactar el reporte, pega las salidas crudas y declara `PASA / NO PASA` preliminar (el veredicto oficial lo emitirá `/revisar`). Si alguna `NO PASA`, detén el cierre y corrige el incidente:

- **G1 · Ancla íntegra**: `git show --name-only --format= <ancla>` contiene solo archivos de test y precede a la primera corrida. *(En estrategia «sin tests automatizados»: declarar `G1/G2: no aplica — estrategia sin tests`).*  
- **G2 · Tests intactos**: `git log --oneline <ancla>..HEAD -- <archivos_test>` y `git diff <ancla>..HEAD -- <archivos_test>` vacíos (salvo commit de corrección de test aprobado por el usuario).  
- **G3 · Alcance cerrado**: `git diff --name-only <ancla>..HEAD` muestra únicamente archivos permitidos en `S#` y documentación actualizada.  
- **G4 · Trazabilidad completa**: Tabla `criterio ↔ verificación` en `tasks/<feature>.md` 100% cubierta con evidencia real.

### 2\. Actualización documental previa al reporte (orden innegociable)

Actualiza y comitea los documentos vivos **antes** de emitir el reporte de cierre:

- `tasks/<feature>.md` (progreso, hashes, salidas de `G1–G4` y veredicto de integridad).  
- `MEMORY.md` (estado, última sesión, próximos pasos y clasificación del cambio en `Cambios sin publicar`: `ruptura` / `feature` / `arreglo` / `sin efecto visible`).  
- `docs/PRD.md` (actualizaciones factuales y candidatos en § Aprendizajes) y `AGENTS.md` (si cambiaron comandos o estructura).  
- Ejecuta `git status` para comprobar que el árbol quedó limpio.

### 3\. Secuencia de cierre (Reporte y preguntas en chat)

- **Reporte de cierre en chat**:  
  - Archivos modificados (código y documentos, 1 línea c/u).  
  - Salidas crudas de `G1–G4`, veredicto de integridad (`✅` o `⚠️ incidente`) y secuencia `ancla → rojo → verde`.  
  - Lista de verificación en 3 bloques: *Verificado automáticamente*, *Verificado en interfaz (Playwright/consola)* y *Pendiente de verificación manual del usuario*.  
  - Equipo participante, líneas modificadas vs. heurística (\~400), cambio acumulado para versionado y candidatos a `APRENDIZAJES.md`.  
  - **Cápsula de profesor particular**: Breve explicación didáctica sobre cómo funciona el código implementado y por qué se diseñó de esa manera.  
  - **Detalle obligatorio de nivel de riesgo y sugerencia de /revisar**: Es obligatorio declarar y justificar en detalle el nivel de riesgo del cambio (Bajo, Medio o Alto según `revisar/references/matriz-riesgo.md`, explicando qué áreas toca y qué impacto tendría un fallo) y **sugerir siempre al final ejecutar /revisar**.  
  - Las 2 líneas de autoverificación de tutor y la línea de estado de git (`Commits sin pushear: N · git status limpio`).  
  - **Preguntas finales en el chat (1 o 2 decisiones)**: Las preguntas finales sobre si desea ejecutar `/revisar` o cerrar directamente y hacer `push` se formulan directamente al final del mensaje en el chat para que el usuario responda sin turno extra de espera.

## Modo Cambio (Requerimientos, Escala o Pivote de Decisión Cara)

Cuando el usuario pide alterar algo ya decidido o construido:

1. **Requerimiento / Alcance**: Si afecta alcance v1, valida en 2 turnos (Turno N explicación → Turno N+1 pregunta nativa). Si ya estaba construido, reescribe solo la spec `S#` afectada, reabre su tarea, invalida su evidencia previa, crea un **nuevo commit ancla** de tests ajustados y ejecuta Fase 5 y 6\.  
2. **Escala / Rendimiento**: Exige métrica base antes de tocar código (prohibido optimizar sin medición). Registra comparativa `antes vs. después` como evidencia y actualiza `docs/PRD.md` (§ Qué es éxito).  
3. **Decisión cara / Pivote (BD, stack, auth)**:  
   - Encarga al `explorador` el mapa de impacto completo.  
   - Presenta impacto, costos, plan de migración/backup y plan de rollback en **Turno N (texto)** y solicita aprobación en **Turno N+1 (herramienta nativa)** antes de actualizar `PRD.md` y `MEMORY.md`.  
   - Implementa por bloques en una **rama git separada** (consultando si desea `git worktree` solo si mantendrá desarrollo paralelo) y detalla al cierre el nivel de riesgo Alto sugiriendo explícitamente ejecutar `/revisar` antes de fusionar a la rama principal.