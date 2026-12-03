# Auditoría de Rastros de Generadores — `/arrancar` (Modo Inspección)

En **Modo Inspección**, ejecuta en solo lectura el script determinista:

```bash
node <ruta_scripts_arrancar>/audit-generators.mjs
```

- Detecta automáticamente rastros de Google AI Studio, Lovable, Bolt/StackBlitz, Replit, v0 y cachés `*.tsbuildinfo`, verifica referencias cruzadas e imprime la tabla clasificada:
  - **🟢 Seguro**: limpiable vía `/trabajar` (Directo).
  - **🟡 Revisar**: infraestructura/docs útiles; no limpiar en automático.
  - **🔴 No tocar**: integraciones/SDKs reales (`@google/genai`, Firebase, Auth).
- **Salida**: si devuelve `sin rastros detectados`, repórtalo en 1 línea. Si hay hallazgos, muestra la tabla, anota los 🟢 en `MEMORY.md` (`Siguiente paso`) y sugiere limpiarlos en `/trabajar`.
