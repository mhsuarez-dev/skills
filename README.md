# skills (`beta v0.2.0`)

Monorepo agnóstico de plataforma compatible con **`skills.sh` (`npx skills add`)** y el estándar abierto **Agent Skills (`agentskills.io`)** para Antigravity, Claude Code, OpenCode, Codex y entornos compatibles.

## Instalación Rápida (`skills.sh`)

```bash
# Instalar SOLO la suite completa ai-dev (las 4 skills juntas, sin PWA ni YouTube)
npx skills add mhsuarez-dev/skills/skills/ai-dev

# Instalar una skill individual (ej. PWA Assets Generator o YouTube Analyzer)
npx skills add mhsuarez-dev/skills@pwa-assets-generator
npx skills add mhsuarez-dev/skills@youtube-analyzer

# Listar o instalar todo el monorepo (las 6 skills)
npx skills add mhsuarez-dev/skills
```

## Contenido del Monorepo

| Ruta | Tipo | Descripción | Docs |
| :--- | :--- | :--- | :--- |
| [`skills/ai-dev/`](./skills/ai-dev/) | Suite (4 skills · `0.2.0-beta`) | Desarrollo ágil AI-Native Lean Core (`/arrancar`, `/trabajar`, `/revisar`, `/marca`): 3 carriles adaptativos (`Directo`/`Guiado`/`Blindado`), `tasks/<slug>.md`, tests en multi-select explicados en llano, arnés determinista `.mjs` y 3 subagentes (`tester`, `trabajador`, `revisor`) con aislamiento Fase A/B. | [skills/ai-dev/README.md](./skills/ai-dev/README.md) |
| [`skills/pwa-assets-generator/`](./skills/pwa-assets-generator/) | Skill individual | Limpieza de fondo blanco en logos y generación completa de iconos PWA, favicons y banner Open Graph (`1200x630`). | [SKILL.md](./skills/pwa-assets-generator/SKILL.md) |
| [`skills/youtube-analyzer/`](./skills/youtube-analyzer/) | Skill individual | Transcripción literal completa de YouTube (+ texto en pantalla) vía `gemini-api` CLI con la API key personal de cada usuario, lista para analizar con cualquier modelo. | [SKILL.md](./skills/youtube-analyzer/SKILL.md) |
| [`evals/`](./evals/) | Validación y regresión | Suite unificada en Node.js de evals estáticas, tests adversariales del arnés (`guard-pretool.mjs`, `git-identidad.mjs`, `verificar-cierre.mjs`) y escenarios conductuales. | [check-suite.mjs](./evals/check-suite.mjs) |

## Estructura

```text
skills/
├── README.md
├── V2.md
├── evals/
│   ├── check-suite.mjs
│   └── suite-evals.json
└── skills/
    ├── ai-dev/
    │   ├── README.md
    │   ├── arrancar/
    │   ├── marca/
    │   ├── revisar/
    │   └── trabajar/
    ├── pwa-assets-generator/
    └── youtube-analyzer/
```

## Verificación del Repositorio (Solo para Contribuidores)

> Quien instala las skills con `npx skills add` **no necesita configurar nada de esta sección**.

**Prerrequisito único**:
- **Node.js `>= 20`** (Windows, macOS y Linux): ejecuta `npx skills add`, todo el arnés determinista (`.mjs`) y `evals/check-suite.mjs`.
- **Devcontainer / Codespaces**: el repo incluye [`.devcontainer/devcontainer.json`](./.devcontainer/devcontainer.json) con Node 22 y hooks listos al abrir.

**Capas de validación**:
1. **Agente (`AGENTS.md`)** *(automático)*: instruye a cualquier agente a ejecutar `node evals/check-suite.mjs` antes de cerrar cambios en `skills/`.
2. **Hook local (`.githooks/pre-commit`)** *(opcional)*: añade freno instantáneo antes del `git commit` ejecutando una vez `git config core.hooksPath .githooks`.
3. **CI remoto (`.github/workflows/validate-skills.yml`)** *(automático)*: corre `node evals/check-suite.mjs` y `npx skills add --list` en Ubuntu y Windows en cada push/PR.

```bash
# Cualquier sistema operativo (Windows, macOS, Linux)
node evals/check-suite.mjs
```
