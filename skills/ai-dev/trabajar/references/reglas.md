# Reglas Transversales — Suite `ai-dev`

SSOT de las 4 skills (`arrancar`, `trabajar`, `revisar`, `marca`). Carriles y equipo: [carriles.md](./carriles.md).

## 1. Preguntas Nativas y Opciones Cortas
- Usa la herramienta nativa de preguntas (`ask_question` / `AskUserQuestion` / `question` / `request_user_input`; sin widget → lista numerada). Pon `(Recomendada)` primero.
- **Opciones cortas**: **≤ 6–8 palabras (~45–50 chars)** por botón; da el contexto en 2–3 líneas *antes* del widget.
- **Dinámicas, sin cuotas**: pregunta solo ambigüedades reales o decisiones de negocio (lo verificable en código lo investiga el agente). Texto directo para preguntas abiertas o sí/no trivial. Subagentes nunca preguntan.

## 2. Claridad Técnica y Micro-Tutor Compacto
- **Cero relleno**: lenguaje claro y entendible sin perder rigor técnico (cuando uses un término técnico, traduce su impacto práctico en 1 frase).
- **Resúmenes autosuficientes**: Spec, Plan, tests y reportes deben entenderse en el chat sin obligar a abrir archivos (indica la ruta).
- **Micro-Tutor**: antes de decidir (2–3 líneas: *qué es · por qué importa · recomendación*); al cierre, cápsula breve solo si hubo concepto nuevo real (*qué se hizo · concepto en llano · dónde mirar si falla* + 3 recursos opcionales).

## 3. Autoría Git Determinista
- Todo commit/`push` usa `node <ruta>/git-identidad.mjs --commit -m "..."` / `--push` (cuenta `gh`, limpia `GIT_*` env y trailers IA). Todo `push` exige confirmación explícita.

## 4. Caché, Subagentes y Economía de Tokens
- **Prefijo estable**: ordena los prompts **estático primero, dinámico al final** (`Rol/reglas → Spec/Plan congelados → Diff/errores`).
- **Caché caliente (solo Fase B)**: tras arrancar `trabajador` limpio en Fase B, reutilízalo ante ajustes de código del mismo bloque; usa contexto siempre limpio en `tester` (Fase A) y `revisor` (`/revisar`).
- **Scripts antes que lecturas manuales**: usa `context-snapshot.mjs` para foto de proyecto/estado (sustituye `/estado`), lectura por rango en archivos > 150 líneas y salidas compactas (`--reporter=dot`, `tail -n 30`). Edita `MEMORY.md` en 1 lote al cierre.
- **Regla 2ª vez**: error repetido 2 veces → 1 línea en `AGENTS.md` (y consulta promoción a `~/.ai-dev/APRENDIZAJES.md`).
