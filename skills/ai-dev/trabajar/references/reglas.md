# Reglas Transversales — Suite `ai-dev`

SSOT de las 6 skills. Plataformas y modelos: [agent-template.md](./agent-template.md).

## 1. Preguntas Nativas y Opciones Cortas
- Usa herramienta nativa (`ask_question` / `AskUserQuestion` / `question` / `request_user_input`; sin widget → lista numerada). Pon `(Recomendada)` primero.
- **Tope**: **≤ 6–8 palabras (~45–50 chars)** por opción (1 decisión/botón; contexto *antes* del widget).
- **Texto directo**: preguntas abiertas o sí/no trivial. Protocolo **2 turnos** solo para PRD en `/arrancar`. Subagentes nunca preguntan.

## 2. Baja Verbosidad, Claridad y Micro-Tutor
- **Cero relleno ni jerga excesiva**: respuestas compactas en lenguaje cotidiano (traduce términos inevitables en 1 frase).
- **Resúmenes accionables**: Spec, Plan y reportes deben bastar para decidir sin abrir archivos (indica la ruta).
- **Micro-Tutor**: antes de decidir (2–3 líneas: qué es · por qué importa · recomendación); al cierre, cápsula concisa (qué se hizo · concepto en llano · dónde mirar si falla + **3 recursos** solo si hay concepto nuevo real).

## 3. Autoría Git Determinista
- Todo commit/`push` usa `node <ruta>/git-identidad.mjs --commit -m "..."` / `--push` (cuenta `gh`, limpia `GIT_*` env y trailers IA). Todo `push` exige confirmación previa.

## 4. Delegación, Caché y Economía de Tokens
- **Prefijo estable**: pasa modelo/rol de `AGENTS.md` ordenando el prompt **estático primero, dinámico al final** (`Rol/reglas → Spec/Plan congelados → Diff/errores`).
- **Reutilización caliente**: ante ajustes del mismo bloque, continúa el `trabajador` activo si el entorno soporta mensajería de subagente para conservar caché; usa contexto limpio solo al cambiar de rol o en `/revisar`.
- **Scripts antes que LLM**: usa `context-snapshot.mjs`, `detect-env.mjs`, `audit-generators.mjs`, `esqueleto-init.mjs`, `init-feature.mjs` y `revisar-bundle.mjs` antes que lecturas manuales.
- **Higiene**: lectura por rango de líneas en archivos > 150 líneas; flags compactos (`--reporter=dot`, `tail -n 30`, `git diff --stat`); edita `MEMORY.md`/`plan.md` en 1 lote al cierre.
- **Regla 2ª vez**: 1ª vez → `PRD.md`; 2ª vez → 1 línea en `AGENTS.md` y consultar promoción a `~/.ai-dev/APRENDIZAJES.md`.
