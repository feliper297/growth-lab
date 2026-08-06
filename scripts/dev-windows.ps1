# Growth Lab — dev server no Windows (evita path longo do WhatsApp Desktop)
$ShortRoot = "C:\Users\Alinqueson\growth-lab\growth-lab-app"

if (-not (Test-Path $ShortRoot)) {
  Write-Error @"
Clone de trabalho nao encontrado: $ShortRoot

Crie com:
  git clone https://github.com/feliper297/growth-lab.git C:\Users\Alinqueson\growth-lab
"@
  exit 1
}

Set-Location $ShortRoot

if (-not (Test-Path "node_modules")) {
  Write-Host "Instalando dependencias..."
  npm ci
}

Write-Host ""
Write-Host "Growth Lab — dev server" -ForegroundColor Cyan
Write-Host "Pasta: $ShortRoot"
Write-Host "URL:   http://127.0.0.1:5173/"
Write-Host ""

npm run dev -- --host 127.0.0.1 --port 5173
