// ===== ADDON: EFEITOS EXTRAS (giz, metamorfose e cenas-kit) =====
// Roda no mesmo escopo do motor, depois de CENAS e efeito() e antes do BLOCO 2.
// Usa do motor: el, risco, caixa, texto, seta, icone, amao, lerCaminho, sorteio, misturar, efeitos, efeito, pecas e atletas.
// O CSS abaixo precisa estar na página: scripts/build.mjs coloca no fim do estilo do modelo.
//
//   maoComGiz(g, [[100, 300], [250, 260], [400, 300]], { cor: LARANJA });
//   efeito(icone(g, 700, 390, "estrela"), "giz");            // ou "apagar_giz"
//   metamorfose(g, formasGiz.semente, formasGiz.arvore, { x: 700, y: 390, depois: [formasGiz.grafico] });
//   cenasKit.fabrica(g, 700, 410, 1, { titulo: "fábrica" });
//
// Tudo sai igual a cada abertura (sementes fixas). Com "reduzir movimento" ligado, fica o desenho pronto e parado.

const EFEITOS_EXTRAS_CSS = `
  /* ----- efeitos extras: giz, metamorfose e cenas-kit ----- */
  .po-giz path { opacity:0; }
  .mao-com-giz:not(.ciclo) .giz-mao { opacity:0; }
  @media (prefers-reduced-motion:no-preference) {
    .po-giz path.grao { animation:po_de_giz var(--volta) linear var(--vez) infinite backwards; }
    .desenha .po-giz path.grao { animation-delay:calc(var(--inicio) + .75s + var(--vez)); }
    .mao-com-giz .po-giz path.grao { animation:none; }
    .mao-com-giz.ciclo path.giz-traco, .desenha .mao-com-giz path.giz-traco {
      animation:var(--traco) var(--volta) linear calc(var(--inicio, 0ms) + var(--espera)) var(--vezes) backwards; }
    .mao-com-giz.ciclo .giz-mao, .desenha .mao-com-giz .giz-mao {
      animation:var(--rota) var(--volta) linear calc(var(--inicio, 0ms) + var(--espera)) var(--vezes) backwards; }
    .mao-com-giz.ciclo .po-giz path.grao, .desenha .mao-com-giz .po-giz path.grao {
      animation:po_de_giz var(--volta) linear calc(var(--inicio, 0ms) + var(--espera) + var(--vez)) var(--vezes) backwards; }
    .desenha .mao-com-giz .giz-mao path { animation:none; }
    .anima-kit { transform-box:fill-box; transform-origin:var(--eixo, center); animation:var(--anima) infinite; }
    .peca:not(.visivel) :is(.anima-kit, .giz-mao, path.giz-traco, .po-giz path.grao) { animation:none !important; }
  }
  @keyframes giz {
    0%,10% { opacity:1; clip-path:inset(-8% -8% -8% -8%) fill-box; }
    16% { opacity:0; clip-path:inset(-8% -8% -8% -8%) fill-box; }
    16.1% { opacity:0; clip-path:inset(-8% 108% -8% -8%) fill-box; }
    17% { opacity:1; clip-path:inset(-8% 108% -8% -8%) fill-box; }
    60%,100% { opacity:1; clip-path:inset(-8% -8% -8% -8%) fill-box; }
  }
  @keyframes apagar_giz {
    0%,25% { opacity:1; clip-path:inset(-8% -8% -8% -8%) fill-box; }
    60% { opacity:.8; clip-path:inset(-8% -8% -8% 108%) fill-box; }
    78% { opacity:0; clip-path:inset(-8% -8% -8% 108%) fill-box; }
    78.1% { opacity:0; clip-path:inset(-8% -8% -8% -8%) fill-box; }
    92%,100% { opacity:1; clip-path:inset(-8% -8% -8% -8%) fill-box; }
  }
  @keyframes po_de_giz {
    0% { opacity:0; transform:none; }
    2% { opacity:.85; transform:none; animation-timing-function:ease-in; }
    24%,100% { opacity:0; transform:translate(var(--vento), var(--queda)); }
  }
  @keyframes giz_traco {
    0% { stroke-dasharray:1; stroke-dashoffset:1; }
    70%,100% { stroke-dasharray:1; stroke-dashoffset:0; }
  }
  @keyframes giz_traco_ciclo {
    0% { stroke-dasharray:1; stroke-dashoffset:1; opacity:1; }
    70% { stroke-dasharray:1; stroke-dashoffset:0; }
    90% { stroke-dasharray:1; stroke-dashoffset:0; opacity:1; }
    98%,100% { stroke-dasharray:1; stroke-dashoffset:0; opacity:0; }
  }
  @keyframes kit_fumaca {
    0% { opacity:0; transform:translate(0, 10px) scale(.6); }
    30% { opacity:.9; }
    100% { opacity:0; transform:translate(9px, -16px) scale(1.12); }
  }
  @keyframes kit_esteira { to { transform:translateX(150px); } }
  @keyframes kit_esteira_entra { 0% { opacity:0; } 25%,100% { opacity:1; } 100% { transform:translateX(150px); } }
  @keyframes kit_esteira_sai { 0%,70% { opacity:1; } 100% { opacity:0; transform:translateX(150px); } }
  @keyframes kit_girar { to { transform:rotate(360deg); } }
  @keyframes kit_girar_volta { to { transform:rotate(-360deg); } }
  @keyframes kit_vaivem { 0%,100% { transform:rotate(-4deg); } 50% { transform:rotate(5deg); } }
  @keyframes kit_flutuar { 0%,100% { transform:translateY(5px); } 50% { transform:translateY(-6px); } }
  @keyframes kit_deriva { 0%,100% { transform:translateX(-12px); } 50% { transform:translateX(12px); } }
  @keyframes kit_chama { 0%,100% { transform:scale(1); } 22% { transform:scale(.94,.84); } 47% { transform:scale(1.03,1.06); } 71% { transform:scale(.97,.9); } }
  @keyframes kit_brilho { 0%,100% { opacity:1; } 50% { opacity:.25; } }
  @keyframes kit_janela { 0%,46%,96%,100% { opacity:1; } 50%,92% { opacity:.18; } }
  @keyframes kit_passeio { 0% { opacity:0; transform:none; } 6%,92% { opacity:1; } 100% { opacity:0; transform:translateX(1110px); } }
`;

