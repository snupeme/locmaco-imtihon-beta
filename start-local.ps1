$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot
Write-Host 'Safia Shirinlik Stylist: http://localhost:8080' -ForegroundColor Magenta
Write-Host 'Serverni to`xtatish uchun Ctrl+C bosing.' -ForegroundColor DarkGray
python -m http.server 8080
