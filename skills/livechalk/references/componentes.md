# Componentes para desenhar cenas

Cada cena é uma função `(e, q, [p1, p2, p3]) => { ... }`, na mesma ordem de `projeto.etapas`.

- `e`: os dados daquela etapa.
- `q(passo, atraso)`: cria um grupo que aparece naquele passo, com atraso em milissegundos. Desenhe sempre dentro dele.
- Área útil: x de 20 a 1380, y de 100 a 720. O título, o número e o prazo já vêm prontos (faixa de `y = 0` a `95` reservada).
- Tudo sai **à mão** sozinho: traços levemente tortos e letra com pequenas imperfeições, sempre iguais (sem tremer na animação). Regras, opções (`reto`, `duplo`, `amplitude`, `semente`) e a checagem final em [desenho-a-mao.md](desenho-a-mao.md).
- **Nada por cima de nada.** Ao abrir, o console mostra `LiveChalk · conferência: nada sobreposto.` ou um aviso `LiveChalk · sobreposição` por possível conflito. Confira cada aviso e inspecione o movimento em cada passo.

| Função | Desenha |
|---|---|
| `cartao(g, x, y, w, h, cor, frase, tam)` | caixa com texto centralizado |
| `caixa(g, x, y, w, h, cor, { vazia, tracejada })` | só a caixa (contorno duplo, exceto se tracejada) |
| `texto(g, x, y, frase, tam, cor, ancora, { reto })` | texto escrito à mão (`ancora`: `"middle"`, `"start"` ou `"end"`; `reto: true` tira a variação) |
| `seta(g, [x1, y1, cx, cy, x2, y2], cor, fluxo)` | seta curva; `cx, cy` é o ponto que puxa a curva |
| `bola(passo, cor, fase)` | usado como `fluxo`: bolinha correndo na seta naquele passo |
| `boneco(g, x, y)` | pessoa; `x, y` é o centro da cabeça, altura de cerca de 200 |
| `atleta(g, x, y, acao, escala = 1, cor = BRANCO)` | boneco articulado com gesto e acessórios próprios |
| `visto(g, x, y)` | marca de conferido |
| `risco(g, d, cor, extra)` | qualquer desenho com um `path` SVG, já à mão; `extra` aceita atributos SVG e `{ duplo, amplitude, semente, reto }` |
| `amao(d, opcoes)` | devolve o caminho `d` redesenhado à mão (para usar em `el("path", ...)`) |
| `conferirSobreposicoes()` | no console: lista possíveis conflitos na geometria atual de cada etapa |
| `icone(g, x, y, nome, tam = 96, cor = VERDE)` | ícone de traço livre centrado em `x, y`, com lado `tam` |
| `emoji(g, x, y, simbolo, tam = 96)` | emoji do sistema centrado em `x, y`, com fonte de tamanho `tam` |
| `efeito(alvo, nome)` | anima o conteúdo de um grupo SVG e devolve o mesmo grupo |

Cores: `VERDE`, `LARANJA`, `AZUL`, `BRANCO`, `CINZA`. Caixas preenchidas aceitam só as quatro primeiras.

Não use `el("rect")`, `el("circle")` ou `el("line")` nas cenas: saem perfeitos e quebram o desenho à mão. Para um círculo pintado, desenhe o mesmo caminho duas vezes com a mesma semente:

```js
const d = "M300 300a55 55 0 1 0 110 0a55 55 0 1 0 -110 0";
risco(g, d, "none", { fill: "#f59e0b", semente: 1 });
risco(g, d, BRANCO, { semente: 1 });
```

Planeje a cena em áreas (por exemplo 3 colunas de cerca de 430) e deixe folga: 20 entre caixas, 12 entre texto e borda, 16 entre `visto` e o texto dele. A seta entra **depois** das peças que ela liga e contorna o que estiver no caminho.

`passos` em cada etapa são os 3 nomes que aparecem no painel da direita.

## Roteiro e narração

No **BLOCO 1**, cada etapa pode ter um campo `falas`. Escreva o que o apresentador diz na ordem dos três `passos`. Por exemplo, dentro do objeto de uma etapa:

```js
passos: ["testar", "ajustar", "conferir"],
falas: [
  "Vamos testar a primeira versão juntos. Por onde você começaria?",
  "O que você mudaria depois desse teste?",
  "Vamos conferir se cada ajuste resolveu o problema que vimos."
],
```

O campo opcional `audios` também segue a ordem dos três passos da etapa. Neste exemplo, a gravação própria ou a narração gerada pela ElevenLabs cobre o primeiro e o terceiro passos.

```js
audios: ["audios/passo-01.mp3", "", "audios/passo-03.mp3"],
```

