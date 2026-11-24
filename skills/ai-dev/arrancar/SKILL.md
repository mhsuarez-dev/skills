---
name: arrancar
description: >-
  Inicia un proyecto nuevo desde una idea o divagación libre, o adapta e
  inspecciona un proyecto existente a la suite ai-dev (Modo Inspección). Guía
  la entrevista macro en formato Micro-Tutor, aprueba el PRD en 2 turnos,
  genera docs/PRD.md, AGENTS.md, MEMORY.md y los agentes persistentes con
  modelos verificados por rol. Usar ante /arrancar, al iniciar una idea o al
  adaptar un repositorio existente.
compatibility: Agnóstica (Antigravity, Claude Code, OpenCode, Codex y agentes compatibles con Agent Skills).
metadata:
  version: "0.1.0-beta"
  suite: ai-dev
---

# `/arrancar` — Base Macro del Proyecto y Equipo Persistente

Reglas transversales (herramienta nativa de preguntas, protocolo de 2 turnos exclusivo para aprobar el PRD, Micro-Tutor, autoría Git): ver [reglas.md](../trabajar/references/reglas.md). Roles y plataformas: ver [agent-template.md](../trabajar/references/agent-template.md).

Entregables: `docs/PRD.md` (mapa macro de decisiones caras, ~110 líneas), `AGENTS.md` (< 1 pág.), `MEMORY.md`, `tasks/.gitkeep` y los **5 archivos persistentes de agentes** con selección y prueba de humo de modelos por rol.

## Flujo — Proyecto Nuevo

### 0. Memoria global (`~/.ai-dev/APRENDIZAJES.md`)
Lee `~/.ai-dev/APRENDIZAJES.md`. Si no existe, créalo automáticamente desde [aprendizajes-template.md](./assets/aprendizajes-template.md). Incorpora sus reglas activas en `AGENTS.md`.

### 1. Carpeta e Idea en bruto
Acuerda nombre y ruta del directorio (pregunta abierta en chat) y créalo si no existe. Si el usuario trae una divagación abierta, ordénala primero en 2–3 caminos claros (pros/contras en 3–4 líneas c/u) y confirma cuál seguir con la herramienta nativa de preguntas.

