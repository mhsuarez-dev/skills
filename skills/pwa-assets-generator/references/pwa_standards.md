# Especificaciones y Estándares de Assets PWA y Social

Guía de referencia sobre dimensiones, formatos y fragmentos de configuración para PWA y Open Graph.

## 1. Iconos Generados

| Archivo | Dimensiones | Propósito | Notas |
| :--- | :--- | :--- | :--- |
| `favicon.ico` | 16x16, 32x32, 48x48 | Pestañas clásicas | Multirresolución |
| `favicon-16x16.png` / `32x32.png` | 16x16 / 32x32 | Navegadores modernos | PNG optimizado |
| `apple-touch-icon.png` | 180x180 | iOS Safari | Sin transparencia exterior |
| `pwa-192x192.png` / `512x512.png` | 192x192 / 512x512 | Instalación y splash PWA | Estándar W3C |
| `pwa-maskable-512x512.png` | 512x512 | Android Adaptive Icons | Zona segura central 80% (~12% padding) |
| `og-image.png` | 1200x630 | Open Graph / Twitter Card | Fondo oscuro `#09090b`, < 300 KB |

## 2. Fragmento para `index.html`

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

## 3. Plantilla para `manifest.webmanifest`

```json
{
  "name": "[AppName]",
  "short_name": "[ShortName]",
  "description": "[Descripción]",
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
