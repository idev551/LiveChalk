# Criar coisas novas no projeto

Use quando a pessoa pedir algo que não está na biblioteca: um boneco fazendo outra ação, um ícone, um emoji, uma animação, uma cena ou um roteiro.

**Regras**

- Mexa só na **cópia do HTML do projeto**, nunca em `assets/modelo.html`.
- Acrescente; não reescreva o que já funciona. Fora os pontos abaixo, o motor continua intocado.
- Desenho original e simples. Nada de personagem, logo ou arte de terceiros sem licença.
- Sem biblioteca externa nem internet: o quadro continua sendo um arquivo só.
- Tudo novo também sai à mão e sem sobreposição: siga [desenho-a-mao.md](desenho-a-mao.md). Desenhe com `risco` (já aplica o tremor fixo), nunca com `rect`, `circle` ou `line` direto.
- Depois de criar, abra no navegador, confira o movimento e o console. Se não puder abrir, diga que não testou.

## Boneco fazendo uma ação nova

Na cópia do HTML, cole a definição logo **antes** da linha `// ===== BLOCO 2: CENAS`, depois de todas as ações do motor. Colada mais acima, uma ação de mesmo nome é sobrescrita. Use uma chave sem acento e que ainda não exista (procure `acoes.nome` no arquivo). A biblioteca, o código para copiar e o carimbo usam essa chave automaticamente.

Este exemplo faz o boneco acenar duas vezes e voltar ao repouso.

```js
acoes.aceno_duplo = (() => {
  const mao = trilha([
    [0, [22, -73]], [.20, [61, -128]], [.32, [44, -169]],
    [.46, [66, -157]], [.60, [44, -169]], [.74, [66, -157]],
    [.84, [61, -128]], [1, [22, -73]]
  ]);
  return {
    nome: "Aceno duplo", busca: "oi tchau cumprimento", duracao: 2400,
    parada: .32, vista: "frente", caixa: [-96, -212, 240, 228],
    pose(t) {
      return {
        quadril: [0, -83], tronco: 0, cabeca: 0, boca: "sorriso",
        bracos: [
          { alvo: [-22, -73], lado: 1 },
          { alvo: mao(t), lado: 1 }
        ],
        pernas: [{ tornozelo: [-15, -4] }, { tornozelo: [15, -4] }]
      };
    }
  };
})();
```

Dentro de uma função de cena no BLOCO 2, use `atleta(q(p1), 640, 300, "aceno_duplo")`.

- `pose(t)` recebe a fração do ciclo, de 0 a 1. Devolva os mesmos dados para o mesmo instante, sem criar elementos SVG. Faça as poses em 0 e 1 coincidirem. `duracao` é dada em milissegundos. `parada` escolhe a pose inicial, usada também na miniatura e com movimento reduzido.
- `trilha` interpola pares de tempo e valor. Para controlar a aceleração até uma chave, inclua um terceiro campo como em `[.20, [61, -128], "sai"]`. Para uma curva com velocidades nas chaves, use `curva` como em `agachar`.
- O chão local está em `y = 0`, com y positivo para baixo. `caixa` contém esquerda, topo, largura e altura locais. Inclua o alcance máximo dos acessórios. O motor desloca o grupo uma única vez para colocar o centro da cabeça da pose principal em `x, y`.
- `vista` aceita `"frente"` ou `"lado"`. O índice 0 representa o membro à esquerda da tela ou o mais próximo. Os ângulos são em radianos. `tronco` inclina o corpo e `cabeca` acrescenta uma inclinação relativa.
- `resolver(pose, vista)` calcula as juntas com os comprimentos de `OSSO`. Para cada braço, forneça `alvo` e `lado` (1 ou -1 para escolher a dobra), ou `a1` a partir da vertical para baixo e `a2` relativo ao braço. Para cada perna, dê o `tornozelo`. Uma mão alcança até 64 unidades do ombro e o tornozelo até 82 do quadril. Verifique `erro` nos pontos de contato e ajuste a pose se o alvo ficar fora de alcance.

