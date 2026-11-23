---
name: estado
description: "Foto de estado del proyecto en solo lectura: recolecta mediante el explorador la PRD viva, MEMORY.md, documentos de feature activos y git, y reporta versión/fase, trabajo probado, pendientes, anomalías y siguiente paso. Nunca modifica archivos ni encadena flujos."
triggers:
  - "/estado"
  - "pedido del usuario de consultar el estado o avance del proyecto, con comando o en lenguaje natural con intención clara"
---
# `/estado` — Diagnóstico del Proyecto en Solo Lectura

Skill exclusivamente informativa para retomar el proyecto sin depender del historial del chat. No altera código ni documentos, no hace preguntas de decisión (como cerrar hitos o hacer push) y no auto-encadena otras skills.

## Activación y Ejecución

- Se activa por `/estado` o consulta explícita de avance.  
- **Delegación en el `explorador`**: El agente principal (`coordinador`) encarga la recolección al subagente `explorador` pasándole esta skill como procedimiento y presenta la síntesis resultante al usuario. Si el proyecto aún no tiene subagente `explorador` creado, el agente principal recolecta con lectura dirigida y declara esa limitación en una línea.

## Enrutamiento de Lectura (Economía de Contexto)

Prohibido hacer barridos completos del repositorio salvo pedido expreso de «paneo global».

### Nivel 1 — Lectura obligatoria siempre

1. **`MEMORY.md` (completo)**: Espejo de versión/fase, estado de historias, última sesión, próximos pasos, cambios sin publicar, hitos diferidos, observaciones diferidas y anomalías.  
2. **`docs/PRD.md` (solo encabezado)**: Versión y fase actuales (fuente autoritativa para contrastar con `MEMORY.md`).  
3. **Git (solo lectura)**: `git status`, últimos 10 commits (`git log -n 10 --oneline`) y tags (`git tag`): detecta cambios sin comitear, commits sin pushear o alteraciones en tests.

### Nivel 2 — Lectura condicional (solo lo activo o discrepante)

4. **`tasks/*.md` activas**: Únicamente features marcadas en curso, reabiertas, sin evidencia o con checks manuales pendientes en `MEMORY.md`. Las cerradas con evidencia verificada no se abren.  
5. **`docs/PRD.md` (§ Backlog y § Hitos previstos)**: Solo si `MEMORY.md` y el encabezado de la PRD discrepan, o si el usuario pregunta específicamente por alcance o fases.  
- **Excepción de Paneo Global**: Si el usuario pide expresamente revisar «todo el proyecto», se inspeccionan todos los `tasks/*.md` primero a nivel de índice (título y estado) y solo se leen completos los que presenten desajustes.  
- **Código fuente**: Nunca se lee en `/estado` salvo consulta puntual del usuario.  
- **Trazabilidad de lectura**: El reporte cierra con la línea `Fuentes leídas: [...]`, justificando en 1 línea cualquier archivo fuera del Nivel 1/2.

## Estructura del Reporte (9 puntos en orden)

1. **Versión y fase actuales**: Contraste entre `docs/PRD.md` y `MEMORY.md` (reportando cualquier discrepancia literal) y qué falta para la siguiente fase o para `1.0`.  
2. **Hecho y probado**: Historias/features cerradas con evidencia real registrada.  
3. **Hecho pero NO probado (Riesgo)**: Trabajo implementado sin evidencia, sin revisión o con checks manuales pendientes.  
4. **Pendiente**: Próximos ítems según backlog y `MEMORY.md` (§ Próximos pasos).  
5. **Anomalías, observaciones diferidas y riesgos abiertos**: Fallas previas o hallazgos del revisor pendientes.  
6. **Hitos**: Candidatos detectados (previstos completos, conjuntos usables o emergentes) e hitos diferidos. *(Solo se reportan; no se pregunta ni ejecuta cierre de hito aquí).*  
7. **Cambios sin publicar**: Acumulado desde el último tag/hito por categoría (`ruptura`, `feature`, `arreglo`, `sin efecto visible`).  
8. **Rollbacks abiertos**: Planes de reversión pendientes de ejecución o verificación.  
9. **Siguiente paso recomendado**: Una única acción concreta lista para ejecutarse con `/trabajar` o `/revisar` cuando el usuario lo indique.

## Reglas de Cierre

- Explicar siglas y términos propios del reporte (*fase*, *cambios sin publicar*, *hito diferido*, *rollback*) en su primera mención.  
- Cerrar con la línea de autoverificación: `Términos explicados en su primera aparición: sí/no` y `Fuentes leídas: [...]`.