Object.assign(efeitos, { giz: "giz 3.6s linear", apagar_giz: "apagar_giz 3.6s linear" });
// Nomes para a biblioteca do quadro; o build soma estes aos rótulos do motor.
const rotulosExtras = { giz: "riscar com giz", apagar_giz: "apagar o giz" };

// ----- pó de giz: grãos que caem quando o giz (ou o apagador) passa por eles -----
// pontos: [x, y, momento em ms dentro da volta]
function poDeGiz(pai, pontos, { cor = BRANCO, tam = 2, queda = 26, volta = 3600, semente = 7 } = {}) {
  const g = el("g", { class: "po-giz", "pointer-events": "none", "aria-hidden": "true" }, pai), r = sorteio(semente);
  g.style.setProperty("--volta", volta + "ms");
  for (const [x, y, vez] of pontos) {
    const grao = risco(g, `M${fmt(x + r() * tam)} ${fmt(y + r() * tam)}l${fmt(tam * .3)} ${fmt(tam * .2)}`, cor,
      { class: "grao", "stroke-width": fmt(tam * (1 + r() * .35)), amplitude: .1 });
    grao.style.cssText = `--vez:${Math.round(vez)}ms;--vento:${fmt(r() * queda * .35)}px;--queda:${fmt(queda * (1 + r() * .3))}px`;
  }
  return g;
}

// efeito(alvo, "giz") e efeito(alvo, "apagar_giz") usam o mesmo caminho do motor e ganham o pó.
const efeitoDoMotor = efeito;
efeito = function (alvo, nome) {
  alvo.querySelector(":scope > .po-giz")?.remove();
  efeitoDoMotor(alvo, nome);
  if (nome !== "giz" && nome !== "apagar_giz") return alvo;
  let b;
  try { b = alvo.getBBox(); } catch { return alvo; }
  if (!b.width || !b.height) return alvo; // ainda fora da página: fica só o traço
  const [comeco, trecho] = nome === "giz" ? [.17, .43] : [.25, .35], volta = 3600, n = 12;
  const r = sorteio(misturar(nome)), lado = Math.max(b.width, b.height);
  const pontos = Array.from({ length: n }, (_, k) => {
    const f = (k + .5) / n;
    return [b.x + b.width * f, b.y + b.height * (.55 + r() * .35), volta * (comeco + trecho * f)];
  });
  poDeGiz(alvo, pontos, { tam: lado * (nome === "giz" ? .025 : .034), queda: lado * .3, volta, semente: misturar(nome) });
  return alvo;
};

