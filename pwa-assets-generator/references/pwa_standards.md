# Especificaciones y Estándares de Assets PWA y Social

Guía de referencia rápida sobre dimensiones, formatos y etiquetas HTML recomendadas para aplicaciones web progresivas.

## 1. Iconos de la Aplicación (Favicon, Apple Touch, PWA)

| Archivo | Dimensiones | Formato | Propósito | Notas |
| :--- | :--- | :--- | :--- | :--- |
| `favicon.ico` | 16x16, 32x32, 48x48 | ICO | Pestañas de navegador clásicas | Retrocompatibilidad |
| `favicon-16x16.png` | 16x16 | PNG | Pestañas de baja densidad | Optimizado |
| `favicon-32x32.png` | 32x32 | PNG | Pestañas estándar y Retina | Nitidez en pantallas modernas |
| `apple-touch-icon.png` | 180x180 | PNG | Acceso directo en iOS Safari | Sin transparencia exterior en iOS |
| `pwa-192x192.png` | 192x192 | PNG | Pantalla de inicio Android | Estándar W3C |
| `pwa-512x512.png` | 512x512 | PNG | Splash screen al abrir la PWA | Alta resolución |
| `pwa-maskable-512x512.png`| 512x512 | PNG | Android Adaptive Icons | Margen de seguridad (10-20% padding) |

## 2. Iconos Maskable (Android Adaptive Icons)

Android 8.0+ recorta los iconos de las aplicaciones con diferentes formas (círculo, cuadrado redondeado, lágrima).
- **Zona segura:** Un círculo central del **80% del diámetro**.
- El **10-20% exterior** puede ser recortado por el sistema operativo.
- El script de la skill aplica por defecto un padding del 12% para asegurar que ningún elemento esencial del logo quede truncado.

## 3. Tarjeta Social Open Graph & Twitter Cards

- **Dimensiones estándar:** 1200 x 630 px (proporción 1.91:1).
- **Peso recomendado:** Menor a 300 KB para carga instantánea en WhatsApp, Twitter, LinkedIn y Facebook.
- **Contenido:** Logotipo con resplandor, nombre de la marca, subtítulo descriptivo y etiquetas destacadas sobre fondo `#09090b`.

## 4. Fragmento HTML para `index.html`

```html
<!-- Favicon & PWA -->
<link rel="icon" type="image/x-icon" href="/favicon.ico" />
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
<link rel="manifest" href="/manifest.webmanifest" />

<!-- Open Graph / Redes Sociales -->
<meta property="og:title" content="InstaStudio - Editor de Plantillas de Instagram con IA" />
<meta property="og:description" content="Recreación y edición multimodal de plantillas con IA." />
<meta property="og:type" content="website" />
<meta property="og:image" content="/og-image.png" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:image" content="/og-image.png" />
```
