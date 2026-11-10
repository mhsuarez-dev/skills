# Skills-AI-Dev — Suite de Desarrollo Ágil con Agentes de IA

Suite agnóstica de plataforma para construir software con agentes de IA en bloques verticales pequeños, con detalle justo a tiempo (JIT), TDD estricto con commit ancla, higiene de contexto y evidencia real verificada.

## Principios de Diseño

- **3 Capas (Visión → Estructura → Requisitos) y Profesor Particular**: El usuario puede iniciar con una idea en bruto o divagación libre (Visión), el agente la estructura indicando qué aprenderá en cada paso (Estructura) y destila requisitos precisos explicando cada concepto técnico como un profesor particular (Requisitos).  
- **Bloques verticales y crecimiento orgánico**: Historias de usuario de 1 línea de punta a punta. Lo simple se implementa directo; la estructura documental crece solo cuando la complejidad de la tarea lo exige.  
- **TDD con commit ancla e integridad**: Los tests se aprueban antes de escribir código, se congelan en un commit ancla exclusivo de tests, fallan en rojo por la razón correcta y se validan en verde sin alterar los tests post-implementación.  
- **Regla Ágil de Preguntas (Chat Directo vs. Herramienta Nativa en 2 Turnos)**:  
  - **Herramienta nativa en 2 turnos (Anti-Oclusión)**: Se usa **únicamente** cuando hay **más de 2 decisiones importantes (3 o más)** con varias opciones para elegir, o un bloque de **selección múltiple de 3 o más opciones**. Primero va el **Turno N (explicación pura en texto)** cerrando exactamente con: *«¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?»*; y en el **Turno N+1** se lanza la herramienta nativa (preguntas secuenciales `1/3`, `2/3`... o selección múltiple).  
  - **Chat directo en 1 solo turno**: Las preguntas finales o puntuales de **1 o 2 decisiones** (ej. elegir ruta, confirmar paso de fase, decidir sobre `/revisar`, cerrar hito o hacer `push`) van directamente al final del texto en el chat y el usuario las responde ahí mismo sin pasos intermedios.  
- **Detalle de riesgo y sugerencia de revisión obligatorios (ejecución opcional)**: En todo cierre es obligatorio detallar y justificar el nivel de riesgo (Bajo, Medio, Alto) y sugerir explícitamente `/revisar`. La ejecución de `/revisar` no es obligatoria: el usuario decide si lanza la revisión con contexto limpio o cierra directamente.

## Mapa de Skills

| Comando | Propósito | Entregables |
| :---- | :---- | :---- |
| `/arrancar` | Convierte una idea en proyecto documentado (entrevista guiada por niveles, PRD viva, `AGENTS.md`, `MEMORY.md`, `coordinador`). Incluye **Modo Inspección** para adaptar proyectos ya existentes a la suite. | `docs/PRD.md`, `AGENTS.md`, `MEMORY.md`, `tasks/.gitkeep`, agente `coordinador` |
| `/esqueleto` | Elección asistida y puntuada de stack \+ generación del esqueleto mínimo funcional verificado, con git local y remoto opcional configurados. | Proyecto base funcionando, tests/Playwright listos y commits iniciales |
| `/trabajar` | Flujo diario: autorizar → explorar → resolver incertidumbre → clasificar → detallar JIT → implementar por bloques (Ancla → Rojo → Código → Verde) → cerrar con puertas `G1–G4`. Incluye **Modo cambio**. | Código probado \+ `tasks/<feature>.md` (si es sustancial) \+ documentos actualizados |
| `/revisar` | Revisión independiente con contexto limpio, proporcional al riesgo (sugerida obligatoriamente al cierre tras detallar el riesgo; su ejecución la decide el usuario). Incluye verificación de correcciones, **Puerta de 1.0** y **Cierre de hito** (SemVer \+ tag). | Veredicto fundamentado \+ tag/versión (si cierra hito) |
| `/estado` | Consulta en solo lectura (vía subagente `explorador`): contrasta `MEMORY.md`, encabezado de `docs/PRD.md`, `tasks/*.md` activas y `git`. | Reporte ejecutivo de estado en 9 puntos |
| `/marca` | Skill a demanda (fuera de la cadena lineal): inventaría o define identidad visual y evalúa skills de diseño sin tocar código. | `docs/MARCA.md` \+ activos en `docs/marca/` |

## Arquitectura de Reglas y Puntos de Control

- **Fuente canónica de reglas transversales**: Vive en `trabajar/references/agent-template.md` (plantilla del `coordinador`): *Validación por niveles (A/B/C)*, *Turnos separados (Anti-Oclusión)*, *Modo tutor híbrido*, *Análisis previo y rutas*, y *Economía de contexto*. Las skills referencian estas reglas y definen solo su lógica específica de fase.  
- **Prohibición de auto-encadenamiento**: Ninguna skill del flujo dispara automáticamente la siguiente. Cada fase cierra con su reporte en texto y espera confirmación explícita del usuario en el turno siguiente para evitar que errores de especificación o diseño se amplifiquen aguas abajo.  
- **Memoria inter-proyectos (`APRENDIZAJES.md`)**: Vive en la raíz de instalación de la suite (`<suite_root>/APRENDIZAJES.md`). `/arrancar` lo lee al iniciar cada proyecto e inyecta las reglas vigentes en `AGENTS.md`; `/trabajar` propone candidatos al cierre o aplica reglas dictadas por el usuario.

## Instalación

1. Copiar las carpetas `arrancar/`, `esqueleto/`, `trabajar/`, `revisar/`, `estado/` y `marca/` al directorio de skills del entorno agéntico.  
2. Copiar `APRENDIZAJES.md` en la misma raíz (`<suite_root>/APRENDIZAJES.md`), junto a las carpetas de las skills.  
3. Conservar intactas las subcarpetas `references/` y `templates/` dentro de cada skill.