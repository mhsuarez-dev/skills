---
name: trabajar
description: >-
  Flujo adaptativo en 3 carriles: Directo (cambios menores sin ceremonia),
  Guiado (2 turnos Intent/Spec, Plan, tests en multi-select con ancla ROJO y
  candado) y Blindado (riesgo Alto con [ADV] y revisión Frontera).
compatibility: Agnóstica (Antigravity, Claude Code, OpenCode, Codex y entornos Agent Skills).
metadata:
  version: "0.2.0-beta"
  suite: ai-dev
---

# `/trabajar` — Flujo Adaptativo en 3 Carriles

Reglas (opciones cortas, claridad + rigor técnico, Micro-Tutor, caché): [reglas.md](./references/reglas.md). Carriles y equipo: [carriles.md](./references/carriles.md).

## Etapa 1 — Snapshot y Carril (Solo Lectura)
1. Corre `node <ruta_scripts>/context-snapshot.mjs --tests` (lee por rango solo la sección puntual de `PRD.md`/`MARCA.md` si aplica).
2. Clasifica por **riesgo real** y confirma en widget corto (propón `Directo` primero si es menor):
   - **`Directo`**: cosmético, copy, CSS, refactor menor o bugfix obvio (≤ 2–3 archivos, sin auth/pagos/PII/BD).
   - **`Guiado`**: feature real, lógica de negocio, flujo UX o cambio multi-módulo.
   - **`Blindado`**: auth, permisos, pagos, PII/datos sensibles, migraciones BD o pivote caro.

## Carril `Directo` (Cero Ceremonia)
- Sin `tasks/`, sin TDD ceremonial ni subagentes.
- Si hay duda, pregunta breve; si no, edita en sesión principal, corre tests existentes + build, comitea con `git-identidad.mjs --commit`, deja 1 línea en `MEMORY.md` **solo si aporta valor** y entrega resumen breve.

## Carriles `Guiado` y `Blindado` (Sin Saltar Turnos)
*(Prohibido lanzar Intent, Spec y Plan juntos en 1 turno).*

### Turno 1 — Clarificar `Intent` (2–3 preguntas, obligatorio)
- Haz **2–3 preguntas** en widget (≤ 6–8 palabras) sobre **para qué sirve, enfoque y qué queda fuera**. Espera respuesta.

### Turno 2 — Clarificar `Spec` (2–3 preguntas, obligatorio)
- Con el Intent cerrado, haz **2–3 preguntas** en widget sobre **reglas verificables, bordes, errores y prohibiciones** (`[ADV]` de seguridad/permisos en `Blindado`). Espera respuesta y crea `tasks/<slug>.md` ([task-template.md](./assets/task-template.md)).

### Turno 3 — Aprobar `Plan` (1 solo turno)
- Resume `Intent + Spec` cerrados y muestra el **`Plan` (≤ 5 pasos)** en el chat. Aprueba en widget (`(Recomendada) Aprobar Plan` / `Ajustar` / `Cancelar`).

### Turno 4 — `Tests` (Explicación + 1 Multi-Select)
- **En el chat**: lista cada test (`T1..TN`, `[ADV]` en `Blindado`) explicando en lenguaje claro y técnico **qué prueba, cómo funciona y qué fallo evita**.
- **En el widget**: lanza **1 pregunta multi-select** (`T1: ...`) para elegir cuáles implementar (o ajustar/explicar). Registra elegidos en `G4` de `tasks/<slug>.md`.

### Ejecución Separada (Ancla ROJO + Candado + Caché Caliente)
*(Nunca escribas tests e implementación en el mismo turno/contexto).*
1. **Fase A (Tests + Ancla ROJO)**: en turno dedicado (sesión principal o `trabajador` limpio viendo solo `Spec` y tests elegidos), escribe **solo los tests**, confirma **ROJO**, comitea ancla (`test: <slug>`) vía `git-identidad.mjs --commit` y activa `ai-dev-lock.mjs on --anchor <hash>`.
2. **Fase B (Implementación bajo Candado)**: invoca a `trabajador` en **turno nuevo** (prefijo estable: `Rol/reglas → tasks/<slug>.md → ancla y archivos`) con candado activo (`guard-pretool.mjs` bloquea editar tests) hasta **VERDE** (reutiliza ese `trabajador` ante ajustes para caché caliente). Libera `ai-dev-lock.mjs off`. *(Si se omitieron todos los tests, omite Fase A/B lock y usa `--no-tests`).*
3. **Cierre único**: actualiza `tasks/<slug>.md` (`G4` en `VERDE`), `MEMORY.md` y `AGENTS.md` (Regla 2ª vez), comitea vía `git-identidad.mjs --commit` y corre:
   `node <ruta_scripts>/verificar-cierre.mjs --anchor <hash> --feature tasks/<slug>.md --test-cmd "<cmd>" --verify-red`
4. Reporte compacto + Micro-Tutor (solo ante concepto nuevo) + widget (`Revisar (/revisar)` / `Cerrar local` / `Cerrar y push`).