Use um caminho relativo ao HTML ou uma URI `data:audio/...` em cada posição. Uma string vazia deixa o passo sem som. Sem `audios`, vale o comportamento padrão. Mantenha `falas` para o roteiro. Sem fala, o painel mostra o nome do passo. Veja [como preparar e embutir os arquivos](voz.md).

O roteiro e a voz começam desligados e funcionam de forma independente.

- **N** ou **roteiro** abre e fecha o painel rolável. Ele mostra o passo atual, o total de passos e as falas de agora e a seguir, inclusive na mudança de etapa. No quadro inteiro, o contador fica em zero e a primeira fala aparece em “A seguir”.
- O cronômetro começa quando o painel abre pela primeira vez e continua contando com ele fechado. Use **zerar** para recomeçar a contagem.
- **L** ou **voz** liga e desliga o áudio dos passos. Só toca arquivos informados em `audios`; sem eles, mostra um aviso explicando como gerar ou gravar. Mudar de passo ou desligar interrompe.
- **A** ativa ou pausa o avanço automático. Com a voz ligada, o quadro espera a narração terminar, com um limite de tempo para evitar travamentos.
- Não usa a voz do navegador.

O roteiro aparece na mesma tela que o quadro. Ao compartilhar a tela, o público também vê as falas se o painel estiver aberto.

## Boneco apresentador

Troca uma etapa pela outra com um truque. Só acontece ao **avançar** do último passo de uma etapa para a seguinte; voltar, pular para outro passo ou abrir o quadro inteiro continua direto. A câmera abre, o boneco age, o quadro novo chega vazio e o primeiro passo se desenha.

```js
const projeto = {
  marca: "...", nome: "...", resumo: "...",
  apresentador: true,                     // os seis truques, em ordem
  // apresentador: ["puxar", "pintar"],   // ou só estes, revezando
  etapas: [
    { titulo: "O PROBLEMA", ... },
    { titulo: "A SAÍDA", truque: "chutar", ... },   // truque que TRAZ esta etapa
    { titulo: "CONTRATO", truque: "nenhum", ... }   // esta entra sem boneco
```

| Truque | Use quando a etapa nova... | Segundos |
|---|---|---|
| `puxar` | continua o assunto: uma coisa leva à outra | 4,0 |
| `chutar` | manda embora o problema da etapa anterior | 3,1 |
| `persiana` | é uma resposta ou revelação | 3,7 |
| `pintar` | é o depois de um antes e depois | 3,0 |
| `girar` | mostra o outro lado da mesma coisa | 2,4 |
| `cair` | é a grande notícia, com humor | 5,3 |

- Avançar de novo no meio do truque pula para o quadro novo. No automático ele espera o truque acabar.
- Com movimento reduzido no sistema, o boneco não aparece.
- As etapas ganham uma moldura. Rabiscos e carimbos somem durante o truque e voltam depois.
- Com voz, a fala começa quando o quadro novo chega. Os truques não têm som próprio.
- Precisa de 2 etapas ou mais. Não repita o mesmo truque sem motivo.

## Biblioteca de cena

Use os nomes de código sem acentos. Os **205 ícones** são desenhados com `risco` dentro do próprio HTML.

- Pessoas e lugares — `usuario`, `equipe`, `casa`, `loja`, `globo`, `pino_de_mapa`.
- Comunicação e tecnologia — `celular`, `computador`, `email`, `chat`, `telefone`, `camera`, `nuvem`, `servidor`, `banco_de_dados`, `codigo`.
- Trabalho e comércio — `calendario`, `relogio`, `dinheiro`, `carrinho`, `caixa`, `caminhao`, `documento`, `pasta`, `cadeado`, `chave`.
- Ideias e metas — `foguete`, `lampada`, `engrenagem`, `lupa`, `alvo`, `grafico`, `trofeu`, `bandeira`.
- Sinais — `estrela`, `coracao`, `check`, `x`, `alerta`.
- Outros desenhos — `pincel`, `lapis`, `livro`, `cafe`, `pao`, `presente`, `musica`, `sol`, `folha`.

Mais ícones, por tema da biblioteca (`addons/biblioteca-extras.js`):

