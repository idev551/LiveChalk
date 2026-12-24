// ===== ADDON: CENAS DE NICHO (historinhas animadas por ramo) =====
// Roda depois dos outros addons. Cada cena ocupa 640 x 400 com escala 1 e fica centrada em x, y.
//
//   cenaViva(g, 700, 390, "hamburguer");
//   cenaViva(g, 700, 390, "ponte_ate_a_meta", 1.4, { textos: ["hoje", "100 alunos"] });
//
// Tudo é calculado a partir do tempo: a mesma fase dá sempre o mesmo desenho.
// Com "reduzir movimento" ligado, a cena fica parada na fase "parada".

const nichos = { consultoria: "Consultoria", trafego: "Tráfego e internet", cursos: "Cursos", jogos: "Jogos", restaurantes: "Restaurantes e lanches" };
const cenasVivas = {}, kitCenas = {};
let idCenaViva = 0;

// textos: troca os textos da cena, na ordem de cenasVivas[nome].textos ("" esconde um deles).
function cenaViva(g, x, y, nome, escala = 1, opcoes = {}) {
  const def = cenasVivas[nome];
  if (!def) throw new Error("cenaViva: não existe a cena " + nome);
  const grupo = el("g", { class: "cena-viva", "data-cena-viva": nome, "stroke-linejoin": "round",
    transform: `translate(${x} ${y}) scale(${escala}) translate(-320 -200)` }, g);
  const id = "cenaviva" + (++idCenaViva), raiz = el("g", {}, grupo);
  const atualizar = def.montar(raiz, def.textos.map((t, i) => opcoes.textos?.[i] ?? t), id);
  // Texto trocado por um mais comprido encolhe para caber no lugar do original.
  opcoes.textos?.forEach((novo, i) => {
    const f = Math.max((def.textos[i] ?? "").length, 7) / String(novo ?? "").length;
    if (f >= 1) return;
    for (const t of raiz.querySelectorAll("text")) if (t.textContent === String(novo))
      for (const n of [t, ...t.querySelectorAll("tspan")]) if (n.hasAttribute("font-size")) n.setAttribute("font-size", fmt(n.getAttribute("font-size") * f));
  });
  // Quem não fecha o ciclo sozinho apaga e recomeça.
  const some = def.ciclo ? null : trilha([[0, 0], [.025, 1], [.965, 1], [1, 0]]);
  function pose(tempo) {
    const t = frac(def.parada + tempo / def.duracao);
    if (some) raiz.setAttribute("opacity", fmt2(some(t)));
    atualizar(t, t * def.duracao / 1000);
  }
  function fmt2(v) { return Math.round(v * 100) / 100; }
  pose(0);
  const pai = g.closest(".peca"), carimbo = g.closest(".carimbo"), peca = pai && pecas.find(p => p.g === pai);
  if (peca || carimbo) {
    const cena = peca ? pai.closest(".cena") : cenas[carimbo.dataset.cena]?.g;
    atletas.set(grupo, { pose, peca, carimbo, cena, naTela: !observadorAtletas, pronto: carimbo ? performance.now() + 750 : 0 });
    observadorAtletas?.observe(grupo);
  }
  grupo.definir = t => pose((t - def.parada) * def.duracao);
  return grupo;
}

