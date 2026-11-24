---
name: trabajar
description: >-
  Flujo diario de desarrollo en bloques verticales pequeños: encuadre, Intent ->
  Spec -> Plan con pausa obligatoria de revisión, explicación en lenguaje llano
  y aprobación de tests antes de escribirlos, implementación con tester y
  trabajador protegido por hook, más cierre determinista (verificar-cierre.mjs
  G1-G4) y Micro-Tutor. Incluye Modo cambio. Usar ante /trabajar o al pedir
  construir, modificar o corregir una funcionalidad.
compatibility: Agnóstica (Antigravity, Claude Code, OpenCode, Codex y agentes compatibles con Agent Skills).
metadata:
  version: "0.1.0-beta"
  suite: ai-dev
---

# `/trabajar` — Flujo Diario: Interrogatorio → `Intent → Spec → Plan` y Bucle Verificado

Principio: **el proceso escala solo con el impacto real**. Cosmético → Ruta Directa (`coordinador`); **feature, flujo o UX** → interrogatorio + **2 pausas obligatorias** (Spec/Plan → tests en llano), `tester`, ancla y *feedback loop* protegido por hook. Reglas transversales: [reglas.md](./references/reglas.md).

---

## Etapa 1 — Encuadre, Reuso y Mapa de Tests

1. **Solo lectura hasta autorización**: ante consultas o explicaciones, no edites archivos.
2. **Lectura dirigida**: lee `MEMORY.md`, secciones puntuales de `docs/PRD.md`, `docs/MARCA.md` (si toca UI) y `tasks/<feature>.md` (si existe). No cargues la PRD completa ni features cerradas.
3. **Exploración, reuso y mapa de tests (si hay código)**: explora `coordinador` (delega a `explorador` con su modelo de `AGENTS.md` solo en barridos grandes/web). Reporta en 2–4 líneas: código reutilizable, **tests existentes del área a tocar/vecinos** (alertar si hay `0 cobertura previa`), contradicciones y skills de dominio.
4. **Clasificar impacto, riesgo y ruta** ([matriz-riesgo.md](../revisar/references/matriz-riesgo.md); confirmar según [reglas.md](./references/reglas.md) § 1):
   - **Cosmético (`Bajo`)** (color, texto, copy sin lógica/flujo) → **Ruta Directa** (`coordinador`, sin `tasks/` ni `tester`: build + visual).
   - **Feature, flujo o UX (`Medio`)** → **Ruta Con flujo** (interrogatorio + auditoría de Spec + `tasks/<feature>.md` + 2 pausas + *Cazador/Saboteador* + `tester` + `trabajador`).
   - **Auth, pagos, datos sensibles, migraciones o pivote caro (`Alto`)** → **Ruta Con flujo** + auditoría fresca de Spec + 4 personas `ADV` + certificación `tester`.
   - **Verificación**: *Sin tests* · *Tests puntuales* · *Tests formales* · *E2E UI* (0 errores consola) · ***Evals IA***. Declara archivos, riesgo, estrategia y ruta.

---

## Etapa 2 — Interrogatorio → `Intent → Spec → Plan` y Tests en Llano (2 Pausas)

*(Tareas cosméticas saltan directo a Etapa 3 mínima).*

1. **Interrogatorio activo ([interrogatorio-spec.md](./references/interrogatorio-spec.md))**: busca hechos en el repo primero; **prohibido asumir huecos en silencio**. Interroga en 1–3 rondas breves por las 5 lentes (*entradas*, *4 valores límite*, *combinaciones*, *acciones/transiciones PROHIBIDAS* y *fallos + contexto no escrito*). Ante premisa cara (*Challenge*), corre un *spike* acotado.
2. **Redactar Spec + Plan en `tasks/<feature>.md` y auditar borrador** ([feature-template.md](./assets/feature-template.md), **≤ 45 líneas**, **≤ 5 pasos**, aún sin tests):
   - Volcar por escrito toda decisión del interrogatorio (*Intent*, criterios, `Prohibido / No cubre`, `Límites y fallos`, contrato, rutas, `Tests existentes del área` y riesgos).
   - Antes de Pausa 1, auditar el borrador con **Lector Ingenuo** + **Saboteador de Supuestos** ([personas-adversariales.md](./references/personas-adversariales.md)) — chequeo estructurado en Medio; contexto fresco en Alto. Resolver huecos preguntando antes de congelar.
3. **🛑 PAUSA 1 — Revisión de Spec (Qué) y Diseño/Plan (Cómo)**:
   - Muestra separado **A) Spec (Qué sí / Qué NO / Límites / Fallos)** y **B) Diseño y Plan** (declarando si alguna decisión técnica altera comportamiento) y **detente** (herramienta nativa: Aprobar / Ajustar / Cancelar).
   - **Prohibido** diseñar tests o delegar antes de aprobar Spec y Plan.
