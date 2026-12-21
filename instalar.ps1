# Copia a skill para a pasta do agente. Ex.: .\instalar.ps1 -Agente claude
param(
  [ValidateSet("universal","claude","antigravity","openclaw","hermes","continue","trae")]
  [string]$Agente = "universal",
  [string]$Destino
)
$ErrorActionPreference = "Stop"
$pastas = @{
  universal = ".agents\skills"; claude = ".claude\skills"; antigravity = ".gemini\config\skills"
  openclaw = ".openclaw\skills"; hermes = ".hermes\skills"; continue = ".continue\skills"; trae = ".trae\skills"
}
if (-not $Destino) { $Destino = Join-Path $HOME $pastas[$Agente] }
$alvo = Join-Path $Destino "livechalk"
if (Test-Path $alvo) { Write-Host "Ja existe: $alvo  (apague essa pasta para reinstalar)"; exit 1 }
New-Item -ItemType Directory -Force $Destino | Out-Null
Copy-Item -Recurse (Join-Path $PSScriptRoot "skills\livechalk") $alvo
Write-Host "Instalado em $alvo. Abra uma sessao nova no agente."
