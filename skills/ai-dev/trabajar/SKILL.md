---
name: trabajar
description: >-
  Flujo diario en bloques verticales con artefactos intent.md -> spec.md ->
  plan.md y 3 pausas ligeras: >=4 preguntas previas, resumen claro de Spec
  (Pausa 1), Plan completo (Pausa 2) y aprobación interactiva test por test con
  métodos alternativos (Pausa 3). Implementación con tester, trabajador
  protegido por hook, cierre determinista (verificar-cierre.mjs G1-G4) y
  lenguaje claro. Usar ante /trabajar o al construir, modificar o corregir algo.
compatibility: Agnóstica (Antigravity, Claude Code, OpenCode, Codex y agentes compatibles con Agent Skills).
metadata:
  version: "0.1.0-beta"
  suite: ai-dev
---

# `/trabajar` — Flujo Diario: `intent.md → spec.md → plan.md` y Bucle Verificado

Principio: **control real sin murallas de texto**. Cosmético → Ruta Directa (`coordinador`); **feature, flujo o UX** → validación previa + **3 pausas ligeras** (Spec → Plan → Tests por método), `tester`, ancla y *feedback loop* con hook. Reglas base (claridad global y opciones ≤ 6–8 palabras): [reglas.md](./references/reglas.md).

---

## Etapa 1 — Encuadre, Reuso y Mapa de Tests

1. **Solo lectura hasta autorización**: ante consultas o explicaciones, no edites archivos.
2. **Lectura dirigida**: lee `MEMORY.md`, secciones puntuales de `docs/PRD.md`, `docs/MARCA.md` (si toca UI) y `tasks/<feature>/` (si existe). No cargues la PRD completa ni features cerradas.
3. **Exploración, reuso y mapa de tests (si hay código)**: explora `coordinador` (delega a `explorador` con su modelo de `AGENTS.md` solo en barridos grandes/web). Reporta en 2–4 líneas claras: código reutilizable, **tests existentes del área** (alertar si `0 cobertura previa`), contradicciones y skills de dominio.
4. **Clasificar impacto, riesgo y ruta** ([matriz-riesgo.md](../revisar/references/matriz-riesgo.md); confirmar con opciones cortas según [reglas.md](./references/reglas.md) § 1):
   - **Cosmético (`Bajo`)** (color, texto, copy sin lógica/flujo) → **Ruta Directa** (`coordinador`, sin `tasks/` ni `tester`: build + visual).
   - **Feature, flujo o UX (`Medio`)** → **Ruta Con flujo** (`intent/spec/plan` + 3 pausas + 4–6 tests clave + `tester` + `trabajador`).
   - **Auth, pagos, datos sensibles, migraciones o pivote caro (`Alto`)** → **Ruta Con flujo** + auditoría fresca de `spec.md` + 4 personas `ADV` (5–8 tests clave) + certificación `tester`.
   - **Verificación**: *Sin tests* · *Tests puntuales* · *Tests formales* · *E2E UI* (0 errores consola) · ***Evals IA***. Declara archivos, riesgo, estrategia y ruta en 3–4 líneas llanas.

---

## Etapa 2 — `intent.md → spec.md → plan.md` y Tests Interactivos (3 Pausas)

*(Tareas cosméticas saltan directo a Etapa 3 mínima).*

1. **Validación previa (mín. 4 preguntas) e `intent.md`** ([interrogatorio-spec.md](./references/interrogatorio-spec.md)):
   - Busca hechos en el repo primero; **prohibido asumir huecos en silencio**.
   - Lanza **≥ 4 preguntas breves de validación** (1–2 tandas en widget, opciones ≤ 6–8 palabras) sobre las 5 lentes (*entradas*, *4 límites*, *combinaciones*, *prohibiciones* y *fallos/contexto oculto*). Ante premisa cara, corre un *spike*.
   - Escribe `tasks/<feature>/intent.md` ([intent-template.md](./assets/intent-template.md)).
2. **Redactar y auditar `spec.md` → 🛑 PAUSA 1 (Solo Spec — Qué)**:
   - Crea `tasks/<feature>/spec.md` ([spec-template.md](./assets/spec-template.md)) aplicando skills de marca/seguridad/UX.
   - Audita con **Lector Ingenuo** + **Saboteador de Supuestos** ([personas-adversariales.md](./references/personas-adversariales.md)) — estructurado en Medio; subagente fresco en Alto.
   - Muestra en chat un **resumen compacto y claro** (qué sí, qué NO, límites/fallos y alertas) suficiente para decidir sin abrir el archivo técnico (indica su ruta) y **detente** con widget (`(Recomendada) Aprobar Spec` / `Ajustar Spec` / `Ver archivo completo` / `Cancelar`).
   - **Prohibido** redactar Plan o proponer tests antes de aprobar `spec.md`.
