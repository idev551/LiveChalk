#!/usr/bin/env python3
"""Recorta uma gravação em MP3 por passo usando um SRT ou mapa JSON e FFmpeg local."""
import argparse
from contextlib import ExitStack
import json
import math
from pathlib import Path
import re
import shutil
import subprocess
import sys
import tempfile


def segundos(valor):
    if type(valor) in (int, float) and math.isfinite(valor) and valor >= 0:
        return valor
    if isinstance(valor, str):
        partes = re.fullmatch(r"(\d{2,}):([0-5]\d):([0-5]\d)[,.](\d{3})", valor)
        if partes:
            h, m, s, ms = map(int, partes.groups())
            return h * 3600 + m * 60 + s + ms / 1000
    sys.exit("Tempo inválido. Use segundos numéricos ou HH:MM:SS,mmm.")


def intervalos(arquivo):
    texto = arquivo.read_text(encoding="utf-8-sig").strip()
    if arquivo.suffix.lower() == ".srt":
        dados = []
        for bloco in re.split(r"\n[ \t]*\n+", texto):
            linhas = bloco.splitlines()
            if len(linhas) < 3 or not linhas[0].isdigit():
                sys.exit("Bloco SRT inválido. Confira o arquivo de transcrever.py.")
            dados.append(linhas[1].split(" --> "))
    elif arquivo.suffix.lower() == ".json":
        dados = json.loads(texto)
    else:
        sys.exit("Use o .srt de transcrever.py ou um mapa .json.")
    if not isinstance(dados, list) or not dados:
        sys.exit("Esperava uma lista de intervalos.")
    cortes = []
    for i, par in enumerate(dados, 1):
        if not isinstance(par, list) or len(par) != 2:
            sys.exit(f"Passo {i}: esperava [início, fim].")
        inicio, fim = map(segundos, par)
        if fim <= inicio:
            sys.exit(f"Passo {i}: o fim precisa ser posterior ao início.")
        cortes.append((inicio, fim))
    return cortes


# Aparar só o começo de cada lado preserva as pausas dentro da fala.
APARAR = "silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.08"


def main():
    ap = argparse.ArgumentParser(description=__doc__, allow_abbrev=False)
    ap.add_argument("gravacao", type=Path)
    ap.add_argument("tempos", type=Path, help="SRT (um bloco por passo) ou JSON de pares")
    ap.add_argument("--saida", type=Path, default=Path("audios"))
    ap.add_argument("--cortar-silencios", action="store_true", help="aparar somente as pontas")
    ap.add_argument("--substituir", action="store_true")
    args = ap.parse_args()
    ffmpeg = shutil.which("ffmpeg")
    if not ffmpeg:
        sys.exit("FFmpeg ausente. Peça permissão antes de instalar ou use gravações separadas.")
    if not args.gravacao.is_file():
        sys.exit("Gravação não encontrada.")
    cortes = intervalos(args.tempos)
    destinos = [args.saida / f"passo-{i:02}.mp3" for i in range(1, len(cortes) + 1)]
    for destino in destinos:
        if destino.is_symlink() or destino.is_dir() or destino.resolve() == args.gravacao.resolve():
            sys.exit(f"Destino inválido: {destino}")
        if destino.exists() and not args.substituir:
            sys.exit(f"{destino} já existe. Mude --saida ou use --substituir.")

    args.saida.mkdir(parents=True, exist_ok=True)
    with ExitStack() as temporarios:
        trechos = []
        for destino, (inicio, fim) in zip(destinos, cortes):
            with tempfile.NamedTemporaryFile(dir=args.saida, suffix=".mp3", delete=False) as tmp:
                trecho = Path(tmp.name)
            temporarios.callback(trecho.unlink, missing_ok=True)
            trechos.append(trecho)
            comando = [ffmpeg, "-nostdin", "-v", "error", "-y", "-abort_on", "empty_output",
                       "-ss", str(inicio), "-t", f"{fim - inicio:.6f}",
                       "-i", str(args.gravacao.resolve()), "-map", "0:a:0", "-map_metadata", "-1"]
            if args.cortar_silencios:
                comando += ["-af", f"{APARAR},areverse,{APARAR},areverse"]
            comando += ["-c:a", "libmp3lame", "-q:a", "2", str(trecho.resolve())]
            if subprocess.run(comando).returncode:
                sys.exit(f"Falha em {destino.name}. Confira os tempos e a presença de áudio.")
        for destino, trecho in zip(destinos, trechos):
            if args.substituir:
                trecho.replace(destino)
            else:
                with trecho.open("rb") as origem, destino.open("xb") as saida:
                    shutil.copyfileobj(origem, saida)
            print(destino)


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError, OverflowError) as erro:
        sys.exit(f"Não foi possível dividir a gravação: {erro}")
    except KeyboardInterrupt:
        sys.exit("Interrompido.")
