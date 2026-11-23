---
name: trabajar
description: >-
  Flujo diario de desarrollo en bloques verticales pequeños: encuadre, Intent ->
  Spec -> Plan compacto, implementación con tester independiente en toda
  feature/flujo/UX y feedback loop del trabajador protegido por hook, más
  cierre determinista (verificar-cierre G1-G4) y Micro-Tutor conciso. Incluye
  Modo cambio. Usar ante /trabajar o al pedir construir, modificar o corregir
  una funcionalidad.
compatibility: Agnóstica (Antigravity, Claude Code, OpenCode, Codex y agentes compatibles con Agent Skills).
metadata:
  version: "0.1.0-beta"
  suite: ai-dev
---

# `/trabajar` — Flujo Diario: `Intent → Spec → Plan` y Bucle Verificado

Principio rector: **el proceso escala solo con el impacto real**. Lo cosmético va por Ruta Directa; **todo cambio que afecte una feature, flujo o UX** lleva `tester` independiente, commit ancla y *feedback loop* protegido por hook.

Reglas transversales (preguntas, Micro-Tutor, no auto-encadenar): ver [agent-template.md](./references/agent-template.md).

---

## Etapa 1 — Encuadre, Reuso y Elección de Ruta

1. **Solo lectura hasta autorización**: si el usuario solo consulta o pide explicar algo, no edites archivos.
2. **Lectura dirigida**: lee `MEMORY.md`, las secciones pertinentes de `docs/PRD.md`, `docs/MARCA.md` (si toca UI) y `tasks/<feature>.md` (si existe). No cargues la PRD completa ni features cerradas.
3. **Exploración proporcional y reuso (obligatorio si existe código)**:
   - Por defecto explora el `coordinador` con lectura dirigida. Delega en `explorador` **solo para barridos grandes** (múltiples carpetas, mapas de impacto) o **investigación web**.
   - Reporta en 2–3 líneas: (a) qué utilidades/componentes existentes ya cubren parte de lo pedido (prohibido reinventar sin revisar), y (b) si el código real contradice algún doc vigente.
   - Si toca un dominio especializado (frontend, diseño, etc.) y hay skills aplicables instaladas, indícalas en 1–2 líneas y pregunta directo en chat cuál aplicar.
4. **Clasificar impacto, riesgo y ruta** (pregunta directo en chat en el mismo turno):
   - **Cosmético / trivial** (color, texto, forma, copy sin lógica ni cambio de flujo) → **Ruta Directa** (sin `tasks/`, sin `tester`: build + verificación visual).
   - **Feature, flujo o cambio de UX** (Riesgo Medio o Alto; criterio: *¿se retoma mañana solo con el prompt y el diff?*) → **Ruta Con flujo** (`tasks/<feature>.md` + `tester` + `trabajador`).
   - **Estrategia de verificación**: *Sin tests* (solo cosmético) · *Tests puntuales* (utilidad aislada/regresión acotada) · *Tests formales* (toda feature, flujo, UX, auth, pagos, datos, APIs) · *E2E UI* (navegador automatizado + 0 errores de consola) · ***Evals IA*** (si la feature usa LLMs/salidas no deterministas: dataset mínimo + rúbrica + LLM-juez contra fuente de verdad).
   - Declara: archivos estimados, riesgo preliminar (`Bajo`/`Medio`/`Alto`), estrategia y ruta recomendada, y confirma directo en chat.

---

## Etapa 2 — `Intent → Spec → Plan` Compacto (Ruta Con flujo / Con tests)

*(Tareas cosméticas saltan directo a Etapa 3 mínima).*

1. **Capturar la Intención (`Intent`) — el *para qué*, sin recetar el *cómo***:
   - Si el pedido tiene ambigüedades o huecos de producto, despeja 1–2 dudas directo en chat (≥ 3 en 2 turnos) usando Micro-Tutor (3–4 líneas por decisión).
   - Si hay una premisa incierta con alto costo de fallo (*Challenge*), define umbral de éxito y ejecuta un *spike* acotado antes de planificar.
2. **La IA redacta Spec + Plan compacto en `tasks/<feature>.md`** desde [feature-template.md](./assets/feature-template.md) (**≤ 45 líneas**, **máx. 5 pasos/bloques** para evitar cascada encubierto):
   - *Intent* (problema, resultado esperado/hipótesis, afectados, restricciones).
   - *Criterios verificables* (máx. 3 por bloque, sin formato burocrático; puerta de testeabilidad: todo criterio debe indicar cómo se prueba).
   - *Contrato técnico* (firmas exactas o selectores UI `data-testid`/`role` para que `tester` y `trabajador` no diverjan) + archivos permitidos + riesgos/seguridad.
   - *Lista de tests* (derivada de criterios/contrato, jamás de la implementación):
     - En **Riesgo Alto**, ejecuta primero la pasada adversarial con contexto fresco ([personas-adversariales.md](./references/personas-adversariales.md)); los casos `ADV` derivables del contrato entran a la lista, los huecos vuelven a criterios.
