# Matriz de Decisión de Stack — `/esqueleto`

Se evalúan de **2 a 3 combinaciones completas y compatibles** (máximo 3; solo opciones realmente recomendables, con versiones estables/LTS vigentes y sin vulnerabilidades conocidas). Cada opción se puntúa de `1` a `5` por criterio para un **total sobre 60**.

## Criterios y Pesos

| Criterio | Peso | Puntaje Máx. | Qué evalúa frente a este proyecto |
| :---- | :---: | :---: | :---- |
| **Calce con la PRD** | ×3 | 15 | Cumplimiento de plataforma, datos centrales, auth, pagos, integraciones y conectividad exigidos en `docs/PRD.md`. |
| **Eficiencia** | ×2 | 10 | Rendimiento y consumo de recursos acordes al caso real (incluyendo gama baja y redes lentas si aplica). |
| **Seguridad** | ×2 | 10 | Protecciones seguras por defecto (sesiones, rutas, validación), historial de vulnerabilidades y baja fricción operativa para el usuario. |
| **Soporte y documentación** | ×2 | 10 | Versiones estables/LTS vigentes, documentación oficial verificada y comunidad activa. |
| **Facilidad de aprendizaje** | ×2 | 10 | Claridad para que el usuario entienda y mantenga el código en 3 meses. |
| **Costo y despliegue** | ×1 | 5 | Costo real verificado de hosting/servicios frente al presupuesto de la PRD y simplicidad de publicación. |
| **TOTAL** | — | **60** | Formato obligatorio por opción: `C1 (x/15) + C2 (x/10) + C3 (x/10) + C4 (x/10) + C5 (x/10) + C6 (x/5) = Total/60`. |

## Tabla de Seguridad por Opción (Turno Separado)

Para cada combinación evaluada, se genera con datos verificados (marcando `NO VERIFICADO` si algo no pudo comprobarse; jamás inventar):

| Protección requerida | Estado (`incluida` / `la implementa el agente` / `paso externo del usuario` / `no verificado`) | Quién lo resuelve y esfuerzo/riesgo |
| :---- | :---- | :---- |
| \[ej. Sesiones / Auth\] | \[estado verificado\] | \[automático / código del agente / guía paso a paso en panel externo\] |

> *Nota*: El usuario nunca programa; lo que requiera código o configuración local lo hace el agente. Las opciones que exijan múltiples pasos manuales del usuario en paneles externos pierden puntos en Seguridad.

## Regla de Presentación en Turnos Separados (Anti-Oclusión de UI)

1. **Turno A (Solo texto — Matriz, costos y qué aprenderás)**: Tabla comparativa con el desglose completo sobre `60`, declaración de costos verificados y explicación como **profesor particular** de las combinaciones (incluyendo qué aprenderá el usuario al usar cada stack).  
2. **Turno B (Solo texto — Tabla de seguridad y preparación)**: Tabla de seguridad por opción y explicación del conjunto de piezas a decidir, cerrando exactamente con: **«¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?»**.  
3. **Turno C (Herramienta nativa — Preguntas secuenciales `1/N`)**: Al tratarse de más de 2 decisiones importantes (las 3 o más piezas del stack), en el turno siguiente se lanzan las preguntas secuenciales numeradas (`1/N`, `2/N`...) con la herramienta nativa, cada una con sus opciones cortas y la recomendada marcada. Si posteriormente queda 1 o 2 preguntas sueltas (ej. modo prototipo o conectar remoto), se formulan directo en el chat. En caso de empate decide el usuario; la elección final se registra en `docs/PRD.md` (§ 6\) y `MEMORY.md`.