- Negócios e dinheiro — `maleta`, `contrato`, `cartao`, `moedas`, `cofrinho`, `etiqueta`, `recibo`, `calculadora`, `subida`, `queda`, `grafico_pizza`, `funil`, `organograma`, `medalha`, `diamante`, `predio`, `fabrica`, `cracha`.
- Marketing e internet — `megafone`, `curtir`, `sino`, `tocar`, `video`, `microfone`, `wifi`, `link`, `compartilhar`, `clique`, `navegador`, `arroba`, `hashtag`, `publicacao`, `foto`, `robo`, `qr_code`, `carta_aberta`, `notebook`, `fones`.
- Cursos e estudo — `capelo`, `diploma`, `lousa`, `mochila`, `atomo`, `frasco`, `cerebro`, `regua`, `caderno`, `ampulheta`, `peca`, `podio`, `tarefas`, `pergunta`, `abc`.
- Jogos e esporte — `controle`, `dado`, `espada`, `escudo`, `pocao`, `fantasminha`, `coroa`, `bomba`, `bola`, `basquete`, `peao`, `bau`, `raio`, `cartas`, `joystick`, `halter`.
- Comida e bebida — `lanche`, `pizza`, `batata`, `refrigerante`, `sorvete`, `talheres`, `panela`, `chapeu_chef`, `bandeja`, `cerveja`, `taca`, `bolo`, `rosquinha`, `ovo_frito`, `peixe`, `bife`, `cardapio`, `pimenta`, `maca`, `moto`.
- Saúde e beleza — `cruz_medica`, `batimento`, `capsula`, `dente`, `estetoscopio`, `tesoura`, `batom`, `espelho`, `lotus`, `balanca_peso`.
- Casa e serviços — `martelo`, `chave_inglesa`, `rolo_de_tinta`, `tomada`, `torneira`, `carro`, `bicicleta`, `aviao`, `onibus`, `mala`, `cama`, `porta`, `guarda_chuva`, `vaso`.
- Natureza e bichos — `arvore`, `flor`, `montanha`, `onda`, `lua`, `fogo`, `gota`, `floco_de_neve`, `pata`, `gato`, `cachorro`, `passaro`.
- Setas — `seta_direita`, `seta_esquerda`, `seta_cima`, `seta_baixo`, `seta_curva`, `seta_lacada`, `seta_volta`, `seta_dupla`, `seta_grossa`, `seta_zigue_zague`, `ciclo`, `bifurcacao`, `convergir`, `expandir`.
- Balões e destaques — `balao_fala`, `balao_pensamento`, `explosao`, `selo`, `circulo`, `sublinhado`, `colchete`, `faixa`, `placa`, `post_it`, `moldura`, `aspas`, `mais`, `menos`, `igual`, `porcento`, `exclamacao`, `brilhos`.

Os **353 emojis** da biblioteca têm nomes em português e estão separados em doze categorias. Passe o símbolo diretamente para `emoji`. A aparência e a cobertura dos caracteres dependem do sistema.

Os **oito efeitos de ênfase** são `pulsar`, `pular`, `balancar`, `flutuar`, `girar`, `tremer`, `piscar` e `crescer`. Tanto `icone` quanto `emoji` devolvem um grupo. Para animar várias formas juntas, termine de desenhar em `g` antes de chamar `efeito(g, nome)`. O movimento se repete em um grupo interno enquanto a peça está visível, preservando a posição do grupo externo. Chamar de novo troca a animação. O salto comprime a base e dá um segundo pulo menor, o balanço gira pelo topo e o giro começa com um recuo. Deixe pelo menos 65% da altura livre acima de uma peça que pula. Para girar, reserve um círculo com diâmetro igual à diagonal da peça.

Outros doze, usados do mesmo jeito: `sacudir`, `deslizar`, `quicar`, `bater` (coração), `gelatina`, `virar`, `surgir`, `orbitar`, `respirar`, `neon`, `impacto` e `pendulo`. `surgir` e `impacto` somem no fim de cada volta; não use em texto que precisa ficar visível.

```js
(e, q, [p1, p2, p3]) => {
  const g = q(p1);
  icone(g, 350, 350, "loja", 110, AZUL);
  texto(g, 350, 460, "loja", 32);
  efeito(g, "balancar");
  efeito(emoji(q(p2), 1050, 350, "🚀", 110), "flutuar");
  seta(q(p3), [450, 350, 700, 240, 950, 350], VERDE, bola(p3, VERDE));
}
```

### Bonecos em ação

Use `atleta` quando o movimento ajudar a contar o que acontece. A função devolve um grupo SVG. Como em `boneco`, `x, y` marca o centro da cabeça na pose inicial. Em pé, com escala 1, o boneco mede cerca de 200 unidades. A escala inclui os acessórios. A cabeça se move a partir dessa âncora. No supino, reserve espaço à esquerda para o banco e os pés. Em `comemorar`, a pose inicial está no ar.

