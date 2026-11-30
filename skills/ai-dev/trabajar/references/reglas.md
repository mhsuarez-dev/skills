# Reglas Transversales — Suite `ai-dev` (`0.1.0-beta`)

SSOT ligero para las 6 skills. Roles persistentes y plataformas/modelos: ver [agent-template.md](./agent-template.md) (solo en `/arrancar` o al reconfigurar equipo).

## 1. Herramienta Nativa de Preguntas y Pausas

1. **Herramienta nativa obligatoria**: usarla **siempre** ante:
   - selección simple con varias opciones,
   - selección múltiple, o
   - varias preguntas sucesivas con opciones.
   - **Por entorno**: Antigravity → `ask_question` · Claude Code → `AskUserQuestion` · OpenCode → `question` · Codex → `request_user_input`. Poner `(Recomendada)` primero. Sin widget → lista numerada en chat.
2. **Texto directo en chat**: solo preguntas abiertas (nombre, idea inicial) o sí/no trivial sin menú.
3. **Protocolo de 2 turnos (exclusivo para aprobar el PRD en `/arrancar`)**: Turno N (texto con desglose completo cerrando con *«¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?»*) → Turno N+1 (herramienta nativa).
4. **Subagentes nunca preguntan**: devuelven dudas o bloqueos al `coordinador`.

## 2. Micro-Tutor (Sin Murallas de Texto)

- **Antes de decidir** (3–4 líneas): *Qué es · Por qué importa aquí · Recomendación*.
- **Antes de escribir tests (`/trabajar`)**: explicar cada test en **lenguaje cotidiano y comprensible** (escenario real, fallo que evita y traducción de todo término técnico) antes de aprobar.
- **Cápsula al cierre** (≤ 150 palabras, 3–4 bullets): qué se hizo, concepto clave en llano y dónde mirar si falla mañana. Añadir **3 recursos concretos** (títulos/docs oficiales reales o URLs verificadas; nunca inventar URLs) solo si introdujo un concepto técnico nuevo.
- Sin checklists burocráticos (*«Decisiones explicadas: sí/no»*). El usuario nunca programa a mano; lo generado nace `PROPUESTO` → `CONFIRMADO`.

## 3. Autoría Real en Git (Cuenta GitHub Autenticada)

- Todo commit y `push` salen **siempre** con la cuenta autenticada en `gh` (prohibido usar `git log` de terceros, `noreply@github.com` genérico, identidades por defecto del entorno o trailers `Co-Authored-By` de IA; el noreply personal con ID `<id>+<login>@users.noreply.github.com` sí es válido si el correo es privado).
- Ejecutar vía `git-identidad.mjs` (ruta en `AGENTS.md`): `--commit -m "..."` (fija config local, limpia `GIT_AUTHOR_*`/`GIT_COMMITTER_*` y elimina trailers IA) y `--push` (`gh auth setup-git`). **Todo `push` exige confirmación explícita previa** mostrando rama, commits a subir y estado de `verificar-cierre.mjs` (incluso si el usuario mencionó subir en una orden combinada). Si `gh` no está autenticado → pedir `gh auth login`.

## 4. Delegación y Carga Real de Modelos

- Al delegar (`trabajador`, `tester`, `explorador`, `revisor`), leer la tabla de `AGENTS.md` y pasar el modelo/rol **explícitamente** usando el mecanismo nativo del entorno verificado en `/arrancar` (ver [agent-template.md](./agent-template.md) § 2–3):
  - **Con parámetro de modelo en invocación** (ej. Antigravity `invoke_subagent` / `swarm`): pasar el valor admitido por el entorno; si el entorno cachea archivos de agentes al inicio de sesión, usar su mecanismo temporal en sesión (`define_subagent` con tools nativas o inyectar cuerpo en `Prompt`) tras crear/editar archivos.
  - **Por rol registrado** (ej. Claude Code `subagent_type: "<rol>"`, OpenCode o Codex por nombre de agente): invocar siempre por el nombre registrado para aplicar su configuración.
- Prohibido delegar sin respetar el modelo asignado en `AGENTS.md`. El **`revisor`** siempre se invoca en **contexto limpio** (jamás recibe historial conversacional) y con modelo cruzado cuando exista. En Ruta Directa edita el `coordinador`; en Ruta Con flujo delegan `tester` y `trabajador`.

## 5. Economía de Contexto, Cierre Unificado y Regla de la 2ª Vez

- Leer solo el Mapa de Contexto de `AGENTS.md`. Ninguna skill auto-encadena la siguiente.
- **Plantilla de cierre**: archivos tocados (1 línea c/u) + salida `verificar-cierre.mjs` + cápsula Micro-Tutor ≤ 150 palabras (+ 3 recursos si hay concepto nuevo) + riesgo/sugerencia `/revisar` (en `/trabajar`) + línea git (`Commits sin pushear: N · git status limpio`) + pregunta final (herramienta nativa si hay opciones).
- **Regla de la 2ª vez**: 1ª vez → `docs/PRD.md` (§ Aprendizajes); 2ª vez → 1 línea en `AGENTS.md` + consultar promoción a `~/.ai-dev/APRENDIZAJES.md`.
