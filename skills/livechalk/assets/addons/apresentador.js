// ===== boneco apresentador: troca as etapas com um truque =====
// Liga com `apresentador: true` no BLOCO 1. Tudo é função do tempo: em(t) diz onde estão os dois quadros e o boneco.
const TRUQUES = ["puxar", "chutar", "persiana", "pintar", "girar", "cair"];
const apresentador = (() => {
  const pedido = projeto.apresentador, ligado = pedido === true || Array.isArray(pedido) && pedido.length > 0;
  const { sin, cos, abs, min, max, hypot, atan2, acos, floor, PI } = Math, TAU = PI * 2;
  const ROSA = "#fb7185", AMARELO = "#f3e27a", FUNDO_QUADRO = "#030806", RITMO = 1.25, ENTRADA = .75;
  const ESCALA = RETRATO ? 1.2 : 1.35, VAO_CHAO = 212;
  // O palco é medido em unidades do boneco. FE, FD, ALTO e BAIXO são as beiradas da tela.
  const L = -30 / ESCALA, R = (LARG + 30) / ESCALA, T = -30 / ESCALA, B = (ALT + 14) / ESCALA, CX = (L + R) / 2;
  const CHAO = B + VAO_CHAO, PISO = CHAO - 5, CASA = L + 100;
  let FE = L - 60, FD = R + 60, ALTO = T - 60, BAIXO = CHAO + 60;

  let movendo = false;
  const traco = (pai, d, cor, w = 3, { semente = movendo ? 5 : undefined, amplitude = 3, movel = movendo, duplo, ...extra } = {}) =>
    el("path", { d: d && amao(d, { semente, amplitude, movel, duplo, fechar: !!extra.fill && extra.fill !== "none" }), stroke: cor, "stroke-width": w, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round", ...extra }, pai);
  const dizer = (pai, x, y, s, tam, cor) => texto(pai, x, y, s, tam, cor);
  const mao = (x, y, w, h) => retangulo(x, y, w, h, min(16, w / 2, h / 2));

  const lim = (v, a = 0, b = 1) => max(a, min(b, v)), mix = (a, b, u) => a + (b - a) * u;
  const io = u => u < .5 ? 4 * u ** 3 : 1 - (2 - 2 * u) ** 3 / 2, sai = u => 1 - (1 - u) ** 3, entra = u => u ** 3, reto = u => u;
  const mola = u => u >= 1 ? 1 : 1 - Math.exp(-8 * u) * cos(9 * u);
  const quica = u => { const n = 7.5625, d = 2.75; return u < 1 / d ? n * u * u : u < 2 / d ? n * (u -= 1.5 / d) * u + .75 : u < 2.5 / d ? n * (u -= 2.25 / d) * u + .9375 : n * (u -= 2.625 / d) * u + .984375; };
  const k = (t, a, b, e = io) => e(lim((t - a) / (b - a)));
  const pulso = (t, a, b) => t > a && t < b ? sin(PI * (t - a) / (b - a)) : 0;

  // ----- corpo do boneco -----
  const COXA = 42, CANELA = 42, TRONCO = 58, BRACO = 35, ANTE = 35;
  function junta(a, b, l1, l2, lado) {
    let dx = b[0] - a[0], dy = b[1] - a[1], d = hypot(dx, dy) || .01; const m = min(d, l1 + l2 - .5); dx *= m / d; dy *= m / d; d = max(m, 1);
    const ang = atan2(dy, dx) + lado * acos(lim((l1 * l1 + d * d - l2 * l2) / (2 * l1 * d), -1, 1));
    return [[a[0] + l1 * cos(ang), a[1] + l1 * sin(ang)], [a[0] + dx, a[1] + dy]];
  }
  function novoBoneco(pai, fantasma) {
    const g = el("g", {}, pai), cor = fantasma ? VERDE : BRANCO, p = (c, w) => el("path", { stroke: c, "stroke-width": w, fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    const n = { g, b2: p(fantasma ? cor : "#93a79a", 7.5), p2: p(fantasma ? cor : "#93a79a", 8.5), p1: p(cor, 8.5), corpo: p(cor, 9.5) };
    n.cab = el("path", { d: amao("M-21 1C-22 -13 -12 -22 1 -21C14 -21 22 -11 21 2C20 14 11 21 -1 20C-13 20 -20 12 -21 1Z", { semente: 7, amplitude: 2.4, fechar: true }), fill: cor, stroke: cor, "stroke-width": 2 }, g);
    n.b1 = p(cor, 7.5); n.olhos = p(FUNDO, 4.5); return n;
  }
  const P = (x, y) => x.toFixed(1) + " " + y.toFixed(1);
  // Osso sem régua: cada parte enverga um pouco para fora e a junta é arredondada.
  function membroCurvo(a, j, e) {
    const curva = (p, q, v) => { const dx = q[0] - p[0], dy = q[1] - p[1], l = hypot(dx, dy) || 1; return [(p[0] + q[0]) / 2 - dy / l * v, (p[1] + q[1]) / 2 + dx / l * v]; };
    const lado = (j[0] - a[0]) * (e[1] - a[1]) - (j[1] - a[1]) * (e[0] - a[0]) > 0 ? -1 : 1, v = 4.5 * lado, m = (p, q, u) => [mix(p[0], q[0], u), mix(p[1], q[1], u)], j1 = m(a, j, .84), j2 = m(j, e, .16);
    return `M${P(...a)}Q${P(...curva(a, j1, v))} ${P(...j1)}Q${P(...j)} ${P(...j2)}Q${P(...curva(j2, e, v))} ${P(...e)}`;
  }
  // f: { x, h (altura do quadril), dir, inc (inclinação), cab, m1, m2, p1, p2 (pontos no mundo), olho, gira }
  function montar(n, f) {
    const q = [f.x, PISO - f.h], a = f.inc * f.dir, o = [q[0] + TRONCO * sin(a), q[1] - TRONCO * cos(a)], c = a + (f.cab || 0) * f.dir, h = [o[0] + 29 * sin(c), o[1] - 29 * cos(c)];
    const membro = (de, alvo, l1, l2, lado, no) => { const [j, e] = junta(de, alvo, l1, l2, lado); no.dataset.d = membroCurvo(de, j, e); return e; };
    const pe = (alvo, no) => { const e = membro(q, alvo, COXA, CANELA, -f.dir, no); no.dataset.d += `Q${P(e[0] + 5 * f.dir, e[1] - 3)} ${P(e[0] + 12 * f.dir, e[1] + 1)}`; };
    pe(f.p1, n.p1); pe(f.p2, n.p2);
    const ma = v => Array.isArray(v) ? v : [o[0] + v.f * f.dir, o[1] + v.b];
    membro(o, ma(f.m2), BRACO, ANTE, f.dir, n.b2); membro(o, ma(f.m1), BRACO, ANTE, f.dir, n.b1);
    // a coluna dobra junto com a inclinação e o pescoço segue a cabeça
    const cv = (-5 - 15 * f.inc) * f.dir, nx = cos(a), ny = sin(a);
    n.corpo.dataset.d = `M${P(...q)}Q${P((q[0] + o[0]) / 2 + nx * cv, (q[1] + o[1]) / 2 + ny * cv)} ${P(...o)}L${P(o[0] + (h[0] - o[0]) * .45, o[1] + (h[1] - o[1]) * .45)}`;
    [n.b1, n.b2, n.p1, n.p2, n.corpo].forEach((no, i) => no.setAttribute("d", amao(no.dataset.d, { semente: 31 + i * 17, amplitude: 1.5, movel: true })));
    n.cab.setAttribute("transform", `translate(${P(...h)}) rotate(${(c * 180 / PI).toFixed(1)}) scale(${f.dir} 1)`);
    const v = f.olho || [0, 0], ex = h[0] + 8 * f.dir + 4 * v[0], ey = h[1] - 2 + 7 * v[1];
    n.olhos.setAttribute("d", f.dor ? `M${P(ex - 9, ey - 3)}l6 3l-6 3M${P(ex + 9, ey - 3)}l-6 3l6 3` : `M${P(ex - 5, ey - 3)}v6M${P(ex + 6, ey - 3)}v6`); n.olhos.setAttribute("stroke-width", f.dor ? 3 : 4.5);
    n.g.setAttribute("transform", f.gira ? `rotate(${f.gira} ${q[0]} ${q[1] - 25})` : "");
  }
  const corda = (f, b) => ({ f, b }), pontas = (x, h, dir = 1) => ({ p1: [x + 14 * dir, PISO], p2: [x - 14 * dir, PISO] });
  function parado(x, t = 0, dir = 1) { const r = sin(t * 2.6); return { x, h: 81.5 + r, dir, inc: .02 * r, cab: 0, m1: corda(17, 60 + r), m2: corda(-15, 60 + r), ...pontas(x, 0, dir) }; }
  // Os pés dependem da distância andada: o pé que apoia fica cravado no chão.
  function andando(x, dir, rapido = 0) {
    const S = mix(92, 150, rapido), pe = i => { const p = x / S + i / 2, n = floor(p), u = p - n, X = m => S * (m + .25 - i / 2), s = lim((u - .5) * 2); return [mix(X(n), X(n + 1), (1 - cos(PI * s)) / 2), PISO - mix(18, 38, rapido) * sin(PI * s)]; };
    const f = TAU * x / S, a = mix(22, 34, rapido) * sin(f), sobe = mix(2, 7, rapido) * abs(sin(f));
    return { x, h: mix(75, 70, rapido) + sobe, dir, inc: mix(.07, .34, rapido), cab: -.1 * rapido, p1: pe(0), p2: pe(1), m1: rapido > .5 ? corda(8 + a * dir, 34 - abs(a) * .5) : corda(a * dir * -1, 60), m2: rapido > .5 ? corda(8 - a * dir, 34 - abs(a) * .5) : corda(a * dir, 60) };
  }
  function fundir(a, b, u) {
    if (u <= 0) return a; if (u >= 1) return b;
    const v = (p, q) => Array.isArray(p) && Array.isArray(q) ? [mix(p[0], q[0], u), mix(p[1], q[1], u)] : p.f !== undefined && q.f !== undefined ? corda(mix(p.f, q.f, u), mix(p.b, q.b, u)) : u < .5 ? p : q;
    const r = { ...(u < .5 ? a : b) }; for (const c of ["x", "h", "inc"]) r[c] = mix(a[c], b[c], u); r.cab = mix(a.cab || 0, b.cab || 0, u); r.gira = mix(a.gira || 0, b.gira || 0, u); for (const c of ["m1", "m2", "p1", "p2"]) r[c] = v(a[c], b[c]); return r;
  }
  // Vai de um ponto a outro e termina parado, sem o pé escorregar no meio.
  function ir(t, a, b, de, para, rapido = 1) {
    const x = mix(de, para, k(t, a, b, u => u < .5 ? 2 * u * u : 1 - 2 * (1 - u) ** 2)), dir = para > de ? 1 : -1;
    return fundir(fundir(parado(x, t, dir), andando(x, dir, rapido), k(t, a, a + .16)), parado(x, t, dir), k(t, b - .2, b));
  }

  // ===== efeitos rápidos =====
  const poeira = (x, y, t0, forca = 1, lados = [-1, 1]) => t => { const u = (t - t0) / .75; if (u <= 0 || u >= 1) return ""; let d = ""; for (const s of lados) for (let i = 0; i < 5; i++) { const r = (4 + 3 * i % 7) * (1 - u) * forca + 1, px = x + s * (18 + 32 * i * forca) * sai(u) + s * 10, py = y - (8 + 9 * (i * 3 % 5)) * forca * sin(PI * u * .8); d += `M${P(px + r, py)}a${r} ${r} 0 1 1 ${-2 * r} 0a${r} ${r} 0 1 1 ${2 * r} 0`; } return [d, "#9db0a4", 2.5, 1 - u]; };
  const estouro = (x, y, t0, tam = 1) => t => { const u = (t - t0) / .32; if (u <= 0 || u >= 1) return ""; let d = ""; for (let i = 0; i < 10; i++) { const a = i * TAU / 10 + .2, r1 = (18 + 55 * sai(u)) * tam, r2 = r1 + (34 + 16 * (i % 2)) * tam * (1 - u); d += `M${P(x + r1 * cos(a), y + r1 * sin(a))}L${P(x + r2 * cos(a), y + r2 * sin(a))}`; } return [d, AMARELO, 6, 1 - u * .6]; };
  const vento = (x, y, a, b, dir) => t => { const u = (t - a) / (b - a); if (u <= 0 || u >= 1) return ""; let d = ""; for (let i = 0; i < 4; i++) d += `M${P(x(t) - dir * (40 + 14 * (i % 2)), y - 30 * i)}h${-dir * 60 * sin(PI * u)}`; return [d, "#6f8678", 3, .8]; };
  const suor = (x, y, t) => { let d = ""; for (let i = 0; i < 3; i++) { const u = (t * 1.6 + i / 3) % 1; d += `M${P(x - 14 - 26 * u - i * 5, y - 20 * sin(PI * u) - i * 7)}l-4 5`; } return [d, AZUL, 4, .9]; };
  const tremer = (t, t0, f) => t < t0 ? 0 : f * Math.exp(-7 * (t - t0)) * sin(60 * (t - t0));

  // ----- truques: cada um devolve { velho, novo, b (boneco), fx, y (tremor), obj (acessórios) } -----
  const truques = {
    chutar: { dur: 3.3, pronto: 2.95,  em(t) {
      const bate = 1.18, s = t < bate ? t : t < bate + .1 ? bate : t - .1; let b = ir(t, 0, .55, CASA, L + 12, 0); b.dir = 1;
      if (t > .55) { const c = k(t, .55, .8) * (1 - k(t, .8, .9)); b = parado(L + 12, t); b.h -= 26 * c; b.inc = .3 * c; b.m1 = corda(-20, 55); }
      if (s > .8) { const v = k(s, .8, bate, reto), x = mix(L + 12, L + 165, v), h = 78 + 74 * sin(PI / 2 * v), q = PISO - h; b = fundir(b, { x, h, dir: 1, inc: -.75 * v, cab: .35 * v, m1: corda(-26, 34), m2: corda(38, 6), p1: [mix(L + 26, L + 218, v), mix(PISO, B + 3, v)], p2: [mix(L - 2, x + 12, v), mix(PISO, q + 60, v)] }, k(s, .8, .95)); }
      if (s > bate) { const v = k(s, bate, 1.6, reto), x = mix(L + 165, CASA, v), troca = k(v, 0, .3), cai = { x, h: mix(152, 60, v * v), dir: 1, inc: mix(-.75, .25, v), cab: mix(.35, 0, troca), m1: corda(mix(-26, 20, troca), mix(34, -30, sin(PI * v))), m2: corda(mix(38, -34, troca), mix(6, -20, v)), p1: [mix(L + 218, x + 16, v), mix(B + 3, PISO, v)], p2: [mix(L + 177, x - 16, v), mix(PISO - 92, PISO, v)] }; b = fundir(cai, parado(CASA, t), k(s, 1.62, 1.85)); }
      if (t > 2.05 && t < 2.42) { b.olho = [.5, -1]; b.cab = -.25; }
      b = fundir(b, { ...b, m1: corda(14, 28), m2: corda(24, 34), inc: -.08 }, k(t, 2.6, 2.8) * (1 - k(t, 3.05, 3.3)));
      const v = k(t, bate + .1, 2.0, reto);
      return { velho: { x: (FD - L + 250) * v, y: -1.1 * (B - T) * sin(v * 1.9), r: 110 * v }, novo: { y: mix(ALTO - B - 40, 0, k(t, 1.95, 2.95, quica)) }, b, y: tremer(t, bate, 16) + tremer(t, 2.32, 12), fx: [estouro(L + 218, B, bate, 1.4)(t), poeira(CASA, CHAO - 6, 1.7, .6)(t), poeira(CX, B + 8, 2.32, 1.7)(t), poeira(L + 12, CHAO - 6, .82, .6, [-1])(t)] };
    } },
    puxar: { dur: 5, pronto: 4,  em(t) {
      const u = .2 * k(t, 1.65, 2.1) + .3 * k(t, 2.3, 2.85) + .5 * k(t, 3.0, 3.95), borda = mix(FD + 20, L, u), pe = borda + 175, x = pe - 58, f = pulso(t, 1.65, 2.1) + pulso(t, 2.3, 2.85) + pulso(t, 3, 3.95);
      const m = [borda + 128 + 8, B + 72 - 6 * f], pega = { ...andando(x, 1, 0), inc: -.2 - .3 * f, h: 68 - 8 * f, cab: .25, m1: m, m2: [m[0] - 4, m[1] + 20] };
      let b = t < 1.35 ? ir(t, 0, 1.1, CASA, FD + 100) : pega; if (t > 4) b = fundir(pega, parado(L + 117, t), k(t, 4, 4.25)); if (t > 4.6) b = fundir(parado(L + 117, t), parado(CASA, t), k(t, 4.6, 4.95));
      if (t > 4.2 && t < 4.7) b = fundir(b, { ...b, m1: corda(16, -28 + 5 * sin(t * 20)), cab: .15 }, pulso(t, 4.15, 4.75));
      const obj = t > 1.3 && t < 4.15 ? g => traco(g, `M${pe} ${B - 6}Q${pe - 4} ${B + 34} ${m[0]} ${m[1]}l-6 26`, AMARELO, 5, { opacity: 1 - k(t, 4, 4.15) }) : null;
      return { velho: { x: min(0, borda - 30 - R) - (L - FE + 20) * k(t, 3.4, 4.05, entra), r: -1.2 * f * (u < .98) }, novo: { x: borda - L, r: 1 * f }, b, obj, fx: [t > 1.6 && t < 4 ? suor(x - 10, PISO - 170, t) : "", poeira(L + 117, CHAO - 6, 3.85, .7, [-1])(t)] };
    } },
    pintar: { dur: 4.4, pronto: 2.75,  em(t) {
      const x = mix(FE - 90, FD + 60, k(t, .75, 2.75, u => mix(u, io(u), .55))), rolo = x + 74; let b;
      if (t < .75) b = ir(t, 0, .72, CASA, FE - 60); else if (t < 2.95) b = { ...andando(x, 1, 1), inc: .42, m1: [x + 56, PISO - 118], m2: [x + 48, PISO - 100] }; else { b = ir(t, 3.05, 4.3, FD + 60, CASA); if (t > 4.28) b.dir = 1; }
      const obj = t > .7 && t < 3 ? g => { const o = el("g", { transform: `translate(${rolo} 0)` }, g); traco(o, `M-18 ${PISO - 116}L0 ${B - 20}`, BRANCO, 6); traco(o, mao(-15, T - 16, 32, B - T + 32), AZUL, 4, { fill: "#16324f" }); const w = t * 260 % 40; let d = ""; for (let y = T + w - 10; y < B; y += 40) d += `M-9 ${y}L11 ${y - 9}`; traco(o, d, AZUL, 2.5); } : null;
      return { velho: { de: max(L - 20, rolo) }, novo: { ate: rolo }, b, obj, fx: [vento(() => x, PISO - 40, .8, 2.7, 1)(t)] };
    } },
    persiana: { dur: 5.1, pronto: 3.65,  em(t) {
      const cx = L + 160, desce = 40 * k(t, .95, 1.35), some = k(t, 1.5, 1.95, entra), volta = k(t, 2.6, 3.6, mola), yv = desce - (B - ALTO + 300) * some, yn = mix(ALTO - B - 260, 0, volta), y = t < 2.3 ? yv : yn, solta = 3.8, maoY = B + 58 + y, cordaX = cx + 6 * sin(t * 5);
      const pend = { x: cx - 10 + 10 * sin(t * 5), dir: 1, inc: -.06 + .1 * sin(t * 5), cab: -.1, m1: [cordaX, maoY], m2: [cordaX, maoY + 16] }; pend.h = PISO - (maoY + 62 + TRONCO); const py = min(PISO, PISO - pend.h + 76); pend.p1 = [pend.x + 14 + 8 * sin(t * 9), py]; pend.p2 = [pend.x - 8 + 8 * sin(t * 9 + 2), min(PISO, py - 6)];
      let b = t < .4 ? ir(t, 0, .4, CASA, cx - 10, 0) : parado(cx - 10, t); b.olho = [.4, -1]; b.cab = -.25; b.h -= 20 * pulso(t, .35, .62); if (t > .55) b = fundir(b, pend, k(t, .55, .8, sai));
      if (t > solta) { b = fundir(pend, { ...parado(cx - 10, t), h: 62 }, k(t, solta, 4.05, reto)); b = fundir(b, parado(cx - 10, t), k(t, 4.05, 4.25)); } if (t > 4.4) b = ir(t, 4.4, 5, cx - 10, CASA, 0), b.dir = t > 4.95 ? 1 : b.dir;
      const obj = g => { const a = k(t, 0, .3) * (1 - k(t, 4.2, 4.6)); if (a) traco(g, `M${cx} ${B + y - 4}Q${cx} ${B + y + 30} ${t < .7 || t > solta ? cx : cordaX} ${maoY + 26}m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0`, AMARELO, 5, { opacity: a }); };
      return { velho: { y: yv }, novo: { y: yn }, b, obj, y: tremer(t, 1.95, 7), fx: [poeira(cx, CHAO - 6, 1.55, .8)(t), poeira(cx - 10, CHAO - 6, 4.05, .6)(t)] };
    } },
    cair: { dur: 6.5, pronto: 5.65,  em(t) {
      const bate = 3.35, x = CX; let b = t < 1.15 ? ir(t, 0, 1.1, CASA, x, .4) : parado(x, t); const ct = corda(50, 4 + 10 * (pulso(t, 1.35, 1.5) + pulso(t, 1.75, 1.9) + pulso(t, 2.05, 2.2)));
      b = fundir(b, { ...b, m1: ct }, k(t, 1.05, 1.3) * (1 - k(t, 2.4, 2.55))); if (t > 2.45) b = fundir(b, { ...parado(x, t), m1: corda(24, -34), cab: .12 }, k(t, 2.45, 2.65)); if (t > 2.95) b = fundir(b, { ...b, cab: -.35, olho: [0, -1.1], m1: corda(36, -40), m2: corda(-36, -40), h: 78 - 22 * k(t, 3.1, 3.3) }, k(t, 2.95, 3.07));
      const G = VAO_CHAO, sobe = .3 * k(t, 4.5, 4.75) + .7 * k(t, 4.9, 5.3); let ny = mix(ALTO - B - 40, G, k(t, 3.0, bate, entra)); if (t > bate) ny = G - 6 * pulso(t, bate, bate + .15) + (t > 3.9 && t < 4.5 ? 2.5 * sin(t * 70) : 0); if (t > 4.5) ny = mix(G, 6, sobe); if (t > 5.4) ny = 6 - 26 * pulso(t, 5.4, 5.65) - 6 * k(t, 5.5, 5.65);
      if (t > bate) { const borda = B + ny + 4, vao = PISO - borda, h = lim(vao - 52 - TRONCO, 16, 78), tv = lim((vao - 52 - h) / TRONCO, -.1, 1), seg = { x: x + (t < 5.3 && sobe > 0 ? 2 * sin(t * 45) : 0), h, dir: 1, inc: acos(tv), cab: -acos(tv) * .75, m1: [x + 40, borda], m2: [x + 4, borda], p1: [x + 26, PISO], p2: [x - 26, PISO], dor: t < 5.3 }; b = t > 5.45 ? fundir(seg, parado(x, t), k(t, 5.45, 5.7)) : seg; }
      if (t > 5.75) { b = ir(t, 5.75, 6.45, x, CASA); if (t > 6.42) b.dir = 1; }
      const obj = g => { if (t > .9 && t < 2.45) { const px = b.x + b.inc * 50 + ct.f, py = PISO - b.h - TRONCO + ct.b; traco(g, `M${px - 4} ${py - 9}h20v11h-20Z`, ROSA, 3, { fill: "#3b1219" }); const s = max(pulso(t, 1.35, 1.6), pulso(t, 1.75, 2), pulso(t, 2.05, 2.4)); traco(g, `M${px + 28} ${py - 14}q8 10 0 20M${px + 38} ${py - 20}q13 16 0 32`, ROSA, 3, { opacity: s }); } if (t > 2.45 && t < 2.95) dizer(g, x + 55, PISO - 160, "?", 48, AMARELO); if (t >= 2.95 && t < bate) dizer(g, x + 55, PISO - 160, "!", 56, ROSA); };
      return { velho: t < bate ? { y: 0 } : { y: (BAIXO - T + 80) * k(t, bate, bate + .4, entra), r: 6 * k(t, bate, bate + .35) }, novo: { y: ny, r: t > 4.5 && t < 5.4 ? 1.4 * sin(t * 13) : 0 }, novoNaFrente: true, b, atras: t > bate && t < 5.5, sombra: k(t, 2.7, bate) * (t < bate + .05), obj, y: tremer(t, bate, 28), fx: [poeira(L + 80, CHAO - 6, bate, 2, [-1])(t), poeira(R - 80, CHAO - 6, bate, 2, [1])(t), estouro(CX, CHAO - 20, bate, 1.8)(t), t > 4.5 && t < 5.3 ? suor(x - 20, PISO - 60, t) : ""] };
    } },
    girar: { dur: 3.4, pronto: 2.05,  em(t) {
      const bate = .82, x = CX - 50; let b = t < .5 ? ir(t, 0, .5, CASA, x - 20, .8) : parado(x - 20, t);
      if (t > .5) { const v = pulso(t, .55, 1.12), tapa = k(t, bate - .08, bate); b.h += 34 * v - 24 * pulso(t, .5, .62); b.p1 = [b.x + 14, PISO - 34 * v]; b.p2 = [b.x - 14, PISO - 26 * v]; b = fundir(b, { ...b, m1: corda(mix(-30, 48, tapa), mix(-30, -52, tapa)) }, k(t, .5, .65) * (1 - k(t, 1.2, 1.4))); b.olho = [.3, -1]; }
      if (t > 1.3) b = fundir(b, { ...parado(x - 20, t), cab: .12 * sin(t * 9), olho: [sin(t * 9), -.6] }, k(t, 1.3, 1.45)); if (t > 2.3) { b = ir(t, 2.3, 3.2, x - 20, CASA, .3); if (t > 3.15) b.dir = 1; }
      const ang = 3 * PI * k(t, bate, 2, sai), c = abs(cos(ang)), virou = ang > PI / 2;
      return { velho: virou ? null : { sx: c }, novo: virou ? { sx: c } : null, b, y: tremer(t, bate, 9), fx: [estouro(x + 30, B + 6, bate, 1.1)(t)] };
    } }
  };

  // ----- palco -----
  // Cada etapa vira um quadro de fundo opaco, para um poder passar na frente do outro.
  let camadas, bonecoVivo, sombras, acao = null, idCorte = 0;
  function preparar() {
    cenas.forEach((c, i) => {
      const g = el("g", { class: "lousa", "aria-hidden": "true" }), d = mao(-30, -30, LARG + 60, ALT + 44), jeito = { semente: i + 3, amplitude: 6 };
      traco(g, d, "none", 0, { fill: "#06100b", ...jeito }); traco(g, d, "#2f6b4a", 4, { ...jeito, duplo: true });
      c.g.prepend(g);
    });
    const grupo = () => el("g", { class: "truque", "aria-hidden": "true", "pointer-events": "none", visibility: "hidden" });
    camadas = { fundo: grupo(), frente: grupo() };
    mundo.insertBefore(camadas.fundo, cenas[0].g); mundo.append(camadas.frente);
    camadas.chao = el("g", {}, camadas.fundo);
    camadas.sombra = el("ellipse", { cx: CX, cy: CHAO + 2, rx: 10, ry: 9, fill: "#000", stroke: "#2b4035", "stroke-width": 2, opacity: 0 }, camadas.fundo);
    camadas.tras = el("g", {}, camadas.fundo);
    for (const n of ["objetos", "boneco", "efeitos"]) camadas[n] = el("g", {}, camadas.frente);
    sombras = [novoBoneco(camadas.boneco, true), novoBoneco(camadas.boneco, true)]; bonecoVivo = novoBoneco(camadas.boneco);
  }
  const area = c => [c.x - 40, c.y - 45, LARG + 80, ALT + 60 + (VAO_CHAO + 35) * ESCALA];
  const nomeDo = i => { // truque que traz a etapa i
    const pessoal = projeto.etapas[i]?.truque;
    if (pessoal === "nenhum") return null;
    if (pessoal && truques[pessoal]) return pessoal;
    const lista = Array.isArray(pedido) ? pedido.filter(n => truques[n]) : TRUQUES;
    return (lista.length ? lista : TRUQUES)[(i - 1) % (lista.length || TRUQUES.length)];
  };
  for (const n of [...(Array.isArray(pedido) ? pedido : []), ...projeto.etapas.map(e => e.truque)])
    if (n && n !== "nenhum" && !truques[n]) console.warn(`LiveChalk · truque desconhecido: ${n}. Use ${TRUQUES.join(", ")} ou "nenhum".`);
  // Segundos entre o clique e o quadro novo no lugar. Zero quando o passo não abre uma etapa.
  const demora = passo => { const i = (passo - 1) / 3, n = ligado && i >= 1 && Number.isInteger(i) && i < cenas.length ? nomeDo(i) : null; return n ? ENTRADA + truques[n].pronto / RITMO : 0; };

  function por(c, lugar, s, corte) {
    if (!s) { c.g.setAttribute("visibility", "hidden"); return; }
    c.g.removeAttribute("visibility");
    const mx = LARG / 2, my = ALT / 2;
    c.g.setAttribute("transform", `translate(${P(lugar.x + (s.x || 0) * ESCALA, lugar.y + (s.y || 0) * ESCALA)}) rotate(${(s.r || 0).toFixed(2)} ${mx} ${my})`
      + (s.sx === undefined ? "" : ` translate(${mx} 0) scale(${max(.01, s.sx).toFixed(3)} 1) translate(${-mx} 0)`));
    if (s.de === undefined && s.ate === undefined) c.g.removeAttribute("clip-path");
    else {
      const de = max(L - 20, s.de ?? -1e9), ate = min(R + 20, s.ate ?? 1e9);
      corte.setAttribute("x", de * ESCALA); corte.setAttribute("width", max(0, ate - de) * ESCALA);
      c.g.setAttribute("clip-path", `url(#${corte.parentNode.id})`);
    }
  }
  const devolver = c => { c.g.setAttribute("transform", `translate(${c.x} ${c.y})`); c.g.removeAttribute("visibility"); c.g.removeAttribute("clip-path"); };
  // Beiradas da tela com a câmera já aberta, para ninguém aparecer do nada nem sumir antes da hora.
  function medir(c) {
    const [x, y, w, h] = vistaDoPalco(c), a = v => v / ESCALA;
    FE = min(L - 20, a(x - c.x)) - 20; FD = max(R + 20, a(x + w - c.x)) + 20; ALTO = min(T, a(y - c.y)) - 20; BAIXO = max(CHAO, a(y + h - c.y)) + 20;
  }

  // Começa o truque que leva da etapa atual para a do passo n. entregar() faz a troca de passo de verdade.
  function comecar(passo, entregar) {
    const i = (passo - 1) / 3, velho = cenas[i - 1], novo = cenas[i], nome = nomeDo(i);
    if (!camadas.cortes) camadas.cortes = [0, 1].map(() => el("rect", { y: -80, height: ALT + 160 }, el("clipPath", { id: "corteTruque" + (++idCorte) }, defs)));
    medir(novo);
    acao = { nome, velho, novo, passo, entregar, inicio: performance.now(), entregue: false };
    // O quadro antigo vai para o lugar do novo e a câmera pula junto: na tela, nada se mexe.
    mostrar([vista[0] + novo.x - velho.x, vista[1] + novo.y - velho.y, vista[2], vista[3]]);
    voo = { de: vista, para: vistaDoPalco(novo), inicio: acao.inicio };
    document.body.classList.add("no-truque"); velho.g.classList.add("em-cena"); novo.g.classList.add("em-cena");
    for (const n of ["fundo", "frente"]) { camadas[n].setAttribute("transform", `translate(${novo.x} ${novo.y}) scale(${ESCALA})`); camadas[n].setAttribute("visibility", "visible"); camadas[n].removeAttribute("opacity"); }
    camadas.chao.replaceChildren();
    traco(camadas.chao, `M${FE - 60} ${CHAO}Q${(FE + CX) / 2} ${CHAO - 5} ${CX} ${CHAO + 2}T${FD + 60} ${CHAO}`, "#2b4035", 3, { amplitude: 5, duplo: true });
    quadro(acao.inicio);
    agendarQuadro();
  }
  function entregar() {
    const a = acao; if (!a || a.entregue) return;
    a.entregue = true; a.quando = performance.now();
    devolver(a.velho); devolver(a.novo); mundo.removeAttribute("transform");
    a.velho.g.classList.remove("em-cena"); // os outros quadros só voltam quando a câmera terminar de fechar
    api.aoEntregar?.(); api.aoEntregar = null; // o gerador de vídeo troca o plano da câmera aqui
    a.entregar();
  }
  // Larga tudo e volta ao normal, em qualquer ponto do truque.
  function encerrar() {
    if (!acao) return;
    if (!acao.entregue) {
      const { velho, novo } = acao;
      devolver(velho); devolver(novo); mundo.removeAttribute("transform");
      mostrar([vista[0] + velho.x - novo.x, vista[1] + velho.y - novo.y, vista[2], vista[3]]);
    }
    document.body.classList.remove("no-truque"); acao.velho.g.classList.remove("em-cena"); acao.novo.g.classList.remove("em-cena");
    acao = null;
    for (const n of ["fundo", "frente"]) camadas[n].setAttribute("visibility", "hidden");
  }
  const poseEm = (q, s) => s < 0 ? ir(s + ENTRADA * RITMO, 0, ENTRADA * RITMO, FE - 60, CASA, 1) : q.em(s).b;
  function quadro(agora) {
    if (!acao) return;
    if (reduzir.matches) { entregar(); encerrar(); return; } // ligaram "menos movimento" no meio do truque
    const seg = max(0, agora - acao.inicio) / 1000, q = truques[acao.nome], bruto = (seg - ENTRADA) * RITMO, s = min(q.dur, bruto);
    if (!acao.entregue && bruto >= q.pronto) entregar();
    if (acao?.entregue && agora - acao.quando > 950) { encerrar(); return; }
    if (!acao) return;
    const f = q.em(max(0, s));
    if (!acao.entregue) {
      medir(acao.novo);
      por(acao.velho, acao.novo, f.velho, camadas.cortes[0]); por(acao.novo, acao.novo, s < 0 ? null : f.novo, camadas.cortes[1]);
      mundo.setAttribute("transform", `translate(0 ${((f.y || 0) * ESCALA).toFixed(1)})`);
    } else for (const n of ["fundo", "frente"]) camadas[n].setAttribute("opacity", (1 - k(agora - acao.quando, 500, 900)).toFixed(2));
    const corpo = poseEm(q, s);
    montar(bonecoVivo, corpo);
    const pai = f.atras ? camadas.tras : camadas.boneco;
    if (bonecoVivo.g.parentNode !== pai) pai.append(bonecoVivo.g);
    sombras.forEach((o, i) => { // rastro verde quando ele corre
      const a = poseEm(q, max(-ENTRADA * RITMO, s - .04 * (i + 1))), v = hypot(a.x - corpo.x, a.h - corpo.h) / (i + 1), op = f.atras ? 0 : lim((v - 14) / 40, 0, .4 - .15 * i);
      o.g.setAttribute("opacity", op.toFixed(2)); if (op) montar(o, a);
    });
    camadas.sombra.setAttribute("opacity", f.sombra ? .9 : 0); camadas.sombra.setAttribute("rx", 10 + (R - L) * .48 * (f.sombra || 0));
    camadas.objetos.replaceChildren(); camadas.efeitos.replaceChildren();
    if (s >= 0) {
      movendo = true; try { f.obj?.(camadas.objetos); } finally { movendo = false; }
      (f.fx || []).forEach((x, i) => x && traco(camadas.efeitos, x[0], x[1], x[2], { opacity: x[3].toFixed(2), semente: 90 + i, movel: true, amplitude: 1.6 }));
    }
  }
  const api = { aoEntregar: null, ligado, truques, preparar, area, demora, comecar, encerrar, quadro, get ativo() { return !!acao; }, get indo() { return acao && !acao.entregue ? acao : null; } };
  return api;
})();
const APRESENTADOR_CSS = `
  .no-truque .cena:not(.em-cena), .no-truque .fora-do-truque { opacity:0 !important; }
  .no-truque .cena.em-cena { opacity:1 !important; }
  .no-truque .cena { transition:none !important; }
`;
// Usadas também pelo gerador de vídeo.
function vistaDoPalco(c) { return enquadrar(apresentador.area(c)); }
const tempoDoTruque = passo => reduzir.matches ? 0 : apresentador.demora(passo);
