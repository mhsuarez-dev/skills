# APRENDIZAJES — Memoria Global entre Proyectos (`~/.ai-dev/APRENDIZAJES.md`)

Ubicación global agnóstica de plataforma: `~/.ai-dev/APRENDIZAJES.md` (compartida entre Antigravity, Claude Code, OpenCode, Codex y todos tus proyectos). Si no existe, `/arrancar` o `/trabajar` la crean desde esta plantilla.

## Regla de Promoción (Regla de la 2ª Vez)

1. **Observada**: error ocurrido 1 vez → se anota en `docs/PRD.md` (§ Aprendizajes). Si ocurre **2 o más veces**, se propone añadirlo en 1 línea a `AGENTS.md` y promoverlo aquí.
2. **Dictada por el usuario**: se aplica de inmediato en el destino indicado y se pregunta en el mismo mensaje si también se guarda aquí con alcance global.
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

- **[2026-10-29] Preguntas sin fricción**: 1–2 decisiones directo en chat en 1 turno; widget nativo en 2 turnos (cerrando el texto con *«¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?»*) **solo** para ≥ 3 decisiones simultáneas o selección múltiple de ≥ 3 ítems (con fallback numerado en chat si el entorno no tiene widget).
- **[2026-11-12] Scoping estático de permisos**: si la plataforma aplica permisos por agente y no por tarea (ej. OpenCode), enumerar explícitamente todas las rutas editables del `trabajador` (código, assets y shell de UI raíz como `index.html`) y verificar una ruta real de cada tipo.
- **[2026-11-22] Micro-Tutor conciso + 3 recursos**: antes de decidir, máx. 3–4 líneas (*Qué es · Por qué importa aquí · Recomendación*); al cierre, cápsula ≤ 150 palabras + 3 recursos para profundizar solo si el bloque introduce un concepto técnico nuevo.
- **[2026-11-22] Arnés determinista sobre prosa**: respaldar las reglas no negociables (secretos `.env*`, bloqueo de edición de tests en implementación, puerta de `push`/producción y puertas `G1–G4`) con hooks `PreToolUse` y `verificar-cierre`.
- **[2026-11-22] Prioridad de modelos CLI `gemini-api` para YouTube**: probar siempre `gemini-flash-lite-latest` → `gemini-flash-latest` → fallback, con reintentos ante HTTP 503 y extracción de transcripción literal completa para análisis con el modelo principal.
