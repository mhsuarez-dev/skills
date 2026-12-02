# AGENTS.md — [Nombre del Proyecto]

> [1 línea: qué hace el proyecto y su stack.]

## Comandos y Verificación (Salida Sana Esperada)

- **Instalar**: `[comando]` · **Desarrollo**: `[comando]`
- **Build**: `[comando]` *(0 errores)* · **Lint**: `[comando]` *(0 errores)*
- **Tests acotados**: `[ej. npx vitest run <archivo> | pytest <archivo>]` *(verde)*
- **Tests completos / E2E**: `[comando]`
- **Verificar cierre (`G1–G4`)**: `node <ruta>/verificar-cierre.mjs` *(veredicto `PASA`)*
- **Commit / Push (autoría GitHub)**: `node <ruta>/git-identidad.mjs --commit -m "..."` / `--push`
- **Candado tests**: `node <ruta>/ai-dev-lock.mjs on --anchor <hash>` / `off`

## Mapa de Contexto (Leer solo lo necesario)

| Si necesitas… | Lee únicamente… |
| :--- | :--- |
| Estado, versión espejo, próximos pasos | `MEMORY.md` completo |
| Alcance macro, presupuesto, seguridad, decisiones caras | Sección puntual de `docs/PRD.md` |
| Identidad visual / tokens UI | `docs/MARCA.md` |
| Feature en curso (`intent`, `spec`, `plan`) | `tasks/<feature>/` activa |
| Reglas de revisión independiente | `REVIEW.md` (si existe) |

## Equipo Persistente y Modelos Asignados

| Rol | Archivo | Modelo / Tier | Humo |
| :--- | :--- | :--- | :--- |
| `coordinador` | `[ruta nativa]` | `[modelo elegido]` | `[activo]` |
| `trabajador` | `[ruta nativa]` | `[modelo elegido]` | `[VERIFICADO/NO VERIFICABLE]` |
| `tester` | `[ruta nativa]` | `[modelo elegido]` | `[VERIFICADO/NO VERIFICABLE]` |
| `explorador` | `[ruta nativa]` | `[modelo elegido]` | `[VERIFICADO/NO VERIFICABLE]` |
| `revisor` | `[ruta nativa]` | `[modelo elegido / cruzado]` | `[VERIFICADO/NO VERIFICABLE]` |

> **Delegación obligatoria**: al delegar, pasar el modelo/rol de esta tabla mediante el parámetro nativo del entorno (y usar su mecanismo temporal en sesión si el entorno cachea archivos de agentes recién editados). Si esta sesión no inició con rol especializado, adoptar `[ruta nativa de coordinador]`.

## Reglas No Negociables

1. **Seguridad**: secretos solo en variables de entorno (nunca leer/comitear `.env*`); validar entradas y mínimo privilegio (`docs/PRD.md` § 8).
2. **3 Pausas + Integridad de tests**: en toda feature/flujo/UX → ≥ 4 preguntas previas (`intent.md`) → (1) resumen claro de `spec.md` → (2) `plan.md` → (3) tests clave uno a uno con métodos alternativos en widget → ancla (`tester`) → ROJO → código (`trabajador`, tests bloqueados por hook) → VERDE + `verificar-cierre.mjs`.
3. **Claridad, opciones cortas y Micro-Tutor**: toda respuesta en lenguaje claro/compacto (traduciendo términos técnicos). Widget nativo siempre con opciones ≤ 6–8 palabras (~45–50 chars); protocolo 2 turnos solo para PRD. Cápsula ≤ 150 palabras al cierre (+ 3 recursos si hay concepto nuevo). Sin auto-encadenar ni `push` sin permiso.
4. **Autoría real en Git**: todo commit y `push` va por `git-identidad.mjs` (cuenta `gh` autenticada, sin `GIT_AUTHOR_*` ajenos ni `Co-Authored-By` de IA).

## Errores que la IA Repite (Regla de la 2ª Vez)

- *(Se agregan aquí en 1 línea cuando un error ocurre 2 veces o lo dicta el usuario; globales en `~/.ai-dev/APRENDIZAJES.md`).*
