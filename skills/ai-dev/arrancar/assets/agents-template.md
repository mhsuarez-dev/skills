# AGENTS.md — [Nombre del Proyecto]

> [1 línea: qué hace el proyecto y su stack.]

## Comandos y Verificación (Salida Sana Esperada)

- **Instalar**: `[comando]`
- **Desarrollo**: `[comando]`
- **Build**: `[comando]` *(debe terminar sin errores)*
- **Lint**: `[comando]` *(0 errores)*
- **Tests acotados**: `[ej. npx vitest run <archivo> | pytest <archivo>]` *(todos en verde)*
- **Tests completos / E2E**: `[comando]`
- **Verificar cierre (`G1–G4`)**: `[comando a scripts/verificar-cierre]` *(veredicto `PASA`)*

## Estructura y Mapa de Contexto (Leer solo lo necesario)

| Si necesitas… | Lee únicamente… |
| :--- | :--- |
| Estado, versión espejo, próximos pasos | `MEMORY.md` completo |
| Alcance macro, presupuesto, seguridad, decisiones caras | Sección puntual de `docs/PRD.md` |
| Identidad visual / tokens UI | `docs/MARCA.md` |
| Feature en curso (Intent, Plan, Contrato) | `tasks/<feature>.md` activa |
| Reglas de revisión independiente | `REVIEW.md` (si existe) |

## Equipo Persistente y Modelos Asignados

| Rol | Archivo | Modelo / Tier |
| :--- | :--- | :--- |
| `coordinador` | `[ruta nativa]` | `[modelo elegido]` |
| `trabajador` | `[ruta nativa]` | `[modelo elegido]` |
| `tester` | `[ruta nativa]` | `[modelo elegido]` |
| `explorador` | `[ruta nativa]` | `[modelo elegido]` |
| `revisor` | `[ruta nativa]` | `[modelo elegido / cruzado]` |

> **Rol por defecto (fallback)**: si esta sesión no fue iniciada con un rol especializado (`trabajador`, `tester`, `explorador`, `revisor` u otro agente seleccionado en la interfaz/CLI), lee `[ruta nativa de coordinador]` y adopta ese archivo como tu rol activo. Si ya operas bajo un rol explícito, ignora esta regla.

## Reglas No Negociables

1. **Seguridad**: secretos solo en variables de entorno (nunca leer/comitear `.env*`); validar entradas y mínimo privilegio (`docs/PRD.md` § 8).
2. **Integridad de tests**: en toda feature/flujo/UX se aprueba lista → commit ancla (`tester`) → ROJO → código (`trabajador` corre tests pero **jamás edita archivos de test**, protegido por hook) → VERDE + `verificar-cierre`.
3. **Micro-Tutor y preguntas**: 1–2 decisiones directo en chat; ≥ 3 en 2 turnos. Antes de decidir: 3–4 líneas (*Qué es · Por qué importa · Recomendación*). Al cierre: cápsula ≤ 150 palabras + 3 recursos solo si hay concepto nuevo. Sin auto-encadenar skills ni `push` sin permiso.
4. **Autoría real en Git**: nunca comitear con `noreply@github.com` (`web-flow`) ni nombres genéricos (`Antigravity`); si falta identidad local, resolver `user.name`/`user.email` desde `git log`, `gh api user` (`<id>+<login>@users.noreply.github.com`) o preguntando al usuario.

## Errores que la IA Repite (Regla de la 2ª Vez)

- *(Se agregan aquí en 1 línea cuando un error ocurre 2 veces o lo dicta el usuario; globales en `~/.ai-dev/APRENDIZAJES.md`).*
