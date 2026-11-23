# skills-mhsuarez-dev

Monorepo personal de skills y suites agnósticas de plataforma para agentes de IA.

## Contenido del Monorepo

| Carpeta | Tipo | Descripción | Documentación |
| :------ | :--- | :---------- | :------------ |
| [`ai-dev/`](./ai-dev/) | Suite (6 skills) | Suite **SKILLS-AI-DEV** para desarrollo ágil con agentes de IA (`/arrancar`, `/esqueleto`, `/trabajar`, `/revisar`, `/estado`, `/marca`), memoria global (`APRENDIZAJES.md`) y hoja de ruta (`V2.md`). | [ai-dev/README.md](./ai-dev/README.md) |
| [`pwa-assets-generator/`](./pwa-assets-generator/) | Skill individual | Automatiza la limpieza de fondo blanco en logos y la generación de la suite completa de iconos PWA, favicons (`favicon.ico`, `16x16`, `32x32`, `apple-touch-icon`, `pwa-192`, `pwa-512`, `pwa-maskable`) y banner Open Graph (`1200x630`). | [pwa-assets-generator/SKILL.md](./pwa-assets-generator/SKILL.md) |

## Estructura

```text
skills-mhsuarez-dev/
├── README.md
├── ai-dev/
│   ├── README.md
│   ├── APRENDIZAJES.md
│   ├── V2.md
│   ├── arrancar/
│   ├── esqueleto/
│   ├── estado/
│   ├── marca/
│   ├── revisar/
│   └── trabajar/
└── pwa-assets-generator/
    ├── SKILL.md
    ├── references/
    │   └── pwa_standards.md
    └── scripts/
        └── generate_assets.ps1
```

## Instalación

### Suite `ai-dev`

1. Copiar las carpetas `arrancar/`, `esqueleto/`, `trabajar/`, `revisar/`, `estado/` y `marca/` desde `ai-dev/` al directorio de skills de tu entorno agéntico.
2. Copiar `ai-dev/APRENDIZAJES.md` en la raíz del directorio de skills (`<suite_root>/APRENDIZAJES.md`), junto a las carpetas de las skills.
3. Conservar intactas las subcarpetas `references/` y `templates/` dentro de cada skill.

### Skill `pwa-assets-generator`

1. Copiar la carpeta `pwa-assets-generator/` completa (incluyendo `references/` y `scripts/`) al directorio de skills de tu entorno agéntico.
