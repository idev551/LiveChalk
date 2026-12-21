# Desenho à mão

O LiveChalk é um quadro **desenhado e escrito à mão**. Tudo o que aparece precisa parecer feito com giz ou caneta: nada de reta de régua, círculo de compasso ou letra de computador perfeita. Também nada pode ficar por cima de outra coisa.

## O motor já faz quase tudo

- `risco`, `caixa`, `cartao`, `seta`, `visto`, `boneco`, `atleta` e `icone` passam pelo `amao`: cada vértice sai um pouco do lugar, as retas envergam de leve, as pontas passam um pouco, contornos com Z sem preenchimento passam um pouco do começo e os trechos longos ganham uma ondulação suave.
- O tremor é **fixo**: a mesma forma sai sempre igual (a semente vem do próprio caminho). Nos bonecos em movimento, cada parte tem semente própria, então o traço torto acompanha o gesto e **não treme a cada quadro**.
- `caixa` passa a caneta duas vezes no contorno contínuo. O tracejado usa uma passada e a hachura segue o mesmo contorno torto, com riscos levemente ondulados.
- `texto` escreve à mão: cada letra sai um pouco acima ou abaixo da linha, levemente inclinada e com espaço diferente; cada palavra varia um pouco de tamanho; a linha inteira fica um tico torta. O texto continua inteiro no elemento (o motor conserva o conteúdo, inclusive os acentos). Em frases com pictogramas, caracteres fora do plano básico ou acentos combinados, só a palavra e a linha variam.
- `emoji` fica como está (o símbolo vem do sistema).

Por isso: **desenhe sempre com essas funções**. Não crie `rect`, `circle`, `line` ou `polyline` diretamente; eles saem perfeitos.

| Precisa de | Use |
|---|---|
| retângulo, moldura, tela, barra | `caixa(g, x, y, w, h, cor, { vazia: true })` ou `risco(g, "M... H... V... Z", cor)` |
| círculo ou bolha | `risco(g, "M100 150a50 50 0 1 0 100 0a50 50 0 1 0 -100 0", cor)` |
| círculo pintado | o mesmo caminho duas vezes, com a mesma `semente`: `risco(g, d, "none", { fill: tom, semente: 1 })` e depois `risco(g, d, BRANCO, { semente: 1 })` |
| linha, sublinhado, divisória | `risco(g, "M100 150H400", cor)` |
| destaque forte (título, moldura) | `risco(g, d, cor, { duplo: true })`: a caneta passa duas vezes |
| traço mais ou menos tremido | `{ amplitude: 1 }` (calmo) a `{ amplitude: 4 }` (rabiscado); o padrão é 2,2 |
| desenho realmente reto (raro: régua, gráfico exato) | `{ reto: true }` |
| texto sem variação (código, número de telefone) | `texto(g, x, y, frase, tam, cor, ancora, { reto: true })` |

`amao(d, opcoes)` também pode ser usado sozinho para obter o caminho à mão de um caminho SVG. Separe os parâmetros dos arcos com espaços. Use sementes numéricas.

## Regras de escrita

- Bonita e legível: a variação é pequena. Não aumente além do padrão do motor.
- **Nunca invente erro de ortografia** para parecer à mão. A imperfeição é só no traço.
- Frases curtas (4 ou 5 palavras): letra à mão ocupa mais espaço. Deixe folga de uns 10% na largura das caixas.
- A letra manuscrita é a do sistema (Segoe Print no Windows; outra fonte cursiva nos outros). Não use fonte da internet.

## Nada por cima de nada

O que se sobrepõe parece erro, não desenho. Antes de desenhar, planeje a cena em áreas reservadas:

- **Cabeçalho reservado:** de `y = 0` a `y = 95` ficam o número, o título, o sublinhado e o prazo (à direita). Não desenhe ali.
- **Área útil:** x de 20 a 1380, y de 100 a 720. Reserve a faixa abaixo para os confetes finais. Divida em colunas (por exemplo 3 de cerca de 430) ou faixas e coloque cada grupo em uma área. Anote as áreas num comentário na função da cena.
- **Espaço entre peças:** pelo menos 20 unidades entre caixas, 12 entre texto e borda de caixa, 16 entre um visto e o texto dele. Rótulo abaixo de figura: comece 20 abaixo do pé (o boneco mede cerca de 200 a partir do centro da cabeça; ícone mede `tam`).
- **Texto dentro de caixa** cabe com folga: largura do texto ≈ `0,6 × tam × letras` em Segoe Print (em MAIÚSCULAS, `0,8 × tam × letras`). Se não couber, diminua a fonte ou aumente a caixa.
- **Setas** saem da borda de uma peça e chegam à borda de outra, sem atravessar texto, caixa ou figura no caminho. Se o caminho direto cruza algo, puxe a curva (`cx, cy`) para contornar. Separe também as origens e reserve cerca de 18 unidades entre a ponta e a borda para a bolinha e o traço.
- **Ordem de entrada:** primeiro aparecem as peças, depois a seta que as liga. Use outro grupo com atraso maior (cerca de 1.000 ms depois do cartão) ou o passo seguinte. Uma peça nova não aparece em cima de uma que já está no quadro: se algo precisa trocar de lugar, use outra área.
- **Bonecos com acessório** (`atleta`) ocupam mais que o corpo: reserve espaço para o quadro, a lâmpada, a barra ou o banco.
- **Animações** (`efeito`) mexem a peça um pouco (pular, flutuar, crescer): deixe uns 20% de folga ao redor dela.

## Conferência automática

Ao abrir o quadro, o motor confere cada etapa e escreve no console:

- `LiveChalk · conferência: nada sobreposto.` quando a verificação não encontrou indícios de conflito;
- `LiveChalk · sobreposição · etapa 2, passo 5: ...` para possíveis conflitos entre textos, caixas, ícones, emojis, bonecos e vistos que se cruzam; texto que sai da caixa ou encosta na borda; seta que passa por cima de texto, figura ou caixa; cruzamento entre hastes de setas, seta que começa antes ou junto de uma caixa próxima da extremidade; peça fora da área de 1400 × 780.

Também dá para rodar de novo no console: `conferirSobreposicoes()` (devolve a lista). A conferência usa retângulos, altura estimada das letras e 25 pontos por haste. Aceita elementos contidos em caixas e usa tolerâncias nas bordas. Pode omitir conflitos ou dar falsos alarmes. Não mede riscos livres, pontas, rastros, carimbos ou a trajetória completa das animações. Confira também os intervalos entre etapas e os extremos de cada movimento.

## Checagem final (faça antes de entregar)

1. Abra o HTML no navegador. O console mostra `nada sobreposto` e nenhum erro.
2. Avance **todos os passos**, um por um, e olhe cada etapa ao fim dos 3 passos e no meio das entradas: nada passa por cima de nada, inclusive durante a animação e com as bolinhas correndo.
3. Nenhum `rect`, `circle`, `line` ou `polyline` criado na cena (procure `el("rect"`, `el("circle"` no BLOCO 2). Retas e círculos vêm de `risco`, `caixa` ou `cartao`.
4. Nenhum `{ reto: true }` sem motivo.
5. Texto legível, sem erro de ortografia, dentro das caixas.
6. Os bonecos em movimento não tremem (o contorno acompanha o gesto).
7. Se não conseguiu abrir no navegador, diga que não testou.