Para planejar a cena, `areaAtleta(acao)` fornece uma margem para o ciclo inteiro no formato `[esquerda, topo, largura, altura]`, relativa à âncora. Multiplique as quatro medidas pela escala e some `x, y` às duas primeiras. Para criar outra ação, defina `acoes.nome` com `pose(t)`, duração, pose de referência, vista, área e termos de busca. O esqueleto calcula as juntas e `CENAS` cuida dos acessórios opcionais. Veja o [exemplo de aceno](criar.md#boneco-fazendo-uma-ação-nova).

```js
(e, q, [p1, p2, p3]) => {
  atleta(q(p1), 240, 330, "pensar");
  atleta(q(p2, 300), 640, 330, "escrever", 1.2, AZUL);
  atleta(q(p3), 1040, 330, "apresentar", 1, VERDE);
}
```

| Ação | Movimento |
|---|---|
| `escrever` | escreve, marca um visto, sublinha e apaga o quadro |
| `puxar` | puxa a cauda da seta em duas etapas e solta a haste, que vibra |
| `apresentar` | o braço aponta para a lâmpada e ela acende |
| `agachar` | o boneco agacha com a barra nos ombros |
| `levantar` | a barra sobe acima da cabeça |
| `supino` | o boneco deitado no banco empurra a barra para cima |
| `rosca` | alterna os braços com um halter em cada mão |
| `correr`, `caminhar` | braços e pernas alternam em passadas no lugar |
| `pensar` | toca o queixo, coça a cabeça e encolhe os ombros |
| `comemorar` | salta, ergue os braços e comemora entre confetes |
| `acenar`, `apontar_quadro` | cumprimenta com a mão e aponta para o quadro |
| `digitar`, `telefonar`, `operar_maquina` | digita na mesa, atende o celular e aciona alavanca |
| `subir_escadas`, `saltar`, `tropecar` | sobe degraus, salta obstáculo e tropeça com recuperação |
| `pedalar`, `nadar`, `dancar`, `empurrar_caixa` | bicicleta, braçadas na água, dança e empurra caixa |
| `apertar_maos`, `entregar_objeto` | duplas sincronizadas (2 bonecos interagindo) |
| `ler_livro`, `segurar_placa` | lê sentado e vira a página; ergue um cartaz |
| `cozinhar`, `servir`, `tomar_cafe` | mexe a panela com chapéu de chef, leva a bandeja, toma café |
| `carregar_caixa`, `varrer`, `martelar`, `regar_planta` | anda com a caixa, varre, bate o prego, rega e a planta cresce |
| `cantar`, `tocar_violao`, `fotografar` | canta e toca com notas musicais; agacha e dispara o flash |
| `jogar_videogame`, `meditar` | joga em frente à TV; flutua de pernas cruzadas |

### Extras v2 (efeitos e cenas-kit)

- **Mão com giz:** `maoComGiz(g, pontos, opcoes)` e efeitos `giz` / `apagar_giz` (com pó de giz caindo).
- **Metamorfose:** `metamorfose(g, caminhoA, caminhoB, opcoes)` (interpola dois caminhos à mão).
- **Cenas-kit:** `cenasKit.fabrica`, `cenasKit.sala_de_aula`, `cenasKit.foguete` e `cenasKit.cidade`.

### Cenas por nicho

Historinhas animadas prontas, de 640 x 400, centradas em x, y: `cenaViva(g, 700, 390, "hamburguer")`. O quinto argumento é a escala e o sexto troca os textos, na ordem em que aparecem em `cenasVivas[nome].textos`: `cenaViva(g, 700, 390, "ponte_ate_a_meta", 1.4, { textos: ["hoje", "100 alunos"] })`. Texto mais longo que o original encolhe; prefira frases curtas. Os números que sobem (alcance, pontos) são ilustrativos: não apresente como resultado do cliente.

| Nicho | Cenas |
|---|---|
| Consultoria | `no_ao_plano`, `iceberg`, `ponte_ate_a_meta`, `quebra_cabeca`, `bussola`, `xeque_mate`, `balanca`, `efeito_domino`, `saida_do_labirinto`, `raio_x` |
| Tráfego e internet | `funil_de_vendas`, `anuncio_decola`, `viralizou`, `ima_de_clientes`, `pescando_leads`, `teste_ab`, `carrinho_que_volta`, `primeiro_na_busca`, `painel_ao_vivo`, `celular_que_nao_para` |
| Cursos | `livro_magico`, `caiu_a_ficha`, `formatura`, `aula_online`, `arvore_do_saber`, `mapa_do_tesouro`, `subiu_de_nivel`, `quiz_valendo`, `certificado_na_mao`, `laboratorio` |
| Jogos | `fase_de_plataforma`, `chefao`, `fliperama`, `corrida_turbo`, `cobrinha`, `blocos_que_encaixam`, `virou_o_jogo`, `golaco`, `bau_lendario`, `duelo` |
| Restaurantes e lanches | `hamburguer`, `pizzaiolo`, `entrega_a_jato`, `churrasco`, `batata_frita`, `sushi_na_esteira`, `wok_em_chamas`, `milkshake`, `cachorro_quente`, `cafe_perfeito` |

No quadro, elas ficam na aba **Cenas** da biblioteca (**B**).

Nos exercícios, o desenho é ilustrativo e não substitui a orientação de um profissional sobre a técnica.

O ciclo começa depois da entrada da peça e só roda enquanto o boneco está visível na etapa atual. O quadro inteiro, as miniaturas e a preferência de reduzir movimento mostram uma pose parada. O destaque pode ficar ligado ou desligado.

### Carimbar durante a conversa

Abra a biblioteca com **B** ou **✧**. Busque em Emojis, Ícones ou Bonecos e escolha o desenho. Em Bonecos, também vale buscar pelo acessório, como “halteres”. Ícones e bonecos usam a cor atual da caneta. Em Animações, escolha um movimento ou “sem efeito” para emojis e ícones. Os bonecos já têm movimento próprio. O clique posiciona a cabeça e a etapa onde o carimbo foi colocado determina quando ele se move. Clique no quadro ou use **Carimbar** para recolher o painel antes do clique. **Escape** cancela. Depois do carimbo, o quadro volta a mover.

**V** move, **P** desenha e **E** apaga um traço ou carimbo inteiro. A lixeira limpa todos os rabiscos e carimbos. Eles não são salvos. Para incluir o item em uma cena, use **Copiar código**, cole na função da etapa com `g` definido e ajuste o centro sugerido `700, 390` e o tamanho. Se a cópia automática falhar, copie a linha selecionada com Ctrl+C ou Cmd+C.

## O que anima sozinho

Ao avançar, cada peça respeita o atraso de `q`. O grupo aparece subindo de leve. O texto se revela da esquerda para a direita, já com a letra à mão. Os riscos, as setas e os vistos são desenhados. Caixas e cartões entram com um leve giro e um aumento de escala que se estabiliza. O contorno aparece antes da hachura e pulsa duas vezes. O boneco surge traço a traço e balança de leve. As bolinhas de `bola` deixam um rastro curto. No último passo os confetes sobem e caem na faixa inferior reservada.

O quadro inteiro e os passos revisitados ao voltar aparecem completos. Com a preferência de reduzir movimento ativa, o conteúdo aparece de imediato, sem animações.

## Apresentação automática

Use **A** ou o botão **▶** na barra inferior para ligar ou desligar. A apresentação espera o maior atraso do passo mais 4,5 segundos antes de avançar. Com a voz ligada, também espera o áudio terminar, com um limite de segurança. Para no último passo. Se ligar ali ou no quadro inteiro, começa pelo primeiro passo.

Navegar manualmente, clicar no quadro ou usar a roda do mouse desliga o avanço automático. **←** e **PageUp** voltam um passo. **→** e **PageDown** avançam. **Home** volta ao quadro inteiro. **Escape** fecha primeiro o painel aberto, cancela o carimbo ou sai da apresentação. Fora desses casos volta ao quadro inteiro.

## Modo apresentação

Antes de começar, use **⚙** na barra inferior para manter ferramentas de caneta, painel de passos, roteiro do apresentador, marca, barra de navegação ou pontinhos. Tudo começa oculto. O navegador guarda as opções se permitir armazenamento local.

Use **M** ou **apresentar**. Se a tela cheia falhar, a apresentação continua na janela. As teclas de navegação, **A**, **N** e **L** continuam disponíveis mesmo com a barra oculta. A opção de roteiro define se o painel abre ao entrar na apresentação. Você pode alterná-lo com **N** durante a apresentação sem mudar a preferência salva. Ao sair, o painel volta ao estado anterior. Em mover, clique para avançar ou arraste para deslocar o quadro. Com as ferramentas ocultas, o quadro usa mover e ignora **V**, **P** e **E**. Mova o mouse para revelar o cursor e o botão de saída. Saia com **M**, **Escape**, o botão ou a saída de tela cheia do navegador.

## Exemplo

```js
(e, q, [p1, p2, p3]) => {
  cartao(q(p1), 100, 300, 300, 120, LARANJA, "pedido");
  cartao(q(p2), 1000, 300, 300, 120, VERDE, "entregue");
  seta(q(p3), [418, 360, 700, 240, 982, 360], VERDE, bola(p3, VERDE));
}
```