3. **Redactar `plan.md` → 🛑 PAUSA 2 (Solo Plan y Tareas — Cómo)**:
   - Tras aprobar `spec.md`, escribe `tasks/<feature>/plan.md` ([plan-template.md](./assets/plan-template.md), **≤ 5 pasos**): contrato técnico (declarando si altera comportamiento), rutas permitidas, patrón, `Tests existentes del área`, orden y riesgos.
   - Presenta **todo el Plan en 1 bloque compacto y claro** y **detente** con widget (`(Recomendada) Aprobar Plan` / `Ajustar Plan` / `Cancelar`).
   - **Prohibido** diseñar o escribir tests antes de aprobar `plan.md`.
4. **Tests interactivos por método → 🛑 PAUSA 3** ([tests-interactivos.md](./references/tests-interactivos.md)):
   - Deriva desde `spec.md` + `plan.md` (jamás desde código) con pasada adversarial (`Cazador/Saboteador` en Medio → **4–6 tests clave**; 4 personas `ADV` en Alto → **5–8 tests clave**).
   - Resume cada escenario en 1–2 líneas llanas y lanza el widget en **tandas de 3–4 preguntas** (1 por test) con **2–3 métodos distintos de prueba** (opciones ≤ 6–8 palabras) + `Explicar utilidad y diferencias` + `Omitir este test`.
   - Si pide explicar alguno, aclara en llano y re-pregunta **solo esos**. Registra los aprobados en `plan.md` (tabla `G4`). **Prohibido** invocar al `tester` antes de cerrar esta pausa.

---

## Etapa 3 — Bucle de Construcción Verificado (Bloques ≤ 5 pasos)

- **Ruta Directa**: `coordinador` edita, verifica build + visual y comitea vía `git-identidad.mjs --commit`, pasando a Etapa 4 con `--no-tests`.
- **Ruta Con flujo (Medio/Alto)** — toda delegación cumple [reglas.md](./references/reglas.md) § 4 y todo commit usa `git-identidad.mjs --commit`:

1. **`tester` — Tests + Ancla + ROJO**: escribe **solo** los tests/métodos aprobados, crea ancla (`test: <bloque>`) y corre el comando acotado → debe dar **ROJO** *(verde sin código → detenerse; en `fix:` confirma reproducción del bug)*.
2. **Candado + `trabajador` — Implementación con *Feedback Loop***:
   - `coordinador` activa candado: `node <ruta>/ai-dev-lock.mjs on --anchor <hash>`.
   - `trabajador` recibe `spec.md`, `plan.md`, rojo inicial y `Tests existentes del área`; implementa lo mínimo e itera build/lint/tests (nuevos + área) hasta verde (**tests/configs bloqueados por `guard-pretool.mjs` + `.ai-dev-lock-tests`**).
   - En verde, `coordinador` libera candado (`node <ruta>/ai-dev-lock.mjs off`).
3. **Verificación VERDE + Regresión Local + Commit (`coordinador`)**:
   - **Medio**: corre tests nuevos + **`Tests existentes del área`** (+ E2E/consola limpia si toca UI).
   - **Alto** (o UI compleja): además `tester` certifica VERDE oficial, regresión del área y E2E con salida cruda.
   - Comitea (`feat:`/`fix:` en español) vía `git-identidad.mjs --commit`. *(`--verify-red` corre una sola vez en Etapa 4 para no duplicar worktrees).*

**Parada obligatoria**: decisión fuera de spec, 2 fallos iguales, bloque > ~400 líneas o test contra `spec.md` (alterar post-ancla exige aprobación, commit del `tester` y re-ejecución).

---

## Etapa 4 — Cierre Determinista Único y Micro-Tutor (Obligatorio)

1. **Docs vivos** (`git-identidad.mjs --commit`): actualiza `tasks/<feature>/plan.md` (`G4` en `VERDE` + evidencias), `tasks/<feature>/intent.md`, `MEMORY.md`, `docs/PRD.md` (solo factual) y `AGENTS.md` (Regla 2ª vez). `git status` limpio.
2. **Puertas `G1–G4` + `--verify-red` + autoría (1 sola vez)**: corre `verificar-cierre.mjs` con `--anchor`, `--test-cmd`, `--feature tasks/<feature>` y `--verify-red` (o `--no-tests` en Directa). Si da `NO PASA`, corrige antes de cerrar.
3. **Reporte claro y compacto** ([reglas.md](./references/reglas.md) § 2 y § 5): archivos, salida `verificar-cierre.mjs`, Micro-Tutor ≤ 150 palabras (+ 3 recursos solo ante concepto nuevo), riesgo + sugerencia `/revisar`, línea git y widget con opciones cortas (`(Recomendada) Revisar bloque (/revisar)` / `Cerrar y hacer push` / `Cerrar solo local`).

---

## Modo Cambio (Requerimiento, Rendimiento o Pivote)

- **Alcance construido**: actualiza `intent.md`/`spec.md` (Pausa 1) → `plan.md` (Pausa 2) → tests por método (Pausa 3) → nuevo ancla y Etapas 3–4.
- **Rendimiento / escala**: exige métrica base antes de editar; registra `antes vs. después`.
- **Pivote caro (BD, auth, stack)**: `explorador` traza impacto → explicar costos/migración/rollback en llano → aprobar → rama separada y sugerir `/revisar` (`Alto`).
