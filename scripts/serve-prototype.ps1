# Growth Lab — protótipo visual (projeto-base)
$Root = "C:\Users\Alinqueson\growth-lab"
$Prototype = Join-Path $Root "projeto-base"

if (-not (Test-Path $Prototype)) {
  Write-Error "Pasta nao encontrada: $Prototype"
  exit 1
}

Write-Host ""
Write-Host "Growth Lab — PROTOTIPO (tela com sidebar roxa)" -ForegroundColor Magenta
Write-Host "Pasta: $Prototype"
Write-Host "URL:   http://127.0.0.1:4173/"
Write-Host ""
Write-Host "NOTA: growth-lab-app (porta 5173) e outro app — walking skeleton da Semana 1." -ForegroundColor Yellow
Write-Host ""

Set-Location $Prototype
npx --yes serve . -l 4173
