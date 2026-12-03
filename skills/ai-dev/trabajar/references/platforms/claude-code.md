# Plataforma: Claude Code

- **Carpeta y formato**: `.claude/agents/<rol>.md` (YAML + Markdown).
- **Caché de sesión**: carga inmediata al invocar `Agent` / `Task` (`subagent_type: "<rol>"`).
- **Modelos y `effort`**: campo `model:` (`opus` / `sonnet` / `haiku` / `inherit` o ID exacto). Sesión principal vía `/model`. Verificar en docs locales si la versión activa soporta `effort` en frontmatter.
  - **Mapeo económico recomendado**: `explorador` → `haiku` · `trabajador` → `sonnet` · `tester` → `sonnet` (`opus` en `Alto`) · `revisor` → `sonnet` en `Bajo`/`Rápido`/`Medio`, `opus` (o cruzado) en `Alto`.
- **Tools nativas válidas**:
  - `coordinador`: `Read`, `Write`, `Edit`, `MultiEdit`, `Glob`, `Grep`, `Bash`, `AskUserQuestion`, `Agent`
  - `explorador`: `Read`, `Glob`, `Grep`, `Bash`, `WebSearch`, `WebFetch`
  - `revisor`: `Read`, `Glob`, `Grep`, `Bash`
  - `tester` / `trabajador`: `Read`, `Write`, `Edit`, `MultiEdit`, `Glob`, `Grep`, `Bash`
