$ErrorActionPreference = "Stop"

$root = Split-Path -Parent $PSScriptRoot
$venv = Join-Path $root ".venv"
$requirements = Join-Path $root "artifacts\rag-api\requirements.txt"
$creator = "python"

try {
  & py -3.12 --version | Out-Null
  if ($LASTEXITCODE -eq 0) {
    $creator = "py -3.12"
  }
} catch {
  $creator = "python"
}

if (-not (Test-Path $venv)) {
  if ($creator -eq "py -3.12") {
    & py -3.12 -m venv $venv
  } else {
    & python -m venv $venv
  }
  if ($LASTEXITCODE -ne 0) { throw "virtual environment creation failed" }
}

$python = Join-Path $venv "Scripts\python.exe"
& $python -m pip install --upgrade pip
if ($LASTEXITCODE -ne 0) { throw "pip upgrade failed" }
& $python -m pip install -r $requirements
if ($LASTEXITCODE -ne 0) { throw "dependency installation failed" }

Write-Host "Python environment ready: $venv"
Write-Host "Activate with: .\.venv\Scripts\Activate.ps1"
