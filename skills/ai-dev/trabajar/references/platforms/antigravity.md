# Plataforma: Antigravity

- **Carpeta y formato**: `.agents/agents/<rol>.md` (YAML + Markdown).
- **Caché de sesión**: **Sí** cachea `.md` al iniciar sesión. Si se crean/editan en la misma sesión, usar `define_subagent` con tools nativas o inyectar el cuerpo en `Prompt`, y marcar `PENDIENTE DE RECARGA` en `AGENTS.md`.
- **Modelos en subagentes estándar (`invoke_subagent`)**: usa tiers (`inherit`, `pro`, `flash`, `flash_lite`) sin IDs comerciales ni `effort` por subagente. Sesión principal (`coordinador`) fija modelo y `effort` en la UI.
  - **Mapeo económico recomendado**: `explorador` → `flash_lite` · `trabajador` → `flash` · `tester` → `flash` (`pro` solo en `Alto`) · `revisor` → `flash` en `Bajo`/`Rápido`/`Medio`, `pro` en `Alto`.
- **Reutilización caliente (caché)**: ante correcciones sobre el mismo bloque, usar `send_message` al `trabajador` activo en vez de crear un subagente nuevo.
- **Tools nativas válidas** *(nunca usar `read_file`/`write_file`/`edit_file`/`grep_search`)*:
  - `coordinador`: `view_file`, `write_to_file`, `replace_file_content`, `run_command`, `ask_question`, `invoke_subagent`, `define_subagent`, `send_message`, `manage_subagents`, `manage_task`
  - `explorador`: `view_file`, `run_command`, `google_search`, `google:browse`
  - `revisor`: `view_file`, `run_command`
  - `tester` / `trabajador`: `view_file`, `write_to_file`, `replace_file_content`, `run_command`
