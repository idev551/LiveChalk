// ===== ADDON: BIBLIOTECA MAIOR (ícones por tema, emojis e efeitos) =====
const BIBLIOTECA_CSS = `
  @keyframes fx_sacudir { 0%,40%,100% { transform:none; } 5%,15%,25% { transform:translateX(-9%); } 10%,20%,30% { transform:translateX(9%); } }
  @keyframes fx_deslizar { 0%,100% { transform:translateX(-22%); } 50% { transform:translateX(22%); } }
  @keyframes fx_quicar { 0%,100% { transform:translateY(-42%); animation-timing-function:ease-in; } 46%,54% { transform:scale(1.12,.86); transform-origin:center bottom; animation-timing-function:ease-out; } }
  @keyframes fx_bater { 0%,30%,60%,100% { transform:scale(1); } 15% { transform:scale(1.22); } 45% { transform:scale(1.13); } }
  @keyframes fx_gelatina { 0%,55%,100% { transform:none; } 10% { transform:scale(1.22,.78); } 20% { transform:scale(.82,1.18); } 30% { transform:scale(1.12,.9); } 40% { transform:scale(.95,1.05); } }
  @keyframes fx_virar { 0%,20% { transform:scaleX(1); } 45%,65% { transform:scaleX(-1); } 90%,100% { transform:scaleX(1); } }
  @keyframes fx_surgir { 0%,4% { transform:scale(0) rotate(-40deg); } 20% { transform:scale(1.2) rotate(6deg); } 28%,86% { transform:none; } 96%,100% { transform:scale(0) rotate(30deg); } }
  @keyframes fx_orbitar { 0% { transform:rotate(0deg) translateX(20%) rotate(0deg); } 100% { transform:rotate(360deg) translateX(20%) rotate(-360deg); } }
  @keyframes fx_respirar { 0%,100% { transform:scale(.94); opacity:.75; } 50% { transform:scale(1.07); opacity:1; } }
  @keyframes fx_neon { 0%,100% { filter:drop-shadow(0 0 1px currentColor); opacity:.8; } 50% { filter:drop-shadow(0 0 9px #f3e27a); opacity:1; } }
  @keyframes fx_impacto { 0% { transform:scale(2.2); opacity:0; animation-timing-function:ease-in; } 14% { transform:scale(.88); opacity:1; } 21% { transform:scale(1.07); } 28%,88% { transform:none; opacity:1; } 100% { transform:none; opacity:0; } }
  @keyframes fx_pendulo { 0%,100% { transform:rotate(-16deg); transform-origin:center top; } 50% { transform:rotate(16deg); transform-origin:center top; } }
`;
Object.assign(efeitos, {
  sacudir: "fx_sacudir 1.8s linear", deslizar: "fx_deslizar 2.6s ease-in-out", quicar: "fx_quicar 1.1s", bater: "fx_bater 1.3s ease-in-out",
  gelatina: "fx_gelatina 1.9s ease-in-out", virar: "fx_virar 3.2s ease-in-out", surgir: "fx_surgir 3.4s ease-out", orbitar: "fx_orbitar 3s linear",
  respirar: "fx_respirar 3.2s ease-in-out", neon: "fx_neon 1.8s ease-in-out", impacto: "fx_impacto 3s ease-out", pendulo: "fx_pendulo 1.9s ease-in-out"
});
Object.assign(rotulosExtras, { bater: "bater como coração", impacto: "chegar com impacto", pendulo: "pêndulo" });

