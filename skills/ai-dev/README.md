# Suite `ai-dev` (`0.1.0-beta`) — Desarrollo Ágil AI-Native

Suite agnóstica de plataforma (Antigravity, Claude Code, OpenCode, Codex) diseñada para **menos ceremonia, menos tokens, mayor velocidad, seguridad determinista y aprendizaje real** sin murallas de texto.

## Instalación en 1 Comando (`skills.sh`)

```bash
npx skills add mhsuarez-dev/skills/skills/ai-dev
```

*(No requiere copiar archivos manuales: la memoria global `~/.ai-dev/APRENDIZAJES.md` se auto-crea desde plantilla embebida y los scripts del arnés viajan dentro de `trabajar/scripts/` y `esqueleto/assets/harness/`).*

## Principios Clave

- **Base macro en `/arrancar`, `Intent → Spec → Plan` en `/trabajar`**: `docs/PRD.md` mantiene la base estratégica del proyecto; cada funcionalidad entra por su *Intent* (el *para qué*, sin recetar solución) y la IA deriva un plan compacto (`tasks/<feature>.md` ≤ 45 líneas, bloques ≤ 5 pasos).
- **Seguridad determinista (*Harness Engineering*)**: `guard-pretool.mjs` (`PreToolUse`) bloquea leer/editar `.env*`, comandos destructivos y editar tests mientras el `trabajador` itera; `verificar-cierre.ps1/.sh` valida `G1–G4` en un solo comando.
- **Testing en toda feature, flujo o UX + *Feedback Loop* rápido**: los cambios cosméticos van por Ruta Directa; toda feature/flujo/UX lleva `tester` (commit ancla + ROJO) → `trabajador` itera corriendo tests con edición de tests bloqueada por hook → `tester` certifica VERDE.
- **Agentes persistentes con selección de modelos por rol**: `/arrancar` explora los modelos disponibles de tu plataforma, recomienda asignación por rol (con **modelo cruzado** sugerido para `revisor`) e instancia los archivos nativos del entorno.
- **Micro-Tutor sin fatiga**: máx. 3–4 líneas antes de decidir (*Qué es · Por qué importa · Recomendación*), cápsula al cierre ≤ 150 palabras + 3 recursos para profundizar solo ante conceptos nuevos.
- **Preguntas sin fricción**: 1–2 decisiones directo en chat; ≥ 3 decisiones o selección múltiple ≥ 3 ítems en 2 turnos (con degradación a lista numerada si el entorno no tiene widget).

## Mapa de Skills

| Skill | Propósito | Entregables |
| :--- | :--- | :--- |
| `/arrancar` | Entrevista macro (o **Modo Inspección**), selección de modelos por rol y agentes persistentes. | `docs/PRD.md`, `AGENTS.md` (< 1 pág.), `MEMORY.md`, 5 agentes nativos |
| `/esqueleto` | Elección puntuada de stack + proyecto base verificado + instalación opcional del arnés. | Base funcionando, runner de tests, hooks/`verificar-cierre`, `REVIEW.md` |
| `/trabajar` | Flujo diario `Intent → Spec → Plan` + bucle verificado (`tester` + `trabajador` protegido) + cierre `G1–G4`. | Código probado, `tasks/<feature>.md`, Micro-Tutor |
| `/revisar` | Auditoría con contexto limpio y modelo cruzado (`REVIEW.md`: 3 pasadas, `🔴🟡🟢`, ≤ 5 Nits) + cierre de hito/1.0. | Veredicto fundamentado + SemVer/tag |
| `/estado` | Foto ejecutiva en solo lectura (vía `explorador`) en 5 bloques. | Reporte breve de estado y siguiente paso |
| `/marca` | Identidad visual a demanda sin tocar código de la app. | `docs/MARCA.md` + activos en `docs/marca/` |
