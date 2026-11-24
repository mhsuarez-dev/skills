# Versionado Ligero — SemVer + Fase de Madurez

## 1. SemVer (`MAYOR.MENOR.PARCHE`)

- **PARCHE (`0.1.0 → 0.1.1`)**: correcciones internas sin nuevas funcionalidades ni rupturas.
- **MENOR (`0.1.0 → 0.2.0`)**: funcionalidades nuevas compatibles hacia atrás.
- **MAYOR (`1.0.0 → 2.0.0`)**: cambios incompatibles (ruptura de contrato o migración destructiva).
- **Serie `0.x`**: desarrollo inicial. **`1.0.0`**: solo tras superar el checklist de la **Puerta de 1.0** en `/revisar`.

## 2. Fases de Madurez

Formato opcional: `0.1.0-beta`, `1.0.0-alpha.1`, `1.0.0-rc.1`; `estable` no lleva sufijo (`1.0.0`).
- `pre-alfa` (esqueleto/prototipo) → `alfa` (pruebas internas) → `beta` (alcance completo con probadores) → `RC` (candidata final) → `estable`.

## 3. Reglas Operativas en la Suite

1. **Fuente autoritativa**: el encabezado de `docs/PRD.md` manda sobre versión/fase; `MEMORY.md` mantiene el espejo.
2. **Acumulación en `/trabajar`**: no cambiar versión en cada bloque; clasificar en `Cambios sin publicar` de `MEMORY.md` (`ruptura` / `feature` / `arreglo` / `sin efecto visible`).
3. **Cálculo de salto al cerrar hito**: `ruptura` → MAYOR · `feature` → MENOR · `arreglo` → PARCHE · `sin efecto visible` → sin salto.
4. **Cierre ágil (herramienta nativa si hay varias opciones)**:
   - Explicar el salto SemVer propuesto en 2–3 líneas junto al reporte de cierre y consultar aprobación del hito y `push` (herramienta nativa de preguntas según [reglas.md](./reglas.md) § 1).
   - Si aprueba el hito: actualizar `docs/PRD.md` y `MEMORY.md`, vaciar `Cambios sin publicar`, crear commit documental (`chore(release): hito <nombre> vX.Y.Z`) vía `git-identidad.mjs --commit`, etiquetar (`git tag vX.Y.Z`) y ejecutar un único `git-identidad.mjs --push --follow-tags`.
   - Si difiere: registrar en `MEMORY.md` (§ Hitos diferidos).
