# Narração por passo

Escolha a voz com a pessoa ao preparar o quadro. O padrão é sem voz. O botão **voz** só toca arquivos: gravação da própria pessoa ou áudio gerado por um serviço ou app que o agente consiga usar (ElevenLabs ou outro). Não há voz do navegador. A escolha vale para a montagem do HTML.

## Prepare o roteiro

1. Escreva uma fala por passo, na ordem de apresentação. Leia em voz alta, simplifique frases longas e confira nomes e números com a pessoa. Resolva os pontos marcados `CONFIRMAR` antes de gravar.
2. Preencha `falas` em cada etapa. Entregue também o roteiro para gravação ou aprovação, com pausas e pronúncias combinadas. Numere os passos continuamente entre etapas, de 01 até o último.
3. Sem voz, omita `audios`. Com voz, prepare um MP3 por passo. Nunca clone a voz de outra pessoa sem autorização.

Os comandos usam Python 3 e caminhos relativos à pasta da skill. Ajuste os caminhos para trabalhar na pasta do projeto da pessoa. Os três scripts de áudio usam só a biblioteca padrão do Python. A divisão chama o FFmpeg já instalado. A transcrição tem requisitos próprios em [material.md](material.md).

## Gravação da própria pessoa

**Para quem grava.** Escolha um cômodo silencioso e com pouco eco. Deixe o microfone a um palmo da boca, levemente de lado, e mantenha a distância. Grave dez segundos e escute de fones para conferir volume e ruído. Leia o roteiro em ritmo de conversa, sem dizer a numeração. Deixe dois segundos de silêncio entre passos. Se errar, faça uma pausa e repita a frase inteira. Envie a gravação original.

**Para o agente.** Guarde o original. Transcreva localmente com `scripts/transcrever.py` seguindo [material.md](material.md). Peça autorização antes de qualquer instalação ou download de modelo. Compare o texto e os tempos do SRT com o roteiro. Uma legenda pode conter várias frases ou apenas parte de uma fala.

Se cada bloco corresponder a um passo, use o SRT diretamente.

```sh
python scripts/dividir-gravacao.py gravacao.m4a gravacao.srt --saida audios
```

Se precisar reunir legendas, separar falas ou descartar erros, monte `mapa.json` com um par `[início, fim]` por passo, na ordem do quadro. Use segundos desde o começo do arquivo ou horários do SRT. Deixe uma pequena margem para preservar consoantes.

```json
[[0.4, 5.8], [7.1, 13.9], ["00:00:16,000", "00:00:21,500"]]
```

```sh
python scripts/dividir-gravacao.py gravacao.m4a mapa.json --saida audios --cortar-silencios
```

A opção `--cortar-silencios` apara as pontas e preserva as pausas internas. Escute os cortes e ajuste o mapa se sumir alguma sílaba. Sem FFmpeg, peça permissão antes de instalar conforme a regra da skill. Nunca instale sozinho. Pode pedir um arquivo por passo ou seguir sem voz.

## Outros serviços e apps

Qualquer gerador de voz que o agente consiga usar serve: basta entregar um MP3 por passo (`passo-01.mp3`, `passo-02.mp3`...) e seguir a sincronização abaixo. Confira a licença dele antes e peça autorização para instalar ou enviar texto.

## ElevenLabs opcional

A ElevenLabs é um serviço externo com conta própria. Segundo a [central de ajuda oficial](https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform), o plano gratuito **não permite nenhum uso comercial** e exige crédito ("elevenlabs.io" ou "11.ai" no título) ao publicar; áudio feito no gratuito continua sem uso comercial mesmo depois de assinar. Os planos pagos incluem licença comercial (com exceções, como recursos beta). Divulgar marca, atender cliente ou dar aula paga tende a ser comercial, mesmo sem publicar na internet; trabalho de escola, em geral, não. Avise isso antes de gerar. Confira também os [termos oficiais](https://elevenlabs.io/terms-of-use) e na [orientação sobre publicação](https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform). Confira na conta a voz disponível, as permissões de uso e a cota antes de gerar.

1. Salve apenas o texto a narrar em UTF-8, uma fala por linha de `falas.txt`, sem títulos, numeração ou linhas vazias. Também serve um JSON como `["Primeira fala.", "Segunda fala."]` ou `{"falas": ["Primeira fala.", "Segunda fala."]}`.
2. Peça à pessoa que escolha uma voz autorizada e configure `ELEVENLABS_API_KEY` no ambiente da sessão que executará o script. Passe em `--voz` o ID ou o nome da voz, inclusive uma voz clonada na própria conta. Nunca peça a chave no chat, imprima o ambiente ou grave a chave em comandos, arquivos, HTML ou logs.
3. Mostre à pessoa o roteiro final e a soma de caracteres das falas, sem espaços das pontas nem separadores. Explique que o texto sai do computador para a ElevenLabs, pode ser armazenado pelo serviço e consome a cota da conta. Peça autorização explícita para esse envio. Sem autorização, siga sem voz.

```sh
python scripts/gerar-voz-elevenlabs.py falas.txt --voz "Nome ou ID da voz" --saida audios
```

Para pausas dentro de uma fala, use `<break time="1.0s" />` (até 3 segundos; conta caracteres). O script mostra a contagem e pede confirmação antes de enviar. Use `--sim` **somente** se a pessoa já tiver autorizado esse envio. Se o texto mudar, confirme de novo. Em caso de falha, confira o consumo e os arquivos já gerados antes de repetir. Os dois geradores de MP3 recusam destinos existentes sem `--substituir`.

Conforme a documentação de [autenticação](https://elevenlabs.io/docs/api-reference/authentication), [síntese](https://elevenlabs.io/docs/api-reference/text-to-speech/convert) e [modelos](https://elevenlabs.io/docs/overview/models), o script envia uma requisição POST por passo a `/v1/text-to-speech/{voice_id}`, com a chave no cabeçalho `xi-api-key`, o modelo `eleven_multilingual_v2` (até 10.000 caracteres por fala) e saída `mp3_44100_128`. **CONFIRMAR** a geração real na conta autorizada.

## Sincronize e entregue um arquivo só

1. Confira se cada `passo-01.mp3`, `passo-02.mp3` e assim por diante corresponde ao momento em que o desenho aparece. Ajuste `falas` ao texto efetivamente narrado.
2. Na cópia do quadro, preencha `audios` como em [componentes.md](componentes.md). A primeira etapa usa os arquivos 01 a 03, a segunda usa 04 a 06 e assim por diante. Use listas JSON com aspas duplas, sem vírgula depois do último item dentro da lista. Deixe caminhos com `/` na pasta do HTML ou numa subpasta.
3. Execute o comando abaixo. Ele preserva o original, exige um nome novo, mantém as URIs de áudio existentes e informa o tamanho final. Avise a pessoa do tamanho antes de entregar, pois base64 acrescenta cerca de um terço ao tamanho dos áudios. Qualquer pessoa com o HTML poderá extrair a gravação.

```sh
python scripts/embutir-audio.py quadro.html quadro-narrado.html
```

4. Abra a versão final fora da pasta dos MP3, sem internet. No quadro inteiro, pressione **L** para ligar a voz e **A** para apresentar. Confira a ordem, as trocas de etapa, o final de cada fala e a interrupção ao mudar de passo ou desligar **L**. O avanço respeita o tempo mínimo do desenho e espera a narração. Se o arquivo falhar ou não iniciar em oito segundos, o quadro avisa e segue sem som naquele passo. Depois de iniciada a reprodução, a proteção libera o avanço após a duração mais dez segundos, com teto de dez minutos por passo (130 segundos se a duração for desconhecida).
