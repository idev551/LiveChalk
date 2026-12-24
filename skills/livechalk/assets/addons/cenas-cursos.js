// ===== ADDON: MAIS CENAS DE CURSOS (usa as ferramentas de cenas-nichos.js) =====
;(() => {
  const { CHAO, SUAVE, AMARELO, VERMELHO, T, sen, cos, grupo, tr, cheio, pos, ver, ir, janela, revelar, bola, escreve, placar, recorte, ator, mao, porFora, emPe, confetes, olhos, chaoReto, capelo, cresce, letreiro, cursor, coroa, raios } = kitCenas;
  const nicho = "cursos";
  const sentado = (m1, m2, extra = {}) => ({ quadril: [0, -49], tronco: .1, cabeca: 0, boca: "sorriso", bracos: [mao(m1), mao(m2)], pernas: [{ tornozelo: [35, -4] }, { tornozelo: [46, -4] }], ...extra });

  cenasVivas.aula_online = {
    nome: "Aula que sai da tela", nicho, busca: "ead professor vídeo notebook play alunos ao vivo", duracao: 9000, parada: .72,
    textos: ["aula ao vivo"],
    montar(g, [titulo]) {
      chaoReto(g); cheio(g, retangulo(70, 40, 330, 212, 14), BRANCO, { duplo: true, "stroke-width": 3.6 }); cheio(g, "M40 272L70 252H400L430 272Q428 288 412 288H58Q42 288 40 272Z", BRANCO); tr(g, "M110 288V348M360 288V348M60 348H410", SUAVE);
      const quadro = grupo(g); texto(quadro, 206, 84, titulo, 25, VERDE); const conta = tr(quadro, "M100 206L142 176L178 188L232 130", LARANJA, { "stroke-width": 4 }), eixo = tr(quadro, "M96 112V214H250", CINZA);
      const play = grupo(g); cheio(play, bola(36), VERDE, { duplo: true }); cheio(play, "M-10 -17L20 0L-10 17Z", VERDE, { fill: "url(#h4ade80)" });
      const vivo = grupo(g); el("path", { d: bola(6), fill: VERMELHO }, vivo); pos(vivo, 382, 60);
      const prof = ator(g, { cor: VERDE, virado: true, chave: "professor" }); tr(prof.cabeca, "M1 -7h14v8h-13zM-8 -5h9", VERDE, { "stroke-width": 2.4 }); const vara = parte(tr(prof.L.frente, "", LARANJA), "vara");
      const alunos = [452, 520, 588].map((x, i) => { const c = [LARANJA, AZUL, BRANCO][i], a = grupo(g); tr(a, "M0 22V70M-22 90Q-24 46 0 40Q24 46 22 90", c); const braco = tr(a, "M12 46L26 16L24 -30", c); cheio(a, bola(20), c); tr(a, "M-8 -3h.5M5 -3h.5M-7 6Q-1 11 5 6", c); return { a, x, braco }; });
      const falas = Array.from({ length: 6 }, (_, k) => { const f = grupo(g); icone(f, 0, 0, ["lampada", "coracao", "check"][k % 3], 34, [AMARELO, VERMELHO, VERDE][k % 3]); return f; }), dedo = cursor(g);
      return (t, s) => {
        const clica = janela(t, .13, .145, .15, .17), abriu = ir(t, .16, .21); cresce(play, 236, 148, (1 - abriu) * (1 - .15 * clica)); const q = ir(t, .03, .12); pos(dedo, 500 - 258 * q, 330 - 178 * q, 0, 1 - .15 * clica); ver(dedo, 1 - ir(t, .18, .21));
        ver(quadro, abriu); revelar(eixo, ir(t, .2, .28)); revelar(conta, ir(t, .48, .62)); ver(vivo, abriu * (sen(s * 6) > -.3 ? 1 : .2));
        const u = ir(t, .22, .3), pulo = ir(t, .32, .43), e = .5 + .42 * pulo; ver(prof.g, u);
        const aponta = ir(t, .45, .5) * (1 - ir(t, .88, .93)), ale = janela(t, .32, .34, .41, .43), m = mistura([24, -80], [58, -156 - 10 * sen(s * 3)], aponta);
        const j = prof({ ...emPe(m, [-14, -78 - 14 * aponta]), boca: aponta > .5 && sen(s * 11) > 0 ? "aberto" : "sorriso", ...(ale ? { bracos: [mao(mistura(m, [44, -170], ale)), mao(mistura([-14, -78 - 14 * aponta], [-40, -166], ale))], pernas: [{ tornozelo: mistura([-13, -4], [22, -26], ale) }, { tornozelo: mistura([13, -4], [-22, -20], ale), theta: .5 * ale }] } : {}) }, mistura(330, 366, pulo), mistura(244, CHAO, pulo) - 74 * sen(Math.PI * pulo));
        prof.g.setAttribute("transform", prof.g.getAttribute("transform").replace(/scale\(.*\)/, `scale(${fmt(-e * 100) / 100} ${fmt(e * 100) / 100})`));
        const p = j.bracos[0].mao; tracar(vara, `M${p1(p)}L${p1(soma(p, [34, -22]))}`); ver(vara, aponta);
        alunos.forEach((o, i) => { const ergue = janela(t, .56 + .05 * i, .6 + .05 * i, .86, .9); pos(o.a, o.x, 262 - 6 * ergue * Math.abs(sen(s * 5 + i)) + 1.5 * sen(s * 2 + i), 3 * sen(s * 1.6 + i)); ver(o.braco, ergue); });
        falas.forEach((f, k) => { const w = frac(s * .42 + k / 6), i = k % 3; pos(f, 452 + 68 * i + 10 * sen(w * 7), 214 - 150 * w, 10 * sen(w * 8), .6 + .4 * w); ver(f, sen(Math.PI * w) * ir(t, .52, .58)); });
      };
    }
  };

  cenasVivas.arvore_do_saber = {
    nome: "Árvore do saber", nicho, busca: "crescer regar cultivar semente evolução constância", duracao: 9500, parada: .82,
    textos: ["estudo de hoje", "colheita"],
    montar(g, [hoje, colheita]) {
      chaoReto(g); cheio(g, "M300 350Q350 320 392 342Q434 320 484 350Q434 338 392 356Q350 338 300 350Z", LARANJA, { duplo: true }); const X = 392;
      const galhos = ["M392 340C386 290 396 250 390 196C388 170 392 150 392 128", "M391 258C364 246 344 226 334 198", "M392 236C424 226 446 206 456 180", "M391 200C370 186 358 164 354 140", "M392 188C414 176 424 156 430 130"].map((d, i) => tr(g, d, i ? LARANJA : LARANJA, { "stroke-width": i ? 4 : 6, duplo: !i }));
      const copa = [[334, 178, 40], [456, 162, 42], [352, 118, 44], [432, 108, 44], [392, 88, 48], [394, 158, 36]].map(([x, y, r], i) => { const c = grupo(g); cheio(c, `M${-r} 6C${-r * 1.25} ${-r * .5} ${-r * .6} ${-r} ${-r * .1} ${-r * .82}C${r * .5} ${-r * 1.2} ${r * 1.25} ${-r * .5} ${r} 4C${r * 1.1} ${r * .7} ${r * .3} ${r * .9} 0 ${r * .66}C${-r * .5} ${r} ${-r * 1.1} ${r * .6} ${-r} 6Z`, VERDE, { duplo: i % 2 === 0 }); return [c, x, y, i]; });
      const frutos = [["lampada", 338, 180, AMARELO], ["codigo", 456, 164, BRANCO], ["musica", 336, 106, LARANJA], ["grafico", 452, 100, AZUL], ["trofeu", 392, 72, AMARELO], ["globo", 396, 154, AZUL]].map(([n, x, y, c], i) => { const f = grupo(g); icone(f, 0, 0, n, 38, c); return [f, x, y, i]; });
      const quem = ator(g, { chave: "aluno_rega" }), regador = grupo(g); cheio(regador, "M-20 -22H18V18H-20ZM18 6L48 -20M42 -28L56 -14", AZUL, { duplo: true }); tr(regador, "M-20 -14Q-44 -8 -20 12M-16 -22Q0 -40 14 -22", AZUL);
      const gotas = Array.from({ length: 9 }, () => tr(g, "M0 -5V5", AZUL, { "stroke-width": 3.4 })), a1 = letreiro(g, 130, 104, hoje, 24, AZUL), a2 = letreiro(g, 130, 104, colheita, 34, VERDE), folhas = [0, 1, 2, 3, 4].map(() => tr(g, "M-7 2Q0 -8 8 0Q0 6 -7 2", VERDE));
      return (t, s) => {
        const rega = ir(t, .08, .13) * (1 - ir(t, .52, .57)), feliz = ir(t, .64, .7);
        const j = quem(emPe(mistura(mistura([42, -92], [50, -128], rega), [34, -195], feliz), mistura(mistura([24, -84], [32, -112], rega), [-32, -193], feliz), { tronco: .1 * rega, boca: feliz > .5 ? "aberto" : "sorriso", cabeca: -.1 }), 196, CHAO - 14 * feliz * Math.abs(sen(s * 5)));
        const m = quem.em(j.bracos[0].mao), chao2 = ir(t, .57, .63); pos(regador, mistura(m[0] + 18, 262, chao2), mistura(m[1] + 6, 330, chao2), 26 * rega);
        gotas.forEach((o, k) => { const u = frac(s * 1.7 + k / 9); pos(o, 306 + (k % 3) * 7 + 58 * u, m[1] + 14 + (336 - m[1]) * u * u, -20 * (1 - u)); ver(o, rega > .8 ? 1 - u * .4 : 0); });
        galhos.forEach((l, i) => revelar(l, ir(t, i ? .24 + .03 * i : .14, i ? .36 + .03 * i : .36)));
        const vento = 2.2 * sen(s * 1.6); copa.forEach(([c, x, y, i]) => cresce(c, x + vento * (1.5 - y / 200), y, ir(t, .34 + .035 * i, .43 + .035 * i, "passa"), vento + 2 * sen(s * 2 + i)));
        frutos.forEach(([f, x, y, i]) => cresce(f, x + vento, y, ir(t, .58 + .03 * i, .65 + .03 * i, "passa") * (1 + .04 * sen(s * 5 + i)), 7 * sen(s * 2.4 + i)));
        a1(ir(t, .09, .15, "passa") * (1 - ir(t, .54, .58))); a2(ir(t, .7, .77, "passa"), -3);
        folhas.forEach((f, k) => { const u = frac(s * .26 + k / 5); pos(f, X - 70 + 36 * k + 30 * sen(u * 8), 170 + 170 * u, 300 * u); ver(f, ir(t, .6, .65) * sen(Math.PI * u)); });
      };
    }
  };

  cenasVivas.mapa_do_tesouro = {
    nome: "Mapa do tesouro", nicho, busca: "módulos trilha jornada etapas baú certificado", duracao: 9500, parada: .86,
    textos: ["começo", "certificado"],
    montar(g, [comeco, fim2]) {
      cheio(g, "M40 52C90 34 130 64 190 46C260 28 330 60 400 44C470 30 540 58 600 42L608 352C550 370 500 340 430 358C350 374 290 342 220 358C150 372 100 346 34 360Z", AMARELO, { duplo: true, "stroke-width": 3.4 });
      tr(g, "M92 120l16 -30l16 30M112 104l12 -22l22 38M470 300q10 -9 20 0t20 0M486 316q10 -9 20 0t20 0M300 306v-22M300 288q-18 -20 -28 -6M300 288q18 -20 28 -4M300 284q-2 -20 10 -24", "#7d7045");
      const P = [[92, 300], [178, 218], [270, 262], [330, 146], [430, 208], [520, 152]]; let d = "M92 300"; for (let i = 1; i < P.length; i++) { const [a, b] = [P[i - 1], P[i]], k = i % 2 ? -34 : 34; d += `Q${(a[0] + b[0]) / 2 + 8} ${(a[1] + b[1]) / 2 + k} ${b[0]} ${b[1]}`; }
      el("path", { d, fill: "none", stroke: "#7d7045", "stroke-width": 4, "stroke-dasharray": "10 12", "stroke-linecap": "round" }, g); const feito = tr(g, d, VERDE, { reto: true, "stroke-width": 5 });
      const pontos = P.slice(1, 5).map(([x, y], i) => { const p = grupo(g), n = grupo(p), c = grupo(p); cheio(p, bola(22), AMARELO); p.append(n, c); texto(n, 0, 9, String(i + 1), 25, AMARELO); tr(c, "M-9 1l7 8l13 -17", VERDE, { "stroke-width": 5 }); return { p, n, c, x, y }; });
      texto(g, 104, 340, comeco, 21, "#b8a768"); const bau = grupo(g), tampa = grupo(bau), dentro = grupo(bau), rolo = grupo(dentro); cheio(rolo, "M-26 -19H26V19H-26ZM-16 -8H16M-16 2H8", BRANCO); cheio(rolo, "M10 10a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z", LARANJA); cheio(bau, "M-42 0H42V38H-42ZM-8 0V14H8V0", LARANJA, { duplo: true }); cheio(tampa, "M0 0V-10Q0 -30 22 -30H62Q84 -30 84 -10V0Z", LARANJA, { duplo: true });
      const luz = raios(g, 14, 62, 88), pino = grupo(g); cheio(pino, "M0 0C-24 -28 -26 -58 0 -60C26 -58 24 -28 0 0Z", VERMELHO, { duplo: true }); cheio(pino, "M-9 -38a9 9 0 1 0 18 0a9 9 0 1 0 -18 0Z", BRANCO); const fim = letreiro(g, 510, 266, fim2, 28, VERDE), festa = confetes(g, 22, 13);
      const comp = [0]; const q = (i, u) => { const a = P[i], b = P[i + 1], k = (i + 1) % 2 ? -34 : 34, c = [(a[0] + b[0]) / 2 + 8, (a[1] + b[1]) / 2 + k], v = 1 - u; return [v * v * a[0] + 2 * v * u * c[0] + u * u * b[0], v * v * a[1] + 2 * v * u * c[1] + u * u * b[1]]; };
      for (let i = 0; i < 5; i++) { let n = 0, a = q(i, 0); for (let k = 1; k <= 20; k++) { const b = q(i, k / 20); n += Math.hypot(b[0] - a[0], b[1] - a[1]); a = b; } comp.push(comp[i] + n); }
      return (t, s) => {
        let i = 0, u = 0; for (let k = 0; k < 5; k++) { const v = ir(t, .06 + .125 * k, .145 + .125 * k); if (v > 0) { i = k; u = v; } }
        const p = q(i, u), salto = 34 * Math.abs(sen(Math.PI * u * 2)); pos(pino, p[0], p[1] - 6 - salto - 3 * sen(s * 5) * (1 - sen(Math.PI * u)), 8 * sen(T * u)); revelar(feito, mistura(comp[i], comp[i + 1], u) / comp[5]);
        pontos.forEach((o, k) => { const v = ir(t, .14 + .125 * k, .18 + .125 * k, "passa"); pos(o.p, o.x, o.y, 0, 1 + .22 * sen(Math.PI * limitar(v, 0, 1))); ver(o.n, 1 - v); ver(o.c, v); o.p.firstChild.setAttribute("stroke", v > .5 ? VERDE : AMARELO); });
        const a = ir(t, .68, .74, "passa"), treme = janela(t, .645, .655, .67, .69); pos(bau, 520 + 4 * treme * sen(s * 60), 138); pos(tampa, -42, -14 * a, 0, 1, 1 - .5 * a); pos(rolo, 0, 12 - 62 * a, 6 * sen(s * 3), .6 + .5 * a); ver(rolo, a * 3); pos(luz, 520, 112, s * 16); ver(luz, limitar(a, 0, 1) * .7);
        ver(pino, 1 - ir(t, .66, .69)); fim(ir(t, .74, .8, "passa"), -3); festa(520, 100, (t - .7) * 9.5);
      };
    }
  };

  cenasVivas.subiu_de_nivel = {
    nome: "Subiu de nível", nicho, busca: "gamificação xp experiência estudar evolução progresso", duracao: 9000, parada: .84,
    textos: ["nível", "subiu de nível!"],
    montar(g, [nivel, subiu]) {
      chaoReto(g); const feixe = grupo(g); el("path", { d: "M236 352L262 20H378L404 352Z", fill: AMARELO, opacity: .1 }, feixe); [-72, -34, 34, 72].forEach(x => tr(feixe, `M${320 + x} 344L${320 + x * .74} 30`, AMARELO));
      cheio(g, retangulo(150, 22, 340, 26, 12), BRANCO, { duplo: true }); const xp = el("rect", { x: 154, y: 26, width: 0, height: 18, rx: 8, fill: VERDE }, g); placar(g, 132, 45, nivel, 25, SUAVE, "end"); const num = placar(g, 502, 45, "1", 31, AMARELO, "start");
      const cap = grupo(g), manto = parte(tr(cap, "", VERMELHO, { fill: FUNDO }), "manto"), quem = ator(g, { chave: "estudante", vista: "frente", escala: .95 }), rei = capelo(quem.cabeca, AMARELO);
      const mesa = grupo(g); cheio(mesa, "M224 282H416V296H224ZM240 296V350M400 296V350", LARANJA, { duplo: true }); const livro = grupo(mesa); cheio(livro, "M0 0Q-26 -14 -54 -6V-34Q-26 -42 0 -28Q26 -42 54 -34V-6Q26 -14 0 0ZM0 -28V0", BRANCO, { duplo: true }); pos(livro, 320, 281); const pag = tr(livro, "M0 -28Q20 -46 40 -38V-12Q20 -18 0 0", SUAVE);
      const pilha = ["livro", "lapis", "codigo", "lampada", "globo", "grafico", "musica", "livro"].map((n, k) => { const p = grupo(g); icone(p, 0, 0, n, 38, [VERDE, LARANJA, AZUL, AMARELO][k % 4]); return p; }), faisca = Array.from({ length: 14 }, (_, k) => tr(g, "M0 -7V7M-7 0H7", k % 2 ? AMARELO : VERDE)), dizer = letreiro(g, 320, 92, subiu, 38, AMARELO), anel = tr(g, "M-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0Z", AMARELO, { amplitude: 0, "vector-effect": "non-scaling-stroke" });
      return (t, s) => {
        let ganho = 0; pilha.forEach((p, k) => { const a = .05 + .062 * k, u = ir(t, a, a + .1, "io2"), l = k % 2 ? 1 : -1, v = 1 - u; pos(p, v * v * (320 + l * 260) + 2 * v * u * (320 + l * 170) + u * u * (170 + 38 * k), v * v * 200 + 2 * v * u * 90 + u * u * 34, 200 * u * l, 1 - .55 * u); ver(p, u > 0 ? 1 - ir(t, a + .09, a + .1) : 0); ganho += ir(t, a + .095, a + .125) / 8; });
        const up = ir(t, .6, .66), cheiaU = t > .6 ? ir(t, .7, .8) * .25 : ganho; xp.setAttribute("width", fmt(332 * cheiaU)); escreve(num, t > .6 ? "2" : "1");
        ver(mesa, 1 - ir(t, .57, .61)); ver(feixe, janela(t, .59, .62, .92, .96) * (.75 + .25 * sen(s * 12))); const flut = 34 * up + 6 * sen(s * 2.6) * up, le = 1 - up, virada = frac(s * .5); pag.setAttribute("transform", `scale(${cos(Math.PI * Math.min(1, virada * 3)).toFixed(2)} 1)`);
        const j = quem({ quadril: [0, -83], tronco: 0, cabeca: .06 * sen(s * 2) * le, boca: up > .4 ? "aberto" : "reto", bracos: [mao(porFora(mistura([-34, -92], [-54, -168], up), -1, up, -133), up > .5 ? -1 : 1), mao(porFora(mistura([34, -92], [54, -168], up), 1, up, -133), up > .5 ? 1 : -1)], pernas: [-1, 1].map(k => ({ tornozelo: [k * (14 + 3 * up), -4] })) }, 320, CHAO - flut);
        const o = j.ombros.map(quem.em), h = quem.em([0, -40]), b = k => 9 * sen(s * 4 + k); tracar(manto, `M${p1(o[0])}Q${p1([o[0][0] - 34, h[1] - 20])} ${p1([o[0][0] - 48 + b(0), h[1] + 28])}Q${p1([320, h[1] + 44 + b(1)])} ${p1([o[1][0] + 48 + b(2), h[1] + 28])}Q${p1([o[1][0] + 34, h[1] - 20])} ${p1(o[1])}Z`); ver(cap, up);
        pos(rei, 0, -21 - 60 * (1 - ir(t, .66, .72, "entra2"))); ver(rei, ir(t, .66, .68)); dizer(ir(t, .64, .71, "passa"), 2 * sen(s * 4)); const w = ir(t, .6, .72, "sai2"); pos(anel, 320, 330, 0, 20 + 270 * w, 5 + 40 * w); ver(anel, w > 0 ? 1 - w : 0);
        faisca.forEach((f, k) => { const u = frac(s * .6 + k * .37); pos(f, 320 + (k % 2 ? 1 : -1) * (52 + (k * 37) % 48), 340 - 290 * u, 90 * u, .6 + .6 * (k % 3) / 2); ver(f, up * sen(Math.PI * u) * (t < .95)); });
      };
    }
  };

  cenasVivas.quiz_valendo = {
    nome: "Quiz valendo", nicho, busca: "pergunta resposta prova questão teste acertou", duracao: 8500, parada: .85,
    textos: ["Quanto é 7 x 8?", "54", "56", "63", "48", "acertou!"],
    montar(g, [pergunta, ...resto]) {
      const acertou = resto.pop(), carta = grupo(g); caixa(carta, 90, 24, 460, 78, AZUL); texto(carta, 320, 74, pergunta, 32); cheio(g, retangulo(90, 120, 460, 14, 7), CINZA); const tempo = el("rect", { x: 92, y: 122, width: 456, height: 10, rx: 5, fill: LARANJA }, g);
      const ops = resto.map((r, i) => { const o = grupo(g), c = [LARANJA, VERDE, AZUL, BRANCO][i]; caixa(o, -108, -36, 216, 72, c); cheio(o, "M-92 0a16 16 0 1 0 32 0a16 16 0 1 0 -32 0Z", c); texto(o, -76, 8, "ABCD"[i], 21, c); texto(o, 18, 11, r, 30, c); return { o, x: 200 + 240 * (i % 2), y: 194 + 92 * Math.floor(i / 2), i }; }), certa = ops[1];
      const aura = tr(g, retangulo(-116, -44, 232, 88, 18), VERDE, { "stroke-width": 5 }), dedo = cursor(g), festa = confetes(g, 34, 28), dizer = letreiro(g, 320, 368, acertou, 44), selo = grupo(g); cheio(selo, bola(23), VERDE, { duplo: true }); tr(selo, "M-9 1l7 8l13 -17", VERDE, { "stroke-width": 5 });
      const rota = trilha([[0, [620, 380]], [.16, [250, 206]], [.26, [262, 210]], [.36, [460, 300]], [.44, [464, 302]], [.55, [474, 208]], [1, [474, 208]]]);
      return (t, s) => {
        pos(carta, 0, -80 * (1 - ir(t, .02, .08, "passa"))); const resta = 1 - .72 * ir(t, .1, .58, "lin"); tempo.setAttribute("width", fmt(456 * resta)); tempo.setAttribute("fill", resta < .5 && t < .6 ? VERMELHO : LARANJA);
        const p = rota(t), clica = janela(t, .575, .59, .595, .615), foi = ir(t, .6, .66, "passa"), f = limitar(foi, 0, 1), meio = ir(t, .62, .7);
        ops.forEach(o => { const u = ir(t, .06 + .03 * o.i, .13 + .03 * o.i, "passa"), perto = t < .58 && Math.abs(p[0] - o.x) < 110 && Math.abs(p[1] - o.y) < 40; pos(o.o, (o === certa ? mistura(o.x, 320, meio) : o.x) + (o.i % 2 ? 1 : -1) * 260 * (1 - u), o.y + (o === certa ? 46 * meio : 50 * ir(t, .62, .74, "entra2")), o === certa ? 0 : (o.i % 2 ? 9 : -9) * f, o === certa ? 1 + .4 * f + .03 * sen(s * 7) * f : perto ? 1.05 : 1); ver(o.o, u * 3 * (o === certa ? 1 : 1 - ir(t, .63, .73))); });
        pos(dedo, p[0], p[1], 0, 1 - .18 * clica); ver(dedo, 1 - ir(t, .66, .7)); pos(aura, certa.x, certa.y, 0, 1.1 + .5 * ir(t, .6, .74, "sai2")); ver(aura, f * (1 - ir(t, .62, .74))); cresce(selo, mistura(certa.x + 112, 474, meio), mistura(certa.y - 36, 190, meio), foi); dizer(ir(t, .66, .73, "passa"), -2); festa(320, 200, (t - .605) * 8.5, 2);
      };
    }
  };

  cenasVivas.certificado_na_mao = {
    nome: "Certificado na mão", nicho, busca: "diploma assinatura carimbo selo conclusão aluno", duracao: 9000, parada: .86,
    textos: ["certificado", "Seu Aluno", "APROVADO"],
    montar(g, [titulo, aluno, aprovado], id) {
      const papel = grupo(g); cheio(papel, "M-236 -156H236V156H-236Z", BRANCO, { duplo: true, "stroke-width": 3.6 }); tr(papel, "M-218 -138H218V138H-218Z", LARANJA); [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => tr(papel, `M${a * 218} ${b * 104}Q${a * 184} ${b * 104} ${a * 184} ${b * 138}`, LARANJA));
      texto(papel, 0, -76, titulo, 43, LARANJA); tr(papel, "M-90 -52Q0 -44 90 -53", SUAVE); const clip = el("clipPath", { id }, g), larg = el("rect", { x: -160, y: -36, width: 0, height: 76 }, clip); texto(grupo(papel, { "clip-path": `url(#${id})` }), 0, 18, aluno, 47, VERDE); tr(papel, "M-160 34H160M-190 104H-50", SUAVE);
      const rubrica = tr(papel, "M-178 92C-168 60 -152 58 -154 84C-156 108 -138 76 -130 78C-122 82 -132 98 -120 92C-108 84 -104 70 -98 82C-92 96 -80 84 -58 72", AZUL, { "stroke-width": 3.4 }), assin = poli([[-178, 92], [-160, 64], [-154, 84], [-130, 78], [-120, 92], [-98, 82], [-58, 72]]);
      const selo = grupo(papel); cheio(selo, "M-12 26L-22 66L-4 56L4 72L12 28ZM12 26L30 62L14 58L6 72L-4 28Z", VERMELHO); cheio(selo, bola(34), LARANJA, { duplo: true }); icone(selo, 0, 0, "estrela", 38, AMARELO); const marca = grupo(papel); tr(marca, "M-92 -25H92V25H-92ZM-85 -18H85V18H-85Z", VERMELHO, { "stroke-width": 3.6 }); texto(marca, 0, 11, aprovado, 29, VERMELHO);
      const carimbo2 = grupo(g); cheio(carimbo2, "M-46 0V-18H-14Q-10 -40 -18 -58Q-16 -80 0 -80Q16 -80 18 -58Q10 -40 14 -18H46V0Z", LARANJA, { duplo: true }); const caneta = grupo(g); cheio(caneta, "M0 0L8 -18L58 -78L72 -66L22 -8Z", AZUL, { duplo: true }); const po = raios(g, 12, 100, 128, VERMELHO), festa = confetes(g, 22, 41);
      return (t, s) => {
        const u = ir(t, .1, .36, "lin"), a = ir(t, .42, .54, "lin"), bate = t - .7, treme = bate > 0 ? 7 * Math.exp(-40 * bate) * sen(bate * 420) : 0, entra2 = ir(t, .01, .08, "passa"), gira = -2 + 2 * sen(s * .8);
        pos(papel, 320, 196 + treme + 260 * (1 - entra2), gira * .4); larg.setAttribute("width", fmt(320 * u)); revelar(rubrica, a);
        const pn = t < .39 ? [160 + 320 * u, 206 + 13 * sen(s * 17) * janela(t, .1, .12, .34, .36)] : [320 + assin.em(a)[0], 196 + assin.em(a)[1]], sai = ir(t, .56, .62), vem = ir(t, .05, .1), troca = ir(t, .37, .42); const alvo = t < .42 && t >= .36 ? mistura([480, 206], [142, 288], troca) : pn; pos(caneta, alvo[0] + 200 * (1 - vem) + 260 * sai, alvo[1] - 140 * sai); ver(caneta, vem * (1 - sai));
        cresce(selo, 172, 84, ir(t, .57, .64, "passa"), 5 * sen(s * 2)); const d = ir(t, .66, .7, "entra2"), sobe = ir(t, .72, .79); pos(carimbo2, 360 + 90 * sobe, 268 - 210 * (1 - d) - 240 * sobe, -9); ver(carimbo2, ir(t, .63, .66) * (1 - sobe)); pos(marca, 40, 66, -9, .88); ver(marca, bate > 0 ? 1 : 0); pos(po, 360, 262, 0, .8 + ir(t, .7, .77)); ver(po, bate > 0 ? 1 - ir(t, .71, .78) : 0); festa(320, 130, (t - .74) * 9);
      };
    }
  };

  cenasVivas.laboratorio = {
    nome: "Laboratório de ideias", nicho, busca: "experiência química ciência cientista prática explosão", duracao: 9000, parada: .86,
    textos: ["eureca!"],
    montar(g, [eureca]) {
      chaoReto(g); const quem = ator(g, { chave: "cientista" }), calmo = tr(quem.cabeca, "M-20 -10Q-16 -30 2 -28Q18 -28 20 -12", LARANJA, { "stroke-width": 4 }), louco = tr(quem.cabeca, "M-21 -8L-38 -16L-24 -20L-32 -38L-14 -30L-10 -50L2 -32L14 -48L15 -28L32 -34L21 -12", LARANJA, { "stroke-width": 4 }); cheio(quem.cabeca, "M1 -4a8 8 0 1 0 16 0a8 8 0 1 0 -16 0ZM1 -5H-20", BRANCO, { "stroke-width": 2.6 });
      cheio(g, "M214 268H606V284H214ZM236 284V350M584 284V350", BRANCO, { duplo: true }); [[520, AZUL], [548, VERDE], [576, LARANJA]].forEach(([x, c]) => cheio(g, `M${x - 8} 214V258Q${x} 268 ${x + 8} 258V214M${x - 11} 214H${x + 11}M${x - 7} 238H${x + 7}`, c)); tr(g, "M504 246H592", BRANCO);
      const frasco = grupo(g), liquido = el("path", { d: "", opacity: .5 }, frasco); cheio(frasco, "M-15 -118V-70L-58 -10Q-60 0 -48 0H48Q60 0 58 -10L15 -70V-118M-21 -118H21", BRANCO, { duplo: true, fill: "none", "stroke-width": 3.6 }); const bolhas = Array.from({ length: 9 }, () => tr(frasco, bola(5), BRANCO, { "stroke-width": 2 }));
      const tubo = grupo(g); cheio(tubo, "M-8 -26V22Q0 32 8 22V-26M-12 -26H12M-7 -4H7", LARANJA); const fio = tr(g, "", LARANJA, { reto: true, "stroke-width": 4 });
      const nuvens = Array.from({ length: 13 }, (_, k) => { const n = grupo(g); cheio(n, "M-30 8C-46 -6 -30 -28 -14 -22C-8 -42 22 -38 22 -20C42 -24 46 6 28 10C18 24 -14 24 -30 8Z", [SUAVE, BRANCO, VERDE][k % 3]); return n; }), luz = raios(g, 12, 58, 84), lamp = grupo(g); icone(lamp, 0, 0, "lampada", 100, AMARELO); const dizer = letreiro(g, 510, 116, eureca, 42, AMARELO);
      return (t, s) => {
        const vem = ir(t, .06, .14), vira = ir(t, .16, .2) * (1 - ir(t, .34, .38)), mex = ir(t, .4, .62, "lin"), bum = t > .64, m = ir(t, .64, .7, "sai2"), susto = janela(t, .64, .65, .72, .76), feliz = ir(t, .76, .81);
        const j = quem(emPe(mistura(mistura([42, -112], [50, -188], vem * (1 - ir(t, .38, .42))), [34, -196], Math.max(susto, feliz)), mistura([30, -100], [-32, -194], Math.max(susto, feliz)), { quadril: [-14 * susto, -82], tronco: .08 - .26 * susto, boca: susto > .4 ? "o" : feliz > .4 ? "aberto" : "sorriso" }), 200 - 46 * m, CHAO - 13 * feliz * Math.abs(sen(s * 5)));
        ver(calmo, bum ? 0 : 1); ver(louco, bum ? 1 : 0); const h = quem.em(j.bracos[0].mao), solta = ir(t, .37, .42); pos(tubo, mistura(h[0] + 6, 470, solta), mistura(h[1] - 6, 240, solta), 112 * vira); ver(tubo, 1 - ir(t, .4, .42));
        const cheio2 = 18 + 34 * ir(t, .19, .36), cor = ir(t, .22, .34) < .5 ? AZUL : mex > .6 ? VERMELHO : VERDE, l = 58 - 43 * Math.max(0, cheio2 - 10) / 60; liquido.setAttribute("d", `M${fmt(-l)} ${fmt(-cheio2)}Q0 ${fmt(-cheio2 + 7 * sen(s * 8) * (.3 + mex))} ${fmt(l)} ${fmt(-cheio2)}L57 -8Q58 -2 48 -2H-48Q-58 -2 -57 -8Z`); liquido.setAttribute("fill", cor);
        const tr2 = mex * (bum ? 0 : 1); pos(frasco, 330 + 7 * tr2 * sen(s * 55), 267 - 4 * tr2 * Math.abs(sen(s * 31)), 4 * tr2 * sen(s * 47), .78 + .08 * tr2); bolhas.forEach((b, k) => { const u = frac(s * (.6 + mex) + k / 9); pos(b, (k % 5 - 2) * 11 * (1 - u * .8), -8 - 140 * u, 0, .5 + u); ver(b, t > .2 ? sen(Math.PI * u) * (.4 + mex) : 0); });
        fio.setAttribute("d", `M${fmt(h[0] + 32)} ${fmt(h[1] + 4)}Q330 ${fmt(h[1] + 2)} 330 236`); ver(fio, vira > .8 ? 1 : 0);
        nuvens.forEach((n, k) => { const a = T * k / 13, r = 30 + (70 + 18 * (k % 3)) * m; pos(n, 330 + r * cos(a) * 1.25, 170 + r * sen(a) * .8 - 40 * ir(t, .68, .86), 30 * sen(s + k), .3 + 1.2 * m); ver(n, bum ? 1 - ir(t, .7, .82) : 0); }); const e = ir(t, .71, .78, "passa"); cresce(lamp, 330, 110 + 5 * sen(s * 3), e); ver(lamp, e); pos(luz, 330, 110, s * 18); ver(luz, limitar(e, 0, 1) * .8);
        dizer(ir(t, .77, .84, "passa"), 3);
      };
    }
  };
})();
