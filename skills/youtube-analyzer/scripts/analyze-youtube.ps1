param(
  [Parameter(Mandatory = $true)][string[]]$Urls,
  [Parameter(Mandatory = $true)][string]$OutDir,
  [string]$Prompt = "Transcribe de principio a fin y de forma literal (palabra por palabra) todo el audio de este video en su idioma original. Reglas estrictas: 1) NO resumas, NO omitas secciones ni parafrasees; 2) Inserta marcas de tiempo [MM:SS] al inicio de cada párrafo o cambio de idea; 3) Si en pantalla/diapositivas aparece texto clave no dicho en voz alta (nombres de archivos, comandos, URLs, esquemas), anótalo brevemente entre corchetes como [Pantalla: ...]; 4) Devuelve únicamente la transcripción completa, sin introducción ni comentarios finales."
)

$ErrorActionPreference = "Continue"
$cmd = Get-Command gemini-api -ErrorAction SilentlyContinue
$cli = if ($cmd) { $cmd.Source } else { Join-Path $env:LOCALAPPDATA "Programs\gemini-api\gemini-api.exe" }
if (-not (Test-Path $cli)) {
  Write-Error "gemini-api CLI no encontrado. Instálalo con: iwr -useb https://raw.githubusercontent.com/google-gemini/gemini-api-cli/main/scripts/install.ps1 | iex"
  exit 2
}

New-Item -ItemType Directory -Force -Path $OutDir | Out-Null
$models = @(
  "gemini-flash-lite-latest",
  "gemini-flash-latest",
  "gemini-3-flash-preview",
  "gemini-3.1-flash-lite"
)

$failed = 0
foreach ($url in $Urls) {
  $id = if ($url -match "(?:v=|youtu\.be/)([A-Za-z0-9_-]{6,})") { $Matches[1] } else { [guid]::NewGuid().ToString().Substring(0, 8) }
  $out = Join-Path $OutDir "yt_$id.md"
  $done = $false

  foreach ($m in $models) {
    for ($try = 1; $try -le 2; $try++) {
      Write-Host ">>> $id | $m (intento $try)..."
      & $cli analyze -m $m -i $url $Prompt | Out-File -FilePath $out -Encoding utf8
      if ($LASTEXITCODE -eq 0 -and (Test-Path $out) -and (Get-Item $out).Length -gt 500) {
        Write-Host "<<< OK $id ($m) -> $out ($((Get-Item $out).Length) bytes)"
        $done = $true
        break
      }
      Start-Sleep -Seconds (4 * $try)
    }
    if ($done) { break }
  }

  if (-not $done) {
    Write-Warning "FAIL $id tras agotar modelos y reintentos."
    $failed++
  }
}

if ($failed -gt 0) { exit 1 }
exit 0
