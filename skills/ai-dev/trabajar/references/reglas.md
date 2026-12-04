# Reglas Transversales — Suite `ai-dev`

SSOT de las 4 skills (`arrancar`, `trabajar`, `revisar`, `marca`). Carriles y equipo: [carriles.md](./carriles.md).

## 1. Preguntas Nativas y Opciones Cortas
- Usa widget nativo (`ask_question` / `AskUserQuestion` / `question` / `request_user_input`; si no hay → lista numerada). `(Recomendada)` primero.
- **Opciones**: **≤ 6–8 palabras (~45–50 chars)**; contexto en 2–3 líneas *antes* del widget.
- **Dinámicas**: pregunta solo ambigüedades reales o decisiones de negocio (lo verificable lo busca el agente). Texto directo en sí/no trivial o preguntas abiertas. Subagentes nunca preguntan.

## 2. Claridad Técnica y Micro-Tutor
- **Cero relleno**: lenguaje claro sin perder rigor técnico (traduce términos inevitables en 1 frase). Spec, Plan y tests deben entenderse en el chat sin abrir archivos (indica ruta).
- **Micro-Tutor**: antes de decidir (2–3 líneas: *qué es · por qué importa · recomendación*); al cierre, cápsula breve solo ante concepto nuevo (*qué se hizo · concepto · dónde mirar* + 3 recursos opcionales).

## 3. Seguridad por Defecto, Skills del Entorno y Git
- **Secure by Default**: denegar por defecto en auth/permisos, validar entradas en servidor (nunca solo en UI), queries parametrizadas, cookies/headers seguros y cero secretos/PII en logs o errores.
- **Skills/herramientas del entorno**: en `Guiado`/`Blindado` o Fase 2 de `/arrancar`, revisa el catálogo ya cargado (0 tokens extra: UI/diseño, docs tipo Context7, E2E tipo Playwright); si falta una útil para el bloque, sugiere en 1 línea y pregunta en widget si instalarla o seguir sin ella.
- **Git determinista**: commits/`push` vía `node <ruta>/git-identidad.mjs --commit` / `--push` (limpia `GIT_*` y trailers IA). `push` exige confirmación explícita.

## 4. Caché y Economía de Tokens
- **Prefijo estable**: ordena prompts **estático primero, dinámico al final** (`Rol/reglas → Spec/Plan → Diff/errores`).
- **Aislamiento y caché**: `tester` (Fase A) y `revisor` (`/revisar`) siempre en contexto limpio; `trabajador` arranca fresco en Fase B y reutiliza caché solo dentro de Fase B ante ajustes de código.
- **Scripts antes que LLM**: `context-snapshot.mjs` para estado (sustituye `/estado`), lectura por rango en archivos > 150 líneas y flags compactos (`--reporter=dot`, `tail -n 30`). Edita `MEMORY.md` al cierre.
- **Regla 2ª vez**: fallo repetido 2 veces → 1 línea en `AGENTS.md` (y consulta promoción a `~/.ai-dev/APRENDIZAJES.md`).
