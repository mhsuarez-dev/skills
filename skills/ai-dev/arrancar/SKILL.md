---
name: arrancar
description: >-
  Inicia un proyecto nuevo desde una idea o divagación libre, o adapta e
  inspecciona un proyecto existente a la suite ai-dev (Modo Inspección). Guía
  la entrevista macro en formato Micro-Tutor, genera docs/PRD.md, AGENTS.md,
  MEMORY.md y los agentes persistentes con selección recomendada de modelos por
  rol. Usar ante /arrancar, al iniciar o validar una idea nueva, o al adaptar
  un repositorio existente a la suite.
compatibility: Agnóstica (Antigravity, Claude Code, OpenCode, Codex y agentes compatibles con Agent Skills).
metadata:
  version: "0.1.0-beta"
  suite: ai-dev
---

# `/arrancar` — Base Macro del Proyecto y Equipo Persistente

Reglas transversales (preguntas 1–2 en chat vs. ≥ 3 en 2 turnos, Micro-Tutor de 3–4 líneas antes de decidir y cápsula ≤ 150 palabras, no auto-encadenar): ver [agent-template.md](../trabajar/references/agent-template.md) § 1.

Entregables: `docs/PRD.md` (mapa macro de decisiones caras, ~110 líneas), `AGENTS.md` (< 1 pág.), `MEMORY.md`, `tasks/.gitkeep` y los **archivos persistentes de agentes** con modelos elegidos por el usuario.

## Flujo — Proyecto Nuevo

### 0. Memoria global (`~/.ai-dev/APRENDIZAJES.md`)
Lee `~/.ai-dev/APRENDIZAJES.md`. Si no existe, créalo automáticamente desde [aprendizajes-template.md](./assets/aprendizajes-template.md). Incorpora sus reglas activas en `AGENTS.md`.

### 1. Carpeta e Idea en bruto
Acuerda nombre y ruta del directorio (directo en chat) y créalo si no existe. Si el usuario trae una divagación abierta, ordénala primero en un resumen breve con 2–3 caminos claros (pros/contras en 3–4 líneas c/u).

### 2. Entrevista macro en 5 bloques (`references/checklist-descubrimiento.md`)
Recorre los dominios saltando lo que genuinamente `NO APLICA` (declarándolo). Aplica Micro-Tutor (3–4 líneas por decisión técnica):
1. **Problema, usuarios y éxito/fracaso** (hipótesis medible).
2. **Presupuesto, conectividad y seguridad base** (verificar precios vigentes con `explorador`/web; nunca asumir gratuidad; Security by Design/Default + privacidad ante IA).
3. **Decisiones caras y datos/integraciones** (plataforma, entidades centrales, auth, pagos, integraciones externas).
4. **Alcance v1, exclusiones, pregunta de reuso y backlog vertical** (bloques de **≤ 5 ítems** de 1 línea sin recetar la solución; el #1 es siempre el esqueleto mínimo; contrastar alcance vs. presupuesto).
5. **Estado de identidad visual** (`CON MATERIAL` / `SIN MATERIAL` / `PENDIENTE DE ENTREGA` / `NO APLICA`; el diseño visual se delega a `/marca`).

### 3. Checkpoint humano (aprobación literal)
Lista el desglose por dominio con su estado (`CONFIRMADO` / `PROPUESTO` / `PENDIENTE` / `NO APLICA`). Si son ≥ 3 bloques a aprobar, usa 2 turnos (texto cerrando con *«¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?»* → widget nativo o lista numerada).
- *Opcional (solo proyectos complejos o a pedido)*: pasada de contexto fresco (`Lector Ingenuo` o [revision-fresca-prd.md](./references/revision-fresca-prd.md)).

### 4. Selección de modelos por rol y generación de artefactos
1. **Explorar modelos disponibles**: sigue el protocolo de [agent-template.md](../trabajar/references/agent-template.md) § 3 según el entorno detectado (Antigravity, Claude Code, OpenCode o Codex) y presenta la tabla recomendada con **nombres reales de modelos** (y tier nativo mapeado si aplica, nunca solo tiers genéricos; incluye **modelo cruzado** en `revisor` cuando haya varios proveedores) para que el usuario confirme o ajuste.
2. **Escribir artefactos**:
   - `docs/PRD.md` desde [prd-template.md](./assets/prd-template.md) (`0.1.0 · pre-alfa`).
   - `AGENTS.md` desde [agents-template.md](./assets/agents-template.md) (≤ 50 líneas, con tabla de modelos asignados).
   - `MEMORY.md` desde [memory-template.md](./assets/memory-template.md).
   - `tasks/.gitkeep`.
   - **Los 5 archivos persistentes de agentes** en la carpeta y sintaxis exacta del entorno (`.agents/agents/`, `.claude/agents/`, `.opencode/agents/` o `.codex/agents/`).

### 5. Reporte de cierre
- Archivos creados (1 línea c/u), tabla final de modelos por rol e ítems `PENDIENTES`.
- **Cápsula Micro-Tutor** (≤ 150 palabras: qué estructura base quedó armada y cómo protege al proyecto; añade 3 recursos solo si hubo un concepto técnico nuevo clave).
- Si el entorno requiere recargar agentes en sesión nueva (ej. OpenCode), indícalo en 1 línea; si los detecta al vuelo, no exijas reinicio.
- Pregunta directo en chat si desea continuar con `/esqueleto`.

---

## Modo Inspección — Adaptar un Proyecto Existente

Se activa cuando el repo ya tiene código o el usuario pide adaptar/incorporar su proyecto:
1. **Inspección en solo lectura**: mapea stack, comandos, arquitectura, activos visuales y tests (delega al `explorador` si el repo es grande). Ejecuta la auditoría en solo lectura de [auditoria-rastros-generadores.md](./references/auditoria-rastros-generadores.md).
2. **Línea base**: ejecuta los tests actuales sin modificar código y anota fallos previos en `MEMORY.md`.
3. **Radiografía + entrevista acotada**: resume fortalezas, huecos y rastros (🟢 eliminable / 🟡 revisar / 🔴 no tocar); pregunta solo lo que el código no responde (problema, alcance v1, presupuesto, seguridad, marca).
4. **Reconstrucción documental + agentes con modelos**: tras checkpoint y selección de modelos (Paso 4), genera `docs/PRD.md` (`Origen: reconstruida por inspección`, marcando `PROPUESTO` lo inferido), `AGENTS.md` con comandos reales, `MEMORY.md` (anotando limpieza 🟢 en Próximos Pasos sin tocar código aún), `tasks/.gitkeep` y los agentes persistentes.
5. **Cierre**: reporte breve con hallazgos y pregunta directo en chat si prefiere `/trabajar` (ej. para limpieza 🟢) o `/esqueleto` (si falta runner de tests/arnés).
