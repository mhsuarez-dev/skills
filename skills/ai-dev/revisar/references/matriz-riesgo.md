# Matriz de Riesgo — `/revisar`

El nivel de riesgo lo define **qué toca el cambio** (impacto potencial), nunca la cantidad de líneas. En todo cierre de `/trabajar` es obligatorio justificar el riesgo y sugerir `/revisar`; ejecutarla lo decide el usuario.

| Nivel | Qué tipo de cambios incluye | Testing en `/trabajar` y profundidad en `/revisar` |
| :--- | :--- | :--- |
| **Bajo** | Cosmético puro: colores, textos, forma, copy, estilos estáticos o refactor interno ya cubierto por tests. | Sin `tester` obligatorio (edita `coordinador`, build + visual). En `/revisar` (opcional): pasada ligera + `verificar-cierre.mjs --no-tests` + suite completa. |
| **Medio** | **Cualquier cambio de feature, flujo o UX**, lógica nueva, APIs/integraciones, manejo de archivos o estado. | **Interrogatorio activo (5 lentes) + auditoría previa de Spec (`Lector Ingenuo`/`Saboteador`) + 2 pausas (Qué vs. Cómo → tests en llano) + *Cazador/Saboteador* + `tester` (ancla) + `trabajador` con tests del área + regresión local + `--verify-red`**. En `/revisar` *(Recomendada)*: 3 pasadas (`REVIEW.md`) + `verificar-cierre.mjs` + suite completa. |
| **Alto** | Auth, autorización, pagos, datos personales/sensibles, migraciones de BD o pivote de decisiones caras de la PRD. | **Interrogatorio activo (5 lentes) + auditoría fresca de Spec + 2 pausas + pasada adversarial completa (4 personas `ADV`) + *property-based*/mutación acotada + `tester` (ancla y VERDE) + regresión del área + `--verify-red`**. En `/revisar` *(Fuertemente recomendada)*: auditoría exhaustiva de seguridad con modelo cruzado + `verificar-cierre.mjs` + suite completa. |

## Reglas
1. **Ante duda, sube de nivel** (15 líneas en auth o pagos siempre es `Alto`).
2. **Confirmación asimétrica**: el `revisor` puede **subir** el nivel declarado, **nunca bajarlo**.
