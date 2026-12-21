---
name: livechalk
description: Cria um quadro animado em um único arquivo HTML (estilo desenhado à mão) para apresentar planejamentos a clientes, aulas e processos, com passos, setas com bolinhas em movimento, caneta e tela cheia. Use quando pedirem quadro animado, mapa mental animado, mapa de projeto, planejamento visual, apresentação de etapas ou "explica isso num quadro". Also use for animated whiteboard, animated mind map, project roadmap or step-by-step visual presentation, and when the user says LiveChalk.
---

# LiveChalk (quadro animado)

Entrega: **um arquivo HTML** que abre no navegador, sem instalar nada e sem internet.

## Passos

1. Descubra: o assunto, para quem é, as etapas (até 6) e os prazos. Pergunte só o que faltar.
2. Copie `assets/modelo.html` para o projeto do usuário com um nome claro.
3. Edite apenas o **BLOCO 1 (dados)** e o **BLOCO 2 (cenas)**. O resto é o motor: não mexa.
4. Leia `references/componentes.md` antes de desenhar as cenas.
5. Abra no navegador, avance os 3 passos de cada etapa e confira: nada sobreposto, texto dentro das caixas, console sem erros. Se não puder abrir, diga que não testou.

## Idioma

O quadro sai no idioma do usuário. Se não for português, traduza também os rótulos da interface (`passos`, `destaque`, `quadro inteiro`, `tela cheia`, os `aria-label`, os `title` e o `lang` da página): são os únicos trechos do motor que podem mudar.

## Regras de qualidade

- **Cada etapa tem um desenho próprio.** Nunca repita o mesmo esquema trocando só o texto. Escolha a forma pelo conteúdo: conversa, funil, ciclo, linha do tempo, tela sendo montada, antes e depois, rede de pessoas.
- Os três desenhos do modelo são exemplos; troque-os.
- Uma cena = uma ideia. Frases de até 4 ou 5 palavras.
- Cada passo acrescenta algo visível.
- Bolinha só onde algo realmente se move (pedido, arquivo, resposta).
- Não invente dados do cliente (preço, prazo, contato). Marque `CONFIRMAR` e avise.
- A letra manuscrita é a do Windows (Segoe Print). Em outros sistemas muda: confira se o texto cabe.

## Sem acesso a arquivos

Em um chat comum, devolva o HTML completo em um bloco de código e peça para salvar como `quadro.html`. Se não tiver o modelo, peça ao usuário para anexar `assets/modelo.html`.
