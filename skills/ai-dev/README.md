# Suite `ai-dev` (`0.1.0-beta`) — Desarrollo Ágil AI-Native

Suite agnóstica de plataforma (Antigravity, Claude Code, OpenCode, Codex) diseñada para **menos ceremonia, menos tokens, mayor velocidad, seguridad determinista y aprendizaje real** sin murallas de texto.

## Instalación en 1 Comando (`skills.sh`)

```bash
npx skills add mhsuarez-dev/skills/skills/ai-dev
```

*(Solo requiere Node.js `>= 20` para los scripts deterministas `.mjs`. La memoria global `~/.ai-dev/APRENDIZAJES.md` se auto-crea desde plantilla embebida y todo el arnés viaja dentro de `trabajar/scripts/` y `esqueleto/assets/harness/`).*

## Principios Clave

- **Base macro en `/arrancar`, Interrogatorio Activo + `Intent → Spec → Plan` con 2 pausas duras en `/trabajar`**: rondas de frontera con 5 lentes (entradas, 4 valores límite, combinaciones, acciones prohibidas y fallos/contexto humano no escrito) + auditoría previa de Spec antes de Pausa 1 (separando Qué vs. Cómo en `tasks/<feature>.md` ≤ 45 líneas); Pausa 2 con tests en lenguaje llano y mapa de tests existentes al `trabajador` para frenar regresiones.
- **Seguridad determinista multiplataforma (`.mjs` + hooks Git agnósticos)**: `guard-pretool.mjs` + `ai-dev-lock.mjs` + `pre-commit`/`commit-msg` bloquean secretos, comandos destructivos y edición de tests/configs en todos los lenguajes; `verificar-cierre.mjs` valida `G1–G4`, `--verify-red` (anti tests mentirosos) y autoría Git en un único script.
- **Autoría Git garantizada**: `git-identidad.mjs` asegura que cada commit y `push` salgan con la cuenta de GitHub autenticada en `gh`, limpiando variables `GIT_AUTHOR_*`/`GIT_COMMITTER_*` y trailers `Co-Authored-By` de IA.
- **Carga real de modelos por rol**: `/arrancar` descubre el catálogo en vivo, instancia los 5 roles con prueba de humo y cada delegación pasa explícitamente el modelo/rol de `AGENTS.md`.
- **Herramienta nativa de preguntas**: usa `ask_question` / `AskUserQuestion` / `question` / `request_user_input` siempre que haya opciones (selección simple, múltiple o preguntas sucesivas); protocolo de 2 turnos exclusivo para aprobar el PRD.
- **Micro-Tutor sin fatiga**: 3–4 líneas antes de decidir, explicación llana de tests antes de escribirlos y cápsula ≤ 150 palabras al cierre (+ 3 recursos solo ante conceptos nuevos).

## Mapa de Skills

| Skill | Propósito | Entregables |
| :--- | :--- | :--- |
| `/arrancar` | Entrevista macro (o **Modo Inspección**), PRD en 2 turnos y 5 agentes con prueba de humo de modelos. | `docs/PRD.md`, `AGENTS.md` (< 1 pág.), `MEMORY.md`, 5 agentes |
| `/esqueleto` | Elección puntuada de stack + base funcional + arnés unificado (`.mjs` + git hooks + hook nativo). | Base funcionando, runner, arnés determinista, `REVIEW.md` |
| `/trabajar` | `Intent → Spec → Plan` (Pausa 1) → tests en llano (Pausa 2) → bucle verificado + `verificar-cierre.mjs`. | Código probado, `tasks/<feature>.md`, Micro-Tutor |
| `/revisar` | Auditoría con contexto limpio y modelo cruzado (`REVIEW.md`: 3 pasadas, `🔴🟡🟢`, ≤ 5 Nits) + hito/1.0. | Veredicto fundamentado + SemVer/tag vía `git-identidad.mjs` |
| `/estado` | Foto ejecutiva en solo lectura (lectura dirigida; `explorador` solo en paneo global). | Reporte breve en 5 bloques y siguiente paso |
| `/marca` | Identidad visual a demanda sin tocar código ni estilos de la app. | `docs/MARCA.md` + activos en `docs/marca/` |
