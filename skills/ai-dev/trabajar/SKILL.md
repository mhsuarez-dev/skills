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

# `/trabajar` — Flujo Diario: `Intent → Spec → Plan` y Bucle Verificado

Principio rector: **el proceso escala solo con el impacto real**. Lo cosmético va por Ruta Directa (edita `coordinador`); **todo cambio de feature, flujo o UX** lleva **2 pausas humanas obligatorias** (Spec/Plan → tests explicados en lenguaje llano), `tester` independiente, commit ancla y *feedback loop* protegido por hook.

Reglas transversales (herramienta nativa de preguntas, Micro-Tutor, autoría Git vía `git-identidad.mjs`, carga real de modelos, cierre): ver [reglas.md](./references/reglas.md).

---

## Etapa 1 — Encuadre, Reuso y Elección de Ruta

1. **Solo lectura hasta autorización**: ante consultas o explicaciones, no edites archivos.
2. **Lectura dirigida**: lee `MEMORY.md`, secciones puntuales de `docs/PRD.md`, `docs/MARCA.md` (si toca UI) y `tasks/<feature>.md` (si existe). No cargues la PRD completa ni features cerradas.
3. **Exploración y reuso (si hay código)**: explora `coordinador` con lectura dirigida (delega a `explorador` con su modelo de `AGENTS.md` solo en barridos grandes o web). Reporta en 2–3 líneas qué código existente reutilizar, contradicciones con docs y skills de dominio aplicables.
4. **Clasificar impacto, riesgo y ruta** ([matriz-riesgo.md](../revisar/references/matriz-riesgo.md); confirmar según [reglas.md](./references/reglas.md) § 1):
   - **Cosmético (`Bajo`)** (color, texto, forma, copy sin lógica/flujo) → **Ruta Directa** (edita `coordinador`, sin `tasks/` ni `tester`: build + visual).
   - **Feature, flujo o UX (`Medio`)** → **Ruta Con flujo** (`tasks/<feature>.md` + 2 pausas + *Cazador de Bordes* + `tester` + `trabajador`).
   - **Auth, pagos, datos sensibles, migraciones o pivote caro (`Alto`)** → **Ruta Con flujo** + 4 personas `ADV` + certificación `tester`.
   - **Verificación**: *Sin tests* · *Tests puntuales* · *Tests formales* · *E2E UI* (0 errores consola) · ***Evals IA*** (dataset + rúbrica + juez). Declara archivos, riesgo, estrategia y ruta.

---

## Etapa 2 — `Intent → Spec → Plan` y Tests en Lenguaje Llano (2 Pausas Duras)

*(Tareas cosméticas saltan directo a Etapa 3 mínima).*

1. **Capturar el `Intent` (el *para qué*, sin recetar el *cómo*)**: despeja dudas de producto (herramienta nativa si hay opciones; chat directo si son abiertas) con Micro-Tutor (3–4 líneas). Ante premisa incierta cara (*Challenge*), define umbral y corre un *spike* acotado.
2. **Redactar Spec + Plan compacto en `tasks/<feature>.md`** desde [feature-template.md](./assets/feature-template.md) (**≤ 45 líneas**, **máx. 5 pasos**), **aún sin diseñar la lista final de tests**:
   - *Intent* (problema, resultado esperado/hipótesis, afectados, restricciones).
   - *Criterios verificables* (máx. 3 por bloque, cada uno indicando cómo se prueba).
   - *Contrato técnico* (firmas exactas o selectores `data-testid`/`role`) + archivos permitidos + riesgos/seguridad.
3. **🛑 PAUSA 1 OBLIGATORIA — Revisión de Spec y Plan**:
   - Muestra Spec y Plan en lenguaje claro y **detente a esperar respuesta** (herramienta nativa: Aprobar / Pedir ajustes / Cancelar).
   - **Prohibido** diseñar tests o delegar antes de que el usuario apruebe o ajuste la Spec y el Plan.
4. **Diseño y explicación llana de los tests (solo tras aprobar Pausa 1)**:
   - Deriva tests desde criterios y contrato (jamás desde implementación), delegando la pasada adversarial en contexto fresco (subagente solo lectura con el modelo de `tester` en Medio o `revisor` en Alto según `AGENTS.md`):
     - **Riesgo Medio**: pasada ligera de *Cazador de Bordes* ([personas-adversariales.md](./references/personas-adversariales.md)).
     - **Riesgo Alto**: pasada adversarial completa (4 personas); casos `ADV` derivables entran como candidatos y huecos vuelven a Spec. Sugiere *property-based*/mutación acotada si aplica.
   - **Explica cada test en lenguaje comprensible**: qué escenario real prueba, qué fallo evita y **traduce todo término técnico** (ej. *mock*, *timeout*, *status 401*) en 1 frase llana.
