# Reglas Transversales — Suite `ai-dev` (`0.1.0-beta`)

SSOT ligero para las 6 skills. Roles persistentes y plataformas/modelos: ver [agent-template.md](./agent-template.md) (solo en `/arrancar` o al reconfigurar equipo).

## 1. Herramienta Nativa de Preguntas y Opciones Cortas

1. **Herramienta nativa obligatoria**: usarla **siempre** ante opciones (simple, múltiple o sucesivas). Antigravity `ask_question` · Claude Code `AskUserQuestion` · OpenCode `question` · Codex `request_user_input`. Poner `(Recomendada)` primero. Sin widget → lista numerada breve.
   - **Opciones ultra-cortas (regla dura)**: **≤ 6–8 palabras (~45–50 chars)** por opción (acción + idea clave) para evitar recortes en UI. El contexto va **antes del widget**, jamás dentro del botón.
   - **1 decisión por pregunta y por opción** (nunca fusionar dos lentes o reglas en un botón). El marcador `(Recomendada)` no cuenta en el límite.
   - **Prohibido asumir en silencio**: todo caso de borde sin respuesta del usuario se pregunta; si se decide por defecto, declararlo en la Spec como `PROPUESTO`.
   - **Orden de escritura**: crear `plan.md` solo tras aprobar la Spec y completar la tabla `G4` solo tras cerrar Pausa 3.
2. **Texto directo**: solo preguntas abiertas (nombre, idea) o sí/no trivial sin menú.
3. **Protocolo de 2 turnos (solo PRD en `/arrancar`)**: Turno N (desglose + *«¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?»*) → Turno N+1 (widget).
4. **Subagentes nunca preguntan**: devuelven dudas al `coordinador`.

## 2. Lenguaje Claro, Respuestas Compactas y Micro-Tutor

- **Claridad global (no solo en Micro-Tutor)**: redactar toda respuesta clara y compacta (bullets cortos, sin muros de texto). **Sin omitir detalles técnicos**, traducir cada término o decisión a su efecto práctico en 1 frase simple.
- **Resúmenes accionables**: presentar Spec, Plan y reportes con resumen claro y suficiente para decidir sin leer el archivo entero (indicar su ruta opcional).
- **Micro-Tutor**: antes de decidir (3–4 líneas: *Qué es · Por qué importa · Recomendación*); en tests ver [tests-interactivos.md](./tests-interactivos.md); al cierre, cápsula ≤ 150 palabras (+ **3 recursos verificados** solo ante concepto nuevo).
- Sin checklists burocráticos (*«Decisiones explicadas: sí/no»*). El usuario nunca programa a mano; lo generado nace `PROPUESTO` → `CONFIRMADO`.

## 3. Autoría Real en Git (Cuenta GitHub Autenticada)

- Todo commit/`push` sale con la cuenta autenticada en `gh` (prohibido `git log` ajeno, `noreply@github.com` genérico o `Co-Authored-By` de IA; `<id>+<login>@users.noreply.github.com` sí es válido).
- Usar `git-identidad.mjs` (ruta en `AGENTS.md`): `--commit -m "..."` (limpia `GIT_*` env y trailers IA) y `--push` (`gh auth setup-git`). **Todo `push` exige confirmación explícita previa** mostrando rama, commits y estado de `verificar-cierre.mjs`. Sin `gh` autenticado → pedir `gh auth login`.

## 4. Delegación y Carga Real de Modelos

- Al delegar (`trabajador`, `tester`, `explorador`, `revisor`), leer `AGENTS.md` y pasar modelo/rol **explícitamente** según el entorno verificado en `/arrancar` ([agent-template.md](./agent-template.md) § 2–3): parámetro de modelo (si cachea agentes, usar mecanismo temporal en sesión o inyectar cuerpo en `Prompt`) o nombre de rol registrado (`subagent_type` / nombre de agente).
- Prohibido ignorar el modelo de `AGENTS.md`. El **`revisor`** corre en **contexto limpio** (sin historial) y modelo cruzado si existe. Ruta Directa → edita `coordinador`; Con flujo → delegan `tester` y `trabajador`.

## 5. Economía de Contexto, Cierre Unificado y Regla de la 2ª Vez

- Leer solo el Mapa de Contexto de `AGENTS.md`. Ninguna skill auto-encadena otra.
- **Plantilla de cierre**: archivos (1 línea c/u) + salida `verificar-cierre.mjs` + Micro-Tutor ≤ 150 palabras (+ 3 recursos si concepto nuevo) + riesgo/sugerencia `/revisar` + línea git (`Commits sin pushear: N · git status limpio`) + pregunta final en widget (opciones cortas).
- **Regla de la 2ª vez**: 1ª vez → `docs/PRD.md` (§ Aprendizajes); 2ª vez → 1 línea en `AGENTS.md` + consultar promoción a `~/.ai-dev/APRENDIZAJES.md`.
