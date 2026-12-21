# Componentes para desenhar cenas

Cada cena é uma função `(e, q, [p1, p2, p3]) => { ... }`, na mesma ordem de `projeto.etapas`.

- `e`: os dados daquela etapa.
- `q(passo, atraso)`: cria um grupo que aparece naquele passo, com atraso em milissegundos. Desenhe sempre dentro dele.
- Área útil: x de 0 a 1400, y de 100 a 720. O título, o número e o prazo já vêm prontos.

| Função | Desenha |
|---|---|
| `cartao(g, x, y, w, h, cor, frase, tam)` | caixa com texto centralizado |
| `caixa(g, x, y, w, h, cor, { vazia, tracejada })` | só a caixa |
| `texto(g, x, y, frase, tam, cor, ancora)` | texto (`ancora`: `"middle"` ou `"start"`) |
| `seta(g, [x1, y1, cx, cy, x2, y2], cor, fluxo)` | seta curva; `cx, cy` é o ponto que puxa a curva |
| `bola(passo, cor, fase)` | usado como `fluxo`: bolinha correndo na seta naquele passo |
| `boneco(g, x, y)` | pessoa; `x, y` é o centro da cabeça, altura de cerca de 200 |
| `visto(g, x, y)` | marca de conferido |
| `risco(g, d, cor, extra)` | qualquer desenho com um `path` SVG |

Cores: `VERDE`, `LARANJA`, `AZUL`, `BRANCO`, `CINZA`. Caixas preenchidas aceitam só as quatro primeiras.

`passos` em cada etapa são os 3 nomes que aparecem no painel da direita.

```js
(e, q, [p1, p2, p3]) => {
  cartao(q(p1), 100, 300, 300, 120, LARANJA, "pedido");
  seta(q(p2), [412, 360, 700, 240, 988, 360], VERDE, bola(p2, VERDE));
  cartao(q(p3, 400), 1000, 300, 300, 120, VERDE, "entregue");
}
```
