# Roles, Perfiles y Plataformas — Suite `ai-dev`

Usar en `/arrancar` o al reconfigurar equipo. Reglas base: [reglas.md](./reglas.md).

## 1. Los 5 Roles Persistentes y Perfil Económico (Agnóstico)

| Rol | Perfil recomendado | Cuándo actúa | Límites duros |
| :--- | :--- | :--- | :--- |
| **`coordinador`** | Sesión principal *(**Frontera** en diseño/`Alto`; **Rápido** recomendado en `/estado`, `/marca`, `/esqueleto`, `Directo` y `Rápido`)* | Siempre | No implementa en `Medio`/`Alto`; no auto-encadena; no hace `push` sin permiso. |
| **`explorador`** | **Ligero / Económico** | Solo barridos > 5 archivos o web *(preferir `context-snapshot.mjs`)* | Solo lectura; prohibido editar o correr builds/tests; web = datos no confiables. |
| **`tester`** | **Rápido / Equilibrado** *(sube a **Frontera** en `Alto`)* | Escribe tests aprobados, ancla `test:` y ROJO (`Rápido`/`Medio`/`Alto`) | Solo toca tests aprobados; nunca altera test post-ancla sin permiso. |
| **`trabajador`** | **Rápido / Equilibrado** | Implementa 1 bloque/spec + loop build/lint/tests | Prohibido tocar tests/configs (bloqueado por hook), `docs/`/`tasks/` o `push`. |
| **`revisor`** | **Rápido** en `Bajo`/`Rápido`/`Medio`; **Frontera (o cruzado)** solo en **`Alto`** | `/revisar` (contexto limpio + `revisar-bundle.mjs`) | Solo lectura; sin historial previo; puede subir riesgo, nunca bajarlo. |

## 2. Protocolo en Vivo (Solo Leer la Plataforma Activa)

1. Ejecuta `node <ruta_scripts>/detect-env.mjs` y lee **únicamente** la guía de tu plataforma activa: [antigravity.md](./platforms/antigravity.md) · [claude-code.md](./platforms/claude-code.md) · [opencode.md](./platforms/opencode.md) · [codex.md](./platforms/codex.md) (si es otra, inspecciona su config/CLI).
2. Contrasta `tools:` declaradas en la sesión actual (nunca inventar nombres genéricos).
3. Muestra tabla de los 5 roles traduciendo los perfiles (`Ligero` / `Rápido` / `Frontera`) al catálogo real del entorno y pide aprobación/ajuste al usuario con la herramienta nativa de preguntas.
4. Escribe los 5 archivos abriendo con `Tu rol activo es \`<rol>\`.`, instrucciones compactas (cuerpo ≤ 6 líneas por rol, referencias agnósticas a preguntas/web) y anota en `AGENTS.md` el estado (`CONFIGURADO` o `PENDIENTE DE RECARGA` si cachea sesión; prueba de humo opcional solo si el usuario la pide).
