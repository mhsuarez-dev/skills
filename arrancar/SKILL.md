---
name: arrancar
description: "Inicia un proyecto nuevo desde una idea o divagación libre, o adapta, inspecciona, incorpora o migra un proyecto/código ya existente a esta suite de skills (Modo Inspección). Guía la entrevista como profesor particular, genera la PRD viva (docs/PRD.md), AGENTS.md, MEMORY.md, el agente coordinador y el backlog vertical. Activar siempre que el usuario quiera empezar de cero, validar una idea o adaptar/integrar su proyecto actual a la suite de skills."
triggers:
  - "/arrancar"
  - "quiero adaptar mi proyecto a mi suite de skills"
  - "adaptar, incorporar, inspeccionar o migrar un proyecto o repositorio existente a la suite"
  - "empezar un proyecto nuevo, validar una idea o volcar una idea en bruto"
  - "iniciar proyecto o preparar PRD, AGENTS.md y MEMORY.md"
---
# `/arrancar` — De la Idea o Proyecto Existente al Proyecto Estructurado

Entregable central: una **PRD viva** (\~120 líneas máx.) que captura únicamente decisiones caras de revertir, más `AGENTS.md`, `MEMORY.md`, `tasks/.gitkeep` y el agente `coordinador`. Incluye el **Modo Inspección** para adaptar proyectos ya existentes a la suite.

## Activación y Comprensión de Intención

Se activa por `/arrancar` o por cualquier expresión en lenguaje natural donde el usuario busque:

1. **Crear o validar una idea nueva** (incluso si entra como una divagación caótica o lluvia de ideas sin formato).  
2. **Adaptar, inspeccionar, incorporar o conectar un proyecto ya existente a la suite de skills** (ej. «hola, quiero adaptar mi proyecto a mi suite de skills», «tengo este código y quiero usar mis skills», «inspecciona mi proyecto») → activa automáticamente el **Modo Inspección**.

Nunca auto-encadena `/esqueleto` ni otra skill: cierra con su reporte y pregunta el siguiente paso directo en el chat.

## Reglas Duras

1. **Regla de Preguntas (Agilidad en Chat vs. Herramienta Nativa en 2 Turnos)**:  
   - **Cuándo usar Herramienta Nativa (en 2 turnos separados)**: Únicamente cuando haya **más de 2 decisiones importantes (3 o más)** con varias opciones para elegir, o un bloque de **selección múltiple de 3 o más opciones**.  
     - **Turno N (Solo texto)**: Presenta la explicación completa como profesor particular y cierra el texto exactamente con la pregunta: **«¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?»**.  
     - **Turno N+1 (Herramienta nativa)**: Tras la respuesta del usuario, lanza en la herramienta nativa las preguntas secuenciales numeradas (`1/3`, `2/3`, `3/3`..., cada una con sus opciones y la recomendada marcada) o la selección múltiple de 3+ opciones (con títulos cortos; lo no marcado pasa a discusión).  
   - **Cuándo preguntar directo en el Chat (1 solo turno, sin herramienta nativa)**: Cuando sean **1 o 2 preguntas/decisiones** (ej. fijar carpeta, resolver 1 o 2 decisiones puntuales, preguntas finales de cierre o confirmar pasar a la siguiente skill). Se formulan en texto al final del mismo turno y el usuario las responde directamente en el chat.  
2. **Enfoque en 3 Capas (Visión → Estructura → Requisitos) y Profesor Particular**:  
   - **Capa 1 (Visión)**: Acepta ideas en bruto o divagaciones libres del usuario sin exigirle «idioma prompt»; organiza su caos en caminos claros con pros y contras.  
   - **Capa 2 (Estructura y aprendizaje)**: Al estructurar el backlog e hitos, explica en lenguaje llano qué función cumple cada bloque y **qué aprenderá el usuario en cada etapa** para que desarrolle criterio técnico propio.  
   - **Capa 3 (Requisitos vivos)**: Destila solo lo necesario en `docs/PRD.md`, explicando siglas y conceptos técnicos como un **profesor particular** antes de cada decisión.  