// ----- mão que desenha com giz -----
// Curva suave que passa por todos os pontos; suave: false liga os pontos com retas.
function caminhoPorPontos(pontos, suave = true) {
  let d = "M" + p1(pontos[0]);
  for (let i = 1; i < pontos.length; i++) {
    const a = pontos[i - 1], b = pontos[i];
    if (!suave) { d += "L" + p1(b); continue; }
    const antes = pontos[i - 2] || a, depois = pontos[i + 1] || b;
    d += `C${p1(soma(a, vezes(menos(b, antes), 1 / 6)))} ${p1(menos(b, vezes(menos(depois, a), 1 / 6)))} ${p1(b)}`;
  }
  return d;
}
// A ponta do giz fica em 0,0 e a mão desce para a direita (cerca de 75 x 80 com escala 1).
function desenharMaoGiz(pai, corMao, corGiz) {
  const c = (d, extra = {}) => risco(pai, d, corMao, { "stroke-width": 2.6, amplitude: .7, "stroke-linejoin": "round", ...extra });
  risco(pai, "M1.5 1.5L25 25", corGiz, { "stroke-width": 7, amplitude: .5 });
  // punho, palma e polegar em um contorno só; depois, os dedos dobrados sobre o giz
  c("M50 80C42 70 26 64 20 50C16 41 13 32 17 27C21 23 27 26 30 32C29 23 30 15 36 14C41 13 44 17 45 22C48 18 54 19 56 25C60 23 65 26 66 32C70 44 68 54 74 64Z", { fill: FUNDO });
  c("M30 32Q32 40 38 42M45 22Q47 29 45 35M56 25Q57 32 55 37M19 45Q25 47 29 42");
  c("M46 84L78 65", { stroke: LARANJA, "stroke-width": 3.4 });
}
let idMaoGiz = 0;
// pontos: um traço contínuo [[x, y], ...]. Para vários traços, chame de novo com outro atraso.
// opcoes: cor, corMao, duracao (ms do traço), atraso (ms), escala (da mão), espessura, suave, semente e
// repetir (true: em ciclo; false: desenha uma vez, na entrada da peça, e a mão sai).
function maoComGiz(g, pontos, opcoes = {}) {
  const { cor = BRANCO, corMao = BRANCO, duracao = 1800, atraso = 0, escala = 1, espessura = 4, suave = true, repetir = false } = opcoes;
  const grupo = el("g", { class: "mao-com-giz" + (repetir ? " ciclo" : "") }, g);
  if (!pontos || pontos.length < 2) return grupo;
  const base = caminhoPorPontos(pontos, suave), semente = opcoes.semente ?? misturar(base);
  const traco = risco(grupo, amao(base, { semente, amplitude: 1.6 }), cor, { reto: true, class: "giz-traco", "stroke-width": espessura, "stroke-linejoin": "round" });
  const total = traco.getTotalLength(), volta = Math.round(duracao / .7), rota = "rota_giz_" + (++idMaoGiz);
  const em = f => { const p = traco.getPointAtLength(total * f); return [p.x, p.y]; };
  const variaveis = { "--volta": volta + "ms", "--espera": atraso + "ms", "--vezes": repetir ? "infinite" : 1,
    "--traco": repetir ? "giz_traco_ciclo" : "giz_traco", "--rota": rota };
  for (const [nome, valor] of Object.entries(variaveis)) grupo.style.setProperty(nome, valor);

  // A mão percorre o próprio traço: mesmos 70% da volta e mesmo ritmo, com um leve jogo de punho.
  const r = sorteio(semente), N = limitar(Math.ceil(total / 14), 12, 60), fim = em(1);
  const pos = ([x, y], giro = 0) => `transform:translate(${fmt(x)}px,${fmt(y)}px) rotate(${fmt(giro)}deg)`;
  let quadros = `0%{opacity:0;${pos(em(0))}}2%{opacity:1}`;
  for (let i = 1; i <= N; i++) quadros += `${(70 * i / N).toFixed(2)}%{${pos(em(i / N), i === N ? 0 : r() * 3)}}`;
  quadros += `82%{opacity:1;${pos(soma(fim, [10, 8]))}}92%,100%{opacity:0;${pos(soma(fim, [26, 20]))}}`;
  el("style", {}, grupo).textContent = `@keyframes ${rota}{${quadros}}`;

  const n = limitar(Math.round(total / 24), 6, 26);
  poDeGiz(grupo, Array.from({ length: n }, (_, k) => {
    const f = (k + .5) / n;
    return [...soma(em(f), [0, espessura]), f * duracao];
  }), { cor, tam: Math.max(1.6, espessura * .55), queda: 30 * escala, volta, semente: semente + 1 });
  const mao = el("g", { class: "giz-mao", transform: `translate(${p1(fim)})` }, grupo);
  desenharMaoGiz(el("g", { transform: `scale(${escala})` }, mao), corMao, cor);
  return grupo;
}

