# Matriz de Riesgo — `/revisar`

El nivel de riesgo lo define **qué toca el cambio** (impacto potencial), nunca la cantidad de líneas. En todo cierre de `/trabajar` es obligatorio justificar el riesgo y sugerir `/revisar`; ejecutarla lo decide el usuario.

| Nivel | Qué tipo de cambios incluye | Testing en `/trabajar` y profundidad en `/revisar` |
| :--- | :--- | :--- |
| **Bajo** | Cosmético puro: colores, textos, forma, copy, estilos estáticos o refactor interno ya cubierto por tests. | Sin `tester` obligatorio (edita `coordinador`, build + visual). En `/revisar` (opcional): pasada ligera + `verificar-cierre.mjs --no-tests` + suite completa. |
| **Medio** | **Cualquier cambio de feature, flujo o UX**, lógica nueva, APIs/integraciones, manejo de archivos o estado. | **≥ 4 preguntas previas (`intent.md`) + auditoría de `spec.md` (`Lector Ingenuo`/`Saboteador`) + 3 pausas ligeras (Spec → Plan → 4–6 tests clave por método en widget) + `tester` (ancla) + `trabajador` con tests del área + regresión local + `--verify-red` en Etapa 4**. En `/revisar` *(Recomendada)*: 3 pasadas (`REVIEW.md`) + `verificar-cierre.mjs` + suite completa. |
| **Alto** | Auth, autorización, pagos, datos personales/sensibles, migraciones de BD o pivote de decisiones caras de la PRD. | **≥ 4 preguntas previas (`intent.md`) + auditoría fresca de `spec.md` + 3 pausas ligeras (Spec → Plan → 5–8 tests clave por método con 4 personas `ADV`) + *property-based*/mutación acotada + `tester` (ancla y VERDE) + regresión del área + `--verify-red` en Etapa 4**. En `/revisar` *(Fuertemente recomendada)*: auditoría exhaustiva de seguridad con modelo cruzado + `verificar-cierre.mjs` + suite completa. |

## Reglas
1. **Ante duda, sube de nivel** (15 líneas en auth o pagos siempre es `Alto`).
2. **Confirmación asimétrica**: el `revisor` puede **subir** el nivel declarado, **nunca bajarlo**.
