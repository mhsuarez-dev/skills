# Plataforma: OpenAI Codex

- **Carpeta y formato**: `.codex/agents/<rol>.toml` (**TOML puro**, nunca YAML+MD).
- **Configuración**: `model = "..."`, `developer_instructions = "..."`, `sandbox_mode` / `approval_policy`, y `model_reasoning_effort` según versión instalada en `.codex/config.toml`.
- **Mapeo económico recomendado**: `explorador` → modelo mini/económico (`read-only`) · `trabajador` y `tester` → rápido de código · `revisor` → rápido en `Bajo`/`Rápido`/`Medio`, frontera en `Alto`.
- **Tools / capacidades**: gestionadas por el runtime y `sandbox_mode` (`read-only` para `explorador` y `revisor`; `workspace-write` para `tester` y `trabajador`). Preguntas interactivas vía `request_user_input`.