4. **Diseño y explicación llana de tests (solo tras Pausa 1)**:
   - Deriva tests desde criterios, prohibiciones, límites y contrato (jamás desde código) con pasada adversarial en contexto fresco (`tester` en Medio, `revisor` en Alto según `AGENTS.md`):
     - **Medio**: *Cazador de Bordes* + fallos del *Saboteador*.
     - **Alto**: 4 personas `ADV` (huecos vuelven a Spec) + *property-based*/mutación acotada si aplica.
   - **Explica cada test en lenguaje llano**: escenario real, fallo que evita y traducción de todo término técnico en 1 frase.
5. **🛑 PAUSA 2 — Aprobación de Tests**:
   - Presenta la lista explicada y **detente a pedir aprobación** (herramienta nativa). **Prohibido** escribir tests o código (ni invocar al `tester` para escribirlos) sin aprobación.

---

## Etapa 3 — Bucle de Construcción Verificado (Bloques ≤ 5 pasos)

- **Etapa 3 mínima (Ruta Directa)**: `coordinador` edita, verifica build + visual y comitea vía `git-identidad.mjs --commit`, pasando a Etapa 4 con `--no-tests`.
- **Ruta Con flujo (Medio y Alto)** — toda delegación cumple [reglas.md](./references/reglas.md) § 4 y todo commit usa `git-identidad.mjs --commit`:

1. **`tester` — Tests + Ancla + ROJO**: escribe **solo** los tests aprobados, crea ancla (`test: <bloque>`) y corre el comando acotado → debe dar **ROJO** *(verde sin código → detenerse; en `fix:` confirma que reproduce el bug sobre el código previo)*.
2. **Candado + `trabajador` — Implementación con *Feedback Loop***:
   - `coordinador` activa candado: `node <ruta>/ai-dev-lock.mjs on --anchor <hash>`.
   - `trabajador` recibe spec, contrato, rojo inicial, rutas, patrón **y `Tests existentes del área`** antes de editar; implementa lo mínimo e itera build/lint/tests (nuevos + área) hasta verde — **tests y configs bloqueados por `guard-pretool.mjs` + `.ai-dev-lock-tests`**.
   - En verde, `coordinador` libera candado (`node <ruta>/ai-dev-lock.mjs off`).
3. **Certificación VERDE + Regresión Local + Commit (`coordinador`)**:
   - **Medio**: `verificar-cierre.mjs --anchor <hash> --verify-red --test-cmd "<cmd>"` + **correr `Tests existentes del área`** (regresión local obligatoria + E2E/consola limpia si toca UI).
   - **Alto** (o UI compleja): además `tester` certifica VERDE oficial, regresión del área y E2E con salida cruda.
   - Confirmado el VERDE, `coordinador` comitea (`feat:`/`fix:` en español) vía `git-identidad.mjs --commit`.

**Reglas de parada**: detenerse ante decisión fuera de spec, 2 fallos seguidos iguales, bloque > ~400 líneas, o test que contradice spec (alterar un test post-ancla exige aprobación, commit del `tester` y re-ejecución).

---

## Etapa 4 — Cierre Determinista y Micro-Tutor (Obligatorio)

1. **Actualizar y comitear docs vivos** (`git-identidad.mjs --commit`): `tasks/<feature>.md` *(tabla `G4` en `VERDE` + evidencias)*, `MEMORY.md`, `docs/PRD.md` (solo factual) y `AGENTS.md` (Regla de la 2ª vez). Verificar `git status` limpio.
2. **Puertas `G1–G4` + autoría Git**: corre `verificar-cierre.mjs` (comando de `AGENTS.md`) con `--anchor`, `--test-cmd`, `--feature tasks/<feature>.md` y `--verify-red` (o `--no-tests` en Ruta Directa). Si da `NO PASA`, corrige antes de cerrar.
3. **Reporte breve** ([reglas.md](./references/reglas.md) § 5): archivos, salida `verificar-cierre.mjs`, cápsula Micro-Tutor ≤ 150 palabras (+ 3 recursos solo si hubo concepto nuevo), riesgo + sugerencia `/revisar`, línea git y pregunta final vía herramienta nativa (`(Recomendada)` primero: `/revisar` / cerrar y `push` / cerrar local).

---

## Modo Cambio (Requerimiento, Rendimiento o Pivote)

- **Alcance construido**: actualiza Spec/Plan en `tasks/<feature>.md` (Pausa 1), explica tests ajustados (Pausa 2), crea nuevo ancla y corre Etapas 3–4.
- **Rendimiento / escala**: exige métrica base antes de editar; registra `antes vs. después`.
- **Pivote caro (BD, auth, stack)**: `explorador` traza impacto → explicar costos/migración/rollback → aprobar → rama separada y sugerir `/revisar` (`Alto`).
