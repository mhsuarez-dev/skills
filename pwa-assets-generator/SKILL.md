---
name: pwa-assets-generator
description: Generates, optimizes, and configures complete icon and branding suites for Progressive Web Apps (PWA) from a single source logo. Removes perimeter white backgrounds via flood-fill antialiasing, resizes into all standard web formats (favicon.ico, 16x16, 32x32, apple-touch 180x180, pwa-192, pwa-512, pwa-maskable with 12% safe padding, and 1200x630 Open Graph banner), and helps configure index.html and manifest.webmanifest. Use whenever the user asks to generate icons, create favicons, remove white logo background, create PWA app icons, generate Open Graph images, or prepare web app branding.
---

# PWA Assets & Branding Generator

Esta skill automatiza la creación, limpieza, optimización y configuración de toda la suite de iconos y metadatos sociales para Aplicaciones Web Progresivas (PWA) y sitios web modernos a partir de una única imagen de logotipo.

## Cuándo activar esta skill

- El usuario proporciona o sube un logo (`logo.png`, `icon.png`, etc.) y solicita usarlo como icono de la app, favicon, icono de instalación PWA o imagen Open Graph.
- El usuario pide eliminar el fondo blanco o esquinas blancas de un logo.
- El usuario quiere generar favicons, `apple-touch-icon`, `pwa-192x192.png`, `pwa-512x512.png` o `og-image.png`.
- El usuario necesita preparar los metadatos de `manifest.webmanifest` o `index.html`.

## Estructura de la Suite de Assets Generada

A partir de una imagen de entrada (idealmente de 512x512 a 1254x1254 o superior), la skill genera:

1. **`logo.png`**: Versión limpia en alta resolución con esquinas transparentes y antialiasing.
2. **`favicon.ico`**: Icono multirresolución para pestañas clásicas de navegador.
3. **`favicon-32x32.png` & `favicon-16x16.png`**: Favicons PNG para navegadores modernos y pantallas Retina.
4. **`apple-touch-icon.png` (180x180 px)**: Icono para la pantalla de inicio en iOS Safari.
5. **`pwa-192x192.png` & `pwa-512x512.png`**: Iconos estándar para instalación de PWA y splash screens.
6. **`pwa-maskable-512x512.png`**: Icono con margen de seguridad del 12% para Android Adaptive Icons.
7. **`og-image.png` (1200x630 px)**: Tarjeta de previsualización social (Open Graph / Twitter Card) con fondo oscuro `#09090b`, resplandor, logo centrado, tipografía clara y badges de características.

## Uso del Script Automatizado

El script de ejecución rápida reside en:
`scripts/generate_assets.ps1`

### Ejecución básica (detecta `public/logo.png` y guarda en `public/`):

```powershell
powershell -ExecutionPolicy Bypass -File .agents/skills/pwa-assets-generator/scripts/generate_assets.ps1 -InputLogo "public/logo.png" -OutputDir "public" -AppName "InstaStudio"
```

### Opciones y Parámetros:

- `-InputLogo`: Ruta al archivo de imagen original (por defecto `public/logo.png`).
- `-OutputDir`: Directorio de salida donde se guardarán los assets (por defecto `public`).
- `-AppName`: Nombre de la aplicación a renderizar en la tarjeta Open Graph (por defecto "InstaStudio").
- `-Tagline`: Subtítulo o descripción de la aplicación para el banner Open Graph.
- `-Tags`: Array de cadenas para las etiquetas inferiores en el banner (ej. `@("Formatos 1:1 • 4:5 • 9:16", "Motor Nano Banana 2")`).
- `-RemoveWhiteBg`: `$true` (por defecto) para eliminar fondos blancos exteriores con flood-fill y antialiasing.
- `-PaddingMaskable`: Porcentaje de padding para el icono maskable (por defecto `12`).

## Configuración en el Proyecto

### 1. En `index.html`:

```html
<!-- Favicon & PWA -->
<link rel="icon" type="image/x-icon" href="/favicon.ico" />
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
<link rel="manifest" href="/manifest.webmanifest" />

<!-- Open Graph & Social Cards -->
<meta property="og:title" content="[AppName] - [Descripción]" />
<meta property="og:description" content="[Descripción]" />
<meta property="og:type" content="website" />
<meta property="og:image" content="/og-image.png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:image" content="/og-image.png" />
```

### 2. En `manifest.webmanifest`:

```json
{
  "name": "InstaStudio - Editor de Plantillas de Instagram con IA",
  "short_name": "InstaStudio",
  "description": "Recreación, edición multimodal y composición asistida por IA de plantillas para Instagram en formatos 1:1, 4:5 y 9:16.",
  "start_url": "/",
  "display": "standalone",
  "background_color": "#09090b",
  "theme_color": "#09090b",
  "icons": [
    { "src": "/favicon-32x32.png", "sizes": "32x32", "type": "image/png" },
    { "src": "/pwa-192x192.png", "sizes": "192x192", "type": "image/png" },
    { "src": "/pwa-512x512.png", "sizes": "512x512", "type": "image/png" },
    { "src": "/pwa-maskable-512x512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable" }
  ]
}
```