3. **Aprobación humana**: el usuario revisa la Spec/Plan y la lista de tests (1–2 ítems directo en chat; ≥ 3 ítems en 2 turnos). Nada de código se escribe sin lista de tests aprobada.

---

## Etapa 3 — Bucle de Construcción Verificado (Por bloque ≤ 5 pasos)

En toda **feature, flujo o cambio de UX** (Riesgo Medio y Alto):

1. **`tester` — Escritura + Commit Ancla + ROJO Oficial**:
   - Recibe encargo cerrado (criterios, lista aprobada, contrato, rutas y comando de test).
   - Escribe **únicamente** los tests aprobados y crea el **commit ancla** (`test: <bloque>`) verificando solo archivos de test.
   - Ejecuta el comando acotado de tests (`<comando_test_acotado>`): debe fallar (**ROJO**) por ausencia de la funcionalidad. *(Si da verde sin código → incidente grave: detenerse y auditar el test).*
2. **Activar bloqueo de tests + `trabajador` — Implementación con *Feedback Loop* rápido**:
   - El `coordinador` crea el archivo bandera temporal `.ai-dev-lock-tests` (protegido por `./scripts/guard-pretool.mjs` y `.gitignore`).
   - El `trabajador` recibe spec literal, contrato, rojo inicial, rutas permitidas y archivo patrón. Implementa lo más simple que cumpla el contrato y **ejecuta build, lint y el comando acotado de tests** (y captura UI si aplica) para iterar rápido hasta verde — **con edición de archivos de test bloqueada por hook**.
   - Terminada la iteración en verde, el `coordinador` elimina `.ai-dev-lock-tests`.
3. **Certificación VERDE Oficial (`tester`) + Commit (`coordinador`)**:
   - El `tester` ejecuta el mismo conjunto de tests (y recorrido E2E/consola limpia si toca UI) entregando salida cruda. En Riesgo Medio/Alto, si hay duda de que un test sea permisivo ("mentiroso"), validar con 1 mutación rápida que realmente falla al romper la lógica.
   - Confirmado el VERDE oficial, el `coordinador` realiza el commit de implementación (`feat:` / `fix:` en español).

**Reglas de parada**: detenerse y consultar al usuario ante decisión fuera de spec, 2 intentos fallidos con el mismo error, bloque > ~400 líneas, o test que contradice la spec (alterar un test post-ancla exige aprobación explícita del usuario, commit propio del `tester` y re-ejecución completa).

---

## Etapa 4 — Cierre Determinista y Micro-Tutor (Obligatorio)

1. **Ejecutar puertas `G1–G4` con script determinista**:
   - Corre `./scripts/verificar-cierre.ps1` (Windows) o `./scripts/verificar-cierre.sh` (macOS/Linux) pasando el hash `<ancla>` y el comando de tests (o `-NoTests` si fue cambio cosmético). Si devuelve `NO PASA`, corrige antes de cerrar.
   - Verifica `G4`: todos los criterios en `tasks/<feature>.md` tienen evidencia real registrada.
2. **Actualizar y comitear docs vivos** (solo lo que cambió): `tasks/<feature>.md`, `MEMORY.md` (incluyendo `Cambios sin publicar`: `ruptura`/`feature`/`arreglo`/`sin efecto visible`), `docs/PRD.md` (solo si hubo aprendizaje o cambio factual) y `AGENTS.md` (si un error se repitió por 2ª vez). Verificar `git status` limpio.
3. **Reporte breve en chat**:
   - Archivos modificados (1 línea c/u) + salida de `verificar-cierre` (`PASA`, secuencia `ancla → rojo → verde`) + qué queda para verificación manual.
   - **Cápsula Micro-Tutor (≤ 150 palabras)**: qué se hizo, concepto clave para tu criterio y dónde mirar si falla mañana. Añade **3 recursos concretos** (web/doc/video) **solo si el bloque introdujo un concepto técnico nuevo relevante**.
   - **Riesgo justificado y sugerencia obligatoria de `/revisar`** (según [matriz-riesgo.md](../revisar/references/matriz-riesgo.md); su ejecución la decide el usuario).
   - Línea git (`Commits sin pushear: N · git status limpio`) + pregunta final directo en chat (¿`/revisar` o cerrar y `push`?).

---

## Modo Cambio (Requerimiento, Rendimiento o Pivote)

- **Alcance / requerimiento ya construido**: actualiza el Intent/Spec afectada en `tasks/<feature>.md`, invalida evidencia previa, crea **nuevo commit ancla** de tests ajustados y corre Etapas 3–4.
- **Rendimiento / escala**: exige métrica base antes de tocar código; registra `antes vs. después` como evidencia.
- **Pivote de decisión cara (BD, auth, stack)**: `explorador` traza mapa de impacto → explicar costos, migración y rollback → aprobar → ejecutar en rama git separada y sugerir `/revisar` (Riesgo Alto) antes de fusionar.