;(() => {
  const o = (x, y, r) => `M${x + r} ${y}a${r} ${r} 0 1 1 ${-2 * r} 0a${r} ${r} 0 1 1 ${2 * r} 0`;
  // tema: [nome no código, nome na tela, desenho em folha de 48 x 48, outras palavras para a busca]
  const novos = {
    "Negócios e dinheiro": [
      ["maleta", "maleta", "M4 15H44V41H4ZM17 15V8H31V15M4 26Q24 34 44 26M21 27H27V33H21Z", "trabalho executivo consultoria"],
      ["contrato", "contrato", "M8 4H33L40 11V44H8ZM14 13H27M14 20H34M14 27H34M14 37Q18 30 20 36T27 35T34 36", "assinatura acordo"],
      ["cartao", "cartão", "M3 11H45V38H3ZM3 18H45M3 22H45M9 31H20M34 31H39", "crédito pagamento"],
      ["moedas", "moedas", "M6 14C6 7 28 7 28 14C28 21 6 21 6 14V35C6 42 28 42 28 35V14M6 21C6 28 28 28 28 21M6 28C6 35 28 35 28 28" + o(37, 33, 8) + "M37 29V37", "dinheiro lucro"],
      ["cofrinho", "cofrinho", "M9 24C9 12 34 10 38 21L44 23V31L38 33L35 42H29L28 38H19L18 42H12L11 35Q8 31 9 24M34 14L38 9V20M18 14Q23 12 28 14M34 24h.4M9 26Q3 27 4 21" + o(23, 6, 3), "poupança economia porquinho"],
      ["etiqueta", "etiqueta de preço", "M4 6L23 4L45 27L27 45L5 23Z" + o(14, 14, 3) + "M22 22L31 31M18 27L26 35", "promoção desconto oferta"],
      ["recibo", "recibo", "M9 4L14 8L19 4L24 8L29 4L34 8L39 4V44L34 40L29 44L24 40L19 44L14 40L9 44ZM15 16H33M15 23H33M15 31H23M29 31H33", "nota fiscal conta"],
      ["calculadora", "calculadora", "M9 4H39V44H9ZM14 9H34V17H14ZM15 24h.5M24 24h.5M33 24h.5M15 31h.5M24 31h.5M33 31h.5M15 38h.5M24 38H33", "custo orçamento"],
      ["subida", "gráfico subindo", "M4 40L17 27L25 33L43 11M31 10L44 9L44 22", "crescimento aumento lucro"],
      ["queda", "gráfico caindo", "M4 9L17 22L25 16L43 38M31 39L44 40L43 27", "prejuízo perda"],
      ["grafico_pizza", "gráfico de pizza", "M22 7C1 7 1 44 22 44C38 44 41 33 40 26H22ZM28 4V20H44C44 10 37 4 28 4", "porcentagem fatia"],
      ["funil", "funil", "M4 6H44L29 25V39L19 44V25ZM10 13H38", "vendas filtro etapas"],
      ["organograma", "organograma", "M17 4H31V14H17ZM24 14V23M9 32V23H39V32M24 23V32M3 32H15V43H3ZM18 32H30V43H18ZM33 32H45V43H33Z", "hierarquia equipe estrutura"],
      ["medalha", "medalha", "M15 3L22 19M33 3L26 19M9 3H19L24 13L29 3H39" + o(24, 31, 13) + "M24 23L27 29L33 30L28 34L30 40L24 37L18 40L20 34L15 30L21 29Z", "prêmio primeiro"],
      ["diamante", "diamante", "M12 7H36L45 19L24 44L3 19ZM3 19H45M12 7L17 19L24 44L31 19L36 7M17 19L24 7L31 19", "premium valor joia"],
      ["predio", "prédio", "M9 44V5H31V44M31 18H41V44M4 44H45M15 12H18M23 12H26M15 20H18M23 20H26M15 28H18M23 28H26M17 44V36H24V44M35 25H37M35 33H37", "empresa escritório"],
      ["fabrica", "fábrica", "M4 44V21L16 28V20L28 28V20L33 23L35 5H41L44 44ZM11 35H16M22 35H27M33 35H38", "indústria produção"],
      ["cracha", "crachá", "M9 14H39V44H9ZM20 14V9H28V14M17 3L22 9M31 3L26 9" + o(24, 24, 5) + "M15 37Q17 31 24 31Q31 31 33 37", "funcionário identificação"]
    ],
    "Marketing e internet": [
      ["megafone", "megafone", "M5 19L15 18L38 6V39L15 29L5 28ZM15 18V29M11 29L15 43H21L18 30M42 16Q47 22 42 29", "anúncio divulgar propaganda"],
      ["curtir", "curtir", "M4 21H13V43H4ZM13 23L22 5Q30 4 27 18H42Q45 19 44 23L39 41Q38 43 35 43H13", "like joinha positivo"],
      ["sino", "sino", "M7 36Q13 31 13 20Q13 8 24 8Q35 8 35 20Q35 31 41 36ZM20 40Q24 46 28 40M24 8V3", "notificação aviso lembrete"],
      ["tocar", "tocar vídeo", o(24, 24, 20) + "M19 15L34 24L19 33Z", "play assistir"],
      ["video", "câmera de vídeo", "M4 13H31V36H4ZM31 21L44 13V36L31 28M10 19H15", "filmar gravação reels"],
      ["microfone", "microfone", "M17 10Q17 3 24 3Q31 3 31 10V22Q31 29 24 29Q17 29 17 22ZM10 21Q11 36 24 36Q37 36 38 21M24 36V44M15 44H33", "podcast voz áudio"],
      ["wifi", "wi-fi", "M4 19Q24 1 44 19M11 27Q24 15 37 27M18 34Q24 29 30 34M24 41h.6", "conexão rede sinal"],
      ["link", "link", "M20 28L29 19M17 21L9 29Q3 36 9 41Q14 45 20 39L27 32M21 16L28 9Q34 3 39 8Q45 14 39 20L31 28", "corrente url endereço"],
      ["compartilhar", "compartilhar", o(11, 24, 6) + o(36, 10, 6) + o(36, 38, 6) + "M16 21L31 13M16 27L31 35", "rede social enviar"],
      ["clique", "clique do mouse", "M17 16L22 42L28 34L37 43L42 38L33 29L41 24ZM12 4V10M4 12H10M6 5L11 10M20 6L17 11M5 21L10 18", "cursor seta botão"],
      ["navegador", "janela do navegador", "M4 7H44V41H4ZM4 16H44M9 11.500h.5M14 11.500h.5M19 11.500h.5M10 23H23V34H10ZM29 23H38M29 28H38M29 34H35", "site página web landing"],
      ["arroba", "arroba", "M31 24C31 14 16 14 16 25C16 34 28 35 31 26V17V27Q32 34 38 31Q44 27 43 20C41 -1 5 1 5 25C5 45 25 48 36 41", "email perfil"],
      ["hashtag", "hashtag", "M18 5L12 43M36 5L30 43M7 16H43M5 32H41", "jogo da velha tema"],
      ["publicacao", "publicação", "M8 4H40V44H8ZM8 13H40M13 8.500h.5M18 8.500H27M12 33L20 23L26 29L31 24L37 33ZM13 39H17M22 39H26", "post feed rede social foto"],
      ["foto", "foto", "M4 8H44V40H4ZM4 34L16 21L26 32L33 25L44 35" + o(33, 16, 4), "imagem galeria"],
      ["robo", "robô", "M9 16H39V38H9ZM24 16V8M24 5h.4M17 24v3M31 24v3M17 33H31M4 23V31M44 23V31M16 38V44M32 38V44", "automação ia inteligência bot"],
      ["qr_code", "QR code", "M5 5H19V19H5ZM11 11H13V13H11ZM29 5H43V19H29ZM35 11H37V13H35ZM5 29H19V43H5ZM11 35H13V37H11ZM29 29H34V34M43 29V35H38M29 40V43H34M40 42H43", "pix leitura código"],
      ["carta_aberta", "e-mail aberto", "M4 19L24 5L44 19V43H4ZM4 19L24 32L44 19M4 43L18 29M44 43L30 29", "newsletter mensagem lida"],
      ["notebook", "notebook", "M9 8H39V32H9ZM3 40L9 32H39L45 40ZM20 37H28", "computador trabalho"],
      ["fones", "fones de ouvido", "M6 32V25C6 0 42 0 42 25V32M6 28H13V42H9Q6 42 6 38ZM42 28H35V42H39Q42 42 42 38Z", "música atendimento suporte"]
    ],
    "Cursos e estudo": [
      ["capelo", "capelo", "M2 17L24 7L46 17L24 27ZM11 22V34Q24 43 37 34V22M42 19V35L39 41H45L42 35", "formatura faculdade"],
      ["diploma", "diploma", "M4 7H44V35H4ZM11 14H31M11 20H26M11 26H20" + o(35, 29, 6) + "M31 34L29 45L35 41L41 45L39 34", "certificado conclusão"],
      ["lousa", "lousa", "M3 6H45V34H3ZM10 14L15 27L20 14M12 22H18M26 16H38M26 22H36M26 28H31M13 34L9 45M35 34L39 45", "aula quadro professor"],
      ["mochila", "mochila", "M9 44V21Q9 9 24 9Q39 9 39 21V44ZM18 9V4H30V9M15 28H33V38H15ZM15 32H33M17 20H31M9 28H4V39H9M39 28H44V39H39", "escola aluno"],
      ["atomo", "átomo", o(24, 24, 3) + "M4 24C4 13 44 13 44 24C44 35 4 35 4 24M14 7C23 2 43 36 34 41C25 46 5 12 14 7M34 7C43 12 23 46 14 41C5 36 25 2 34 7", "ciência física química"],
      ["frasco", "frasco de laboratório", "M18 4H30M20 4V18L6 40Q5 44 10 44H38Q43 44 42 40L28 18V4M12 31H36M20 37h.5M28 36h.5M25 25h.5", "experimento química teste"],
      ["cerebro", "cérebro", "M23 8C18 1 9 6 11 13C3 14 3 24 8 27C5 35 12 41 17 38C19 45 24 42 24 38V9C27 1 38 5 37 13C45 15 45 24 40 27C43 35 36 41 31 38C29 45 24 42 24 38M11 13Q15 13 17 17M8 27Q13 28 15 24M37 13Q33 14 31 18M40 27Q35 28 33 24", "mente inteligência memória"],
      ["regua", "régua", "M4 34L34 4L44 14L14 44ZM11 27L15 31M17 21L23 27M23 15L27 19M29 9L35 15", "medida escola"],
      ["caderno", "caderno", "M11 4H41V44H11ZM18 4V44M6 11H14M6 20H14M6 29H14M6 38H14M24 14H35M24 21H35M24 28H31", "anotação agenda"],
      ["ampulheta", "ampulheta", "M10 4H38M10 44H38M13 4Q13 17 23 24Q13 31 13 44M35 4Q35 17 25 24Q35 31 35 44M18 14H30M24 24V33M18 40L24 34L30 40", "tempo prazo espera"],
      ["peca", "peça de quebra-cabeça", "M5 14H17C12 4 30 4 25 14H37V25C47 20 47 38 37 33V44H5V33C15 38 15 20 5 25Z", "encaixe solução"],
      ["podio", "pódio", "M17 44V20H31V44M17 29H3V44H45V34H31M22 30L25 27V37M24 3L26 8L31 8.500L27 12L28 17L24 14L20 17L21 12L17 8.500L22 8Z", "vencedor ranking"],
      ["tarefas", "lista de tarefas", "M9 6H39V44H9ZM18 3H30V10H18ZM14 19L17 22L21 16M25 20H34M14 29L17 32L21 26M25 30H34M14 38H20M25 38H31", "checklist prova exercício"],
      ["pergunta", "pergunta", "M14 16C13 2 36 2 35 15C35 24 24 23 24 33M24 41v.6", "dúvida interrogação"],
      ["abc", "letras ABC", "M3 35L10 13L17 35M6 28H14M21 14V35Q31 36 31 29Q31 25 25 24Q30 22 29 18Q28 13 21 14M46 17Q36 9 35 25Q36 40 46 32", "alfabeto idioma português"]
    ],
    "Jogos e esporte": [
      ["controle", "controle de videogame", "M14 13H34Q42 13 45 34Q45 43 38 39L32 32H16L10 39Q3 43 3 34Q6 13 14 13M16 18V27M11.500 22.500H20.500M31 20h.5M36 24h.5M26 18H22", "game console"],
      ["dado", "dado", "M4 14L24 4L44 14V35L24 45L4 35ZM4 14L24 24L44 14M24 24V45M24 14h.5M11 24h.5M17 34h.5M31 28h.5M37 25h.5M31 37h.5M37 33h.5", "sorte tabuleiro"],
      ["espada", "espada", "M42 4L44 6L43 13L20 34L14 28L35 5ZM10 24L24 38M17 31L7 41M4 40L8 44M36 12L19 29", "batalha rpg luta"],
      ["escudo", "escudo", "M24 3Q33 9 43 9Q45 33 24 45Q3 33 5 9Q15 9 24 3M24 3V45M7 23H41", "defesa proteção segurança"],
      ["pocao", "poção", "M19 4H29M20 4V15C4 20 5 44 24 44C43 44 44 20 28 15V4M9 28Q16 24 24 28T39 28M18 35h.5M28 36h.5M24 21h.5", "magia vida"],
      ["fantasminha", "fantasminha", "M8 43V21C8 -1 40 -1 40 21V43L34 37L29 43L24 37L19 43L14 37ZM18 19v3M30 19v3M20 29Q24 33 28 29", "monstro susto"],
      ["coroa", "coroa", "M6 38L3 13L15 23L24 7L33 23L45 13L42 38ZM7 43H41M24 30h.5M15 32h.5M33 32h.5", "rei líder vencedor"],
      ["bomba", "bomba", o(20, 29, 15) + "M28 15L33 10L38 15L33 20M36 12Q40 5 44 9M12 27Q13 21 18 20M43 3V5M46 13H47", "explosão perigo"],
      ["bola", "bola de futebol", o(24, 24, 20) + "M24 15L32 21L29 30H19L16 21ZM24 15V4M32 21L43 18M29 30L36 40M19 30L12 40M16 21L5 18", "gol esporte"],
      ["basquete", "bola de basquete", o(24, 24, 20) + "M4 24H44M24 4V44M10 10Q21 24 10 38M38 10Q27 24 38 38", "esporte cesta"],
      ["peao", "peão de xadrez", o(24, 11, 7) + "M16 20H32M20 20Q21 31 13 37H35Q27 31 28 20M9 44H39V37H9Z", "estratégia jogada"],
      ["bau", "baú do tesouro", "M4 21Q5 7 15 7H33Q43 7 44 21ZM4 21V42H44V21M20 18H28V28H20ZM24 22V24M12 8V42M36 8V42", "recompensa prêmio loot"],
      ["raio", "raio", "M29 3L8 27H22L18 45L41 19H26Z", "energia rápido poder"],
      ["cartas", "cartas de baralho", "M18 7L39 11L33 43L12 39ZM12 12L5 14L10 39M26 19Q20 26 25 30Q27 27 30 31Q35 28 26 19", "baralho jogo"],
      ["joystick", "alavanca de fliperama", "M6 32H42V44H6ZM22 32V17M26 32V17" + o(24, 11, 7) + "M12 32Q13 27 17 27M34 38h.5M14 38H20", "arcade game"],
      ["halter", "halter", "M4 18H9V30H4ZM9 12H16V36H9ZM16 24H32M32 12H39V36H32ZM39 18H44V30H39Z", "academia treino força"]
    ],
    "Comida e bebida": [
      ["lanche", "hambúrguer", "M5 20Q6 5 24 5Q42 5 43 20ZM4 26Q9 21 14 26T24 26T34 26T44 26M5 32H43M6 36H42Q42 43 36 43H12Q6 43 6 36M16 12h.5M25 10h.5M33 14h.5", "burger lanchonete sanduíche"],
      ["pizza", "fatia de pizza", "M5 11Q24 0 43 11L24 45ZM8 16Q24 6 40 16" + o(20, 20, 3) + o(29, 22, 3) + o(24, 32, 2.500), "pizzaria"],
      ["batata", "batata frita", "M9 20Q24 27 39 20L35 44H13ZM12 20L10 7H15L17 22M18 22V4H23V23M25 23L27 5H32L30 22M33 21L36 9L40 11L38 20", "fritas porção"],
      ["refrigerante", "refrigerante", "M10 15H38L34 44H14ZM8 10H40V15H8ZM24 10L27 2H34M12 24H36M13 34H35", "copo bebida canudo suco"],
      ["sorvete", "sorvete", "M12 22L24 45L36 22M10 22Q6 13 15 12Q15 3 24 3Q33 3 33 12Q42 13 38 22ZM17 24L29 36M31 24L19 36", "casquinha sobremesa"],
      ["talheres", "talheres", "M11 4V16Q11 21 15 21Q19 21 19 16V4M15 4V44M34 44V28M34 28Q28 27 30 14Q31 5 34 4Z", "restaurante garfo faca comer"],
      ["panela", "panela", "M7 20H41V36Q41 42 35 42H13Q7 42 7 36ZM3 25H7M41 25H45M5 15H43M20 15V10H28V15M15 27V33", "cozinha cozinhar"],
      ["chapeu_chef", "chapéu de chef", "M13 30C0 29 3 11 14 14C16 2 32 2 34 14C45 11 48 29 35 30V43H13ZM13 37H35M20 30V24M28 30V24", "cozinheiro"],
      ["bandeja", "prato coberto", "M6 33C6 8 42 8 42 33ZM3 33H45L40 40H8ZM24 14V10M21 9a3 3 0 1 1 6 0M13 26Q15 19 21 18", "garçom servir restaurante"],
      ["cerveja", "caneca de cerveja", "M9 18H33V44H9ZM33 23H42V38H33M9 18Q4 9 13 10Q16 2 23 7Q32 3 33 11Q39 15 33 18M16 25V37M24 25V37", "chope bar bebida"],
      ["taca", "taça", "M13 4H35Q38 25 24 27Q10 25 13 4M12 14H36M24 27V43M14 44H34", "vinho brinde"],
      ["bolo", "bolo", "M5 25H43V43H5ZM5 32Q10 38 15 32T25 32T35 32T43 32M12 25V16M24 25V16M36 25V16M12 10v1M24 10v1M36 10v1", "aniversário festa confeitaria"],
      ["rosquinha", "rosquinha", o(24, 24, 20) + o(24, 24, 7) + "M12 17L15 19M22 9L25 10M35 15L33 18M38 27H35M29 37L31 35M15 34L17 32M10 26H12", "donut doce"],
      ["ovo_frito", "ovo frito", "M10 12Q19 0 29 8Q45 7 43 23Q48 38 32 39Q22 49 14 38Q-1 33 6 22Q3 16 10 12" + o(24, 23, 8), "café da manhã"],
      ["peixe", "peixe", "M4 24Q17 6 35 23L45 13V36L35 25Q17 43 4 24M13 21h.5M20 15Q25 24 20 33", "sushi pescado"],
      ["bife", "bife", "M7 31C-1 13 17 2 31 8C46 13 48 27 38 33C28 38 24 32 19 39C14 44 9 39 7 31" + o(29, 18, 5) + "M14 24L18 30M20 21L23 26", "carne churrasco picanha"],
      ["cardapio", "cardápio", "M7 5H23Q24 5 24 7V44H7ZM24 7Q24 5 26 5H41V44H24M12 13H19M12 20H19M12 27H17M29 13H36M29 20H36M29 27H34M29 35H36", "menu preço restaurante"],
      ["pimenta", "pimenta", "M31 13Q42 15 38 27Q31 43 6 43Q23 34 25 20Q26 13 31 13M31 13Q29 6 35 4M27 14Q32 18 38 17", "picante tempero"],
      ["maca", "maçã", "M24 14C9 5 0 25 11 38Q17 46 24 42Q31 46 37 38C48 25 39 5 24 14M24 14Q23 8 26 4M27 9Q32 3 38 6Q34 12 27 9", "fruta saudável"],
      ["moto", "moto de entrega", o(11, 37, 6) + o(38, 37, 6) + "M17 37H29Q30 27 37 27L33 12H28M33 17L37 27M17 37L12 28H26L29 32M4 13H18V27H4ZM4 20H18", "delivery entregador"]
    ],
    "Saúde e beleza": [
      ["cruz_medica", "cruz médica", "M17 4H31V17H44V31H31V44H17V31H4V17H17Z", "hospital farmácia clínica"],
      ["batimento", "batimento cardíaco", "M3 25H12L17 12L25 39L31 19L35 25H45", "saúde exame pulso"],
      ["capsula", "cápsula", "M8 28L28 8Q34 3 40 9Q45 15 40 21L21 40Q14 45 8 40Q3 34 8 28M18 18L31 31M29 13Q33 9 36 13", "remédio comprimido"],
      ["dente", "dente", "M10 8Q17 3 24 8Q31 3 38 8Q45 16 38 27L34 43Q29 46 28 34Q24 27 20 34Q19 46 14 43L10 27Q3 16 10 8M14 13Q16 10 20 12", "dentista sorriso"],
      ["estetoscopio", "estetoscópio", "M9 5H6V17Q7 28 15 28Q23 28 24 17V5H21M15 28V34Q16 44 27 44Q37 43 37 31" + o(37, 25, 6), "médico consulta"],
      ["tesoura", "tesoura", o(12, 37, 6) + o(36, 37, 6) + "M15 32L33 4M33 32L15 4", "salão cabelo cortar"],
      ["batom", "batom", "M16 26H32V44H16ZM18 26V18H30V26M20 18V9L28 4V18M16 32H32", "maquiagem beleza"],
      ["espelho", "espelho", o(24, 18, 14) + "M24 32V45M20 45H28M17 17Q18 11 23 10", "beleza salão"],
      ["lotus", "flor de lótus", "M24 38Q12 26 24 8Q36 26 24 38M24 38Q7 37 9 17Q16 18 19 23M24 38Q41 37 39 17Q32 18 29 23M9 26Q2 27 3 29Q10 41 24 38Q38 41 45 29Q46 27 39 26", "yoga spa bem-estar"],
      ["balanca_peso", "balança de peso", "M6 7H42V43H6ZM14 13Q24 6 34 13L30 23H18ZM24 22L27 14M14 35H34", "peso dieta nutrição"]
    ],
    "Casa e serviços": [
      ["martelo", "martelo", "M8 9L26 5L35 11L41 9L43 17L36 19L27 16L10 18ZM19 17L15 44H22L26 16", "obra conserto"],
      ["chave_inglesa", "chave inglesa", "M31 5C20 7 19 16 22 21L5 38Q4 43 10 43L27 26C34 29 43 26 43 15L35 21L28 19L26 12Z", "ferramenta manutenção mecânico"],
      ["rolo_de_tinta", "rolo de tinta", "M5 6H36V18H5ZM36 12H43V25H23V31M19 31H27V45H19Z", "pintura reforma"],
      ["tomada", "tomada", "M15 4V15M33 4V15M10 15H38V24Q37 34 24 34Q11 34 10 24ZM24 34V45", "energia elétrica eletricista"],
      ["torneira", "torneira", "M5 17H30Q42 17 42 31H33Q33 26 28 26H5ZM19 17V9M11 8H27M38 37Q33 44 38 45Q43 44 38 37", "encanador água vazamento"],
      ["carro", "carro", "M4 33V23L11 21L17 11H33L40 21L45 24V33H41M4 33H8M18 33H31M12 21H40M25 11V21" + o(13, 34, 5) + o(36, 34, 5), "veículo oficina"],
      ["bicicleta", "bicicleta", o(11, 32, 9) + o(37, 32, 9) + "M11 32L18 17H31L37 32M18 17L24 32L31 17M11 32H24M15 13H21M31 17L29 10H35", "bike pedal"],
      ["aviao", "avião", "M21 5Q24 0 27 5V18L45 29V34L27 28V38L33 42V45L24 43L15 45V42L21 38V28L3 34V29L21 18Z", "viagem turismo"],
      ["onibus", "ônibus", "M5 8H43V36H5ZM5 14H43V24H5ZM18 14V24M31 14V24M10 30H13M35 30H38" + o(14, 38, 4) + o(34, 38, 4), "transporte passageiro"],
      ["mala", "mala de viagem", "M10 14H38V41H10ZM18 14V4H30V14M18 20V35M30 20V35M15 41V45M33 41V45", "viagem hotel"],
      ["cama", "cama", "M4 9V42M4 35H44V42M44 35V26Q43 21 37 21H4M9 21V15H20V21", "hotel dormir quarto"],
      ["porta", "porta", "M10 44V4H38V44M4 44H44M32 24v2M16 10H32M16 10V18H32V10M16 26H27V38H16Z", "entrada saída"],
      ["guarda_chuva", "guarda-chuva", "M4 24C5 -1 43 -1 44 24Q39 19 34 24Q29 19 24 24Q19 19 14 24Q9 19 4 24M24 24V39Q24 45 18 44Q15 43 15 39M24 5V2", "proteção seguro chuva"],
      ["vaso", "planta no vaso", "M12 29H36L33 45H15ZM24 29V15M24 21Q9 22 9 9Q22 8 24 19M24 17Q24 4 39 4Q39 17 24 19", "decoração jardim"]
    ],
    "Natureza e bichos": [
      ["arvore", "árvore", "M21 45V31M27 45V31M24 32C5 38 0 21 11 18C9 4 24 0 28 8C40 5 44 19 38 21C45 32 33 36 24 32M16 45H33", "floresta ecologia"],
      ["flor", "flor", o(24, 17, 5) + "M20 13Q15 2 24 3Q33 2 28 13M28 14Q40 8 40 17Q40 26 29 19M27 21Q34 32 24 32Q14 32 21 21M19 19Q8 26 8 17Q8 8 20 14M24 32V46M24 41Q33 41 35 34Q26 33 24 41", "jardim floricultura"],
      ["montanha", "montanha", "M2 42L17 14L25 28L32 18L46 42ZM11 25L15 23L18 27L21 21M36 7a4 4 0 1 1 -8 0a4 4 0 1 1 8 0", "desafio meta trilha"],
      ["onda", "onda", "M3 40Q5 11 26 8Q42 8 42 21Q38 15 32 18Q26 24 33 31Q39 36 45 34M3 44Q10 39 17 44T31 44T45 44", "mar praia"],
      ["lua", "lua", "M31 5C8 0 -4 32 17 42Q32 48 42 33C23 38 14 18 31 5M37 10V16M34 13H40", "noite dormir"],
      ["fogo", "fogo", "M24 45C5 44 5 27 14 19Q15 26 19 26Q17 12 28 3Q28 14 35 20C45 30 40 45 24 45M24 45Q14 38 24 28Q34 38 24 45", "quente promoção urgente"],
      ["gota", "gota", "M24 4Q42 26 38 35Q35 45 24 45Q13 45 10 35Q6 26 24 4M16 33Q18 39 24 39", "água chuva líquido"],
      ["floco_de_neve", "floco de neve", "M24 3V45M6 13L42 35M42 13L6 35M19 6L24 11L29 6M19 42L24 37L29 42M6 20L12 17L10 10M42 28L36 31L38 38M42 20L36 17L38 10M6 28L12 31L10 38", "frio gelado inverno"],
      ["pata", "pata", "M24 24Q34 25 37 36Q37 44 29 42Q24 40 19 42Q11 44 11 36Q14 25 24 24" + o(9, 20, 4) + o(19, 11, 4) + o(30, 11, 4) + o(39, 20, 4), "pet shop veterinário cachorro gato"],
      ["gato", "gato", "M8 20L9 4L18 11H30L39 4L40 20Q44 42 24 43Q4 42 8 20M17 22v3M31 22v3M22 30H26L24 32ZM24 32Q21 37 17 34M24 32Q27 37 31 34M3 27L11 29M45 27L37 29", "pet animal"],
      ["cachorro", "cachorro", "M12 12Q24 5 36 12Q39 24 36 35Q31 44 24 44Q17 44 12 35Q9 24 12 12M12 12Q2 11 4 27Q9 31 11 23M36 12Q46 11 44 27Q39 31 37 23M18 21v3M30 21v3M21 30H27L24 33ZM24 33V37Q20 41 17 37M24 37Q28 41 31 37", "pet animal"],
      ["passaro", "passarinho", "M4 40Q15 39 16 26Q17 9 31 9Q38 10 38 17L45 19L38 23Q38 38 23 39ZM31 16h.5M17 27Q27 27 27 19M22 39V45M28 38V45", "ave livre"]
    ],
    "Setas": [
      ["seta_direita", "seta para a direita", "M4 24H43M30 11L44 24L30 37", "próximo ir"],
      ["seta_esquerda", "seta para a esquerda", "M44 24H5M18 11L4 24L18 37", "voltar"],
      ["seta_cima", "seta para cima", "M24 44V5M11 18L24 4L37 18", "subir aumentar"],
      ["seta_baixo", "seta para baixo", "M24 4V43M11 30L24 44L37 30", "descer diminuir"],
      ["seta_curva", "seta curva", "M4 39Q8 10 41 13M30 4L43 13L32 24", "levar"],
      ["seta_lacada", "seta com laço", "M3 34Q19 38 27 24Q32 8 21 9Q12 13 20 25Q29 36 43 27M33 23L44 26L38 37", "mão rabiscada"],
      ["seta_volta", "seta de retorno", "M42 41Q46 15 9 16M20 5L7 16L20 28", "desfazer voltar resposta"],
      ["seta_dupla", "seta dupla", "M5 24H43M14 13L4 24L14 35M34 13L44 24L34 35", "troca ida volta"],
      ["seta_grossa", "seta grossa", "M4 17H25V7L45 24L25 41V31H4Z", "destaque próximo"],
      ["seta_zigue_zague", "seta em zigue-zague", "M4 8L20 14L10 25L30 28L20 38L42 41M33 32L44 41L32 46", "caminho difícil"],
      ["ciclo", "ciclo", "M8 20Q12 5 28 6Q37 8 40 16M41 6V17H30M40 28Q36 43 20 42Q11 40 8 32M7 42V31H18", "repetir recorrente atualizar"],
      ["bifurcacao", "caminhos que se dividem", "M4 24H17Q24 23 28 11H43M17 24Q24 25 28 37H43M36 4L44 11L36 18M36 30L44 37L36 44", "decisão escolha opção"],
      ["convergir", "caminhos que se juntam", "M4 9H12Q21 11 24 24H43M4 39H12Q21 37 24 24M4 24H24M34 15L44 24L34 33", "unir somar integrar"],
      ["expandir", "expandir", "M28 20L43 5M32 4H44V16M20 28L5 43M4 32V44H16M20 20L5 5M4 16V4H16M28 28L43 43M32 44H44V32", "crescer ampliar"]
    ],
    "Balões e destaques": [
      ["balao_fala", "balão de fala", "M9 5H39Q45 5 45 12V26Q45 33 39 33H23L12 44V33H9Q3 33 3 26V12Q3 5 9 5", "falar conversa depoimento"],
      ["balao_pensamento", "balão de pensamento", "M14 31C1 32 1 18 10 17C8 5 23 2 27 9C37 3 45 12 40 18C49 24 42 34 33 30Q24 37 14 31" + o(13, 38, 3) + o(7, 44, 1.500), "pensar ideia"],
      ["explosao", "explosão de destaque", "M24 2L29 13L39 6L37 17L47 20L38 27L44 37L32 35L29 46L22 36L11 43L13 31L1 29L11 21L4 10L17 13Z", "oferta novo promoção"],
      ["selo", "selo", "M24 3L30 8L38 7L39 15L46 20L41 27L43 35L35 37L31 44L24 40L17 44L13 37L5 35L7 27L2 20L9 15L10 7L18 8ZM15 24L22 31L34 17", "garantia aprovado qualidade"],
      ["circulo", "círculo rabiscado", "M35 8C17 -1 0 14 4 28C8 45 36 47 43 30C49 13 32 1 17 8", "marcar destacar"],
      ["sublinhado", "sublinhado", "M3 20Q24 13 45 18M6 28Q26 21 42 26M13 35Q25 30 36 33", "destacar grifo"],
      ["colchete", "chave que agrupa", "M31 3Q21 3 21 13V18Q21 24 14 24Q21 24 21 30V35Q21 45 31 45", "agrupar juntar"],
      ["faixa", "faixa", "M10 13H38V32H10ZM10 19H2L7 28L2 38H15V32M38 19H46L41 28L46 38H33V32M17 22H31", "título prêmio fita"],
      ["placa", "placa", "M4 7H44V28H4ZM21 28V45M27 28V45M11 15H37M11 21H30M15 45H33", "aviso cartaz"],
      ["post_it", "post-it", "M6 6H42V30L30 42H6ZM42 30H30V42M13 15H34M13 22H34M13 29H23", "nota lembrete recado"],
      ["moldura", "moldura", "M4 4H44V44H4ZM10 10H38V38H10ZM4 4L10 10M44 4L38 10M44 44L38 38M4 44L10 38", "quadro"],
      ["aspas", "aspas", "M20 10Q6 13 5 27V38H19V25H11Q11 17 20 15ZM43 10Q29 13 28 27V38H42V25H34Q34 17 43 15Z", "citação depoimento frase"],
      ["mais", "mais", "M24 5V43M5 24H43", "somar adicionar"],
      ["menos", "menos", "M5 24Q24 22 43 24", "tirar diminuir"],
      ["igual", "igual", "M6 17Q24 15 42 17M6 31Q24 29 42 31", "resultado"],
      ["porcento", "porcentagem", "M39 6L9 42" + o(13, 13, 8) + o(35, 35, 8), "desconto taxa"],
      ["exclamacao", "exclamação", "M20 4H28L26 31H22ZM24 41v.6", "importante atenção"],
      ["brilhos", "brilhos", "M19 8Q21 22 34 25Q21 28 19 42Q17 28 4 25Q17 22 19 8M37 4Q38 11 44 12Q38 13 37 20Q36 13 30 12Q36 11 37 4M38 32V42M33 37H43", "novo mágica limpo"]
    ]
  };
  const antigos = {
    "Negócios e dinheiro": "dinheiro carrinho loja caixa caminhao presente grafico alvo trofeu equipe usuario documento pasta calendario relogio",
    "Marketing e internet": "celular computador email chat telefone camera globo nuvem servidor banco_de_dados codigo lupa foguete",
    "Cursos e estudo": "livro lapis lampada pincel musica", "Comida e bebida": "cafe pao", "Saúde e beleza": "coracao",
    "Casa e serviços": "casa engrenagem chave cadeado pino_de_mapa", "Natureza e bichos": "sol folha",
    "Balões e destaques": "estrela check x alerta bandeira"
  };
  for (const [tema, lista] of Object.entries(novos)) {
    for (const [nome, rotulo, desenho, termos] of lista) {
      if (Object.hasOwn(icones, nome) || Object.hasOwn(cenasVivas, nome) || Object.hasOwn(acoes, nome)) throw new Error("Biblioteca: o nome " + nome + " já existe.");
      icones[nome] = desenho; rotulosExtras[nome] = rotulo; termosIcones[nome] = termos;
    }
    gruposIcones[tema] = [...(antigos[tema]?.split(" ") ?? []), ...lista.map(i => i[0])];
  }

  const maisEmojis = {
    "Expressões": ["😁 sorrisão", "🤣 gargalhada", "😉 piscadinha", "😋 delícia", "🤩 encantado", "😌 aliviado", "🙄 revirando os olhos", "😅 suando", "😤 determinado", "🥺 pedindo", "🤓 nerd", "🤑 olhos de dinheiro", "🤫 segredo silêncio", "🥱 bocejo", "🥵 calor"],
    "Pessoas e gestos": ["👨‍💼 executivo", "👩‍💼 executiva", "👩‍🎓 formanda", "👨‍⚕️ médico", "👷 obra construção", "💇 cabelo salão", "🏃 correndo", "🧘 meditação yoga", "👨‍👩‍👧 família", "👶 bebê", "✌️ paz", "🤞 dedos cruzados sorte", "👉 apontar direita", "👇 apontar baixo", "✍️ escrevendo"],
    "Projetos e trabalho": ["🥇 primeiro lugar", "🏅 medalha", "✔️ feito", "📝 anotação", "📅 agenda data", "🗂️ fichário", "📑 marcadores", "🖇️ clipes juntos", "🔖 marcador", "🗣️ falando", "⏱️ cronômetro", "🚧 em obras", "🧠 cérebro", "🪜 escada", "🎬 claquete início"],
    "Tecnologia e comunicação": ["⌨️ teclado", "🖱️ mouse", "🖨️ impressora", "🔋 bateria", "🔌 tomada", "📲 celular recebendo", "🔗 link corrente", "📶 sinal", "📺 televisão", "📻 rádio", "📸 foto com flash", "🕹️ joystick", "🛰️ satélite", "🔊 som alto"],
    "Comércio e serviços": ["💸 dinheiro voando gasto", "💲 cifrão", "🧮 ábaco conta", "📮 correio", "🛵 moto delivery", "💈 barbearia", "💅 unhas manicure", "🧴 creme cosmético", "👗 vestido roupa", "👕 camiseta", "👟 tênis", "💍 anel joia", "🧹 vassoura limpeza", "🎟️ ingresso cupom"],
    "Ferramentas e criação": ["🪛 chave de fenda", "🪚 serrote", "🔩 parafuso", "⚖️ balança justiça", "🔬 microscópio", "🔭 telescópio", "🧪 tubo de ensaio", "🧵 linha costura", "🪡 agulha", "📏 régua", "🖍️ giz de cera", "🗝️ chave antiga", "🔓 cadeado aberto", "🔦 lanterna", "🧯 extintor"],
    "Lugares e transporte": ["🏨 hotel", "🏖️ praia", "🏔️ montanha", "🏛️ museu governo", "⛪ igreja", "🏋️ academia", "🎪 circo evento", "🚌 ônibus", "🚕 táxi", "🏍️ moto", "🛴 patinete", "🚁 helicóptero", "🚦 semáforo", "⛽ posto gasolina", "🧳 mala viagem"],
    "Alimentos e bebidas": ["🍟 batata frita", "🌭 cachorro-quente", "🌮 taco", "🍣 sushi", "🍜 macarrão lámen", "🍝 espaguete", "🥩 carne churrasco", "🍗 frango", "🥓 bacon", "🍳 ovo frito", "🍫 chocolate", "🍦 sorvete", "🍓 morango", "🍌 banana", "🍇 uva", "🍉 melancia", "🥑 abacate", "🌶️ pimenta", "🍺 cerveja", "🍷 vinho", "🥤 refrigerante copo", "🍹 drink", "🧁 cupcake", "🍿 pipoca", "🍽️ prato talheres"],
    "Natureza e energia": ["🌙 lua", "❄️ neve frio", "🌧️ chuva", "🌊 onda mar", "🌵 cacto", "🌹 rosa", "🍀 trevo sorte", "🐟 peixe", "🐦 pássaro", "🦁 leão", "🐼 panda", "🦄 unicórnio", "🐢 tartaruga devagar", "🐾 patinhas pet"],
    "Sinais e destaques": ["⬆️ cima", "⬇️ baixo", "↩️ voltar", "🔝 topo", "🆕 novo", "🆓 grátis", "💯 cem nota máxima", "💥 explosão", "💢 irritação", "💤 dormindo", "♾️ infinito", "➕ mais", "➖ menos", "🟡 amarelo", "🔵 azul", "🟠 laranja", "1️⃣ um", "2️⃣ dois", "3️⃣ três", "4️⃣ quatro", "5️⃣ cinco"],
    "Jogos e esportes": ["🎮 controle videogame", "👾 monstro alienígena", "🎲 dado", "♟️ peão xadrez", "🃏 coringa", "🎰 caça-níquel", "⚔️ espadas", "🏹 arco flecha", "💣 bomba", "👑 coroa", "💎 diamante", "👻 fantasma", "🐉 dragão", "🧙 mago", "🥷 ninja", "⚽ futebol", "🏀 basquete", "🏐 vôlei", "🎾 tênis", "🥊 boxe luta", "🏊 natação", "🏎️ corrida carro", "🎳 boliche", "🏄 surfe", "🥅 gol rede"],
    "Festas e datas": ["🎂 bolo aniversário", "🎈 balão", "🎊 confete", "🎆 fogos", "🥂 brinde", "🎄 natal árvore", "🎅 papai noel", "🐰 coelho páscoa", "🥚 ovo páscoa", "🎃 halloween abóbora", "💘 namorados cupido", "💐 buquê flores", "🎭 carnaval teatro", "🎵 música nota", "💃 dança"]
  };
  for (const [tema, lista] of Object.entries(maisEmojis)) {
    const jaTem = new Set((emojis[tema] ??= []).map(e => e.split(" ")[0]));
    emojis[tema].push(...lista.filter(e => !jaTem.has(e.split(" ")[0])));
  }
})();
