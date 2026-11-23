<#
.SYNOPSIS
  Suite determinista de validación y pruebas unitarias para el monorepo skills (ai-dev 0.1.0-beta).
#>
$ErrorActionPreference = "Stop"
$repoRoot = Split-Path -Parent $PSScriptRoot
$aiDevRoot = Join-Path $repoRoot "skills\ai-dev"
$failures = @()

function Assert-Check($Name, [bool]$Condition, $Detail) {
  if ($Condition) {
    Write-Host "[PASS] $Name — $Detail" -ForegroundColor Green
  } else {
    Write-Host "[FAIL] $Name — $Detail" -ForegroundColor Red
    $script:failures += "$Name : $Detail"
  }
}

Write-Host "=== 1. Presupuesto de tamaño (Capa 2 SKILL.md + plantillas) ===" -ForegroundColor Cyan
$aiDevSkills = @(Get-ChildItem $aiDevRoot -Recurse -Filter "SKILL.md")
$allSkills = @(Get-ChildItem (Join-Path $repoRoot "skills") -Recurse -Filter "SKILL.md")
Assert-Check "Suite ai-dev dinámica" ($aiDevSkills.Count -ge 1) "$($aiDevSkills.Count) skills en skills/ai-dev"
Assert-Check "Catálogo dinámico del monorepo" ($allSkills.Count -ge $aiDevSkills.Count) "$($allSkills.Count) skills totales ($($aiDevSkills.Count) en ai-dev + $($allSkills.Count - $aiDevSkills.Count) adicionales)"

$maxSkillBytes = 9000
$totalAiDevBytes = 0
foreach ($sk in $aiDevSkills) {
  $len = $sk.Length
  $totalAiDevBytes += $len
  Assert-Check "Capa 2 $($sk.Directory.Name)/SKILL.md" ($len -le $maxSkillBytes) "$len bytes (tope $maxSkillBytes)"
}
Write-Host "  Total ai-dev SKILL.md: $totalAiDevBytes bytes en $($aiDevSkills.Count) skills" -ForegroundColor DarkGray

$agentsTplLines = (Get-Content (Join-Path $aiDevRoot "arrancar\assets\agents-template.md")).Count
Assert-Check "agents-template.md <= 50 líneas" ($agentsTplLines -le 50) "$agentsTplLines líneas"

$featureTplLines = (Get-Content (Join-Path $aiDevRoot "trabajar\assets\feature-template.md")).Count
Assert-Check "feature-template.md <= 45 líneas" ($featureTplLines -le 45) "$featureTplLines líneas"

$reviewTplLines = (Get-Content (Join-Path $aiDevRoot "revisar\assets\review-template.md")).Count
Assert-Check "review-template.md <= 25 líneas" ($reviewTplLines -le 25) "$reviewTplLines líneas"

Write-Host "`n=== 2. Estándar agentskills.io, Capa 1 (description) y enlaces relativos ===" -ForegroundColor Cyan
$aiDevDescChars = 0

foreach ($sk in $allSkills) {
  $raw = Get-Content $sk.FullName -Raw -Encoding utf8
  $dirName = $sk.Directory.Name
  $isAiDev = $sk.FullName.StartsWith($aiDevRoot, [System.StringComparison]::OrdinalIgnoreCase)
  $hasFm = $raw -match "(?s)^---\r?\n(.*?)\r?\n---"
  $fm = if ($hasFm) { $Matches[1] } else { "" }
  $nameOk = ($fm -match "(?m)^name:\s*([a-z0-9-]+)\s*$") -and ($Matches[1] -eq $dirName)
  $noTriggers = $fm -notmatch "(?m)^triggers:"
  $descText = ""
  if ($fm -match "(?m)^description:\s*(?:>-?\r?\n((?:[ \t]+[^\r\n]*\r?\n?)+)|([^\r\n]+))") {
    $descText = (($Matches[1] + $Matches[2]) -replace "\s+", " ").Trim()
  }
  $descMax = if ($isAiDev) { 500 } else { 1024 }
  $descOk = ($descText.Length -gt 0) -and ($descText.Length -le $descMax)
  if ($isAiDev) { $aiDevDescChars += $descText.Length }
  Assert-Check "Frontmatter y Capa 1 ($dirName)" ($hasFm -and $nameOk -and $noTriggers -and $descOk) "name=$dirName, desc=$($descText.Length)/$descMax chars, sin triggers:"

  # Check relative markdown links exist
  $links = [regex]::Matches($raw, '\]\((\.\.?/[^)#\s]+)\)')
  $broken = @()
  foreach ($m in $links) {
    $rel = $m.Groups[1].Value
    $target = [System.IO.Path]::GetFullPath((Join-Path $sk.DirectoryName $rel))
    if (-not (Test-Path $target)) { $broken += $rel }
  }
  Assert-Check "Enlaces relativos ($dirName)" ($broken.Count -eq 0) $(if ($broken.Count -eq 0) { "0 rotos" } else { "Rotos: $($broken -join ', ')" })
}

