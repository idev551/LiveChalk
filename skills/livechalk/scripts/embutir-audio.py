#!/usr/bin/env python3
"""Cria um novo HTML LiveChalk com os arquivos de audios embutidos em base64."""
import argparse
import base64
import json
from pathlib import Path
import re
import sys
from urllib.parse import unquote

TIPOS = {".mp3": "mpeg", ".wav": "wav", ".ogg": "ogg", ".opus": "ogg",
         ".m4a": "mp4", ".aac": "aac", ".webm": "webm", ".flac": "flac"}

# Reconhecer apenas a chave no objeto de dados, sem executar o JavaScript.
CAMPO = re.compile(
    r'''(?P<campo>(?:\baudios|"audios"|'audios')\s*:\s*)'''
    r'''|//[^\n]*|/\*.*?\*/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\x60(?:\\.|[^\x60\\])*\x60''',
    re.DOTALL)


def embutir(caminho, pasta):
    if not isinstance(caminho, str):
        sys.exit("Cada áudio deve ser um caminho entre aspas duplas ou uma string vazia.")
    caminho = caminho.strip()
    if not caminho or caminho.lower().startswith("data:audio/"):
        return caminho
    local = unquote(caminho)
    if local.startswith(("/", "\\")) or ":" in local or "\\" in local:
        sys.exit("Use caminhos relativos com /, sem URLs externas.")
    arquivo = (pasta / local).resolve()
    if pasta not in arquivo.parents or not arquivo.is_file():
        sys.exit(f"Áudio ausente ou fora da pasta do HTML: {caminho}")
    tipo = TIPOS.get(arquivo.suffix.lower())
    if not tipo or not arquivo.stat().st_size:
        sys.exit(f"Formato desconhecido ou arquivo vazio: {caminho}")
    conteudo = base64.b64encode(arquivo.read_bytes()).decode("ascii")
    return f"data:audio/{tipo};base64,{conteudo}"


def converter(html, pasta):
    projeto = re.search(r"^const projeto\s*=\s*\{.*?^\};", html, re.MULTILINE | re.DOTALL)
    if not projeto:
        sys.exit("Bloco const projeto do LiveChalk não encontrado.")
    dados = projeto.group()
    partes = []
    inicio = 0
    total = 0
    for chave in CAMPO.finditer(dados):
        if not chave["campo"]:
            continue
        lista, fim = json.JSONDecoder().raw_decode(dados, chave.end())
        if not isinstance(lista, list):
            sys.exit("Use uma lista JSON de caminhos em audios.")
        novos = [embutir(item, pasta) for item in lista]
        total += sum(bool(item) for item in novos)
        partes.append(dados[inicio:chave.end()])
        partes.append(json.dumps(novos, ensure_ascii=False).replace("<", "\\u003c"))
        inicio = fim
    if not total:
        sys.exit("Preencha audios nas etapas do projeto antes de embutir.")
    return html[:projeto.start()] + "".join(partes) + dados[inicio:] + html[projeto.end():], total


def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("html", type=Path)
    ap.add_argument("saida", type=Path, help="novo arquivo HTML")
    args = ap.parse_args()
    if args.saida.exists() or args.saida.is_symlink():
        sys.exit("Escolha um nome novo. O arquivo de saída já existe.")
    original = args.html.read_bytes()
    html, total = converter(original.decode("utf-8"), args.html.resolve().parent)
    resultado = html.encode("utf-8")
    print(f"{total} áudio(s). Tamanho do HTML: {len(original):,} -> {len(resultado):,} bytes "
          f"({len(resultado) / 1048576:.2f} MiB). Confira o limite de envio.")
    with args.saida.open("xb") as novo:
        novo.write(resultado)


if __name__ == "__main__":
    try:
        main()
    except json.JSONDecodeError:
        sys.exit("Use audios em formato JSON com aspas duplas e sem vírgula final na lista.")
    except (OSError, ValueError) as erro:
        sys.exit(f"Não foi possível embutir o áudio: {erro}")
