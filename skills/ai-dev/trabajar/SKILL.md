---
name: trabajar
description: >-
  Flujo adaptativo en 3 carriles: Directo (cambios menores sin ceremonia),
  Guiado (2 turnos Intent/Spec, Plan en 1 turno, tests en multi-select y caché
  caliente) y Blindado (riesgo Alto con candado de tests). Usar ante /trabajar.
compatibility: Agnóstica (Antigravity, Claude Code, OpenCode, Codex y entornos Agent Skills).
metadata:
  version: "0.2.0-beta"
  suite: ai-dev
---

# `/trabajar` — Flujo Adaptativo en 3 Carriles

Reglas (opciones cortas, claridad + rigor técnico, Micro-Tutor, caché): [reglas.md](./references/reglas.md). Carriles y equipo: [carriles.md](./references/carriles.md).

## Etapa 1 — Snapshot y Carril (Solo Lectura)
1. Corre `node <ruta_scripts>/context-snapshot.mjs --tests` (1 comando; lee por rango solo la sección puntual de `PRD.md`/`MARCA.md` si aplica).
2. Clasifica por **riesgo real** y confirma en widget corto (propón `Directo` primero si es menor):
   - **`Directo`**: cosmético, copy, CSS, refactor menor o bugfix obvio (≤ 2–3 archivos, sin auth/pagos/PII/BD).
   - **`Guiado`**: feature real, lógica de negocio, flujo UX o cambio multi-módulo.
   - **`Blindado`**: auth, permisos, pagos, PII/datos sensibles, migraciones BD o pivote caro.

## Carril `Directo` (Cero Ceremonia)
- Sin `tasks/`, sin TDD ceremonial ni subagentes.
- Si hay duda puntual, pregunta breve; si no, edita directo en sesión principal, corre tests existentes + build, comitea con `git-identidad.mjs --commit`, deja 1 línea en `MEMORY.md` **solo si aporta valor** y entrega resumen breve.

## Carriles `Guiado` y `Blindado` (Sin Saltar Turnos)
*(Prohibido lanzar Intent, Spec y Plan juntos en un solo turno. Respeta esta secuencia).*

### Turno 1 — Clarificar `Intent` (2–3 preguntas, obligatorio)
- Haz **2–3 preguntas** en widget (opciones cortas ≤ 6–8 palabras + recomendación) para afinar **para qué sirve, qué enfoque prefiere y qué queda fuera**. Espera respuesta antes de armar la Spec.

### Turno 2 — Clarificar `Spec` (2–3 preguntas, obligatorio)
- Con el Intent confirmado, haz **2–3 preguntas** en widget sobre **reglas verificables, bordes, errores y qué NO debe pasar** (en `Blindado` añade casos adversariales de seguridad/permisos `[ADV]`). Espera respuesta y crea `tasks/<slug>.md` ([task-template.md](./assets/task-template.md)).

### Turno 3 — Aprobar `Plan` (1 solo turno)
- Muestra resumen breve de `Intent + Spec` cerrados y el **`Plan` completo (≤ 5 pasos)** en el chat. Aprueba en widget (`(Recomendada) Aprobar Plan` / `Ajustar` / `Cancelar`).

### Turno 4 — `Tests` (Explicación Clara + 1 Multi-Select)
1. **En el chat**: lista cada test (`T1..TN`, marcando `[ADV]` en `Blindado`) explicando con rigor técnico y lenguaje claro **qué prueba, cómo funciona y qué fallo evita**.
2. **En el widget**: lanza **1 pregunta multi-select** (`T1: ...`, ≤ 6–8 palabras) para elegir cuáles implementar (o pedir ajustar/explicar más). Registra los elegidos en `G4` de `tasks/<slug>.md`.

### Ejecución (Caché Caliente) y Cierre
- **`Guiado`**: delega a `trabajador` (`Rápido`, prefijo estable: `Rol/reglas → tasks/<slug>.md → archivos`) para implementar código + tests hasta verde. Reutiliza el `trabajador` activo ante ajustes del mismo bloque (caché caliente).
- **`Blindado`**: escribe tests aprobados, comitea ancla (`test: <slug>`) vía `git-identidad.mjs --commit` confirmando **ROJO**, activa `ai-dev-lock.mjs on --anchor <hash>`, delega a `trabajador` y libera `ai-dev-lock.mjs off` al verde.
- **Cierre único**: actualiza `tasks/<slug>.md` (`G4` en `VERDE`), `MEMORY.md` y `AGENTS.md` (Regla 2ª vez), comitea vía `git-identidad.mjs --commit` y corre 1 vez:
  - `Guiado`: `node <ruta_scripts>/verificar-cierre.mjs --no-tests --feature tasks/<slug>.md --test-cmd "<cmd>"`
  - `Blindado`: `node <ruta_scripts>/verificar-cierre.mjs --anchor <hash> --feature tasks/<slug>.md --test-cmd "<cmd>" --verify-red`
- Reporte compacto + Micro-Tutor (solo si hubo concepto nuevo) + widget (`Cerrar local` en `Guiado` o `Revisar (/revisar)` en `Blindado` / `Cerrar y push`).