### Acessório opcional

Acrescente `cena: "nome"` à definição da ação e devolva também `cena: { ... }` com os dados do instante em `pose(t)`. Em `const CENAS`, inclua o método `nome(L, cor, realce, uid, def)`. Ele monta o acessório uma vez e devolve uma função `(c, j) => { ... }` que recebe esses dados e as juntas resolvidas. Veja `apresentar` para um exemplo.

Desenhe com `caminho(L.fundo, d, realce)` ou `caminho(L.frente, d, cor)`. Para um objeto rígido, mude o atributo `transform` usando a posição real, como `j.bracos[0].mao`. Para um traço que muda, crie `const fio = parte(caminho(L.frente, "", cor), "fio")` e atualize com `tracar(fio, d)`. A semente fixa mantém o traço à mão estável. Prefira os mesmos comandos L, Q ou C ao longo do ciclo e use o relógio do motor.

## Ícone, emoji e animação

- **Ícone:** em `const icones`, acrescente `nome: "caminho SVG"`, desenhado numa área de 48 x 48 só com traço (sem preenchimento), levemente torto como os outros. O `icone` ainda passa o traço pelo `amao`, então não precisa exagerar. Use `icone(g, x, y, "nome")`.
- **Emoji:** use o símbolo do sistema em `emoji(g, x, y, "🏋️")`. Para listar na biblioteca, acrescente em `const emojis`, no formato das entradas vizinhas. A aparência muda conforme o sistema.
- **Animação:** crie o `@keyframes` no CSS, junto dos que já existem, e uma entrada em `const efeitos` no mesmo formato. Use `efeito(grupo, "nome")`. Movimento calmo, e respeite `prefers-reduced-motion`.
- Se o nome visível for diferente da chave, acrescente em `const rotulos`.

## Cena nova

Uma etapa são duas coisas na mesma posição: os dados em `projeto.etapas` (BLOCO 1) e uma função em `desenhos` (BLOCO 2), com 3 passos. Área de 1400 x 780; use x de 20 a 1380 e desenhe entre `y = 100` e `y = 720`. Funções prontas em [componentes.md](componentes.md). Antes de desenhar, reserve uma área para cada grupo e, depois, rode a checagem final de [desenho-a-mao.md](desenho-a-mao.md).

## Quadro em pé (vídeo 9:16)

Use quando a pessoa disse que o destino é **vídeo** para Reels, TikTok, Stories ou Shorts. No BLOCO 1, ligue `formato: "9:16",`. Cada cena passa a ter **900 x 1200**: use x de 30 a 870 e y de 100 a 1140. Os três desenhos do modelo são para tela deitada: troque todos.

- **Empilhe de cima para baixo**, na ordem em que as coisas acontecem: um passo por faixa (y de 100 a 430, de 450 a 780, de 800 a 1140).
- **Letra grande:** 44 ou mais nos cartões, 64 ou mais na frase principal. É visto no celular.
- Até 3 elementos por faixa. Seta para baixo no lugar de seta para o lado.
- Cena animada: `cenaViva(g, 450, 320, "nome", 1.3)` ocupa a largura toda.
- O primeiro passo tem que prender: comece pela pergunta, pelo problema ou pela cena animada, não por apresentação.
- Não ponha nada importante fora da área: título e marca o vídeo já coloca no alto.

```js
(e, q, [p1, p2, p3]) => {
  cenaViva(q(p1), 450, 340, "corte_novo", 1.3);
  cartao(q(p2), 60, 640, 780, 130, LARANJA, e.problema, 48);
  cartao(q(p3), 60, 890, 780, 150, VERDE, e.convite, 52);
  seta(q(p3, 800), [450, 790, 480, 830, 450, 870], VERDE, bola(p3, VERDE));
},
```

