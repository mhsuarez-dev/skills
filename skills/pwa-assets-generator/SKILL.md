---
name: pwa-assets-generator
description: Generates PWA icons, favicons (16/32/180/192/512/maskable), Open Graph banner (1200x630), removes white logo backgrounds, and configures index.html and manifest.webmanifest from a single logo.
---

# PWA Assets & Branding Generator

Automatiza la limpieza y generación de iconos PWA, favicons y tarjeta Open Graph (`1200x630`) desde un logo fuente (`512x512+`).

## Ejecución del Script (Windows / PowerShell)

```powershell
powershell -ExecutionPolicy Bypass -File "<ruta_skill>/scripts/generate_assets.ps1" `
  -InputLogo "public/logo.png" -OutputDir "public" -AppName "[AppName]"
```

**Parámetros principales**:
- `-InputLogo` (def. `public/logo.png`) · `-OutputDir` (def. `public`)
- `-AppName` · `-Tagline` · `-Tags @("...", "...")`
- `-RemoveWhiteBg $true` (flood-fill + antialiasing perimetral) · `-PaddingMaskable 12`

**Salida**: `logo.png` (fondo transparente), `favicon.ico`, `favicon-{16x16,32x32}.png`, `apple-touch-icon.png` (180), `pwa-{192x192,512x512,maskable-512x512}.png` y `og-image.png` (1200x630).

## Configuración HTML y Manifest

Para integrar los `<meta>`/`<link>` en `index.html` y el archivo `manifest.webmanifest`, lee [references/pwa_standards.md](./references/pwa_standards.md) únicamente cuando vayas a editar esos archivos.
