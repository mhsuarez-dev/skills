# Matriz de Riesgo — `/revisar`

El nivel de riesgo lo define **qué toca el bloque modificado** (su impacto potencial), nunca la cantidad de líneas de código.

* **Lo obligatorio en todo cierre**: Detallar explícitamente el nivel de riesgo (con su justificación concreta) y **sugerir siempre al final ejecutar `/revisar`.**  
* **Lo opcional (a decisión del usuario)**: Ejecutar `/revisar`. El usuario decide en el turno siguiente al reporte si lanza `/revisar` o si cierra directamente pasando a hito/push. Cuando se ejecuta `/revisar`, el riesgo gradúa la profundidad del análisis del `revisor`, manteniendo siempre la ejecución oficial de las puertas `G1–G4` y la suite completa de tests.

| Nivel | Qué tipo de cambios incluye | Recomendación al cierre y alcance si se ejecuta `/revisar` |
| :---- | :---- | :---- |
| **Bajo** | Textos, estilos visuales, componentes estáticos sin datos sensibles, refactorizaciones internas cubiertas por tests existentes. | Se detalla el riesgo bajo y se sugiere `/revisar` como opción disponible (pudiendo cerrar directo en `/trabajar`). Si se ejecuta `/revisar`: análisis ligero \+ ejecución oficial de `G1–G4` y suite completa. |
| **Medio** | Lógica de negocio nueva, alteración de flujos existentes, consumo de APIs/integraciones externas, manejo de archivos o estado complejo. | Se detalla el riesgo medio y se sugiere `/revisar` como opción *(Recomendada)*. Si se ejecuta `/revisar`: auditoría estándar de las 4 dimensiones \+ ejecución oficial de `G1–G4` y suite completa. |
| **Alto** | Autenticación, autorización, pagos, datos personales o sensibles, migraciones de esquema/BD, cambios en decisiones caras de la PRD. | Se detalla el riesgo alto y se sugiere `/revisar` como opción fuertemente *(Recomendada)*. Si se ejecuta `/revisar`: auditoría exhaustiva de seguridad \+ `G1–G4` y suite completa \+ **aprobación explícita del usuario** para validar el cierre. |

## Reglas de Aplicación

1. **Ante duda, sube de nivel**: Si un bloque roza dos niveles, aplica siempre el mayor. Un cambio de 15 líneas en autenticación o pagos es siempre riesgo **Alto**.  
2. **Declaración detallada obligatoria**: Ningún cierre de `/trabajar` es válido sin explicar en lenguaje llano el nivel de riesgo y qué impacto tendría un fallo en los archivos tocados, seguido de la sugerencia explícita de `/revisar`.  
3. **Confirmación asimétrica (cuando se invoca `/revisar`)**: El `revisor` confirma el nivel al abrir la revisión y tiene autoridad para **subirlo, nunca bajarlo**.