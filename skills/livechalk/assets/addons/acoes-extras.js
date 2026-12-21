// Complemento do motor de bonecos, depois de acoes e CENAS.
;(() => {
  const mao = (alvo, lado = 1) => ({ alvo, lado });
  const pe = (x, y = -4, theta = 0) => ({ tornozelo: [x, y], theta });
  const base = (a = -15, b = 15) => [pe(a), pe(b)];
  const mover = (no, ponto, graus = 0) =>
    no.setAttribute("transform", `translate(${p1(ponto)}) rotate(${graus})`);
  const fino = { "stroke-width": 2.1 };
  const movel = (pai, cor, nome) => parte(caminho(pai, "", cor), nome);

  // Trabalho e dia a dia
  const aceno = trilha([[0, [9, 60]], [.2, [48, 6]], [.32, [25, -40]],
    [.45, [53, -25]], [.58, [25, -40]], [.71, [53, -25]], [.82, [49, 8]], [1, [9, 60]]]);
  acoes.acenar = {
    nome: "Acenar", busca: "oi tchau despedida cumprimento", duracao: 2400,
    parada: .32, vista: "frente", caixa: [-65, -206, 160, 218],
    pose(t) {
      t = frac(t);
      const s = Math.sin(Math.PI * t) ** 2, q = [3 * s, -83], tr = -.045 * s;
      return {
        quadril: q, tronco: tr, cabeca: -.09 * s, boca: "sorriso",
        bracos: [mao([-23, -73]), mao(soma(ombroDe(q, tr, 1), aceno(t)))], pernas: base()
      };
    }
  };

  acoes.digitar = {
    nome: "Digitar", busca: "trabalho computador teclado mesa escritório", duracao: 2100,
    parada: .25, vista: "lado", caixa: [-51, -173, 180, 185], cena: "digitar",
    pose(t) {
      const a = TAU * frac(t), foco = Math.cos(a), tecla = Math.sin(5 * a);
      return {
        quadril: [0, -49], tronco: .17 + .04 * foco, cabeca: .1 + .15 * foco, boca: "reto",
        bracos: [mao([41 + 4 * foco, -79 - 5 * tecla]), mao([57 - 4 * foco, -79 + 5 * tecla])],
        pernas: [pe(35), pe(47)], cena: { cursor: .55 + .45 * Math.cos(3 * a) }
      };
    }
  };
  CENAS.digitar = (L, cor, realce) => {
    caminho(L.fundo, "M-28 -96L-25 -46H13M-19 -46L-22 0M8 -46L12 0", cor, fino);
    caminho(L.fundo, "M28 -68H111M102 -68L105 0M69 -68L67 0", cor);
    caminho(L.fundo, "M33 -70L36 -74H64L67 -70M41 -74V-70M50 -74V-70M59 -74V-70", realce, fino);
    caminho(L.fundo, "M74 -81L69 -132H93L98 -81ZM87 -80V-69M77 -69H96", realce);
    caminho(L.fundo, "M76 -120H88M77 -111H84", cor, fino);
    const cursor = caminho(L.fundo, "M79 -102V-95", cor, fino);
    return c => cursor.setAttribute("opacity", c.cursor);
  };

  const atender = trilha([[0, 0], [.08, 0], [.29, 1], [.79, 1], [.98, 0], [1, 0]]);
  acoes.telefonar = {
    nome: "Telefonar", busca: "celular ouvido ligação conversar atendimento", duracao: 4100,
    parada: .52, vista: "frente", caixa: [-86, -207, 175, 219], cena: "telefonar",
    pose(t) {
      t = frac(t);
      const u = atender(t), fala = Math.sin(TAU * 6 * t) * u;
      const q = [2 * u, -83], cab = .12 * u + .045 * fala;
      const ouvido = soma(cabecaDe(q, 0, cab), [23, 6]);
      const alvo = mistura([26, -77], ouvido, u);
      alvo[0] += 28 * Math.sin(Math.PI * u);
      return {
        quadril: q, tronco: 0, cabeca: cab, boca: fala > .2 ? "aberto" : "sorriso",
        bracos: [mao([-22 - 23 * u, -74 - 34 * u - 8 * fala]), mao(alvo)],
        pernas: base(), cena: { u, fala }
      };
    }
  };
  CENAS.telefonar = (L, cor, realce) => {
    const aparelho = el("g", {}, L.frente);
    caminho(aparelho, retangulo(-7, -16, 14, 29, 3), realce, { fill: FUNDO });
    caminho(aparelho, "M-2 -11H2M0 8h.3", cor, fino);
    const som = caminho(aparelho, "M13 -10Q18 -6 13 -2M18 -14Q27 -6 18 2", realce, fino);
    return (c, j) => {
      mover(aparelho, j.bracos[1].mao, 22 - 30 * c.u);
      som.setAttribute("opacity", c.u * .5 + .5 * c.fala);
    };
  };

  const alavanca = trilha([[0, -.65], [.16, -.65], [.43, .52], [.68, .52], [.94, -.65], [1, -.65]]);
  acoes.operar_maquina = {
    nome: "Operar máquina", busca: "indústria painel alavanca controle fábrica", duracao: 3100,
    parada: .48, vista: "lado", caixa: [-48, -208, 176, 220], cena: "operar_maquina",
    pose(t) {
      const a = alavanca(frac(t)), tr = .19 + .22 * a;
      return {
        quadril: [5 * a, -81], tronco: tr, cabeca: .08 - tr * .5, boca: "reto",
        bracos: [mao(soma([54, -89], vezes(direcao(a), 35))), mao([46, -89])],
        pernas: base(-16, 16), cena: { a }
      };
    }
  };
  CENAS.operar_maquina = (L, cor, realce) => {
    caminho(L.fundo, "M46 0V-89H109V0ZM77 -89V-144H108V-89M54 -68H101M54 -59H81", cor, fino);
    caminho(L.fundo, "M83 -118Q92 -137 102 -118M84 -99H89M96 -99H101", realce);
    const ponteiro = caminho(L.fundo, "M0 0V-10", realce, fino);
    const haste = movel(L.frente, realce, "alavanca");
    const pega = caminho(L.frente, circulo(5), realce, { fill: FUNDO });
    return (c, j) => {
      const m = j.bracos[0].mao;
      tracar(haste, "M54 -89L" + p1(m));
      mover(pega, m);
      mover(ponteiro, [92, -114], c.a * 65);
    };
  };

  const indicar = trilha([[0, [23, -75]], [.21, [63, -136]], [.36, [63, -136]],
    [.54, [69, -151]], [.77, [69, -151]], [.91, [54, -110]], [1, [23, -75]]]);
  acoes.apontar_quadro = {
    nome: "Apontar para o quadro", busca: "aula gráfico apresentar professor explicar", duracao: 3400,
    parada: .6, vista: "frente", caixa: [-57, -211, 213, 223], cena: "apontar_quadro",
    pose(t) {
      t = frac(t);
      const u = Math.sin(Math.PI * t) ** 2;
      return {
        quadril: [4 * u, -83], tronco: .06 * u, cabeca: .11 * u, boca: u > .5 ? "aberto" : "sorriso",
        bracos: [mao([-23 + 9 * u, -73 - 15 * u]), mao(indicar(t))],
        pernas: base(), cena: { u }
      };
    }
  };
  CENAS.apontar_quadro = (L, cor, realce) => {
    caminho(L.fundo, retangulo(56, -185, 82, 81, 3), cor, fino);
    caminho(L.fundo, "M51 -101H143M84 -168H126M84 -122H127", cor, fino);
    caminho(L.fundo, "M85 -132L95 -143L105 -138L123 -158M113 -157L124 -159L123 -149", realce);
    const ponta = movel(L.frente, realce, "indicador");
    return (c, j) => {
      const m = j.bracos[1].mao;
      tracar(ponta, `M${p1(m)}L${p1(soma(m, [6 + 5 * c.u, 7 - 9 * c.u]))}`);
    };
  };

  // A escada recua dois degraus por ciclo. Durante o apoio o pé acompanha
  // exatamente a translação do piso, inclusive na vertical.
  const subida = curva([[.5, [-20, -4], [0, 0]], [.66, [-24, -29]],
    [.83, [1, -39]], [1, [16, -20], [0, 0]]]);
  function passo(p) {
    p = frac(p);
    if (p <= .5) return pe(16 - 72 * p, -20 + 32 * p);
    const [x, y] = subida(p);
    return pe(x, y, .34 * Math.sin(TAU * (p - .5)));
  }
  acoes.subir_escadas = {
    nome: "Subir escadas", busca: "degraus escadaria subida passos", duracao: 1640,
    parada: .31, vista: "lado", caixa: [-124, -221, 253, 288], cena: "subir_escadas",
    pose(t) {
      t = frac(t);
      const a = TAU * t, pernas = [passo(t), passo(t + .5)];
      const y = quadrilAltura(-85 + 6 * Math.cos(2 * a), 0, pernas.map(l => l.tornozelo), false);
      return {
        quadril: [0, y], tronco: .18 + .04 * Math.cos(2 * a), cabeca: -.06, boca: "sorriso",
        bracos: [-1, 1].map(s => ({ a1: s * .51 * Math.cos(a) - .15, a2: 1.1 })),
        pernas, cena: { t }
      };
    }
  };
  CENAS.subir_escadas = (L, cor, realce) => {
    const pisos = Array.from({ length: 9 }, () => caminho(L.chao, "M0 16V0H36", realce));
    return c => pisos.forEach((no, i) => {
      const k = i - 3 - 2 * c.t;
      mover(no, [4 + 36 * k, -16 - 16 * k]);
      no.setAttribute("opacity", limitar(2.6 - Math.abs(k + .5), 0, 1));
    });
  };

  const impulso = curva([[0, 0], [.18, 19, 0], [.29, 0, 0], [.71, 0, 0], [.8, 17, 0], [1, 0]]);
  const balanco = trilha([[0, 0], [.18, -.9], [.35, 1.25, "sai2"], [.62, 1], [.8, -.6], [1, 0]]);
  acoes.saltar = {
    nome: "Saltar obstáculo", busca: "pular barreira salto atletismo", duracao: 1800,
    parada: .5, vista: "lado", caixa: [-128, -274, 256, 286], cena: "saltar",
    pose(t) {
      t = frac(t);
      const u = limitar((t - .29) / .42, 0, 1), h = 4 * u * (1 - u);
      const dobra = impulso(t), giro = balanco(t);
      return {
        quadril: [0, -82 + dobra - 60 * h], tronco: .09 + .018 * dobra, cabeca: -.08,
        boca: dobra > 8 ? "esforco" : "sorriso",
        bracos: [{ a1: giro, a2: .65 }, { a1: giro - .38, a2: .47 }],
        pernas: [pe(8 + 17 * h, -4 - 79 * h, -.2 * h), pe(-9 - 21 * h, -4 - 85 * h, .9 * h)],
        cena: { x: 208 * (1 - 2 * t) }
      };
    }
  };
  CENAS.saltar = (L, cor, realce) => {
    const barra = el("g", {}, L.fundo);
    caminho(barra, "M-14 0H13M0 -1V-32", cor);
    caminho(barra, "M-13 -32H13V-40H-13ZM-7 -33L-3 -39M3 -33L7 -39", realce, fino);
    return c => {
      mover(barra, [limitar(c.x, -104, 104), 0]);
      barra.setAttribute("opacity", limitar((104 - Math.abs(c.x)) / 29, 0, 1));
    };
  };

  // Centro da pedivela em (10, -36). O apoio do pé fica sobre o pedal.
  acoes.pedalar = {
    nome: "Pedalar", busca: "bicicleta bike ciclismo passeio", duracao: 1250,
    parada: .08, vista: "lado", caixa: [-98, -213, 221, 227], cena: "pedalar",
    pose(t) {
      const a = TAU * frac(t);
      return {
        quadril: [0, -96 + Math.sin(2 * a)], tronco: .52 + .035 * Math.cos(2 * a),
        cabeca: -.49, boca: "sorriso", bracos: [mao([61, -103]), mao([72, -106])],
        pernas: [1, -1].map(s => pe(6 + s * 19 * Math.cos(a), -40 + s * 19 * Math.sin(a))),
        cena: { a }
      };
    }
  };
  CENAS.pedalar = (L, cor, realce) => {
    const rodas = [-50, 77].map(x => {
      const roda = el("g", { transform: `translate(${x} -34)` }, L.fundo);
      caminho(roda, circulo(34), cor);
      return caminho(roda, "M-32 0H32M0 -32V32M-23 -23L23 23M-23 23L23 -23", cor,
        { opacity: .35, "stroke-width": 1.6 });
    });
    caminho(L.fundo, "M-50 -34L3 -75L55 -76L10 -36ZM10 -36L0 -91M77 -34L50 -98L72 -106", realce);
    caminho(L.fundo, "M-12 -92H10M61 -103L72 -106", cor);
    const manivela = movel(L.fundo, realce, "pedivela");
    return (c, j) => {
      rodas.forEach(no => mover(no, [0, 0], c.a / GRAU * 2));
      const [a, b] = j.pernas.map(l => soma(l.tornozelo, [4, 4]));
      tracar(manivela, `M${p1(a)}L${p1(b)}m-7 0h14M${p1(a)}m-7 0h14`);
    };
  };

  acoes.nadar = {
    nome: "Nadar", busca: "natação crawl piscina água braçadas ondas", duracao: 1750,
    parada: .23, vista: "lado", caixa: [-115, -130, 261, 170], cena: "nadar",
    pose(t) {
      const a = TAU * frac(t);
      return {
        quadril: [0, -44 + 2 * Math.cos(2 * a)], tronco: 1.5, cabeca: -.62 + .12 * Math.sin(a),
        boca: "o", bracos: [a, a + Math.PI].map(f => ({
          a1: Math.PI / 2 - f + .32 * Math.sin(f), a2: -.24 - .85 * Math.sin(f) ** 2
        })),
        pernas: [-1, 1].map(s => pe(-77, -43 + 12 * s * Math.sin(3 * a), -1.48)),
        cena: { a }
      };
    }
  };
  CENAS.nadar = (L, cor, realce) => {
    const ondas = [L.fundo, L.frente].map((pai, i) => movel(pai, realce, "onda" + i));
    return c => ondas.forEach((no, i) => {
      const y = -42 + 25 * i, x = -92 + 6 * Math.cos(c.a + i);
      let d = `M${x} ${y}`;
      for (let k = 0; k < 10; k++) d += `q11 ${(k % 2 ? 9 : -9)} 22 0`;
      tracar(no, d);
    });
  };

  acoes.dancar = {
    nome: "Dançar", busca: "dança festa música ritmo", duracao: 1860,
    parada: .25, vista: "frente", caixa: [-113, -225, 226, 237], cena: "dancar",
    pose(t) {
      const a = TAU * frac(t), s = Math.sin(a), pulso = Math.cos(2 * a);
      return {
        quadril: [11 * s, -76 + 5 * pulso], tronco: -.18 * s, cabeca: .29 * s, boca: "aberto",
        bracos: [-1, 1].map(k => ({ a1: k * (1.25 + .68 * k * s), a2: k * (1.12 - .27 * pulso) })),
        pernas: [-1, 1].map(k => pe(22 * k, -4 - 16 * Math.max(0, -k * s) ** 2)),
        cena: { s }
      };
    }
  };
  CENAS.dancar = (L, cor, realce) => {
    const notas = [-1, 1].map(() => caminho(L.fundo,
      "M0 0Q-11 -3 -10 5Q-8 10 0 5V-14Q9 -12 8 -6", realce, fino));
    return c => notas.forEach((no, i) => mover(no, i ? [90, -169 + 8 * c.s] : [-88, -131 - 9 * c.s], 14));
  };

  const empurrao = trilha([[0, 0], [.15, 0], [.47, .6, "io2"], [.57, .6], [.82, 1], [1, 1]]);
  acoes.empurrar_caixa = {
    nome: "Empurrar caixa", busca: "carga força mudança transporte", duracao: 2800,
    parada: .34, vista: "lado", caixa: [-83, -198, 245, 218], cena: "empurrar_caixa",
    pose(t) {
      t = frac(t);
      // A câmera acompanha a carga. Um pé avança enquanto o outro sustenta o peso.
      const u = empurrao(t), forca = Math.sin(TAU * u) ** 2;
      const x = 68 + 9 * forca;
      const passo = (fase, inicio) => {
        const v = limitar(fase, 0, 1);
        return pe(inicio + 44 * (EASE.io2(v) - u), -4 - 11 * Math.sin(Math.PI * v));
      };
      const pernas = [passo(2 * u, -22), passo(2 * u - 1, 2)];
      const y = quadrilAltura(-74 + 4 * forca, 0, pernas.map(l => l.tornozelo), false);
      return {
        quadril: [0, y], tronco: .42 + .16 * forca, cabeca: -.36, boca: "esforco",
        bracos: [mao([x, -92]), mao([x, -106])], pernas, cena: { u }
      };
    }
  };
  CENAS.empurrar_caixa = (L, cor, realce) => {
    const caixa = el("g", {}, L.frente);
    caminho(caixa, "M0 0V-113H73V0ZM0 -80H73", realce);
    caminho(caixa, "M29 -113V-95L37 -99L45 -95V-113M24 -23V-51L17 -43M24 -51L31 -43M43 -23V-51L36 -43M43 -51L50 -43M16 -17H51", cor, fino);
    const chao = movel(L.chao, cor, "chaoCaixa");
    return (c, j) => {
      mover(caixa, [j.bracos[0].mao[0], 0]);
      tracar(chao, marcasChao(c.u, 44, 22));
    };
  };

  const desequilibrio = curva([[0, 0], [.19, .07], [.41, 1, 0], [.59, .63], [.76, .2], [1, 0]]);
  const recuperar = trilha([[0, [13, -4]], [.25, [13, -4]], [.44, [9, -33]],
    [.57, [44, -24]], [.66, [48, -4]], [.8, [48, -4]], [.9, [31, -22]], [1, [13, -4]]]);
  acoes.tropecar = {
    nome: "Tropeçar", busca: "tropeço pedra equilíbrio susto quase cair", duracao: 2300,
    parada: .41, vista: "lado", caixa: [-55, -207, 213, 219], cena: "tropecar",
    pose(t) {
      t = frac(t);
      const u = desequilibrio(t), x = 23 * u, pernas = [{ tornozelo: recuperar(t) }, pe(-12)];
      return {
        quadril: [x, quadrilAltura(-80 + 19 * u, x, pernas.map(l => l.tornozelo), false)],
        tronco: .09 + .99 * u, cabeca: -.4 * u, boca: u > .34 ? "o" : "sorriso",
        bracos: [{ a1: .1 + 1.19 * u, a2: .35 }, { a1: -.22 - 1.46 * u, a2: .23 }],
        pernas, cena: { u }
      };
    }
  };
  CENAS.tropecar = (L, cor, realce) => {
    caminho(L.chao, "M25 0Q26 -16 34 -13L42 0Z", realce);
    const susto = caminho(L.frente, "M9 -23L13 -33M21 -16L31 -22M26 -5H36", realce, fino);
    return (c, j) => {
      mover(susto, j.cabeca);
      susto.setAttribute("opacity", c.u);
    };
  };

  // Duplas em perfis opostos. Cada pessoa usa coordenadas locais e o
  // segundo esqueleto é refletido em torno do ponto de encontro.
  const distancia = 116;
  function pessoa(alvo, inclinacao) {
    return {
      quadril: [0, -82], tronco: inclinacao, cabeca: -.4 * inclinacao, boca: "sorriso",
      bracos: [mao(alvo), mao([-10, -74])], pernas: base(13, -14)
    };
  }
  const cumprimento = trilha([[0, 0], [.08, 0], [.27, 1], [.73, 1], [.94, 0], [1, 0]]);
  const aperto = curva([[0, -107], [.27, -107, 0], [.38, -116], [.49, -103],
    [.6, -115], [.73, -107, 0], [1, -107]]);
  acoes.apertar_maos = {
    nome: "Apertar as mãos", busca: "dupla aperto cumprimento parceria acordo", duracao: 2650,
    parada: .38, vista: "lado", caixa: [-42, -205, 200, 217], cena: "apertar_maos",
    pose(t) {
      t = frac(t);
      const u = cumprimento(t), alvo = mistura([9, -73], [distancia / 2, aperto(t)], u);
      const parceiro = pessoa(alvo, .17 * u);
      return { ...pessoa(alvo, .2 * u), cena: { parceiro, distancia } };
    }
  };

  // Ida e devolução: quem solta só recolhe a mão após o outro segurar.
  const entrega = trilha([[0, 0], [.07, 0], [.28, .5], [.34, .5], [.51, 1],
    [.6, 1], [.76, .5], [.82, .5], [1, 0]]);
  acoes.entregar_objeto = {
    nome: "Entregar objeto", busca: "dupla envelope documento passar receber troca", duracao: 4400,
    parada: .3, vista: "lado", caixa: [-42, -205, 200, 217], cena: "entregar_objeto",
    pose(t) {
      const u = entrega(frac(t)), y = -99 - 15 * Math.sin(Math.PI * u);
      const envelope = [37 + 42 * u, y];
      function participante(v) {
        const soltar = Math.max(0, 2 * v - 1);
        const alvo = [22 + 42 * Math.min(.5, v), y];
        return pessoa(mistura(alvo, [9, -73], soltar), .17 * (1 - Math.abs(2 * v - 1)));
      }
      return { ...participante(u), cena: { parceiro: participante(1 - u), distancia, envelope } };
    }
  };

  function dupla(L, cor, realce) {
    const g = el("g", { transform: `translate(${distancia} 0) scale(-1 1)` }, L.fundo);
    const longe = el("g", { opacity: .42 }, g);
    const tronco = movel(g, realce, "parceiroTronco");
    const pernas = [g, longe].map((pai, i) => movel(pai, realce, "parceiroPerna" + i));
    const bracos = [g, longe].map((pai, i) => movel(pai, realce, "parceiroBraco" + i));
    const cab = el("g", {}, g);
    caminho(cab, circulo(OSSO.cabeca), realce, { fill: FUNDO });
    caminho(cab, "M9 -4.5l.4 .3", realce);
    caminho(cab, BOCAS.lado.sorriso, realce, fino);
    return c => {
      const j = resolver(c.parceiro, "lado");
      tracar(tronco, `M${p1(j.quadril)}L${p1(j.pescoco)}L${p1(j.queixo)}`);
      j.pernas.forEach((l, i) => tracar(pernas[i],
        membroMao(l.quadril, l.joelho, l.tornozelo, 1.1, -.9) + `L${p1(l.calcanhar)}L${p1(l.ponta)}`));
      j.bracos.forEach((b, i) => tracar(bracos[i], membroMao(b.ombro, b.cotovelo, b.mao, -1, .9)));
      mover(cab, j.cabeca, j.angCabeca / GRAU);
    };
  }
  CENAS.apertar_maos = dupla;
  CENAS.entregar_objeto = (L, cor, realce) => {
    const atualizar = dupla(L, cor, realce);
    const carta = el("g", {}, L.frente);
    caminho(carta, "M-15 -10H15V10H-15Z", cor, { fill: FUNDO, ...fino });
    caminho(carta, "M-14 -9L0 2L14 -9", cor, fino);
    return c => {
      atualizar(c);
      mover(carta, c.envelope);
    };
  };
})();
