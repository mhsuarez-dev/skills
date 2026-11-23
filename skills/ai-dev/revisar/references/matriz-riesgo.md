# Matriz de Riesgo — `/revisar`

El nivel de riesgo lo define **qué toca el cambio** (impacto potencial), nunca la cantidad de líneas. En todo cierre de `/trabajar` es obligatorio justificar el riesgo y sugerir `/revisar`; ejecutarla lo decide el usuario.

| Nivel | Qué tipo de cambios incluye | Testing en `/trabajar` y profundidad en `/revisar` |
| :--- | :--- | :--- |
| **Bajo** | Cosmético puro: colores, textos, forma, copy, estilos estáticos o refactor interno ya cubierto por tests. | Sin `tester` obligatorio (build + visual). En `/revisar` (opcional): pasada ligera + `verificar-cierre` + suite completa. |
| **Medio** | **Cualquier cambio de feature, flujo o UX**, lógica nueva, APIs/integraciones, manejo de archivos o estado. | **Lleva `tester` + commit ancla + feedback loop protegido por hook**. En `/revisar` *(Recomendada)*: 3 pasadas estándar (`REVIEW.md`) + `verificar-cierre` + suite completa. |
| **Alto** | Auth, autorización, pagos, datos personales/sensibles, migraciones de BD o pivote de decisiones caras de la PRD. | **Lleva `tester` + pasada adversarial (`ADV`) + chequeo anti-tests-mentirosos**. En `/revisar` *(Fuertemente recomendada)*: auditoría exhaustiva de seguridad + `verificar-cierre` + suite completa + aprobación explícita del usuario. |

## Reglas
1. **Ante duda, sube de nivel** (15 líneas en auth o pagos siempre es `Alto`).
2. **Confirmación asimétrica**: el `revisor` puede **subir** el nivel declarado, **nunca bajarlo**.