// ----- metamorfose de giz -----
// Formas prontas, centradas em 0,0 e com cerca de 200 de altura.
const formasGiz = {
  semente: "M0 62C-34 44 -32 0 0 -18C32 0 34 44 0 62ZM0 -18Q3 -38 20 -44",
  arvore: "M0 22C-58 36 -88 -18 -52 -46C-54 -92 8 -104 24 -76C68 -84 88 -20 52 0C46 20 20 28 0 22ZM0 98Q-4 60 0 22",
  grafico: "M-72 90V38H-40V90ZM-94 -88V98H98M-14 90V-4H18V90ZM44 90V-52H76V90Z"
};
// Transforma um subcaminho em linha densa que pode ser lida por comprimento (u de 0 a 1).
function medirTraco(sub) {
  const pts = [sub.inicio], quinas = [0];
  for (const t of sub.trechos) {
    const a = pts[pts.length - 1], n = t.t === "L" ? 1 : 16;
    for (let k = 1; k <= n; k++) {
      const u = k / n, v = 1 - u;
      pts.push(t.t === "L" ? t.p : [0, 1].map(i => t.t === "Q" ? v * v * a[i] + 2 * v * u * t.c[i] + u * u * t.p[i]
        : v ** 3 * a[i] + 3 * v * v * u * t.c1[i] + 3 * v * u * u * t.c2[i] + u ** 3 * t.p[i]));
    }
    quinas.push(pts.length - 1);
  }
  const linha = poli(pts.length > 1 ? pts : [pts[0], pts[0]]);
  const ate = [0];
  for (let i = 1; i < linha.pts.length; i++) ate.push(ate[i - 1] + distancia(linha.pts[i - 1], linha.pts[i]));
  return { em: linha.em, total: linha.total, fechado: sub.fechado, quinas: quinas.map(i => linha.total ? ate[i] / linha.total : 0) };
}
// Devolve uma função pura fase -> caminho. Fase 0 = primeira forma, 1 = segunda, 2 = terceira...
function interpolarCaminhos(caminhos, { semente = 23, amplitude = 1.6 } = {}) {
  const formas = caminhos.map(d => lerCaminho(d).filter(s => s.trechos.length).map(medirTraco));
  if (formas.length < 2 || formas.some(f => !f.length)) throw new Error("metamorfose: use pelo menos dois caminhos SVG com traços");
  const partes = Math.max(...formas.map(f => f.length)), r = sorteio(semente);
  const tracos = Array.from({ length: partes }, (_, k) => {
    // Quem tem menos traços repete os seus: um risco se divide em dois durante a passagem.
    const leituras = [];
    formas.forEach((f, i) => {
      const s = f[k % f.length];
      if (!i) return leituras.push({ em: s.em, quinas: s.quinas, fechado: s.fechado });
      const antes = leituras[i - 1], amostra = Array.from({ length: 24 }, (_, j) => j / 24);
      const centrar = pts => { const m = vezes(pts.reduce(soma), 1 / pts.length); return pts.map(p => menos(p, m)); };
      const alvo = centrar(amostra.map(antes.em));
      // Escolhe por onde começar e para que lado ir, para a forma não se torcer no caminho.
      let melhor = null;
      for (const lado of [1, -1]) for (const desvio of s.fechado && antes.fechado ? amostra : [0]) {
        const ler = s.fechado && antes.fechado ? u => s.em(frac(desvio + lado * u)) : u => s.em(lado > 0 ? u : 1 - u);
        const custo = centrar(amostra.map(ler)).reduce((t, p, j) => t + distancia(p, alvo[j]) ** 2, 0);
        if (!melhor || custo < melhor.custo - 1e-6) melhor = { custo, lado, desvio, ler };
      }
      const { lado, desvio, ler } = melhor;
      leituras.push({ em: ler, fechado: s.fechado,
        quinas: s.quinas.map(q => s.fechado && antes.fechado ? frac(lado * (q - desvio)) : lado > 0 ? q : 1 - q) });
    });
    // As quinas de todas as formas entram na amostra, então cada uma aparece inteira na sua vez.
    const us = [...Array.from({ length: 49 }, (_, j) => j / 48), ...leituras.flatMap(l => l.quinas)]
      .sort((a, b) => a - b).filter((u, j, lista) => !j || u - lista[j - 1] > 1e-5);
    const f1 = r() * Math.PI, f2 = r() * Math.PI, f3 = r() * Math.PI;
    const torto = us.map(u => [Math.sin(TAU * 3 * u + f1) * .6 + Math.sin(TAU * 7 * u + f3) * .3, Math.sin(TAU * 4 * u + f2) * .6 + Math.sin(TAU * 6 * u + f1) * .3]);
    // Traço curto treme menos, para não ficar serrilhado.
    return leituras.map((l, i) => {
      const a = amplitude * Math.min(1, formas[i][k % formas[i].length].total / 320);
      return us.map((u, j) => soma(l.em(u), vezes(torto[j], a)));
    });
  });
  return fase => {
    const f = limitar(fase, 0, formas.length - 1), i = Math.min(Math.floor(f), formas.length - 2), u = f - i;
    return tracos.map(t => "M" + t[i].map((p, j) => p1(mistura(p, t[i + 1][j], u))).join("L")).join("");
  };
}
function misturarCores(a, b, u) {
  const rgb = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  return "#" + mistura(rgb(a), rgb(b), u).map(v => Math.round(v).toString(16).padStart(2, "0")).join("");
}
// opcoes: x, y, escala, cor, cores (uma por forma, em #rrggbb), depois (mais caminhos), duracao e pausa (ms),
// repetir (padrão true: a última volta para a primeira), semente, espessura.
// Com t (0 a 1) o desenho fica parado nesse ponto. grupo.definir(t) muda o ponto na mão.
function metamorfose(g, caminhoA, caminhoB, opcoes = {}) {
  const { x = 0, y = 0, escala = 1, cor = VERDE, depois = [], duracao = 1500, pausa = 900, repetir = true, semente = 23, espessura = 3.2 } = opcoes;
  const formas = [caminhoA, caminhoB, ...depois], ultima = formas.length - 1;
  const lista = repetir ? [...formas, caminhoA] : formas;
  const caminhoEm = interpolarCaminhos(lista, { semente });
  const cores = lista.map((_, i) => opcoes.cores?.[(i % formas.length) % opcoes.cores.length] ?? cor);
  const grupo = el("g", { class: "metamorfose", transform: `translate(${x} ${y}) scale(${escala})` }, g);
  const no = risco(grupo, "", cores[0], { "stroke-width": espessura, "stroke-linejoin": "round" });
  let faseAtual = null;
  const mostrarFase = fase => {
    if (fase === faseAtual) return;
    faseAtual = fase;
    const i = Math.min(Math.floor(fase), lista.length - 2);
    no.setAttribute("d", caminhoEm(fase));
    no.setAttribute("stroke", cores[i] === cores[i + 1] ? cores[i] : misturarCores(cores[i], cores[i + 1], fase - i));
  };
  grupo.definir = t => mostrarFase(limitar(t, 0, 1) * ultima);
  if (opcoes.t !== undefined) { grupo.definir(opcoes.t); return grupo; }

  const parado = typeof matchMedia === "function" ? matchMedia("(prefers-reduced-motion:reduce)") : { matches: false };
  const trecho = pausa + duracao;
  function pose(tempo) {
    if (parado.matches) return mostrarFase(ultima); // sem movimento, fica o resultado
    const volta = repetir ? (tempo / trecho) % (lista.length - 1) : tempo / trecho;
    if (volta >= lista.length - 1) return mostrarFase(lista.length - 1);
    const i = Math.floor(volta);
    mostrarFase(i + EASE.io(limitar(((volta - i) * trecho - pausa) / duracao, 0, 1)));
  }
  pose(0);
  // Entra no mesmo relógio dos bonecos: só anda na etapa aberta e com a aba visível.
  const pai = g.closest(".peca"), peca = pai && pecas.find(p => p.g === pai);
  if (peca) {
    atletas.set(grupo, { pose, peca, cena: pai.closest(".cena"), naTela: !observadorAtletas, pronto: 0 });
    observadorAtletas?.observe(grupo);
  }
  return grupo;
}

