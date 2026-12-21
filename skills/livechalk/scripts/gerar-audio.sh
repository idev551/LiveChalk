#!/usr/bin/env bash
# Lê um .txt (UTF-8) e grava um .wav com "say" (macOS) ou "espeak-ng" (Linux, se já instalado).
# Não instala nada.
# Uso: bash gerar-audio.sh falas.txt [saida.wav]
set -euo pipefail

if [ $# -lt 1 ]; then echo "Uso: bash gerar-audio.sh falas.txt [saida.wav]" >&2; exit 1; fi
entrada="$1"
saida="${2:-${entrada%.*}.wav}"

[ -f "$entrada" ] || { echo "Arquivo não encontrado: $entrada" >&2; exit 1; }
[ -s "$entrada" ] || { echo "O arquivo está vazio: $entrada" >&2; exit 1; }
[ ! -e "$saida" ] || { echo "Já existe: $saida (escolha outro nome)." >&2; exit 1; }

if [ "$(uname)" = "Darwin" ] && command -v say >/dev/null 2>&1; then
  voz="$(say -v '?' | awk '/pt_BR/ { sub(/[[:space:]]+pt_BR.*/, ""); print; exit }')"
  if [ -n "$voz" ]; then
    say -v "$voz" -f "$entrada" -o "$saida" --file-format=WAVE --data-format=LEI16@22050
  else
    echo "Aviso: sem voz pt_BR instalada; usando a voz padrão." >&2
    say -f "$entrada" -o "$saida" --file-format=WAVE --data-format=LEI16@22050
  fi
elif command -v espeak-ng >/dev/null 2>&1; then
  espeak-ng -v pt-br -s 160 -f "$entrada" -w "$saida"
else
  echo "Nenhuma voz disponível: instale o espeak-ng (só com autorização da pessoa) ou use outro computador." >&2
  exit 1
fi
echo "Pronto: $saida"
