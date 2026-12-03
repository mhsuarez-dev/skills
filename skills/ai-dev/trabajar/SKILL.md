---
name: trabajar
description: >-
  Flujo diario por riesgo: Directo (cosmético), Rápido (1 pausa, <=3 archivos) o
  Medio/Alto (intent->spec->plan, 3 pausas y tests en widget), con hook de tests
  y verificar-cierre.mjs. Usar ante /trabajar o al construir/corregir algo.
compatibility: Agnóstica (Antigravity, Claude Code, OpenCode, Codex y entornos Agent Skills).
metadata:
  version: "0.1.0-beta"
  suite: ai-dev
---

# `/trabajar` — Flujo por Carriles y Bucle Verificado

Reglas (lenguaje llano sin jerga, caché, opciones ≤ 6–8 palabras): [reglas.md](./references/reglas.md). Riesgos: [matriz-riesgo.md](../revisar/references/matriz-riesgo.md).

## Etapa 1 — Snapshot, Riesgo y Carril (Solo Lectura)
1. Corre `node <ruta_scripts>/context-snapshot.mjs --tests` en 1 comando (evita leer archivos enteros; delega a `explorador` `Ligero` de `AGENTS.md` solo en barridos > 5 archivos). Lee con rango solo la sección puntual de `PRD.md`/`MARCA.md`.
2. Clasifica y confirma ruta en widget corto:
   - **`Bajo` (`Directo`)**: cosmético puro (color/copy/CSS) → edita `coordinador` (sesión `Rápida`), build + visual, commit y `verificar-cierre.mjs --no-tests`.
   - **`Rápido` (`Medio-Bajo`)**: feature acotada o bugfix claro en **≤ 3 archivos** (sin auth, pagos, PII ni BD) → **1 pausa consolidada**.
   - **`Medio`**: feature multi-módulo o flujo UX → **3 pausas** (`Spec` → `Plan` → tests en **1 modal**).
   - **`Alto`**: auth, pagos, PII, migraciones o pivote caro → **3 pausas** + auditoría fresca `spec.md` (`Frontera`) + 4 personas `ADV`.

## Etapa 2 — Definición y Aprobación
- **`Rápido` (1 Pausa)**: si falta regla crítica, 1–3 preguntas breves; corre `node <ruta_scripts>/init-feature.mjs <slug> --risk rapido`, redacta mini `intent/spec/plan` y propón **2–3 tests clave** en **1 resumen claro + 1 modal** (`(Recomendada) Aprobar y construir` / métodos / `Ajustar` / `Cancelar`).
- **`Medio` / `Alto` (3 Pausas — [interrogatorio-spec.md](./references/interrogatorio-spec.md))**:
  1. Lanza ≥ 4 preguntas previas (1 tanda) y corre `init-feature.mjs <slug> --risk <medio|alto>`.
  2. **Pausa 1 (Spec)**: redacta `spec.md` + [personas-adversariales.md](./references/personas-adversariales.md) (en línea en `Medio`; subagente `Frontera` en `Alto`). Muestra resumen claro y aprueba solo Spec.
  3. **Pausa 2 (Plan)**: tras aprobar Spec, redacta `plan.md` (≤ 5 pasos) y aprueba en 1 bloque.
  4. **Pausa 3 (Tests — [tests-interactivos.md](./references/tests-interactivos.md))**: propón **4–6 tests** (`Medio`) o **5–8** (`Alto`) en **1 modal** (2–3 métodos cortos + `Explicar` + `Omitir`). Registra aprobados en `plan.md` (`G4`).

## Etapa 3 — Construcción (`Rápido` + Caché)
1. **`tester` (`Rápido`; `Frontera` en `Alto` según `AGENTS.md`)**: escribe solo tests aprobados, comitea ancla (`test: <bloque>`) vía `git-identidad.mjs --commit` y confirma **ROJO**.
2. **Candado + `trabajador` (`Rápido` de `AGENTS.md`)**: activa `ai-dev-lock.mjs on --anchor <hash>`. Prompt ordenado (**rol/reglas → spec/plan → ROJO + tests del área al final**). En ajustes del mismo bloque, continúa el `trabajador` activo si el entorno soporta mensajería de subagente para conservar caché. Libera candado (`off`) al verde.
3. En **`Alto`**, `tester` certifica VERDE + E2E. En `Rápido`/`Medio` no repitas manualmente la suite si `trabajador` entregó verde y correrá `verificar-cierre.mjs`. Comitea vía `git-identidad.mjs --commit`.

## Etapa 4 — Cierre Único y Micro-Tutor
1. Actualiza en **1 lote** al final: `plan.md` (`G4` en `VERDE`), `intent.md`, `MEMORY.md` y `AGENTS.md` (Regla 2ª vez).
2. Corre 1 vez `verificar-cierre.mjs --anchor <hash> --test-cmd "<cmd>" --feature tasks/<slug> --verify-red` (`--no-tests` en `Directo`).
3. Entrega reporte compacto + Micro-Tutor claro (sin jerga excesiva, + 3 recursos solo ante concepto nuevo) + riesgo/sugerencia `/revisar` + widget (`(Recomendada) Revisar (/revisar)` / `Cerrar y push` / `Cerrar local`).
