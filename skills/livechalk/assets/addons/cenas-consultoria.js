// ===== ADDON: MAIS CENAS DE CONSULTORIA (usa as ferramentas de cenas-nichos.js) =====
;(() => {
  const { CHAO, SUAVE, AMARELO, VERMELHO, T, sen, cos, grupo, tr, cheio, pos, ver, ir, janela, revelar, bola, linhas, ator, emPe, confetes, chaoReto, cresce, letreiro, moedinha, raios } = kitCenas;
  const nicho = "consultoria";

  cenasVivas.quebra_cabeca = {
    nome: "Peças que se encaixam", nicho, busca: "quebra-cabeça solução completa integrar áreas empresa", duracao: 8000, parada: .8,
    textos: ["pessoas", "processos", "produto", "preço"],
    montar(g, nomes) {
      const brilho = raios(g, 16, 172, 205), tudo = grupo(g);
      const pecas = nomes.map((n, k) => {
        const cor = [VERDE, LARANJA, AZUL, AMARELO][k], p = grupo(tudo), [sx, sy] = [[-1, -1], [1, -1], [1, 1], [-1, 1]][k];
        cheio(grupo(p, { transform: `rotate(${90 * k})` }), "M-112 -112H0V-68C-6 -78 26 -84 26 -55C26 -26 -6 -32 0 -42V0H-42C-32 6 -26 -26 -55 -26C-84 -26 -78 6 -68 0H-112Z", cor, { duplo: true });
        icone(p, sx * 66, sy * 57, ["equipe", "engrenagem", "caixa", "dinheiro"][k], 38, cor);
        texto(p, sx * 58, sy < 0 ? -89 : 100, n, 17, cor);
        return [p, sx, sy];
      });
      const festa = confetes(g, 24, 15);
      return (t, s) => {
        const fim = ir(t, .62, .7, "passa"), pulo = 1 + .08 * sen(Math.PI * ir(t, .62, .72, "lin"));
        pos(tudo, 320, 202, 0, pulo);
        pecas.forEach(([p, sx, sy], k) => { const a = .05 + .14 * k, u = ir(t, a, a + .12, "passa"); pos(p, sx * 300 * (1 - u), sy * 120 * (1 - u) + (1 - u) * 14 * sen(s * 3 + k), (1 - u) * 130 * sx); ver(p, ir(t, a, a + .03)); });
        pos(brilho, 320, 202, s * 14, .8 + .2 * fim); ver(brilho, fim * (.6 + .3 * sen(s * 5)));
        festa(320, 170, (t - .63) * 8);
      };
    }
  };

  cenasVivas.bussola = {
    nome: "Rumo certo", nicho, busca: "bússola direção norte estratégia foco objetivo", duracao: 8500, parada: .85,
    textos: ["sem rumo", "rumo certo", "meta"],
    montar(g, [antes, depois, meta]) {
      const X = 270, Y = 200, A = 68;
      cheio(g, `M${X - 146} ${Y}` + "a146 146 0 1 0 292 0a146 146 0 1 0 -292 0Z", BRANCO, { duplo: true, "stroke-width": 3.6 });
      const aro = grupo(g); tr(aro, bola(124), CINZA);
      for (let k = 0; k < 24; k++) { const a = T * k / 24, r = k % 6 ? 114 : 104; tr(aro, `M${fmt(124 * sen(a))} ${fmt(-124 * cos(a))}L${fmt(r * sen(a))} ${fmt(-r * cos(a))}`, k % 6 ? CINZA : VERDE); }
      ["N", "L", "S", "O"].forEach((l, k) => texto(aro, 84 * sen(T * k / 4), 9 - 84 * cos(T * k / 4), l, 25, k ? SUAVE : VERDE));
      const agulha = grupo(g); cheio(agulha, "M0 -100L15 0H-15Z", LARANJA, { duplo: true }); cheio(agulha, "M0 100L15 0H-15Z", SUAVE); cheio(agulha, bola(7), BRANCO);
      const ex = 545, ey = Y - (545 - X) / Math.tan(A * GRAU), estrela = grupo(g); icone(estrela, 0, 0, "estrela", 66, AMARELO);
      const via = tr(g, `M${fmt(X + 152 * sen(A * GRAU))} ${fmt(Y - 152 * cos(A * GRAU))}L${fmt(ex - 50 * sen(A * GRAU))} ${fmt(ey + 50 * cos(A * GRAU))}`, VERDE, { "stroke-width": 4 });
      const nomeMeta = letreiro(g, 545, 172, meta, 25, AMARELO), a1 = letreiro(g, 545, 330, antes, 27, VERMELHO), a2 = letreiro(g, 545, 330, depois, 27, VERDE);
      const halo = raios(g, 10, 44, 58);
      return (t, s) => {
        const calma = ir(t, .32, .62), ang = A + (1 - calma) * (170 * sen(s * 2.3) + 95 * sen(s * 3.9)) + 2.5 * sen(s * 4) * calma;
        pos(agulha, X, Y, ang); pos(aro, X, Y, (1 - calma) * 7 * sen(s * 5));
        a1((1 - ir(t, .52, .58)) * (1 + .03 * sen(s * 9)), 3 * sen(s * 9)); a2(ir(t, .58, .65, "passa"));
        revelar(via, ir(t, .64, .74)); const u = ir(t, .72, .79, "passa"); cresce(estrela, ex, ey, .55 + .45 * u, 8 * sen(s * 2)); ver(estrela, .25 + .75 * u);
        nomeMeta(u); pos(halo, ex, ey, s * 20); ver(halo, u * (.6 + .4 * sen(s * 6)));
      };
    }
  };

  cenasVivas.xeque_mate = {
    nome: "Jogada de mestre", nicho, busca: "xadrez estratégia concorrência cavalo rei decisão", duracao: 8000, parada: .85,
    textos: ["xeque-mate!"],
    montar(g, [frase]) {
      for (let k = 0; k < 8; k++) cheio(g, `M${168 + k * 56} 318H${224 + k * 56}V342H${168 + k * 56}Z`, k % 2 ? CINZA : BRANCO, { fill: k % 2 ? FUNDO : "url(#he8efe9)" });
      tr(g, "M156 344H628L616 360H168Z", BRANCO, { duplo: true });
      const peca = (d, cor) => { const p = grupo(g); cheio(p, d, cor, { duplo: true }); return p; };
      const peao = "M-19 0C-19 -10 -11 -12 -9 -34H9C11 -12 19 -10 19 0ZM-9 -46a9 10 0 1 0 18 0a9 10 0 1 0 -18 0Z";
      pos(peca(peao, LARANJA), 364, 317); pos(peca(peao, VERDE), 280, 317);
      const rei = peca("M-25 0C-25 -12 -15 -14 -13 -66L-22 -92L-8 -84L0 -98L8 -84L22 -92L13 -66C15 -14 25 -12 25 0ZM0 -98V-120M-8 -111H8", LARANJA);
      const cavalo = peca("M-25 0C-26 -12 -16 -14 -16 -28C-14 -46 0 -50 -2 -60C-14 -52 -20 -46 -30 -50L-36 -62C-26 -72 -22 -88 -6 -92L-2 -104L8 -92C30 -84 32 -50 20 -26C18 -12 26 -12 25 0ZM-10 -76h.6", VERDE);
      const rastro = tr(g, "M196 236C230 60 400 40 436 216", VERDE, { "stroke-width": 2.4 }), impacto = raios(g, 9, 20, 44);
      const jogador = ator(g, { chave: "enxadrista", escala: .86 }); tr(jogador.cabeca, "M2 -6h13v7h-12zM-8 -5h9", VERDE, { "stroke-width": 2.4 });
      const dizer = letreiro(g, 320, 92, frase, 46), ideia = grupo(g); icone(ideia, 0, 0, "lampada", 48, AMARELO);
      return (t, s) => {
        const u = ir(t, .32, .52, "io"), bate = t > .52, cai = ir(t, .52, .62, "entra2");
        pos(cavalo, 196 + 238 * u, 317 - 150 * sen(Math.PI * u) - 12 * janela(t, .26, .3, .31, .34), 16 * sen(T * u), -1, 1);
        const quique = bate ? 8 * Math.exp(-40 * (t - .62)) * (t > .62) * Math.abs(sen((t - .62) * 120)) : 0;
        pos(rei, 476 + 14 * cai, 317 - quique, 84 * cai + 2 * sen(s * 9) * (t < .52 && t > .28)); 
        revelar(rastro, ir(t, .33, .5)); if (t > .56) ver(rastro, 1 - ir(t, .56, .64));
        pos(impacto, 456, 262, 0, .6 + ir(t, .52, .58)); ver(impacto, bate ? 1 - ir(t, .53, .6) : 0);
        const f = ir(t, .62, .7), mov = ir(t, .27, .33) * (1 - f), pensa = 1 - ir(t, .24, .3);
        jogador(emPe(mistura(mistura([18, -154 - 2 * Math.abs(sen(s * 5)) * pensa], [56, -140 - 22 * sen(Math.PI * u)], mov), [34, -194], f), mistura([14, -112], [-32, -192], f), { cabeca: .12 * pensa, boca: f > .5 ? "aberto" : pensa > .5 ? "hmm" : "sorriso" }), 84, CHAO + 8 - 14 * Math.abs(sen(s * 5)) * f);
        cresce(ideia, 84, 132, ir(t, .2, .25, "passa") * (1 - ir(t, .34, .38)));
        dizer(ir(t, .64, .72, "passa"), -3);
      };
    }
  };

  cenasVivas.balanca = {
    nome: "Balança do lucro", nicho, busca: "custos lucro cortar gastos margem finanças equilíbrio", duracao: 9000, parada: .84,
    textos: ["custos", "lucro"],
    montar(g, [custos, lucro]) {
      chaoReto(g, 200, 440); cheio(g, "M312 118H328L334 326H306ZM256 350Q262 326 306 326H334Q378 326 384 350Z", BRANCO, { duplo: true });
      const trave = grupo(g); cheio(trave, "M-190 -4Q0 -18 190 -4V4Q0 -4 -190 4Z", BRANCO); cheio(trave, bola(12), LARANJA);
      const pratos = [LARANJA, VERDE].map(cor => { const p = grupo(g); tr(p, "M0 0L-58 96M0 0L58 96", SUAVE); const itens = grupo(p); cheio(p, "M-72 96H72Q56 126 0 126Q-56 126 -72 96Z", cor, { duplo: true }); return { p, itens }; });
      texto(pratos[0].p, 0, 154, custos, 25, LARANJA); texto(pratos[1].p, 0, 154, lucro, 25, VERDE);
      const caixas = [[-34, 78, 30], [30, 78, 30], [-2, 40, 34]].map(([x, y, m]) => { const c = grupo(pratos[0].itens); cheio(c, `M${-m} -17H${m}V17H${-m}Z`, LARANJA, { duplo: true }); tr(c, "M-12 0H12", VERMELHO, { "stroke-width": 5 }); return [c, x, y]; });
      const moedas = Array.from({ length: 9 }, (_, k) => [moedinha(pratos[1].itens), [-42, -14, 14, 42, -28, 0, 28, -14, 14][k], 83 - 23 * [0, 0, 0, 0, 1, 1, 1, 2, 2][k]]);
      const seta = grupo(g); tr(seta, "M0 28V-26M-14 -10L0 -28L14 -10", VERDE, { "stroke-width": 5 });
      const giro = trilha([[0, -15], [.14, -15], [.26, -9, "mola"], [.4, -2, "mola"], [.6, 12, "mola"], [.7, 14], [1, 14]]);
      return (t, s) => {
        const a = giro(t) + .8 * sen(s * 2), r = a * GRAU; pos(trave, 320, 112, a);
        pratos.forEach(({ p }, i) => { const k = i ? 1 : -1; pos(p, 320 + k * 188 * cos(r), 112 + k * 188 * sen(r), 2.5 * sen(s * 2.2 + i) * mistura(1.6, .6, ir(t, .72, .8))); });
        [2, 1, 0].forEach((j, i) => { const [c, x, y] = caixas[j], u = ir(t, .13 + .13 * i, .23 + .13 * i, "entra2"); pos(c, x - 90 * u, y - 190 * u, -50 * u); ver(c, 1 - ir(t, .19 + .13 * i, .23 + .13 * i)); });
        moedas.forEach(([m, x, y], k) => { const a0 = .2 + .05 * k, u = ir(t, a0, a0 + .07, "entra2"); pos(m, x, y - 200 * (1 - u), 0, cos((1 - u) * 9), 1); ver(m, u * 5); });
        const u = ir(t, .7, .77, "passa"); cresce(seta, 598, 200 - 7 * sen(s * 4), u);
      };
    }
  };

  cenasVivas.efeito_domino = {
    nome: "Efeito dominó", nicho, busca: "primeiro passo impulso consequência resultado crescer", duracao: 7500, parada: .8,
    textos: ["1º passo", "resultado"],
    montar(g, [passo, resultado]) {
      chaoReto(g); const n = 8, alt = Array.from({ length: n }, (_, i) => 32 * 1.25 ** i), xs = []; alt.reduce((x, h) => (xs.push(x), x + .6 * h), 96);
      const base = grupo(g); cheio(base, "M534 350V338H604V350Z", LARANJA, { duplo: true }); const botao = grupo(g); cheio(botao, "M-24 0V-13H24V0Z", VERMELHO);
      const pedras = alt.map((h, i) => { const p = grupo(g), w = h * .2, cor = [VERDE, AZUL, LARANJA, BRANCO][i % 4]; cheio(p, `M0 0V${fmt(-h)}H${fmt(-w)}V0Z`, cor, { duplo: true }); tr(p, `M${fmt(-w * .8)} ${fmt(-h / 2)}H${fmt(-w * .2)}M${fmt(-w / 2)} ${fmt(-h * .74)}h.5M${fmt(-w / 2)} ${fmt(-h * .27)}h.5`, cor); return p; });
      pedras.slice().reverse().forEach(p => g.appendChild(p));
      const dedo = grupo(g); cheio(dedo, "M0 0C-2 -8 -10 -8 -14 -7H-44V10H-20C-10 10 0 9 0 0Z", BRANCO); texto(g, 84, 382, passo, 22, SUAVE);
      const foguete = grupo(g); icone(grupo(foguete, { transform: "rotate(-45)" }), 0, 0, "foguete", 70, VERDE); const fim = letreiro(g, 410, 84, resultado, 42), festa = confetes(g, 26, 4), poeira = raios(g, 7, 14, 32, SUAVE);
      return (t, s) => {
        const toque = .16, passoT = i => toque + .24 * (1 - Math.pow(.86, i)) / .55;
        pedras.forEach((p, i) => { const a = passoT(i), u = ir(t, a, a + .05 + .012 * i, "entra2"); pos(p, xs[i], CHAO, (i === n - 1 ? 82 : 66) * u); });
        const chega = passoT(n - 1) + .13, bate = ir(t, chega, chega + .012);
        pos(dedo, 40 + 52 * ir(t, .06, toque, "entra2") - 60 * ir(t, .22, .3), 326);
        pos(botao, 569, 338, 0, 1, 1 - .7 * bate); pos(poeira, 540, 340, 0, 1 + ir(t, chega, chega + .08)); ver(poeira, bate * (1 - ir(t, chega + .02, chega + .1)));
        const v = ir(t, chega + .02, chega + .25, "sai2"); pos(foguete, 586 + 4 * sen(s * 30) * (1 - v), 320 - 200 * v, 0, .3 + .9 * v); ver(foguete, bate);
        fim(ir(t, chega + .06, chega + .14, "passa"), -3); festa(586, 150, (t - chega - .1) * 7.5);
      };
    }
  };

  cenasVivas.saida_do_labirinto = {
    nome: "Saída do labirinto", nicho, busca: "caminho perdido tentativa erro solução atalho", duracao: 10000, parada: .86,
    textos: ["tentando sozinho", "com direção"],
    montar(g, [sozinho, direcao2]) {
      const C = 13, L = 7, Q = 38, X0 = 73, Y0 = 66, r = sorteio(20260), k = (c, l) => l * C + c, abertos = new Set(), visto = new Set([0]), pilha = [[0, 0]], pai = { 0: null };
      while (pilha.length) {
        const [c, l] = pilha[pilha.length - 1], viz = [[1, 0], [-1, 0], [0, 1], [0, -1]].map(([a, b]) => [c + a, l + b]).filter(([a, b]) => a >= 0 && b >= 0 && a < C && b < L && !visto.has(k(a, b)));
        if (!viz.length) { pilha.pop(); continue; }
        const v = viz[Math.floor((r() + 1) / 2 * .9999 * viz.length)]; visto.add(k(...v)); pai[k(...v)] = k(c, l); abertos.add(k(c, l) + "|" + k(...v)); abertos.add(k(...v) + "|" + k(c, l)); pilha.push(v);
      }
      const centro = i => [X0 + Q * (i % C + .5), Y0 + Q * (Math.floor(i / C) + .5)], rota = i => { const p = []; for (let a = i; a != null; a = pai[a]) p.unshift(a); return p; };
      const certa = rota(k(C - 1, L - 1)), fora = [...visto].filter(i => !certa.includes(i)).map(rota).sort((a, b) => Math.abs(a.length - 17) - Math.abs(b.length - 17))[0];
      let d = `M${X0} ${Y0 + Q}V${Y0 + L * Q}H${X0 + C * Q}M${X0 + C * Q} ${Y0 + (L - 1) * Q}V${Y0}H${X0}`;
      for (let l = 0; l < L; l++) for (let c = 0; c < C; c++) { const x = X0 + c * Q, y = Y0 + l * Q; if (c < C - 1 && !abertos.has(k(c, l) + "|" + k(c + 1, l))) d += `M${x + Q} ${y}V${y + Q}`; if (l < L - 1 && !abertos.has(k(c, l) + "|" + k(c, l + 1))) d += `M${x} ${y + Q}H${x + Q}`; }
      tr(g, d, AZUL, { amplitude: .7 });
      const pe = poli(kitCenas.tortos([[X0 - 22, Y0 + Q / 2], ...fora.map(centro)])), pc = poli(kitCenas.tortos([[X0 - 22, Y0 + Q / 2], ...certa.map(centro), [X0 + C * Q + 30, Y0 + (L - .5) * Q]]));
      const errado = tr(g, "", VERMELHO, { reto: true, "stroke-width": 4 }), bom = tr(g, "", VERDE, { reto: true, "stroke-width": 5 });
      const cara = grupo(g); cheio(cara, bola(13), BRANCO); tr(cara, "M-4 -3h.4M5 -3h.4", BRANCO); const feliz = tr(cara, "M-5 4Q0 9 6 4", BRANCO), triste = tr(cara, "M-5 7Q0 2 6 7", BRANCO);
      const t1 = letreiro(g, 320, 44, sozinho, 28, VERMELHO), t2 = letreiro(g, 320, 44, direcao2, 28), festa = confetes(g, 20, 6), nao = grupo(g); icone(nao, 0, 0, "x", 32, VERMELHO);
      return (t, s) => {
        const u = ir(t, .05, .32), volta = ir(t, .39, .46), v = ir(t, .5, .8);
        errado.setAttribute("d", pe.fatia(u)); ver(errado, 1 - .8 * volta); if (u <= 0) ver(errado, 0);
        bom.setAttribute("d", pc.fatia(v)); ver(bom, v > 0 ? 1 : 0);
        const p = t < .48 ? pe.em(u * (1 - volta)) : pc.em(v), bravo = janela(t, .32, .33, .4, .46);
        pos(cara, p[0] + 3 * sen(s * 50) * bravo, p[1] - 9 * Math.abs(sen(s * 7)) * ir(t, .8, .83)); ver(feliz, t > .48 || t < .05 ? 1 : 0); ver(triste, t > .48 || t < .05 ? 0 : 1);
        cresce(nao, p[0], p[1] - 28, bravo); t1(1 - ir(t, .44, .48)); t2(ir(t, .48, .54, "passa")); festa(598, 300, (t - .8) * 10);
      };
    }
  };

  cenasVivas.raio_x = {
    nome: "Raio-X da empresa", nicho, busca: "diagnóstico auditoria scanner problema escondido análise", duracao: 9500, parada: .85,
    textos: ["sua empresa", "achamos!", "resolvido"],
    montar(g, [empresa, achou, ok], id) {
      chaoReto(g); const casca = grupo(g); cheio(casca, "M150 350V92H420V350Z", BRANCO, { duplo: true, "stroke-width": 3.6 }); tr(casca, "M134 92H436M258 350V296H312V350M150 178H420M150 264H420", BRANCO);
      [[176, 112], [232, 112], [316, 112], [372, 112], [176, 198], [232, 198], [316, 198], [372, 198], [180, 284], [366, 284]].forEach(([x, y]) => tr(casca, `M${x} ${y}h26v42h-26z`, CINZA));
      texto(g, 285, 70, empresa, 27);
      const clip = el("clipPath", { id }, g), janelaX = el("rect", { x: 152, y: 94, width: 0, height: 254 }, clip), dentro = grupo(g, { "clip-path": `url(#${id})` });
      el("rect", { x: 152, y: 94, width: 266, height: 254, fill: "#06170f" }, dentro); tr(dentro, "M150 178H420M150 264H420M285 94V264", VERDE);
      const rodas = [[195, 136, 56, VERDE], [246, 142, 38, AZUL]].map(([x, y, tam, c]) => { const r = grupo(dentro); icone(r, 0, 0, "engrenagem", tam, c); return [r, x, y]; });
      icone(dentro, 352, 136, "equipe", 58, AZUL); icone(dentro, 218, 222, "computador", 56, VERDE); icone(dentro, 215, 306, "caminhao", 60, AZUL); icone(dentro, 360, 306, "caixa", 52, VERDE);
      const cofre = grupo(dentro); icone(cofre, 0, 0, "dinheiro", 52, LARANJA);
      const notas = [0, 1, 2, 3].map(() => { const m = grupo(dentro); tr(m, "M-9 -5H9V5H-9ZM0 0h.4", LARANJA, { "stroke-width": 2.2 }); return m; });
      const barra = grupo(g); tr(barra, "M0 80V362", VERDE, { "stroke-width": 5 }); cheio(barra, "M-13 78H13V98H-13Z", VERDE); el("path", { d: "M0 92L-46 92V350H0Z", fill: VERDE, opacity: .09 }, barra);
      const alvo = grupo(g), mira = tr(alvo, bola(43), VERMELHO, { "stroke-width": 4.5 }), certo = grupo(g); cheio(certo, bola(21), VERDE, { duplo: true }); tr(certo, "M-9 0l7 8l12 -16", VERDE, { "stroke-width": 5 });
      const a1 = letreiro(g, 530, 122, achou, 27, VERMELHO), a2 = letreiro(g, 530, 122, ok, 27), quem = ator(g, { cor: VERDE, virado: true, chave: "auditor" }), prancheta = grupo(quem.L.frente); cheio(prancheta, "M-13 -18H13V18H-13ZM-6 -8H6M-6 0H6M-6 8H2", BRANCO, { "stroke-width": 2.4 });
      return (t, s) => {
        const u = ir(t, .1, .5), x = 152 + 268 * u; janelaX.setAttribute("width", fmt(268 * u)); pos(barra, x, 0); ver(barra, janela(t, .06, .1, .5, .55));
        rodas.forEach(([r, rx, ry], i) => pos(r, rx, ry, s * (i ? -75 : 50)));
        const conserta = ir(t, .68, .74), vaza = (1 - conserta) * ir(t, .4, .45); pos(cofre, 352 + 2.5 * sen(s * 30) * vaza, 220);
        notas.forEach((n, k) => { const v = frac(s * .7 + k / 4); pos(n, 372 + 36 * v, 224 + 30 * v * v * 1.2, 90 * v); ver(n, vaza * sen(Math.PI * v)); });
        const m = ir(t, .5, .56, "passa"); pos(alvo, 352, 220, 0, 2 - m + .06 * sen(s * 9)); ver(alvo, m * (1 - conserta)); cresce(certo, 392, 192, ir(t, .72, .78, "passa"));
        a1(ir(t, .52, .58, "passa") * (1 - ir(t, .7, .73))); a2(ir(t, .74, .8, "passa"));
        const ap = janela(t, .5, .56, .7, .74), f = ir(t, .75, .8), j = quem(emPe(mistura(mistura([30, -104], [60, -142], ap), [34, -194], f), [26, -100], { boca: f > .5 ? "aberto" : "sorriso", cabeca: .1 * (1 - ap) * (1 - f) }), 540, CHAO - 14 * f * Math.abs(sen(s * 5)));
        const mm = j.bracos[1].mao; pos(prancheta, mm[0] + 6, mm[1] - 10, 8);
      };
    }
  };
})();