3. **Costo de revertir**: Solo entra a la PRD lo caro de cambiar después (problema, usuarios, alcance v1, restricciones de stack, datos centrales, auth, pagos, integraciones, seguridad, presupuesto). Lo barato de cambiar (pantallas, campos, detalles de flujo) vive en `tasks/`.  
4. **Anti-asunción y trazabilidad de estado**: Si falta un dato se pregunta; lo no verificable se marca `NO VERIFICADO`. Todo texto redactado por el agente nace `PROPUESTO` y solo pasa a `CONFIRMADO` cuando el usuario aprueba su contenido literal.

## Flujo — Proyecto Nuevo

### 0\. Leer aprendizajes globales

Lee `APRENDIZAJES.md` en la raíz de la suite antes de entrevistar. Si no existe, repórtalo al cierre. Inyecta sus reglas activas en el `AGENTS.md` que generes.

### 1\. Fijar carpeta del proyecto y recibir la Visión (Capa 1\)

Acuerda nombre y ruta del directorio del proyecto (pregunta directa en el chat) y créalo si no existe. Si el usuario trae una idea caótica o abierta, organízala primero en un resumen claro con opciones, pros y contras antes de recorrer los dominios faltantes.

### 2\. Entrevista por dominios y Estructura (Capa 2\)

Recorre `references/checklist-descubrimiento.md` saltando solo lo que genuinamente `NO APLICA` (declarándolo):