### 2. Entrevista macro en rondas y 5 bloques (`references/checklist-descubrimiento.md`)
Recorre los dominios **por rondas de frontera** (solo preguntas cuyas prerrequisitos ya están cerrados; los hechos verificables los investiga el agente, no el usuario), saltando lo que genuinamente `NO APLICA` (declarándolo). Aplica Micro-Tutor (3–4 líneas por decisión técnica) y usa la herramienta nativa con recomendación cuando haya opciones cerradas. **Prohibido rellenar huecos críticos en silencio**: ninguna decisión cara del bloque 3 cierra como `PROPUESTO` sin confirmación explícita o marca `PENDIENTE`:
1. **Problema, usuarios, éxito/fracaso y reglas prohibidas** (hipótesis medible + qué NO debe pasar nunca, abusos o contexto de negocio no escrito).
2. **Presupuesto, conectividad y seguridad base** (verificar precios vigentes mediante búsqueda web / docs oficiales; nunca asumir gratuidad; Security by Design/Default + privacidad ante IA).
3. **Decisiones caras y datos/integraciones** (plataforma, entidades centrales, auth, pagos, integraciones externas).
4. **Alcance v1, exclusiones, pregunta de reuso y backlog vertical** (bloques de **≤ 5 ítems** de 1 línea sin recetar la solución; el #1 es siempre el esqueleto mínimo; contrastar alcance vs. presupuesto).
5. **Estado de identidad visual** (`CON MATERIAL` / `SIN MATERIAL` / `PENDIENTE DE ENTREGA` / `NO APLICA`; el diseño visual se delega a `/marca`).

### 3. Checkpoint humano del PRD (Protocolo obligatorio de 2 turnos)
- **Turno N (solo texto)**: lista el desglose completo por dominio con su estado (`CONFIRMADO` / `PROPUESTO` / `PENDIENTE` / `NO APLICA`, señalando cualquier `PROPUESTO` pendiente de validar) y cierra exactamente con *«¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?»*.
- **Turno N+1**: tras resolver dudas/ajustes, lanza la herramienta nativa de preguntas (o lista numerada si el entorno carece de widget) para aprobar el PRD y **ofrece activamente** (como opción recomendada salvo proyectos triviales) la pasada de contexto fresco ([revision-fresca-prd.md](./references/revision-fresca-prd.md)) al generar `docs/PRD.md` en Paso 4.

### 4. Selección, verificación de modelos y generación de artefactos
1. **Explorar modelos en vivo**: sigue [agent-template.md](../trabajar/references/agent-template.md) § 2–3 según el entorno activo (Antigravity, Claude Code, OpenCode o Codex) sin inventar ni fijar IDs obsoletos. Presenta la tabla recomendada (incluyendo **modelo cruzado** en `revisor` si hay varios proveedores) y confirma/ajusta usando la herramienta nativa de preguntas.
2. **Escribir artefactos**:
   - `docs/PRD.md` desde [prd-template.md](./assets/prd-template.md) (`0.1.0 · pre-alfa`).
   - `AGENTS.md` desde [agents-template.md](./assets/agents-template.md) (≤ 50 líneas, con tabla de modelos asignados).
   - `MEMORY.md` desde [memory-template.md](./assets/memory-template.md).
   - `tasks/.gitkeep`.
   - **Los 5 archivos persistentes de agentes** en la carpeta y sintaxis del entorno (`.agents/agents/`, `.claude/agents/`, `.opencode/agents/` o `.codex/agents/`).
3. **Prueba de humo de modelos**: invoca una comprobación trivial de solo lectura en los subagentes configurados pasando su modelo/rol según [reglas.md](../trabajar/references/reglas.md) § 4 y anota `VERIFICADO` o `NO VERIFICABLE` en la tabla de `AGENTS.md`.

### 5. Reporte de cierre
- Archivos creados (1 línea c/u), tabla final de modelos por rol con estado de verificación e ítems `PENDIENTES`.
- **Cápsula Micro-Tutor** (≤ 150 palabras; añade 3 recursos solo si hubo un concepto técnico nuevo clave).
- Si el entorno requiere recargar agentes en sesión nueva (ej. OpenCode), indícalo en 1 línea.
- Pregunta siguiente paso con herramienta nativa (`/esqueleto` / `/marca` / pausar aquí).

---

## Modo Inspección — Adaptar un Proyecto Existente

Se activa cuando el repo ya tiene código o el usuario pide adaptar su proyecto:
1. **Inspección en solo lectura**: mapea stack, comandos, arquitectura, activos visuales y tests (delega al `explorador` si el repo es grande). Ejecuta la auditoría en solo lectura de [auditoria-rastros-generadores.md](./references/auditoria-rastros-generadores.md).
2. **Línea base**: ejecuta los tests actuales sin modificar código y anota fallos previos en `MEMORY.md`.
3. **Radiografía + entrevista acotada**: resume fortalezas, huecos y rastros (🟢 eliminable / 🟡 revisar / 🔴 no tocar); pregunta solo lo que el código no responde (problema, alcance v1, presupuesto, seguridad, marca).
4. **Reconstrucción documental + agentes verificados**: tras checkpoint del PRD en 2 turnos (Paso 3) y selección + prueba de humo de modelos (Paso 4), genera `docs/PRD.md` (`Origen: reconstruida por inspección`, marcando `PROPUESTO` lo inferido), `AGENTS.md` con comandos reales, `MEMORY.md`, `tasks/.gitkeep` y los 5 agentes persistentes.
5. **Cierre**: reporte breve con hallazgos y pregunta siguiente paso con herramienta nativa (`/trabajar` para limpieza 🟢 / `/esqueleto` para arnés y tests / pausar).
