param(
  [Parameter(Mandatory = $true)][string[]]$Urls,
  [Parameter(Mandatory = $true)][string]$OutDir,
  [string]$Prompt = "Transcribe de principio a fin y de forma literal (palabra por palabra) todo el audio de este video en su idioma original. Reglas estrictas: 1) NO resumas, NO omitas secciones ni parafrasees; 2) Inserta marcas de tiempo [MM:SS] al inicio de cada párrafo o cambio de idea; 3) Si en pantalla/diapositivas aparece texto clave no dicho en voz alta (nombres de archivos, comandos, URLs, esquemas), anótalo brevemente entre corchetes como [Pantalla: ...]; 4) Devuelve únicamente la transcripción completa, sin introducción ni comentarios finales.",
  [int]$TimeoutSec = 90,
  [switch]$Force
)

$ErrorActionPreference = "Continue"
$cmd = Get-Command gemini-api -ErrorAction SilentlyContinue
$cli = if ($cmd) { $cmd.Source } else { Join-Path $env:LOCALAPPDATA "Programs\gemini-api\gemini-api.exe" }
if (-not (Test-Path $cli)) {
  Write-Error "gemini-api CLI no encontrado. Instálalo con: iwr -useb https://raw.githubusercontent.com/google-gemini/gemini-api-cli/main/scripts/install.ps1 | iex"
  exit 2
}

function Format-WinArg([string]$s) {
  if ($s -notmatch '[\s"]') { return $s }
  $escaped = $s -replace '(\\*)"', '$1$1\"' -replace '(\\+)$', '$1$1'
  return '"' + $escaped + '"'
}

function Invoke-GeminiAnalyze([string]$CliPath, [string]$Model, [string]$Url, [string]$PromptText, [int]$TimeoutSeconds) {
  $psi = New-Object System.Diagnostics.ProcessStartInfo
  $psi.FileName = $CliPath
  $psi.Arguments = (@("analyze", "-m", $Model, "-i", $Url, $PromptText) | ForEach-Object { Format-WinArg $_ }) -join " "
  $psi.UseShellExecute = $false
  $psi.CreateNoWindow = $true
  $psi.RedirectStandardOutput = $true
  $psi.RedirectStandardError = $true
  $psi.StandardOutputEncoding = [System.Text.Encoding]::UTF8
  $psi.StandardErrorEncoding = [System.Text.Encoding]::UTF8

  $proc = New-Object System.Diagnostics.Process
  $proc.StartInfo = $psi
  $sw = [System.Diagnostics.Stopwatch]::StartNew()
  [void]$proc.Start()
  $outTask = $proc.StandardOutput.ReadToEndAsync()
  $errTask = $proc.StandardError.ReadToEndAsync()

  if ($proc.WaitForExit($TimeoutSeconds * 1000)) {
    $proc.WaitForExit()
    $sw.Stop()
    $stdout = $outTask.GetAwaiter().GetResult()
    $stderr = $errTask.GetAwaiter().GetResult()
    $code = $proc.ExitCode
    $proc.Dispose()
    return [pscustomobject]@{
      TimedOut = $false
      ExitCode = $code
      Stdout   = $stdout
      Stderr   = $stderr
      Elapsed  = [math]::Round($sw.Elapsed.TotalSeconds, 1)
    }
  } else {
    try { $proc.Kill() } catch {}
    $sw.Stop()
    $proc.Dispose()
    return [pscustomobject]@{
      TimedOut = $true
      ExitCode = -1
      Stdout   = ""
      Stderr   = "TIMEOUT tras ${TimeoutSeconds}s"
      Elapsed  = [math]::Round($sw.Elapsed.TotalSeconds, 1)
    }
  }
}

function Get-ErrorKind([object]$Res) {
  if ($Res.TimedOut) { return "timeout" }
  $msg = "$($Res.Stderr)`n$($Res.Stdout)"
  if ($msg -match "401|403|API_KEY_INVALID|unauthenticated|permission_denied|not configured|configure --api-key") { return "auth" }
  if ($msg -match "404|NOT_FOUND|not found|unsupported|invalid model|deprecated") { return "dead_model" }
  if ($msg -match "503|429|service_unavailable|RESOURCE_EXHAUSTED|high demand|rate limit|overloaded") { return "transient" }
  return "other"
}

New-Item -ItemType Directory -Force -Path $OutDir | Out-Null
$utf8NoBom = New-Object System.Text.UTF8Encoding($false)

