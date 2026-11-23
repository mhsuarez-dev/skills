param(
    [string]$InputLogo = "public/logo.png",
    [string]$OutputDir = "public",
    [string]$AppName = "InstaStudio",
    [string]$Tagline = "Crea, recrea y edita plantillas para Instagram con máxima fidelidad de diseño.",
    [string]$BadgeText = "EDITOR DE IMÁGENES CON IA",
    [string[]]$Tags = @("Formatos 1:1 • 4:5 • 9:16", "Exportación en PNG, JPG, WebP"),
    [switch]$RemoveWhiteBg = $true,
    [int]$PaddingMaskable = 12
)

$ErrorActionPreference = "Stop"

$csharpCode = @"
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Drawing.Drawing2D;
using System.Drawing.Text;
using System.IO;
using System.Collections.Generic;

public class PwaAssetGenerator {
    public static void RemoveOuterWhiteBackground(string inputPath, string outputPath) {
        using (Bitmap raw = new Bitmap(inputPath)) {
            int width = raw.Width;
            int height = raw.Height;

            using (Bitmap bmp = new Bitmap(width, height, PixelFormat.Format32bppArgb)) {
                using (Graphics g = Graphics.FromImage(bmp)) {
                    g.DrawImage(raw, 0, 0, width, height);
                }

                BitmapData data = bmp.LockBits(
                    new Rectangle(0, 0, width, height),
                    ImageLockMode.ReadWrite,
                    PixelFormat.Format32bppArgb
                );

                int stride = data.Stride;
                byte[] bytes = new byte[stride * height];
                System.Runtime.InteropServices.Marshal.Copy(data.Scan0, bytes, 0, bytes.Length);

                bool[,] visited = new bool[width, height];
                Queue<int> qX = new Queue<int>();
                Queue<int> qY = new Queue<int>();

                Action<int, int> tryEnqueue = (x, y) => {
                    if (x < 0 || x >= width || y < 0 || y >= height) return;
                    if (visited[x, y]) return;

                    int idx = (y * stride) + (x * 4);
                    byte b = bytes[idx];
                    byte gPix = bytes[idx + 1];
                    byte r = bytes[idx + 2];

                    if (r > 240 && gPix > 240 && b > 240) {
                        visited[x, y] = true;
                        qX.Enqueue(x);
                        qY.Enqueue(y);
                    }
                };

                for (int i = 0; i < width; i++) {
                    tryEnqueue(i, 0);
                    tryEnqueue(i, height - 1);
                }
                for (int j = 0; j < height; j++) {
                    tryEnqueue(0, j);
                    tryEnqueue(width - 1, j);
                }

                while (qX.Count > 0) {
                    int cx = qX.Dequeue();
                    int cy = qY.Dequeue();

                    int idx = (cy * stride) + (cx * 4);
                    bytes[idx + 3] = 0;

                    tryEnqueue(cx + 1, cy);
                    tryEnqueue(cx - 1, cy);
                    tryEnqueue(cx, cy + 1);
                    tryEnqueue(cx, cy - 1);
                }

                // Smooth edges with neighbor antialiasing
                for (int y = 1; y < height - 1; y++) {
                    for (int x = 1; x < width - 1; x++) {
                        int idx = (y * stride) + (x * 4);
                        if (bytes[idx + 3] > 0) {
                            int transparentNeighbors = 0;
                            int[] dx = {-1, 1, 0, 0};
                            int[] dy = {0, 0, -1, 1};
                            for (int k = 0; k < 4; k++) {
                                int nx = x + dx[k];
                                int ny = y + dy[k];
                                int nidx = (ny * stride) + (nx * 4);
                                if (bytes[nidx + 3] == 0) transparentNeighbors++;
                            }
                            if (transparentNeighbors > 0) {
                                byte r = bytes[idx + 2];
                                byte gPix = bytes[idx + 1];
                                byte b = bytes[idx];
                                if (r > 220 && gPix > 220 && b > 220) {
                                    bytes[idx + 3] = (byte)(255 / (transparentNeighbors + 2));
                                }
                            }
                        }
                    }
                }

                System.Runtime.InteropServices.Marshal.Copy(bytes, 0, data.Scan0, bytes.Length);
                bmp.UnlockBits(data);
                bmp.Save(outputPath, ImageFormat.Png);
            }
        }
    }

    public static void ResizeImage(string inputPath, string outputPath, int targetWidth, int targetHeight, int paddingPercent = 0) {
        using (Image src = Image.FromFile(inputPath)) {
            using (Bitmap dest = new Bitmap(targetWidth, targetHeight, PixelFormat.Format32bppArgb)) {
                using (Graphics g = Graphics.FromImage(dest)) {
                    g.InterpolationMode = InterpolationMode.HighQualityBicubic;
                    g.SmoothingMode = SmoothingMode.HighQuality;
                    g.PixelOffsetMode = PixelOffsetMode.HighQuality;
                    g.CompositingQuality = CompositingQuality.HighQuality;
                    g.Clear(Color.Transparent);

                    int padX = (targetWidth * paddingPercent) / 100;
                    int padY = (targetHeight * paddingPercent) / 100;
                    int drawW = targetWidth - (padX * 2);
                    int drawH = targetHeight - (padY * 2);

                    g.DrawImage(src, new Rectangle(padX, padY, drawW, drawH), 0, 0, src.Width, src.Height, GraphicsUnit.Pixel);
                }
                dest.Save(outputPath, ImageFormat.Png);
            }
        }
    }

