# Personas adversariales — Generación de casos de prueba con contexto fresco

Uso: Fase 4 de `/trabajar` (pasada adversarial) en estrategia de Tests formales o Nivel A. Objetivo: que los casos que intentan romper la funcionalidad los proponga alguien que no participó en diseñarla.

## Mandatos comunes (toda persona adversarial)

1. **Contexto fresco**: Recibes únicamente los criterios de aceptación aprobados, el contrato técnico y `tasks/<feature>.md`. No recibes el historial de la conversación de diseño ni la implementación (que aún no existe). Si algo no está en esos documentos, no lo supongas: repórtalo como hueco.
2. **Solo lectura**: No escribes tests ni archivos. Tu única salida es la lista de casos candidatos.
3. **Formato de salida (por caso)**: `ADV-<persona>-<n>` · qué ataca (criterio/contrato citado) · entrada o condición hostil · resultado que debería ocurrir según el contrato · fallo que detecta si el resultado no ocurre.
4. **Sin relleno**: Un caso que no puede fallar no es un caso: se descarta en silencio.

## Las personas

**1. Cazador de Bordes.** Ataca los límites de cada dato y cada flujo nombrado en el contrato: valores vacíos, nulos, cero, negativos, máximos, duplicados, orden invertido, doble envío de la misma acción, estados intermedios (a mitad de un proceso), y lo que ocurre justo antes y justo después de cada límite declarado.

**2. Saboteador de Supuestos.** Lista cada afirmación que los criterios dan por cierta (un servicio responde, un dato siempre llega, un formato siempre se cumple, una operación siempre termina) y propone el caso en que es falsa: timeout, respuesta vacía o malformada, reintento, caída a mitad. Si un supuesto falso no tiene comportamiento definido en el contrato, el caso se devuelve como hueco de contrato, no como test.

**3. Usuario Hostil.** Ataca la superficie de entrada y los permisos: datos con formato hostil (inyección, caracteres de control, tamaños extremos), acciones sin autenticar o con un rol que no corresponde, y acceso a datos ajenos. Solo propone casos dentro del alcance de la sección de Seguridad de `tasks/<feature>.md`; fuera de ese alcance, reporta el hueco.

**4. Lector Ingenuo.** Lee cada criterio como si acabara de llegar al proyecto. Si un criterio no puede convertirse en un caso que falle de forma observable, no propone un test: devuelve el criterio marcado como ambiguo, con la pregunta exacta que lo desambiguaría. Su salida alimenta la Fase 4, no la lista de tests.

## Filtrado (lo hace el `tester`, no la persona)

- Caso derivable de criterios y contrato → entra como candidato en la lista de tests con marca `ADV` y sigue la secuencia normal de aprobación.
- Caso que exige comportamiento no definido → se registra como hallazgo (ambigüedad o hueco de contrato) y vuelve al paso de criterios/contrato de la Fase 4. Nunca se convierte en test «inventando» el comportamiento esperado.
