# Matriz de Riesgo y Carriles — `/trabajar` y `/revisar`

El riesgo depende de **qué toca el cambio**, no del tamaño del diff. Ante duda, sube de nivel; el `revisor` puede **subir** el riesgo, nunca bajarlo.

| Nivel | Qué incluye | Flujo en `/trabajar` | Perfil y profundidad en `/revisar` |
| :--- | :--- | :--- | :--- |
| **Bajo (`Directo`)** | Cosmético puro (color, copy, CSS estático) o refactor menor ya cubierto. | Sin `tasks/` ni `tester`; edita `coordinador` (`Rápido`), build + visual + `verificar-cierre.mjs --no-tests`. | Opcional (`Rápido`): `revisar-bundle.mjs` + suite completa. |
| **Rápido (`Medio-Bajo`)** | Feature acotada o bugfix claro en **≤ 3 archivos**, sin auth, pagos, PII ni cambios de BD. | **1 sola pausa consolidada** (preguntas clave si hay huecos + `init-feature.mjs` mini-spec/plan + 2–3 tests en 1 modal) → `tester` ancla ROJO → `trabajador` (`Rápido`) + lock → `verificar-cierre.mjs --verify-red`. | Opcional/ligero (`Rápido`): `revisar-bundle.mjs` + 3 pasadas. |
| **Medio** | Feature multi-módulo, flujo UX nuevo, APIs o estado compartido. | Preguntas previas → **3 pausas compactas** (`Spec` → `Plan` → **1 modal** con 4–6 tests) → `tester` + lock + `trabajador` (`Rápido`) → `verificar-cierre.mjs --verify-red`. | Recomendada (**`Rápido`**): `revisar-bundle.mjs` + 3 pasadas `REVIEW.md`. |
| **Alto** | Auth, permisos, pagos, PII/datos sensibles, migraciones BD o pivote caro. | Preguntas + auditoría fresca `spec.md` (`Frontera`) → **3 pausas** (5–8 tests `ADV`) → `tester` certifica ROJO/VERDE + `verificar-cierre.mjs --verify-red`. | Fuertemente recomendada (**`Frontera` / cruzado**): auditoría exhaustiva + suite completa. |
