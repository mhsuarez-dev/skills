# Plataforma: OpenCode

- **Carpeta y formato**: `.opencode/agents/<rol>.md` (YAML: `mode`, `permission`, `model`).
- **Caché de sesión**: **Sí**, requiere nueva sesión para recargar agentes editados.
- **Modelos**: `model: proveedor/modelo` en frontmatter (consultar lista real con `opencode models`). Soporte de `effort`/variantes según proveedor.
  - **Mapeo económico recomendado**: `explorador` → modelo ligero (`flash-lite`/`haiku`/`mini`) · `trabajador` y `tester` → equilibrado rápido · `revisor` → equilibrado en `Bajo`/`Rápido`/`Medio`, frontera cruzado en `Alto`.
- **Scoping de permisos**: enumerar explícitamente rutas editables del `trabajador` (código, assets y shell UI como `index.html`).
- **Tools nativas válidas**:
  - `coordinador`: `read`, `write`, `edit`, `glob`, `grep`, `bash`, `question`
  - `explorador`: `read`, `glob`, `grep`, `bash`, `webfetch`
  - `revisor`: `read`, `glob`, `grep`, `bash`
  - `tester` / `trabajador`: `read`, `write`, `edit`, `glob`, `grep`, `bash`
