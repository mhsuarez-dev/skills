# Suite `ai-dev` (`0.1.0-beta`) — Desarrollo Ágil AI-Native

Suite agnóstica de plataforma (Antigravity, Claude Code, OpenCode, Codex) diseñada para **menos ceremonia, menos tokens, mayor velocidad, seguridad determinista y aprendizaje real** sin murallas de texto.

## Instalación en 1 Comando (`skills.sh`)

```bash
npx skills add mhsuarez-dev/skills/skills/ai-dev
```

*(Solo requiere Node.js `>= 20` para los scripts deterministas `.mjs`. La memoria global `~/.ai-dev/APRENDIZAJES.md` se auto-crea desde plantilla embebida y todo el arnés viaja dentro de `trabajar/scripts/` y `esqueleto/assets/harness/`).*

## Principios Clave

- **Base macro en `/arrancar`, cadena `intent.md → spec.md → plan.md` y 3 pausas ligeras en `/trabajar`**: alineado al *AI-native SDLC Playbook* de Anthropic en `tasks/<feature>/{intent,spec,plan}.md`: ≥ 4 preguntas de validación previa → **Pausa 1** (resumen claro de `spec.md`, sin obligar a leer el archivo técnico) → **Pausa 2** (`plan.md` completo en 1 bloque) → **Pausa 3** (4–6 tests clave en Medio / 5–8 en Alto aprobados test por test en el widget ofreciendo **2–3 métodos distintos de prueba** por comportamiento).
- **Seguridad determinista multiplataforma (`.mjs` + hooks Git agnósticos)**: `guard-pretool.mjs` + `ai-dev-lock.mjs` + `pre-commit`/`commit-msg` bloquean secretos, comandos destructivos y edición de tests/configs en todos los lenguajes; `verificar-cierre.mjs` valida `G1–G4` (carpeta `tasks/<feature>/` o legado), `--verify-red` (ejecución única al cierre) y autoría Git.
- **Autoría Git garantizada**: `git-identidad.mjs` asegura que cada commit y `push` salgan con la cuenta de GitHub autenticada en `gh`, limpiando variables `GIT_AUTHOR_*`/`GIT_COMMITTER_*` y trailers `Co-Authored-By` de IA.
- **Carga real de modelos por rol**: `/arrancar` descubre el catálogo en vivo, instancia los 5 roles con prueba de humo y cada delegación pasa explícitamente el modelo/rol de `AGENTS.md`.
- **Herramienta nativa con opciones ultra-cortas**: usa `ask_question` / `AskUserQuestion` / `question` / `request_user_input` con opciones de **≤ 6–8 palabras (~45–50 chars)** para que nunca se recorten (contexto breve antes del widget); protocolo de 2 turnos exclusivo para aprobar el PRD.
- **Lenguaje claro en toda la respuesta + Micro-Tutor**: respuestas compactas y comprensibles de principio a fin (sin omitir detalles técnicos, traduciendo su impacto en 1 frase), 3–4 líneas antes de decidir y cápsula ≤ 150 palabras al cierre (+ 3 recursos solo ante conceptos nuevos).

## Mapa de Skills

| Skill | Propósito | Entregables |
| :--- | :--- | :--- |
| `/arrancar` | Entrevista macro (o **Modo Inspección**), PRD en 2 turnos y 5 agentes con prueba de humo de modelos. | `docs/PRD.md`, `AGENTS.md` (< 1 pág.), `MEMORY.md`, 5 agentes |
| `/esqueleto` | Elección puntuada de stack + base funcional + arnés unificado (`.mjs` + git hooks + hook nativo). | Base funcionando, runner, arnés determinista, `REVIEW.md` |
| `/trabajar` | `intent.md → spec.md → plan.md` (Pausas 1 y 2) → tests por método en widget (Pausa 3) → bucle verificado + `verificar-cierre.mjs`. | Código probado, `tasks/<feature>/{intent,spec,plan}.md`, Micro-Tutor |
| `/revisar` | Auditoría con contexto limpio y modelo cruzado (`REVIEW.md`: 3 pasadas, `🔴🟡🟢`, ≤ 5 Nits) + hito/1.0. | Veredicto fundamentado + SemVer/tag vía `git-identidad.mjs` |
| `/estado` | Foto ejecutiva en solo lectura (lectura dirigida; `explorador` solo en paneo global). | Reporte breve en 5 bloques y siguiente paso |
| `/marca` | Identidad visual a demanda sin tocar código ni estilos de la app. | `docs/MARCA.md` + activos en `docs/marca/` |
