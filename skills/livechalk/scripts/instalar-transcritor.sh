#!/usr/bin/env bash
# Instala o faster-whisper (licença MIT) em um ambiente próprio: ~/.livechalk/venv
# O LiveChalk não redistribui o pacote nem modelos: tudo vem das fontes oficiais.
# Uso: bash instalar-transcritor.sh [--sim]
#   --sim pula a pergunta. Use só se a pessoa já autorizou o download.
set -euo pipefail

venv="$HOME/.livechalk/venv"

base=""
for candidato in python3 python; do
  if "$candidato" -c "import sys; sys.exit(0 if sys.version_info >= (3, 9) else 1)" >/dev/null 2>&1; then
    base="$candidato"
    break
  fi
done
if [ -z "$base" ]; then
  echo "Não encontrei Python 3.9 ou mais novo. Instale pelo site oficial ou pelo gerenciador do sistema." >&2
  exit 1
fi

echo "Será instalado o faster-whisper (licença MIT), baixado do PyPI, em $venv"
echo "Download aproximado: 200 MB (pacote e dependências)."
echo "O modelo de voz é baixado depois, com nova confirmação (small: cerca de 480 MB)."
if [ "${1:-}" != "--sim" ]; then
  resposta=""
  read -r -p "Baixar e instalar agora? (s/N) " resposta || true
  case "$resposta" in
    s|S|sim|Sim|SIM) ;;
    *) echo "Cancelado. Nada foi baixado."; exit 2 ;;
  esac
fi

if [ ! -x "$venv/bin/python" ] && [ ! -x "$venv/Scripts/python.exe" ]; then
  "$base" -m venv "$venv" || { echo "Não consegui criar o ambiente (no Debian/Ubuntu falta o pacote python3-venv)." >&2; exit 1; }
fi
py="$venv/bin/python"
[ -x "$py" ] || py="$venv/Scripts/python.exe"
"$py" -m pip install faster-whisper

echo
echo "Pronto. Para transcrever:"
echo "  \"$py\" \"$(cd "$(dirname "$0")" && pwd)/transcrever.py\" \"arquivo.mp3\""