3. 1\. Problema y usuarios · 2\. Éxito observable y criterio de fracaso · 3\. Presupuesto e infraestructura (verificar precios vigentes con `explorador`/web; nunca asumir gratuidad) · 4\. Alcance v1, fuera de alcance e hitos previstos · 5\. Backlog de historias verticales de 1 línea (la \#1 es siempre el esqueleto mínimo funcional, indicando qué aprenderá el usuario al construir cada bloque) · 6\. Decisiones caras de revertir · 7\. Restricciones, conectividad (offline, gama baja, cortes) y accesibilidad · 8\. Seguridad obligatoria (Security by Design/Default \+ privacidad ante IA/terceros) · 9\. Datos e integraciones (nivel conceptual) · 10\. Identidad visual (`CON MATERIAL` / `SIN MATERIAL` / `PENDIENTE DE ENTREGA` / `NO APLICA`; se delega a `/marca`).  
- **Aplicación de la regla de preguntas**: Si un bloque agrupa 3+ decisiones importantes o una lista de 3+ ítems para selección múltiple (ej. backlog, alcance v1 o señales de éxito), usa los 2 turnos (Turno N explicación cerrando con *«¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?»* → Turno N+1 herramienta nativa). Si solo quedan 1 o 2 preguntas puntuales en un paso, hazlas directo en el chat en el mismo turno.  
- **Revisión alcance vs. presupuesto**: Antes del checkpoint, contrasta todo el alcance v1 contra el presupuesto y, si algún ítem lo excede, propón recortar, postergar o sustituir.
- **Pregunta de reuso**: antes del checkpoint, responde por escrito la pregunta de reuso de la sección 4 del checklist y registra su respuesta en la PRD.

### 3\. Checkpoint humano (en 2 turnos si hay 3+ bloques/ítems a aprobar)

- **Turno N (Solo texto)**: Lista el desglose completo de ítems por dominio con su estado (`CONFIRMADO` / `PROPUESTO` / `PENDIENTE` / `NO APLICA`) y cierra con: **«¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?»**.  
- **Turno N+1**: Aprobación con herramienta nativa (si son 3+ ítems en selección múltiple) o respuesta en chat.
- **Prueba de parafraseo (Lector Ingenuo)**: antes del Turno N, un subagente con contexto fresco — recibe solo el desglose del checkpoint, sin la conversación — intenta parafrasear cada ítem, con el mandato del Lector Ingenuo de `trabajar/references/personas-adversariales.md` adaptado a ítems de descubrimiento. El ítem que no pueda parafrasear entra al Turno N marcado `AMBIGUO`, con la pregunta exacta que lo desambiguaría, y no pasa a aprobación sin resolverla.

### 4\. Generación de artefactos (Capa 3\)

Con el checkpoint aprobado, escribe:

- `docs/PRD.md` (desde `templates/prd-template.md`, máx. \~120 líneas, versión `0.1.0`, fase `pre-alfa`).  
- `AGENTS.md` (desde `templates/agents-template.md`, \~60 líneas, con mapa de contexto y reglas de `APRENDIZAJES.md`).  
- `MEMORY.md` (desde `templates/memory-template.md`, espejo de versión/fase, cambios sin publicar e hitos diferidos).  
- `tasks/.gitkeep` (directorio para futuras features sustanciales).  
- Archivos de los **5 agentes del proyecto** (`coordinador`, `explorador`, `trabajador`, `tester`, `revisor`), instanciados desde `trabajar/references/agent-template.md` en el formato nativo del entorno.
- **Revisión fresca de la PRD**: generada la PRD, encarga su revisión a un subagente con contexto fresco según `references/revision-fresca-prd.md` y conserva los hallazgos para el reporte de cierre.

### 5\. Reporte de cierre

Entrega el reporte en texto: archivos creados (1 línea c/u), cápsula de profesor particular (qué estructura base quedó armada y por qué protege el proyecto), ítems `PENDIENTES`, autoverificación obligatoria (*«Decisiones explicadas antes de preguntar: sí/no»* y *«Contenidos validados por el usuario: cuáles»*), instrucción explícita de abrir una **sesión nueva** y seleccionar en ella el agente `coordinador` recién creado — la sesión actual no lo carga: sin ese paso, el flujo no funcionará — y, al final del mismo mensaje en el chat, pregunta directamente si desea pasar a `/esqueleto`.

## Modo Inspección — Adaptar un Proyecto Existente a la Suite

Cuando el proyecto ya tiene código o el usuario pide adaptar/incorporar su proyecto a la suite:

1. **Inspección en solo lectura**: Mapea estructura, stack real, arquitectura, comandos, activos visuales y tests existentes (delegando al subagente `explorador` creado desde `trabajar/references/agent-template.md` si el repo es mediano/grande). Ejecuta además la **auditoría de rastros de generadores IA** (Google AI Studio, Lovable, Bolt, Replit, v0, etc.) en solo lectura según `references/auditoria-rastros-generadores.md`.  
2. **Línea base**: Ejecuta la suite de tests actual sin modificar código y registra el resultado literal en `MEMORY.md` (§ Anomalías si hay fallos previos).  
3. **Explicación como Profesor Particular \+ Entrevista acotada**: Explica al usuario una radiografía clara de lo encontrado en su proyecto (fortalezas, deuda técnica o huecos; y, si `references/auditoria-rastros-generadores.md` detectó rastros, el diagnóstico clasificado en 🟢 eliminable sin impacto / 🟡 revisar / 🔴 no tocar) y pregunta solo lo que el código no responde: problema, alcance v1, presupuesto, seguridad e identidad visual oficial (aplicando herramienta nativa en 2 turnos solo si son 3+ decisiones/opciones en bloque; si son 1 o 2 preguntas, directo en el chat).  
4. **Reconstrucción documental**: Tras el checkpoint humano, genera `docs/PRD.md` con encabezado `Origen: reconstruida por inspección (AAAA-MM-DD)` (marcando como `PROPUESTO` lo inferido del código aún no confirmado), `AGENTS.md` con los comandos reales, `MEMORY.md` (registrando en `## Próximos Pasos` la limpieza de rastros 🟢 detectados, sin modificar código durante `/arrancar`), `tasks/.gitkeep` y el agente `coordinador`.  
5. **Cierre**: Reporte en el chat con las **acciones siguientes** (incluyendo, si hubo hallazgos 🟢 de generadores IA, el listado concreto de lo que se puede eliminar sin afectar la funcionalidad y advirtiendo los 🟡 que no deben tocarse) y pregunta final directa en texto sugiriendo el siguiente paso (`/trabajar` si la base está lista — por ejemplo, en ruta Directa para ejecutar esa limpieza —, o `/esqueleto` si falta configurar runner de tests o estructura base), incluyendo la instrucción explícita de abrir una **sesión nueva** y seleccionar en ella el agente `coordinador` recién creado — la sesión actual no lo carga: sin ese paso, el flujo no funcionará —.