5. **🛑 PAUSA 2 OBLIGATORIA — Aprobación de Tests**:
   - Presenta la lista explicada y **detente a pedir aprobación** (herramienta nativa con opciones / selección múltiple).
   - **Prohibido** invocar al `tester` o escribir una sola línea de test o código sin esta aprobación.

---

## Etapa 3 — Bucle de Construcción Verificado (Bloques ≤ 5 pasos)

- **Etapa 3 mínima (Ruta Directa / cosmético)**: `coordinador` edita directamente, verifica build + resultado visual y comitea vía `git-identidad.mjs --commit` (sin `tasks/` ni `tester`), pasando a Etapa 4 con `--no-tests`.
- **Ruta Con flujo (Riesgo Medio y Alto)** — toda delegación cumple [reglas.md](./references/reglas.md) § 4 (modelo/rol explícito de `AGENTS.md`) y todo commit usa `git-identidad.mjs --commit`:

1. **`tester` — Tests + Commit Ancla + ROJO**: recibe encargo cerrado, escribe **solo** los tests aprobados, crea commit ancla (`test: <bloque>`) vía `git-identidad.mjs --commit` y corre el comando acotado → debe dar **ROJO** *(si da verde sin código → incidente grave: detenerse)*.
2. **Candado + `trabajador` — Implementación con *Feedback Loop***:
   - `coordinador` activa candado: `node <ruta>/ai-dev-lock.mjs on --anchor <hash>`.
   - `trabajador` recibe spec literal, contrato, rojo inicial, rutas permitidas y archivo patrón; implementa lo mínimo que cumpla el contrato e itera build/lint/tests acotados hasta verde — **edición de tests y configs bloqueada por `guard-pretool.mjs` + `.ai-dev-lock-tests`**.
   - Al quedar en verde, `coordinador` libera candado (`node <ruta>/ai-dev-lock.mjs off`).
3. **Certificación VERDE + Commit (`coordinador`)**:
   - **Riesgo Medio**: `verificar-cierre.mjs --anchor <hash> --verify-red --test-cmd "<cmd>"` certifica ROJO en ancla + VERDE + G1–G3 (añadir E2E/consola limpia si toca UI).
   - **Riesgo Alto** (o UI compleja): además `tester` certifica VERDE oficial y recorrido E2E con salida cruda.
   - Confirmado el VERDE, `coordinador` comitea (`feat:`/`fix:` en español) vía `git-identidad.mjs --commit`.

**Reglas de parada**: detenerse y consultar ante decisión fuera de spec, 2 fallos seguidos con el mismo error, bloque > ~400 líneas, o test que contradice la spec (alterar un test post-ancla exige aprobación explícita, commit del `tester` y re-ejecución).

---

## Etapa 4 — Cierre Determinista y Micro-Tutor (Obligatorio)

1. **Actualizar y comitear docs vivos** vía `git-identidad.mjs --commit`: `tasks/<feature>.md` *(si aplica; marcar tabla `G4` en `VERDE` y evidencias)*, `MEMORY.md` (`Cambios sin publicar`), `docs/PRD.md` (solo cambio factual) y `AGENTS.md` (Regla de la 2ª vez). Verificar `git status` limpio.
2. **Puertas `G1–G4` + autoría Git (verificación oficial)**: corre `verificar-cierre.mjs` (comando de `AGENTS.md`) con `--anchor`, `--test-cmd`, `--feature tasks/<feature>.md` y `--verify-red` (o `--no-tests` en Ruta Directa). Si devuelve `NO PASA`, corrige antes de cerrar.
3. **Reporte breve** ([reglas.md](./references/reglas.md) § 5): archivos modificados, salida `verificar-cierre.mjs`, cápsula Micro-Tutor ≤ 150 palabras (+ 3 recursos solo si hubo concepto nuevo), riesgo + sugerencia `/revisar` ([matriz-riesgo.md](../revisar/references/matriz-riesgo.md)), línea git y pregunta final vía herramienta nativa (poniendo `(Recomendada)` primero según riesgo: `/revisar` / cerrar y `push` / cerrar local).

---

## Modo Cambio (Requerimiento, Rendimiento o Pivote)

- **Alcance ya construido**: actualiza Spec/Plan en `tasks/<feature>.md` (Pausa 1), explica tests ajustados (Pausa 2), crea nuevo commit ancla y corre Etapas 3–4.
- **Rendimiento / escala**: exige métrica base antes de tocar código; registra `antes vs. después`.
- **Pivote caro (BD, auth, stack)**: `explorador` traza mapa de impacto → explicar costos/migración/rollback → aprobar → ejecutar en rama separada y sugerir `/revisar` (Riesgo Alto).
