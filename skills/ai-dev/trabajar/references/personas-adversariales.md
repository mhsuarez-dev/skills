# Personas Adversariales — `/trabajar`

Objetivo: detectar fallos antes de programar, **sin inflar tests ni lanzar subagentes innecesarios**:
- **Riesgo `Rápido` / `Medio`**: el propio `coordinador` aplica en línea el checklist de **Lector Ingenuo** + **Saboteador** sobre `spec.md`, y luego **Cazador de Bordes** + **Saboteador** al proponer los tests (**0 subagentes extra**).
- **Riesgo `Alto`**: delega en subagente de solo lectura con contexto limpio (modelo `revisor` `Frontera` de `AGENTS.md`, recibiendo solo `spec.md`/`plan.md` sin historial) usando las **4 personas**.

## Las 4 Personas
1. **Cazador de Bordes** *(Rápido/Medio/Alto)*: vacíos, nulos, cero, duplicados, doble envío, `mín-1 / mín / máx / máx+1`.
2. **Saboteador de Supuestos** *(Rápido/Medio/Alto)*: timeout, red caída, dato malformado, reintento, fallo a mitad.
3. **Usuario Hostil** *(Alto)*: inyección, sin auth, rol indebido, acceso ajeno, tamaños extremos.
4. **Lector Ingenuo** *(auditoría de Spec)*: criterios ambiguos o transiciones sin prohibir explícitamente.

**Salida compacta**: `ADV-<persona>-<n>` · criterio atacado · condición hostil · fallo real que evita (agrupar variantes en 1 test parametrizado).
