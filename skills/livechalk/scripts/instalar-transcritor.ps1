# Instala o faster-whisper (licença MIT) em um ambiente próprio: ~\.livechalk\venv
# O LiveChalk não redistribui o pacote nem modelos: tudo vem das fontes oficiais.
# Uso: powershell -ExecutionPolicy Bypass -File instalar-transcritor.ps1 [-Sim]
#   -Sim pula a pergunta. Use só se a pessoa já autorizou o download.
param([switch]$Sim)
$ErrorActionPreference = "Stop"

$pasta = Join-Path $HOME ".livechalk"
$venv = Join-Path $pasta "venv"
$py = Join-Path $venv "Scripts\python.exe"

$base = $null
foreach ($candidato in "py", "python", "python3") {
    if (-not (Get-Command $candidato -ErrorAction SilentlyContinue)) { continue }
    try { & $candidato -c "import sys; sys.exit(0 if sys.version_info >= (3, 9) else 1)" } catch { continue }
    if ($LASTEXITCODE -eq 0) { $base = $candidato; break }
}
if (-not $base) {
    Write-Host "Não encontrei Python 3.9 ou mais novo. Instale em https://www.python.org/downloads/ e rode de novo."
    exit 1
}

Write-Host "Será instalado o faster-whisper (licença MIT), baixado do PyPI, em $venv"
Write-Host "Download aproximado: 200 MB (pacote e dependências)."
Write-Host "O modelo de voz é baixado depois, com nova confirmação (small: cerca de 480 MB)."
if (-not $Sim) {
    try { $resposta = Read-Host "Baixar e instalar agora? (s/N)" } catch { $resposta = "" }
    if ($resposta -notmatch "^(s|sim)$") { Write-Host "Cancelado. Nada foi baixado."; exit 2 }
}

if (-not (Test-Path $py)) {
    & $base -m venv $venv
    if ($LASTEXITCODE -ne 0) { Write-Host "Não consegui criar o ambiente em $venv."; exit 1 }
}
& $py -m pip install faster-whisper
if ($LASTEXITCODE -ne 0) { Write-Host "A instalação falhou. Veja a mensagem do pip acima."; exit 1 }

Write-Host ""
Write-Host "Pronto. Para transcrever:"
Write-Host "  & `"$py`" `"$(Join-Path $PSScriptRoot 'transcrever.py')`" `"arquivo.mp3`""
