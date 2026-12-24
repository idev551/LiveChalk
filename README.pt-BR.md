<div align="center">

<img src="docs/banner.svg" alt="LiveChalk: quadros animados em um único arquivo HTML" width="100%">

**Português (BR)** · [English](README.md)

[![Licença: uso livre, sem revenda](https://img.shields.io/badge/licen%C3%A7a-uso%20livre%2C%20sem%20revenda-f59e42)](LICENSE.md)
![Um arquivo HTML](https://img.shields.io/badge/entrega-1%20arquivo%20HTML-4ade80)
![Quadro funciona offline](https://img.shields.io/badge/quadro-offline-60a5fa)
![Sem bibliotecas no quadro](https://img.shields.io/badge/quadro-sem%20bibliotecas-e8efe9)
[![Formato Agent Skills](https://img.shields.io/badge/formato-Agent%20Skills-7c6cf0)](https://agentskills.io)

[Começar](#comecar) · [Instalar](#instalar) · [Usar](#usar) · [Pedir](#pedir) · [Vídeo](#video) · [Estudo e áudio](#estudo) · [Editar](#editar) · [Problemas](#problemas) · [Licença](#licenca)

</div>

**Um quadro animado em um único arquivo `.html`, que abre sem internet, pode ser editado e é apresentado ao vivo. Quem monta é o agente de IA que você já usa**, com a skill deste repositório. Se preferir, dá para montar na mão.

<div align="center">
<img src="docs/img/quadro.png" alt="Quadro aberto em uma etapa, com desenho à mão, painel de passos, ferramentas e barra de navegação" width="92%">
</div>

| Visão geral | Biblioteca | Roteiro do apresentador |
|:---:|:---:|:---:|
| <img src="docs/img/visao.png" alt="Visão geral com seis etapas ligadas por setas"> | <img src="docs/img/biblioteca.png" alt="Biblioteca de emojis, ícones e animações"> | <img src="docs/img/roteiro.png" alt="Roteiro com a fala atual, a próxima e o cronômetro"> |

Os prints são do [exemplo da padaria](exemplos/site-de-padaria.html), um projeto fictício.

<div align="center">

**🎥 A mesma apresentação também vira vídeo**, deitado (16:9) ou em pé (9:16), no tempo que você escolher.

<a href="https://idev551.github.io/LiveChalk/#video"><img src="docs/video/exemplo.gif" alt="O mesmo quadro da padaria em vídeo deitado e em vídeo em pé, lado a lado" width="92%"></a>

</div>

## ✨ O que tem

| | Recurso | Resumo |
|---|---|---|
| 📄 | Um arquivo só | abre com dois cliques no navegador, sem instalar nada e sem internet |
| 🧩 | Etapas e passos | visão geral, até 6 etapas, 3 passos e um desenho próprio em cada |
| 🎬 | Animações | câmera, texto sendo escrito, traços, bolinhas nas setas, confetes |
| 🖊️ | Ao vivo | caneta, borracha, zoom e carimbos durante a conversa |
| 🧰 | Biblioteca (`B`) | 353 emojis, 205 ícones de traço, 39 bonecos, 50 cenas animadas e 22 animações |
| 🖥️ | Apresentação (`M`) | esconde o que sobra e avança no clique |
| 📝 | Roteiro (`N`) | fala atual, próxima fala e cronômetro |
| 🔊 | Voz (`L`) | toca a sua gravação ou um áudio gerado por um serviço (ElevenLabs ou outro); precisa desse áudio |
| 🏋️ | Bonecos em ação | escrevem, puxam a seta, apresentam, agacham, levantam barra, correm e mais (aba **Bonecos**, tecla `B`) |
| 🧩 | Criar mais | o seu agente cria ações, ícones, animações, cenas e roteiros com o [guia de criação](skills/livechalk/references/criar.md) |
| ▶️ | Automático (`A`) | avança sozinho |
| 🦵 | Boneco apresentador | puxa, chuta, pinta, gira ou deixa cair o quadro para trazer a próxima etapa; peça "com o boneco apresentador" |
| 🎥 | [Vídeo](#video) | a apresentação vira MP4 em 16:9, 9:16 ou quadrado, no tempo que você escolher |
| 📚 | Estudo | folha de estudo, PDF, áudio e transcrição |

<a name="comecar"></a>

## 🚀 Começar em 1 minuto

**Só quer ver?** Abra a [demonstração no navegador](https://idev551.github.io/LiveChalk/demo.html). Ou baixe o repositório (**Code > Download ZIP**), extraia e abra `exemplos/site-de-padaria.html` no navegador. No GitHub, o link mostra o código, não o quadro.

**Quer um quadro seu?** [Instale a skill](#instalar), abra uma sessão nova no agente e peça:

```text
Use o LiveChalk para fazer um quadro animado sobre [assunto] para [público].
```

<a name="instalar"></a>

## 📦 Instalar

Só é necessário para usar com um agente de IA. Escolha **um** método (instalar por dois cria a skill em dobro).

| Onde você usa | Método |
|---|---|
| claude.ai / app (chat) | A, B, C |
| Claude Code, terminal | D |
| Claude Code no app (aba Code) | E |
| Codex | F |
| Copiar a pasta / outros agentes | G |

Os nomes de botões estão em inglês, como na documentação oficial; a sua tela pode variar um pouco.

### A) Colando o pedido no chat do Claude (claude.ai ou app, aba de chat)

É o jeito mais curto, mas **depende de o chat conseguir abrir o link e criar arquivos**. Não é um instalador oficial: se não der, use o método B.

1. Em **Settings > Capabilities**, ligue **Code execution and file creation** (skills precisam disso).
2. Abra uma conversa nova, cole o texto abaixo e envie.
3. Se ele entregar um arquivo `.skill` ou `.zip`, use o botão de salvar/adicionar que aparecer. Se não houver botão, baixe o arquivo e siga o método B.
4. Se ele disser que não consegue abrir o link, use o método B.

```text
Quero instalar a skill LiveChalk, do repositório https://github.com/idev551/LiveChalk (pasta skills/livechalk). Empacote a pasta inteira, sem mudar o conteúdo, em um arquivo .skill para eu adicionar à minha conta. Se você não conseguir abrir o repositório, avise e não invente os arquivos.
```

**Onde fica:** na sua conta do Claude, não em uma pasta do computador. **Como confirmar:** ela aparece na sua lista de skills (ou de plugins). **Atualizar:** apague a antiga e repita. **Remover:** como no método B.

**Primeiro quadro:** envie o pedido abaixo.

```text
Use o LiveChalk para fazer um quadro animado sobre [assunto] para [público].
```

### B) Skill por arquivo .zip (claude.ai e app desktop)

1. Baixe [livechalk-skill.zip](https://github.com/idev551/LiveChalk/raw/main/docs/livechalk-skill.zip). Não precisa extrair. (É este arquivo, não o **Download ZIP** do repositório.)
2. Em **Settings > Capabilities**, ligue **Code execution and file creation**.
3. Abra [claude.ai/customize/skills/yours](https://claude.ai/customize/skills/yours). No app: **Customize > Skills** na barra lateral (ou **Plugins**, se for o que aparece).
4. Clique em **Add > Upload skill** (se não houver, **Upload plugin**).
5. Escolha o `livechalk-skill.zip`. Se aparecer o botão **Upload**, clique.
6. Confira se a chave da skill está ligada e abra uma conversa nova.

**Onde fica:** na sua conta. Ela também chega ao Claude Code conectado à mesma conta (versão 2.1.273 ou mais nova). **Como confirmar:** **livechalk** aparece na lista, e ao digitar `/` na conversa dá para escolhê-la. **Atualizar:** apague e envie o zip novo. **Remover:** abra a skill, menu **...**, **Delete**.

Em planos Team e Enterprise, um responsável (Owner) pode precisar liberar o envio de skills.

**Primeiro quadro:** envie o pedido abaixo.

```text
Use o LiveChalk para fazer um quadro animado sobre [assunto] para [público].
```

### C) Plugin no app ou no claude.ai

1. Abra [claude.ai/customize/plugins](https://claude.ai/customize/plugins). No app: **Plugins** na barra lateral, ou **Customize > Plugins**.
2. Clique em **Add > Add marketplace** (marketplace é a “loja” de onde o plugin vem).
3. Digite o nome abaixo e confirme.
4. Na lista, selecione **livechalk** e clique em **Add**.

```text
idev551/LiveChalk
```

**Onde fica:** na sua conta; vale no chat, no Cowork e no Claude Code conectado à mesma conta. **Como confirmar:** aparece em seus plugins; na conversa, digite `/` e escolha **livechalk**. **Atualizar:** no marketplace, **Check for updates** (ou ligue **Sync automatically**). **Remover:** abra o plugin, abra o menu dele, **Remove**.

**Primeiro quadro:** envie o pedido abaixo.

```text
Use o LiveChalk para fazer um quadro animado sobre [assunto] para [público].
```

### D) Claude Code no terminal

Abra o terminal, digite `claude` e envie **um comando por vez** dentro dele:

```text
/plugin marketplace add idev551/LiveChalk
```

```text
/plugin install livechalk@livechalk
```

```text
/reload-plugins
```

Atalho em uma linha (Claude Code 2.1.275 ou mais novo):

```text
/plugin install livechalk --marketplace idev551/LiveChalk
```

Ou direto no PowerShell/terminal, sem abrir o `claude`:

```powershell
claude plugin marketplace add idev551/LiveChalk
```

```powershell
claude plugin install livechalk@livechalk
```

**Onde fica:** `~/.claude/plugins/cache/livechalk/livechalk/` (no Windows, `C:\Users\SEU_USUARIO\.claude\plugins\cache\...`). Vale para todos os projetos. **Como confirmar:**

```powershell
claude plugin list
```

Deve aparecer `livechalk@livechalk` como `enabled`. **Primeiro quadro:**

```text
/livechalk:livechalk Use o LiveChalk para fazer um quadro animado sobre [assunto] para [público].
```

**Atualizar:**

```powershell
claude plugin marketplace update livechalk
```

```powershell
claude plugin update livechalk@livechalk
```

**Remover:**

```powershell
claude plugin uninstall livechalk@livechalk
```

```powershell
claude plugin marketplace remove livechalk
```

### E) Claude Code dentro do app (aba Code)

No app, os plugins são gerenciados por botões. Vale para sessão **local** ou SSH (não para nuvem nem WSL).

1. Primeiro, adicione o LiveChalk: pelo método C (na sua conta) **ou** rodando no PowerShell os dois comandos do método D.
2. Na aba **Code**, abra uma sessão nova e clique no **+** ao lado da caixa de texto.
3. Clique em **Add plugins** (ou **Plugins > Browse plugins**), selecione **livechalk** e escolha a sua conta de usuário como alcance.

Os comandos `/plugin ...` do método D são os do terminal. No app eles podem se comportar de outro jeito; se o app disser que o comando não está disponível, use os botões ou o PowerShell.

**Onde fica:** o mesmo lugar do terminal (`~/.claude/plugins/`); os dois compartilham a configuração. **Como confirmar:** digite `/` na caixa e procure **livechalk**. **Atualizar:** comandos de atualizar do método D, ou o método C se veio da sua conta. **Remover:** **+ > Plugins > Manage plugins**.

**Primeiro quadro:** envie o pedido abaixo.

```text
Use o LiveChalk para fazer um quadro animado sobre [assunto] para [público].
```

### F) Codex

**Como plugin** (no PowerShell/terminal):

```powershell
codex plugin marketplace add idev551/LiveChalk
```

```powershell
codex plugin add livechalk@livechalk
```

**Onde fica:** `~/.codex/plugins/cache/livechalk/`. **Como confirmar:**

```powershell
codex plugin list
```

**Atualizar:**

```powershell
codex plugin marketplace upgrade livechalk
```

```powershell
codex plugin add livechalk@livechalk
```

**Remover:**

```powershell
codex plugin remove livechalk@livechalk
```

```powershell
codex plugin marketplace remove livechalk
```

**Ou como skill**, pedindo dentro do Codex:

```text
$skill-installer https://github.com/idev551/LiveChalk/tree/main/skills/livechalk
```

Assim ela fica em `~/.codex/skills/livechalk`; apague essa pasta para remover ou antes de reinstalar. Use só um dos dois jeitos.

**Primeiro quadro:** abra uma sessão nova, digite `$` (ou `/skills`), escolha o LiveChalk e peça:

```text
Use o LiveChalk para fazer um quadro animado sobre [assunto] para [público].
```

### G) Copiando a pasta na mão (ou com o instalador)

1. Baixe o [ZIP do repositório](https://github.com/idev551/LiveChalk/archive/refs/heads/main.zip) e extraia.
2. Abra o PowerShell (ou terminal) dentro da pasta extraída, a que tem o `instalar.ps1`.
3. Rode **um** dos comandos abaixo. `claude` é para o Claude Code; `universal` é para Codex, Gemini CLI, Cursor e outros ([lista](agentes/README.md)).

Windows:

```powershell
powershell -ExecutionPolicy Bypass -File .\instalar.ps1 -Agente claude
```

```powershell
powershell -ExecutionPolicy Bypass -File .\instalar.ps1 -Agente universal
```

macOS / Linux:

```bash
sh instalar.sh claude
```

```bash
sh instalar.sh universal
```

Sem instalador: copie a pasta `skills/livechalk` inteira para o destino, de modo que o `SKILL.md` fique em `.../skills/livechalk/SKILL.md`.

**Onde fica:** `~/.claude/skills/livechalk` (Claude Code) ou `~/.agents/skills/livechalk` (universal). No Windows, `~` é `C:\Users\SEU_USUARIO`. Para um projeto só, use `.claude/skills` ou `.agents/skills` dentro dele:

```powershell
powershell -ExecutionPolicy Bypass -File .\instalar.ps1 -Destino "C:\caminho\do\projeto\.agents\skills"
```

```bash
sh instalar.sh universal "/caminho/do/projeto/.agents/skills"
```

**Como confirmar:** abra uma sessão nova e digite `/skills` (Claude Code ou Codex). **Atualizar:** apague a pasta `livechalk` instalada e instale de novo. **Remover:** apague essa pasta.

**Primeiro quadro:** envie o pedido abaixo.

```text
Use o LiveChalk para fazer um quadro animado sobre [assunto] para [público].
```

**Com Node.js**, a ferramenta `skills` faz a cópia por você (`-g` = para todos os projetos):

```bash
npx skills add idev551/LiveChalk -g
```

```bash
npx skills update livechalk -g
```

```bash
npx skills remove livechalk -g
```

<a name="usar"></a>

## 🕹️ Como usar o quadro

O quadro abre na visão geral. Os passos da primeira etapa são 1, 2 e 3; os da segunda, 4, 5 e 6, e assim por diante.

### ⌨️ Atalhos

| Tecla | Ação |
|---|---|
| `→` ou `PageDown` | próximo passo |
| `←` ou `PageUp` | passo anterior |
| `Home` | visão geral |
| `Esc` | fecha a biblioteca, as opções ou o roteiro; depois sai da apresentação; sem nada aberto, volta à visão geral |
| `M` | entra ou sai do modo apresentação |
| `A` | liga ou desliga o automático |
| `N` | abre ou fecha o roteiro |
| `L` | liga ou desliga a voz |
| `B` | abre ou fecha a biblioteca |
| `V`, `P`, `E` | mover, caneta, borracha |

Muitos passadores de slides enviam `PageDown` e `PageUp`. Em tela cheia, o navegador usa o `Esc` para sair dela.

### 🧭 Barra, painel, ferramentas e mouse

| Onde | O que faz |
|---|---|
| Barra de baixo | `←` `→`, um pontinho por passo, `▶` automático, `roteiro`, `voz`, `quadro inteiro`, `tela cheia`, `apresentar` e `⚙` (opções da apresentação) |
| Painel `passos` | lista todos os passos; clique para pular. `destaque` (ligado de início) apaga um pouco as outras etapas |
| `✥` `✎` `⌫` | mover, caneta e borracha (apaga o traço ou o carimbo inteiro) |
| Quatro cores | verde, laranja, azul e vermelho; escolher uma já ativa a caneta |
| `✧` | biblioteca |
| `🗑` | apaga todos os riscos e carimbos, sem pedir confirmação |
| Mouse | na visão geral, clique em uma etapa para entrar; a roda aproxima e afasta |

> [!IMPORTANT]
> **Riscos e carimbos não são salvos.** Ao fechar ou recarregar a página, somem. Para guardar, faça uma captura de tela. Não há desfazer.

O zoom e a posição ajustados na mão são refeitos ao mudar de passo ou redimensionar a janela.

### 🖥️ Modo apresentação (`M`)

Antes de começar, clique em `⚙` e marque o que quer **manter** na tela. Tudo começa desmarcado:

| Opção | Mantém |
|---|---|
| Ferramentas de caneta | a coluna de ferramentas |
| Painel de passos | a lista da direita |
| Roteiro do apresentador | abre o roteiro ao entrar |
| Marca | o nome no canto |
| Barra de navegação | os botões de baixo |
| Pontinhos | os pontos de cada passo |

- O quadro tenta entrar em tela cheia; se o navegador negar, a apresentação segue na janela.
- Com a ferramenta mover, um clique avança e arrastar desloca o quadro.
- O cursor some quando fica parado; mexa o mouse para ver o botão `✕ sair`.
- Sair: `M`, `Esc`, o botão ou a saída de tela cheia do navegador.
- A biblioteca não abre durante a apresentação.
- As opções ficam guardadas no navegador, quando ele permite.

### 📝 Roteiro (`N`) e 🔊 voz (`L`)

O **roteiro** mostra o número do passo, a fala de agora, a de depois e um cronômetro, que começa na primeira abertura e pode ser zerado. As falas vêm do campo `falas` de cada etapa; sem ele, aparece o nome do passo.

> Se você compartilhar a tela com o roteiro aberto, o público também lê.

A **voz** só funciona com áudio: a sua gravação ou uma voz gerada por um serviço ou app que o seu agente consiga usar (ElevenLabs ou outro, inclusive uma voz sua já clonada). Sem isso, o botão só avisa. Veja [voz.md](skills/livechalk/references/voz.md).

> ⚠️ No plano gratuito da ElevenLabs não há uso comercial e é preciso dar crédito. Divulgar marca, atender cliente ou dar aula paga tende a ser uso comercial, mesmo fora da internet. [Central de ajuda oficial](https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform).

### ▶️ Automático (`A`)

Espera as peças entrarem, mais 4,5 segundos, e avança. Com a voz ligada, espera a leitura terminar. Ligado na visão geral ou no último passo, começa do passo 1, e para no último. Navegar, clicar no quadro ou usar a roda desliga.

### 🧰 Biblioteca (`B`)

Cinco abas com busca: **Emojis** (353, em doze categorias), **Ícones** (205, em dez temas, desenhados na cor da caneta), **Bonecos** (39 em ação), **Cenas** (50 animadas, dez por nicho) e **Animações** (22 efeitos, de `pulsar` e `pular` a `neon` e `impacto`, ou sem efeito).

- **Carimbar:** escolha o desenho e clique no quadro. O botão `Carimbar` recolhe o painel antes do clique.
- **Copiar código:** gera a linha para colar em uma cena e deixar o desenho fixo no arquivo. Ajuste a posição (`700, 390`) e o tamanho.
- A aparência dos emojis depende do sistema.

### 🎬 Animações

A câmera desliza entre as etapas, o texto é escrito da esquerda para a direita, linhas, setas e vistos são desenhados, as caixas entram e o contorno pulsa, o boneco surge traço a traço e balança, bolinhas com rastro correm pelas setas do passo atual e caem confetes no último.

As entradas acontecem ao avançar. Na visão geral e ao voltar, o desenho aparece pronto. Se o sistema pedir menos movimento, não há animações.

<details>
<summary><b>📱 Celular e janela estreita</b></summary>

Com 860 pixels de largura ou menos, o painel de passos, a marca e os pontinhos ficam escondidos fora do modo apresentação. A barra e as ferramentas continuam. Dá para tocar em uma etapa e arrastar, mas não há zoom com dois dedos e a letra fica pequena.

</details>

<a name="pedir"></a>

## 💬 Como pedir a um agente

Com a skill instalada, peça em português normal.

### Perguntas iniciais

Antes de criar, o agente é instruído a perguntar, **em uma mensagem só**, o que você ainda não disse:

1. Vai ser apresentação, vídeo ou os dois? Se for vídeo, onde vai postar e quanto tempo?
2. É para quê? (estudar, trabalho, aula, cliente, marca, equipe...)
3. Qual o assunto?
4. Você tem material? (PDF, foto, texto, áudio, vídeo) Se não, quer que ele crie um para estudar?
5. Quer mais alguma coisa junto? (folha de estudo em PDF, áudio narrado)
6. Para quem é, e quanto tempo você tem para apresentar?

Para estudo ou escola, ele não pede marca nem preço e oferece um tipo de apresentação:

| Tipo | Como o quadro fica |
|---|---|
| Aula explicativa | do básico ao avançado, com exemplo em cada etapa |
| Seminário ou trabalho | introdução, desenvolvimento e conclusão, com tempo por parte |
| Revisão para prova | pergunta primeiro, resposta no passo seguinte |
| História ou linha do tempo | acontecimentos em ordem, com causa e consequência |
| Comparação | dois lados, semelhanças, diferenças e conclusão |
| Processo ou ciclo | como funciona, passo a passo |

A skill também orienta o agente a usar o material enviado como fonte, marcar `CONFIRMAR` no que faltar, pedir permissão antes de instalar ou baixar qualquer coisa e, na entrega, estimar o tempo de fala e listar perguntas prováveis.

> [!WARNING]
> Não coloque no quadro senhas nem dados que o público não deva ver: tudo fica legível dentro do arquivo.

### Prompts prontos

Copie, troque o que está entre colchetes e envie.

**Projeto para cliente**

```text
Use o LiveChalk e faça um quadro animado do projeto [site da padaria] para apresentar ao cliente.
Marca: [sua marca]. Objetivo: [receber pedidos pelo WhatsApp].
Etapas e prazos: [conversa, 2 dias; conteúdo, 5 dias; design, 5 dias; construção, 8 dias; entrega, 1 dia].
Linguagem simples, sem termos técnicos. Não invente preço nem prazo: marque CONFIRMAR.
Salve como [quadro-padaria.html].
```

**Vídeo para Reels ou TikTok**

```text
Use o LiveChalk e faça um vídeo de [1 minuto] sobre [como funciona a minha barbearia] para [Reels].
Mostre o quadro para eu aprovar antes de gerar o vídeo.
```

**Seminário a partir de um PDF**

```text
Use o LiveChalk. Anexei [apostila.pdf]. Faça um seminário de [10] minutos para [minha turma].
Use só o que está no material. Quero o quadro, as falas, a folha de estudo em PDF e o áudio.
```

<details>
<summary><b>Mais prompts: aula, processo, prova, transcrição, mudança e tradução</b></summary>

```text
Use o LiveChalk para explicar [o ciclo da água] a [alunos de 10 anos].
Divida em [4] etapas, com um desenho diferente em cada uma e frases curtas.
```

```text
Use o LiveChalk para mostrar o processo de [atendimento de um pedido] à equipe.
Etapas, na ordem: [pedido, pagamento, separação, envio]. Em cada uma, mostre quem faz o quê.
```

```text
Use o LiveChalk para eu revisar [fotossíntese] para a prova: pergunta primeiro, resposta no passo seguinte.
Depois me faça as perguntas uma a uma.
```

```text
Use o LiveChalk para transcrever [aula.mp4] e montar um quadro com o conteúdo.
Antes de baixar ou instalar qualquer coisa, me diga o tamanho e espere meu OK.
```

```text
No arquivo [quadro-padaria.html], mude o prazo da etapa [O DESIGN] para [7 dias]
e troque o passo [celular] por [tablet e celular]. Atualize o desenho se for preciso.
Não mexa no motor.
```

```text
Traduza o quadro [quadro-padaria.html] para [inglês] e salve como [bakery-board.html].
Traduza os dados, as falas, os textos das cenas e a interface.
```

</details>

<details>
<summary><b>Chat sem acesso a arquivos</b></summary>

Anexe `skills/livechalk/SKILL.md`, `skills/livechalk/references/componentes.md` e `skills/livechalk/assets/modelo.html` e envie (o texto de [agentes/prompt-universal.md](agentes/prompt-universal.md)):

```text
Siga as instruções do SKILL.md anexado. Use o modelo.html como base.
Assunto: [o que é]
Para quem: [cliente, alunos, equipe]
Etapas e prazos: [liste]
Não devolva o HTML inteiro: devolva só o BLOCO 1 e o BLOCO 2, cada um em um bloco de código, para eu colar no modelo.
```

Copie o `modelo.html` como `quadro.html`, abra num editor de texto e substitua cada trecho, do comentário `// ===== BLOCO N` até `// ===== fim do bloco N =====`. Os scripts de áudio e transcrição não rodam nesse tipo de chat.

</details>

**Depois de receber:** avance todos os passos antes de apresentar e confira textos, nomes, prazos e valores.

<a name="video"></a>

## 🎥 Vídeo

Apresente primeiro e peça o vídeo no final, ou diga logo no começo que é para vídeo.

| Formato | Para onde | O que muda |
|---|---|---|
| `16:9` | YouTube, TV, reunião | a etapa inteira aparece |
| `9:16` | Reels, Stories, Shorts, TikTok | a câmera chega perto do que entra em cada passo; se for só para isso, o quadro já nasce em pé |
| `1:1` | feed | como o 9:16, com menos altura |

O agente faz tudo. Na mão, dentro da pasta da skill:

```bash
node scripts/gerar-video.mjs quadro.html --duracao 1:30
node scripts/gerar-video.mjs quadro.html --duracao 1:30 --formato 9:16 --saida quadro-em-pe.mp4
```

- **Tempo:** abaixo do mínimo para ler com calma, ele recusa e sugere outro. `--so-tempo` mostra as contas sem gerar.
- **Som:** entra a voz que o quadro já tiver e, com `--musica trilha.mp3`, uma música sua ou de licença livre.
- **Precisa de:** Node 22 ou mais novo, `ffmpeg` e Edge ou Chrome. Nada vai para a internet.
- **Testado** no Windows 11, com áudio de teste. Mac, Linux e voz real: **não testados**.

Mais detalhes em [video.md](skills/livechalk/references/video.md).

<a name="estudo"></a>

## 📚 Estudo, PDF, áudio e transcrição

Extras opcionais, guiados por [material.md](skills/livechalk/references/material.md).

| Entrega | Como é feita | Precisa de |
|---|---|---|
| Folha de estudo (resumo, falas, glossário, perguntas, pendências, fontes) | [estudo-modelo.html](skills/livechalk/assets/estudo-modelo.html) | navegador |
| PDF | botão **Imprimir / salvar em PDF** da folha, ou Edge em modo headless | navegador |
| Áudio `.wav` | [gerar-audio.ps1](skills/livechalk/scripts/gerar-audio.ps1) / [.sh](skills/livechalk/scripts/gerar-audio.sh) | Windows: voz do sistema; macOS: `say`; Linux: `espeak-ng` |
| Transcrição `.txt` e `.srt` | [transcrever.py](skills/livechalk/scripts/transcrever.py), rodando no seu computador | Python 3.9+ e [faster-whisper](https://github.com/SYSTRAN/faster-whisper) |

```powershell
powershell -ExecutionPolicy Bypass -File .\skills\livechalk\scripts\gerar-audio.ps1 -Entrada falas.txt
powershell -ExecutionPolicy Bypass -File .\skills\livechalk\scripts\instalar-transcritor.ps1
& "$HOME\.livechalk\venv\Scripts\python.exe" .\skills\livechalk\scripts\transcrever.py "aula.mp4"
```

```bash
bash skills/livechalk/scripts/gerar-audio.sh falas.txt
bash skills/livechalk/scripts/instalar-transcritor.sh
~/.livechalk/venv/bin/python skills/livechalk/scripts/transcrever.py "aula.mp4"
```

> [!NOTE]
> **Download:** o transcritor pede confirmação antes. Pacote e dependências, cerca de 200 MB; modelo `tiny` 75 MB, `base` 145 MB, `small` 480 MB (padrão), `medium` 1,5 GB, `large-v3` 3 GB. Para remover o ambiente, apague `~/.livechalk`; os modelos ficam em `~/.cache/huggingface`.
>
> **Licenças:** faster-whisper é MIT; `espeak-ng` é GPL-3.0. Nenhum dos dois é distribuído aqui.

<details>
<summary><b>🧪 O que foi e o que não foi testado</b></summary>

| Item | Situação |
|---|---|
| `gerar-audio.ps1` | testado no Windows 11 com voz em português; a pronúncia não foi avaliada de ouvido |
| `transcrever.py` | testado no Windows 11 com um áudio sintético curto e o modelo `small` já baixado |
| PDF da folha de estudo | arquivo gerado com o Edge headless a partir do modelo; as quebras de página não foram revisadas |
| `instalar-transcritor.ps1` | testada só a recusa (nada é baixado) |
| Instalação do transcritor do zero e download de modelo | **não testado** |
| Vídeo, gravação longa ou com ruído | **não testado** |
| `gerar-audio.sh` com `say` ou `espeak-ng`, `instalar-transcritor.sh` | **não testado** (macOS e Linux) |
| Leitura de PDF com `pypdf` e OCR com Tesseract | **não testado** |

Transcrição e OCR erram nomes, números e termos técnicos: confira.

</details>

<a name="editar"></a>

## ✏️ Como editar um quadro

1. Faça uma cópia do arquivo.
2. Abra a cópia em um editor de texto (Bloco de Notas serve; VS Code ajuda mais).
3. Altere, salve e recarregue no navegador (`F5`).

```powershell
notepad .\meu-quadro.html
```

No modelo há duas partes para mexer: **BLOCO 1** (textos) e **BLOCO 2** (desenhos). O resto é o motor.
<details>
<summary><b>BLOCO 1, campo a campo</b></summary>

| Campo | Onde aparece |
|---|---|
| `marca` | canto superior esquerdo e título da aba |
| `nome` | título grande e título da aba |
| `resumo` | frase abaixo do título |
| `etapas` | lista das etapas, na ordem |
| `titulo` | título da etapa (no painel, em minúsculas) |
| `prazo` | canto direito da etapa |
| `passos` | os 3 nomes dos passos. **Sempre exatamente 3** |
| `falas` | opcional: uma frase por passo, para o roteiro e a voz |

Os demais campos mudam de etapa para etapa, porque cada um é lido pelo desenho daquela etapa:

| Etapa do modelo | Campo | O que o desenho faz |
|---|---|---|
| 1. A CONVERSA | `pedido`, `perguntas`, `combinado` | balão, 3 caixas e caixa final |
| 2. A CONSTRUÇÃO | `entradas`, `centro`, `saida` | 3 caixas, caixa do meio e resultado |
| 3. A ENTREGA | `lista` | 3 itens conferidos |

- Não renomeie um campo sem mudar a cena que o usa.
- Um campo novo não aparece sozinho: a cena precisa ler.
- As listas foram desenhadas para 3 itens.
- `cliente`, `eu`, `testar` e `ajustar` estão escritos direto no BLOCO 2.
- Texto fica entre aspas; aspas dentro do texto são `\"`. Mantenha as vírgulas.
- As caixas não se ajustam ao texto e ele não quebra linha: use até 4 ou 5 palavras.
- Salve em UTF-8.

</details>

<details>
<summary><b>Cores, tradução, adicionar e remover etapas</b></summary>

**Cores** ficam em uma linha do motor, logo abaixo do BLOCO 1:

```js
const VERDE = "#4ade80", LARANJA = "#f59e42", AZUL = "#60a5fa", BRANCO = "#e8efe9", CINZA = "#3d5448";
```

Painéis, botões, cores da caneta e o quadrado do número têm códigos próprios. Caixas preenchidas aceitam só `VERDE`, `LARANJA`, `AZUL` e `BRANCO`. O fundo é a `background` da linha `body`.

**Traduzir na mão:** além dos dados e das cenas, troque `lang="pt-BR"`, os textos dos botões e painéis, `aria-label`, `title`, `placeholder`, as opções da apresentação, a biblioteca (categorias, nomes dos emojis e o objeto `rotulos`), os avisos da voz e da cópia, e `quadro inteiro`, que aparece no botão e em `const nomes`. É mais prático pedir ao agente.

**Etapas:** dados e desenhos são ligados pela posição, então sempre mexa nos dois. Para remover, apague o objeto em `etapas` e a função correspondente em `desenhos`. Para adicionar no fim, cole em `etapas` (com vírgula antes):

```js
    { titulo: "O RETORNO", prazo: "7 dias", passos: ["ligar", "ouvir", "resolver"],
      mensagem: "como ficou?" }
```

E em `desenhos` (com vírgula antes):

```js
  (e, q, [p1, p2, p3]) => {
    cartao(q(p1), 100, 300, 300, 120, LARANJA, e.mensagem);
    seta(q(p2), [412, 360, 700, 240, 988, 360], VERDE, bola(p2, VERDE));
    cartao(q(p3, 400), 1000, 300, 300, 120, VERDE, "resolvido");
  }
```

As etapas 1 a 3 ficam na primeira fileira, da esquerda para a direita; 4 a 6 na segunda, da direita para a esquerda. As setas entre elas são criadas sozinhas.

</details>

## 🧱 Como criar do zero, sem IA

<details>
<summary><b>Passo a passo: um quadro de duas etapas</b></summary>

**1. Copie o modelo**, na pasta do repositório:

```powershell
Copy-Item .\skills\livechalk\assets\modelo.html .\meu-quadro.html
notepad .\meu-quadro.html
```

```bash
cp skills/livechalk/assets/modelo.html meu-quadro.html
```

**2. Troque os dados.** Substitua todo o `const projeto = { ... };` por:

```js
const projeto = {
  marca: "Oficina Exemplo",
  nome: "Conserto de bicicleta",
  resumo: "do pedido à entrega em 3 dias",
  etapas: [
    { titulo: "O PEDIDO", prazo: "1 dia", passos: ["quem chega", "o que pede", "o orçamento"],
      falas: ["O cliente chega à oficina.", "Ele conta que o freio falhou.", "Fazemos o orçamento."],
      pedido: "\"o freio falhou\"", orcamento: "orçamento aprovado" },
    { titulo: "O CONSERTO", prazo: "2 dias", passos: ["consertar", "testar", "entregar"],
      tarefas: ["freios", "corrente", "pneus"], final: "bicicleta pronta" }
  ]
};
```

**3. Troque os desenhos.** Substitua **somente** a lista de `const desenhos = [` até `];`. Não apague `bola`, `cartao` e `visto`, que vêm antes.

```js
const desenhos = [
  // etapa 1: cliente e oficina
  (e, q, [p1, p2, p3]) => {
    let g = q(p1);
    boneco(g, 150, 220); texto(g, 150, 440, "cliente", 30);
    boneco(g, 1250, 220); texto(g, 1250, 440, "oficina", 30);
    g = q(p2);
    cartao(g, 420, 170, 520, 110, BRANCO, e.pedido);
    seta(g, [240, 260, 320, 190, 408, 225], LARANJA, bola(p2, LARANJA));
    g = q(p3);
    cartao(g, 420, 520, 520, 120, VERDE, e.orcamento);
    seta(g, [1180, 330, 1130, 560, 952, 580], VERDE, bola(p3, VERDE));
  },
  // etapa 2: tarefas, teste e entrega
  (e, q, [p1, p2, p3]) => {
    e.tarefas.forEach((nome, k) => cartao(q(p1, k * 300), 80, 160 + k * 180, 340, 110, LARANJA, nome));
    let g = q(p2);
    caixa(g, 600, 250, 300, 340, AZUL, { tracejada: true, vazia: true });
    texto(g, 750, 310, "teste", 36, AZUL);
    seta(g, [432, 395, 510, 360, 588, 395], LARANJA, bola(p2, LARANJA));
    e.tarefas.forEach((_, k) => visto(q(p2, 300 + k * 300), 730, 370 + k * 80));
    g = q(p3);
    cartao(g, 1040, 350, 320, 130, VERDE, e.final);
    seta(g, [912, 415, 970, 380, 1028, 415], VERDE, bola(p3, VERDE));
  }
];
```

Salve e abra o `meu-quadro.html`.

</details>

<details>
<summary><b>Como funciona uma cena e quais funções desenham</b></summary>

Cada função é `(e, q, [p1, p2, p3]) => { ... }`:

- `e`: os dados daquela etapa.
- `p1`, `p2`, `p3`: os três passos.
- `q(passo, atraso)`: cria um grupo que aparece naquele passo, após o atraso em milissegundos. Desenhe sempre dentro de um grupo.

A área de cada etapa tem 1400 × 780; `x` cresce para a direita e `y` para baixo. Desenhe entre `y = 100` e `y = 720`.

| Função | Desenha |
|---|---|
| `cartao(g, x, y, w, h, cor, frase, tam)` | caixa com texto no centro |
| `caixa(g, x, y, w, h, cor, { vazia, tracejada })` | só a caixa |
| `texto(g, x, y, frase, tam, cor, ancora)` | texto; `ancora` é `"middle"` ou `"start"` |
| `seta(g, [x1, y1, cx, cy, x2, y2], cor, fluxo)` | seta curva; `(cx, cy)` puxa a curva |
| `bola(passo, cor, fase)` | vai no lugar de `fluxo`: bolinha na seta durante o passo |
| `boneco(g, x, y)` | pessoa; `(x, y)` é o centro da cabeça |
| `visto(g, x, y)` | marca de conferido |
| `risco(g, d, cor, extra)` | desenho livre com o `d` de um `path` SVG |
| `icone(g, x, y, nome, tam, cor)` | um dos 205 ícones |
| `emoji(g, x, y, simbolo, tam)` | emoji do sistema |
| `efeito(alvo, nome)` | anima um grupo; nomes sem acento, como `"balancar"` |

A lista completa de ícones está em [componentes.md](skills/livechalk/references/componentes.md). Dê um desenho próprio a cada etapa e faça cada passo acrescentar algo visível.

</details>

<a name="problemas"></a>

## 🩹 Problemas comuns

<details>
<summary><b>Ver a tabela</b></summary>

| O que acontece | O que fazer |
|---|---|
| O arquivo abre como código no editor | confira se termina em `.html` (e não `.html.txt`) e abra com o navegador |
| Tela vazia ou incompleta depois de editar | há um erro no código: `F12`, aba Console; em geral é vírgula, aspas ou parêntese |
| `desenhos[i] is not a function` | há mais etapas do que funções em `desenhos` |
| Painel errado ou botões sem resposta | alguma etapa não tem exatamente 3 `passos` |
| Aparece `undefined` | a cena lê um campo que a etapa daquela posição não tem |
| Texto fora da caixa | encurte, diminua o tamanho da letra ou alargue a caixa |
| Nada se anima | o sistema está reduzindo animações (Windows 11: Configurações > Acessibilidade > Efeitos visuais > Efeitos de animação) |
| O botão de voz só mostra um aviso | falta o áudio: peça ao agente para gerar ou envie a sua gravação |
| Sumiram o painel e os pontinhos | a janela está com 860 pixels ou menos, ou você está no modo apresentação |
| Riscos ou carimbos sumiram | eles não são salvos |
| O agente não usa a skill | abra uma sessão nova, cite "LiveChalk" e veja [agentes/README.md](agentes/README.md) |
| O instalador diz `Ja existe` | apague a pasta indicada para reinstalar |

</details>

## 📁 O que tem no repositório

| Caminho | Conteúdo |
|---|---|
| [skills/livechalk/](skills/livechalk/SKILL.md) | a skill: instruções, modelos, referências e scripts |
| [agentes/](agentes/README.md) | pasta de cada agente e regras de apoio |
| [exemplos/](exemplos/site-de-padaria.html) | quadro de uma padaria fictícia |
| [docs/](docs/index.html) | site do projeto, [demonstração](docs/demo.html) e imagens |
| [.claude-plugin/](.claude-plugin/marketplace.json) | arquivos que fazem o repositório funcionar como plugin |
| [docs/livechalk-skill.zip](docs/livechalk-skill.zip) | a skill compactada para envio; depois de mudar `skills/`, gere de novo com `tar.exe -a -c -f docs\livechalk-skill.zip --exclude=__pycache__ -C skills livechalk` |
| [instalar.ps1](instalar.ps1), [instalar.sh](instalar.sh) | instaladores |

## 🚧 Limites

- Até 6 etapas, sempre com 3 passos cada.
- A interface do modelo está em português; a skill orienta o agente a traduzir.
- Riscos e carimbos não são salvos.
- A letra manuscrita é a do Windows; em outros sistemas confira se o texto cabe.
- Feito para computador; no celular a letra fica pequena.
- Editar os desenhos exige mexer em código.

<a name="licenca"></a>

## 📄 Licença

Licença própria. **Não é MIT nem open source.** Uso livre, inclusive comercial, sem precisar dar créditos no que você criar. Você pode cobrar pelo seu serviço, entregar os quadros a clientes, modificar e compartilhar de graça sob a mesma licença. **Não pode** vender, revender, alugar ou sublicenciar a skill ou o modelo, nem versões modificadas. Sem garantia. O texto que vale é o de [LICENSE.md](LICENSE.md).