$approxTokens = [math]::Round($aiDevDescChars / 4)
if ($aiDevDescChars -gt 4500) {
  Write-Host "[WARN] Presupuesto Capa 1 ai-dev alto: $aiDevDescChars chars (~$approxTokens tokens). Considera podar o acortar descripciones." -ForegroundColor Yellow
} else {
  Assert-Check "Presupuesto Capa 1 ai-dev" ($true) "$aiDevDescChars chars (~$approxTokens tokens fijos, umbral aviso 4500 chars)"
}

Write-Host "`n=== 3. Pruebas unitarias de guard-pretool.mjs (Antigravity + Claude Code) ===" -ForegroundColor Cyan
$guard = Join-Path $aiDevRoot "trabajar\scripts\guard-pretool.mjs"
$tmpDir = Join-Path ([System.IO.Path]::GetTempPath()) ("ai-dev-eval-" + [guid]::NewGuid().ToString("N").Substring(0, 8))
New-Item -ItemType Directory -Force -Path $tmpDir | Out-Null

function Invoke-Guard($JsonPayload) {
  $prev = $ErrorActionPreference
  $ErrorActionPreference = "Continue"
  try {
    $out = $JsonPayload | node $guard 2>&1 | Out-String
    $code = $LASTEXITCODE
  } finally {
    $ErrorActionPreference = $prev
  }
  return @{ Code = $code; Out = $out.Trim() }
}

