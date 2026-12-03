---
name: trabajar
description: >-
  Flujo adaptativo en 3 carriles: Directo (cambios menores sin ceremonia),
  Guiado (clarificación, Spec+Plan, tests en multi-select y caché caliente) y
  Blindado (riesgo Alto con candado de tests). Usar ante /trabajar.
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
- Si hay una duda puntual, pregunta breve; si no, edita directo en sesión principal, corre tests existentes + build, comitea con `git-identidad.mjs --commit`, deja 1 línea en `MEMORY.md` **solo si aporta valor** y entrega resumen breve.

## Carriles `Guiado` y `Blindado` (Paso a Paso Claro)

### Paso 1 — Clarificación Dinámica
- Pregunta en widget **solo huecos o decisiones reales** que el código no responde (bordes, reglas de negocio, prohibiciones; en `Blindado` añade casos adversariales de seguridad/permisos). Sin cuotas fijas.

### Paso 2 — Spec + Plan (`tasks/<slug>.md`)
- Crea **1 archivo** `tasks/<slug>.md` ([task-template.md](./assets/task-template.md): `Intent`, `Spec`, `Plan` ≤ 5 pasos y `G4`).
- Muestra en el chat un **resumen claro de Spec y Plan** (sin obligar a abrir el archivo) y aprueba en widget (`(Recomendada) Aprobar Plan` / `Ajustar` / `Cancelar`). *(En `Blindado`, aprueba Spec antes de Plan si hay reglas críticas complejas).*

### Paso 3 — Tests (Explicación Clara + 1 Multi-Select)
1. **En el chat**: lista cada test (`T1..TN`, marcando `[ADV]` en `Blindado`) explicando con rigor técnico y lenguaje claro **qué prueba, cómo funciona y qué fallo evita**.
2. **En el widget**: lanza **1 sola pregunta multi-select** (`T1: ...`, ≤ 6–8 palabras) para elegir cuáles implementar (el usuario puede pedir explicar/ajustar/agregar).
3. Registra los elegidos en `G4` de `tasks/<slug>.md`.

### Paso 4 — Implementación (Caché Caliente) y Cierre
- **`Guiado`**: delega a `trabajador` (`Rápido`, prefijo estable: `Rol/reglas → tasks/<slug>.md → archivos`) para implementar código + tests hasta verde. Reutiliza el `trabajador` activo ante ajustes del mismo bloque (caché caliente).
- **`Blindado`**: escribe tests aprobados, comitea ancla (`test: <slug>`) vía `git-identidad.mjs --commit` confirmando **ROJO**, activa `ai-dev-lock.mjs on --anchor <hash>`, delega a `trabajador` y libera `ai-dev-lock.mjs off` al verde.
- **Cierre único**: actualiza `tasks/<slug>.md` (`G4` en `VERDE`), `MEMORY.md` y `AGENTS.md` (Regla 2ª vez), comitea vía `git-identidad.mjs --commit` y corre 1 vez:
  - `Guiado`: `node <ruta_scripts>/verificar-cierre.mjs --no-tests --feature tasks/<slug>.md --test-cmd "<cmd>"`
  - `Blindado`: `node <ruta_scripts>/verificar-cierre.mjs --anchor <hash> --feature tasks/<slug>.md --test-cmd "<cmd>" --verify-red`
- Entrega reporte compacto + Micro-Tutor (solo si hubo concepto nuevo) + widget (`Cerrar local` en `Guiado` o `Revisar (/revisar)` en `Blindado` / `Cerrar y push`).
