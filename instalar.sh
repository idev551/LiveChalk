#!/bin/sh
# Uso: sh instalar.sh [universal|claude|antigravity|openclaw|hermes|continue|trae] [pasta-destino]
set -e
case "${1:-universal}" in
  universal) p=.agents/skills ;; claude) p=.claude/skills ;; antigravity) p=.gemini/config/skills ;;
  openclaw) p=.openclaw/skills ;; hermes) p=.hermes/skills ;; continue) p=.continue/skills ;; trae) p=.trae/skills ;;
  *) echo "Agente desconhecido: $1"; exit 1 ;;
esac
destino="${2:-$HOME/$p}"
alvo="$destino/livechalk"
[ -e "$alvo" ] && { echo "Ja existe: $alvo (apague essa pasta para reinstalar)"; exit 1; }
mkdir -p "$destino"
cp -R "$(dirname "$0")/skills/livechalk" "$alvo"
echo "Instalado em $alvo. Abra uma sessao nova no agente."