    // Modern multi-resolution 32bpp PNG-encoded ICO container (16x16, 32x32, 48x48)
    public static void CreateModernIco(string logoPath, string outputIcoPath) {
        int[] sizes = new int[] { 16, 32, 48 };
        List<byte[]> pngBytesList = new List<byte[]>();

        using (Image src = Image.FromFile(logoPath)) {
            foreach (int sz in sizes) {
                using (Bitmap bmp = new Bitmap(sz, sz, PixelFormat.Format32bppArgb)) {
                    using (Graphics g = Graphics.FromImage(bmp)) {
                        g.InterpolationMode = InterpolationMode.HighQualityBicubic;
                        g.SmoothingMode = SmoothingMode.HighQuality;
                        g.PixelOffsetMode = PixelOffsetMode.HighQuality;
                        g.CompositingQuality = CompositingQuality.HighQuality;
                        g.Clear(Color.Transparent);
                        g.DrawImage(src, 0, 0, sz, sz);
                    }
                    using (MemoryStream ms = new MemoryStream()) {
                        bmp.Save(ms, ImageFormat.Png);
                        pngBytesList.Add(ms.ToArray());
                    }
                }
            }
        }

        using (FileStream fs = new FileStream(outputIcoPath, FileMode.Create))
        using (BinaryWriter bw = new BinaryWriter(fs)) {
            bw.Write((ushort)0); // reserved
            bw.Write((ushort)1); // type 1 = ICO
            bw.Write((ushort)sizes.Length); // count

            int offset = 6 + (16 * sizes.Length);

            for (int i = 0; i < sizes.Length; i++) {
                int sz = sizes[i];
                byte[] data = pngBytesList[i];

                bw.Write((byte)(sz >= 256 ? 0 : sz));
                bw.Write((byte)(sz >= 256 ? 0 : sz));
                bw.Write((byte)0);
                bw.Write((byte)0);
                bw.Write((ushort)1);
                bw.Write((ushort)32);
                bw.Write((uint)data.Length);
                bw.Write((uint)offset);

                offset += data.Length;
            }

            for (int i = 0; i < sizes.Length; i++) {
                bw.Write(pngBytesList[i]);
            }
        }
    }

    public static void GenerateOgBanner(string logoPath, string outputPath, string appName, string tagline, string badgeText, string[] tags) {
        int width = 1200;
        int height = 630;

        using (Bitmap bmp = new Bitmap(width, height, PixelFormat.Format32bppArgb)) {
            using (Graphics g = Graphics.FromImage(bmp)) {
                g.InterpolationMode = InterpolationMode.HighQualityBicubic;
                g.SmoothingMode = SmoothingMode.HighQuality;
                g.TextRenderingHint = TextRenderingHint.AntiAliasGridFit;

                using (SolidBrush bg = new SolidBrush(Color.FromArgb(255, 9, 9, 11))) {
                    g.FillRectangle(bg, 0, 0, width, height);
                }

                using (GraphicsPath path = new GraphicsPath()) {
                    path.AddEllipse(80, 85, 480, 480);
                    using (PathGradientBrush pgb = new PathGradientBrush(path)) {
                        pgb.CenterColor = Color.FromArgb(50, 244, 63, 94);
                        pgb.SurroundColors = new Color[] { Color.FromArgb(0, 9, 9, 11) };
                        g.FillEllipse(pgb, 80, 85, 480, 480);
                    }
                }

                using (Image logo = Image.FromFile(logoPath)) {
                    int logoSize = 340;
                    int logoX = 130;
                    int logoY = (height - logoSize) / 2;
                    g.DrawImage(logo, new Rectangle(logoX, logoY, logoSize, logoSize));
                }

                int textX = 520;

                // Category badge
                using (SolidBrush badgeBg = new SolidBrush(Color.FromArgb(255, 24, 24, 27)))
                using (Pen badgeBorder = new Pen(Color.FromArgb(255, 39, 39, 42), 1.5f))
                using (Font badgeFont = new Font("Segoe UI", 12, FontStyle.Bold))
                using (SolidBrush badgeTextBrush = new SolidBrush(Color.FromArgb(255, 244, 63, 94))) {
                    SizeF bSize = g.MeasureString(badgeText, badgeFont);
                    Rectangle badgeRect = new Rectangle(textX, 150, (int)bSize.Width + 28, 36);
                    GraphicsPath gp = GetRoundedRect(badgeRect, 18);
                    g.FillPath(badgeBg, gp);
                    g.DrawPath(badgeBorder, gp);

                    StringFormat sf = new StringFormat { Alignment = StringAlignment.Center, LineAlignment = StringAlignment.Center };
                    g.DrawString(badgeText, badgeFont, badgeTextBrush, badgeRect, sf);
                }

                // App Title
                using (Font titleFont = new Font("Segoe UI", 56, FontStyle.Bold))
                using (SolidBrush titleBrush = new SolidBrush(Color.FromArgb(255, 255, 255, 255))) {
                    g.DrawString(appName, titleFont, titleBrush, new PointF(textX - 4, 200));
                }

                // Tagline
                using (Font subFont = new Font("Segoe UI", 21, FontStyle.Regular))
                using (SolidBrush subBrush = new SolidBrush(Color.FromArgb(255, 161, 161, 170))) {
                    g.DrawString(tagline, subFont, subBrush, new PointF(textX, 298));
                }

                // Tags row
                if (tags != null && tags.Length > 0) {
                    int curTagX = textX;
                    using (Font tagFont = new Font("Segoe UI", 13, FontStyle.Regular))
                    using (SolidBrush tagBg = new SolidBrush(Color.FromArgb(255, 20, 20, 24)))
                    using (Pen tagBorder = new Pen(Color.FromArgb(255, 63, 63, 70), 1))
                    using (SolidBrush tagText = new SolidBrush(Color.FromArgb(255, 212, 212, 216))) {
                        foreach (var tag in tags) {
                            SizeF size = g.MeasureString(tag, tagFont);
                            Rectangle tRect = new Rectangle(curTagX, 395, (int)size.Width + 26, 38);
                            GraphicsPath tgp = GetRoundedRect(tRect, 12);
                            g.FillPath(tagBg, tgp);
                            g.DrawPath(tagBorder, tgp);

                            StringFormat tsf = new StringFormat { Alignment = StringAlignment.Center, LineAlignment = StringAlignment.Center };
                            g.DrawString(tag, tagFont, tagText, tRect, tsf);

                            curTagX += tRect.Width + 14;
                        }
                    }
                }
            }

            bmp.Save(outputPath, ImageFormat.Png);
        }
    }

