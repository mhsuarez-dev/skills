# skills (`beta v0.1.0`)

Monorepo agnóstico de plataforma compatible con **`skills.sh` (`npx skills add`)** y el estándar abierto **Agent Skills (`agentskills.io`)** para Antigravity, Claude Code, OpenCode, Codex y entornos compatibles.

## Instalación Rápida (`skills.sh`)

```bash
# Instalar SOLO la suite completa ai-dev (las 6 skills juntas, sin PWA)
npx skills add mhsuarez-dev/skills/skills/ai-dev

# Instalar una skill individual (ej. PWA Assets Generator o YouTube Analyzer)
npx skills add mhsuarez-dev/skills@pwa-assets-generator
npx skills add mhsuarez-dev/skills@youtube-analyzer

# Listar o instalar todo el monorepo (las 8 skills)
npx skills add mhsuarez-dev/skills
```

## Contenido del Monorepo

| Ruta | Tipo | Descripción | Docs |
| :--- | :--- | :--- | :--- |
| [`skills/ai-dev/`](./skills/ai-dev/) | Suite (6 skills · `0.1.0-beta`) | Desarrollo ágil AI-Native (`/arrancar`, `/esqueleto`, `/trabajar`, `/revisar`, `/estado`, `/marca`) con arnés determinista, selección de modelos por rol y Micro-Tutor conciso. | [skills/ai-dev/README.md](./skills/ai-dev/README.md) |
| [`skills/pwa-assets-generator/`](./skills/pwa-assets-generator/) | Skill individual | Limpieza de fondo blanco en logos y generación completa de iconos PWA, favicons y banner Open Graph (`1200x630`). | [SKILL.md](./skills/pwa-assets-generator/SKILL.md) |
| [`skills/youtube-analyzer/`](./skills/youtube-analyzer/) | Skill individual | Transcripción literal completa de YouTube (+ texto en pantalla) vía `gemini-api` CLI con la API key personal de cada usuario, lista para analizar con cualquier modelo. | [SKILL.md](./skills/youtube-analyzer/SKILL.md) |
| [`evals/`](./evals/) | Validación y regresión | Suite de evals estáticas, pruebas unitarias del arnés (`guard-pretool.mjs`, `verificar-cierre`) y escenarios conductuales. | [check-suite.ps1](./evals/check-suite.ps1) |

## Estructura

```text
skills/
├── README.md
├── V2.md
├── evals/
│   ├── check-suite.ps1
│   └── suite-evals.json
└── skills/
    ├── ai-dev/
    │   ├── README.md
    │   ├── arrancar/
    │   ├── esqueleto/
    │   ├── estado/
    │   ├── marca/
    │   ├── revisar/
    │   └── trabajar/
    ├── pwa-assets-generator/
    └── youtube-analyzer/
```

## Verificación del Repositorio (Solo para Contribuidores)

> Quien instala las skills con `npx skills add` **no necesita configurar nada de esta sección**.

**Prerrequisitos locales / VM**:
- **Node.js `>= 20`** (único requisito obligatorio: ejecuta `npx skills add`, `guard-pretool.mjs` y `evals/check-suite.mjs`).
- **PowerShell (`pwsh` / `powershell`)** *(opcional en Linux/macOS)*: incluido en Windows; necesario solo si quieres correr `evals/check-suite.ps1` o la prueba de integración de `verificar-cierre.ps1`.
- **Devcontainer / Codespaces**: el repo incluye [`.devcontainer/devcontainer.json`](./.devcontainer/devcontainer.json) con Node 22, `pwsh` y hooks listos al abrir.

**Capas de validación**:
1. **Agente (`AGENTS.md`)** *(automático)*: instruye a cualquier agente a ejecutar las evals antes de cerrar cambios en `skills/`.
2. **Hook local (`.githooks/pre-commit`)** *(opcional)*: añade freno instantáneo antes del `git commit` al clonar el repo ejecutando una vez `git config core.hooksPath .githooks` (usa `pwsh`/`powershell` o cae automáticamente a `node evals/check-suite.mjs`).
3. **CI remoto (`.github/workflows/validate-skills.yml`)** *(automático)*: corre `check-suite.ps1` y `npx skills add --list` en cada push/PR en GitHub.

```bash
# Cualquier sistema operativo (solo Node.js >= 20)
node evals/check-suite.mjs

# Linux / macOS / VM (pwsh)
pwsh -NoProfile -ExecutionPolicy Bypass -File evals/check-suite.ps1

# Windows (powershell)
powershell -ExecutionPolicy Bypass -File evals/check-suite.ps1
```