// ----- cenas-kit -----
// Cada uma ocupa 1240 x 560 com escala 1 e x, y no centro: use (700, 410) para caber inteira na etapa.
// opcoes: titulo, rotulos (lista, nas cenas que têm mais textos) e animar (false deixa tudo parado).
const redondo = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0Z`;
const quadrado = (x, y, w, h) => `M${x} ${y}H${x + w}V${y + h}H${x}Z`;
function montarKit(g, nome, x, y, escala, opcoes) {
  const kit = el("g", { class: "cena-kit", "data-kit": nome, transform: `translate(${x} ${y}) scale(${escala}) translate(-620 -280)` }, g);
  // grupo com movimento próprio; o atraso negativo só desencontra as peças
  const mover = (animacao, eixo, pai = kit) => {
    const m = el("g", opcoes.animar === false ? {} : { class: "anima-kit" }, pai);
    m.style.setProperty("--anima", animacao);
    if (eixo) m.style.setProperty("--eixo", eixo);
    return m;
  };
  return { kit, mover };
}
function pessoaKit(pai, x, y, cor) {
  risco(pai, redondo(x, y, 24), cor, { "stroke-width": 3 });
  risco(pai, `M${x - 9} ${y - 4}h.5M${x + 9} ${y - 4}h.5M${x - 9} ${y + 8}Q${x} ${y + 16} ${x + 9} ${y + 8}`, cor, { "stroke-width": 3, amplitude: .8 });
}

const cenasKit = {
  // Áreas: prédio 40-480 · esteira 500-1010 · caminhão 1045-1215 · rótulos abaixo do chão
  fabrica(g, x, y, escala = 1, opcoes = {}) {
    const { titulo = "fábrica", rotulos: nomes = ["entrada", "produção", "entrega"] } = opcoes;
    const { kit, mover } = montarKit(g, "fabrica", x, y, escala, opcoes);
    risco(kit, "M20 500H1220", BRANCO, { duplo: true });
    risco(kit, "M40 500V230L150 160V230L260 160V230L370 160V230H480V500", AZUL, { "stroke-width": 3, duplo: true });
    risco(kit, "M402 228L410 100H442L450 228M406 124H446", AZUL, { "stroke-width": 3 });
    [0, 1, 2].forEach(k => risco(mover(`kit_fumaca 3.6s ease-out ${-1.2 * k}s`), redondo(426 + k * 9, 76 - k * 24, 11 + k * 2), BRANCO, { "stroke-width": 2 }));
    [85, 195, 305].forEach((jx, k) => {
      risco(kit, quadrado(jx, 270, 70, 56), LARANJA);
      risco(mover(`kit_janela ${5 + k}s linear ${-1.7 * k}s`), `M${jx + 35} 274V322M${jx + 4} 298H${jx + 66}`, LARANJA);
    });
    caixa(kit, 75, 370, 270, 76, VERDE);
    texto(kit, 210, 419, titulo, 34);
    risco(kit, "M384 500V392H452V500M438 450h.6", AZUL, { "stroke-width": 3 });
    // esteira
    risco(kit, "M512 402H998Q1016 418 998 436H512Q494 418 512 402Z", BRANCO, { "stroke-width": 3 });
    risco(kit, "M560 440V498M950 440V498M740 440V498", BRANCO);
    for (let k = 0; k < 7; k++) {
      const rolo = mover("kit_girar 2.4s linear");
      risco(rolo, redondo(530 + k * 75, 419, 11) + `M${530 + k * 75} 410V428`, CINZA, { amplitude: .6 });
    }
    ["kit_esteira_entra", "kit_esteira", "kit_esteira_sai"].forEach((anima, k) =>
      icone(mover(`${anima} 4.2s linear`), 540 + k * 150, 370, "caixa", 60, LARANJA));
    icone(mover("kit_girar 9s linear"), 640, 200, "engrenagem", 120, VERDE);
    icone(mover("kit_girar_volta 6s linear"), 790, 240, "engrenagem", 80, AZUL);
    icone(kit, 1130, 443, "caminhao", 170, VERDE);
    [260, 755, 1130].forEach((cx, k) => nomes[k] && texto(kit, cx, 545, nomes[k], 28, "#93a89b"));
    return kit;
  },

  // Áreas: quadro 40-680 · mesa abaixo dele · professor 700-820 · alunos 850-1220
  sala_de_aula(g, x, y, escala = 1, opcoes = {}) {
    const { titulo = "aula de hoje", rotulos: nomes = ["2 + 2 = 4", "dúvidas?"] } = opcoes;
    const { kit, mover } = montarKit(g, "sala_de_aula", x, y, escala, opcoes);
    risco(kit, "M20 500H1220", BRANCO, { duplo: true });
    caixa(kit, 40, 20, 640, 310, AZUL, { vazia: true });
    texto(kit, 360, 78, titulo, 36, VERDE);
    texto(kit, 210, 172, nomes[0] ?? "", 40);
    risco(kit, "M430 104V206H620", BRANCO);
    risco(kit, "M446 190L490 160L532 172L602 116M584 114L603 115L600 134", LARANJA, { "stroke-width": 3 });
    const sublinhado = [[90, 244], [170, 234], [250, 247], [330, 235], [420, 243]];
    if (opcoes.animar === false) risco(kit, caminhoPorPontos(sublinhado), LARANJA, { "stroke-width": 4 });
    else maoComGiz(kit, sublinhado, { cor: LARANJA, duracao: 2600, repetir: true, escala: .8 });
    // mesa do professor
    risco(kit, "M60 408H350V426H60ZM84 428V498M326 428V498", LARANJA, { "stroke-width": 3 });
    icone(kit, 140, 373, "livro", 66, VERDE);
    icone(kit, 270, 377, "cafe", 54, BRANCO);
    // professor
    pessoaKit(kit, 770, 240, BRANCO);
    risco(kit, "M770 265V385M770 385L744 498M770 385L798 498M770 296L734 306L702 270M770 296L806 330L798 372", BRANCO, { "stroke-width": 3 });
    icone(mover("kit_vaivem 3s ease-in-out"), 790, 100, "relogio", 90, AZUL);
    // alunos
    [930, 1130].forEach((ax, k) => {
      pessoaKit(kit, ax, 300, k ? VERDE : LARANJA);
      risco(kit, `M${ax} 325V392M${ax} 350L${ax - 36} 388` + (k ? "" : `M${ax} 350L${ax + 36} 388`), k ? VERDE : LARANJA, { "stroke-width": 3 });
      risco(kit, `M${ax - 76} 396H${ax + 76}V412H${ax - 76}ZM${ax - 60} 414V498M${ax + 60} 414V498`, AZUL, { "stroke-width": 3 });
    });
    risco(mover("kit_vaivem 1.8s ease-in-out", "left bottom"), "M1130 350L1172 318L1180 252M1172 262L1181 250L1190 263", VERDE, { "stroke-width": 3 });
    icone(mover("kit_brilho 2.6s ease-in-out"), 930, 205, "lampada", 80, LARANJA);
    if (nomes[1]) texto(kit, 1110, 150, nomes[1], 32, BRANCO);
    return kit;
  },

  // Áreas: lua e saída à esquerda · foguete 520-720 · planeta e chegada à direita
  foguete(g, x, y, escala = 1, opcoes = {}) {
    const { titulo = "lançamento", rotulos: nomes = ["destino"] } = opcoes;
    const { kit, mover } = montarKit(g, "foguete", x, y, escala, opcoes);
    [[60, 50], [350, 70], [430, 210], [70, 290], [330, 300], [780, 60], [820, 270], [1190, 40], [1200, 300], [470, 40]].forEach(([ex, ey], k) =>
      risco(mover(`kit_brilho ${2.2 + k % 4 * .6}s ease-in-out ${-.7 * k}s`), `M${ex - 9} ${ey}H${ex + 9}M${ex} ${ey - 9}V${ey + 9}`, k % 3 ? BRANCO : LARANJA));
    risco(kit, redondo(200, 160, 62), BRANCO, { "stroke-width": 3 });
    risco(kit, redondo(180, 140, 12) + redondo(224, 172, 16) + redondo(178, 190, 7), BRANCO);
    // foguete
    const nave = mover("kit_flutuar 2.8s ease-in-out");
    risco(nave, "M620 30C672 84 682 170 672 310H568C558 170 568 84 620 30Z", BRANCO, { "stroke-width": 3.4, duplo: true });
    risco(nave, "M588 78Q620 92 652 78M567 268H674", VERDE, { "stroke-width": 3 });
    risco(nave, redondo(620, 160, 28), AZUL, { "stroke-width": 3 });
    risco(nave, "M606 156Q610 144 622 142", AZUL);
    risco(nave, "M566 224Q520 256 522 340L568 308M674 224Q720 256 718 340L672 308M592 312L584 336H656L648 312", LARANJA, { "stroke-width": 3 });
    const chama = mover("kit_chama .7s linear", "center top", nave);
    risco(chama, "M590 342Q576 404 620 462Q664 404 650 342", LARANJA, { "stroke-width": 3.4 });
    risco(chama, "M606 344Q600 384 620 416Q640 384 634 344", BRANCO, { "stroke-width": 2.6 });
    [540, 596, 648, 700].forEach((fx, k) => risco(mover(`kit_fumaca 2.8s ease-out ${-.7 * k}s`), redondo(fx, 508 + k % 2 * 10, 22 + k % 2 * 6), BRANCO));
    // planeta com anel: a parte de trás do anel fica interrompida
    const planeta = mover("kit_vaivem 7s ease-in-out");
    risco(planeta, redondo(1010, 160, 78), VERDE, { "stroke-width": 3 });
    risco(planeta, "M952 126Q1000 142 1062 112M944 194Q1010 214 1070 190", VERDE);
    risco(planeta, "M936 142C880 176 878 204 946 192C1034 178 1140 124 1144 98C1144 84 1112 84 1074 106", LARANJA, { "stroke-width": 3 });
    caixa(kit, 60, 400, 330, 90, LARANJA);
    texto(kit, 225, 456, titulo, 34);
    seta(kit, [426, 445, 492, 440, 512, 374], LARANJA);
    if (nomes[0]) {
      caixa(kit, 850, 400, 330, 90, VERDE);
      texto(kit, 1015, 456, nomes[0], 34);
      seta(kit, [1015, 362, 1034, 315, 1015, 268], VERDE);
    }
    return kit;
  },

  // Áreas: prédios 60-665 · loja, casa e árvore 695-1100 · prédio 1130-1210 · rua abaixo de 500
  cidade(g, x, y, escala = 1, opcoes = {}) {
    const { titulo = "cidade" } = opcoes;
    const { kit, mover } = montarKit(g, "cidade", x, y, escala, opcoes);
    risco(kit, "M20 500H1220", BRANCO, { duplo: true });
    risco(kit, "M20 556H1220", BRANCO);
    const r = sorteio(41);
    const predio = (px, topo, w, cor, colunas) => {
      risco(kit, `M${px} 500V${topo}H${px + w}V500`, cor, { "stroke-width": 3, duplo: true });
      const vao = w / colunas;
      for (let jy = topo + 26; jy < 440; jy += 52) for (let c = 0; c < colunas; c++) {
        const sorte = r(), jx = px + vao * (c + .5) - 10;
        const pai = sorte > .25 ? mover(`kit_janela ${fmt(6 + sorte * 5)}s linear ${fmt(-9 * sorte)}s`) : kit;
        risco(pai, quadrado(fmt(jx), jy, 20, 26), sorte > -.3 ? LARANJA : CINZA, { amplitude: 1 });
      }
      risco(kit, `M${px + w / 2 - 13} 498V462H${px + w / 2 + 13}V498`, cor);
    };
    predio(60, 240, 130, AZUL, 3);
    predio(215, 130, 120, VERDE, 3);
    risco(kit, "M275 128V72M262 92H288", VERDE);
    risco(mover("kit_brilho 1.6s ease-in-out"), redondo(275, 62, 6), LARANJA, { "stroke-width": 3 });
    predio(365, 290, 150, BRANCO, 4);
    predio(545, 180, 120, AZUL, 3);
    predio(1130, 320, 80, VERDE, 2);
    icone(kit, 762, 451, "loja", 126, LARANJA);
    icone(kit, 912, 451, "casa", 126, VERDE);
    risco(kit, "M1050 498Q1046 460 1050 420M1050 446L1068 430", LARANJA, { "stroke-width": 3.4 });
    risco(mover("kit_vaivem 5s ease-in-out", "center bottom"), "M1050 420C1010 428 992 388 1016 368C1012 332 1056 322 1068 344C1098 340 1110 388 1086 402C1082 418 1064 424 1050 420Z", VERDE, { "stroke-width": 3 });
    icone(mover("kit_girar 40s linear"), 1120, 110, "sol", 110, LARANJA);
    icone(mover("kit_deriva 11s ease-in-out"), 440, 120, "nuvem", 90, BRANCO);
    icone(mover("kit_deriva 14s ease-in-out -4s"), 850, 220, "nuvem", 104, BRANCO);
    icone(mover("kit_passeio 12s linear"), 62, 528, "caminhao", 48, AZUL);
    if (titulo) texto(kit, 840, 92, titulo, 44, VERDE);
    return kit;
  }
};
// ===== fim do addon efeitos-extras =====
