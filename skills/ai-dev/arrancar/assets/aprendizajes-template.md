# APRENDIZAJES — Memoria Global entre Proyectos (`~/.ai-dev/APRENDIZAJES.md`)

Ubicación global agnóstica de plataforma: `~/.ai-dev/APRENDIZAJES.md` (compartida entre Antigravity, Claude Code, OpenCode, Codex y todos tus proyectos). Si no existe, `/arrancar` o `/trabajar` la crean desde esta plantilla.

## Regla de Promoción (Regla de la 2ª Vez)

1. **Observada**: error ocurrido 1 vez → se anota en `docs/PRD.md` (§ Aprendizajes). Si ocurre **2 o más veces**, se propone añadirlo en 1 línea a `AGENTS.md` y promoverlo aquí.
2. **Dictada por el usuario**: se aplica de inmediato en el destino indicado y se pregunta si también se guarda aquí con alcance global.
3. **Protección**: ninguna skill se modifica en silencio sin aprobación explícita.

## Formato de Entrada

```markdown
### [AAAA-MM-DD] [Título corto]
- **Origen**: [proyecto X | dictado por el usuario]
- **Qué pasó / Costo**: [1 línea]
- **Regla derivada**: [instrucción imperativa en 1 línea]
- **Destino**: [AGENTS.md | skill X]
```

## Reglas Activas Promovidas (Inyectar en proyectos nuevos)

- **[2026-10-29] Herramienta nativa y opciones cortas**: usar la herramienta nativa (`ask_question`, `AskUserQuestion`, `question`, `request_user_input`) con opciones de **≤ 6–8 palabras (~45–50 chars)** (el contexto va antes del widget); protocolo de 2 turnos exclusivo para aprobar el PRD en `/arrancar`.
- **[2026-11-12] Scoping estático de permisos**: si la plataforma aplica permisos por agente y no por tarea (ej. OpenCode), enumerar explícitamente todas las rutas editables del `trabajador` (código, assets y shell de UI raíz como `index.html`) y verificar una ruta real de cada tipo.
- **[2026-11-22] Lenguaje claro y Micro-Tutor conciso**: toda respuesta clara y compacta (explicando cada detalle técnico en 1 frase práctica); antes de decidir, 3–4 líneas; al cierre, cápsula ≤ 150 palabras + 3 recursos solo si hay concepto técnico nuevo.
- **[2026-11-22] Arnés determinista unificado (`.mjs`)**: respaldar secretos, bloqueo de tests (`ai-dev-lock.mjs` + `guard-pretool.mjs`), autoría real GitHub (`git-identidad.mjs` + hooks `pre-commit`/`commit-msg`) y puertas `G1–G4` (`verificar-cierre.mjs`).
- **[2026-12-01] 3 pausas ligeras y tests por método**: en `/trabajar`, artefactos `tasks/<feature>/{intent,spec,plan}.md`: ≥ 4 preguntas previas → Pausa 1 (resumen claro de `spec.md`) → Pausa 2 (`plan.md`) → Pausa 3 (4–6 tests clave aprobados test a test en widget con métodos alternativos) antes de invocar al `tester`.
- **[2026-11-22] Prioridad de modelos CLI `gemini-api` para YouTube**: probar siempre `gemini-flash-lite-latest` → `gemini-flash-latest` → fallback, con reintentos ante HTTP 503 y extracción de transcripción literal completa para análisis con el modelo principal.
