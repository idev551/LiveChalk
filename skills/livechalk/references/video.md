# Vídeo do quadro

O mesmo arquivo HTML vira um MP4, no tempo que a pessoa escolher. Faça só depois de a apresentação estar aprovada: o vídeo é uma gravação dela, passo a passo.

## Antes de gerar

1. Pergunte só o que ainda falta, numa mensagem só (não repita o que a pessoa já respondeu): **tempo** (ex.: 1:30), **formato** (16:9 para YouTube, TV e reunião; 9:16 para Reels, Stories, Shorts e TikTok; 1:1 para feed) e se quer **voz** ou **música**.
2. Veja se o tempo cabe, sem gerar nada:

```
node scripts/gerar-video.mjs quadro.html --duracao 1:30 --so-tempo
```

O script mostra quanto dura cada passo, o mínimo e o tempo calmo. **Vídeo corrido não serve**: abaixo do mínimo ele se recusa. Se faltar tempo, sugira o tempo calmo ou corte passos; não acelere. Sem tempo escolhido, use o calmo.

## Gerar

```
node scripts/gerar-video.mjs quadro.html --duracao 1:30
node scripts/gerar-video.mjs quadro.html --duracao 1:30 --formato 9:16 --musica trilha.mp3
```

- Sai `quadro.mp4` ao lado do HTML. Outras opções: `--saida`, `--fps`, `--volume-musica`, `--sem-voz`, `--sem-marca`, `--substituir`.
- Voz: se o quadro já tem `audios` (veja [voz.md](voz.md)), cada fala entra no passo certo e o passo espera a fala acabar.
- Música: só arquivo da pessoa ou com licença livre. Confirme a licença se o vídeo for comercial.
- A geração leva mais ou menos o tempo do próprio vídeo (1:30 saiu em cerca de 2 minutos num PC de 12 núcleos). Avise antes e rode em segundo plano, se puder.

## Com o boneco apresentador

Se o quadro tem `apresentador` (veja [componentes.md](componentes.md)), os truques entram no vídeo e **somam** de 2 a 5 segundos por troca de etapa ao mínimo, sem encurtar a leitura. Confira com `--so-tempo`. Tempo curto: use truques rápidos (`girar`, `pintar`, `chutar`) ou `truque: "nenhum"` em algumas etapas.

## O quadro se adapta ao formato

Se o destino já era Reels ou TikTok desde o começo, o quadro nasce em pé (`formato: "9:16"`, em [criar.md](criar.md)) e o script percebe sozinho: não precisa de `--formato`.

Para o quadro normal, um só serve para todos os formatos. Não refaça nem duplique o HTML: rode o script de novo com outro `--formato` e outro `--saida`.

| Formato | Tamanho | O que muda |
| --- | --- | --- |
| `16:9` (padrão) | 1920x1080 | A etapa inteira aparece na tela |
| `9:16` | 1080x1920 | A câmera chega perto do que entra em cada passo, o título fica fixo em cima e a etapa abre inteira no último passo |
| `1:1` | 1080x1080 | Igual ao 9:16, com menos altura |

- Se a pessoa disse onde vai postar, escolha o formato por ela e avise. Se quer para vários lugares, gere um arquivo por formato.
- No 9:16 o alto e o pé ficam livres para os botões do Reels e do TikTok.
- O tempo mínimo é um pouco maior de perto: confira cada formato com `--so-tempo`.
- Fica melhor quando cada coisa entra na sua própria peça, com `q(passo, atraso)`: é por elas que a câmera se guia. Peça que ocupa a etapa toda não tem como chegar perto.

## O que precisa ter

Node 22 ou mais novo, `ffmpeg` e Edge ou Chrome. O script não instala nada. Se faltar algo, peça autorização antes (no Windows: `winget install Gyan.FFmpeg`). Sem acesso a comandos, ofereça gravar a tela com a apresentação automática (**M** e depois **A**).

## Conferir

Abra o MP4: o começo mostra o quadro inteiro, a câmera não corta o que está entrando, cada passo dá tempo de ler, nada aparece cortado, o final volta ao quadro inteiro e a voz não passa por cima do passo seguinte. Se não assistiu, diga que não conferiu.