    private static GraphicsPath GetRoundedRect(Rectangle r, int radius) {
        GraphicsPath gp = new GraphicsPath();
        gp.AddArc(r.X, r.Y, radius, radius, 180, 90);
        gp.AddArc(r.Right - radius, r.Y, radius, radius, 270, 90);
        gp.AddArc(r.Right - radius, r.Bottom - radius, radius, radius, 0, 90);
        gp.AddArc(r.X, r.Bottom - radius, radius, radius, 90, 90);
        gp.CloseFigure();
        return gp;
    }
}
"@

Add-Type -TypeDefinition $csharpCode -ReferencedAssemblies "System.Drawing.dll"

$fullInputPath = [System.IO.Path]::GetFullPath($InputLogo)
$fullOutputDir = [System.IO.Path]::GetFullPath($OutputDir)

if (!(Test-Path $fullOutputDir)) {
    New-Item -ItemType Directory -Path $fullOutputDir -Force | Out-Null
}

$cleanLogoPath = Join-Path $fullOutputDir "logo.png"

if ($RemoveWhiteBg) {
    Write-Host "Eliminando fondo blanco perimetral de $fullInputPath..." -ForegroundColor Cyan
    [PwaAssetGenerator]::RemoveOuterWhiteBackground($fullInputPath, $cleanLogoPath)
} else {
    Copy-Item $fullInputPath $cleanLogoPath -Force
}

Write-Host "Generando suite de iconos PWA y Favicons..." -ForegroundColor Cyan
[PwaAssetGenerator]::ResizeImage($cleanLogoPath, (Join-Path $fullOutputDir "pwa-512x512.png"), 512, 512, 0)
[PwaAssetGenerator]::ResizeImage($cleanLogoPath, (Join-Path $fullOutputDir "pwa-192x192.png"), 192, 192, 0)
[PwaAssetGenerator]::ResizeImage($cleanLogoPath, (Join-Path $fullOutputDir "apple-touch-icon.png"), 180, 180, 0)
[PwaAssetGenerator]::ResizeImage($cleanLogoPath, (Join-Path $fullOutputDir "favicon-32x32.png"), 32, 32, 0)
[PwaAssetGenerator]::ResizeImage($cleanLogoPath, (Join-Path $fullOutputDir "favicon-16x16.png"), 16, 16, 0)
[PwaAssetGenerator]::ResizeImage($cleanLogoPath, (Join-Path $fullOutputDir "pwa-maskable-512x512.png"), 512, 512, $PaddingMaskable)

Write-Host "Generando favicon.ico multi-resolución en 32bpp..." -ForegroundColor Cyan
[PwaAssetGenerator]::CreateModernIco($cleanLogoPath, (Join-Path $fullOutputDir "favicon.ico"))

Write-Host "Generando banner Open Graph (1200x630)..." -ForegroundColor Cyan
[PwaAssetGenerator]::GenerateOgBanner($cleanLogoPath, (Join-Path $fullOutputDir "og-image.png"), $AppName, $Tagline, $BadgeText, $Tags)

Write-Host "¡Suite generada exitosamente en $fullOutputDir!" -ForegroundColor Green
