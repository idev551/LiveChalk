# Lê um .txt (UTF-8) e grava um .wav com a voz nativa do Windows. Não instala nada.
# Uso: powershell -ExecutionPolicy Bypass -File gerar-audio.ps1 -Entrada falas.txt [-Saida falas.wav] [-Velocidade 0] [-Substituir]
param(
    [Parameter(Mandatory = $true)][string]$Entrada,
    [string]$Saida,
    [ValidateRange(-10, 10)][int]$Velocidade = 0,
    [switch]$Substituir
)
$ErrorActionPreference = "Stop"

if (-not (Test-Path -LiteralPath $Entrada -PathType Leaf)) { Write-Host "Arquivo não encontrado: $Entrada"; exit 1 }
$Entrada = (Resolve-Path -LiteralPath $Entrada).ProviderPath
if (-not $Saida) { $Saida = [IO.Path]::ChangeExtension($Entrada, ".wav") }
$Saida = $ExecutionContext.SessionState.Path.GetUnresolvedProviderPathFromPSPath($Saida)
if ($Saida -eq $Entrada) { Write-Host "A saída não pode ser o próprio arquivo de entrada."; exit 1 }
if ((Test-Path -LiteralPath $Saida) -and -not $Substituir) { Write-Host "Já existe: $Saida (use -Substituir)."; exit 1 }

$texto = [IO.File]::ReadAllText($Entrada, [Text.Encoding]::UTF8)
if (-not $texto.Trim()) { Write-Host "O arquivo está vazio: $Entrada"; exit 1 }

$voz = $null
try {
    Add-Type -AssemblyName System.Speech
    $voz = New-Object System.Speech.Synthesis.SpeechSynthesizer
    $instaladas = @($voz.GetInstalledVoices() | Where-Object { $_.Enabled } | ForEach-Object { $_.VoiceInfo })
    $pt = @($instaladas | Where-Object { $_.Culture.Name -eq "pt-BR" }) + @($instaladas | Where-Object { $_.Culture.Name -like "pt-*" })
    if ($pt.Count) { $voz.SelectVoice($pt[0].Name) }
    else { Write-Warning "Não há voz em português instalada; usando a voz padrão. A pronúncia vai sair errada." }
    $voz.Rate = $Velocidade
    $voz.SetOutputToWaveFile($Saida)
    $voz.Speak($texto)
    Write-Host "Pronto: $Saida (voz: $($voz.Voice.Name))"
}
catch {
    Write-Host "Não consegui gerar o áudio: $($_.Exception.Message)"
    exit 1
}
finally {
    if ($voz) { $voz.Dispose() }
}
