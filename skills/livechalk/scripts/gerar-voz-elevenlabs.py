#!/usr/bin/env python3
"""Gera um MP3 por passo com autorização para enviar as falas à ElevenLabs."""
import argparse
import http.client
import json
import os
from pathlib import Path
import re
import sys


def ler_falas(arquivo):
    texto = arquivo.read_text(encoding="utf-8-sig")
    if arquivo.suffix.lower() == ".json":
        falas = json.loads(texto)
        if isinstance(falas, dict):
            falas = falas.get("falas")
    elif arquivo.suffix.lower() == ".txt":
        falas = texto.splitlines()
    else:
        sys.exit("Use .txt ou .json em UTF-8.")
    if not isinstance(falas, list) or not falas:
        sys.exit("Esperava uma lista de falas, uma por passo.")
    for i, fala in enumerate(falas, 1):
        if not isinstance(fala, str) or not 1 <= len(fala.strip()) <= 10000:
            sys.exit(f"Passo {i}: use de 1 a 10.000 caracteres de texto.")
    return [fala.strip() for fala in falas]


def achar_voz(nome, chave):
    """Devolve o ID da voz com esse nome na conta; se não houver, usa o valor como ID."""
    conexao = http.client.HTTPSConnection("api.elevenlabs.io", timeout=90)
    try:
        conexao.request("GET", "/v1/voices", headers={"xi-api-key": chave})
        resposta = conexao.getresponse()
        if resposta.status != 200:
            sys.exit(f"ElevenLabs respondeu HTTP {resposta.status} ao listar as vozes.")
        vozes = json.loads(resposta.read()).get("voices", [])
    except (OSError, http.client.HTTPException, ValueError):
        sys.exit("Falha ao listar as vozes da conta.")
    finally:
        conexao.close()
    achadas = [v["voice_id"] for v in vozes if v.get("name", "").casefold() == nome.casefold()]
    if len(achadas) > 1:
        sys.exit("Há mais de uma voz com esse nome. Use o ID.")
    voz = achadas[0] if achadas else nome
    if not re.fullmatch(r"[A-Za-z0-9_-]+", voz):
        sys.exit("Voz não encontrada na conta.")
    return voz


def gerar(voz, texto, chave):
    # Conexão direta, sem repassar a chave em redirecionamentos.
    conexao = http.client.HTTPSConnection("api.elevenlabs.io", timeout=90)
    try:
        corpo = json.dumps({"text": texto, "model_id": "eleven_multilingual_v2"})
        conexao.request("POST", f"/v1/text-to-speech/{voz}?output_format=mp3_44100_128",
                        body=corpo.encode("utf-8"),
                        headers={"Content-Type": "application/json", "xi-api-key": chave})
        resposta = conexao.getresponse()
        if resposta.status != 200:
            sys.exit(f"ElevenLabs respondeu HTTP {resposta.status}. Confira conta, voz e cota.")
        audio = resposta.read()
        # Um MP3 pode começar pela etiqueta ID3 ou diretamente por um quadro MPEG.
        if not audio.startswith(b"ID3") and not (
                len(audio) >= 4 and audio[0] == 0xFF and audio[1] & 0xE6 == 0xE2):
            sys.exit("A resposta da ElevenLabs não parece ser um MP3.")
        return audio
    except (OSError, http.client.HTTPException, ValueError):
        # Não exibir cabeçalhos, resposta ou mensagem da exceção.
        sys.exit("Falha na comunicação com a ElevenLabs. Confira o consumo antes de repetir.")
    finally:
        conexao.close()


def main():
    ap = argparse.ArgumentParser(description=__doc__, allow_abbrev=False)
    ap.add_argument("roteiro", type=Path, help="TXT com uma fala por linha ou lista JSON")
    ap.add_argument("--voz", required=True, help="nome ou ID da voz na sua conta")
    ap.add_argument("--saida", type=Path, default=Path("audios"))
    ap.add_argument("--substituir", action="store_true", help="sobrescrever MP3 existentes")
    ap.add_argument("--sim", action="store_true", help="só com autorização prévia da pessoa")
    args = ap.parse_args()
    falas = ler_falas(args.roteiro)
    destinos = [args.saida / f"passo-{i:02}.mp3" for i in range(1, len(falas) + 1)]
    for destino in destinos:
        if destino.is_symlink() or destino.is_dir():
            sys.exit(f"Destino inválido: {destino.name}")
        if destino.exists() and not args.substituir:
            sys.exit(f"{destino.name} já existe. Mude --saida ou use --substituir.")

    print(f"{len(falas)} falas, {sum(map(len, falas))} caracteres. "
          "O texto sairá do computador para a ElevenLabs e poderá consumir sua cota.", flush=True)
    chave = os.environ.get("ELEVENLABS_API_KEY", "").strip()
    if not chave:
        sys.exit("Defina ELEVENLABS_API_KEY no ambiente da sessão.")
    if not args.sim:
        try:
            autorizado = input("Autoriza o envio? (s/N) ").strip().lower() in ("s", "sim")
        except EOFError:
            autorizado = False
        if not autorizado:
            sys.exit("Cancelado. Nenhum texto enviado.")

    voz = achar_voz(args.voz, chave)
    args.saida.mkdir(parents=True, exist_ok=True)
    for destino, fala in zip(destinos, falas):
        print(f"Gerando {destino.name}...", flush=True)
        audio = gerar(voz, fala, chave)
        with destino.open("wb" if args.substituir else "xb") as arquivo:
            arquivo.write(audio)


if __name__ == "__main__":
    try:
        main()
    except (OSError, ValueError):
        sys.exit("Confira o roteiro UTF-8, o formato e as permissões da pasta de saída.")
    except KeyboardInterrupt:
        sys.exit("Interrompido. Confira os passos já gerados antes de repetir.")
