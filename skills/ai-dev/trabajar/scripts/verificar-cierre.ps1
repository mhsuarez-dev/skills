param(
  [string]$Anchor = "",
  [string]$TestCmd = "",
  [string]$AllowedPattern = "",
  [switch]$NoTests
)

$ErrorActionPreference = "Continue"
$results = @()
$failed = $false

function Add-Gate($Name, $Status, $Detail) {
  $script:results += [pscustomobject]@{ Gate = $Name; Estado = $Status; Detalle = $Detail }
  if ($Status -eq "NO PASA") { $script:failed = $true }
}

$testRegex = "(\.(test|spec)\.[a-zA-Z0-9]+$)|((^|/)(__tests__|tests|e2e)/)"

if ($NoTests -or [string]::IsNullOrWhiteSpace($Anchor)) {
  Add-Gate "G1 Ancla" "NO APLICA" "Estrategia sin commit ancla"
  Add-Gate "G2 Tests intactos" "NO APLICA" "Estrategia sin commit ancla"
} else {
  $anchorFiles = @(git show --name-only --format= $Anchor 2>&1 | Where-Object { $_ -and $_.Trim() -ne "" })
  if ($LASTEXITCODE -ne 0 -or $anchorFiles.Count -eq 0) {
    Add-Gate "G1 Ancla" "NO PASA" "Commit ancla '$Anchor' inválido o sin archivos"
  } else {
    $nonTests = @($anchorFiles | Where-Object { $_ -notmatch $testRegex })
    if ($nonTests.Count -eq 0) {
      Add-Gate "G1 Ancla" "PASA" "$($anchorFiles.Count) archivo(s) de test en $Anchor"
    } else {
      Add-Gate "G1 Ancla" "NO PASA" "Contiene archivos no-test: $($nonTests -join ', ')"
    }
  }

  $changedAfter = @(git diff --name-only "$Anchor..HEAD" 2>&1 | Where-Object { $_ -and $_.Trim() -ne "" })
  $touchedTests = @($changedAfter | Where-Object { $_ -match $testRegex })
  if ($touchedTests.Count -eq 0) {
    Add-Gate "G2 Tests intactos" "PASA" "0 archivos de test modificados tras $Anchor"
  } else {
    Add-Gate "G2 Tests intactos" "NO PASA" "Tests alterados post-ancla: $($touchedTests -join ', ')"
  }

  if (-not [string]::IsNullOrWhiteSpace($AllowedPattern)) {
    $outOfScope = @($changedAfter | Where-Object { $_ -notmatch $AllowedPattern -and $_ -notmatch "^(docs/|tasks/|MEMORY\.md|AGENTS\.md)" })
    if ($outOfScope.Count -eq 0) {
      Add-Gate "G3 Alcance" "PASA" "$($changedAfter.Count) archivo(s) dentro de alcance"
    } else {
      Add-Gate "G3 Alcance" "NO PASA" "Fuera de alcance: $($outOfScope -join ', ')"
    }
  } else {
    Add-Gate "G3 Alcance" "PASA" "$($changedAfter.Count) archivo(s) en $Anchor..HEAD"
  }
}

$dirty = @(git status --porcelain 2>&1 | Where-Object { $_ -and $_.Trim() -ne "" })
if ($dirty.Count -eq 0) {
  Add-Gate "Git status" "PASA" "Árbol limpio"
} else {
  Add-Gate "Git status" "ATENCION" "$($dirty.Count) cambio(s) sin comitear"
}

if (-not [string]::IsNullOrWhiteSpace($TestCmd)) {
  $out = Invoke-Expression $TestCmd 2>&1 | Out-String
  if ($LASTEXITCODE -eq 0) {
    Add-Gate "Verificación" "PASA" "Comando '$TestCmd' exit=0"
  } else {
    Add-Gate "Verificación" "NO PASA" "Comando '$TestCmd' exit=$LASTEXITCODE"
    Write-Host $out
  }
}

$results | Format-Table -AutoSize
if ($failed) {
  Write-Host "VEREDICTO: NO PASA" -ForegroundColor Red
  exit 1
}
Write-Host "VEREDICTO: PASA" -ForegroundColor Green
exit 0
