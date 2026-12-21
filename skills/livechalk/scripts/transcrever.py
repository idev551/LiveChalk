#!/usr/bin/env python3
"""Transcreve um arquivo de áudio ou vídeo para .txt e .srt, localmente, em CPU.

Precisa do faster-whisper (veja instalar-transcritor.ps1 ou .sh).
"""
import argparse
import sys
from pathlib import Path

TAMANHOS = {"tiny": "75 MB", "base": "145 MB", "small": "480 MB",
            "medium": "1,5 GB", "large-v3": "3 GB"}


def tempo(segundos):
    ms = int(round(segundos * 1000))
    horas, ms = divmod(ms, 3_600_000)
    minutos, ms = divmod(ms, 60_000)
    seg, ms = divmod(ms, 1000)
    return f"{horas:02}:{minutos:02}:{seg:02},{ms:03}"


def autorizado(modelo):
    print(f"O modelo '{modelo}' ainda não está neste computador.")
    print(f"Download aproximado: {TAMANHOS[modelo]} (fonte oficial: Hugging Face).")
    if not sys.stdin.isatty():
        print("Com o OK da pessoa, rode de novo com --baixar-modelo.")
        return False
    try:
        return input("Baixar agora? (s/N) ").strip().lower() in ("s", "sim")
    except EOFError:
        return False


def main():
    for saida in (sys.stdout, sys.stderr):
        saida.reconfigure(errors="replace", **({} if saida.isatty() else {"encoding": "utf-8"}))

    ap = argparse.ArgumentParser(description="Transcreve áudio ou vídeo para .txt e .srt.")
    ap.add_argument("arquivo", type=Path, help="arquivo de áudio ou vídeo")
    ap.add_argument("--modelo", default="small", choices=TAMANHOS, help="padrão: small")
    ap.add_argument("--idioma", default="pt", help="padrão: pt; 'auto' detecta")
    ap.add_argument("--saida", type=Path, help="pasta de saída (padrão: a do arquivo)")
    ap.add_argument("--baixar-modelo", action="store_true",
                    help="baixa o modelo sem perguntar (só com autorização)")
    ap.add_argument("--substituir", action="store_true", help="sobrescreve .txt e .srt")
    args = ap.parse_args()

    if not args.arquivo.is_file():
        sys.exit(f"Arquivo não encontrado: {args.arquivo}")
    pasta = args.saida or args.arquivo.parent
    txt = pasta / (args.arquivo.stem + ".txt")
    srt = pasta / (args.arquivo.stem + ".srt")
    existentes = [p for p in (txt, srt) if p.exists()]
    if existentes and not args.substituir:
        sys.exit("Já existe: " + ", ".join(map(str, existentes))
                 + "\nUse --substituir ou --saida com outra pasta.")

    try:
        from faster_whisper import WhisperModel
    except ImportError:
        sys.exit("faster-whisper não encontrado neste Python.\n"
                 "Rode instalar-transcritor (.ps1 ou .sh) e use o Python de ~/.livechalk/venv.")

    opcoes = {"device": "cpu", "compute_type": "int8"}
    try:
        modelo = WhisperModel(args.modelo, local_files_only=True, **opcoes)
    except Exception:
        if not (args.baixar_modelo or autorizado(args.modelo)):
            sys.exit(2)
        print("Baixando o modelo...")
        try:
            modelo = WhisperModel(args.modelo, **opcoes)
        except Exception as erro:
            sys.exit(f"Não consegui baixar ou abrir o modelo: {erro}")

    print(f"Transcrevendo {args.arquivo.name} em CPU (pode demorar)...")
    linhas, legendas = [], []
    try:
        trechos, info = modelo.transcribe(
            str(args.arquivo), vad_filter=True,
            language=None if args.idioma == "auto" else args.idioma)
        for trecho in trechos:
            frase = trecho.text.strip()
            if not frase:
                continue
            linhas.append(frase)
            legendas.append(f"{len(linhas)}\n{tempo(trecho.start)} --> {tempo(trecho.end)}\n{frase}\n")
            print(f"  {tempo(trecho.end)[:8]} de {tempo(info.duration)[:8]}", flush=True)
    except Exception as erro:
        sys.exit(f"Não consegui transcrever (o arquivo tem áudio e está íntegro?): {erro}")

    if not linhas:
        sys.exit("Nenhuma fala encontrada. Nada foi gravado.")
    pasta.mkdir(parents=True, exist_ok=True)
    txt.write_text("\n".join(linhas) + "\n", encoding="utf-8")
    srt.write_text("\n".join(legendas), encoding="utf-8")
    print(f"Pronto:\n  {txt}\n  {srt}\nConfira nomes, números e termos técnicos.")


if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        sys.exit("\nInterrompido. Nada foi gravado.")
