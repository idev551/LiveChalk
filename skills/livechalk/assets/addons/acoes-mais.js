// ===== ADDON: MAIS BONECOS EM AÇÃO =====
;(() => {
  const ALCANCE = OSSO.braco + OSSO.antebraco - .5, fino = { "stroke-width": 2.1 }, sen = Math.sin, cos = Math.cos;
  const pe = (x, y = -4, theta = 0) => ({ tornozelo: [x, y], theta }), emPe = () => [pe(-15), pe(15)], sentado = () => [pe(35), pe(47)];
  const mover = (no, p, graus = 0, escala = 1) => no.setAttribute("transform", `translate(${p1(p)}) rotate(${fmt(graus)})` + (escala === 1 ? "" : ` scale(${escala.toFixed(3)})`));
  const some = (no, v) => no.setAttribute("opacity", limitar(v, 0, 1).toFixed(2));
  const peca3 = (pai, cor, d, extra = {}) => caminho(pai, d, cor, { fill: FUNDO, ...extra });
  const janela = (t, a, b, c, d) => Math.min(limitar((t - a) / (b - a), 0, 1), limitar((d - t) / (d - c), 0, 1));
  // A mão nunca passa do alcance do braço.
  const ate = (o, alvo) => { const v = menos(alvo, o), d = Math.hypot(v[0], v[1]); return d <= ALCANCE ? alvo : soma(o, vezes(v, ALCANCE / d)); };
  // corpo(t) devolve { q, tr, cab, boca, m: [mão 0, mão 1], lados, pernas, c }; as mãos ficam em coordenadas do boneco.
  function nova(nome, dados, corpo, montar) {
    if (montar) CENAS[nome] = montar;
    acoes[nome] = { vista: "lado", parada: .3, caixa: [-60, -206, 180, 218], ...dados, ...(montar ? { cena: nome } : {}),
      pose(t) {
        const { q = [0, -83], tr = 0, cab = 0, boca = "sorriso", m, lados = [1, 1], pernas = emPe(), c = {} } = corpo(frac(t)), f = this.vista === "frente";
        return { quadril: q, tronco: tr, cabeca: cab, boca, pernas, cena: c,
          bracos: m.map((alvo, i) => ({ alvo: ate(ombroDe(q, tr, f ? (i ? 1 : -1) : 0), alvo), lado: lados[i] })) };
      } };
  }
  const cadeira = (L, cor) => caminho(L.fundo, "M-28 -96L-25 -46H13M-19 -46L-22 0M8 -46L12 0", cor, fino);
  const NOTA = "M-5 6a4 3.500 0 1 1 -8 0a4 3.500 0 1 1 8 0V-10L8 -14V2a4 3.500 0 1 1 -8 0a4 3.500 0 1 1 8 0";
  const notas = (pai, cores, n = 3) => { const ns = Array.from({ length: n }, (_, i) => caminho(pai, NOTA, cores[i % cores.length], fino)); return (t, x, y, lado = 1) => ns.forEach((no, i) => { const u = frac(t + i / n); mover(no, [x + lado * (34 * u + 6 * sen(TAU * u)), y - 52 * u], 12 * sen(TAU * u), .8); some(no, 1.6 * sen(Math.PI * u)); }); };
  const touca = L => { const g = el("g", {}, L.frente); peca3(g, BRANCO, "M-18 -14V-27C-34 -29 -30 -49 -15 -45C-11 -58 11 -58 15 -45C30 -49 34 -29 18 -27V-14Z", fino); return j => mover(g, j.cabeca, j.angCabeca / GRAU); };

  nova("varrer", { nome: "Varrer", busca: "limpeza vassoura faxina organizar", duracao: 1900, caixa: [-60, -206, 184, 218] },
    t => { const a = sen(TAU * t); return { q: [3 * a, -81], tr: .16 + .06 * a, cab: .1, m: [[38 + 12 * a, -86], [18 + 5 * a, -116]], c: { a, t } }; },
    (L, cor, realce) => { const cabo = parte(caminho(L.frente, "", realce), "cabo"), palha = el("g", {}, L.frente), po = [0, 1, 2, 3].map(() => caminho(L.fundo, circulo(3), cor, fino)); peca3(palha, realce, "M-6 -20H6L15 0H-15ZM-5 -4V-12M4 -4V-12", fino);
      return (c, j) => { const [b, a] = j.bracos.map(x => x.mao), d = unidade(menos(b, a)), k = (-20 - a[1]) / d[1], p = soma(a, vezes(d, k)); tracar(cabo, `M${p1(soma(a, vezes(d, -14)))}L${p1(p)}`); mover(palha, [p[0], -1], -14 * c.a); po.forEach((n, i) => { const u = frac(c.t + i / 4); mover(n, [78 + 34 * u, -4 - 22 * sen(Math.PI * u) * (.5 + i / 6)], 0, .5 + u); some(n, .8 - .8 * u); }); }; });

  nova("cozinhar", { nome: "Cozinhar", busca: "chef panela mexer restaurante fogão comida", duracao: 1700, caixa: [-60, -230, 180, 242] },
    t => { const a = TAU * t; return { q: [2 * cos(a), -83], tr: .08, cab: .14, m: [[54 + 8 * cos(a), -112 + 3 * sen(a)], [-16, -84]], c: { t, a } }; },
    (L, cor, realce) => { caminho(L.fundo, "M36 0V-58H112V0ZM46 -46H102V-12H46ZM52 -52h.4M62 -52h.4M96 -52h.4", cor, fino); const colher = parte(caminho(L.fundo, "", cor), "colher"); peca3(L.frente, realce, "M44 -60V-86H104V-60ZM36 -80H44M104 -80H112M40 -88H108"); const chapeu = touca(L), fumo = [0, 1, 2].map(() => caminho(L.fundo, "M0 0q-6 -7 0 -14t0 -14", cor, fino));
      return (c, j) => { chapeu(j); const m = j.bracos[0].mao; tracar(colher, `M${p1(soma(m, [-2, -10]))}L${p1([74 + 14 * cos(c.a), -84])}`); fumo.forEach((n, i) => { const u = frac(c.t + i / 3); mover(n, [66 + 15 * i, -94 - 26 * u]); some(n, .8 * sen(Math.PI * u)); }); }; });

  nova("servir", { nome: "Servir bandeja", busca: "garçom restaurante atendimento bandeja", duracao: 1300, caixa: [-80, -222, 190, 236] },
    t => { const p = acoes.caminhar.pose(t), o = ombroDe(p.quadril, 0); return { q: p.quadril, pernas: p.pernas, tr: 0, m: [soma(o, [45, -32 + 1.5 * sen(2 * TAU * t)]), soma(o, [-6 + 16 * sen(TAU * t), 56])], c: { t } }; },
    (L, cor, realce) => { const b = el("g", {}, L.frente); peca3(b, cor, "M-34 0H34L28 6H-28Z"); peca3(b, realce, "M-24 -2V-20H-8V-2ZM-8 -16H-3V-7H-8", fino); peca3(b, realce, "M4 -2C4 -24 30 -24 30 -2ZM17 -19V-23", fino);
      return (c, j) => mover(b, soma(j.bracos[0].mao, [17, -8]), 2.5 * sen(2 * TAU * c.t)); });

  nova("carregar_caixa", { nome: "Carregar caixa", busca: "entrega mudança estoque logística pacote", duracao: 1500, caixa: [-80, -206, 190, 220] },
    t => { const p = acoes.caminhar.pose(t), o = ombroDe(p.quadril, -.07); return { q: p.quadril, pernas: p.pernas, tr: -.07, boca: "esforco", m: [soma(o, [36, 38]), soma(o, [48, 34])], c: {} }; },
    (L, cor, realce) => { const b = el("g", {}, L.fundo); peca3(b, realce, "M-28 -44H28V4H-28ZM-6 -44V-30H6V-44M-20 -6H-8"); return (c, j) => mover(b, soma(j.bracos[0].mao, [12, -4])); });

  nova("ler_livro", { nome: "Ler um livro", busca: "estudar leitura aluno curso sentado", duracao: 4200, caixa: [-52, -174, 142, 186] },
    t => ({ q: [0, -49], tr: .08, cab: .24 + .04 * sen(TAU * t), pernas: sentado(), m: [[42 + 6 * janela(t, .42, .5, .54, .64), -84 - 12 * janela(t, .42, .5, .54, .64)], [34, -82]], c: { v: EASE.io(limitar((t - .46) / .16, 0, 1)) } }),
    (L, cor, realce) => { cadeira(L, cor); const g = el("g", { transform: "translate(42 -88) rotate(-14)" }, L.frente); peca3(g, realce, "M0 6Q-14 -2 -28 2V-24Q-14 -28 0 -20Q14 -28 28 -24V2Q14 -2 0 6V-20"); caminho(g, "M-22 -17L-7 -14M-22 -10L-7 -7M7 -14L22 -17M7 -7L22 -10", cor, fino); const folha2 = parte(caminho(g, "", cor, fino), "folha");
      return c => { const x = 28 * cos(Math.PI * c.v), y = -16 * sen(Math.PI * c.v); tracar(folha2, `M0 -20Q${p1([x * .5, -28 + y])} ${p1([x, -24 + y])}L${p1([x, 2 + y])}Q${p1([x * .5, -2 + y])} 0 6`); some(folha2, c.v > 0 && c.v < 1 ? 1 : 0); }; });

  nova("tomar_cafe", { nome: "Tomar café", busca: "xícara pausa descanso manhã bebida", duracao: 3800, parada: .5, caixa: [-50, -206, 116, 218] },
    t => { const u = EASE.io(janela(t, .18, .4, .6, .82)); return { q: [0, -83], tr: -.05 * u, cab: -.12 * u, boca: u > .8 ? "reto" : "sorriso", m: [mistura([32, -108], [28, -157], u), [-14, -76]], c: { u, t } }; },
    (L, cor, realce) => { const x = el("g", {}, L.frente); peca3(x, realce, "M-14 -12H8Q8 8 0 8H-6Q-14 8 -14 -12M8 -8Q17 -8 14 0Q12 3 6 3", fino); const f = [0, 1].map(() => caminho(L.frente, "M0 0q-5 -6 0 -12t0 -12", cor, fino));
      return (c, j) => { const m = j.bracos[0].mao; mover(x, soma(m, [2, -4]), -32 * c.u); f.forEach((n, i) => { const w = frac(2 * c.t + i / 2); mover(n, soma(m, [-5 + 8 * i, -20 - 12 * w])); some(n, (1 - c.u) * sen(Math.PI * w)); }); }; });

  nova("fotografar", { nome: "Fotografar", busca: "foto câmera fotógrafo flash imagem", duracao: 2600, parada: .52, caixa: [-54, -206, 150, 218] },
    t => { const u = janela(t, .3, .45, .62, .78), k = EASE.io(u); return { q: [0, -83 + 7 * k], tr: .1 * k, cab: 0, boca: "sorriso", m: [[36 + 2 * k, -154 + 9 * k], [30, -146 + 8 * k]], c: { f: janela(t, .49, .505, .52, .6), k } }; },
    (L, cor, realce) => { const g = el("g", {}, L.frente); peca3(g, realce, "M-14 -11H-7L-4 -17H5L8 -11H14V11H-14Z"); peca3(g, cor, "M14 -6H22V6H14Z", fino); caminho(g, circulo(5), cor, fino); const flash = caminho(L.frente, "M0 -9V-24M0 9V24M9 0H25M7 -7L18 -18M7 7L18 18", realce);
      return (c, j) => { const m = j.bracos[0].mao; mover(g, soma(m, [-1, -8])); mover(flash, soma(m, [28, -8]), 0, .7 + .4 * c.f); some(flash, c.f); }; });

  nova("jogar_videogame", { nome: "Jogar videogame", busca: "game controle console jogador", duracao: 1800, caixa: [-52, -178, 218, 190] },
    t => { const a = sen(TAU * t), b = sen(3 * TAU * t); return { q: [0, -49], tr: .16 + .07 * a, cab: .05 * b, boca: a > .4 ? "aberto" : "esforco", pernas: sentado(), m: [[44 + 2 * a, -82 - 4 * b], [36 + 2 * a, -80 - 4 * b]], c: { a, b, t } }; },
    (L, cor, realce) => { cadeira(L, cor); caminho(L.fundo, "M96 -134H158V-86H96ZM127 -86V-66M108 -64H146M112 -64L108 0M142 -64L146 0", cor); const g = el("g", {}, L.frente); peca3(g, realce, "M-9 -6H9Q17 -4 16 9L8 3H-8L-16 9Q-17 -4 -9 -6M-6 -3V1M5 -2h.4", fino); const heroi = caminho(L.fundo, "M-4 -4H4V4H-4Z", realce, fino), tijolo = caminho(L.fundo, "M0 0V-9H7V0", cor, fino);
      caminho(L.fundo, "M100 -92H154", cor, fino);
      return (c, j) => { mover(g, soma(mistura(j.bracos[0].mao, j.bracos[1].mao, .5), [3, -2]), 9 * c.a); const u = frac(2 * c.t); mover(tijolo, [148 - 48 * u, -92]); some(tijolo, 6 * sen(Math.PI * u)); mover(heroi, [112, -97 - 20 * Math.max(0, sen(Math.PI * limitar((u - .5) / .42, 0, 1)))]); }; });

  nova("meditar", { nome: "Meditar", busca: "yoga calma relaxar equilíbrio bem-estar", duracao: 4600, vista: "frente", parada: .25, caixa: [-76, -184, 152, 196] },
    t => { const y = -40 - 6 * sen(TAU * t); return { q: [0, y], m: [[-42, y - 4], [42, y - 4]], lados: [1, -1], pernas: [pe(1, y + 17), pe(-1, y + 17)], c: { t, y } }; },
    (L, cor, realce) => { const sombra = caminho(L.chao, "M-40 0Q0 6 40 0Q0 -6 -40 0", cor, fino), aura = [0, 1].map(() => caminho(L.fundo, circulo(40), realce, { ...fino, "vector-effect": "non-scaling-stroke" }));
      return c => { sombra.setAttribute("opacity", fmt(.6 + .04 * (c.y + 40))); aura.forEach((n, i) => { const u = frac(c.t + i / 2); mover(n, [0, c.y - 50], 0, .7 + .95 * u); some(n, .7 * sen(Math.PI * u)); }); }; });

  nova("cantar", { nome: "Cantar", busca: "microfone show música palestra podcast", duracao: 2400, vista: "frente", caixa: [-86, -222, 176, 234] },
    t => { const a = sen(TAU * t), b = sen(2 * TAU * t); return { q: [5 * a, -82 + 2 * b], tr: .05 * a, cab: .09 * a, boca: b > -.2 ? "aberto" : "o", m: [[-56, -146 - 16 * a], [20 + 5 * a, -150]], lados: [1, -1], c: { t } }; },
    (L, cor, realce) => { const mic = el("g", {}, L.frente); peca3(mic, realce, "M-3 -4L-4 18H4L3 -4M-6 -9a6 6 0 1 0 12 0a6 6 0 1 0 -12 0", fino); const n = notas(L.fundo, [realce, cor]);
      return (c, j) => { mover(mic, soma(j.bracos[1].mao, [-2, -4]), -24); n(c.t, 40, -168); }; });

  nova("tocar_violao", { nome: "Tocar violão", busca: "música guitarra show cantor", duracao: 1600, vista: "frente", caixa: [-84, -218, 172, 230] },
    t => { const a = sen(TAU * t), b = sen(2 * TAU * t); return { q: [3 * a, -83], tr: .04 * a, cab: .1 * b, m: [[-42 + 2 * a, -112], [20 + 3 * a, -92 + 9 * b]], lados: [1, -1], c: { t, a } }; },
    (L, cor, realce) => { const g = el("g", {}, L.fundo); peca3(g, realce, "M-10 -14C0 -24 8 -10 16 -16C36 -28 46 -8 36 6C28 22 8 20 6 10C-2 14 -20 2 -10 -14"); caminho(g, circulo(5), cor, fino).setAttribute("transform", "translate(14 -2)"); caminho(g, "M-13 -9L-62 -27M-10 -3L-60 -21M-60 -30L-72 -32L-70 -22L-60 -19", realce); L.perto.before(g); const n = notas(L.fundo, [cor, realce]);
      return c => { mover(g, [6 + 3 * c.a, -92], 2 * c.a); n(c.t, 46, -132); }; });

  nova("martelar", { nome: "Martelar", busca: "obra construção conserto ferramenta marceneiro", duracao: 1100, parada: .1, caixa: [-54, -206, 172, 218] },
    t => { const u = t < .5 ? EASE.io(t / .5) : t < .68 ? 1 - EASE.entra2((t - .5) / .18) : 0; return { q: [0, -81], tr: .16 - .12 * u, cab: .1, boca: "esforco", m: [mistura([42, -98], [30, -150], u), [44, -82]], c: { u, bate: janela(t, .67, .69, .72, .86) } }; },
    (L, cor, realce) => { caminho(L.fundo, "M34 -66H112V-58H34ZM44 -58L40 0M102 -58L106 0", cor); caminho(L.fundo, "M74 -66V-84M69 -84H79", cor); const g = el("g", {}, L.frente); caminho(g, "M-8 0H26", realce); peca3(g, realce, "M24 -12H38V12H24Z"); const f = caminho(L.fundo, "M-14 -6L-26 -12M14 -6L26 -12M-14 6L-24 10M14 6L24 10", realce);
      return (c, j) => { mover(g, j.bracos[0].mao, -96 * c.u); mover(f, [74, -84], 0, .8 + .4 * c.bate); some(f, c.bate); }; });

  nova("regar_planta", { nome: "Regar planta", busca: "jardim cuidar crescer cultivar água", duracao: 3000, caixa: [-54, -206, 180, 218] },
    t => { const u = EASE.io(janela(t, .08, .24, .74, .92)); return { q: [0, -83], tr: .07 * u, cab: .16 * u, m: [[40 + 6 * u, -100 - 10 * u], [-14, -78]], c: { u, t } }; },
    (L, cor, realce) => { const g = el("g", {}, L.frente); peca3(g, realce, "M-14 -4H12V20H-14ZM12 12L30 -4M26 -9L34 1M-12 -4Q0 -18 10 -4", fino); peca3(L.fundo, cor, "M78 -26H114L108 0H84Z"); const p = el("g", {}, L.fundo); caminho(p, "M0 0Q-2 -18 0 -34M0 -14Q-18 -14 -18 -28Q-4 -28 0 -14M0 -20Q16 -20 18 -36Q2 -36 0 -20", realce); const gotas = Array.from({ length: 5 }, () => caminho(L.frente, "M0 -3V3", cor, fino));
      return (c, j) => { const m = j.bracos[0].mao, b = soma(m, [30 + 2 * c.u, 6 + 10 * c.u]); mover(g, m, 26 * c.u); mover(p, [96, -26], 3 * sen(TAU * 2 * c.t), .9 + .15 * c.u); gotas.forEach((n, i) => { const v = frac(4 * c.t + i / 5); mover(n, [b[0] + 18 * v, b[1] + 44 * v * v]); some(n, c.u > .9 ? 1 - v * .5 : 0); }); }; });

  nova("segurar_placa", { nome: "Segurar placa", busca: "cartaz anúncio promoção aviso divulgar", duracao: 2200, vista: "frente", caixa: [-76, -268, 152, 280] },
    t => { const a = sen(TAU * t), b = Math.abs(sen(TAU * t)); return { q: [4 * a, -83 + 1.5 * b], tr: .04 * a, cab: -.05 * a, boca: "aberto", m: [[-30 + 6 * a, -184 - 3 * b], [30 + 6 * a, -184 - 3 * b]], lados: [1, -1], c: { a } }; },
    (L, cor, realce) => { const g = el("g", {}, L.frente); peca3(g, realce, "M-58 -58H58V0H-58Z"); caminho(g, "M0 -50L6 -36L21 -35L10 -25L14 -10L0 -18L-14 -10L-10 -25L-21 -35L-6 -36ZM-46 -29H-32M32 -29H46", cor, fino);
      return (c, j) => mover(g, soma(mistura(j.bracos[0].mao, j.bracos[1].mao, .5), [0, 0]), 3 * c.a); });

  if (typeof rotulosExtras === "object") for (const [n, r] of Object.entries({ carregar_caixa: "carregar caixa", ler_livro: "ler um livro", tomar_cafe: "tomar café", jogar_videogame: "jogar videogame", tocar_violao: "tocar violão", regar_planta: "regar planta", segurar_placa: "segurar placa" })) rotulosExtras[n] = r;
  Object.assign(gruposBonecos, {
    "Trabalho e aula": ["apresentar", "apontar_quadro", "escrever", "digitar", "telefonar", "ler_livro", "pensar", "puxar", "operar_maquina", "apertar_maos", "entregar_objeto", "segurar_placa"],
    "Comida, casa e serviços": ["cozinhar", "servir", "tomar_cafe", "carregar_caixa", "empurrar_caixa", "varrer", "martelar", "regar_planta"],
    "Lazer e arte": ["acenar", "comemorar", "dancar", "cantar", "tocar_violao", "fotografar", "jogar_videogame", "meditar"],
    "Movimento e treino": ["caminhar", "correr", "saltar", "subir_escadas", "tropecar", "pedalar", "nadar", "agachar", "levantar", "supino", "rosca"]
  });
})();
