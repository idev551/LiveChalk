// ===== ADDON: MAIS CENAS DE JOGOS (usa as ferramentas de cenas-nichos.js) =====
;(() => {
  const { CHAO, SUAVE, AMARELO, VERMELHO, T, sen, cos, grupo, tr, cheio, pos, ver, ir, entre, janela, revelar, bola, linhas, escreve, placar, recorte, ator, pes, mao, emPe, confetes, chaoReto, cresce, letreiro, cursor, raios } = kitCenas;
  const nicho = "jogos";

  cenasVivas.corrida_turbo = {
    nome: "Corrida turbo", nicho, busca: "carro pista velocidade arcade racing curva", duracao: 8000, parada: .2, ciclo: true,
    textos: ["km/h"],
    montar(g, [unidade], id) {
      const H = 168, tela = recorte(g, id, 14, 14, 612, 372); const sol = grupo(tela); tr(sol, bola(46), LARANJA, { "stroke-width": 3.4 }); tr(sol, "M-42 10H42M-37 22H37M-28 34H28", LARANJA); const serra = grupo(tela); cheio(serra, `M-260 ${H}L-190 112L-150 138L-90 84L-30 142L20 118L70 ${H - 6}L130 104L190 144L250 92L330 150L400 108L470 142L540 96L620 150L700 112L780 ${H}Z`, AZUL); tr(tela, `M0 ${H}H640`, BRANCO);
      const chao = Array.from({ length: 9 }, () => el("path", { fill: "#0b2216" }, tela)), pista = el("path", { fill: "#0a1210" }, tela), zebra = Array.from({ length: 16 }, (_, k) => el("path", { fill: k % 2 ? VERMELHO : BRANCO }, tela)), faixa = Array.from({ length: 8 }, () => el("path", { fill: AMARELO }, tela));
      const lados = Array.from({ length: 10 }, (_, k) => { const p = grupo(tela); if (k % 2) { cheio(p, "M-4 0V-54H4V0Z", LARANJA); cheio(p, "M0 -54C-44 -76 -40 -40 -40 -40C-26 -54 -10 -54 0 -52C10 -54 26 -54 40 -40C40 -40 44 -76 0 -54Z", VERDE); } else { cheio(p, "M-3 0V-34H3V0ZM-30 -34H30V-66H-30Z", BRANCO); tr(p, "M-14 -58L-2 -50L-14 -42M4 -58L16 -50L4 -42", VERMELHO); } return p; });
      const carro = grupo(tela); cheio(carro, "M-72 0V-26L-58 -44H58L72 -26V0ZM-46 -44L-34 -70H34L46 -44M-62 0V12H-38V0M38 0V12H62V0", VERMELHO, { duplo: true, "stroke-width": 3.6 }); tr(carro, "M-60 -26H-36V-14H-60ZM36 -26H60V-14H36ZM-22 -18H22", AMARELO); cheio(carro, "M-60 -76H60V-68H-60ZM-44 -68V-46M44 -68V-46", VERMELHO); const fogo = [-26, 26].map(x => { const f = grupo(grupo(carro, { transform: `translate(${x} 2)` })); tr(f, "M-8 0Q0 38 8 0", LARANJA, { "stroke-width": 4 }); return f; });
      tr(g, retangulo(14, 14, 612, 372, 14), CINZA, { duplo: true }); const kmh = placar(g, 520, 58, "0", 40, VERDE, "end"); texto(g, 530, 58, unidade, 22, SUAVE, "start"); const vento = Array.from({ length: 10 }, () => tr(tela, "M0 0L46 0", SUAVE));
      return t => {
        const curva2 = 230 * sen(T * t) + 90 * sen(T * 2 * t + 1), nx = z => 1 / (1 + 7 * (1 - z)), y = p => H + 222 * p, cx = p => 320 + curva2 * (1 - p) ** 2 * .9 - 46 * sen(T * t) * p, w = p => 6 + 262 * p, quad = (a, b, l, r) => `M${fmt(cx(a) + l * w(a))} ${fmt(y(a))}L${fmt(cx(a) + r * w(a))} ${fmt(y(a))}L${fmt(cx(b) + r * w(b))} ${fmt(y(b))}L${fmt(cx(b) + l * w(b))} ${fmt(y(b))}Z`;
        const z = (k, n, voltas) => (k + frac(t * voltas)) / n, P = v => limitar((nx(v) - .125) / .875, 0, 1.12); let e = "", d = ""; for (let k = 0; k <= 16; k++) { const p = k / 16 * 1.02; e += `${k ? "L" : "M"}${fmt(cx(p) - w(p))} ${fmt(y(p))}`; d = `L${fmt(cx(p) + w(p))} ${fmt(y(p))}` + d; } pista.setAttribute("d", e + d + "Z");
        chao.forEach((c, k) => { const a = P(z(k, 9, 36)), b = P(z(k + .5, 9, 36)); c.setAttribute("d", `M0 ${fmt(y(a))}H640V${fmt(y(b))}H0Z`); });
        const passoZ = frac(t * 36); zebra.forEach((q, i) => { const k = i >> 1, a = P((k + passoZ) / 8), b = P((k + .5 + passoZ) / 8), l = i % 2 ? 1 : -1; q.setAttribute("d", l < 0 ? quad(a, b, -1.1, -1) : quad(a, b, 1, 1.1)); }); faixa.forEach((q, k) => q.setAttribute("d", quad(P((k + passoZ) / 8), P((k + .45 + passoZ) / 8), -.025, .025)));
        lados.forEach((o, k) => { const v = frac(k / 10 + t * 24), p = P(v), l = k % 2 ? 1 : -1; pos(o, cx(p) + l * 1.5 * w(p), y(p), 0, Math.max(.02, 1.7 * p)); ver(o, v * 8); });
        [...lados].map((o, k) => [frac(k / 10 + t * 24), o]).sort((a, b) => a[0] - b[0]).forEach(([v, o]) => { if (o.dataset.z !== String(Math.floor(v * 10))) { o.dataset.z = Math.floor(v * 10); tela.insertBefore(o, carro); } });
        pos(serra, -curva2 * .32, 0); pos(sol, 320 - curva2 * .2, 122); const vira = cos(T * t); pos(carro, 320 + 78 * sen(T * t + .5), 340 + 1.6 * sen(T * 64 * t), 5 * vira, 1); const turbo = .5 + .5 * sen(T * 2 * t); fogo.forEach((f, i) => pos(f, 0, 0, 0, 1, .4 + turbo + .3 * sen(T * 80 * t + i))); escreve(kmh, String(Math.round(210 + 90 * turbo)));
        vento.forEach((v, k) => { const u = frac(t * 14 + k * .37), a = T * k / 10 + .3; pos(v, 320 + (120 + 260 * u) * cos(a), 210 + (90 + 170 * u) * sen(a), a / GRAU, u); ver(v, turbo * u * .7); });
      };
    }
  };

  cenasVivas.cobrinha = {
    nome: "Cobrinha", nicho, busca: "snake celular antigo retrô maçã crescer", duracao: 9500, parada: .8,
    textos: ["pontos"],
    montar(g, [rotulo]) {
      const Q = 30, X = 80, Y = 62; cheio(g, retangulo(X - 8, Y - 8, 16 * Q + 16, 10 * Q + 16, 10), VERDE, { duplo: true }); for (let l = 0; l < 10; l++) for (let c = l % 2; c < 16; c += 2) el("path", { d: `M${X + c * Q + 13} ${Y + l * Q + 15}h4`, stroke: "#1b3327", "stroke-width": 3 }, g);
      const quinas = [[0, 8], [6, 8], [6, 2], [2, 2], [2, 5], [11, 5], [11, 1], [14, 1], [14, 8], [8, 8], [8, 3], [4, 3], [4, 7], [12, 7], [12, 3]], cel = ([c, l]) => [X + (c + .5) * Q, Y + (l + .5) * Q], via = poli(kitCenas.tortos(quinas.map(cel), 4)), passo = c => c * Q / via.total;
      const marcos = [5, 11, 18, 29, 38, 49, 60], frutas = marcos.map((m, i) => { const f = grupo(g), p = via.em(passo(m)); cheio(f, "M0 -7C-16 -14 -18 11 0 12C18 11 16 -14 0 -7Z", VERMELHO); tr(f, "M0 -7Q1 -14 8 -16", VERDE); return [f, p, i]; });
      const fora = el("path", { fill: "none", stroke: VERDE, "stroke-width": 23, "stroke-linecap": "round", "stroke-linejoin": "round" }, g), dentro = el("path", { fill: "none", stroke: "#0c2a19", "stroke-width": 16, "stroke-linecap": "round", "stroke-linejoin": "round" }, g), pintas = el("path", { fill: "none", stroke: VERDE, "stroke-width": 5, "stroke-linecap": "round", "stroke-dasharray": ".1 16" }, g);
      const cab = grupo(g); cheio(cab, "M-14 -14Q16 -18 19 0Q16 18 -14 14Q-20 0 -14 -14Z", VERDE, { duplo: true }); tr(cab, "M4 -7h.6M4 7h.6", BRANCO, { "stroke-width": 5 }); const lingua = tr(cab, "M19 0H29L34 -4M29 0L34 4", VERMELHO); tr(cab, "M8 0H19", VERDE);
      placar(g, 84, 40, rotulo, 23, SUAVE, "start"); const n = placar(g, 560, 40, "0", 29, AMARELO, "end"), pops = frutas.map(([, p]) => { const r = raios(g, 7, 12, 25); return [r, p]; }), total = via.total / Q;
      return (t, s) => {
        const c = 3 + (total - 3.2) * ir(t, .03, .93, "lin"); let comeu = 0; marcos.forEach(m => { if (c > m) comeu += 1; }); let cresceu = 3; marcos.forEach(m => cresceu += 1.8 * limitar((c - m) / 1.5, 0, 1));
        const a = Math.max(0, c - cresceu), pts = []; for (let i = 0; i <= 90; i++) pts.push(via.em(passo(mistura(a, c, i / 90)))); const d = linhas(pts); fora.setAttribute("d", d); dentro.setAttribute("d", d); pintas.setAttribute("d", linhas([...pts].reverse()));
        const h = via.em(passo(c)), v = menos(h, via.em(passo(c - .3))); pos(cab, h[0], h[1], Math.atan2(v[1], v[0]) / GRAU); ver(lingua, sen(s * 7) > .3 ? 1 : 0);
        frutas.forEach(([f, p, i]) => { const antes = i ? marcos[i - 1] : 0; cresce(f, p[0], p[1], c > marcos[i] - .2 ? 0 : EASE.passa(limitar((c - antes) / 1.2, 0, 1)) * (1 + .07 * sen(s * 6))); }); pops.forEach(([r, p], i) => { const u = (c - marcos[i]) / 2.4; pos(r, p[0], p[1], 0, .5 + u); ver(r, u > 0 && u < 1 ? 1 - u : 0); }); escreve(n, comeu * 10);
      };
    }
  };

  cenasVivas.blocos_que_encaixam = {
    nome: "Blocos que encaixam", nicho, busca: "puzzle peças linha encaixe retrô combo", duracao: 9500, parada: .6,
    textos: ["COMBO x4"],
    montar(g, [combo]) {
      const Q = 27, X = 212, Y = 26, L = 13, cores = [VERDE, LARANJA, AZUL, AMARELO, VERMELHO]; cheio(g, `M${X - 8} ${Y - 6}V${Y + L * Q + 6}H${X + 8 * Q + 8}V${Y - 6}`, BRANCO, { duplo: true, "stroke-width": 4 }); for (let c = 1; c < 8; c++) tr(g, `M${X + c * Q} ${Y}V${Y + L * Q}`, "#14241c", { "stroke-width": 1.4 });
      // [coluna, linha a partir do fundo] de cada quadradinho; a última peça fecha as quatro linhas
      const formas = [[[0, 0], [1, 0], [0, 1], [1, 1]], [[2, 0], [3, 0], [4, 0], [5, 0]], [[2, 1], [3, 1], [4, 1], [5, 1]], [[0, 2], [1, 2], [0, 3], [1, 3]], [[6, 0], [6, 1], [6, 2], [6, 3]], [[2, 2], [3, 2], [4, 2], [2, 3]], [[5, 2], [3, 3], [4, 3], [5, 3]], [[7, 0], [7, 1], [7, 2], [7, 3]]];
      const pecas2 = formas.map((f, k) => { const p = grupo(g), cor = cores[k % 5], giro = grupo(p), mx = f.reduce((a, b) => a + b[0] + .5, 0) / 4, my = f.reduce((a, b) => a + b[1] + .5, 0) / 4; f.forEach(([c, l]) => { cheio(giro, `M${(c - mx) * Q + 2} ${-(l + 1 - my) * Q + 2}h${Q - 4}v${Q - 4}h${4 - Q}Z`, cor, { fill: "none", amplitude: .8 }); el("path", { d: `M${(c - mx) * Q + 7} ${-(l + 1 - my) * Q + 7}h${Q - 14}v${Q - 14}h${14 - Q}Z`, fill: cor, opacity: .35 }, giro); }); return { p, giro, x: X + mx * Q, y: Y + L * Q - my * Q, k }; });
      const clarao = [0, 1, 2, 3].map(l => el("rect", { x: X - 2, y: Y + L * Q - (l + 1) * Q, width: 8 * Q + 4, height: Q, fill: BRANCO }, g)), cacos = Array.from({ length: 32 }, (_, k) => { const c = el("path", { d: "M-6 -6H6V6H-6Z", fill: "none", stroke: cores[k % 5], "stroke-width": 3 }, g); return [c, X + (k % 8 + .5) * Q, Y + L * Q - (Math.floor(k / 8) + .5) * Q]; });
      const dizer = letreiro(g, 104, 176, combo, 33, AMARELO), pts = placar(g, 536, 96, "0000", 34, VERDE); texto(g, 536, 62, "pontos", 21, SUAVE); const setas = [[486, "M8 -12L-8 0L8 12"], [536, "M-12 -8L0 8L12 -8"], [586, "M-8 -12L8 0L-8 12"]].map(([x, d]) => { const s2 = grupo(g); cheio(s2, retangulo(-21, -21, 42, 42, 8), CINZA); const a = tr(s2, d, BRANCO); return [s2, x, a]; });
      return (t, s) => {
        const some = t > .745; let aperta = -1; pecas2.forEach(o => { const a = .03 + .083 * o.k, u = ir(t, a, a + .076, "lin"), q = Math.floor(u * 14) / 14, desce = u > .72 ? EASE.entra2((u - .72) / .28) * .5 + .5 : q * .69, lado = ir(t, a + .015, a + .04), de = X + 4 * Q; if (u > 0 && u < 1) aperta = u > .7 ? 1 : u < .5 ? (o.x < de ? 0 : 2) : -1; const chega = t - a - .076; pos(o.p, mistura(de, o.x, lado), mistura(Y + 44, o.y, desce) + (chega > 0 ? 3 * Math.exp(-160 * chega) : 0)); pos(o.giro, 0, 0, 90 * (1 - ir(t, a + .02, a + .034)) * (o.k % 3 ? 1 : 0)); ver(o.p, u > 0 && !some ? 1 : 0); });
        setas.forEach(([b, x, a], i) => { pos(b, x, 200, 0, aperta === i ? .86 : 1); a.setAttribute("stroke", aperta === i ? VERDE : BRANCO); }); const pisca = entre(t, .7, .745); clarao.forEach(c => ver(c, pisca ? .35 + .55 * (sen(s * 38) > 0) : 0));
        cacos.forEach(([c, x, y], k) => { const u = (t - .745) * 9.5, vx = ((k * 53) % 17 - 8) * 34, vy = -120 - ((k * 29) % 9) * 26; pos(c, x + vx * u, y + vy * u + 330 * u * u, 400 * u * (k % 2 ? 1 : -1)); ver(c, u > 0 ? 1.5 - u : 0); }); dizer(ir(t, .75, .81, "passa"), -9 + 3 * sen(s * 6)); escreve(pts, String(Math.round(1600 * ir(t, .75, .86) + 10 * pecas2.filter(o => t > .1 + .083 * o.k).length)).padStart(4, "0"));
      };
    }
  };

  cenasVivas.virou_o_jogo = {
    nome: "Virou o jogo", nicho, busca: "labirinto fuga monstrinhos perseguição poder pílula", duracao: 8500, parada: .3,
    textos: ["TURBO!"],
    montar(g, [turbo], id) {
      const tela = recorte(g, id, 14, 30, 612, 340); [[30, 60, 160, 66], [230, 60, 180, 66], [450, 60, 160, 66], [30, 274, 160, 66], [230, 274, 180, 66], [450, 274, 160, 66]].forEach(([x, y, w, h]) => { tr(tela, retangulo(x, y, w, h, 18), AZUL); tr(tela, retangulo(x + 9, y + 9, w - 18, h - 18, 11), "#234a78", { "stroke-width": 2 }); }); tr(g, retangulo(14, 30, 612, 340, 18), AZUL, { duplo: true });
      const pontos = Array.from({ length: 13 }, (_, k) => [el("circle", { cx: 60 + 40 * k, cy: 200, r: 5, fill: AMARELO }, tela), 60 + 40 * k]), pilula = grupo(tela); el("path", { d: amao("M-14 0a14 14 0 1 0 28 0a14 14 0 1 0 -28 0Z", { fechar: true }), fill: VERDE }, pilula);
      const comilao = grupo(tela), corpo = el("path", { fill: FUNDO, stroke: AMARELO, "stroke-width": 4.5, "stroke-linejoin": "round" }, comilao); tr(comilao, "M4 -17h.6", AMARELO, { "stroke-width": 6 });
      const monstros = [VERMELHO, LARANJA, VERDE].map((cor, i) => { const m = grupo(tela), bravo = grupo(m), medo = grupo(m), forma = "M-23 20V-4C-23 -34 23 -34 23 -4V20L15 11L8 20L0 11L-8 20L-15 11Z"; cheio(bravo, forma, cor, { duplo: true }); tr(bravo, "M-11 -26L-17 -39M11 -26L17 -39M-12 -11L-4 -7M12 -11L4 -7M-8 -2h.5M8 -2h.5", cor, { "stroke-width": 3.6 }); cheio(medo, forma, AZUL, { duplo: true }); tr(medo, "M-9 -9h.5M9 -9h.5M-11 5l5 -4l5 4l5 -4l5 4", BRANCO, { "stroke-width": 3.6 }); return { m, bravo, medo, i }; });
      const notas = [200, 400, 800].map(n => placar(tela, 0, 0, "+" + n, 25, VERDE)), dizer = letreiro(g, 320, 114, turbo, 42, VERDE), onda = tr(g, "M-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0Z", VERDE, { amplitude: 0, "vector-effect": "non-scaling-stroke" });
      const comeX = t => t < .45 ? mistura(-40, 566, ir(t, .02, .43, "lin")) : mistura(mistura(566, 120, ir(t, .5, .8, "lin")), 320, ir(t, .82, .88));
      const monstroX = (t, i) => mistura(-40, 566, ir(t, .02, .43, "lin")) - 96 - 66 * i - 190 * ir(t, .47, .95, "lin");
      // instante em que cada monstrinho é alcançado (calculado uma vez, a cena continua sem memória)
      const pega = monstros.map((_, i) => { let t = .5; while (t < .8 && comeX(t) > monstroX(t, i) + 28) t += .001; return { t, x: monstroX(t, i) }; });
      return (t, s) => {
        const vira = t > .45, x = comeX(t), forca = ir(t, .43, .5, "passa") * (1 + .35 * ir(t, .84, .9)), a = (6 + 32 * Math.abs(sen(s * 11))) * GRAU, r = 26;
        corpo.setAttribute("d", `M-3 0L${fmt(r * cos(a))} ${fmt(-r * sen(a))}A${r} ${r} 0 1 0 ${fmt(r * cos(a))} ${fmt(r * sen(a))}Z`); pos(comilao, x, 200 - 12 * Math.abs(sen(s * 5)) * ir(t, .88, .9), 0, (vira && t < .82 ? -1 : 1) * (1 + .34 * forca), 1 + .34 * forca); corpo.setAttribute("stroke", forca > .4 && sen(s * 24) > 0 ? VERDE : AMARELO);
        pontos.forEach(([p, px]) => ver(p, t < .45 && x > px - 8 ? 0 : t >= .45 ? 0 : 1)); pos(pilula, 582, 200, 0, 1 + .22 * sen(s * 8)); ver(pilula, t < .43 ? 1 : 0);
        monstros.forEach((o, i) => { const mx = monstroX(t, i), morto = t > pega[i].t; pos(o.m, mx + 3 * sen(s * 40) * (vira ? 1 : 0), 204 + 5 * sen(s * 9 + i)); ver(o.m, morto ? 0 : 1); ver(o.bravo, vira ? 0 : 1); ver(o.medo, vira ? 1 : 0); });
        notas.forEach((n, i) => { const c = pega[i], u = ir(t, c.t, c.t + .1, "sai2"); n.setAttribute("transform", `translate(${fmt(c.x)} ${fmt(158 - 34 * u)})`); ver(n, u > 0 ? (1 - u) * 3 : 0); }); dizer(ir(t, .45, .5, "passa") * (1 - ir(t, .6, .64)), 4 * sen(s * 9)); const w = ir(t, .43, .54, "sai2"); pos(onda, 566, 200, 0, 20 + 300 * w); ver(onda, w > 0 ? 1 - w : 0);
      };
    }
  };

  cenasVivas.golaco = {
    nome: "Golaço", nicho, busca: "futebol gol falta goleiro bola chute esporte", duracao: 7000, parada: .72,
    textos: ["GOOOL!"],
    montar(g, [gol]) {
      tr(g, "M14 350H626", VERDE, { duplo: true }); let mato = ""; for (let x = 30; x < 620; x += 43) mato += `M${x} 350l-4 -9M${x + 5} 350v-11`; tr(g, mato, VERDE, { "stroke-width": 2 });
      const rede = grupo(g), malha = tr(rede, "", CINZA, { reto: true, "stroke-width": 1.7 }); tr(g, "M376 350V144H610V350", BRANCO, { "stroke-width": 6, duplo: true });
      const goleiro = grupo(g), gk = ator(goleiro, { vista: "frente", cor: LARANJA, chave: "goleiro", escala: .74 }), quem = ator(g, { chave: "craque", escala: .88 }), camisa = parte(tr(quem.L.roupa, "", VERDE, { fill: FUNDO }), "camisa"); g.insertBefore(goleiro, quem.g);
      const rastro = Array.from({ length: 9 }, () => cheio(g, bola(9), SUAVE, { "stroke-width": 1.8 })), bolaF = grupo(g); cheio(bolaF, bola(15), BRANCO, { "stroke-width": 3.4 }); tr(bolaF, "M0 -6L6 -1L3 6H-4L-6 -1ZM0 -6V-14M6 -1L13 -4M3 6L8 12M-4 6L-8 12M-6 -1L-13 -4", BRANCO, { "stroke-width": 2, amplitude: .4 }); const dizer = letreiro(g, 200, 92, gol, 62), festa = confetes(g, 34, 77), pe2 = raios(g, 7, 16, 30);
      const caminho2 = u => { const v = 1 - u, a = [198, 334], b = [330, 20], c = [570, 180]; return [v * v * a[0] + 2 * v * u * b[0] + u * u * c[0], v * v * a[1] + 2 * v * u * b[1] + u * u * c[1]]; };
      return (t, s) => {
        const u = ir(t, .3, .48, "sai2"), depois = t - .48, estufa = depois > 0 ? 30 * Math.exp(-6 * depois) * (1 - Math.exp(-90 * depois)) * cos(depois * 20) : 0; const cai = ir(t, .52, .66, "entra2"), p = caminho2(u); if (cai > 0) { p[1] += 154 * cai - 16 * Math.abs(sen((t - .66) * 60)) * Math.exp(-22 * (t - .66)) * (t > .66); p[0] += -14 * cai; }
        let d = ""; const pt = (x, y) => { const w = Math.exp(-((x - 570) ** 2 + (y - 180) ** 2) / 3600); return kitCenas.torto([x + estufa * w, y - estufa * .7 * w], 3); }; for (let i = 0; i <= 11; i++) d += linhas(Array.from({ length: 9 }, (_, k) => pt(380 + i * 20.4, 148 + k * 25))); for (let k = 0; k <= 8; k++) d += linhas(Array.from({ length: 12 }, (_, i) => pt(380 + i * 20.4, 148 + k * 25))); malha.setAttribute("d", d);
        pos(bolaF, p[0], p[1], 900 * u + 130 * cai, 1 - .28 * u); rastro.forEach((r, k) => { const q = u - .035 * (k + 1), a = caminho2(Math.max(0, q)); pos(r, a[0], a[1], 0, 1 - .08 * k); ver(r, q > 0 ? (.6 - .06 * k) * (1 - ir(t, .43, .5)) : 0); }); pos(pe2, 192, 332, 0, 1 + ir(t, .3, .36)); ver(pe2, t > .3 ? 1 - ir(t, .3, .37) : 0);
        const mg = ir(t, .34, .47, "sai2"), chao = ir(t, .47, .56, "entra2"); pos(goleiro, 520 - 6 * mg + 14 * sen(s * 4) * (1 - ir(t, .27, .35)), 350 - 58 * mg * (1 - chao) - 12 * chao, -62 * mg - 22 * chao); gk({ ...emPe(mistura([-34, -106], [-10, -194], mg), mistura([34, -106], [16, -195], mg), { boca: mg > .5 ? "o" : "reto", quadril: [0, -76 - 6 * mg] }), pernas: pes(-18, 18), bracos: [mao(mistura([-38, -104], [-14, -192], mg)), mao(mistura([38, -104], [16, -192], mg), -1)] }, 0, 0);
        const corre = ir(t, .05, .27, "lin"), chute = trilha([[.24, 0], [.285, -1], [.315, 1.2, "entra2"], [.4, .3], [.46, 0]])(t), f = ir(t, .54, .59); let pose;
        if (corre < 1 && corre > 0) pose = acoes.correr.pose(frac(s * 1.7)); else pose = { ...emPe(mistura([18, -92], [38, -192], f), mistura([-22, -96], [-34, -192], f), { boca: f > .3 ? "aberto" : "esforco", tronco: -.16 * chute * (1 - f) }), pernas: [{ tornozelo: [10 + 40 * chute, -4 - 26 * Math.abs(chute)], theta: -.4 * chute }, { tornozelo: [-6, -4] }] };
        const j = quem(pose, 34 + 118 * corre, CHAO - 24 * f * Math.abs(sen(s * 5)) * (1 - ir(t, .9, .94))), a = soma(j.quadril, [0, -6]), n = j.pescoco; tracar(camisa, `M${p1(soma(n, [-11, 6]))}L${p1(soma(n, [11, 6]))}L${p1(soma(a, [13, 0]))}L${p1(soma(a, [-13, 0]))}Z`); dizer(ir(t, .54, .62, "passa") * (1 + .05 * sen(s * 11)), -7); festa(300, 170, (t - .52) * 7, 2);
      };
    }
  };

  cenasVivas.bau_lendario = {
    nome: "Baú lendário", nicho, busca: "loot caixa recompensa prêmio cartas raro sorteio", duracao: 9000, parada: .86,
    textos: ["comum", "raro", "lendário"],
    montar(g, nomes) {
      chaoReto(g, 150, 490, 366); const luz = grupo(g); [-52, -30, -10, 10, 30, 52].forEach(a => el("path", { d: `M0 0L${fmt(420 * sen((a - 6) * GRAU))} ${fmt(-420 * cos((a - 6) * GRAU))}L${fmt(420 * sen((a + 6) * GRAU))} ${fmt(-420 * cos((a + 6) * GRAU))}Z`, fill: AMARELO, opacity: .13 }, luz));
      const bau = grupo(g), tampaT = grupo(bau); cheio(tampaT, "M-92 0V-20Q-90 -62 -46 -62H46Q90 -62 92 -20V0Z", LARANJA, { duplo: true, "stroke-width": 3.8 }); tr(tampaT, "M-58 -60V0M58 -60V0", AMARELO, { "stroke-width": 4 }); cheio(bau, "M-92 0H92V76H-92Z", LARANJA, { duplo: true, "stroke-width": 3.8 }); tr(bau, "M-58 0V76M58 0V76M-92 38H-20M20 38H92", AMARELO); cheio(bau, "M-18 -12H18V20Q0 34 -18 20ZM0 0V9", AMARELO, { duplo: true });
      const cartas = nomes.map((n, i) => { const c = grupo(g), cor = [SUAVE, AZUL, AMARELO][i], verso = grupo(c), frente = grupo(c); cheio(verso, retangulo(-50, -72, 100, 144, 12), LARANJA, { duplo: true }); texto(verso, 0, 18, "?", 54, LARANJA); cheio(frente, retangulo(-50, -72, 100, 144, 12), cor, { duplo: true, "stroke-width": 4 }); icone(frente, 0, -12, ["chave", "foguete", "trofeu"][i], 66, cor); texto(frente, 0, 55, n, 21, cor); return { c, verso, frente, i }; }); const aura = raios(g, 16, 92, 116); g.insertBefore(aura, cartas[0].c); const festa = confetes(g, 34, 63, [AMARELO, LARANJA]), solta = [-1, 1].flatMap(k => [0, 1].map(i => tr(g, `M${320 + k * (108 + 12 * i)} ${258 + 34 * i}l${k * 18} -7`, AMARELO)));
      return (t, s) => {
        const tremeu = Math.max(janela(t, .06, .07, .11, .13), janela(t, .16, .17, .22, .24), janela(t, .27, .28, .35, .36) * 1.7), abre = ir(t, .36, .42, "passa"), a = limitar(abre, 0, 1); pos(bau, 320 + 5 * tremeu * sen(s * 62), 288 - 7 * tremeu * Math.abs(sen(s * 27)), 3 * tremeu * sen(s * 44), 1 + .06 * sen(Math.PI * a)); pos(tampaT, 0, -46 * a, -4 * a, 1, 1 - .5 * a); solta.forEach(l => ver(l, tremeu));
        pos(luz, 320, 286, 3 * sen(s)); ver(luz, a * (.75 + .25 * sen(s * 9))); festa(320, 230, (t - .37) * 9, 2);
        cartas.forEach(o => { const v = ir(t, .4 + .06 * o.i, .54 + .06 * o.i, "sai"), vira = ir(t, .6 + .075 * o.i, .67 + .075 * o.i), c = cos(Math.PI * vira), x = [150, 490, 320][o.i], y = [150, 150, 112][o.i], destaque2 = o.i === 2 ? ir(t, .8, .86, "passa") : 0; pos(o.c, mistura(320, x, v), mistura(280, y, v) - 40 * sen(Math.PI * v) + 5 * sen(s * 2.4 + o.i) * v, 360 * (1 - v) + [-7, 7, 0][o.i] * v, Math.max(.02, Math.abs(c)) * (.3 + .7 * v + .16 * destaque2), .3 + .7 * v + .16 * destaque2); ver(o.c, v * 6); ver(o.verso, c > 0 ? 1 : 0); ver(o.frente, c > 0 ? 0 : 1); }); const w = ir(t, .8, .86); pos(aura, 320, 112, s * 20); ver(aura, w * (.65 + .35 * sen(s * 6)));
      };
    }
  };

  cenasVivas.duelo = {
    nome: "Duelo final", nicho, busca: "luta 1 contra 1 x1 soco nocaute versus combate", duracao: 8500, parada: .86,
    textos: ["você", "rival", "K.O.!"],
    montar(g, [voce, rival, ko]) {
      chaoReto(g); const vidas = [[24, VERDE, voce, "start", 24], [356, LARANJA, rival, "end", 616]].map(([x, c, n, anc, tx]) => { const f = el("rect", { x: x + 3, y: 25, width: 254, height: 17, fill: c, rx: 4 }, g); tr(g, retangulo(x, 22, 260, 23, 7), BRANCO); texto(g, tx, 72, n, 24, c, anc); return f; }); const vs = letreiro(g, 320, 210, "VS", 70, AMARELO);
      const a = ator(g, { cor: VERDE, chave: "lutadorA", escala: .98 }), caixaB = grupo(g), b = ator(caixaB, { cor: LARANJA, virado: true, chave: "lutadorB", escala: .98 }); const faixas = [a, b].map((o, i) => { tr(o.cabeca, "M-21 -9Q0 -14 21 -9", i ? AMARELO : VERMELHO, { "stroke-width": 6 }); return tr(o.cabeca, "M-21 -9Q-36 -14 -48 -4M-21 -8Q-34 -2 -44 8", i ? AMARELO : VERMELHO, { "stroke-width": 3.6 }); });
      const hits = [[.2, 344, 214], [.34, 292, 222], [.47, 330, 262], [.62, 360, 200]].map(([q, x, y]) => [raios(g, 9, 16, 42), q, x, y]), dizer = letreiro(g, 462, 168, ko, 88, VERMELHO), estrelas = [0, 1, 2, 3].map(() => { const e = grupo(g); icone(e, 0, 0, "estrela", 23, AMARELO); return e; }), poeira = raios(g, 9, 26, 54, SUAVE);
      const guarda = (r, e = {}) => ({ quadril: [0, -74 + 3 * r], tronco: .1, cabeca: 0, boca: "esforco", bracos: [mao([38, -120 + 3 * r]), mao([28, -128 - 3 * r])], pernas: pes(-20, 22), ...e });
      return (t, s) => {
        const r = sen(s * 9), k = q => janela(t, q - .025, q, q + .012, q + .05), g1 = k(.2), g2 = k(.34), g3 = k(.47), g4 = k(.62), carrega = janela(t, .53, .58, .595, .61), venceu = ir(t, .76, .8); vs(ir(t, .02, .06, "passa") * (1 - ir(t, .1, .13)), -5);
        const xa = trilha([[0, 40], [.1, 214], [.16, 222], [.2, 262], [.27, 240], [.34, 222], [.42, 226], [.47, 256], [.56, 236], [.62, 296], [.72, 296], [1, 296]])(t), xb = trilha([[0, 600], [.1, 424], [.2, 398], [.23, 424], [.3, 400], [.34, 368], [.41, 396], [.47, 394], [.5, 420], [.61, 398], [1, 398]])(t);
        let pa = guarda(r, { quadril: [9 * (g1 + g4) - 9 * g2, -74 + 3 * r + 18 * carrega], tronco: .1 + .24 * g1 - .4 * g2 + .16 * carrega - .1 * g4, bracos: [mao(mistura(mistura([38, -120], [66, -138], g1), [36, -196], g4)), mao([26 - 16 * carrega, -126 + 40 * carrega])] }); if (g3 > .02) pa = { ...pa, tronco: .1 - .44 * g3, pernas: [{ tornozelo: [22 + 48 * g3, -4 - 62 * g3], theta: -.6 * g3 }, { tornozelo: [-16, -4] }] }; if (venceu > 0) pa = emPe(mistura(pa.bracos[0].alvo, [30, -198], venceu), mistura(pa.bracos[1].alvo, [-26, -100], venceu), { quadril: mistura(pa.quadril, [0, -82], venceu), tronco: pa.tronco * (1 - venceu), pernas: pes(mistura(-20, -13, venceu), mistura(22, 13, venceu)), boca: "aberto" });
        a(pa, xa, CHAO - 26 * g4 - 14 * venceu * Math.abs(sen(s * 5)) * (1 - ir(t, .9, .94))); const leva = Math.max(g1, g3), voo = ir(t, .625, .74, "lin"), larga = Math.min(1, voo * 6); const pb = guarda(-r, { quadril: [9 * g2, -74 - 3 * r], tronco: .1 - .42 * leva + .24 * g2, cabeca: -.3 * leva, boca: voo > 0 ? "o" : "esforco", bracos: [mao(mistura(mistura([38, -120], [66, -136], g2), [48, -170], larga)), mao(mistura([28, -128], [-30, -176], larga))] });
        b(pb, 0, 0); const quica = t > .74 ? 14 * Math.exp(-26 * (t - .74)) * Math.abs(sen((t - .74) * 70)) : 0; pos(caixaB, xb + 34 * voo, CHAO - (voo > 0 ? 4 * 108 * voo * (1 - voo) + 16 * voo : 0) - quica, 90 * EASE.sai2(voo));
        const dano = [ir(t, .34, .37) * .3, ir(t, .2, .23) * .28 + ir(t, .47, .5) * .3 + ir(t, .62, .67) * .42]; vidas.forEach((f, i) => { const w = 254 * (1 - dano[i]); f.setAttribute("width", fmt(Math.max(0, w))); f.setAttribute("x", fmt(i ? 359 : 27 + 254 - w)); }); hits.forEach(([h, q, x, y], i) => { const u = ir(t, q, q + .05, "sai2"); pos(h, x, y, 25 * i, .6 + u * (i === 3 ? 1.7 : 1)); ver(h, u > 0 ? 1 - u : 0); });
        faixas.forEach((f, i) => f.setAttribute("transform", `rotate(${fmt(9 * sen(s * 7 + i))} -21 -9)`)); dizer(ir(t, .74, .79, "passa") * (1 + .03 * sen(s * 12)), -6); estrelas.forEach((e, i) => { const q = s * 4 + T * i / 4; pos(e, 572 + 32 * cos(q), 292 + 10 * sen(q)); ver(e, ir(t, .77, .8)); }); const w = ir(t, .74, .82, "sai2"); pos(poeira, 510, 346, 0, .7 + w, .4 + .2 * w); ver(poeira, w > 0 ? 1 - w : 0);
      };
    }
  };
})();
