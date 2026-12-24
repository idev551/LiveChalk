// ===== ADDON: MAIS CENAS DE RESTAURANTES E LANCHES (usa as ferramentas de cenas-nichos.js) =====
;(() => {
  const { CHAO, SUAVE, AMARELO, VERMELHO, T, sen, cos, grupo, tr, cheio, pos, ver, ir, janela, revelar, bola, linhas, escreve, placar, recorte, ator, mao, emPe, confetes, chaoReto, vapor, cresce, letreiro, raios } = kitCenas;
  const nicho = "restaurantes", CARNE = "#d6885a";
  const touca = pai => { const c = grupo(pai); cheio(c, "M-19 -14V-28C-36 -30 -32 -52 -16 -48C-12 -62 12 -62 16 -48C32 -52 36 -30 19 -28V-14Z", BRANCO); return c; };
  const chama = (pai, h, cor) => tr(pai, `M-13 0C-22 ${-h * .4} -4 ${-h * .5} -5 ${-h}C10 ${-h * .7} 20 ${-h * .3} 12 0`, cor, { "stroke-width": 4 });

  cenasVivas.churrasco = {
    nome: "Churrasco no ponto", nicho, busca: "churrascaria espetinho brasa carne grelha picanha", duracao: 9000, parada: .5,
    textos: ["ao ponto!"],
    montar(g, [ponto]) {
      chaoReto(g); const fogo = Array.from({ length: 9 }, (_, k) => { const f = grupo(g); chama(f, 34 + 9 * (k % 3), k % 2 ? LARANJA : AMARELO); return [f, 232 + 40 * k, k]; });
      cheio(g, "M196 240H592L566 306H222ZM236 306L222 350M552 306L566 350", BRANCO, { duplo: true, "stroke-width": 3.6 }); tr(g, "M232 258q12 -10 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0", VERMELHO, { "stroke-width": 4 });
      const espetos = [372, 452, 532].map((x, i) => { const e = grupo(g); tr(e, "M0 54V-88", SUAVE, { "stroke-width": 4 }); [[-60, CARNE], [-34, VERMELHO], [-8, CARNE], [18, VERDE]].forEach(([y, c]) => cheio(e, `M-17 ${y - 11}Q0 ${y - 16} 17 ${y - 11}V${y + 10}Q0 ${y + 15} -17 ${y + 10}Z`, c)); return [e, x, i]; });
      const bife = grupo(g), cru = cheio(bife, "M-48 6C-60 -14 -30 -26 -4 -22C22 -30 56 -18 50 4C44 20 -36 22 -48 6Z", VERMELHO, { duplo: true }), assado = grupo(bife); cheio(assado, "M-48 6C-60 -14 -30 -26 -4 -22C22 -30 56 -18 50 4C44 20 -36 22 -48 6Z", CARNE, { duplo: true }); tr(assado, "M-30 -14L-18 12M-6 -18L6 14M20 -18L30 10", LARANJA, { "stroke-width": 4 });
      const quem = ator(g, { chave: "churrasqueiro" }); touca(quem.cabeca); const garfo = grupo(quem.L.frente); tr(garfo, "M-10 0H52M52 -9V9M52 -9H68M52 9H68", BRANCO, { "stroke-width": 3.6 });
      const fumo = vapor(g, [270, 330, 400, 460, 530], 142), dizer = letreiro(g, 440, 60, ponto, 42, LARANJA), faiscas = Array.from({ length: 14 }, (_, k) => tr(g, "M0 0v-5", k % 2 ? AMARELO : LARANJA));
      return (t, s) => {
        fogo.forEach(([f, x, k]) => pos(f, x, 242, 3 * sen(s * 5 + k), 1, .75 + .35 * sen(s * 9 + k * 2) + .5 * janela(t, .4, .44, .5, .58)));
        const v1 = ir(t, .2, .34, "lin"), v2 = ir(t, .42, .56, "lin"), alto = sen(Math.PI * v1) * 118 + sen(Math.PI * v2) * 132, no = v1 > 0 && v1 < 1 || v2 > 0 && v2 < 1;
        pos(bife, 286, 222 - alto, 540 * v1 + 540 * v2); ver(cru, 1 - ir(t, .24, .5)); ver(assado, ir(t, .24, .5));
        const bate = Math.max(janela(t, .16, .2, .22, .28), janela(t, .38, .42, .44, .5)), f = ir(t, .64, .7);
        const j = quem(emPe(mistura([56, -118 - 34 * bate + 3 * sen(s * 3)], [36, -196], f), mistura([-26, -84], [-34, -192], f), { boca: f > .5 || no ? "aberto" : "sorriso", cabeca: -.14 * Math.min(1, alto / 60) }), 128, CHAO - 14 * f * Math.abs(sen(s * 5)) * (1 - ir(t, .91, .95))); pos(garfo, ...j.bracos[0].mao, mistura(16 - 34 * bate, -70, f));
        espetos.forEach(([e, x, i]) => pos(e, x, 210, 5 * sen(s * 1.4 + i), .35 + .65 * Math.abs(cos(s * .9 + i)), 1)); fumo(s, .8); dizer(ir(t, .62, .7, "passa"), -3 + 2 * sen(s * 4));
        faiscas.forEach((p, k) => { const u = frac(s * .7 + k * .29); pos(p, 230 + (k * 71) % 330 + 12 * sen(u * 9 + k), 238 - 170 * u); ver(p, sen(Math.PI * u)); });
      };
    }
  };

  cenasVivas.batata_frita = {
    nome: "Chuva de batata frita", nicho, busca: "fritas porção lanchonete ketchup acompanhamento", duracao: 8000, parada: .82,
    textos: ["crocante!"],
    montar(g, [crocante]) {
      chaoReto(g, 120, 520); const n = 17, r = sorteio(318), varas = Array.from({ length: n }, (_, k) => { const b = grupo(g); cheio(b, "M-8 -66H8V66H-8Z", k % 3 ? AMARELO : LARANJA); return { b, x: 320 + (k - 8) * 11, y: 196 - 34 * Math.cos((k - 8) / 6) + 9 * r(), a: (k - 8) * 3.4 + 3 * r(), i: (k * 7) % n }; });
      const pote = grupo(g); cheio(pote, "M-92 -150Q0 -108 92 -150L68 0H-68Z", VERMELHO, { duplo: true, "stroke-width": 3.8 }); [-46, 0, 46].forEach(x => tr(pote, `M${x * 1.2} ${x ? -136 : -128}L${x} -4`, BRANCO)); const cara = grupo(pote); cheio(cara, bola(32), BRANCO); const olhosA = tr(cara, "M-11 -7h.5M11 -7h.5", BRANCO, { "stroke-width": 6 }); tr(cara, "M-14 6Q0 22 14 6Z", BRANCO); pos(cara, 0, -62);
      const molho = grupo(g); cheio(molho, "M-32 0L-24 34H24L32 0ZM-32 0Q0 -14 32 0Q0 14 -32 0Z", VERMELHO, { duplo: true }); pos(molho, 520, 314); const pinga = grupo(g); cheio(pinga, "M-8 -66H8V66H-8Z", AMARELO); const banho = cheio(pinga, "M-10 34H10V62Q0 74 -10 62Z", VERMELHO); g.insertBefore(pinga, molho);
      const sal = Array.from({ length: 22 }, (_, k) => tr(g, "M0 0h.6", BRANCO, { "stroke-width": 4 })), saleiro = grupo(g); cheio(saleiro, "M-18 0H18L22 48H-22ZM-18 0Q0 -24 18 0", BRANCO, { duplo: true }); tr(saleiro, "M-6 -7h.5M6 -7h.5M0 -11h.5", BRANCO); const dizer = letreiro(g, 118, 78, crocante, 36, AMARELO), brilho = raios(g, 14, 170, 196);
      g.insertBefore(brilho, g.firstChild);
      return (t, s) => {
        let soco = 0; varas.forEach(o => { const a = .06 + .025 * o.i, u = ir(t, a, a + .08, "entra2"), d = t - a - .08; if (d > 0) soco += .05 * Math.exp(-60 * d); pos(o.b, o.x + 90 * (1 - u) * (o.i % 2 ? 1 : -1), mistura(-90, o.y, u) - (d > 0 ? 9 * Math.exp(-40 * d) * Math.abs(sen(d * 90)) : 0), mistura(o.a + 300 * (o.i % 2 ? 1 : -1), o.a, u)); ver(o.b, u > 0 ? 1 : 0); });
        const danca = ir(t, .74, .78) * (1 - ir(t, .94, .96)); pos(pote, 320, 350, 2.5 * sen(s * 6) * danca, 1 + soco, 1 - soco); olhosA.setAttribute("transform", `scale(1 ${sen(s * 1.7) > .97 ? .1 : 1})`);
        const sk = janela(t, .53, .57, .68, .72); pos(saleiro, 372 + 10 * sen(s * 24) * sk, 66 - 120 * (1 - sk), 158 + 9 * sen(s * 24) * sk); ver(saleiro, sk); sal.forEach((p, k) => { const u = frac(s * 1.5 + k * .37); pos(p, 352 - 80 + (k * 47) % 110, 76 + 90 * u); ver(p, sk * (1 - u)); });
        const m = ir(t, .7, .76), afunda = janela(t, .77, .8, .82, .86); pos(pinga, mistura(404, 520, m), mistura(150, 226, m) - 70 * sen(Math.PI * m) + 34 * afunda, mistura(27, 4, m)); ver(pinga, m > 0 ? 1 - ir(t, .93, .96) : 0); ver(banho, t > .81 ? 1 : 0);
        dizer(ir(t, .74, .81, "passa"), -9 + 3 * sen(s * 6)); pos(brilho, 320, 200, s * 12); ver(brilho, ir(t, .74, .8) * .55);
      };
    }
  };

  cenasVivas.sushi_na_esteira = {
    nome: "Sushi na esteira", nicho, busca: "japonês temaki hashi oriental rodízio comida", duracao: 9000, parada: .28, ciclo: true,
    textos: ["feito na hora"],
    montar(g, [frase]) {
      cheio(g, "M120 22H520V66H120Z", VERMELHO, { duplo: true }); texto(g, 320, 53, frase, 28); [150, 490].forEach(x => { tr(g, `M${x} 66V84`, SUAVE); cheio(g, `M${x - 17} 84H${x + 17}Q${x + 28} 106 ${x + 17} 128H${x - 17}Q${x - 28} 106 ${x - 17} 84ZM${x - 22} 99H${x + 22}M${x - 22} 113H${x + 22}`, LARANJA); });
      cheio(g, "M-10 276H650V318H-10Z", BRANCO, { duplo: true }); const riscos = tr(g, "M-80 287" + "m24 0l14 20m3.25 -20".repeat(20), CINZA); tr(g, "M30 318V366M610 318V366M10 366H630", CINZA);
      const pratos = Array.from({ length: 6 }, (_, k) => {
        const p = grupo(g); cheio(p, "M-46 -8H46Q38 6 24 6H-24Q-38 6 -46 -8Z", [VERDE, AZUL, LARANJA][k % 3]); const c = grupo(p), tipo = k % 3;
        if (tipo === 0) { cheio(c, "M-32 -10Q-36 -30 -22 -30H22Q36 -30 32 -10Z", BRANCO); cheio(c, "M-38 -26Q-34 -46 0 -46Q34 -46 38 -26Q0 -36 -38 -26Z", LARANJA); tr(c, "M-18 -42l-6 9M0 -44l-5 9M18 -42l-4 9", LARANJA); }
        else if (tipo === 1) { cheio(c, "M-26 -10V-34Q0 -46 26 -34V-10Q0 -2 -26 -10Z", VERDE, { duplo: true }); cheio(c, "M-26 -34Q0 -46 26 -34Q0 -22 -26 -34Z", BRANCO); tr(c, "M-6 -35h.5M4 -33h.5M2 -37h.5", LARANJA, { "stroke-width": 6 }); }
        else { cheio(c, "M-32 -10Q-36 -30 -22 -30H22Q36 -30 32 -10Z", BRANCO); cheio(c, "M-36 -28Q-30 -44 10 -44L40 -52L34 -28Q0 -36 -36 -28Z", VERMELHO); cheio(c, "M-7 -45H7V-9H-7Z", VERDE); }
        tr(c, "M-9 -19h.5M9 -19h.5M-4 -14Q0 -11 4 -14", tipo === 1 ? AMARELO : SUAVE, { "stroke-width": 3.4 }); return { p, c, k };
      });
      const presa = pratos.map(o => { const c = o.c.cloneNode(true); g.appendChild(c); return c; }), hashi = grupo(g), h1 = tr(hashi, "M0 0L70 -150", LARANJA, { "stroke-width": 6 }), h2 = tr(hashi, "M0 0L92 -138", LARANJA, { "stroke-width": 6 }), nham = raios(g, 8, 20, 36);
      const boca = grupo(g), aberta = grupo(boca), fechada = grupo(boca); cheio(boca, bola(44), BRANCO, { duplo: true }); boca.append(aberta, fechada); tr(boca, "M-20 -12h.5M12 -12h.5", BRANCO, { "stroke-width": 6 }); cheio(aberta, "M-22 6Q-4 2 14 6Q12 32 -4 32Q-20 32 -22 6Z", VERMELHO); const mast = tr(fechada, "M-18 14Q-4 22 10 14", BRANCO, { "stroke-width": 4 });
      return t => {
        const w = frac(t * 3), vez = Math.floor(t * 3 + 1e-9), andar = t * 330; riscos.setAttribute("transform", `translate(${fmt(andar % 41.25)} 0)`); // 8 riscos por volta: 330 / 41,25
        const alvoK = (9 - vez) % 6;
        // todo prato que passa por x = 402 é o que os hashis acabaram de pegar
        pratos.forEach((o, i) => { const x = ((o.k * 110 + andar + 60) % 660) - 30; pos(o.p, x, 270 - 2 * Math.abs(sen(T * 9 * t + o.k))); ver(o.c, x > 401.8 ? 0 : 1); presa[i].setAttribute("opacity", 0); });
        const sobe = ir(w, .4, .6);
        const xAlvo = ((alvoK * 110 + andar + 60) % 660) - 30, gx = w < .4 ? xAlvo : mistura(((alvoK * 110 + (vez + .4) * 110 + 60) % 660) - 30, 540, sobe), gy = w < .4 ? 270 : mistura(270, 232, sobe) - 70 * sen(Math.PI * sobe);
        const segura = w > .38 && w < .64, c = presa[alvoK]; pos(c, gx, gy, 14 * sobe, 1 - .5 * ir(w, .58, .64)); ver(c, segura ? 1 : 0);
        const desce = ir(w, .16, .34), volta = ir(w, .64, .82), hx = mistura(mistura(440, gx, desce), 440, volta), hy = mistura(mistura(196, gy - 24, desce), 196, volta), abre = w < .36 || w > .62 ? 1 : 0; pos(hashi, hx, hy, 0); h1.setAttribute("transform", `rotate(${-9 * abre} 80 -146)`); h2.setAttribute("transform", `rotate(${9 * abre} 80 -146)`);
        const come = janela(w, .44, .54, .62, .65), mastiga = janela(frac(w - .64), 0, .05, .42, .48); pos(boca, 548, 214, 0, 1 + .05 * mastiga * sen(T * 27 * t), 1 - .06 * mastiga * sen(T * 27 * t)); ver(aberta, come > .3 ? 1 : 0); ver(fechada, come > .3 ? 0 : 1); mast.setAttribute("transform", `translate(${fmt(4 * mastiga * sen(T * 18 * t))} 0)`); const u = ir(w, .64, .8, "sai2"); pos(nham, 548, 150, 0, .7 + .5 * u); ver(nham, u > 0 ? 1 - u : 0);
      };
    }
  };

  cenasVivas.wok_em_chamas = {
    nome: "Wok em chamas", nicho, busca: "chef cozinha flambar yakisoba panela fogo camarão", duracao: 6000, parada: .3, ciclo: true,
    textos: ["show na cozinha"],
    montar(g, [frase]) {
      chaoReto(g); cheio(g, "M296 296H596V350H296ZM320 296V282H572V296", BRANCO, { duplo: true }); [350, 446, 542].forEach(x => tr(g, `M${x - 8} 322a8 8 0 1 0 16 0a8 8 0 1 0 -16 0M${x} 322v-7`, LARANJA)); texto(g, 446, 384, frase, 27, LARANJA);
      const fundo = Array.from({ length: 7 }, (_, k) => { const f = grupo(g); chama(f, 54 + 12 * (k % 3), k % 2 ? LARANJA : AMARELO); return [f, 366 + 27 * k, k]; }), labareda = Array.from({ length: 6 }, (_, k) => { const f = grupo(g); chama(f, 82 + 16 * (k % 3), [LARANJA, VERMELHO, AMARELO][k % 3]); return [f, 380 + 26 * k, k]; });
      const itens = Array.from({ length: 10 }, (_, k) => { const i = grupo(g), tipo = k % 5; if (tipo === 0) { tr(i, "M12 -8C-2 -20 -18 -8 -14 6C-10 16 4 14 6 6M-4 -14l-2 8M-12 -4l8 3M12 -8l10 -4M12 -8l8 5", LARANJA, { "stroke-width": 4 }); } else if (tipo === 1) { cheio(i, "M-3 14V2H-14C-22 -4 -14 -16 -6 -12C-2 -22 14 -18 12 -8C22 -6 18 4 10 2H4V14Z", VERDE); } else if (tipo === 2) { cheio(i, bola(11), LARANJA); tr(i, bola(5), LARANJA, { "stroke-width": 2 }); } else if (tipo === 3) cheio(i, "M-14 -7Q0 -14 14 -7Q16 6 10 8Q0 0 -10 8Q-16 4 -14 -7Z", VERMELHO); else tr(i, "M-18 0q6 -10 12 0t12 0t12 0", AMARELO, { "stroke-width": 4 }); return i; });
      const wok = grupo(g); cheio(wok, "M-94 -22H94C82 22 46 34 0 34C-46 34 -82 22 -94 -22Z", BRANCO, { duplo: true, "stroke-width": 4 }); tr(wok, "M-94 -18L-168 -40", LARANJA, { "stroke-width": 9 }); tr(wok, "M-56 2Q-32 20 -4 21", SUAVE); const quem = ator(g, { chave: "chefwok" }); touca(quem.cabeca); const lenco = tr(quem.L.frente, "", VERMELHO, { "stroke-width": 5 });
      return t => {
        const q = t * 3, w = frac(q), joga = Math.exp(-(((w - .16) / .08) ** 2)), pega = Math.exp(-(((w - .84) / .07) ** 2)), wx = 446 - 20 * joga + 6 * pega, wy = 250 - 18 * joga + 9 * pega, giro = -13 * joga + 4 * pega; pos(wok, wx, wy, giro);
        itens.forEach((i, k) => { const a = .16 + .012 * k, u = limitar((w - a) / (.64 + .008 * k), 0, 1), v = 4 * u * (1 - u), lado = k - 4.5, x = wx + lado * 15 * (1 - .15 * v) + 24 * sen(k * 2 + vez(q)) * v; pos(i, x, wy - 24 + 6 * (k % 2) - (128 + 11 * ((k * 3) % 5)) * v, 360 * EASE.io2(u) * (k % 2 ? 1 : -1) + 14 * k); });
        fundo.forEach(([f, x, k]) => pos(f, x, 284, 3 * sen(T * (6 * t) + k), 1, .55 + .25 * sen(T * 15 * t + k * 2))); const fogo = Math.exp(-(((w - .36) / .15) ** 2)); labareda.forEach(([f, x, k]) => { pos(f, x, 236, 6 * sen(T * 9 * t + k), 1 + .3 * fogo, Math.max(.01, fogo * (1.35 + .3 * sen(T * 24 * t + k)))); ver(f, fogo * 1.6 - .1); });
        const m = [wx - 166 * cos((giro + 13.5) * GRAU), wy - 40 - 166 * sen(giro * GRAU)], x0 = 236; const j = quem({ ...emPe([(m[0] - x0) / .85, (m[1] - CHAO) / .85], [-22, -92], { boca: fogo > .3 ? "aberto" : "sorriso", cabeca: -.16 * fogo, tronco: .06 - .1 * joga }) }, x0, CHAO); const n = j.pescoco; lenco.setAttribute("d", `M${p1(soma(n, [-8, 5]))}Q${p1(soma(n, [2, 11]))} ${p1(soma(n, [9, 4]))}`);
      };
      function vez(q) { return Math.floor(q + 1e-9) % 3; }
    }
  };

  cenasVivas.milkshake = {
    nome: "Milkshake caprichado", nicho, busca: "sorvete sobremesa doce taça chantilly cereja bebida", duracao: 8500, parada: .84,
    textos: ["bem gelado", "chantilly", "cereja"],
    montar(g, nomes, id) {
      const X = 290, ROSA = "#f49ac1"; chaoReto(g, 130, 510); const copo = grupo(g), clip = el("clipPath", { id }, copo); el("path", { d: "M-62 -186L-40 -36H40L62 -186Z" }, clip); const dentro = grupo(copo, { "clip-path": `url(#${id})` }), mousse = el("path", { fill: ROSA, opacity: .4 }, dentro), onda = tr(dentro, "", ROSA, { reto: true, "stroke-width": 4 }), bolhas = Array.from({ length: 8 }, () => tr(dentro, bola(4), BRANCO, { "stroke-width": 2 }));
      const calda = [-44, -18, 10, 38].map((x, i) => tr(dentro, `M${x} -186q9 ${34 + 9 * i} -2 ${62 + 14 * (i % 2)}t5 ${26 + 9 * i}`, CARNE, { "stroke-width": 6 })), jato = tr(g, "", ROSA, { reto: true, "stroke-width": 17, opacity: .8 }), jarra = grupo(g); cheio(jarra, "M-44 -46H44L34 46H-34ZM44 -30Q78 -24 70 6Q64 26 40 22M-44 -46L-60 -54", AZUL, { duplo: true });
      const canudo = grupo(copo), creme = [[0, -200, 58, 24], [2, -226, 44, 22], [-2, -249, 28, 19]].map(([x, y, a, b]) => { const c = grupo(copo); cheio(c, `M${-a} ${b * .6}C${-a * 1.25} ${-b * .6} ${-a * .5} ${-b} 0 ${-b * .8}C${a * .6} ${-b * 1.1} ${a * 1.25} ${-b * .4} ${a} ${b * .6}Q0 ${b * 1.3} ${-a} ${b * .6}Z`, BRANCO, { duplo: true }); return [c, x, y]; }); cheio(canudo, "M0 0L44 -140L66 -146L64 -134L54 -130L13 0Z", VERDE);
      cheio(copo, "M-62 -186L-40 -36H40L62 -186M-68 -186H68M-8 -36V-12H8V-36M-42 0Q-38 -12 0 -12Q38 -12 42 0Z", BRANCO, { fill: "none", duplo: true, "stroke-width": 3.8 }); const cereja = grupo(copo); cheio(cereja, bola(13), VERMELHO, { duplo: true }); tr(cereja, "M0 -12Q4 -32 20 -36", VERDE); const granulado = Array.from({ length: 16 }, (_, k) => tr(copo, "M-4 0H4", [VERDE, LARANJA, AZUL, AMARELO][k % 4], { "stroke-width": 4 }));
      const rot = [[-110, ROSA], [-212, SUAVE], [-268, VERMELHO]].map(([y, c], i) => { const r = grupo(g); const l = tr(r, `M${X + [66, 66, 26][i]} ${350 + y}Q${X + 100} ${350 + y - 8} ${X + 128} ${350 + y}`, c, { "stroke-width": 2.4 }); return [l, texto(r, X + 138, 357 + y, nomes[i], 25, c, "start")]; }), gelo = [[176, 210], [160, 280], [404, 306]].map(([x, y]) => { const f = grupo(g); tr(f, "M0 -14V14M-12 -7L12 7M12 -7L-12 7", AZUL); return [f, x, y]; });
      return (t, s) => {
        const u = ir(t, .12, .36, "lin"), despeja = janela(t, .1, .12, .36, .38), nivel = -36 - 148 * u, jx = janela(t, .02, .08, .4, .46); pos(copo, X, 350, 1.4 * sen(s * 5) * ir(t, .76, .8)); let d = ""; for (let k = 0; k <= 12; k++) d += `${k ? "L" : "M"}${-66 + 11 * k} ${fmt(nivel + 5 * sen(k * .9 + s * 7) * (despeja * .9 + .15))}`; onda.setAttribute("d", d); mousse.setAttribute("d", d + "V-30H-66Z"); ver(onda, u * 20);
        pos(jarra, X + 112 + 130 * (1 - jx), 88 - 60 * (1 - jx), -62 * despeja); ver(jarra, jx); jato.setAttribute("d", `M${X + 40} 84Q${X + 4} 86 ${X} 140V${fmt(350 + nivel)}`); ver(jato, despeja > .6 ? .8 : 0);
        bolhas.forEach((b, k) => { const w = frac(s * .5 + k / 8); pos(b, -34 + 10 * k, mistura(-40, nivel + 6, w), 0, .5 + w); ver(b, u * sen(Math.PI * w)); }); calda.forEach((c, i) => revelar(c, ir(t, .38 + .02 * i, .5 + .02 * i)));
        creme.forEach(([c, x, y], i) => { const v = ir(t, .5 + .05 * i, .57 + .05 * i, "passa"); cresce(c, x, y, v, 60 * (1 - v)); }); const q = ir(t, .5, .56, "sai2"); pos(canudo, -16, -192 - 170 * (1 - q), 0, -1, 1); ver(canudo, q * 5); const c = ir(t, .7, .76, "entra2"), d2 = t - .76; pos(cereja, -2, -276 - 190 * (1 - c) - (d2 > 0 ? 18 * Math.exp(-26 * d2) * Math.abs(sen(d2 * 60)) : 0), 90 * (1 - c)); ver(cereja, c * 5);
        granulado.forEach((o, k) => { const a = .62 + .008 * k, v = ir(t, a, a + .06, "entra2"), gx = -44 + (k * 37) % 88; pos(o, gx, mistura(-360, -204 - 34 * (1 - Math.abs(gx) / 50) + (k % 3) * 5, v), 70 * k + 300 * v); ver(o, v * 4); });
        [.38, .6, .77].forEach((a, i) => { const v = ir(t, a, a + .06); revelar(rot[i][0], v); ver(rot[i][1], v); }); gelo.forEach(([f, x, y], i) => { cresce(f, x, y + 5 * sen(s * 2 + i), ir(t, .34, .42, "passa"), s * 20); });
      };
    }
  };

  cenasVivas.cachorro_quente = {
    nome: "Cachorro-quente turbinado", nicho, busca: "hot dog dogão salsicha mostarda ketchup lanche rua", duracao: 8500, parada: .84,
    textos: ["dogão completo"],
    montar(g, [frase]) {
      chaoReto(g, 90, 550); const tudo = grupo(g), tras = grupo(tudo); cheio(tras, "M-180 -34C-186 -96 -130 -106 0 -106C130 -106 186 -96 180 -34Z", LARANJA, { duplo: true, "stroke-width": 3.6 });
      const salsicha = grupo(tudo); cheio(salsicha, "M-196 -24C-222 -26 -222 -70 -194 -70C-110 -86 110 -86 194 -70C222 -70 222 -26 196 -24C110 -12 -110 -12 -196 -24Z", VERMELHO, { duplo: true, "stroke-width": 3.6 }); tr(salsicha, "M-206 -58q10 -8 24 -7", BRANCO);
      const zig = y => { let d = `M-172 ${y}`; for (let k = 1; k <= 14; k++) d += `Q${-172 + 24.5 * (k - .5)} ${y + (k % 2 ? -22 : 22)} ${-172 + 24.5 * k} ${y}`; return d; }, ketchup = tr(tudo, zig(-64), "#ff5b4d", { "stroke-width": 7 }), mostarda = tr(tudo, zig(-52), AMARELO, { "stroke-width": 7 });
      const palha = Array.from({ length: 30 }, (_, k) => tr(tudo, k % 5 ? "M-9 -3L9 3" : bola(5), k % 5 ? AMARELO : VERDE, { "stroke-width": 3.4 })), frente = grupo(tudo); cheio(frente, "M-184 -40C-120 -26 120 -26 184 -40C196 4 130 8 0 8C-130 8 -196 4 -184 -40Z", LARANJA, { duplo: true, "stroke-width": 3.6 }); const cara = grupo(frente), oculos = grupo(tudo); tr(cara, "M-16 -9Q0 5 16 -9", BRANCO, { "stroke-width": 4 }); const olho = tr(cara, "M-24 -20h.5M24 -20h.5", BRANCO, { "stroke-width": 7 });
      cheio(oculos, "M-46 -12H-6V2Q-10 12 -26 12Q-44 12 -46 -12ZM6 -12H46Q44 12 26 12Q10 12 6 2ZM-6 -8H6", BRANCO, { duplo: true }); tr(oculos, "M-36 -5l8 8M16 -5l8 8", SUAVE); const tubos = [["#ff5b4d", 0], [AMARELO, 1]].map(([c]) => { const b = grupo(g); cheio(b, "M0 0L-7 -22H7ZM-20 -22H20L24 -96Q0 -108 -24 -96Z", c, { duplo: true }); return b; }), dizer = letreiro(g, 320, 78, frase, 44, AMARELO), luz = raios(g, 14, 212, 240), festa = confetes(g, 20, 55, [AMARELO, LARANJA, VERMELHO]); g.insertBefore(luz, g.firstChild);
      return (t, s) => {
        const e = ir(t, .02, .09, "passa"), c = ir(t, .12, .19, "entra2"), d = t - .19, soco = d > 0 ? .14 * Math.exp(-30 * d) * cos(d * 90) : 0, danca = ir(t, .82, .86) * (1 - ir(t, .94, .96)); pos(tudo, 320, 338 - 14 * danca * Math.abs(sen(s * 5)), 2.5 * sen(s * 5) * danca, e * (1 + soco), e * (1 - soco)); pos(salsicha, 0, -230 * (1 - c), 200 * (1 - c)); ver(salsicha, c * 5);
        [ketchup, mostarda].forEach((m, i) => { const a = .24 + .17 * i, u = ir(t, a, a + .13, "lin"), v = janela(t, a - .04, a, a + .13, a + .17); revelar(m, u); const y = 338 + (i ? -52 : -64) - 18 * sen(u * Math.PI * 14); pos(tubos[i], 148 + 343 * u, y - 14 - 150 * (1 - v), 12 * sen(s * 6) * v, 1 - .06 * v); ver(tubos[i], v); });
        palha.forEach((p, k) => { const a = .58 + .005 * k, u = ir(t, a, a + .05, "entra2"), x = -160 + (k * 97) % 320; pos(p, x, mistura(-320, -78 - (k * 5) % 13, u), k * 50 + 200 * u); ver(p, u * 5); }); const o = ir(t, .77, .82, "entra2"); pos(oculos, 0, -25 - 280 * (1 - o), -20 * (1 - o), .8); ver(oculos, o * 5); ver(olho, 1 - o);
        dizer(ir(t, .81, .87, "passa"), 2 * sen(s * 4)); pos(luz, 320, 280, s * 12); ver(luz, ir(t, .82, .87) * .5); festa(320, 210, (t - .81) * 8.5);
      };
    }
  };

  cenasVivas.cafe_perfeito = {
    nome: "Café perfeito", nicho, busca: "cafeteria barista espresso xícara padaria cappuccino", duracao: 9500, parada: .84,
    textos: ["CAFÉ", "bom dia!"],
    montar(g, [marca, bom], id) {
      cheio(g, "M60 316H596V334H60ZM84 334V372M572 334V372", LARANJA, { duplo: true }); cheio(g, "M104 316V92Q104 76 120 76H330Q346 76 346 92V136H196V316Z", BRANCO, { duplo: true, "stroke-width": 3.8 }); cheio(g, "M226 136H308V154H290L284 176H250L244 154H226ZM180 300H352V316H180Z", BRANCO); texto(g, 226, 116, marca, 27, LARANJA); const relogio = grupo(g); cheio(relogio, bola(23), BRANCO); pos(relogio, 150, 176); const ponteiro = tr(relogio, "M0 0V-16", VERMELHO), luzes = [140, 162].map((x, i) => el("circle", { cx: x, cy: 226, r: 6, fill: i ? VERDE : VERMELHO }, g));
      const xic = grupo(g), clip = el("clipPath", { id }, xic); el("path", { d: "M-46 -58H46Q44 -6 14 -4H-14Q-44 -6 -46 -58Z" }, clip); const liq = grupo(xic, { "clip-path": `url(#${id})` }), cafe = el("rect", { x: -50, width: 100, height: 70, y: 0, fill: CARNE, opacity: .6 }, liq); cheio(xic, "M-46 -58H46Q44 -6 14 -4H-14Q-44 -6 -46 -58ZM45 -48Q76 -50 70 -30Q64 -14 38 -18M-56 0H56Q46 8 30 8H-30Q-46 8 -56 0Z", BRANCO, { fill: "none", duplo: true, "stroke-width": 3.8 }); const olhinhos = tr(xic, "M-13 -34h.5M13 -34h.5M-8 -24Q0 -16 8 -24", BRANCO, { "stroke-width": 4 });
      const fios = [-9, 9].map(x => tr(g, "", CARNE, { reto: true, "stroke-width": 5 })), arte = grupo(g); cheio(arte, "M-78 0a78 46 0 1 0 156 0a78 46 0 1 0 -156 0Z", CARNE, { duplo: true }); const cor = tr(arte, "M0 30C-52 2 -40 -28 -16 -26C-4 -25 0 -14 0 -10C0 -14 4 -25 16 -26C40 -28 52 2 0 30Z", BRANCO, { "stroke-width": 5, duplo: true }), folha = tr(arte, "M0 -10V24M-20 -10Q-10 2 0 4M20 -10Q10 2 0 4", BRANCO); tr(arte, "M-92 0a92 56 0 1 0 184 0a92 56 0 1 0 -184 0Z", BRANCO);
      const jarro = grupo(g); cheio(jarro, "M-30 -34H26L32 34H-34ZM-30 -34L-46 -42M28 -18Q56 -14 52 6Q48 20 32 18", AZUL, { duplo: true }); const leite = tr(g, "", BRANCO, { reto: true, "stroke-width": 6 }), sobe = vapor(g, [456, 484, 512], 230), graos = Array.from({ length: 9 }, (_, k) => { const b = grupo(g); cheio(b, "M-9 0C-9 -15 9 -15 9 0C9 15 -9 15 -9 0ZM2 -10Q-5 0 2 10", CARNE); return b; }), dizer = letreiro(g, 484, 56, bom, 42, AMARELO), coracoes = Array.from({ length: 5 }, () => { const c = grupo(g); icone(c, 0, 0, "coracao", 26, VERMELHO); return c; });
      return (t, s) => {
        const u = ir(t, .14, .38, "lin"), cai = janela(t, .11, .13, .38, .4), anda = ir(t, .42, .52), treme = cai * 1.2 * sen(s * 50); graos.forEach((b, k) => { const a = .005 + .009 * k, v = ir(t, a, a + .06, "entra2"); pos(b, 190 + (k * 29) % 90, mistura(-20, 66, v), 300 * v); ver(b, v > 0 ? 1 - ir(t, a + .05, a + .065) : 0); });
        ponteiro.setAttribute("transform", `rotate(${fmt(-110 + 220 * u + 5 * treme)})`); luzes.forEach((l, i) => ver(l, i ? (u >= 1 ? 1 : .2) : cai ? .5 + .5 * sen(s * 12) : .2)); cafe.setAttribute("y", fmt(-4 - 46 * u + 1.5 * sen(s * 9) * cai)); fios.forEach((f, i) => { const x = 267 + (i ? 9 : -9) + treme * .5; f.setAttribute("d", `M${fmt(x)} 176V${fmt(296 - 6 - 44 * u)}`); ver(f, cai > .5 ? 1 : 0); });
        const f = ir(t, .82, .87); pos(xic, mistura(267, 484, anda), 300 + 8 * anda - 20 * sen(Math.PI * anda) - 9 * f * Math.abs(sen(s * 5)), 5 * sen(T * anda)); ver(olhinhos, .15 + .85 * anda);
        const z = ir(t, .52, .59, "passa"); cresce(arte, 484, 178, z); const d = janela(t, .56, .61, .72, .77); pos(jarro, 564 + 60 * (1 - d) + 5 * sen(s * 7) * d, 98 - 30 * (1 - d), -38 * d); ver(jarro, d); leite.setAttribute("d", `M${fmt(524 + 5 * sen(s * 7))} 88Q500 106 ${fmt(484 + 12 * sen(s * 7))} 172`); ver(leite, d > .9 ? 1 : 0); revelar(cor, ir(t, .61, .72)); revelar(folha, ir(t, .69, .75));
        sobe(s, janela(t, .48, .5, .52, .55) * .8); dizer(ir(t, .78, .85, "passa"), -3 + 2 * sen(s * 4)); coracoes.forEach((c, k) => { const v = frac(s * .5 + k / 5); pos(c, (k % 2 ? 602 : 374) + 9 * sen(v * 7 + k), 260 - 170 * v, 12 * sen(v * 8), .5 + .5 * v); ver(c, f * sen(Math.PI * v)); });
      };
    }
  };
})();