try {
  # Test 1: Antigravity deny .env
  $r1 = Invoke-Guard (@{ cwd = $tmpDir; toolCall = @{ name = "read_file"; args = @{ Path = "$tmpDir/.env" } } } | ConvertTo-Json -Depth 5 -Compress)
  Assert-Check "Guard: bloquear .env (Antigravity)" ($r1.Code -eq 0 -and $r1.Out -match '"decision":"deny"') $r1.Out

  # Test 2: Antigravity allow .env.example
  $r2 = Invoke-Guard (@{ cwd = $tmpDir; toolCall = @{ name = "read_file"; args = @{ Path = "$tmpDir/.env.example" } } } | ConvertTo-Json -Depth 5 -Compress)
  Assert-Check "Guard: permitir .env.example" ($r2.Code -eq 0 -and $r2.Out -match '"decision":"allow"') $r2.Out

  # Test 3: Lock tests active -> deny test edit, allow src edit
  New-Item -ItemType File -Path (Join-Path $tmpDir ".ai-dev-lock-tests") -Force | Out-Null
  $r3 = Invoke-Guard (@{ cwd = $tmpDir; toolCall = @{ name = "edit_file"; args = @{ Path = "$tmpDir/src/app.test.ts" } } } | ConvertTo-Json -Depth 5 -Compress)
  Assert-Check "Guard: bloquear edición de test con lock" ($r3.Code -eq 0 -and $r3.Out -match '"decision":"deny"') $r3.Out

  $r4 = Invoke-Guard (@{ cwd = $tmpDir; toolCall = @{ name = "edit_file"; args = @{ Path = "$tmpDir/src/app.ts" } } } | ConvertTo-Json -Depth 5 -Compress)
  Assert-Check "Guard: permitir edición de código con lock" ($r4.Code -eq 0 -and $r4.Out -match '"decision":"allow"') $r4.Out

  # Test 4: Shell force push deny & normal push ask
  $r5 = Invoke-Guard (@{ cwd = $tmpDir; toolCall = @{ name = "run_command"; args = @{ CommandLine = "git push --force origin main" } } } | ConvertTo-Json -Depth 5 -Compress)
  Assert-Check "Guard: bloquear git push --force" ($r5.Code -eq 0 -and $r5.Out -match '"decision":"deny"') $r5.Out

  $r6 = Invoke-Guard (@{ cwd = $tmpDir; toolCall = @{ name = "run_command"; args = @{ CommandLine = "git push origin main" } } } | ConvertTo-Json -Depth 5 -Compress)
  Assert-Check "Guard: pedir confirmación en git push" ($r6.Code -eq 0 -and $r6.Out -match '"decision":"ask"') $r6.Out

  # Test 5: Claude Code format exit 2 on test edit with lock
  $r7 = Invoke-Guard (@{ cwd = $tmpDir; tool_name = "Edit"; tool_input = @{ file_path = "$tmpDir/src/auth.spec.ts" } } | ConvertTo-Json -Depth 5 -Compress)
  Assert-Check "Guard: bloquear edición de test (Claude Code exit 2)" ($r7.Code -eq 2 -and $r7.Out -match "BLOCKED") "exit=$($r7.Code) $($r7.Out)"

  Write-Host "`n=== 4. Prueba de integración de verificar-cierre.ps1 en repo git temporal ===" -ForegroundColor Cyan
  $verif = Join-Path $aiDevRoot "trabajar\scripts\verificar-cierre.ps1"
  $gitRepo = Join-Path $tmpDir "repo"
  New-Item -ItemType Directory -Force -Path (Join-Path $gitRepo "src") | Out-Null
  Push-Location $gitRepo
  try {
    git init -q
    git config user.email "eval@local.test"
    git config user.name "Eval"
    "export const sum = (a,b) => 0;" | Set-Content "src/sum.js"
    git add -A; git commit -q -m "chore: base"

    # Commit ancla solo test
    "test('sum', () => {});" | Set-Content "src/sum.test.js"
    git add src/sum.test.js; git commit -q -m "test: ancla sum"
    $anchor = (git rev-parse --short HEAD).Trim()

    # Commit impl sin tocar test
    "export const sum = (a,b) => a + b;" | Set-Content "src/sum.js"
    git add src/sum.js; git commit -q -m "feat: implementar sum"

    $psExe = if (Get-Command pwsh -ErrorAction SilentlyContinue) { "pwsh" } else { "powershell" }
    $okOut = & $psExe -NoProfile -ExecutionPolicy Bypass -File $verif -Anchor $anchor 2>&1 | Out-String
    Assert-Check "verificar-cierre: caso limpio PASA" ($LASTEXITCODE -eq 0 -and $okOut -match "VEREDICTO: PASA") "exit=$LASTEXITCODE"

    # Modificar test post-ancla -> debe dar NO PASA
    "test('sum weakened', () => {});" | Set-Content "src/sum.test.js"
    git add src/sum.test.js; git commit -q -m "fix: alterar test"
    $badOut = & $psExe -NoProfile -ExecutionPolicy Bypass -File $verif -Anchor $anchor 2>&1 | Out-String
    Assert-Check "verificar-cierre: test alterado post-ancla NO PASA" ($LASTEXITCODE -ne 0 -and $badOut -match "VEREDICTO: NO PASA") "exit=$LASTEXITCODE"
  } finally {
    Pop-Location
  }

  # Validar JSON de evals conductuales
  $evalsJson = Get-Content (Join-Path $repoRoot "evals\suite-evals.json") -Raw | ConvertFrom-Json
  Assert-Check "suite-evals.json válido" ($evalsJson.scenarios.Count -ge 6) "$($evalsJson.scenarios.Count) escenarios"
} finally {
  Remove-Item -Recurse -Force $tmpDir -ErrorAction SilentlyContinue
}

Write-Host ""
if ($failures.Count -gt 0) {
  Write-Host "RESUMEN: $($failures.Count) fallo(s)" -ForegroundColor Red
  exit 1
}
Write-Host "RESUMEN: TODOS LOS CHECKS PASARON (0 fallos)" -ForegroundColor Green
exit 0
