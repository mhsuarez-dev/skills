# REVIEW.md — Política de Revisión del Repositorio

## Pasadas (etiquetar cada hallazgo)

- **`[Bugs]`**: errores lógicos, casos borde rotos, regresiones sutiles, fallos de red/estados vacíos.
- **`[Seguridad]`**: inyección, huecos de auth/autorización, secretos expuestos, PII en logs o errores.
- **`[Cumplimiento]`**: el diff coincide con el Intent, Spec/Plan (`tasks/<feature>.md`) y convenciones de `AGENTS.md`.

## Severidad (Semáforo)

- **`🔴 Bloqueante`**: rompe comportamiento, fuga de datos o viola política/seguridad.
- **`🟡 Atención`**: debilidad de robustez, test permisivo/insuficiente o deuda relevante.
- **`🟢 Nit`**: estilo, formato o naming.

## Tope de Ruido y Exclusiones

- Reportar **máximo 5 Nits** por revisión; resumir el resto como conteo.
- **No reportar**: archivos generados (`dist/`, `build/`, lockfiles, código autogenerado) ni reglas que ya valide el linter o CI.
- Si una falla aparece por **2ª vez**, sugerir añadir la regla en 1 línea a `AGENTS.md`.
