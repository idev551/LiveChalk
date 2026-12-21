# LiveChalk

[English](README.md)

Skill para agentes de IA criarem **quadros animados** de planejamento: um arquivo HTML com desenho à mão, passo a passo, bolinhas correndo pelas setas, caneta para riscar na reunião e tela cheia.

Grátis. Pode usar comercialmente, sem créditos. Não pode revender ([licença](LICENSE.md)).

## Instalar

Com Node.js:

```bash
npx skills add idev551/LiveChalk
```

Ou baixe o repositório e rode, na pasta dele.

Windows (PowerShell):

```powershell
powershell -ExecutionPolicy Bypass -File .\instalar.ps1 -Agente universal
```

```powershell
powershell -ExecutionPolicy Bypass -File .\instalar.ps1 -Agente claude
```

macOS e Linux:

```bash
sh instalar.sh universal
```

Outros agentes e caminhos: [agentes/README.md](agentes/README.md).

## Usar

Peça ao seu agente:

> Faz um quadro animado com as etapas do projeto de site da minha cliente.

No quadro: setas do teclado avançam, `P` caneta, `E` borracha, `V` mover, `Home` mostra tudo.

## Ver um exemplo

Abra [exemplos/site-de-padaria.html](exemplos/site-de-padaria.html) no navegador (projeto fictício).

## Limites

- Até 6 etapas, com 3 passos cada.
- A letra manuscrita é a do Windows; em outros sistemas o visual muda um pouco.
- Feito para computador; no celular funciona, com letra pequena.