# Prioridad inicial: Flash-Lite primero, luego 3-Flash y flash-latest al final
$models = [System.Collections.Generic.List[string]]@(
  "gemini-flash-lite-latest",
  "gemini-3.1-flash-lite",
  "gemini-3-flash-preview",
  "gemini-flash-latest"
)
$deadModels = New-Object System.Collections.Generic.HashSet[string]

$failed = 0
foreach ($url in $Urls) {
  $id = if ($url -match "(?:v=|youtu\.be/)([A-Za-z0-9_-]{6,})") { $Matches[1] } else { [guid]::NewGuid().ToString().Substring(0, 8) }
  $out = Join-Path $OutDir "yt_$id.md"

  if (-not $Force -and (Test-Path $out) -and (Get-Item $out).Length -gt 500) {
    Write-Host "<<< SKIP $id (ya transcrito: $((Get-Item $out).Length) bytes, usa -Force para rehacer)"
    continue
  }

  $done = $false
  $transientForPass2 = New-Object System.Collections.Generic.List[string]
  $activeModels = @($models | Where-Object { -not $deadModels.Contains($_) })

  # Pasada 1: fail-fast horizontal (1 intento por modelo, sin esperas muertas entre modelos)
  foreach ($m in $activeModels) {
    Write-Host ">>> $id | $m (pasada 1, max ${TimeoutSec}s)..."
    $res = Invoke-GeminiAnalyze -CliPath $cli -Model $m -Url $url -PromptText $Prompt -TimeoutSeconds $TimeoutSec
    $byteLen = [System.Text.Encoding]::UTF8.GetByteCount($res.Stdout)

    if (-not $res.TimedOut -and $res.ExitCode -eq 0 -and $byteLen -gt 500) {
      [System.IO.File]::WriteAllText($out, $res.Stdout, $utf8NoBom)
      Write-Host "<<< OK $id ($m, $($res.Elapsed)s) -> $out ($byteLen bytes)"
      # Sticky healthy model: promover el modelo sano al inicio para los siguientes videos
      if ($models[0] -ne $m) {
        [void]$models.Remove($m)
        $models.Insert(0, $m)
      }
      $done = $true
      break
    }

    $kind = Get-ErrorKind $res
    $brief = ($res.Stderr -split "`r?`n" | Where-Object { $_ -match "Error|HTTP status|TIMEOUT|401|403|404|429|503" } | Select-Object -First 2) -join " | "
    if (-not $brief) { $brief = "exit=$($res.ExitCode), bytes=$byteLen" }
    Write-Host "    x $m [$kind, $($res.Elapsed)s]: $brief"

    if ($kind -eq "auth") {
      Write-Error "Error de autenticación/API key en gemini-api. Ejecuta: gemini-api configure --api-key TU_CLAVE"
      exit 3
    } elseif ($kind -eq "dead_model") {
      [void]$deadModels.Add($m)
    } elseif ($kind -eq "timeout") {
      # Degradar modelo colgado al final de la cola para el resto de la corrida
      [void]$models.Remove($m)
      $models.Add($m)
    } elseif ($kind -eq "transient") {
      $transientForPass2.Add($m)
    }
  }

  # Pasada 2: solo si toda la pasada 1 falló por 503/429 transitorio
  if (-not $done -and $transientForPass2.Count -gt 0) {
    Write-Host "    ... pausa 3s antes de pasada 2 ($($transientForPass2 -join ', '))"
    Start-Sleep -Seconds 3
    foreach ($m in $transientForPass2) {
      Write-Host ">>> $id | $m (pasada 2, max ${TimeoutSec}s)..."
      $res = Invoke-GeminiAnalyze -CliPath $cli -Model $m -Url $url -PromptText $Prompt -TimeoutSeconds $TimeoutSec
      $byteLen = [System.Text.Encoding]::UTF8.GetByteCount($res.Stdout)
      if (-not $res.TimedOut -and $res.ExitCode -eq 0 -and $byteLen -gt 500) {
        [System.IO.File]::WriteAllText($out, $res.Stdout, $utf8NoBom)
        Write-Host "<<< OK $id ($m, $($res.Elapsed)s) -> $out ($byteLen bytes)"
        if ($models[0] -ne $m) {
          [void]$models.Remove($m)
          $models.Insert(0, $m)
        }
        $done = $true
        break
      }
      Write-Host "    x $m [pasada 2, $($res.Elapsed)s] falló"
    }
  }

  if (-not $done) {
    Write-Warning "FAIL $id tras agotar modelos disponibles."
    $failed++
  }
}

if ($failed -gt 0) { exit 1 }
exit 0
