# Propuesta y Aprobación Interactiva de Tests — `/trabajar` (Pausa 3)

Objetivo: evitar fatiga por listas gigantes de 10–12 tests y dar al usuario **control real sobre cómo y qué tan profundo probar** cada comportamiento antes de invocar al `tester`.

## 1. Presupuesto de Foco (Sin Relleno)

- **Riesgo Medio**: priorizar **4–6 tests clave** de alto valor (base + bordes/fallos críticos).
- **Riesgo Alto**: priorizar **5–8 tests clave** (incluyendo casos `ADV` esenciales de seguridad/permisos/fallos).
- **Regla anti-inflación**: agrupar variaciones triviales en un mismo test parametrizado y descartar casos que no detectan un fallo real. Si surgen candidatos extra de bajo impacto, mencionarlos en 1 línea como opcionales fuera del foco principal.

## 2. Formato en Chat antes del Widget (Claro y Compacto)

Antes de abrir el widget nativo, presenta una lista ultra-compacta (1–2 líneas por test) en lenguaje cotidiano:
- **`T1` (`C1`) — Qué protege**: escenario real en 1 frase clara + fallo concreto que evita *(traducir cualquier término técnico en 1 frase; marcar `[ADV]` si proviene de pasada adversarial)*.
- **Opciones de enfoque**: mencionar brevemente la diferencia práctica si hace falta, nunca dentro del botón del widget.

## 3. Widget Nativo por Test con Métodos Alternativos

Lanza la herramienta nativa ([reglas.md](./reglas.md) § 1) en **tandas de 3–4 preguntas** (1 pregunta individual por test). Con 4–6 tests, el flujo completo toma solo **1 o 2 modales breves**. *(Si el entorno no soporta múltiples preguntas por llamada, preguntar en tandas de 1–2 o lista numerada compacta).*

Cada pregunta sigue esta estructura estricta (opciones **≤ 6–8 palabras / ~45–50 caracteres** para que jamás se recorten):

- **Pregunta**: `T1 (C1): ¿Cómo probamos <escenario corto>?`
- **Opciones (2–3 métodos reales + 2 salidas claras)**:
  1. `(Recomendada) <Método A corto>` *(ej. `Integración: bloquea 2º envío`)*
  2. `<Método B distinto>` *(ej. `Unitario: solo estado del botón`)*
  3. `<Método C opcional>` *(ej. `E2E navegador: 2 clics reales`)*
  4. `Explicar utilidad y diferencias`
  5. `Omitir este test`

*(El campo de respuesta libre nativo del widget cubre ajustes puntuales sin tener que redactar párrafos largos).*

### Ejemplos de Variación Útil en Opciones
- **Profundidad**: *Unitario rápido* vs. *Integración con estado real* vs. *E2E navegador*.
- **Alcance del borde**: *Solo caso feliz + vacío* vs. *Los 4 límites exactos (`mín/máx`)* vs. *Property-based*.
- **Simulación de fallos**: *Mock de error de red* vs. *Timeout + reintento real*.
- **UI**: *Render y estado DOM* vs. *Flujo interactivo + 0 errores consola*.

## 4. Ciclo de Aclaración (Sin Repetir lo Ya Aprobado)

1. Si el usuario elige **`Explicar utilidad y diferencias`** en uno o más tests:
   - Explica en lenguaje llano (2–3 líneas por test pedido): qué fallo real evita cada opción, cuánto cuesta y si realmente vale la pena.
   - Re-lanza el widget **únicamente para esos tests pendientes** (nunca volver a preguntar los ya decididos).
2. Al cerrar todas las preguntas:
   - Registra solo los tests y métodos aprobados en `tasks/<feature>/plan.md` (tabla `G4`).
   - Invoca al `tester` con la lista exacta aprobada. **Prohibido** añadir tests no aprobados o alterar el método elegido.