;(() => {
  const CHAO = 350, SUAVE = "#93a89b", AMARELO = "#fde68a", VERMELHO = "#f87171";
  const T = TAU, sen = Math.sin, cos = Math.cos;
  const grupo = (pai, extra = {}) => el("g", extra, pai);
  // Força do traço torto das cenas: 1 = quase régua. Valores próprios de cada peça crescem na mesma proporção.
  const TORTO = 2.1;
  const tr = (pai, d, cor = BRANCO, extra = {}) => risco(pai, d, cor, { "stroke-width": 3, ...extra, amplitude: (extra.amplitude ?? 1.3) * TORTO });
  const cheio = (pai, d, cor, extra = {}) => tr(pai, d, cor, { fill: FUNDO, ...extra });
  const pos = (no, x, y, giro = 0, sx = 1, sy = sx) =>
    no.setAttribute("transform", `translate(${fmt(x)} ${fmt(y)}) rotate(${fmt(giro)}) scale(${Math.round(sx * 1000) / 1000} ${Math.round(sy * 1000) / 1000})`);
  const ver = (no, o) => no.setAttribute("opacity", Math.round(limitar(o, 0, 1) * 100) / 100);
  // de 0 a 1 entre os instantes a e b
  const ir = (t, a, b, e = "io2") => EASE[e](limitar((t - a) / (b - a), 0, 1));
  const entre = (t, a, b) => t >= a && t < b;
  // aparece em a..b e some em c..d
  const janela = (t, a, b, c, d) => ir(t, a, b, "lin") * (1 - ir(t, c, d, "lin"));
  // risca a linha até u (0 a 1)
  function revelar(no, u) {
    no.setAttribute("stroke-dasharray", u >= 1 ? "none" : `${Math.max(.001, u).toFixed(3)} 2`);
    ver(no, u > .002 ? 1 : 0);
  }
  // Para linha que muda a cada quadro: entorta conforme o lugar da folha, então nunca treme.
  const torto = ([x, y], f = 3) => [x + f * (.7 * sen(y / 17 + x / 90) + .4 * sen(y / 7.3 + 2)), y + f * (.7 * sen(x / 19 + y / 80 + 1) + .4 * sen(x / 8.1))];
  const tortos = (pts, f = 3) => pts.flatMap((p, i) => i ? [1, 2, 3, 4, 5, 6].map(k => torto(mistura(pts[i - 1], p, k / 6), f)) : [torto(p, f)]);
  const bola = r => circulo(r);
  const linhas = pts => "M" + pts.map(p1).join("L");
  const escreve = (no, valor) => { if (no.textContent !== String(valor)) no.textContent = valor; };
  const milhar = n => String(Math.round(n)).replace(/\B(?=(\d{3})+$)/g, ".");
  // texto que muda durante a cena: sem o tremor letra a letra
  // O desalinho de cada posição é fixo: o número muda e a escrita continua torta sem tremer.
  const placar = (pai, x, y, frase, tam, cor, ancora) => { const t = texto(pai, x, y, frase, tam, cor, ancora, { reto: true }), v = tam * .045;
    t.setAttribute("rotate", "-5 4 -3 6 -6 3 -4 5 -2"); t.setAttribute("dy", [1, -1.9, 1.6, -1.2, 1.7, -2, 1.3, -1].map(k => fmt(k * v)).join(" ")); return t; };
  function recorte(pai, id, x, y, w, h) {
    const clip = el("clipPath", { id }, pai);
    el("rect", { x, y, width: w, height: h, rx: 6 }, clip);
    return grupo(pai, { "clip-path": `url(#${id})` });
  }

  // ----- boneco solto, que recebe qualquer pose do motor -----
  // Devolve f(pose, x, y): desenha com os pés em x, y e devolve as juntas; f.em(ponto) converte para a cena.
  function ator(pai, { escala = .85, cor = BRANCO, vista = "lado", virado = false, chave = "ator" } = {}) {
    const g = grupo(pai), L = {};
    for (const n of ["fundo", "longe", "corpo", "roupa", "rosto", "perto", "frente"]) L[n] = grupo(g, n === "longe" ? { opacity: .42 } : {});
    const frente = vista === "frente", lados = frente ? [L.perto, L.perto] : [L.perto, L.longe];
    const pernas = [0, 1].map(i => parte(caminho(frente ? L.corpo : i ? L.longe : L.corpo, "", cor), chave + "perna" + i));
    const bracos = lados.map((p, i) => parte(caminho(p, "", cor), chave + "braco" + i));
    const tronco = parte(caminho(L.corpo, "", cor), chave + "tronco");
    const cab = grupo(L.rosto);
    caminho(cab, circulo(OSSO.cabeca), cor, { fill: FUNDO, amplitude: 2.6 });
    caminho(cab, frente ? "M-7.5 -4.5l.4 .3M7 -4.2l.4 .3" : "M9 -4.5l.4 .3", cor, { "stroke-width": 3.4 });
    const boca = parte(caminho(cab, "", cor, { "stroke-width": 2.4 }), "boca");
    const lado = virado ? -1 : 1;
    let bocaAtual, ox = 0, oy = 0;
    function mostrar(p, x, y) {
      const j = resolver(p, vista);
      ox = x; oy = y;
      j.pernas.forEach((l, i) => tracar(pernas[i], membroMao(l.quadril, l.joelho, l.tornozelo, 1.1, -.9) + `L${p1(l.calcanhar)}L${p1(l.ponta)}`));
      j.bracos.forEach((b, i) => tracar(bracos[i], membroMao(b.ombro, b.cotovelo, b.mao, -1, .9)));
      tracar(tronco, colunaMao(j) + (frente ? `M${p1(j.ombros[0])}L${p1(j.ombros[1])}` : ""));
      pos(cab, j.cabeca[0], j.cabeca[1], j.angCabeca / GRAU);
      if (p.boca !== bocaAtual) { tracar(boca, BOCAS[vista][p.boca] || BOCAS[vista].sorriso); bocaAtual = p.boca; }
      pos(g, x, y, 0, lado * escala, escala);
      return j;
    }
    mostrar.g = g; mostrar.L = L; mostrar.cabeca = cab;
    mostrar.em = p => [ox + lado * escala * p[0], oy + escala * p[1]];
    // ponto da cena -> coordenadas do boneco, para mirar as mãos
    mostrar.de = p => [(p[0] - ox) / (lado * escala), (p[1] - oy) / escala];
    return mostrar;
  }
  const pes = (a = -13, b = 13) => [{ tornozelo: [a, -4] }, { tornozelo: [b, -4] }];
  const mao = (alvo, lado = 1) => ({ alvo, lado });
  // Braço subindo ou descendo: no meio do caminho a mão abre para fora, quase no alcance máximo,
  // e só ali o cotovelo troca de lado. k: -1 esquerdo, 1 direito; u vai de 0 a 1; y é a altura do ombro.
  const porFora = (alvo, k, u, y) => mistura(alvo, [k * 76.8, y], sen(Math.PI * u));
  // em pé; mãos em coordenadas do boneco
  const emPe = (m1, m2, extra = {}) => ({ quadril: [0, -82], tronco: 0, cabeca: 0, boca: "sorriso", bracos: [mao(m1), mao(m2)], pernas: pes(), ...extra });
  const confetes = (pai, n, semente, cores = [VERDE, LARANJA, AZUL, BRANCO]) => {
    const r = sorteio(semente);
    const ps = Array.from({ length: n }, (_, i) => ({ no: tr(pai, i % 3 ? "M-4 -3L4 3" : bola(3), cores[i % cores.length], { "stroke-width": 3.4 }), vx: r() * 170, vy: -210 - 90 * Math.abs(r()), g: r() * 700 }));
    // s: segundos desde o estouro
    return (x, y, s, dura = 1.7) => ps.forEach(p => {
      ver(p.no, s <= 0 || s >= dura ? 0 : (dura - s) * 2);
      if (s > 0 && s < dura) pos(p.no, x + p.vx * s, y + p.vy * s + 190 * s * s, p.g * s);
    });
  };
  const olhos = "M-5 -3h.4M5 -3h.4M-5 4Q0 8 5 4";
  const chaoReto = (pai, a = 20, b = 620, y = CHAO) => tr(pai, `M${a} ${y}H${b}`, CINZA, { duplo: true });

  // =====================================================================
  //  CONSULTORIA
  // =====================================================================
  cenasVivas.no_ao_plano = {
    nome: "Do nó ao plano", nicho: "consultoria", busca: "bagunça organizar clareza estratégia gráfico diagnóstico", duracao: 9500, parada: .86,
    textos: ["diagnóstico", "plano", "resultado"],
    montar(g, nomes) {
      chaoReto(g);
      const N = 150, eixo = tr(g, "M190 95V285H470", CINZA);
      const passos = [[205, 268], [268, 226], [300, 240], [362, 168], [392, 184], [455, 92]];
      const reta = poli(passos);
      const no = Array.from({ length: N + 1 }, (_, i) => {
        const a = T * i / N;
        return [322 + 88 * sen(5 * a + .4) * (.75 + .25 * cos(3 * a)), 172 + 66 * sen(7 * a) * (.8 + .2 * sen(2 * a))];
      });
      const fio = tr(g, "", LARANJA, { "stroke-width": 3.2 }), sobra = tr(g, "", LARANJA, { reto: true });
      const seta = tr(g, "M435 98L456 90L455 113", LARANJA, { "stroke-width": 3.4 });
      const marcos = [[268, 226], [362, 168], [455, 92]].map((p, i) => {
        const m = grupo(g);
        if (i < 2) cheio(m, bola(9), VERDE);
        texto(m, [50, 34, 2][i], i === 2 ? -20 : 34, nomes[i], 21, VERDE);
        return [m, p];
      });
      const cliente = ator(g, { chave: "cliente" }), consultor = ator(g, { cor: VERDE, virado: true, chave: "consultor" });
      const duvidas = [0, 1, 2].map(k => texto(g, 0, 0, "?", 34 - 5 * k, LARANJA));
      const ideia = texto(g, 0, 0, "!", 44, VERDE);
      return (t, s) => {
        const puxa = ir(t, .2, .56, "lin"), pronto = ir(t, .56, .66);
        const pts = no.map((p, i) => {
          const u = i / N, solto = EASE.io2(limitar(puxa * 1.7 - (1 - u) * .7, 0, 1));
          const tremido = [p[0] + 5 * sen(s * 3 + i * .35), p[1] + 5 * cos(s * 2.6 + i * .3)];
          return mistura(tremido, reta.em(u), solto);
        });
        fio.setAttribute("d", linhas(pts.map(p => torto(p, 3.4))));
        revelar(eixo, ir(t, .5, .62));
        revelar(seta, pronto);
        marcos.forEach(([m, p], i) => { const u = ir(t, .6 + .05 * i, .68 + .05 * i, "passa"); pos(m, p[0], p[1], 0, u); ver(m, u); });
        const feliz = ir(t, .66, .72), pulo = feliz * Math.abs(sen(s * 5)) * 12 * (1 - ir(t, .88, .92));
        const coca = 4 * sen(s * 14) * (1 - feliz);
        cliente(emPe(mistura([24 + coca, -172], [40, -196], feliz), mistura([-6, -74], [-34, -194], feliz),
          { cabeca: mistura(.12 * sen(s * 2), -.12, feliz), boca: feliz > .5 ? "aberto" : "hmm" }), 88, CHAO - pulo);
        // o consultor puxa o fio mão a mão
        const vai = janela(t, .2, .22, .54, .56), ciclo = s * 7, pega = ir(t, .1, .19);
        const m1 = mistura([12, -76], [38 + 15 * sen(ciclo) * vai, -122 + 8 * cos(ciclo) * vai], pega * (1 - pronto));
        const m2 = mistura([-4, -74], [38 - 15 * sen(ciclo) * vai, -114 - 8 * cos(ciclo) * vai], pega * (1 - pronto));
        const j = consultor(emPe(mistura(m1, [50, -160], pronto), m2, { tronco: -.13 * puxa * (1 - pronto), cabeca: -.05 }), 548, CHAO);
        const maoCena = consultor.em(j.bracos[0].mao), ponta = pts[N];
        sobra.setAttribute("d", `M${p1(ponta)}Q${p1([(ponta[0] + maoCena[0]) / 2, Math.max(ponta[1], maoCena[1]) + 24 * (1 - puxa)])} ${p1(maoCena)}`);
        ver(sobra, pega * (1 - pronto));
        duvidas.forEach((d, k) => { const u = frac(s * .45 + k / 3); d.setAttribute("transform", `translate(${fmt(88 + (k - 1) * 30 + 6 * sen(s * 2 + k))} ${fmt(176 - 48 * u)})`); ver(d, sen(Math.PI * u) * (1 - feliz)); });
        ideia.setAttribute("transform", `translate(88 ${fmt(140 - pulo)}) scale(${ir(t, .66, .72, "passa").toFixed(2)})`);
        ver(ideia, feliz);
      };
    }
  };

  cenasVivas.iceberg = {
    nome: "Iceberg do problema", nicho: "consultoria", busca: "causa raiz invisível submarino investigar análise diagnóstico profundo", duracao: 10000, parada: .84,
    textos: ["o que você vê", "vendas caindo", "processo", "preço", "equipe"],
    montar(g, nomes, id) {
      const mar = recorte(g, id, 14, 0, 612, 400), berg = grupo(mar);
      cheio(berg, "M226 128L262 74L284 90L322 30L352 76L378 62L416 128Z", BRANCO, { duplo: true });
      cheio(berg, "M214 130L186 196L214 268L272 326L318 374L372 326L424 272L450 198L428 130Z", AZUL, { duplo: true });
      tr(berg, "M322 32L312 70L330 92M284 92L278 112M378 64L370 96", SUAVE, { "stroke-width": 2 });
      const foco = el("path", { fill: LARANJA, opacity: .15 }, mar);
      const causas = nomes.slice(2).map((n, i) => {
        const y = [186, 244, 302][i], c = grupo(berg);
        const apagado = texto(c, 318, y, n, 27, "#28453a"), aceso = texto(c, 318, y, n, 27, LARANJA);
        return { y, apagado, aceso, linha: tr(c, `M${270 + 6 * i} ${y + 10}Q318 ${y + 16} ${366 - 6 * i} ${y + 9}`, LARANJA, { "stroke-width": 2.4 }) };
      });
      const onda = "M-90 0" + "q20 -11 40 0t40 0".repeat(10);
      const ondas = [0, 1].map(i => tr(mar, onda, i ? AZUL : VERDE, { "stroke-width": i ? 2.4 : 3.2 }));
      texto(g, 108, 52, nomes[0], 21, SUAVE);
      texto(g, 108, 80, nomes[1], 24, BRANCO);
      tr(g, "M190 68Q222 58 252 76M241 67L253 77L238 82", SUAVE);
      const sub = grupo(mar);
      cheio(sub, "M-40 0C-40 -24 34 -26 46 -2C38 24 -38 26 -40 0Z", VERDE, { duplo: true });
      cheio(sub, "M-8 -21L-5 -38H16L20 -21M8 -38V-52H-5", VERDE);
      cheio(sub, "M-20 0" + "a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z", BRANCO);
      cheio(sub, "M8 0a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z", BRANCO);
      tr(sub, "M46 -2H54", VERDE);
      const helice = tr(sub, "M56 -15V12", BRANCO);
      const bolhas = [0, 1, 2, 3, 4, 5].map(k => tr(mar, bola(3 + k % 3 * 1.6), AZUL, { "stroke-width": 2 }));
      const peixes = [[70, 220, LARANJA], [110, 262, VERDE], [58, 300, AZUL]].map(([x, y, c]) => {
        const p = grupo(mar);
        tr(p, "M-15 0Q0 -13 15 0Q0 13 -15 0L-25 -8V8L-15 0M7 -2h.4", c, { "stroke-width": 2.4 });
        return [p, x, y];
      });
      const certo = grupo(g);
      tr(certo, "M-13 0l10 12l20 -26", VERDE, { "stroke-width": 6 });
      return (t, s) => {
        const bal = 3 * sen(s * T / 5);
        pos(berg, 0, bal, .5 * sen(s * T / 5 + 1));
        ondas.forEach((o, i) => pos(o, (i ? 1 : -1) * 40 * sen(s * T / 10 * (i ? 1 : 1)), 130 + 7 * i));
        const y = trilha([[0, 60], [.12, 184], [.24, 180], [.36, 240], [.48, 236], [.6, 298], [.72, 296], [.9, 210], [1, 60]])(t);
        const x = 552 + 8 * sen(s * 1.3), giro = 3 * sen(s * 1.7);
        pos(sub, x, y + 3 * sen(s * 2), giro);
        helice.setAttribute("transform", `scale(1 ${Math.round(100 * cos(s * 19)) / 100})`);
        foco.setAttribute("d", `M${fmt(x - 40)} ${fmt(y - 5)}L250 ${fmt(y - 36)}L250 ${fmt(y + 30)}L${fmt(x - 40)} ${fmt(y + 6)}Z`);
        ver(foco, .17 * janela(t, .1, .14, .72, .77));
        causas.forEach((c, i) => {
          const u = ir(t, .15 + .2 * i, .19 + .2 * i);
          ver(c.apagado, 1 - u); ver(c.aceso, u); revelar(c.linha, ir(t, .18 + .2 * i, .25 + .2 * i));
        });
        bolhas.forEach((b, k) => { const u = frac(s * .5 + k / 6); pos(b, x + 58 + 7 * sen(u * 9 + k), y - 74 * u); ver(b, y - 74 * u > 142 ? sen(Math.PI * u) : 0); });
        peixes.forEach(([p, px, py], k) => pos(p, px + 26 * sen(s * T / 10 + k), py + 5 * sen(s * 2 + k), 0, cos(s * T / 10 + k) < 0 ? -1 : 1, 1));
        const u = ir(t, .72, .8, "passa");
        pos(certo, 462, 52, 0, u * 1.2); ver(certo, u);
      };
    }
  };

  cenasVivas.ponte_ate_a_meta = {
    nome: "Ponte até a meta", nicho: "consultoria", busca: "caminho objetivo passo a passo processo mentoria bandeira", duracao: 9000, parada: .87,
    textos: ["hoje", "meta"],
    montar(g, [hoje, meta]) {
      const Y = 262;
      cheio(g, `M14 ${Y}H152L146 292L156 322L138 352L146 392`, BRANCO, { duplo: true, fill: "none" });
      cheio(g, `M626 ${Y}H488L496 296L484 326L500 356L494 392`, BRANCO, { duplo: true, fill: "none" });
      tr(g, "M40 284l14 -8M88 300l14 -8M54 340l14 -8M112 356l12 -7M520 290l14 -8M578 310l14 -8M536 350l14 -8", CINZA);
      texto(g, 76, 326, hoje, 28, SUAVE);
      texto(g, 562, 338, meta, 30, VERDE);
      const nuvens = [[220, 352, 90], [400, 376, 110], [330, 60, 74]].map(([x, y, w], i) => [icone(grupo(g), 0, 0, "nuvem", w, i < 2 ? CINZA : SUAVE).parentNode, x, y]);
      const n = 8, vao = 336 / n;
      const mastro = grupo(g);
      tr(mastro, "M0 0V-122", BRANCO, { "stroke-width": 3.6 });
      const pano = el("path", { fill: "url(#h4ade80)", stroke: VERDE, "stroke-width": 3 }, mastro);
      const tabuas = Array.from({ length: n }, (_, k) => {
        const b = grupo(g);
        cheio(b, `M${-vao / 2 + 2} -5H${vao / 2 - 2}V8H${-vao / 2 + 2}Z`, LARANJA);
        tr(b, `M${-vao / 2 + 9} 1H${vao / 2 - 12}`, LARANJA, { "stroke-width": 1.6 });
        return [b, 152 + vao * (k + .5)];
      });
      const pessoa = ator(g, { escala: .8, chave: "caminhante" }), festa = confetes(g, 22, 5);
      return (t, s) => {
        nuvens.forEach(([no, x, y], i) => pos(no, x + 22 * sen(s * T / 9 + i * 2), y));
        const x = 60 + 452 * ir(t, .04, .74, "lin"), chegou = t >= .74;
        tabuas.forEach(([b, bx], k) => {
          const chega = .04 + .7 * (bx - 72 - 60) / 452, u = ir(t, chega - .06, chega, "entra2");
          const depois = (t - chega) * 9, treme = depois > 0 ? 9 * Math.exp(-5 * depois) * cos(16 * depois) : 0;
          const peso = Math.max(0, 1 - Math.abs(x - bx) / 46) * 4 * (chegou ? 0 : 1);
          pos(b, bx, Y + 5 - 230 * (1 - u) + treme + peso, (1 - u) * (k % 2 ? 80 : -80) + treme * .8);
          ver(b, u * 5);
        });
        if (!chegou) {
          const p = acoes.caminhar.pose(frac((x - 60) / (112 * .8)));
          const sobre = x > 152 && x < 488 ? 1.5 : 0;
          pessoa({ ...p, cabeca: -.05 + .1 * sen(s) }, x, Y + sobre);
        } else {
          const u = ir(t, .74, .79), pulo = 20 * Math.abs(sen((t - .74) * 42)) * (t < .74 + T / 42); // para no chão, com o pulo completo
          pessoa(emPe(mistura([14, -76], [32, -198], u), mistura([-10, -76], [-32, -196], u), { boca: "aberto" }), x, Y - pulo);
        }
        const sobe = ir(t, .73, .81, "passa");
        pos(mastro, 552, Y, 0, -1, Math.max(.001, sobe)); ver(mastro, sobe);
        const h = k => 6 * sen(s * 6 - k);
        pano.setAttribute("d", `M0 -120Q-18 ${fmt(-128 + h(1))} -34 ${fmt(-120 + h(2))}T-68 ${fmt(-120 + h(3.4))}L-66 ${fmt(-80 + h(3.4))}Q-50 ${fmt(-74 + h(2.6))} -34 ${fmt(-80 + h(2))}T0 -80Z`);
        festa(530, 130, (t - .77) * 9);
      };
    }
  };

  // =====================================================================
  //  TRÁFEGO E INTERNET
  // =====================================================================
  cenasVivas.funil_de_vendas = {
    nome: "Funil que faz dinheiro", nicho: "trafego", busca: "funil leads clientes conversão anúncio vendas moeda marketing", duracao: 6000, parada: 0, ciclo: true,
    textos: ["viu", "clicou", "comprou"],
    montar(g, nomes) {
      const boca = 92, larg = v => 148 * (1 - v) ** 1.25 + 17; // meia largura do funil, de 0 (boca) a 1 (bico)
      const alt = 150;
      const atras = tr(g, `M155 ${boca}C155 58 485 58 485 ${boca}`, AZUL);
      const dentro = grupo(g), n = 18, cores = [BRANCO, AZUL, VERDE];
      const pessoas = Array.from({ length: n }, (_, k) => {
        const p = grupo(dentro);
        cheio(p, bola(13), cores[k % 3], { "stroke-width": 2.6 });
        tr(p, olhos, cores[k % 3], { "stroke-width": 2.6, amplitude: .3 });
        return p;
      });
      let lado = "", outro = "";
      for (let i = 0; i <= 12; i++) { const v = i / 12, y = boca + alt * v; lado += `${i ? "L" : "M"}${fmt(320 - larg(v))} ${fmt(y)}`; outro += `${i ? "L" : "M"}${fmt(320 + larg(v))} ${fmt(y)}`; }
      const funil = grupo(g);
      tr(funil, lado + "V272" + outro + "V272", AZUL, { duplo: true });
      tr(funil, `M155 ${boca}C155 126 485 126 485 ${boca}`, AZUL, { duplo: true });
      nomes.forEach((nome, i) => {
        const y = [92, 158, 246][i], x = [484, 408, 340][i];
        tr(g, `M${x + 8} ${y}Q${(x + 500) / 2} ${y - 8} 502 ${y}`, CINZA, { "stroke-width": 2 });
        texto(g, 510, y + 8, nome, 25, [BRANCO, AZUL, LARANJA][i], "start");
      });
      const cofre = grupo(g);
      const moedas = Array.from({ length: 6 }, () => { const m = grupo(g); cheio(m, bola(13), LARANJA); tr(m, "M4 -5Q-5 -8 -4 -2Q5 1 4 5Q-3 8 -5 4M0 -9V9", LARANJA, { "stroke-width": 2, amplitude: .3 }); return m; });
      caixa(cofre, -66, -54, 132, 54, LARANJA);
      icone(cofre, 0, -27, "dinheiro", 42, LARANJA);
      chaoReto(g, 150, 490, 384);
      const brilho = [-1, 1].map(k => tr(g, `M${320 + k * 82} 346l${k * 16} -7M${320 + k * 80} 364h${k * 17}M${320 + k * 78} 330l${k * 11} -13`, LARANJA));
      const fontes = [["lupa", 118], ["celular", 320], ["chat", 60]].map(([nome], i) => { const f = grupo(g); icone(f, 0, 0, nome, 46, [VERDE, AZUL, LARANJA][i]); return f; });
      const px = [150, 320, 490];
      return t => {
        fontes.forEach((f, i) => { const u = frac(t * 6 + i / 3); pos(f, px[i], 28 - 4 * sen(Math.PI * u), 5 * sen(T * (t * 2 + i / 3)), 1 + .1 * sen(Math.PI * u)); });
        pessoas.forEach((p, k) => {
          const u = frac(t + k / n), i = k % 3, viva = k % 3 === 0;
          // cai da fonte, gira pelo funil; de cada três, uma chega ao bico
          if (u < .22) { const v = u / .22; pos(p, mistura(px[i], 320 + 90 * (i - 1), v), 60 + (38 + 9 * cos((i - 1) * 1.2)) * v * v, (i - 1) * 90 * v, Math.min(1, v * 4)); ver(p, v * 5); return; }
          const v = (u - .22) / .78, fim = viva ? 1 : .42 + .16 * (k % 2), w = Math.min(1, v);
          const ang = (i - 1) * 1.2 + v * 15, r = Math.max(0, larg(w) - 27);
          pos(p, 320 + r * sen(ang) * Math.min(1, v * 5 + .7), boca + 6 + (alt + 14) * w + 9 * cos(ang) * (1 - w), (i - 1) * 90 + v * 540, 1 - .32 * w);
          ver(p, viva ? (1 - v) * 14 : (fim - v) * 9);
        });
        let bate = 0;
        moedas.forEach((m, k) => {
          const u = frac(t - k * 3 / n) * 6; // cada moeda nasce quando a sua pessoa chega
          const v = u / .42;
          pos(m, 320, 264 + 74 * v * v, 0, cos(v * 7), 1);
          ver(m, v < 1 ? v * 8 : 0);
          const depois = u - .42;
          if (depois > 0 && depois < .8) bate = Math.max(bate, Math.exp(-5 * depois));
        });
        pos(cofre, 320, 382, 0, 1 + .09 * bate, 1 - .12 * bate);
        brilho.forEach(b => ver(b, bate * 1.3 - .3));
      };
    }
  };

  cenasVivas.anuncio_decola = {
    nome: "Anúncio que decola", nicho: "trafego", busca: "impulsionar post clique foguete celular alcance curtidas instagram", duracao: 8000, parada: .7,
    textos: ["impulsionar", "alcance"],
    montar(g, [botao, alcance], id) {
      const ceu = recorte(g, id, 10, 8, 620, 384), chao = grupo(ceu);
      tr(chao, "M10 350H630", CINZA, { duplo: true });
      icone(chao, 90, 306, "casa", 90, CINZA); icone(chao, 560, 306, "loja", 90, CINZA);
      const r = sorteio(12), astros = Array.from({ length: 22 }, (_, i) => {
        const a = grupo(ceu), x = 320 + r() * 300, prof = 1 + (i % 3);
        tr(a, i % 4 ? "M-6 0H6M0 -6V6" : "M0 -9L3 -2L10 0L3 3L0 10L-3 3L-10 0L-3 -2Z", i % 5 ? SUAVE : LARANJA, { "stroke-width": 2.4 });
        return { a, x, y: 200 + r() * 200, prof };
      });
      const curtidas = Array.from({ length: 14 }, (_, k) => { const c = grupo(ceu); icone(c, 0, 0, ["coracao", "chat", "usuario"][k % 3], 30, [LARANJA, VERDE, AZUL][k % 3]); return c; });
      const fone = grupo(ceu), fogo = [-34, 0, 34].map(x => {
        const f = grupo(fone);
        const m = grupo(f, { transform: `translate(${x} 104)` }), chama = grupo(m);
        tr(chama, "M-13 0Q-20 34 0 66Q20 34 13 0", LARANJA, { "stroke-width": 3.4 }); tr(chama, "M-6 0Q-9 18 0 34Q9 18 6 0", AMARELO);
        return chama;
      });
      const asas = grupo(fone);
      cheio(asas, "M-62 34L-98 84L-94 110L-60 88ZM62 34L98 84L94 110L60 88Z", LARANJA);
      cheio(fone, retangulo(-64, -112, 128, 216, 18), BRANCO, { duplo: true });
      tr(fone, "M-16 -100H16", SUAVE);
      caixa(fone, -50, -84, 100, 92, AZUL);
      icone(fone, 0, -38, "camera", 60, AZUL);
      tr(fone, "M-48 24H30M-48 38H6", SUAVE);
      const btn = grupo(fone);
      caixa(btn, -52, -18, 104, 36, VERDE); texto(btn, 0, 6, botao, 14, VERDE);
      const ondas = [0, 1].map(() => tr(fone, bola(20), VERDE));
      const dedo = grupo(ceu);
      cheio(dedo, "M0 0L4 34L13 26L21 42L29 38L21 23L33 21Z", BRANCO, { "stroke-width": 3.2 });
      const fumo = Array.from({ length: 9 }, (_, k) => cheio(ceu, bola(17 + 4 * (k % 3)), SUAVE, { "stroke-width": 2.4 }));
      const num = placar(g, 610, 62, "0", 40, VERDE, "end"), rot = texto(g, 606, 92, alcance, 20, SUAVE, "end");
      return (t, s) => {
        const clique = ir(t, .15, .175) - ir(t, .175, .2), liga = ir(t, .22, .3), sobe = ir(t, .3, .46, "entra2");
        const altura = t < .3 ? 0 : 900 * (sobe + Math.max(0, t - .46) * 9);
        const treme = liga * (t < .34 ? 3.4 : 1.2);
        pos(chao, 0, altura);
        astros.forEach(o => { pos(o.a, o.x, ((o.y + altura * .4 * o.prof) % 460) - 30, 0, 1, 1 + Math.min(2.6, sobe * o.prof * .8)); const py = ((o.y + altura * .4 * o.prof) % 460) - 30; ver(o.a, o.x > 420 && py < 118 ? 0 : .25 + .75 * sobe); });
        pos(fone, 320 + treme * sen(s * 71) + 14 * sobe * sen(s * 1.8), 236 + treme * cos(s * 63) - 32 * sobe + 6 * sobe * sen(s * 3), 4 * sobe * sen(s * 1.8 + 1));
        fogo.forEach((c, i) => { const u = liga * (.75 + .25 * sen(s * 38 + i * 2)); pos(c, 0, 0, 0, .7 + .3 * u, Math.max(.001, u * (.6 + .5 * sobe))); ver(c, liga * 3); });
        pos(asas, 0, 0, 0, ir(t, .2, .28, "passa"), 1); ver(asas, ir(t, .2, .22));
        pos(btn, 0, 74, 0, 1 - .16 * clique + .04 * sen(s * 6) * (t < .15));
        ondas.forEach((o, i) => { const u = ir(t, .175 + .02 * i, .27 + .02 * i, "sai2"); pos(o, 0, 74, 0, .5 + 3 * u); ver(o, u > 0 ? 1 - u : 0); });
        const chega = ir(t, .03, .14), sai = ir(t, .22, .28);
        pos(dedo, 560 - 226 * chega + 260 * sai, 390 - 78 * chega + 80 * sai, 0, 1 - .14 * clique);
        fumo.forEach((f, k) => { const u = limitar((t - .22 - k * .012) / .22, 0, 1); pos(f, 320 + (k - 4) * (12 + 58 * u), 356 - 14 * sen(u * 3) + altura * .45, 0, .3 + 1.2 * u); ver(f, u > 0 ? 1 - u : 0); });
        curtidas.forEach((c, k) => {
          const u = frac(s * .55 + k / 14), lado = k % 2 ? 1 : -1;
          pos(c, 320 + lado * (70 + 110 * u + 22 * sen(u * 7 + k)), 250 + 170 * u - 150 * u * (1 - u), 24 * sen(u * 8 + k), Math.min(1, u * 5));
          ver(c, janela(u, 0, .1, .7, 1) * ir(t, .36, .44));
        });
        const total = 120 + 98000 * ir(t, .3, .9, "entra2");
        escreve(num, milhar(total)); num.setAttribute("font-size", fmt(32 + 10 * sobe));
      };
    }
  };

  cenasVivas.viralizou = {
    nome: "Viralizou!", nicho: "trafego", busca: "rede social compartilhar viral conexões influência orgânico internet", duracao: 7500, parada: .8,
    textos: ["pessoas alcançadas"],
    montar(g, [legenda]) {
      const r = sorteio(77), nos = [{ x: 320, y: 178, d: 0, pai: null }];
      for (let i = 0; i < 6; i++) { const a = T * i / 6 + .3; nos.push({ x: 320 + 112 * cos(a), y: 178 + 74 * sen(a), d: 1, pai: 0 }); }
      for (let i = 0; i < 18; i++) { const a = T * (i - .75) / 18 + .3; nos.push({ x: 320 + (242 + 16 * r()) * cos(a), y: 178 + (140 + 9 * r()) * sen(a), d: 2, pai: 1 + Math.floor(i / 3) }); }
      const fios = grupo(g), ondas = [0, 1, 2].map(() => tr(g, "M-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0Z", VERDE, { amplitude: 0, "vector-effect": "non-scaling-stroke", "stroke-width": 2.4 }));
      const cores = [LARANJA, VERDE, AZUL];
      nos.forEach((n, i) => {
        n.vez = n.d === 0 ? 0 : n.d === 1 ? .16 + i * .012 : .34 + (i - 7) * .012;
        n.cor = cores[(i + n.d) % 3];
        const p = nos[n.pai];
        if (p) { n.fio = tr(fios, `M${fmt(p.x)} ${fmt(p.y)}Q${fmt((p.x + n.x) / 2 + 9 * r())} ${fmt((p.y + n.y) / 2 + 9 * r())} ${fmt(n.x)} ${fmt(n.y)}`, n.cor, { "stroke-width": 2.2, amplitude: .8 }); n.sinal = el("path", { d: bola(4), fill: n.cor }, fios); }
      });
      nos.forEach((n, i) => {
        n.g = grupo(g);
        const R = [36, 21, 15][n.d];
        n.cinza = cheio(n.g, bola(R), CINZA);
        n.aceso = grupo(n.g);
        if (i) { cheio(n.aceso, bola(R), n.cor); tr(n.aceso, olhos, n.cor, { "stroke-width": 2.8, amplitude: .3, transform: `scale(${n.d === 1 ? 1.5 : 1.05})` }); }
        else { cheio(n.aceso, bola(R), LARANJA, { duplo: true }); el("path", { d: amao("M-11 -17L20 0L-11 17Z", { amplitude: 1.2, fechar: true }), fill: LARANJA }, n.aceso); }
      });
      const num = placar(g, 306, 385, "1", 38, VERDE, "end"); texto(g, 320, 384, legenda, 22, SUAVE, "start");
      const cor2 = Array.from({ length: 10 }, (_, k) => { const c = grupo(g); icone(c, 0, 0, "coracao", 26, k % 2 ? LARANJA : VERDE); return c; });
      return (t, s) => {
        let acesos = 0;
        nos.forEach((n, i) => {
          const inicio = .06 + n.vez, u = ir(t, inicio, inicio + .05, "passa"), p = nos[n.pai];
          const bx = n.x + 2.5 * sen(s * 1.6 + i), by = n.y + 2.5 * cos(s * 1.4 + i * 2);
          pos(n.g, bx, by, 0, i ? .8 + .2 * u : 1 + .09 * Math.max(0, sen(s * 6)));
          ver(n.aceso, i ? u : 1); ver(n.cinza, 1 - u);
          acesos += u > .5;
          if (n.fio) {
            revelar(n.fio, ir(t, inicio - .07, inicio, "lin"));
            const v = t < inicio ? ir(t, inicio - .07, inicio, "lin") : frac((t - inicio) * 6.75); // sai do começo do fio, sem pular para o meio
            pos(n.sinal, mistura(p.x, n.x, v), mistura(p.y, n.y, v)); ver(n.sinal, t > inicio - .07 ? .95 : 0);
          }
        });
        ondas.forEach((o, k) => { const u = ir(t, [.06, .2, .38][k], [.24, .44, .66][k], "sai2"); pos(o, 320, 178, 0, 30 + 270 * u, 20 + 160 * u); ver(o, u > 0 ? .7 * (1 - u) : 0); });
        escreve(num, milhar(acesos < 2 ? 1 : 1 + 48000 * ir(t, .16, .84, "entra")));
        cor2.forEach((c, k) => { const u = frac(s * .4 + k / 10); pos(c, 50 + k * 60 + 12 * sen(u * 8 + k), 350 - 320 * u, 14 * sen(u * 9)); ver(c, .75 * janela(u, 0, .15, .6, 1) * ir(t, .62, .7)); });
      };
    }
  };

  // =====================================================================
  //  CURSOS
  // =====================================================================
  cenasVivas.livro_magico = {
    nome: "Livro que vira mundo", nicho: "cursos", busca: "aprender conteúdo ebook aula mágica abrir leitura escola", duracao: 9500, parada: .55, ciclo: true,
    textos: ["seu curso"],
    montar(g, [titulo]) {
      const X = 320, Y = 338;
      const luz = grupo(g), raios = Array.from({ length: 9 }, (_, k) => { const a = (-80 + 20 * k) * GRAU; return tr(luz, `M${fmt(60 * sen(a))} ${fmt(-34 - 14 * cos(a))}L${fmt(215 * sen(a))} ${fmt(-40 - 225 * cos(a))}`, AMARELO, { "stroke-width": 2.4, opacity: .5 }); });
      const mundo = [
        ["globo", -196, -128, 78, AZUL], ["musica", 204, -122, 66, LARANJA], ["engrenagem", 122, -218, 70, BRANCO], ["lampada", -116, -224, 74, LARANJA],
        ["codigo", 118, -96, 56, VERDE], ["grafico", -92, -112, 60, VERDE], ["pincel", 236, -238, 54, VERDE], ["coracao", -236, -238, 48, LARANJA]
      ].map(([nome, x, y, tam, cor], i) => { const p = grupo(g), fio = tr(g, "", cor, { reto: true, "stroke-width": 1.8, "stroke-dasharray": "3 9" }); icone(p, 0, 0, nome, tam, cor); return { p, fio, x, y, i }; });
      const nave = grupo(g), rastro = Array.from({ length: 7 }, (_, k) => cheio(g, bola(8 - k * .7), LARANJA, { "stroke-width": 2 }));
      icone(grupo(nave, { transform: "rotate(45)" }), 0, 0, "foguete", 84, BRANCO);
      // livro: capa, páginas que viram e lombada
      const livro = grupo(g), pg = "M0 0C40 -26 104 -28 150 -10L150 22C104 6 40 8 0 34Z";
      const base = grupo(livro), folhas = [];
      cheio(base, "M0 8C44 -18 110 -20 160 0V32C110 14 44 16 0 44Z", VERDE, { duplo: true });
      cheio(base, pg, BRANCO);
      tr(base, "M22 6Q70 -13 132 -3M22 17Q70 -2 132 8", SUAVE, { "stroke-width": 2 });
      for (let k = 0; k < 4; k++) {
        const f = grupo(livro);
        if (!k) cheio(f, "M0 8C44 -18 110 -20 160 0V32C110 14 44 16 0 44Z", VERDE, { duplo: true });
        else { cheio(f, pg, BRANCO); tr(f, "M22 6Q70 -13 132 -3M22 17Q70 -2 132 8", SUAVE, { "stroke-width": 2 }); }
        folhas.push(f);
      }
      const nome = texto(livro, 80, 22, titulo, 22, VERDE);
      const magia = Array.from({ length: 16 }, (_, k) => tr(g, "M-5 0H5M0 -5V5", k % 2 ? AMARELO : VERDE, { "stroke-width": 2.2 }));
      return (t, s) => {
        const aberto = f => ir(t, .07 + .035 * f, .17 + .035 * f) - ir(t, .94 - .03 * f, .985 - .03 * f);
        const u0 = aberto(0);
        pos(livro, mistura(X - 80, X, u0), Y + 3 * sen(s * T / 4.75) * u0, 0, 1);
        folhas.forEach((f, k) => {
          const a = aberto(k), c = cos(Math.PI * a), sobe = sen(Math.PI * a);
          f.setAttribute("transform", `matrix(${c.toFixed(3)} ${(-.42 * sobe).toFixed(3)} 0 1 0 0)`);
          ver(f, 1);
        });
        // depois de virar, a ordem das folhas se inverte: a de cima à direita vira a de baixo à esquerda
        const ordem = u0 > .5 ? [0, 1, 2, 3] : [3, 2, 1, 0], chave = ordem.join();
        if (livro.dataset.ordem !== chave) { ordem.forEach(k => livro.appendChild(folhas[k])); livro.appendChild(nome); livro.dataset.ordem = chave; }
        ver(nome, 1 - ir(t, .06, .09) + ir(t, .975, .995));
        const brilha = janela(t, .16, .26, .82, .9);
        pos(luz, X, Y); raios.forEach((r, k) => ver(r, brilha * (.3 + .25 * sen(s * 3 + k * 1.7))));
        mundo.forEach(o => {
          const u = ir(t, .2 + .022 * o.i, .32 + .022 * o.i, "passa") - ir(t, .8 + .008 * o.i, .87 + .008 * o.i, "entra2");
          const x = X + o.x * u + 5 * sen(s * 1.5 + o.i), y = Y - 14 + (o.y + 14) * u + 7 * sen(s * 1.9 + o.i * 2) * u;
          pos(o.p, x, y, 7 * sen(s * 1.4 + o.i), Math.max(.001, u)); ver(o.p, u * 4);
          o.fio.setAttribute("d", `M${X} ${Y - 6}Q${fmt(X + o.x * .15)} ${fmt(y + 30)} ${fmt(x)} ${fmt(y + 26)}`); ver(o.fio, .4 * limitar(u, 0, 1));
        });
        const v = limitar((t - .3) / .5, 0, 1), rota = q => [X + 236 * sen(q * T * 1.5) * Math.min(1, q * 6, (1 - q) * 6), Y - 30 - 150 * sen(Math.PI * q) - 74 * sen(q * T * 1.5 + 1.2) * sen(Math.PI * q)];
        const a = rota(v), b = rota(Math.min(1, v + .004)), viva = v > 0 && v < 1;
        pos(nave, a[0], a[1], Math.atan2(b[1] - a[1], b[0] - a[0]) / GRAU, Math.min(1, v * 14, (1 - v) * 14)); ver(nave, viva ? 1 : 0);
        rastro.forEach((n, k) => { const q = v - .018 * (k + 2), p = rota(Math.max(0, q)); pos(n, p[0], p[1]); ver(n, viva && q > 0 ? .7 - k * .09 : 0); });
        magia.forEach((m, k) => { const u = frac(s * .5 + k * .381), x = ((k * 53) % 17 - 8) * 17; pos(m, X + x * (.4 + u), Y - 20 - 270 * u, 90 * u, 1 - .5 * u); ver(m, brilha * sen(Math.PI * u)); });
      };
    }
  };

  cenasVivas.caiu_a_ficha = {
    nome: "Caiu a ficha", nicho: "cursos", busca: "entender cérebro mente engrenagem lâmpada aprender ideia aulas", duracao: 8500, parada: .8,
    textos: ["aula 1", "aula 2", "aula 3"],
    montar(g, nomes) {
      const rosto = grupo(g);
      cheio(rosto, "M292 384L294 330C226 312 196 262 206 196C218 110 292 62 368 74C444 86 478 138 472 198L502 246C506 256 496 260 482 261L484 286C484 312 462 320 420 316L418 384", BRANCO, { duplo: true, fill: "none", "stroke-width": 3.4 });
      const olhoF = tr(rosto, "M438 196Q448 204 460 197", BRANCO), olhoA = tr(rosto, "M438 196Q448 184 460 194Q450 206 438 196M449 195h.6", BRANCO);
      const bocaT = tr(rosto, "M456 288Q468 284 482 288", BRANCO), bocaF = tr(rosto, "M446 280Q462 300 484 284", VERDE);
      const rodas = [[276, 196, 112, AZUL, 1], [360, 250, 78, LARANJA, -1.45], [364, 146, 86, VERDE, -1.3]].map(([x, y, tam, cor, v]) => {
        const p = grupo(g), apagada = grupo(p), acesa = grupo(p);
        icone(apagada, 0, 0, "engrenagem", tam, CINZA); icone(acesa, 0, 0, "engrenagem", tam, cor);
        return { p, apagada, acesa, x, y, v };
      });
      const fichas = nomes.map((n, i) => {
        const cor = [AZUL, LARANJA, VERDE][i], f = grupo(g);
        cheio(f, bola(31), cor, { duplo: true }); tr(f, bola(25), cor, { "stroke-width": 1.8 });
        icone(f, 0, 0, ["livro", "camera", "lapis"][i], 30, cor);
        const rot = texto(g, 68, 121 + i * 100, n, 21, cor);
        return { f, rot, y: 62 + i * 100 };
      });
      const luz = grupo(g);
      icone(luz, 0, 0, "lampada", 84, CINZA);
      const acesa = grupo(luz); icone(acesa, 0, 0, "lampada", 84, AMARELO);
      const raios = Array.from({ length: 9 }, (_, k) => { const a = (-120 + 30 * k) * GRAU; return tr(luz, `M${fmt(54 * sen(a))} ${fmt(-54 * cos(a))}L${fmt(80 * sen(a))} ${fmt(-80 * cos(a))}`, AMARELO, { "stroke-width": 3.6 }); });
      const festa = confetes(g, 18, 31);
      const quedas = [.12, .3, .48];
      return (t, s) => {
        let bate = 0;
        fichas.forEach((o, i) => {
          const a = quedas[i], v = ir(t, a, a + .1, "lin"), c = ir(t, a + .1, a + .15, "entra2"), destino = rodas[i];
          const x = mistura(68, 316, EASE.io2(v)), y = mistura(o.y, 46, EASE.io2(v)) - 34 * sen(Math.PI * v);
          pos(o.f, mistura(x, destino.x, c), mistura(y, destino.y, c) + 3 * sen(s * 2 + i) * Math.max(0, 1 - v * 6), 360 * v, 1 - .55 * c, 1 - .45 * c);
          ver(o.f, 1 - ir(t, a + .14, a + .16)); ver(o.rot, 1 - .75 * ir(t, a, a + .04));
          bate += janela(t, a + .115, a + .125, a + .13, a + .17);
          const liga = ir(t, a + .15, a + .19);
          ver(destino.acesa, liga); ver(destino.apagada, 1 - liga);
          const q = Math.max(0, t - a - .15) * 8.5, ang = 95 * destino.v * (q - (1 - Math.exp(-2 * q)) / 2);
          pos(destino.p, destino.x, destino.y, ang, 1 + .12 * sen(Math.PI * ir(t, a + .14, a + .2, "lin")));
        });
        const eureka = ir(t, .68, .75, "passa"), on = ir(t, .69, .72);
        pos(rosto, 0, 4 * bate, 0);
        pos(luz, 556, 92 + 4 * sen(s * 2), 6 * sen(s * 2.4) * on, .8 + .3 * eureka);
        ver(acesa, on);
        raios.forEach((r, k) => ver(r, on * (.65 + .35 * sen(s * 8 + k * 2))));
        const pisca = frac(s * .4) > .95;
        ver(olhoA, on > .5 && !pisca ? 1 : 0); ver(olhoF, on > .5 && !pisca ? 0 : 1); ver(bocaF, on); ver(bocaT, 1 - on);
        festa(556, 110, (t - .7) * 8.5);
      };
    }
  };

  function capelo(pai, cor) {
    const c = grupo(pai);
    cheio(c, "M-15 6V17Q0 24 15 17V6", cor);
    cheio(c, "M0 -9L31 3L0 15L-31 3Z", cor, { "stroke-width": 3.2 });
    c.pingente = tr(c, "M0 3L22 9V24M19 24H25L24 32H20Z", LARANJA, { "stroke-width": 2.6 });
    return c;
  }
  cenasVivas.formatura = {
    nome: "Formatura", nicho: "cursos", busca: "diploma capelo formado conclusão certificado turma festa", duracao: 5200, parada: .42, ciclo: true,
    textos: ["parabéns, turma!"],
    montar(g, [faixa]) {
      chaoReto(g);
      const pano = grupo(g), bandeiras = Array.from({ length: 11 }, (_, k) => { const b = grupo(pano); cheio(b, "M-15 0H15L0 27Z", [VERDE, LARANJA, AZUL][k % 3]); return b; });
      const corda = tr(pano, "M20 16Q320 74 620 16", SUAVE, { amplitude: .6 });
      texto(g, 320, 386, faixa, 29, VERDE);
      const turma = [[150, .72, AZUL, .05], [490, .72, LARANJA, .09], [320, .92, BRANCO, 0]].map(([x, escala, cor, atraso], i) => {
        const a = ator(g, { vista: "frente", escala, cor, chave: "aluno" + i });
        const beca = parte(caminho(a.L.roupa, "", cor, { fill: FUNDO }), "beca" + i), gola = parte(caminho(a.L.roupa, "", LARANJA, { "stroke-width": 2.6 }), "gola" + i);
        return { a, x, escala, atraso, beca, gola };
      });
      const chapeus = turma.map((o, i) => { const c = grupo(g); o.c = capelo(c, [AZUL, LARANJA, VERDE][i]); return c; });
      const diploma = grupo(turma[2].a.L.frente);
      cheio(diploma, "M-24 -8H24Q30 0 24 8H-24Q-30 0 -24 -8Z", BRANCO); tr(diploma, "M24 -8Q17 0 24 8M-3 -8V8M3 -8V8M0 8L-7 20M0 8L7 20", LARANJA, { "stroke-width": 2.4 });
      const festa = [confetes(g, 18, 3), confetes(g, 18, 8)];
      return (t, s) => {
        bandeiras.forEach((b, k) => { const u = (k + .5) / 11, v = 1 - u; pos(b, 20 * v * v + 640 * v * u + 620 * u * u, 16 * v * v + 148 * v * u + 16 * u * u, 9 * sen(T * (t * 2) + k * .9)); });
        turma.forEach((o, i) => {
          const w = frac(t - o.atraso), agacha = janelas(w, [[.12, .26]], 20) + janelas(w, [[.44, .54]], 13);
          const v = limitar((w - .24) / .2, 0, 1), pulo = 46 * 4 * v * (1 - v);
          const lanca = ir(w, .19, .28, "sai2") * (1 - ir(w, .8, .92)), pega = janela(w, .02, .12, .18, .22);
          const maoD = mistura(mistura([24, -76], [30, -186], pega), [32 + 5 * sen(s * 9), -200 + 4 * cos(s * 9)], lanca);
          const maoE = i === 2 ? mistura([-34, -104], [-34, -196], lanca) : mistura([-24, -76], [-34 - 5 * sen(s * 9), -198], lanca);
          const sobeD = Math.max(lanca, ir(w, .02, .12) * (w < .28));
          const j = o.a({ quadril: [0, -83 + agacha], tronco: .03 * sen(T * w), cabeca: .05 * sen(T * 2 * w), boca: lanca > .3 ? "aberto" : "sorriso",
            // os braços abrem por fora ao subir e descer
            bracos: [mao(porFora(maoE, -1, lanca, agacha - 133), lanca > .5 ? -1 : 1), mao(porFora(maoD, 1, sobeD, agacha - 133), sobeD > .5 ? 1 : -1)],
            pernas: [-1, 1].map(k => ({ tornozelo: [k * (14 + 5 * sen(Math.PI * v)), -4 - 9 * sen(Math.PI * v)] })) }, o.x, CHAO - pulo * o.escala);
          const [q, oE, oD] = [j.quadril, j.ombros[0], j.ombros[1]], abre = 25 + pulo * .12;
          tracar(o.beca, `M${p1(soma(oE, [-3, 0]))}L${p1([q[0] - abre, q[1] + 34])}Q${p1([q[0], q[1] + 41])} ${p1([q[0] + abre, q[1] + 34])}L${p1(soma(oD, [3, 0]))}Z`);
          tracar(o.gola, `M${p1(soma(oE, [4, 0]))}L${p1([q[0], q[1] - 26])}L${p1(soma(oD, [-4, 0]))}`);
          if (i === 2) { const m = j.bracos[0].mao; pos(diploma, m[0], m[1], -24 - 20 * lanca); }
          // o capelo sobe girando e volta para a cabeça
          const topo = o.a.em(soma(j.cabeca, vezes(direcao(j.angCabeca), 21))), z = limitar((w - .24) / .54, 0, 1), voa = z > 0 && z < 1;
          const alt = 4 * z * (1 - z) * [150, 142, 128][i];
          const quica = w > .78 ? 7 * Math.exp(-14 * (w - .78)) * Math.abs(sen((w - .78) * 50)) : 0;
          pos(chapeus[i], topo[0] + (voa ? 30 * sen(Math.PI * z) * [-1, 1, 1][i] : 0), topo[1] - alt - quica, (voa ? 720 * EASE.io2(z) : 0) + j.angCabeca / GRAU, o.escala);
          o.c.pingente.setAttribute("transform", `rotate(${fmt(10 * sen(T * 4 * t + i))} 0 3)`);
        });
        festa.forEach((f, i) => f(120 + 400 * i, 300, (t - .28 - .05 * i) * 5.2, 2));
      };
    }
  };

  // =====================================================================
  //  JOGOS
  // =====================================================================
  cenasVivas.fase_de_plataforma = {
    nome: "Fase de plataforma", nicho: "jogos", busca: "game mario pulo moeda pixel correr inimigo pontos", duracao: 6400, parada: .19, ciclo: true,
    textos: ["pontos"],
    montar(g, [rotulo], id) {
      const D = 1280, SOLO = 318, HX = 200, PULOS = [[.11, .27, 76], [.40, .50, 66], [.50, .60, 44], [.73, .91, 80]];
      const tela = recorte(g, id, 14, 14, 612, 372);
      tr(g, retangulo(14, 14, 612, 372, 14), CINZA, { duplo: true });
      const em = (x, t, larg = 90, volta = D, vel = D) => { const m = volta; return ((x - vel * t + larg) % m + m) % m - larg; };
      const nuvens = [[60, 74, 70], [330, 104, 90], [560, 62, 60]].map(([x, y, w]) => [icone(grupo(tela), 0, 0, "nuvem", w, SUAVE).parentNode, x, y]);
      const morros = [0, 1].map(() => { const m = grupo(tela); tr(m, `M0 ${SOLO}Q90 170 190 ${SOLO}M150 ${SOLO}Q290 120 430 ${SOLO}M390 ${SOLO}Q520 190 640 ${SOLO}M260 236l10 14M300 214l8 14M80 262l8 12`, CINZA); return m; });
      const furo0 = HX + D * .82 - 62, furo1 = furo0 + 124;
      const solo = [0, 1].map(() => {
        const m = grupo(tela), L = D - 124;
        cheio(m, `M0 ${SOLO}H${L}V400H0Z`, VERDE, { duplo: true, fill: "none" });
        let d = ""; for (let x = 34; x < L - 30; x += 74) d += `M${x} ${SOLO + 18}h28M${x + 32} ${SOLO + 40}h24`;
        tr(m, d, CINZA); let mato = ""; for (let x = 60; x < L - 30; x += 146) mato += `M${x} ${SOLO}l-5 -11M${x + 4} ${SOLO}v-14M${x + 8} ${SOLO}l6 -10`;
        tr(m, mato, VERDE, { "stroke-width": 2.4 }); return m;
      });
      const xBloco = HX + D * .19 + 4, yBloco = 98;
      const tijolos = [-46, 46].map(dx => { const b = grupo(tela); cheio(b, "M-21 -21H21V21H-21ZM-21 0H21M0 -21V0M-9 0V21M10 0V21", LARANJA, { "stroke-width": 2.6 }); return [b, dx]; });
      const bloco = grupo(tela), novo = grupo(bloco), usado = grupo(bloco);
      cheio(novo, "M-21 -21H21V21H-21Z", AMARELO, { duplo: true }); texto(novo, 0, 11, "?", 31, AMARELO); cheio(usado, "M-21 -21H21V21H-21ZM-14 -14h.5M14 -14h.5M-14 14h.5M14 14h.5", SUAVE);
      const moeda = () => { const m = grupo(tela); cheio(m, "M-10 0C-10 -19 10 -19 10 0C10 19 -10 19 -10 0ZM0 -7V7", AMARELO); return m; };
      const premio = moeda(), moedas = Array.from({ length: 5 }, (_, k) => { const v = (k + .5) / 5, w = .73 + .18 * v; return { m: moeda(), x: HX + D * w, y: SOLO - 62 - 80 * 4 * v * (1 - v), w }; });
      const cano = grupo(tela); cheio(cano, `M-27 ${SOLO}V${SOLO - 46}H27V${SOLO}`, VERDE); cheio(cano, `M-34 ${SOLO - 66}H34V${SOLO - 46}H-34Z`, VERDE);
      const planta = grupo(cano); tela.insertBefore(cano, bloco);
      const xCano = HX + D * .635 + 150;
      const bicho = grupo(tela);
      cheio(bicho, "M-23 -8C-34 -34 -14 -44 0 -44C14 -44 34 -34 23 -8Z", VERMELHO); tr(bicho, "M-13 -30L-4 -26M13 -30L4 -26M-8 -20h.5M8 -20h.5M-7 -13H7", VERMELHO, { "stroke-width": 3 });
      const pata = tr(bicho, "M-16 -8V0H-22M16 -8V0H22", VERMELHO);
      const heroi = ator(tela, { escala: .62, chave: "heroi" });
      cheio(heroi.cabeca, "M-22 -7C-21 -31 18 -32 21 -9H36Q34 -4 22 -5Z", VERMELHO, { "stroke-width": 3.6 });
      const soltos = ["+100", "+200", "+50"].map(n => placar(tela, 0, 0, n, 20, AMARELO));
      const pontos = placar(g, 104, 48, "0", 24, AMARELO, "start"); texto(g, 32, 47, rotulo, 20, SUAVE, "start");
      [0, 1, 2].forEach(k => icone(g, 598 - k * 30, 40, "coracao", 25, VERMELHO));
      return (t, s) => {
        nuvens.forEach(([n, x, y]) => pos(n, em(x, t, 100, 800, 800), y));
        morros.forEach((m, i) => pos(m, i * 640 - 640 * t, 0));
        solo.forEach((m, i) => pos(m, furo1 - D + i * D - D * t, 0));
        let h = 0, noAr = false;
        for (const [a, b, alto] of PULOS) if (entre(t, a, b)) { const v = (t - a) / (b - a); h = alto * 4 * v * (1 - v); noAr = true; }
        const corre = acoes.correr.pose(frac(t * 10));
        const p = noAr ? { ...corre, bracos: [{ a1: 2.7, a2: .2 }, { a1: -.9, a2: 1.1 }], pernas: [{ tornozelo: [20, -34], theta: -.2 }, { tornozelo: [-24, -14], theta: .7 }], quadril: [0, -80], boca: "aberto" } : corre;
        heroi(p, HX, SOLO - h);
        const bx = em(xBloco, t), bate = ir(t, .175, .19) - ir(t, .19, .215), aceso = t < .185 || bx > 640 || t > .6;
        pos(bloco, bx, yBloco - 15 * bate); ver(novo, aceso ? 1 : 0); ver(usado, aceso ? 0 : 1);
        tijolos.forEach(([b, dx]) => pos(b, em(xBloco + dx, t), yBloco));
        const u = ir(t, .183, .27, "lin"); pos(premio, bx, yBloco - 28 - 130 * u * (1 - u), 0, cos(u * 16), 1); ver(premio, u > 0 && u < 1 ? 1 : 0);
        pos(cano, em(xCano, t), 0);
        const esmaga = ir(t, .492, .505), ex = em(HX + D * .5, t) + (1 - ir(t, .3, .5, "lin")) * 30;
        pos(bicho, ex, SOLO, 0, (1 + .45 * esmaga) * (cos(s * 9) > 0 ? 1 : -1), 1 - .78 * esmaga); ver(bicho, 1 - ir(t, .55, .6) * (t < .9));
        pata.setAttribute("transform", `translate(${fmt(3 * sen(s * 14))} 0)`);
        moedas.forEach(o => { const v = ir(t, o.w, o.w + .03, "lin"), x = em(o.x, t); pos(o.m, x, o.y - 26 * v, 0, cos(s * 5), 1); ver(o.m, t < .5 && x < HX ? 0 : 1 - v); }); // a já pega não volta quando o ciclo recomeça
        [[.19, 100, bx + 62, 100], [.5, 200, ex, SOLO - 70], [.86, 50, HX + 30, 150]].forEach(([q, , x, y], i) => { const v = ir(t, q, q + .09, "sai2"); soltos[i].setAttribute("transform", `translate(${fmt(x)} ${fmt(y - 26 * v)})`); ver(soltos[i], v > 0 ? (1 - v) * 3 : 0); });
        escreve(pontos, String((t > .19) * 100 + (t > .5) * 200 + moedas.filter(o => t > o.w).length * 50).padStart(4, "0"));
      };
    }
  };

  cenasVivas.chefao = {
    nome: "Batalha contra o chefão", nicho: "jogos", busca: "boss rpg espada monstro dragão luta herói vitória game", duracao: 9000, parada: .88,
    textos: ["CHEFÃO", "vitória!"],
    montar(g, [nomeChefe, vitoria]) {
      const tela = grupo(g);
      chaoReto(tela);
      texto(tela, 612, 34, nomeChefe, 23, VERMELHO, "end");
      const vida = grupo(tela, { transform: "translate(376 46)" });
      const cheia = el("rect", { x: 3, y: 3, width: 230, height: 13, rx: 4, fill: VERMELHO }, vida); tr(vida, retangulo(0, 0, 236, 19, 6), BRANCO);
      // chefão: olha para a esquerda; a base fica em 0,0
      const chefe = grupo(tela), rabo = parte(tr(chefe, "", VERDE, { "stroke-width": 3.4 }), "rabo"), asa = grupo(chefe);
      cheio(asa, "M0 0C18 -62 62 -92 108 -84C94 -66 98 -48 104 -34C86 -42 74 -30 72 -14C52 -26 34 -16 0 0Z", VERDE, { duplo: true });
      cheio(chefe, "M-66 0C-84 -52 -64 -112 -22 -128C36 -140 84 -88 80 0Z", VERDE, { duplo: true, "stroke-width": 3.6 });
      tr(chefe, "M-48 -14C-54 -50 -42 -86 -20 -92M-50 -36H-18M-46 -58H-16M-36 -78H-12", VERDE); cheio(chefe, "M-66 0l6 -13l9 13l8 -13l9 13M34 0l7 -13l9 13l8 -13l9 13", BRANCO, { "stroke-width": 2.4 });
      const cara = grupo(chefe), queixo = grupo(cara);
      cheio(queixo, "M20 4C-6 28 -56 28 -84 12L-80 2Z", VERDE); tr(queixo, "M-70 4l5 -9l6 10M-48 7l5 -9l6 10", BRANCO, { "stroke-width": 2.4 });
      cheio(cara, "M32 12C44 -34 14 -62 -22 -54C-46 -50 -54 -34 -88 -26C-100 -18 -98 0 -84 2L20 6Z", VERDE, { duplo: true, "stroke-width": 3.6 });
      cheio(cara, "M-6 -54L-16 -88L10 -58M16 -50L24 -84L32 -40", BRANCO); tr(cara, "M-88 -17h.6M-74 4l5 9l5 -9M-54 4l5 9l5 -9", BRANCO, { "stroke-width": 2.6 });
      const olho = tr(cara, "M-42 -36L-22 -28M-34 -26h.8", VERMELHO, { "stroke-width": 4 }), tonto = tr(cara, "M-40 -36L-26 -24M-26 -36L-40 -24", BRANCO);
      const clarao = grupo(chefe); cheio(clarao, "M-66 0C-84 -52 -64 -112 -22 -128C36 -140 84 -88 80 0Z", BRANCO, { fill: BRANCO });
      const bolas = [0, 1, 2].map(() => { const b = grupo(tela); cheio(b, "M-19 0C-19 -20 10 -22 36 -6C24 -4 30 2 42 4C28 6 24 8 30 14C8 22 -19 18 -19 0Z", LARANJA); tr(b, "M-9 0C-8 -8 4 -8 14 -2", AMARELO); return b; });
      const heroi = ator(tela, { escala: .78, chave: "cavaleiro" });
      cheio(heroi.cabeca, "M-23 -2C-25 -30 24 -32 23 -4L10 -6L8 -14Z", AZUL); tr(heroi.cabeca, "M-2 -25Q-14 -46 -34 -34Q-22 -32 -18 -20", VERMELHO);
      const espada = grupo(heroi.L.longe.parentNode); heroi.g.insertBefore(espada, heroi.L.perto);
      cheio(espada, "M-4 -10L-4 -72L0 -82L4 -72V-10Z", BRANCO); tr(espada, "M-13 -10H13M0 -10V8", LARANJA, { "stroke-width": 4 });
      const escudo = grupo(heroi.L.frente); cheio(escudo, "M-21 -27Q0 -33 21 -27C23 6 13 22 0 31C-13 22 -23 6 -21 -27Z", AZUL, { duplo: true }); icone(escudo, 0, -3, "estrela", 24, LARANJA);
      const faisca = [0, 1, 2].map(() => tr(tela, "M0 -10V-26M8 -7L20 -18M10 2H26M8 9L18 19M-8 -7L-18 -18", AMARELO));
      const cortes = [0, 1].map(k => tr(tela, k ? "M352 120Q470 170 512 318" : "M512 116Q452 236 352 304", AMARELO, { "stroke-width": 7 }));
      const dano = placar(tela, 0, 0, "CRÍTICO!", 31, AMARELO), estouro = confetes(tela, 26, 19), trofeu = grupo(tela); icone(trofeu, 0, 0, "trofeu", 122, AMARELO);
      const brilho = Array.from({ length: 8 }, (_, k) => { const a = T * k / 8; return tr(trofeu, `M${fmt(80 * cos(a))} ${fmt(80 * sen(a))}L${fmt(102 * cos(a))} ${fmt(102 * sen(a))}`, AMARELO); });
      const fim = texto(tela, 270, 92, vitoria, 52, VERDE);
      const tiros = [.1, .2, .3];
      return (t, s) => {
        const morto = ir(t, .7, .77, "entra2"), golpe = [.5, .585].map(q => janela(t, q, q + .004, q + .01, q + .05)), dor = Math.max(...golpe);
        const abre = Math.max(0, ...tiros.map(q => janela(t, q - .035, q - .008, q + .01, q + .035)));
        const resp = sen(s * 2.6), cx = 482 + 12 * dor * sen(s * 80) + 10 * abre;
        pos(chefe, cx, CHAO, 0, (1 + .012 * resp) * (1 + .5 * morto), (1 + .022 * resp) * (1 - .97 * morto)); ver(chefe, 1 - ir(t, .755, .775));
        pos(cara, -30, -138 + 3 * resp, 9 * abre - 14 * dor); pos(queixo, 0, 0, -20 * abre);
        ver(olho, dor > .1 || morto > 0 ? 0 : 1); ver(tonto, dor > .1 || morto > 0 ? 1 : 0); ver(clarao, dor * .8);
        pos(asa, 28, -92, 11 * sen(s * 4)); tracar(rabo, `M70 -20C110 -4 ${p1([128, -26 + 9 * sen(s * 3)])} ${p1([134 + 6 * sen(s * 3), -62 + 12 * cos(s * 3)])}`);
        cheia.setAttribute("width", fmt(230 * (1 - .45 * ir(t, .5, .54) - .55 * ir(t, .585, .64))));
        // golpes: corre, salta em cima, volta e finaliza
        const x = trilha([[0, 120], [.4, 120], [.485, 338, "entra2"], [.545, 300, "sai2"], [.58, 352, "entra2"], [.66, 280, "sai2"], [1, 280]])(t);
        const alto = janelas(t, [[.43, .53]], 92) + janelas(t, [[.545, .6]], 34) + 14 * Math.abs(sen(s * 6)) * janela(t, .79, .81, .91, .93);
        const guarda = 1 - ir(t, .37, .41), venceu = ir(t, .77, .82), empurra = Math.max(...tiros.map(q => janela(t, q + .072, q + .078, q + .08, q + .12)));
        const giroEsp = t < .4 ? -38 : trilha([[.4, -38], [.47, -48], [.505, 148, "entra2"], [.55, 150], [.575, -30], [.592, 140, "entra2"], [.68, 60], [.8, 0], [1, 0]])(t);
        const corre = entre(t, .4, .45);
        const b = corre ? acoes.correr.pose(frac(s * 2.2)) : null;
        const maoEsp = mistura(mistura([-20, -112], soma([0, -134], vezes(direcao(giroEsp * GRAU), 52)), ir(t, .4, .44)), [16, -196], venceu);
        const j = heroi({ quadril: [-3 * empurra, -80 + 5 * guarda], tronco: .1 * guarda - .12 * empurra + (alto > 5 && t < .7 ? .28 : 0), cabeca: -.04, boca: venceu > .5 ? "aberto" : "esforco",
          bracos: [mao(mistura([44, -112], [26, -98], ir(t, .4, .44))), mao(maoEsp)],
          pernas: b ? b.pernas : alto > 5 && t < .7 ? [{ tornozelo: [24, -26] }, { tornozelo: [-26, -12], theta: .7 }] : pes(-20, 20) }, x - 9 * empurra, CHAO - alto);
        const me = j.bracos[0].mao, ms = j.bracos[1].mao;
        pos(escudo, me[0] + 6, me[1], 6 * empurra); pos(espada, ms[0], ms[1], giroEsp * (1 - venceu));
        tiros.forEach((q, i) => {
          const v = limitar((t - q) / .075, 0, 1), alvoX = 190;
          pos(bolas[i], mistura(388, alvoX, v), mistura(224, 262, v) - 20 * sen(Math.PI * v), 6 * sen(s * 30), .5 + .5 * Math.min(1, v * 4)); ver(bolas[i], v > 0 && v < 1 ? 1 : 0);
          const w = ir(t, q + .074, q + .12, "sai2"); pos(faisca[i], 178, 262, i * 30, .6 + w); ver(faisca[i], w > 0 ? 1 - w : 0);
        });
        cortes.forEach((c, i) => { const q = [.495, .578][i], u = ir(t, q, q + .022, "lin"); revelar(c, u); ver(c, u > 0 ? 1 - ir(t, q + .025, q + .06) : 0); });
        const d = ir(t, .585, .68, "sai2"); dano.setAttribute("transform", `translate(470 ${fmt(150 - 40 * d)}) rotate(-6)`); ver(dano, d > 0 ? (1 - d) * 3 : 0);
        estouro(482, 300, (t - .755) * 9, 1.8);
        const tf = ir(t, .77, .84, "passa"); pos(trofeu, 484, 262 + 5 * sen(s * 3), 0, Math.max(.001, tf)); ver(trofeu, tf); brilho.forEach((l, k) => ver(l, .5 + .5 * sen(s * 7 + k * 2.4)));
        fim.setAttribute("transform", `translate(270 92) rotate(-4) scale(${Math.max(.001, ir(t, .8, .86, "passa")).toFixed(3)}) translate(-270 -92)`); ver(fim, ir(t, .8, .82));
      };
    }
  };

  cenasVivas.fliperama = {
    nome: "Fliperama", nicho: "jogos", busca: "arcade invasores nave tiro retro controle jogar space", duracao: 10000, parada: .45,
    textos: ["ARCADE", "VOCÊ VENCEU"],
    montar(g, [letreiro, venceu], id) {
      chaoReto(g);
      // gabinete com a tela grande; o jogo dentro dela é jogado de verdade pelo boneco
      cheio(g, "M232 350V270L210 250V34L240 10H596L620 34V250L598 270V350", BRANCO, { duplo: true, "stroke-width": 3.4 });
      tr(g, "M212 48H618M210 250H620L598 270H232Z", BRANCO); texto(g, 415, 40, letreiro, 26, LARANJA);
      const lampadas = Array.from({ length: 8 }, (_, k) => el("circle", { cx: k < 4 ? 250 + k * 22 : 514 + (k - 4) * 22, cy: 30, r: 4.5 }, g));
      tr(g, "M300 296H530V334H300ZM392 306V324M438 306V324", CINZA);
      cheio(g, retangulo(232, 60, 366, 178, 14), AZUL, { duplo: true });
      const tela = recorte(g, id, 238, 66, 354, 166);
      const estrelas = Array.from({ length: 16 }, (_, k) => tr(tela, "M0 0h.6", SUAVE, { "stroke-width": 2.4 }));
      const cols = 5, lins = 3, CX = 415, sway = t => 26 * sen(T * 3 * t);
      const formas = ["M-11 5V-3L-6 -9H6L11 -3V5L6 1L3 8L0 2L-3 8L-6 1ZM-4 -3h.5M4 -3h.5", "M-9 -8L-5 -3H5L9 -8M-11 3V-3H11V3M-6 3L-10 9M6 3L10 9M-4 0h.5M4 0h.5", "M0 -9L11 0L5 8L0 3L-5 8L-11 0ZM-3 -1h.5M3 -1h.5"];
      // ordem dos tiros: sempre o invasor mais baixo de cada coluna
      const colunas = [2, 0, 1, 3, 4, 3, 1, 0, 2, 4, 1, 2, 3, 4, 0], usados = Array(cols).fill(0);
      const alvos = colunas.map((c, i) => {
        const l = lins - 1 - usados[c]++, inicio = .07 + i * .05, no = grupo(tela), v = grupo(no), cor = [VERDE, LARANJA, AZUL][l];
        tr(v, formas[l], cor, { "stroke-width": 2.6, amplitude: .4 });
        return { l, no, v, x0: CX + (c - 2) * 40, inicio, bate: inicio + .022 + .006 * l, tiro: tr(tela, "M0 -6V6", AMARELO, { "stroke-width": 4 }), pum: tr(tela, "M0 -5V-14M5 -3L12 -10M6 3L14 7M0 6V14M-6 3L-14 7M-5 -3L-12 -10", cor, { "stroke-width": 2.6 }) };
      });
      const rota = trilha([[0, CX], ...alvos.map(a => [a.inicio, a.x0 + sway(a.bate)]), [.86, CX], [1, CX]]);
      const nave = grupo(tela); cheio(nave, "M0 -12L5 -2L17 5V10H-17V5L-5 -2Z", BRANCO);
      const pts = placar(tela, 582, 224, "0", 16, AMARELO, "end"), fim = placar(tela, CX, 150, venceu, 29, VERDE);
      const base = grupo(g); cheio(base, "M196 262H232M214 262V252", BRANCO);
      const alavanca = grupo(g, { transform: "translate(208 254)" }), haste = grupo(alavanca); tr(haste, "M0 0V-27", BRANCO, { "stroke-width": 4 }); cheio(haste, "M-8 -34a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z", VERMELHO);
      const jogador = ator(g, { chave: "jogador", cor: LARANJA, escala: .9 }); tr(jogador.cabeca, "M-20 -10Q-2 -34 21 -8M-20 -10L-30 -8", VERDE, { "stroke-width": 4 });
      const festa = confetes(g, 20, 44);
      return (t, s) => {
        lampadas.forEach((l, k) => { l.setAttribute("fill", [AMARELO, VERMELHO, VERDE][k % 3]); ver(l, (Math.floor(s * 5) + k) % 3 ? .3 : 1); });
        estrelas.forEach((e, k) => pos(e, 246 + (k * 97) % 340, 66 + (k * 53 + s * (14 + k % 3 * 12)) % 166));
        let mortos = 0;
        alvos.forEach(a => {
          const x = a.x0 + sway(Math.min(t, a.bate)), y = 92 + a.l * 26, vivo = t < a.bate;
          pos(a.no, x, y, 0, 1, Math.floor(s * 3) % 2 ? 1 : .86); ver(a.v, vivo ? 1 : 0); mortos += !vivo;
          const u = (t - a.inicio) / (a.bate - a.inicio); pos(a.tiro, x, mistura(206, y, limitar(u, 0, 1))); ver(a.tiro, u > 0 && u < 1 ? 1 : 0);
          // o tiro sai reto da nave: a coluna do alvo no instante do acerto
          if (u > 0 && u < 1) pos(a.tiro, a.x0 + sway(a.bate), mistura(206, y, u));
          const w = ir(t, a.bate, a.bate + .035, "sai2"); pos(a.pum, x, y, 40 * w, .5 + w); ver(a.pum, w > 0 ? 1 - w : 0);
        });
        const nx = rota(t), dir = limitar((rota(Math.min(1, t + .008)) - rota(Math.max(0, t - .008))) / 26, -1, 1), ganhou = ir(t, .83, .87, "passa");
        pos(nave, nx, 218 - 5 * sen(s * 8) * ganhou); escreve(pts, String(mortos * 40).padStart(4, "0"));
        fim.setAttribute("transform", `translate(${CX} 150) scale(${Math.max(.001, ganhou).toFixed(3)}) translate(${-CX} -150)`); ver(fim, ganhou * (.7 + .3 * sen(s * 12)));
        haste.setAttribute("transform", `rotate(${fmt(24 * dir * (1 - limitar(ganhou, 0, 1)))})`);
        const g2 = limitar(ganhou, 0, 1), pega = [208 + 14 * dir, 224], atirando = alvos.some(a => t > a.inicio && t < a.inicio + .014), pulo = 16 * Math.abs(sen(s * 6)) * g2;
        // posiciona antes para mirar a mão na alavanca
        const X = 128, alvo = [(pega[0] - X) / .9, (pega[1] - CHAO) / .9];
        jogador(emPe(mistura(alvo, [34, -200], g2), mistura([62, -103 + (atirando ? 5 : 0)], [-30, -198], g2), { quadril: [4 + 3 * dir, -80], tronco: .16 + .07 * dir - .16 * g2, cabeca: -.06, boca: ganhou > .3 ? "aberto" : atirando ? "o" : "reto", pernas: pes(-16, 16) }), X, CHAO - pulo);
        festa(128, 120, (t - .84) * 10);
      };
    }
  };

  // =====================================================================
  //  RESTAURANTES E LANCHES
  // =====================================================================
  const vapor = (pai, xs, y, cor = SUAVE) => { const v = xs.map(() => tr(pai, "M0 0q-9 -11 0 -21t0 -21", cor)); return (s, forca = 1) => v.forEach((n, k) => { const u = frac(s * .42 + k * .37); pos(n, xs[k] + 5 * sen(u * 6 + k), y - 38 * u, 0, .7 + .4 * u); ver(n, forca * .8 * sen(Math.PI * u)); }); };
  cenasVivas.hamburguer = {
    nome: "Hambúrguer em camadas", nicho: "restaurantes", busca: "burger lanche lanchonete sanduíche ingredientes montar cardápio mordida", duracao: 9000, parada: .74,
    textos: ["pão macio", "carne 180 g", "queijo derretido", "tomate", "alface", "NHAC!"],
    montar(g, nomes, id) {
      const X = 236;
      tr(g, "M86 352H386M112 354Q236 384 360 354", BRANCO, { duplo: true });
      const mascara = el("mask", { id, maskUnits: "userSpaceOnUse", x: -200, y: -600, width: 400, height: 680 }, g);
      el("rect", { x: -200, y: -600, width: 400, height: 680, fill: "#fff" }, mascara);
      const mordida = grupo(mascara), dentes = [[112, -196, 34], [82, -168, 31], [66, -134, 31], [72, -98, 31], [94, -66, 32], [122, -130, 60]].map(([x, y, r]) => el("circle", { cx: x, cy: y, r, fill: "#000" }, mordida));
      const tudo = grupo(g), pilha = grupo(tudo, { mask: `url(#${id})` });
      const D = LARANJA, camada = (altura, desenhar) => { const c = grupo(pilha); desenhar(c); return { c, altura }; };
      const camadas = [
        camada(36, c => { cheio(c, "M-108 -36H108C112 -8 96 0 74 0H-74C-96 0 -112 -8 -108 -36Z", D, { duplo: true }); }),
        camada(30, c => { cheio(c, "M-104 0C-122 -8 -118 -28 -100 -30H100C118 -28 122 -8 104 0Z", "#d6885a", { duplo: true }); tr(c, "M-76 -17h12M-34 -12h14M12 -19h12M54 -13h14M-50 -22h6M34 -9h8", "#d6885a"); }),
        camada(9, c => { cheio(c, "M-112 -9H112L92 1L78 -1L62 24L46 0L-14 1L-30 17L-46 0L-84 1Z", AMARELO, { duplo: true }); }),
        camada(17, c => { cheio(c, "M-104 0C-112 -6 -110 -16 -100 -17H-6C4 -14 4 -4 -4 0ZM6 0C-2 -6 0 -15 8 -17H100C110 -14 112 -5 104 0Z", VERMELHO); tr(c, "M-80 -9h10M-46 -8h10M30 -8h10M66 -9h10", VERMELHO); }),
        camada(15, c => { cheio(c, "M-118 -4Q-106 -22 -92 -8Q-78 -24 -62 -8Q-46 -23 -30 -8Q-14 -24 2 -8Q18 -23 34 -8Q50 -24 64 -8Q80 -23 94 -8Q108 -22 118 -4Q100 8 86 0Q70 10 54 0Q38 10 22 0Q6 10 -10 0Q-26 10 -42 0Q-58 10 -74 0Q-92 9 -118 -4Z", VERDE); }),
        camada(66, c => { cheio(c, "M-108 0C-120 -44 -70 -68 0 -68C70 -68 120 -44 108 0Q0 8 -108 0Z", D, { duplo: true }); tr(c, "M-58 -40l7 -4M-26 -54l8 -1M8 -44l8 2M38 -54l7 3M64 -36l6 4M-2 -28l8 0M-78 -22l6 -4", AMARELO); })
      ];
      let soma0 = 0; camadas.forEach(k => { k.y = -soma0; soma0 += k.altura; });
      const palito = grupo(pilha); tr(palito, "M0 0V-62", BRANCO); const bandeira = cheio(palito, "M0 -62L42 -50L0 -36Z", VERDE);
      const rotulo = [[0, 0], [1, 1], [2, 2], [3, 3], [4, 4]].map(([c, i]) => {
        const alvoY = 352 + camadas[c].y - camadas[c].altura / 2, y = 318 - i * 47, cor = [D, "#d6885a", AMARELO, VERMELHO, VERDE][i], gr = grupo(g);
        const linha = tr(gr, `M${X + 116} ${alvoY}C${X + 146} ${alvoY} ${X + 134} ${y - 6} ${X + 164} ${y - 6}`, cor, { "stroke-width": 2 });
        return { linha, nome: texto(gr, X + 172, y, nomes[i], 22, cor, "start"), gr };
      });
      const pancada = [-1, 1].map(k => tr(g, `M${X + k * 128} 336l${k * 20} -10M${X + k * 130} 348h${k * 24}`, SUAVE)), solta = vapor(g, [X - 60, X, X + 56], 124);
      const nhac = texto(g, 0, 0, nomes[5], 46, AMARELO), farelo = confetes(g, 14, 9, [LARANJA, AMARELO]);
      const cai = i => .05 + i * .075;
      return (t, s) => {
        let aperto = 0;
        camadas.forEach((k, i) => { const d = (t - cai(i) - .045) * 9; if (d > 0) aperto += .13 * Math.exp(-5 * d) * cos(15 * d); });
        const some = ir(t, .83, .835, "lin");
        pos(tudo, X + 5 * janela(t, .82, .835, .84, .87) * sen(s * 60), 352, 0, 1 + aperto * .5, 1 - aperto);
        camadas.forEach((k, i) => { const a = cai(i), u = ir(t, a, a + .045, "entra2"); pos(k.c, 0, k.y - 360 * (1 - u), (1 - u) * (i % 2 ? 14 : -14)); ver(k.c, u * 6); });
        const f = ir(t, .5, .535, "entra2"); pos(palito, 0, -soma0 + 6 - 160 * (1 - f)); ver(palito, f * 4); bandeira.setAttribute("transform", `skewY(${fmt(5 * sen(s * 7))})`);
        const ultimo = Math.max(...camadas.map((k, i) => { const d = t - cai(i) - .045; return d > 0 ? Math.exp(-45 * d) : 0; })); pancada.forEach(p => ver(p, ultimo * 1.4 - .2));
        rotulo.forEach((o, i) => { const u = ir(t, cai(i) + .05, cai(i) + .1); revelar(o.linha, u); ver(o.nome, u); });
        solta(s, ir(t, .52, .58) * (1 - some));
        mordida.setAttribute("opacity", some ? 1 : 0);
        const n = ir(t, .83, .87, "passa"); nhac.setAttribute("transform", `translate(${X + 118} 128) rotate(-9) scale(${Math.max(.001, n).toFixed(3)})`); ver(nhac, n);
        rotulo.forEach(o => ver(o.gr, 1 - .75 * some)); farelo(X + 92, 236, (t - .83) * 9, 1.3);
      };
    }
  };

  cenasVivas.pizzaiolo = {
    nome: "Pizzaiolo", nicho: "restaurantes", busca: "pizza pizzaria massa queijo forno chef italiano fatia", duracao: 9500, parada: .85,
    textos: ["pizza na mesa!"],
    montar(g, [frase]) {
      chaoReto(g);
      const chef = ator(g, { vista: "frente", chave: "chef", escala: .92 }), avental = parte(caminho(chef.L.roupa, "", BRANCO, { fill: FUNDO }), "avental"), laco = parte(caminho(chef.L.roupa, "", LARANJA), "laco");
      cheio(chef.cabeca, "M-19 -14L-21 -30C-44 -36 -32 -62 -14 -55C-8 -70 14 -69 16 -55C36 -60 42 -34 21 -30L19 -14Q0 -9 -19 -14Z", BRANCO, { duplo: true }); tr(chef.cabeca, "M0 3Q-8 -2 -14 5M0 3Q8 -2 14 5", LARANJA, { "stroke-width": 4.2 });
      cheio(g, "M318 296H622V312H318ZM340 312V350M600 312V350", LARANJA, { duplo: true });
      const massa = grupo(g), disco = cheio(massa, "M-1 0a1 1 0 1 0 2 0a1 1 0 1 0 -2 0Z", AMARELO, { amplitude: 0, "vector-effect": "non-scaling-stroke", "stroke-width": 3.6 });
      const pintas = Array.from({ length: 5 }, () => tr(massa, "M-4 0H4", AMARELO));
      // pizza pronta, em perspectiva (rx 118, ry 38); a fatia da frente sai
      const pizza = grupo(g, { transform: "translate(470 276)" }), RX = 118, RY = 38, em = (a, r = 1) => [RX * r * cos(a), RY * r * sen(a)];
      const a0 = .95, a1 = 1.95, arcoP = (de, ate, r) => { const p = []; for (let i = 0; i <= 26; i++) p.push(em(mistura(de, ate, i / 26), r)); return p; };
      const corpo = grupo(pizza);
      cheio(corpo, linhas([[0, 0], ...arcoP(a1, a0 + T, 1)]) + "Z", LARANJA, { "stroke-width": 3.4 }); tr(corpo, linhas(arcoP(a1, a0 + T, .86)), AMARELO);
      const fios = [0, 1, 2, 3].map(() => tr(pizza, "", AMARELO, { reto: true })), fatia = grupo(pizza);
      cheio(fatia, linhas([[0, 0], ...arcoP(a0, a1, 1)]) + "Z", LARANJA, { "stroke-width": 3.4 }); tr(fatia, linhas(arcoP(a0, a1, .86)), AMARELO);
      const cobertura = [[2.5, .6, 0], [3.4, .66, 0], [4.3, .6, 0], [5.2, .66, 0], [6.1, .62, 0], [1.45, .62, 1], [2.9, .28, 0], [5.6, .26, 0]].map(([a, r, f], i) => { const c = grupo(f ? fatia : corpo), p = em(a, r); cheio(c, "M-12 0C-12 -7 12 -7 12 0C12 7 -12 7 -12 0ZM-4 -1h.5M4 1h.5", VERMELHO, { "stroke-width": 2.6 }); return { c, p, i }; });
      const folhas = [[2.1, .72], [3.9, .36], [4.8, .74], [.4, .5]].map(([a, r], i) => { const c = grupo(corpo), p = em(a, r); tr(c, "M-9 2Q0 -9 9 0Q0 6 -9 2L4 0", VERDE, { "stroke-width": 2.6 }); return { c, p, i: i * 2 + 1 }; });
      const solta = vapor(g, [420, 470, 520], 226), dizer = texto(g, 470, 74, frase, 29, VERDE);
      const farinha = Array.from({ length: 12 }, () => tr(g, "M0 0h.6", BRANCO, { "stroke-width": 3.4 })), CXF = 168;
      const lances = [[.06, .17, 78], [.2, .31, 100], [.34, .45, 118]];
      return (t, s) => {
        const vai = ir(t, .48, .56, "lin"), naMesa = vai >= 1;
        let h = 0, noAr = false, mola = 0, ar = 0; // ar: 0 na mão, 1 no alto; a massa sai e volta sem tranco
        lances.forEach(([a, b, alto]) => { if (entre(t, a, b)) { const v = (t - a) / (b - a); h = alto * 4 * v * (1 - v); noAr = true; ar = sen(Math.PI * v); } mola += janelas(t, [[a - .03, a], [b, b + .03]], 15); });
        const raio = 34 + 24 * ir(t, .07, .16) + 26 * ir(t, .21, .3) + 32 * ir(t, .35, .44), y0 = 142;
        const mx = mistura(CXF, 470, vai), my = naMesa ? 276 : vai > 0 ? mistura(y0, 276, vai) - 90 * sen(Math.PI * vai) : y0 + mola - h;
        const inclina = vai > 0 ? mistura(.27, 38 / 118, vai) + .05 * sen(Math.PI * vai) : .27 + ar * (.07 + .16 * sen(s * 5));
        pos(massa, mx, my, 12 * sen(s * 4) * ar);
        const rx = Math.min(118, raio + 2 * vai), ry = naMesa ? 38 : rx * inclina; disco.setAttribute("transform", `scale(${fmt(rx)} ${fmt(ry)})`);
        pintas.forEach((p, k) => { const a = s * 9 + T * k / 5; pos(p, rx * .62 * cos(a), ry * .62 * sen(a)); });
        ver(massa, 1 - ir(t, .57, .6));
        const abre = Math.min(46, raio * .62), solto = ir(t, .5, .56), orgulho = ir(t, .74, .79), alto = -194 + mola + 8 * ar;
        const j = chef(emPe(mistura([-abre, alto], [-26, -92], solto), mistura(mistura([abre, alto], [26, -92], solto), [58, -128], orgulho), { quadril: [0, -82 + mola * .5], cabeca: noAr ? .05 * sen(s * 5) : .1 * solto, boca: noAr ? "o" : orgulho > .5 ? "aberto" : "sorriso",
          bracos: [mao(porFora(mistura([-abre, alto], [-26, -88], solto), -1, solto, mola * .5 - 132), solto > .5 ? 1 : -1), mao(porFora(mistura(mistura([abre, alto], [26, -88], solto), [60, -132], orgulho), 1, solto * (1 - orgulho), mola * .5 - 132), solto * (1 - orgulho) > .5 ? -1 : 1)] }), CXF, CHAO);
        const q = j.quadril; tracar(avental, `M${p1([q[0] - 11, q[1] - 38])}H${fmt(q[0] + 11)}L${p1([q[0] + 21, q[1] - 6])}L${p1([q[0] + 23, q[1] + 36])}H${fmt(q[0] - 23)}L${p1([q[0] - 21, q[1] - 6])}Z`); tracar(laco, `M${p1([q[0] - 21, q[1] - 6])}H${fmt(q[0] + 21)}`);
        ver(pizza, ir(t, .57, .6));
        [...cobertura, ...folhas].forEach(o => { const a = .59 + .014 * o.i, u = ir(t, a, a + .035, "entra2"), d = (t - a - .035) * 9.5, quica = d > 0 ? 6 * Math.exp(-6 * d) * Math.abs(sen(14 * d)) : 0; pos(o.c, o.p[0], o.p[1] - 210 * (1 - u) - quica, 160 * (1 - u)); ver(o.c, u * 6); });
        const puxa = ir(t, .77, .84), dx = 24 * puxa, dy = -74 * puxa + 4 * sen(s * 3) * puxa; pos(fatia, dx, dy, -5 * puxa);
        fios.forEach((f, k) => { const a = mistura(a0 + .12, a1 - .12, k / 3), p = em(a, .42 + .1 * (k % 2)), z = soma(p, [dx, dy]), m = [(p[0] + z[0]) / 2 + (k - 1.5) * -5, (p[1] + z[1]) / 2 + 16]; f.setAttribute("d", `M${p1(p)}Q${p1(m)} ${p1(z)}`); f.setAttribute("stroke-width", fmt(6 - 3.6 * puxa)); ver(f, puxa * 3); });
        solta(s, ir(t, .7, .76)); const u = ir(t, .72, .78, "passa"); dizer.setAttribute("transform", `translate(470 74) scale(${Math.max(.001, u).toFixed(3)}) translate(-470 -74)`); ver(dizer, u);
        farinha.forEach((f, k) => { const d = (t - .56) * 9.5, a = Math.PI * (k + .5) / 12; pos(f, 470 + (110 + 60 * d) * cos(a), 284 - 60 * d * sen(a) + 60 * d * d); ver(f, d > 0 ? 1 - d : 0); });
      };
    }
  };

  cenasVivas.entrega_a_jato = {
    nome: "Entrega a jato", nicho: "restaurantes", busca: "delivery moto motoboy ifood pedido lanche rápido rua cidade", duracao: 6400, parada: .2, ciclo: true,
    textos: ["seu pedido está chegando"],
    montar(g, [aviso], id) {
      const D = 1280, RUA = 344, tela = recorte(g, id, 14, 8, 612, 384);
      const r = sorteio(9), cidade = (pai, larg, altos, cor, janelas) => { const c = grupo(pai); let x = 0, d = "", j = ""; altos.forEach(([w, h]) => { d += `M${x} ${RUA - 26}V${RUA - 26 - h}H${x + w}V${RUA - 26}`; if (janelas) for (let y = RUA - 12 - h; y < RUA - 60; y += 34) for (let k = 14; k < w - 14; k += 26) if (r() > -.3) j += `M${x + k} ${y}h10v13h-10Z`; x += w + 10; }); tr(c, d, cor, { "stroke-width": 2.6 }); if (j) tr(c, j, "#8a6034", { "stroke-width": 1.8, amplitude: .5 }); return c; };
      const longe = [0, 1].map(() => cidade(tela, 640, [[82, 128], [64, 176], [96, 106], [58, 196], [88, 140], [70, 168], [122, 116]], "#22392d"));
      const perto = [0, 1].map(() => cidade(tela, 640, [[96, 84], [70, 118], [110, 62], [84, 100], [74, 76], [146, 92]], CINZA, true));
      const lua = grupo(tela); cheio(lua, "M0 -26C-34 -26 -34 26 0 26C-14 14 -14 -14 0 -26Z", AMARELO); pos(lua, 74, 60);
      tr(tela, `M0 ${RUA - 26}H640M0 ${RUA + 30}H640`, BRANCO, { duplo: true }); const faixas = [0, 1].map(() => { let d = ""; for (let x = 0; x < 640; x += 80) d += `M${x} ${RUA + 14}h42`; return tr(tela, d, AMARELO); });
      const postes = [0, 1].map(() => { const p = grupo(tela); tr(p, `M0 ${RUA - 26}V150Q0 132 18 132H34`, SUAVE); cheio(p, "M24 132H50L45 142H29Z", AMARELO); el("path", { d: `M28 143L-6 ${RUA - 28}H82L46 143Z`, fill: AMARELO, opacity: .05 }, p); return p; });
      const vento = Array.from({ length: 6 }, (_, k) => tr(tela, `M0 0H${46 + 14 * (k % 3)}`, k % 2 ? VERDE : SUAVE)), fumaca = Array.from({ length: 6 }, () => cheio(tela, bola(9), SUAVE, { "stroke-width": 2 }));
      const pedra = grupo(tela); cheio(pedra, "M-20 0Q-14 -14 0 -13Q15 -13 20 0Z", BRANCO);
      const moto = grupo(tela), rodas = [-62, 66].map(x => { const o = grupo(moto, { transform: `translate(${x} -24)` }); cheio(o, bola(24), BRANCO, { "stroke-width": 4 }); return tr(o, bola(7) + "M0 -19V-8M0 8V19M-19 0H-8M8 0H19", SUAVE, { "stroke-width": 2.4 }); });
      const corpo = grupo(moto);
      cheio(corpo, "M-92 -46C-88 -74 -34 -76 -16 -66L-8 -34H22L40 -96L54 -100L76 -48C54 -52 44 -40 40 -20H-34C-36 -44 -62 -56 -92 -46Z", LARANJA, { duplo: true, "stroke-width": 3.6 }); cheio(corpo, "M-76 -68Q-46 -84 -10 -70L-14 -62Q-46 -70 -74 -62Z", BRANCO); tr(corpo, "M44 -98L36 -116L20 -118", BRANCO, { "stroke-width": 4 }); cheio(corpo, "M52 -92a8 8 0 1 0 16 0a8 8 0 1 0 -16 0Z", AMARELO);
      const farol = el("path", { d: "M68 -96L330 -132V6L68 -86Z", fill: AMARELO, opacity: .09 }, corpo);
      const bau = grupo(corpo), lanche = grupo(bau); cheio(lanche, "M-21 0H21Q21 9 12 9H-12Q-21 9 -21 0ZM-23 -5H23M-21 -10C-20 -30 20 -30 21 -10ZM-8 -20l4 -1M6 -21l4 2", AMARELO, { "stroke-width": 2.6 });
      cheio(bau, "M-31 -54H31V0H-31Z", VERDE, { duplo: true, "stroke-width": 3.4 }); icone(bau, 0, -26, "coracao", 32, VERDE); const tampa = grupo(bau); cheio(tampa, "M0 0H66V-9H0Z", VERDE);
      const piloto = ator(corpo, { escala: .78, cor: BRANCO, chave: "piloto" }); cheio(piloto.cabeca, "M-24 5C-29 -34 24 -36 25 -8L6 -9L4 6Z", VERDE, { duplo: true }); const cachecol = parte(tr(piloto.L.fundo, "", VERMELHO, { "stroke-width": 5 }), "cachecol");
      const balao = grupo(g); caixa(balao, 246, 22, 366, 74, VERDE, { vazia: true }); texto(balao, 429, 51, aviso, 20, VERDE); tr(balao, "M282 76H560", CINZA, { "stroke-dasharray": "none" });
      const feito = tr(balao, "M282 76H560", VERDE, { "stroke-width": 4.4, amplitude: .8 }), ponto = grupo(balao); el("path", { d: bola(7), fill: LARANJA }, ponto); const pino = grupo(balao); icone(pino, 0, 0, "pino_de_mapa", 32, LARANJA);
      return (t, s) => {
        longe.forEach((c, i) => pos(c, 640 * i - 640 * t, 0)); perto.forEach((c, i) => pos(c, 640 * i - 640 * frac(2 * t), 0)); faixas.forEach((f, i) => pos(f, 640 * i - 640 * frac(4 * t), 0));
        postes.forEach((p, i) => pos(p, 700 - 800 * frac(2 * t + i / 2), 0));
        vento.forEach((v, k) => { const u = frac(t * 8 + k * .37); pos(v, 660 - 760 * u, 128 + (k * 47) % 190); ver(v, .55 * sen(Math.PI * u)); });
        // a pedra passa em t = 0.5: a roda da frente sobe, depois a de trás, e o lanche pula da caixa
        const xp = 292 + 66 + 2400 * (.5 - t); pos(pedra, xp, RUA); ver(pedra, xp > -40 && xp < 680 ? 1 : 0);
        const salto = janelas(t, [[.5, .64]], 46), giro = -13 * sen(Math.PI * limitar((t - .49) / .09, 0, 1)) + 7 * sen(Math.PI * limitar((t - .58) / .08, 0, 1)), chega = t > .64 ? 7 * Math.exp(-22 * (t - .64)) * cos(90 * (t - .64)) : 0;
        pos(moto, 292, RUA - salto, giro); rodas.forEach(o => o.setAttribute("transform", `rotate(${fmt(360 * 14 * t % 360)})`));
        pos(corpo, 0, 1.4 * sen(T * 24 * t) + chega);
        const v = limitar((t - .52) / .2, 0, 1), voa = 4 * v * (1 - v); pos(bau, -68, -74, 0, 1, 1); pos(lanche, 0, -34 - 108 * voa, 360 * EASE.io2(v)); ver(lanche, v > 0 && v < 1 ? 1 : 0);
        pos(tampa, -33, -54, -105 * ir(t, .515, .545) * (1 - ir(t, .7, .725, "entra2")));
        const olha = janela(t, .55, .58, .68, .72);
        const j = piloto({ quadril: [-6, -46 - .25 * salto], tronco: .2 - .1 * olha, cabeca: -.16 - .3 * olha, boca: v > 0 && v < 1 ? "o" : "sorriso", bracos: [mao([53, -96]), mao([57, -98])], pernas: [{ tornozelo: [44, 12] }, { tornozelo: [38, 12] }] }, -24, -32);
        const n = j.pescoco, o = k => 7 * sen(T * 12 * t - k); tracar(cachecol, `M${p1(n)}Q${p1([n[0] - 18, n[1] + o(1)])} ${p1([n[0] - 34, n[1] + 4 + o(2)])}T${p1([n[0] - 66, n[1] + 6 + o(3.6)])}`);
        ver(farol, .1);
        fumaca.forEach((f, k) => { const u = frac(t * 10 + k / 6); pos(f, 196 - 100 * u, RUA - 22 - 16 * u - salto * (1 - u), 0, .4 + u); ver(f, .8 * (1 - u)); });
        const a = .04 + .96 * t, volta = janela(t, 0, .04, .97, 1); revelar(feito, a); pos(ponto, 282 + 278 * a, 76); pos(pino, 572, 66 - 5 * Math.abs(sen(T * 4 * t))); ver(feito, volta); ver(ponto, volta);
      };
    }
  };

  // ----- ferramentas para os outros arquivos de cenas (cenas-consultoria.js etc.) -----
  const cresce = (no, x, y, u, giro = 0) => { pos(no, x, y, giro, Math.max(.001, u)); ver(no, u * 4); };
  // texto que cresce no lugar: f(u, giro)
  const letreiro = (pai, x, y, frase, tam, cor = VERDE) => { const g = grupo(pai); texto(g, 0, 0, frase, tam, cor); return (u, giro = 0) => cresce(g, x, y, u, giro); };
  const moedinha = pai => { const m = grupo(pai); cheio(m, bola(13), LARANJA); tr(m, "M4 -5Q-5 -8 -4 -2Q5 1 4 5Q-3 8 -5 4M0 -9V9", LARANJA, { "stroke-width": 2, amplitude: .3 }); return m; };
  const lanchinho = pai => { const l = grupo(pai); cheio(l, "M-21 0H21Q21 9 12 9H-12Q-21 9 -21 0Z", LARANJA, { "stroke-width": 2.6 }); tr(l, "M-23 -5H23", VERDE); cheio(l, "M-21 -10C-20 -30 20 -30 21 -10ZM-8 -20l4 -1M6 -21l4 2", LARANJA, { "stroke-width": 2.6 }); return l; };
  const cursor = pai => { const d = grupo(pai); cheio(d, "M0 0L4 34L13 26L21 42L29 38L21 23L33 21Z", BRANCO, { "stroke-width": 3.2 }); return d; };
  const coroa = pai => { const c = grupo(pai); cheio(c, "M-24 12L-28 -14L-12 -2L0 -20L12 -2L28 -14L24 12Z", AMARELO); return c; };
  // raios em volta de 0,0
  const raios = (pai, n, r1, r2, cor = AMARELO) => { const g = grupo(pai); for (let k = 0; k < n; k++) { const a = T * k / n; tr(g, `M${fmt(r1 * cos(a))} ${fmt(r1 * sen(a))}L${fmt(r2 * cos(a))} ${fmt(r2 * sen(a))}`, cor); } return g; };
  Object.assign(kitCenas, { torto, tortos, CHAO, SUAVE, AMARELO, VERMELHO, T, sen, cos, grupo, tr, cheio, pos, ver, ir, entre, janela, revelar, bola, linhas, escreve, milhar, placar, recorte, ator,
    pes, mao, porFora, emPe, confetes, olhos, chaoReto, vapor, capelo, cresce, letreiro, moedinha, lanchinho, cursor, coroa, raios });
})();
// ===== fim do addon cenas-nichos =====
