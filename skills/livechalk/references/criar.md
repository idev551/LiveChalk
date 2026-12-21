# Criar coisas novas no projeto

Use quando a pessoa pedir algo que não está na biblioteca: um boneco fazendo outra ação, um ícone, um emoji, uma animação, uma cena ou um roteiro.

**Regras**

- Mexa só na **cópia do HTML do projeto**, nunca em `assets/modelo.html`.
- Acrescente; não reescreva o que já funciona. Fora os pontos abaixo, o motor continua intocado.
- Desenho original e simples. Nada de personagem, logo ou arte de terceiros sem licença.
- Sem biblioteca externa nem internet: o quadro continua sendo um arquivo só.
- Depois de criar, abra no navegador, confira o movimento e o console. Se não puder abrir, diga que não testou.

## Boneco fazendo uma ação nova

1. Em `const acoes`, acrescente `nome: [duração do ciclo em ms, pose inicial de 0 a 1, "palavras de busca"]`.
2. Em `atleta()`, dentro de `pose(tempo)`, acrescente um `else if (acao === "nome")` **antes do último `else`**. Sem esse ramo a ação não funciona.

Exemplo, um aceno:

```js
// em const acoes
acenar: [1800, .25, "oi tchau cumprimento"],

// em pose(tempo), antes do último else
} else if (acao === "acenar") {
  const mao = [52 + 16 * onda, 6];
  maos = dobrar(ombro, [-30, 98], 32, 1) + dobrar(ombro, mao, 36, 1);
```

| Peça | O que é |
|---|---|
| `u` | vai de 0 a 1 e volta, suave, a cada ciclo |
| `onda` | seno do ciclo, de -1 a 1 |
| `ombro`, `quadril`, `cab` | juntas que você pode mover; a cabeça fica em `[0, 0]`, o chão em `y = 172` |
| `dobrar(a, b, tamanho, lado)` | braço ou perna de `a` até `b`, com cotovelo ou joelho; `lado` é 1 ou -1 |
| `maos`, `pernas` | caminhos dos braços e das pernas; sem `pernas`, o boneco fica em pé |

Acessório (bola, ferramenta, aparelho): crie uma vez, fora de `pose`, com `traco("caminho SVG", cor)`; dentro de `pose`, mova com `mover(acessorio, [x, y], angulo)`. A ação aparece sozinha na aba **Bonecos**.

Use na cena: `atleta(q(p1), 640, 300, "acenar")`. Em exercícios, o desenho é ilustrativo; a técnica correta é com o profissional.

## Ícone, emoji e animação

- **Ícone:** em `const icones`, acrescente `nome: "caminho SVG"`, desenhado numa área de 48 x 48 só com traço (sem preenchimento), levemente torto como os outros. Use `icone(g, x, y, "nome")`.
- **Emoji:** qualquer um funciona direto em `emoji(g, x, y, "🏋️")`. Para listar na biblioteca, acrescente em `const emojis`, no formato das entradas vizinhas. A aparência muda conforme o sistema.
- **Animação:** crie o `@keyframes` no CSS, junto dos que já existem, e uma entrada em `const efeitos` no mesmo formato. Use `efeito(grupo, "nome")`. Movimento calmo, e respeite `prefers-reduced-motion`.
- Se o nome visível for diferente da chave, acrescente em `const rotulos`.

## Cena nova

Uma etapa são duas coisas na mesma posição: os dados em `projeto.etapas` (BLOCO 1) e uma função em `desenhos` (BLOCO 2), com 3 passos. Área de 1400 x 780; desenhe entre `y = 100` e `y = 720`. Funções prontas em [componentes.md](componentes.md).

## Roteiro

Uma fala por passo em `falas`, cerca de 130 palavras por minuto. Conte uma ideia por passo, termine com pergunta ou próximo passo e marque `CONFIRMAR` no que não veio da fonte. Voz: [voz.md](voz.md).
