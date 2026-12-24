// ===== ADDON: MAIS CENAS DE TRÁFEGO E INTERNET (usa as ferramentas de cenas-nichos.js) =====
;(() => {
  const { CHAO, SUAVE, AMARELO, VERMELHO, T, sen, cos, grupo, tr, cheio, pos, ver, ir, janela, revelar, bola, escreve, milhar, placar, recorte, ator, mao, emPe, confetes, olhos, chaoReto, cresce, letreiro, moedinha, cursor, coroa, raios } = kitCenas;
  const nicho = "trafego";

  cenasVivas.ima_de_clientes = {
    nome: "Ímã de clientes", nicho, busca: "atrair leads magnético público campanha", duracao: 6000, parada: .3, ciclo: true,
    textos: ["sua marca"],
    montar(g, [marca]) {
      const campo = [44, 88, 132].flatMap(a => [-1, 1].map(k => tr(g, `M236 ${200 + k * 38}C330 ${200 + k * (38 + a)} 470 ${200 + k * a} 620 ${200 + k * a * .9}`, CINZA, { pathLength: 100, "stroke-dasharray": "5 7" })));
      const gente = Array.from({ length: 15 }, (_, k) => { const p = grupo(g), c = [BRANCO, VERDE, LARANJA, AZUL][k % 4]; cheio(p, bola(17), c); tr(p, olhos, c, { "stroke-width": 2.8, amplitude: .3, transform: "scale(1.25)" }); return p; });
      const ima = grupo(g); cheio(ima, "M112 -66H10C-78 -66 -78 66 10 66H112V26H14C-22 26 -22 -26 14 -26H112Z", VERMELHO, { duplo: true, "stroke-width": 3.8 }); cheio(ima, "M112 -66H84V-26H112ZM112 66H84V26H112Z", BRANCO);
      texto(g, 128, 318, marca, 30, VERMELHO); const cor = Array.from({ length: 4 }, () => { const c = grupo(g); icone(c, 0, 0, "coracao", 28, VERDE); return c; }), choque = [-1, 1].map(k => tr(g, `M242 ${200 + k * 46}l12 -9l-3 14l13 -7`, AMARELO));
      return (t, s) => {
        campo.forEach(c => c.setAttribute("stroke-dashoffset", fmt(24 * 6 * t % 12))); let puxao = 0;
        gente.forEach((p, k) => { const u = frac(t * 2 + k / 15), lado = k % 2 ? 1 : -1, v = u ** 1.9, a = 26 + 58 * ((k * 7) % 5) / 4;
          pos(p, 664 - 432 * v, 200 + lado * mistura(a * 1.9, 46, EASE.io2(v)) + 6 * sen(T * (2 * t + k * .3)) * (1 - v), lado * 200 * v, 1 + .25 * sen(Math.PI * v), 1 - .12 * sen(Math.PI * v)); ver(p, Math.min(u * 6, (1 - u) * 24)); if (u > .96) puxao = Math.max(puxao, (u - .96) * 25); });
        pos(ima, 128 + 5 * puxao, 200, 2.5 * sen(T * 3 * t), 1 + .03 * puxao); choque.forEach((c, i) => ver(c, .4 + .6 * sen(T * (15 * t) + i * 2)));
        cor.forEach((c, k) => { const u = frac(t * 3 + k / 4); pos(c, 70 + 32 * k + 9 * sen(T * u + k), 126 - 96 * u, 12 * sen(T * u)); ver(c, sen(Math.PI * u)); });
      };
    }
  };

  cenasVivas.pescando_leads = {
    nome: "Pescando leads", nicho, busca: "isca digital pesca captação cadastro oferta anzol", duracao: 9000, parada: .72,
    textos: ["oferta", "lead!"],
    montar(g, [oferta, lead], id) {
      cheio(g, "M14 196H214V212H14Z", LARANJA, { duplo: true }); tr(g, "M40 212V384M150 212V384M188 212V384M40 250L150 236", LARANJA);
      const balde = grupo(g); const mar = recorte(g, id, 14, 226, 612, 166);
      const peixe = (cor, tam = 1) => { const p = grupo(mar), q = grupo(p, { transform: `scale(${tam})` }); cheio(q, "M-26 0Q0 -23 26 0Q0 23 -26 0L-43 -13V13Z", cor); texto(q, 0, 7, "@", 19, cor); return p; };
      const cardume = [[LARANJA, 300, .8, 350], [AZUL, 210, .7, 312], [VERDE, 420, .65, 372]].map(([c, x, e, y], i) => [peixe(c, e), x, y, i]);
      const pego = grupo(g); cheio(pego, "M-26 0Q0 -23 26 0Q0 23 -26 0L-43 -13V13Z", VERDE, { duplo: true }); texto(pego, 0, 7, "@", 19, VERDE); tr(pego, "M17 -4h.5", VERDE);
      g.insertBefore(pego, balde);
      const ondas = [0, 1].map(i => tr(g, "M-60 0" + "q17 -9 34 0t34 0".repeat(11), i ? AZUL : VERDE, { "stroke-width": i ? 2.2 : 3 }));
      cheio(balde, "M-27 -46H27L20 0H-20Z", BRANCO, { duplo: true }); tr(balde, "M-27 -46Q0 -84 27 -46", BRANCO); pos(balde, 38, 195);
      const linha = tr(g, "", SUAVE, { reto: true, "stroke-width": 1.8 }), vara = tr(g, "", LARANJA, { reto: true, "stroke-width": 4 });
      const isca = grupo(g); cheio(isca, "M-37 -14H37V14H-37Z", AMARELO); texto(isca, 0, 6, oferta, 17, AMARELO); tr(isca, "M0 14V26Q0 36 9 32", SUAVE);
      const quem = ator(g, { chave: "pescador", escala: .84 }); cheio(quem.cabeca, "M-37 -11Q0 -19 37 -11M-20 -13C-20 -36 20 -36 20 -13", AMARELO); const agua = [-2, -1, 0, 1, 2].map(() => tr(g, "M0 0v-8", AZUL)), grito = letreiro(g, 450, 110, lead, 50);
      return (t, s) => {
        const morde = ir(t, .36, .39), puxa = ir(t, .46, .56, "entra2"), voo = ir(t, .54, .68, "lin"), luta = janela(t, .37, .39, .5, .55), feliz = ir(t, .69, .74);
        const j = quem(emPe(mistura([48, -112 - 26 * puxa], [36, -194], feliz), mistura([34, -100 - 20 * puxa], [-32, -192], feliz), { tronco: -.18 * (luta + puxa) * (1 - feliz) + .05, boca: feliz > .5 ? "aberto" : luta > .3 ? "esforco" : "sorriso", cabeca: .05 }), 150, 194 - 12 * feliz * Math.abs(sen(s * 5)));
        const m = quem.em(j.bracos[0].mao), base = mistura(m, [176, 128], Math.min(1, feliz * 2)), ponta = [base[0] + 142 - 34 * puxa - 12 * luta, base[1] - 74 - 30 * puxa + 26 * luta + 4 * sen(s * 26) * luta];
        vara.setAttribute("d", `M${p1([base[0] - 22, base[1] + 14])}Q${p1([base[0] + 74, base[1] - 58])} ${p1(ponta)}`);
        const fx = 368 + 9 * sen(s * 19) * luta, fy = mistura(286, 262, luta) + 5 * sen(s * 2), b = [mistura(fx, 38, voo), mistura(fy, 146, voo) - 150 * 4 * voo * (1 - voo) * .9 - 40 * puxa * (1 - voo)];
        const solto = ir(t, .68, .74), ip = mistura(b, [ponta[0] + 5 * sen(s * 3), ponta[1] + 70], solto); pos(isca, ip[0], ip[1] - 18 * morde, 4 * sen(s * 2.4));
        linha.setAttribute("d", `M${p1(ponta)}Q${p1([(ponta[0] + ip[0]) / 2, Math.max(ponta[1], ip[1] - 40)])} ${p1([ip[0], ip[1] - 14 - 18 * morde])}`);
        const vem = ir(t, .1, .36); // o peixe vira para a isca ao morder e chega ao balde já de cabeça para baixo
        pos(pego, mistura(mistura(690, 402, vem), b[0] - 6 + 6 * voo, morde), mistura(318 + 8 * sen(s * 3), b[1] + 22 - 12 * voo, morde), (-60 + 510 * voo + 9 * sen(s * 30) * luta) * morde + 7 * sen(s * 9) * solto, mistura(-1, 1, morde), 1);
        cardume.forEach(([p, x, y, i]) => pos(p, x + 90 * sen(s * .7 + i * 2), y + 5 * sen(s * 2 + i), 0, cos(s * .7 + i * 2) > 0 ? 1 : -1, 1)); ondas.forEach((o, i) => pos(o, (i ? -1 : 1) * 30 * sen(s * .7), 230 + 7 * i));
        agua.forEach((a, k) => { const q = ir(t, .54, .62, "lin"); pos(a, 368 + (k - 2) * 34 * q, 230 - 190 * q * (1 - q) * (1.4 - .2 * Math.abs(k - 2)), (k - 2) * 20); ver(a, q > 0 && q < 1 ? 1 : 0); });
        const cai = janela(t, .68, .69, .7, .75); pos(balde, 38, 195, 6 * sen(s * 40) * cai, 1 + .1 * cai, 1 - .1 * cai); grito(ir(t, .69, .75, "passa"), -4);
      };
    }
  };

  cenasVivas.teste_ab = {
    nome: "Teste A/B", nicho, busca: "comparar criativo anúncio vencedor conversão otimizar", duracao: 8500, parada: .85,
    textos: ["vencedor!"],
    montar(g, [venceu]) {
      const fones = [["A", 170, AZUL, "caixa"], ["B", 470, LARANJA, "presente"]].map(([letra, x, cor, ic]) => {
        const f = grupo(g); cheio(f, retangulo(-66, -118, 132, 222, 18), BRANCO, { duplo: true }); tr(f, "M-16 -106H16", SUAVE); caixa(f, -50, -92, 100, 88, cor); const m = grupo(f); icone(m, 0, -48, ic, 62, cor); tr(f, "M-48 16H40M-48 32H12", SUAVE); caixa(f, -48, 50, 96, 34, VERDE); texto(f, 0, 74, letra, 25, VERDE);
        const n = placar(g, x, 384, "0", 28, cor), barra = grupo(g), nivel = el("rect", { x: 0, y: 0, width: 18, height: 200, fill: cor, opacity: .55 }, barra); tr(barra, "M0 0H18V200H0Z", cor); pos(barra, letra === "A" ? 262 : 360, 100); return { f, x, cor, m, n, nivel };
      });
      texto(g, 320, 214, "x", 40, SUAVE); const cliques = Array.from({ length: 12 }, (_, k) => { const c = grupo(g); icone(c, 0, 0, k % 3 ? "coracao" : "check", 25, k % 3 ? VERMELHO : VERDE); return c; });
      const rei = coroa(g), luz = raios(g, 12, 138, 164), festa = confetes(g, 26, 2), dizer = letreiro(g, 320, 52, venceu, 36);
      g.insertBefore(luz, g.firstChild);
      return (t, s) => {
        const corre = ir(t, .1, .62, "lin"), fim = ir(t, .66, .73, "passa"), f1 = limitar(fim, 0, 1), notas = [corre * .46 + .04 * sen(corre * 9), corre ** 1.7];
        fones.forEach((o, i) => { const toque = Math.max(0, sen(s * (i ? 9 : 5))) * (corre > 0 && corre < 1); pos(o.f, o.x, 222 + (i ? 0 : 16 * f1), i ? 2 * sen(s * 3) * f1 : -7 * f1, i ? 1 + .06 * f1 : 1 - .16 * f1); ver(o.f, i ? 1 : 1 - .6 * f1); pos(o.m, 0, 0, 0, 1 + .05 * toque);
          const v = limitar(notas[i], 0, 1); o.nivel.setAttribute("y", fmt(200 - 200 * v)); o.nivel.setAttribute("height", fmt(200 * v)); escreve(o.n, milhar(v * 1240)); });
        cliques.forEach((c, k) => { const i = k % 4 ? 1 : 0, u = frac(s * .8 + k / 12), lado = k % 2 ? 1 : -1; pos(c, fones[i].x + lado * (70 + 16 * sen(u * 7 + k)), 260 - 170 * u, 0, .6 + .5 * u); ver(c, sen(Math.PI * u) * janela(t, .1, .13, .59, .62)); });
        cresce(rei, 470, 82 - 60 * (1 - f1) + 3 * sen(s * 4), fim, 4 * sen(s * 3)); pos(luz, 470, 222, s * 12); ver(luz, f1 * .5); dizer(ir(t, .7, .77, "passa"), -3); festa(470, 120, (t - .68) * 8.5);
      };
    }
  };

  cenasVivas.carrinho_que_volta = {
    nome: "Carrinho que volta", nicho, busca: "remarketing abandonado recuperar venda e-mail loja virtual", duracao: 9500, parada: .87,
    textos: ["esqueceu algo?", "compra feita!"],
    montar(g, [lembrete, feita]) {
      chaoReto(g); icone(g, 92, 286, "loja", 136, LARANJA);
      const car = grupo(g); cheio(car, "M-52 -78H-36L-22 -28H34L46 -66H-32", BRANCO, { duplo: true, "stroke-width": 3.6 }); tr(car, "M-27 -48H-18M32 -48H40", SUAVE); icone(car, -2, -84, "presente", 40, VERDE); icone(car, 28, -82, "livro", 30, AZUL);
      const rodas = [-16, 28].map(x => { const r = grupo(car); cheio(r, "M-10 0a10 10 0 1 0 20 0a10 10 0 1 0 -20 0ZM0 -5V5", BRANCO); return [r, x]; }), cara = grupo(car), triste = tr(cara, "M-7 -54h.5M15 -54h.5M-5 -37Q4 -46 13 -37", LARANJA, { "stroke-width": 3.8 }), feliz = tr(cara, "M-7 -54h.5M15 -54h.5M-6 -44Q4 -33 14 -44", VERDE, { "stroke-width": 3.8 });
      const carta = grupo(g), asas = [-1, 1].map(k => { const a = grupo(carta); cheio(a, `M${k * 26} -4C${k * 40} -34 ${k * 66} -36 ${k * 78} -26C${k * 70} -20 ${k * 72} -12 ${k * 62} -10C${k * 56} 0 ${k * 40} 6 ${k * 26} 6Z`, BRANCO); return [a, k]; }); cheio(carta, "M-30 -20H30V22H-30ZM-30 -20L0 6L30 -20", AMARELO, { duplo: true });
      const balao = grupo(g); caixa(balao, -96, -28, 192, 52, AMARELO); texto(balao, 0, 6, lembrete, 23, AMARELO); const zs = [0, 1, 2].map(k => tr(g, "M0 0H44", SUAVE)), moedas = Array.from({ length: 6 }, () => moedinha(g)), fim = letreiro(g, 370, 128, feita, 42), poeira = [0, 1, 2, 3].map(() => cheio(g, bola(9), SUAVE, { "stroke-width": 2 }));
      return (t, s) => {
        const x = trilha([[0, 210], [.06, 210], [.3, 540, "io2"], [.55, 540], [.59, 556], [.74, 226, "io"], [1, 226]])(t), vel = (trilha([[0, 210], [.06, 210], [.3, 540, "io2"], [.55, 540], [.59, 556], [.74, 226, "io"], [1, 226]])(t + .004) - x), acorda = ir(t, .5, .54), pula = 18 * sen(Math.PI * ir(t, .5, .55, "lin")) + 14 * Math.abs(sen(s * 5)) * janela(t, .78, .8, .91, .93);
        pos(car, x, 338 - pula, limitar(-vel * 1.3, -9, 9)); rodas.forEach(([r, rx]) => pos(r, rx, -8, x * 5.5)); ver(triste, 1 - acorda); ver(feliz, acorda);
        const c = ir(t, .28, .42, "io2"), p = [mistura(96, 470, c), mistura(200, 170, c) - 70 * sen(Math.PI * c) + 7 * sen(s * 4)]; pos(carta, p[0], p[1], 7 * sen(s * 3), .3 + .7 * Math.min(1, c * 4)); ver(carta, c > 0 ? 1 - ir(t, .57, .62) : 0); asas.forEach(([a, k]) => a.setAttribute("transform", `rotate(${fmt(k * 24 * sen(s * 15))} ${k * 26} 0)`));
        cresce(balao, 470, 96, ir(t, .42, .47, "passa") * (1 - ir(t, .56, .6)));
        zs.forEach((z, k) => { pos(z, x + 74 + 20 * k, 268 + 24 * k); ver(z, limitar(-vel / 5, 0, 1)); }); poeira.forEach((q, k) => { const u = frac(s * 2 + k / 4); pos(q, x + 60 * u * Math.sign(-vel || 1), 340 - 14 * u, 0, .4 + u); ver(q, Math.min(1, Math.abs(vel) / 3) * (1 - u)); });
        moedas.forEach((m, k) => { const u = ir(t, .75 + .018 * k, .87 + .018 * k, "lin"); pos(m, 220 - 120 * u, 270 - 190 * Math.sin(Math.PI * u), 0, cos(u * 12), 1); ver(m, u > 0 && u < 1 ? 1 : 0); }); fim(ir(t, .77, .84, "passa"), -3);
      };
    }
  };

  cenasVivas.primeiro_na_busca = {
    nome: "Primeiro na busca", nicho, busca: "seo google topo resultado pesquisa site ranking", duracao: 9000, parada: .84,
    textos: ["pizzaria perto de mim", "seu negócio"],
    montar(g, [busca, nome], id) {
      cheio(g, retangulo(110, 18, 420, 48, 24), BRANCO, { duplo: true }); icone(g, 500, 42, "lupa", 28, AZUL);
      const clip = el("clipPath", { id }, g), larg = el("rect", { x: 120, y: 20, width: 0, height: 44 }, clip); const escrita = texto(grupo(g, { "clip-path": `url(#${id})` }), 136, 50, busca, 23, BRANCO, "start"); let medida = 0; const barra = tr(g, "M0 28V56", VERDE);
      const Y = i => 92 + 60 * i, linhas = [0, 1, 2, 3, 4].map(i => { const l = grupo(g), meu = i === 4, cor = meu ? VERDE : CINZA; if (meu) caixa(l, 0, 0, 380, 50, VERDE); else cheio(l, retangulo(0, 0, 380, 50, 10), CINZA); icone(l, 28, 25, meu ? "loja" : "globo", 32, meu ? LARANJA : CINZA); if (meu) texto(l, 58, 33, nome, 24, VERDE, "start"); else tr(l, `M58 18H${210 + 26 * (i % 3)}M58 33H${300 - 22 * i}`, CINZA); return l; });
      g.appendChild(linhas[4]); [0, 1, 2, 3, 4].forEach(i => texto(g, 84, Y(i) + 34, String(i + 1), 26, i ? SUAVE : AMARELO)); const rei = coroa(g), luz = raios(g, 8, 32, 46), dedo = cursor(g), sobe = [0, 1, 2].map(() => tr(g, "M-9 6L0 -5L9 6", VERDE, { "stroke-width": 4 })), visitas = Array.from({ length: 7 }, (_, k) => { const v = grupo(g); icone(v, 0, 0, "usuario", 34, [VERDE, AZUL, LARANJA][k % 3]); return v; });
      return (t, s) => {
        if (!medida) try { medida = escrita.getBBox().width; } catch { /* fora da tela */ }
        const fimTexto = limitar(medida || 270, 20, 340), d = ir(t, .03, .18, "lin"); larg.setAttribute("width", fmt(12 + (fimTexto + 12) * d)); pos(barra, 138 + fimTexto * d, 0); ver(barra, sen(s * 9) > 0 || (d > 0 && d < 1) ? 1 : 0);
        let lugar = 4; for (let k = 0; k < 4; k++) lugar -= ir(t, .3 + .095 * k, .365 + .095 * k, "passa");
        linhas.forEach((l, i) => { const surge2 = ir(t, .19 + .02 * i, .24 + .02 * i), meu = i === 4, y = meu ? Y(lugar) : Y(i) + 60 * ir(t, .3 + .095 * (3 - i), .365 + .095 * (3 - i), "passa"); const e = meu ? 1 + .05 * janela(t, .28, .31, .66, .7) : 1; pos(l, 114 - 190 * (e - 1) + 40 * (1 - surge2), y, 0, e); ver(l, surge2); });
        sobe.forEach((a, k) => { const u = frac(s * 1.6 + k / 3); pos(a, 520, Y(lugar) + 40 - 40 * u); ver(a, sen(Math.PI * u) * janela(t, .27, .3, .64, .67)); });
        const u = ir(t, .69, .75, "passa"); cresce(rei, 492, 90, u * .85, 20 + 3 * sen(s * 5)); pos(luz, 492, 88, s * 25); ver(luz, limitar(u, 0, 1) * .8);
        const q = ir(t, .73, .8), clica = janela(t, .8, .81, .815, .83); pos(dedo, 640 - 250 * q, 330 - 206 * q, 0, 1 - .16 * clica); ver(dedo, q * 5);
        visitas.forEach((v, k) => { const w = frac(s * .55 + k / 7); pos(v, 660 - 150 * w, 150 + 27 * k - 30 * w, 0, 1 - .5 * w); ver(v, ir(t, .82, .85) * sen(Math.PI * w)); });
      };
    }
  };

  cenasVivas.painel_ao_vivo = {
    nome: "Painel ao vivo", nicho, busca: "dashboard métricas relatório gráfico resultados notebook", duracao: 8500, parada: .86,
    textos: ["visitas", "nova venda!"],
    montar(g, [visitas, venda]) {
      cheio(g, retangulo(96, 26, 448, 286, 16), BRANCO, { duplo: true, "stroke-width": 3.6 }); cheio(g, "M52 332L96 312H544L588 332Q586 350 566 350H74Q54 350 52 332Z", BRANCO, { duplo: true }); tr(g, "M280 334H360", SUAVE);
      const num = placar(g, 122, 76, "0", 34, VERDE, "start"); texto(g, 122, 100, visitas, 19, SUAVE, "start"); tr(g, "M120 118V210H350", CINZA);
      const linha = tr(g, "M122 202L150 188L178 194L208 164L236 172L266 142L296 150L340 118", VERDE, { "stroke-width": 4.2 }), ponta = grupo(g); cheio(ponta, bola(6), VERDE);
      const area = el("path", { d: "M122 202L150 188L178 194L208 164L236 172L266 142L296 150L340 118V208H122Z", fill: "url(#h4ade80)" }, g);
      const barras = [24, 38, 30, 52, 46, 64, 74].map((h, i) => { const b = grupo(g); caixa(b, 0, -h, 22, h, [LARANJA, AZUL][i % 2]); return [b, 124 + i * 31]; }); tr(g, "M118 298H346", CINZA);
      const rosca = grupo(g, { transform: "translate(448 118) rotate(-90)" }); tr(rosca, bola(48), CINZA, { "stroke-width": 15, amplitude: .4 }); const fatias = [[0, .52, VERDE], [.54, .26, LARANJA], [.82, .15, AZUL]].map(([a, b, c]) => [el("path", { d: amao("M48 0A48 48 0 1 1 48 -.01", { semente: 7, amplitude: 2.6 }), fill: "none", stroke: c, "stroke-width": 15, pathLength: 1 }, rosca), a, b]);
      const pct = placar(g, 448, 128, "0%", 27, BRANCO), avisos = [0, 1, 2].map(() => { const a = grupo(g); caixa(a, -82, -19, 164, 38, VERDE); icone(a, -60, 0, "dinheiro", 26, LARANJA); texto(a, 16, 7, venda, 18, VERDE); return a; }), notas = Array.from({ length: 8 }, () => moedinha(g)), pts = poli(kitCenas.tortos([[122, 202], [150, 188], [178, 194], [208, 164], [236, 172], [266, 142], [296, 150], [340, 118]], 3.4)); linha.setAttribute("d", pts.fatia(1)); area.setAttribute("d", pts.fatia(1) + "V208H122Z");
      return (t, s) => {
        const u = ir(t, .06, .42), p = pts.em(u); revelar(linha, u); pos(ponta, p[0], p[1], 0, 1 + .25 * sen(s * 8)); ver(ponta, u * 9); ver(area, ir(t, .4, .5)); escreve(num, milhar(8450 * ir(t, .05, .9, "sai2")));
        barras.forEach(([b, x], i) => { const v = ir(t, .14 + .035 * i, .25 + .035 * i, "passa"); pos(b, x, 298, 0, 1, Math.max(.001, v * (1 + .05 * sen(s * 3 + i)))); ver(b, v * 5); });
        fatias.forEach(([f, a, b], i) => { const v = ir(t, .2 + .08 * i, .36 + .08 * i); f.setAttribute("stroke-dasharray", `${(b * v).toFixed(3)} 2`); f.setAttribute("stroke-dashoffset", String(-a)); ver(f, v > 0 ? 1 : 0); }); escreve(pct, Math.round(52 * ir(t, .2, .36)) + "%");
        avisos.forEach((a, i) => { const v = ir(t, .5 + .1 * i, .55 + .1 * i, "passa"); pos(a, 448 + 200 * (1 - v), 203 + 40 * i, 0, .96); ver(a, v * 3); });
        notas.forEach((m, k) => { const v = ir(t, .5 + .04 * k, .62 + .04 * k, "lin"), l = k % 2 ? 1 : -1; pos(m, 320 + l * (60 + 210 * v), 316 - 190 * Math.sin(Math.PI * v) * (.6 + .05 * k), 0, cos(v * 14), 1); ver(m, v > 0 && v < 1 ? 1 : 0); });
      };
    }
  };

  cenasVivas.celular_que_nao_para = {
    nome: "Celular que não para", nicho, busca: "notificações vendas mensagens whatsapp pix pedidos", duracao: 6000, parada: .55, ciclo: true,
    textos: ["nova venda", "novo cliente", "nova mensagem"],
    montar(g, nomes) {
      const tremor2 = [-1, 1].flatMap(k => [0, 1].map(i => tr(g, `M${320 + k * (96 + 16 * i)} ${130 - 8 * i}Q${320 + k * (110 + 18 * i)} 200 ${320 + k * (96 + 16 * i)} ${270 + 8 * i}`, AMARELO)));
      const avisos = Array.from({ length: 6 }, (_, k) => { const a = grupo(g), c = [VERDE, AZUL, LARANJA][k % 3]; caixa(a, -98, -24, 196, 48, c); icone(a, -76, 0, ["dinheiro", "usuario", "chat"][k % 3], 30, c); texto(a, 18, 7, nomes[k % 3], 17, c); return a; });
      const fone = grupo(g); cheio(fone, retangulo(-76, -142, 152, 284, 22), BRANCO, { duplo: true, "stroke-width": 3.8 }); tr(fone, "M-20 -128H20", SUAVE); const sino = grupo(fone); cheio(sino, "M-32 20Q-24 8 -24 -12C-24 -46 24 -46 24 -12Q24 8 32 20ZM-8 26Q0 36 8 26M0 -38V-46", AMARELO, { duplo: true, "stroke-width": 3.6 }); const conta = grupo(fone); cheio(conta, bola(20), VERMELHO); const n = placar(conta, 0, 8, "1", 22, VERMELHO);
      tr(fone, "M-22 124H22", SUAVE); [0, 1, 2].forEach(k => tr(fone, `M-54 ${64 + 16 * k}H${40 - 22 * (k % 2)}`, CINZA));
      return t => {
        let toque = 0; avisos.forEach((a, k) => { const u = frac(t - k / 6), lado = k % 2 ? 1 : -1, v = ir(u, 0, .1, "passa"), cima = [0, 0, 1, 1, 2, 2][k]; toque = Math.max(toque, Math.exp(-26 * u)); pos(a, 320 + lado * (40 + 152 * v), 300 - 92 * cima - 14 * ir(u, .1, .85, "lin"), lado * (3 - 3 * v), .3 + .7 * v); ver(a, Math.min(1, u * 20) * (1 - ir(u, .78, .9))); });
        pos(fone, 320 + 5 * sen(T * 90 * t) * toque, 200, 3.5 * sen(T * 72 * t) * toque); pos(sino, 0, -8, 22 * sen(T * 30 * t) * toque); escreve(n, 1 + Math.floor(t * 6 + 1e-6)); pos(conta, 30, -52, 0, 1 + .4 * toque); tremor2.forEach((l, i) => ver(l, toque * (i % 2 ? .6 : 1)));
      };
    }
  };
})();