Cores: laranja para o problema, verde para a solução. Abra o HTML para a pessoa aprovar; sobra espaço dos lados na tela do computador, e isso é normal. Depois, `gerar-video.mjs` já sai em 1080x1920 sozinho.

## Cena animada para um nicho sem cena pronta

Quando o assunto não tem cena em `cenasVivas`, crie uma com começo, meio e fim: algo acontece, há uma virada, termina com o resultado. Cole na cópia do projeto, logo **antes** da linha `// ===== BLOCO 2: CENAS`, e use com `cenaViva(g, 700, 390, "corte_novo")`.

```js
{
  const { CHAO, grupo, tr, cheio, pos, ver, ir, ator, emPe, chaoReto, letreiro, confetes, bola } = kitCenas;
  cenasVivas.corte_novo = {
    nome: "Corte novo", nicho: "barbearia", busca: "barbeiro cabelo tesoura", duracao: 6000, parada: .85,
    textos: ["na régua!"],
    montar(g, [frase]) {
      chaoReto(g);
      const cliente = grupo(g); cheio(cliente, bola(34), BRANCO); tr(cliente, "M-11 -4h.5M11 -4h.5M-10 11Q0 19 10 11", BRANCO);
      const cabelo = tr(cliente, "M-34 -8Q-52 -46 -24 -44Q-16 -66 0 -46Q18 -66 26 -42Q50 -44 34 -8", LARANJA, { "stroke-width": 4 });
      const curto = tr(cliente, "M-33 -10Q-26 -42 0 -40Q26 -42 33 -10", LARANJA, { "stroke-width": 5 });
      cheio(g, "M330 238H470L456 330H344ZM400 330V350M360 350H440", AZUL, { duplo: true });
      const barbeiro = ator(g, { cor: VERDE, chave: "barbeiro" }), tesoura = grupo(g);
      tr(tesoura, "M0 0L30 -9M0 0L30 9M-7 -6a6 6 0 1 0 .1 0M-7 8a6 6 0 1 0 .1 0", BRANCO);
      const dizer = letreiro(g, 400, 70, frase, 44), festa = confetes(g, 20, 5);
      pos(cliente, 400, 200);
      return (t, s) => {
        const cortando = t > .15 && t < .62, pronto = ir(t, .6, .66);
        ver(cabelo, 1 - pronto); ver(curto, pronto);
        const alvo = [352 + (cortando ? 10 * Math.sin(s * 9) : 0), 168 + (cortando ? 8 * Math.cos(s * 6) : 40 * pronto)];
        const p = barbeiro.de(alvo);
        barbeiro(emPe(p, [-18, -76], { boca: pronto > .5 ? "aberto" : "sorriso" }), 306, CHAO);
        pos(tesoura, alvo[0], alvo[1], cortando ? 14 * Math.sin(s * 18) : 0);
        dizer(ir(t, .66, .74, "passa"), -4); festa(400, 150, (t - .66) * 6);
      };
    }
  };
}
```

- `montar` desenha uma vez, em 640 x 400, e devolve a função que recebe `t` (0 a 1) e `s` (segundos). Tudo depende só deles: nada de `Math.random()` nem de guardar estado, senão pausa e vídeo quebram.
- `ator` alcança 64 unidades com os braços. `barbeiro.de(ponto)` converte um ponto da cena para a mão dele; deixe o objeto perto.
- Linha que muda a cada quadro: passe os pontos por `kitCenas.torto(ponto)` para continuar feita à mão sem tremer.
- Nicho novo também aparece na aba Cenas se você acrescentar `nichos.barbearia = "Barbearia";`.
- Os textos ficam em `textos`, para a pessoa trocar na biblioteca. Veja o fim da cena e confira se a historinha se entende sem ler nada.

## Roteiro

Uma fala por passo em `falas`, cerca de 130 palavras por minuto. Conte uma ideia por passo, termine com pergunta ou próximo passo e marque `CONFIRMAR` no que não veio da fonte. Voz: [voz.md](voz.md).
