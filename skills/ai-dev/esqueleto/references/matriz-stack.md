# Matriz de Decisión de Stack — `/esqueleto`

Evaluar **2 a 3 combinaciones completas** con versiones estables/LTS verificadas. Puntuar de `1` a `5` cada criterio (**total sobre 60**):

| Criterio | Peso | Máx. | Qué evalúa |
| :--- | :---: | :---: | :--- |
| **Calce con la PRD** | ×3 | 15 | Plataforma, datos, auth, pagos, integraciones y conectividad. |
| **Eficiencia** | ×2 | 10 | Rendimiento real (gama baja / redes lentas si aplica). |
| **Seguridad** | ×2 | 10 | Protecciones por defecto y baja fricción manual para el usuario. |
| **Soporte y docs** | ×2 | 10 | Versiones LTS vigentes, docs oficiales verificadas, comunidad activa. |
| **Facilidad de comprensión** | ×2 | 10 | Claridad para que el usuario entienda el proyecto en 3 meses. |
| **Costo y despliegue** | ×1 | 5 | Costo real verificado frente al presupuesto de la PRD. |

## Tabla de Seguridad por Opción (incluida en el mismo mensaje)

| Protección requerida | Estado (`incluida` / `la implementa el agente` / `paso externo` / `NO VERIFICADO`) | Quién lo resuelve |
| :--- | :--- | :--- |
| [ej. Auth / sesiones] | [verificado] | [automático / agente / guía 1 paso] |

## Presentación (sin ceremonia extra)

1. Entregar en **1 solo mensaje escaneable**: tabla puntuada `/60` + costos verificados + tabla de seguridad + Micro-Tutor (3–4 líneas por pieza clave).
2. Si el usuario elige **1 combinación completa** → responde directo en chat en el mismo turno. Si elige **≥ 3 piezas por separado** → cerrar con *«¿Tienes alguna duda, deseas ajustar algo o pasamos a la aprobación?»* y lanzar preguntas `1/N` en el turno siguiente (o numeradas en chat si no hay widget).
3. Registrar la elección final en `docs/PRD.md` (§ 6) y `MEMORY.md`.
