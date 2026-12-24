// O carinha do LiveChalk: mora no site, sobe nas linhas da página, desce de corda e mostra as coisas.
// Desenho e código próprios, sem biblioteca. Não aparece para quem pede menos movimento e pode ser escondido.
(() => {
  if (window.carinha || matchMedia("(prefers-reduced-motion:reduce)").matches) return;
  const { sin, cos, PI, abs, min, max, hypot, atan2, acos, exp, round, sign } = Math;
  const lim = (v, a, b) => max(a, min(b, v)), mix = (a, b, u) => a + (b - a) * u, r1 = v => round(v * 10) / 10;
  const suave = u => { u = lim(u, 0, 1); return u * u * (3 - 2 * u); };
  // Traço à mão que entorta conforme o lugar: nunca reto e nunca tremendo.
  const torto = (x, y, f = 1.6) => [x + f * (.7 * sin(y / 13) + .4 * sin(y / 5.7 + 2)), y + f * (.7 * sin(x / 15 + 1) + .4 * sin(x / 6.3))];
  const linha = (x1, y1, x2, y2, f) => { const n = max(2, round(hypot(x2 - x1, y2 - y1) / 9)); let d = ""; for (let i = 0; i <= n; i++) { const p = torto(mix(x1, x2, i / n), mix(y1, y2, i / n), f); d += (i ? "L" : "M") + r1(p[0]) + " " + r1(p[1]); } return d; };
  const lerSalvo = () => { try { return localStorage.getItem("livechalk.carinha"); } catch { return null; } };
  const salvar = v => { try { localStorage.setItem("livechalk.carinha", v); } catch {} };

  const K = min(innerWidth, 900) < 700 ? 1.05 : 1.4; // tamanho dele

  // ----- palco -----
  const el = (tag, at = {}, pai) => { const n = document.createElementNS("http://www.w3.org/2000/svg", tag); for (const k in at) n.setAttribute(k, at[k]); pai?.appendChild(n); return n; };
  const traco = { fill: "none", "stroke-linecap": "round", "stroke-linejoin": "round" };
  const palco = el("svg", { "aria-hidden": "true", style: "position:fixed;inset:0;width:100%;height:100%;z-index:1;pointer-events:none;overflow:hidden;contain:strict;will-change:transform;margin:0;max-height:none;aspect-ratio:auto" });
  const escadaNo = el("path", { ...traco, stroke: "#f59e42", "stroke-width": 2.6 }, palco);
  const corda = el("path", { ...traco, stroke: "#c9b98a", "stroke-width": 2.4 }, palco);
  const heli = el("g", { ...traco, stroke: "#60a5fa", "stroke-width": 2.6, opacity: 0 }, palco);
  el("path", { d: "M-20 2Q-22 -13 -2 -13Q17 -13 21 0Q19 12 1 12Q-17 13 -20 2ZM4 -12Q6 -2 20 -1", fill: "#030806" }, heli);
  el("path", { d: "M-20 -2Q-33 -5 -44 -4M-45 -11Q-43 -3 -46 4M-11 12L-13 18M9 12L11 18M-21 19Q0 17 21 18M0 -13L.5 -20" }, heli);
  const helice = el("path", { d: "M-32 -20Q-14 -22 0 -20Q16 -18 32 -21", stroke: "#e8efe9" }, heli);
  const homem = el("g", traco, palco);
  const sombra = el("path", { stroke: "#030806", "stroke-width": 8 }, homem), longe = el("path", { stroke: "#8fa096", "stroke-width": 2.8 }, homem), corpo = el("path", { stroke: "#e8efe9", "stroke-width": 3 }, homem);
  const cachecol = el("path", { stroke: "#f59e42", "stroke-width": 4 }, homem);
  const cabeca = el("g", {}, homem);
  el("path", { d: "M-9.4 .6C-10 -6 -5.4 -10.2 .6 -9.8C7 -9.6 10.2 -4.8 9.5 1.2C9 7 4.6 10 -1 9.6C-6.4 9.4 -9 5.6 -9.4 .6Z", fill: "#030806", stroke: "#e8efe9", "stroke-width": 2.8 }, cabeca);
  const rosto = el("path", { stroke: "#e8efe9", "stroke-width": 2.4 }, cabeca);
  const lapis = el("path", { d: "M0 0L5 -3L21 -13L24 -8L8 2ZM19 -12L22 -7", fill: "#030806", stroke: "#4ade80", "stroke-width": 2.2, opacity: 0 }, homem);
  const bracoFrente = el("path", { stroke: "#e8efe9", "stroke-width": 3 }, homem);
  const magia = el("path", { ...traco, stroke: "#4ade80", "stroke-width": 2.6 }, palco), po = el("path", { ...traco, stroke: "#fde68a", "stroke-width": 2.4 }, palco);
  const balao = el("g", { opacity: 0 }, palco), balaoFundo = el("path", { fill: "#08100c", stroke: "#4ade80", "stroke-width": 1.8, "stroke-linejoin": "round" }, balao);
  const balaoTexto = el("text", { fill: "#e8efe9", "font-size": 15, "font-family": '"Segoe Print","Ink Free","Comic Sans MS",cursive', "text-anchor": "middle" }, balao);
  document.body.appendChild(palco);

  const botao = document.createElement("button");
  botao.type = "button";
  botao.style.cssText = "position:fixed;left:12px;bottom:10px;z-index:3;font:13px/1.4 system-ui,sans-serif;color:#9db3a6;background:#08100ce6;border:1px solid #1d3227;border-radius:9px;padding:4px 10px;cursor:pointer";
  document.body.appendChild(botao);

  // ----- onde ele pisa -----
  const ONDE = "header img, h1, h2, .botao.cheio, .instalar, .cartao, figure, .demo, .metodo, .codigo pre, footer";
  let dentro = null, chaos = [], leu = -1e9;
  const topo = () => dentro ? 0 : (document.querySelector("nav")?.getBoundingClientRect().bottom ?? 0);
  function medir(no) {
    let r = no.getBoundingClientRect();
    if (/^H[12]$/.test(no.tagName)) { const f = document.createRange(); f.selectNodeContents(no); r = f.getBoundingClientRect(); }
    return { no, x1: r.left + 12, x2: r.right - 12, y: r.top + scrollY };
  }
  function lerChaos(agora, ja) {
    if (!ja && agora - leu < 350) return;
    leu = agora;
    const nos = dentro ? [...dentro.querySelectorAll("#campos input, .instalar, h3"), dentro] : document.querySelectorAll(ONDE);
    chaos = [...nos].filter(n => n.offsetWidth > 70 && n.getClientRects().length).map(medir).filter(c => c.x2 - c.x1 > 40);
  }
  const visivel = c => { const y = c.y - scrollY; return y > topo() + (dentro ? 20 : 58 * K) && y < innerHeight - 6; };

  // ----- estado -----
  const eu = { x: innerWidth * .7, y: 0, dir: -1, modo: "corda", chao: null, vx: 0, fase: 0, t0: 0 };
  const vara = { sx: innerWidth * .7, sy: -60, alvo: null, giro: 0, hy: -60, some: 1 };
  const mouse = { x: innerWidth * .4, y: innerHeight * .5, quando: -1e9 };
  let rolou = -1e9, velRola = 0, ultimoY = scrollY, tarefa = null, fala = { ate: 0, u: 0 }, plano = null, escada = null, pulo = null, tele = null, parado = 0, querer = null, vivo = true, editando = false, gesto = 0;
  const ditas = new Set();
  function dizer(texto, dura = 2600, uma) {
    if (uma) { if (ditas.has(uma)) return; ditas.add(uma); }
    balaoTexto.textContent = texto;
    fala = { ate: relogio + dura, u: 0, w: 0 };
  }
  let relogio = 0;
  // mandar(no, ...): ele larga tudo, vai até o elemento e aponta para "mira".
  const mandar = (no, { mira = no, texto, dura = 3200, chegou, x } = {}) => { tarefa = { no, mira, texto, dura, chegou, x, fim: 0, limite: relogio + 14000 }; plano = null; };

  // ----- decidir para onde ir -----
  const distancia = (c, x, y) => hypot(max(c.x1 - x, 0, x - c.x2) * 1.1, (c.y - y) * 1.25);
  function escolher(agora) {
    if (tarefa) {
      if (agora > tarefa.limite) { tarefa = null; return null; }
      const c = chaos.find(o => o.no === tarefa.no);
      if (!c) { tarefa = null; return null; }
      if (!visivel(c)) return null;
      const m = tarefa.mira.getBoundingClientRect(), mx = m.left + m.width / 2;
      return { c, x: tarefa.x != null ? mix(c.x1, c.x2, tarefa.x) : lim(mx - 46 * sign(mx - eu.x || 1), c.x1, c.x2) };
    }
    if (agora - mouse.quando > 5000) return eu.chao ? { c: eu.chao, x: eu.x } : null;
    const my = mouse.y + scrollY + 26, vistos = chaos.filter(visivel);
    if (!vistos.length) return null;
    let melhor = vistos.reduce((a, b) => distancia(b, mouse.x, my) < distancia(a, mouse.x, my) ? b : a);
    if (eu.chao && melhor.no !== eu.chao.no && visivel(eu.chao) && distancia(eu.chao, mouse.x, my) < distancia(melhor, mouse.x, my) + 80) melhor = eu.chao;
    if (melhor.no !== querer?.no) { querer = { no: melhor.no, desde: agora }; }
    if (eu.chao && melhor.no !== eu.chao.no && agora - querer.desde < 850) return { c: eu.chao, x: eu.x };
    // Para ao lado do ponteiro, não embaixo dele.
    const lado = eu.x < mouse.x ? -1 : 1, x = lim(calmo + 56 * lado, melhor.x1, melhor.x2);
    return { c: melhor, x: melhor.no === eu.chao?.no && abs(x - eu.x) < 70 && abs(eu.vx) < 14 ? eu.x : x };
  }
  function pegarCorda(alvo) {
    vara.sx = eu.x; vara.sy = eu.y - scrollY; vara.alvo = alvo; vara.giro = 0; vara.some = 0; vara.hy = min(vara.hy, -30);
    eu.modo = "corda"; tele = null; eu.chao = null; escada = null; plano = null;
  }
  // Rolou rápido demais: ele some num rabisco de giz e reaparece desenhado no lugar novo.
  function sumir() {
    tele = { fase: "sai", u: 0, x: eu.modo === "corda" ? vara.sx : eu.x, y: lim(eu.modo === "corda" ? vara.sy : eu.y - scrollY, topo() + 90 * K, innerHeight - 20) };
    eu.modo = "tele"; eu.chao = null; escada = null; fala.ate = 0;
  }
  function teleportar(agora, dt) {
    if (tele.fase === "sai") { tele.u += dt / .5; if (tele.u >= 1) tele = { ...tele, fase: "longe", u: 1 }; return; }
    if (tele.fase === "longe") {
      if (agora - rolou < 320) return;
      lerChaos(agora, true);
      const vistos = chaos.filter(visivel); if (!vistos.length) return;
      const px = agora - mouse.quando < 6000 ? mouse.x : innerWidth * .6, py = scrollY + innerHeight * .5;
      const c = (tarefa && vistos.find(o => o.no === tarefa.no)) ?? vistos.reduce((a, b) => distancia(b, px, py) < distancia(a, px, py) ? b : a);
      tele = { fase: "volta", u: 1, c, x: lim(px + 60, c.x1, c.x2), y: 0 }; eu.x = tele.x; eu.y = c.y; return;
    }
    const c = chaos.find(o => o.no === tele.c.no) ?? tele.c;
    eu.y = c.y; tele.y = c.y - scrollY; tele.u -= dt / .65;
    if (agora - rolou < 100 && !visivel(c)) { sumir(); return; }
    if (tele.u <= 0) { tele = null; pousar(c); chegada(c); }
  }
  function seguir(agora, dt) {
    const alvo = escolher(agora);
    if (!alvo) { if (tarefa && eu.chao && agora - rolou > 500) { const c = chaos.find(o => o.no === tarefa.no); if (!c || c.y - scrollY > innerHeight || c.y < scrollY) tarefa = null; } return andar(eu.x, dt); }
    const { c, x } = alvo;
    if (c.no === eu.chao.no) {
      andar(x, dt);
      if (tarefa && abs(eu.x - x) < 5) {
        if (!tarefa.fim) { tarefa.fim = agora + tarefa.dura; if (tarefa.texto) dizer(tarefa.texto, tarefa.dura); tarefa.chegou?.(); }
        else if (agora > tarefa.fim && !editando) tarefa = null;
      }
      return;
    }
    const dy = c.y - eu.y, perto = lim(eu.x, c.x1, c.x2);
    if (abs(dy) < 150 && abs(perto - eu.x) < 210) { pulo = { x1: eu.x, y1: eu.y, x2: perto, c, t: 0, dura: .6 + abs(dy) / 600 + abs(perto - eu.x) / 600 }; eu.dir = sign(perto - eu.x) || eu.dir; eu.modo = "pulo"; return; }
    if (dy < 0) {
      const coluna = lim(lim(x, c.x1, c.x2), eu.chao.x1, eu.chao.x2);
      if (coluna >= c.x1 && coluna <= c.x2 && -dy < innerHeight) {
        if (abs(coluna - eu.x) > 4) return andar(coluna, dt);
        escada = { x: eu.x, y1: eu.y, y2: c.y, c, u: 0 }; eu.modo = "escada"; return;
      }
    }
    pegarCorda({ no: c.no, x: lim(x, c.x1, c.x2) });
  }
  function andar(x, dt) {
    const falta = x - eu.x, corre = abs(falta) > 420 ? 190 : 92;
    const quer = abs(falta) < 3 ? 0 : sign(falta) * min(corre, abs(falta) * 3.2 + 16);
    eu.vx = mix(eu.vx, quer, 1 - exp(-dt * 6));
    if (abs(eu.vx) < 4) eu.vx = 0;
    eu.x = lim(eu.x + eu.vx * dt, eu.chao.x1, eu.chao.x2);
    eu.fase += abs(eu.vx) * dt / (11.5 * K);
    if (abs(eu.vx) > 14) { eu.dir = sign(eu.vx); parado = 0; } else parado += dt;
  }
  function pousar(c) { eu.chao = c; eu.y = c.y; eu.modo = "chao"; eu.vx = 0; parado = 0; gesto = .22; }

  // ----- corpo -----
  const PERNA = 13.6, BRACO = 12, OMBRO = 19;
  function dobra(a, b, l, lado) {
    let dx = b[0] - a[0], dy = b[1] - a[1], d = hypot(dx, dy) || .01; const m = min(d, 2 * l - .3); dx *= m / d; dy *= m / d; d = m;
    const ang = atan2(dy, dx) + lado * acos(lim(d / (2 * l), -1, 1)), j = [a[0] + l * cos(ang), a[1] + l * sin(ang)], f = [a[0] + dx, a[1] + dy];
    const v = -1.8 * lado, meio = (p, q) => { const ex = q[0] - p[0], ey = q[1] - p[1], e = hypot(ex, ey) || 1; return [(p[0] + q[0]) / 2 - ey / e * v, (p[1] + q[1]) / 2 + ex / e * v]; };
    const j1 = [mix(a[0], j[0], .82), mix(a[1], j[1], .82)], j2 = [mix(j[0], f[0], .18), mix(j[1], f[1], .18)], m1 = meio(a, j1), m2 = meio(j2, f), p = q => r1(q[0]) + " " + r1(q[1]);
    return { d: `M${p(a)}Q${p(m1)} ${p(j1)}Q${p(j)} ${p(j2)}Q${p(m2)} ${p(f)}`, f };
  }
  const pose = { hx: 0, hy: -26, inc: 0, p1x: 4, p1y: 0, p2x: -4, p2y: 0, m1x: 6, m1y: -25, m2x: -6, m2y: -25, cab: 0, giro: 0, lapis: 0 };
  const juntar = (alvo, k) => { for (const c in pose) pose[c] = mix(pose[c], alvo[c] ?? 0, k); };
  // Medidas em volta dos pés, com ele olhando para a direita.
  function posar(agora, s) {
    const respira = sin(s * 2.4) * .5, base = { hx: 0, hy: -26 + respira, inc: .03, p1x: 5, p1y: 0, p2x: -5, p2y: 0, m1x: 8, m1y: -26 + respira, m2x: -7, m2y: -26 + respira, cab: 0, giro: 0, lapis: 0 };
    if (eu.modo === "corda") {
      const c = sin(s * 5) * 1.5;
      return { ...base, hx: -3, hy: -29, inc: .1, p1x: 4, p1y: -7 + c, p2x: 0, p2y: -1 - c, m1x: 1, m1y: -66 + c, m2x: 1, m2y: -56 - c, giro: vara.giro };
    }
    if (eu.modo === "escada") {
      const f = eu.fase, a = sin(f), sobe = v => max(0, v) * 9;
      return { ...base, hx: 0, hy: -26 - 1.5 * abs(a), inc: 0, p1x: 5, p1y: -sobe(a) - 1, p2x: -5, p2y: -sobe(-a) - 1, m1x: 7, m1y: -58 - sobe(-a), m2x: -7, m2y: -58 - sobe(a) };
    }
    if (eu.modo === "pulo") { const u = pulo.t; return { ...base, hy: -27, inc: .15, p1x: mix(9, 6, u), p1y: -9 * sin(PI * u), p2x: mix(-9, -4, u), p2y: -4 * sin(PI * u), m1x: 13, m1y: -56 + 16 * u, m2x: -12, m2y: -54 + 16 * u }; }
    if (gesto > 0) return { ...base, hy: -19, inc: .22, p1x: 7, p2x: -7, m1x: 13, m1y: -30, m2x: -11, m2y: -28 };
    if (abs(eu.vx) > 14) {
      const f = eu.fase, corre = lim((abs(eu.vx) - 110) / 80, 0, 1), p = mix(9, 13, corre), l = mix(5, 9, corre), g = mix(8, 12, corre);
      return { ...base, hy: -25.2 - abs(sin(f)) * 1.6, inc: mix(.1, .28, corre), p1x: p * cos(f), p1y: -max(0, -sin(f)) * l, p2x: -p * cos(f), p2y: -max(0, sin(f)) * l,
        m1x: 3 - g * cos(f), m1y: mix(-27, -34, corre), m2x: 3 + g * cos(f), m2y: mix(-27, -34, corre) };
    }
    const olha = (x, y) => lim(atan2(y - (eu.y - scrollY - 56 * K), abs(x - eu.x) + 30), -.5, .55);
    if (tarefa?.fim) {
      const m = tarefa.mira.getBoundingClientRect(), mx = lim(eu.x, m.left + 8, m.right - 8) + (m.width > 200 ? 26 * eu.dir : 0), my = lim(eu.y - scrollY, m.top + 10, m.bottom);
      const a = atan2(my - (eu.y - scrollY - 42 * K), (mx - eu.x) * eu.dir || 20), bate = editando ? 2.2 * sin(s * 21) : 1.6 * sin(s * 5);
      return { ...base, inc: .12, m1x: 3 + cos(a) * 23 + bate, m1y: -44 + sin(a) * 23 + bate * .5, m2x: -9, m2y: -31, cab: olha(mx, my), lapis: editando ? 1 : 0 };
    }
    if (parado > 9) { const b = sin(s * 1.8) * 3; return { ...base, hy: -3, inc: -.06, p1x: 9 + b * .5, p1y: 19 + b * .3, p2x: 4 - b * .5, p2y: 20 - b * .3, m1x: 9, m1y: -2, m2x: -9, m2y: -1, cab: olha(mouse.x, mouse.y) }; }
    if (parado > 3.4 && parado < 5.2) return { ...base, m1x: 13 + 5 * sin(s * 11), m1y: -62, cab: -.05 };
    return { ...base, cab: olha(mouse.x, mouse.y) };
  }
  function desenhar(agora, s, dt) {
    juntar(posar(agora, s), 1 - exp(-dt * (eu.modo === "chao" && abs(eu.vx) > 14 || eu.modo === "escada" ? 30 : 16)));
    const p = pose, naCorda = eu.modo === "corda", x = tele ? tele.x : naCorda ? vara.sx : eu.x, y = tele ? tele.y : naCorda ? vara.sy : eu.y - scrollY, costas = eu.modo === "escada";
    const q = [p.hx, p.hy], o = [p.hx + sin(p.inc) * OMBRO, p.hy - cos(p.inc) * OMBRO], c = [o[0] + sin(p.inc + p.cab * .3) * 12.5, o[1] - 12.5];
    const p1 = dobra(q, [p.p1x, p.p1y], PERNA, -1), p2 = dobra(q, [p.p2x, p.p2y], PERNA, -1), m1 = dobra(o, [p.m1x, p.m1y], BRACO, p.m1y < o[1] - 6 ? -1 : 1), m2 = dobra(o, [p.m2x, p.m2y], BRACO, p.m2y < o[1] - 6 && !costas ? -1 : 1);
    const pe = (f, py) => `L${r1(f[0] + 5)} ${r1(f[1] + (py < -2 ? 1.6 : .2))}`;
    const tronco = `M${r1(q[0])} ${r1(q[1])}Q${r1((q[0] + o[0]) / 2 - 1.6 - p.inc * 6)} ${r1((q[1] + o[1]) / 2)} ${r1(o[0])} ${r1(o[1])}L${r1(o[0] + .6)} ${r1(o[1] - 3)}`;
    const atras = p2.d + pe(p2.f, p.p2y) + m2.d, frente = p1.d + pe(p1.f, p.p1y) + tronco;
    sombra.setAttribute("d", atras + frente + m1.d); longe.setAttribute("d", atras); corpo.setAttribute("d", frente); bracoFrente.setAttribute("d", m1.d);
    const vento = naCorda ? 5 + abs(p.giro) * 14 : abs(eu.vx) / 26 + 2, onda = sin(s * 9) * (1 + vento * .22);
    cachecol.setAttribute("d", `M${r1(o[0] - 3.5)} ${r1(o[1] - 1.4)}Q${r1(o[0])} ${r1(o[1] + 1.4)} ${r1(o[0] + 4)} ${r1(o[1] - 1.6)}M${r1(o[0] - 2)} ${r1(o[1])}Q${r1(o[0] - 5 - vento * .5)} ${r1(o[1] + 2 + onda)} ${r1(o[0] - 7 - vento)} ${r1(o[1] + 7 - vento * .5 - onda)}`);
    cabeca.setAttribute("transform", `translate(${r1(c[0])} ${r1(c[1])}) rotate(${r1((p.inc * .5 + p.cab) * 57)})`);
    const pisca = s % 3.7 < .12, feliz = fala.ate > agora || eu.modo !== "chao" || parado > 3.4;
    rosto.setAttribute("d", costas ? "" : (pisca ? "M0 -1.6h2.4M5 -1.6h2" : "M1 -3.2l.2 2M6 -3.2l.1 2") + (feliz ? "M-.4 3Q3.4 7.2 7 2.4" : "M.8 4.2Q3.6 5.6 6.4 3.8"));
    lapis.setAttribute("opacity", r1(p.lapis)); lapis.setAttribute("transform", `translate(${r1(m1.f[0])} ${r1(m1.f[1])}) rotate(${editando ? r1(140 + 7 * sin(s * 21)) : 140})`);
    homem.setAttribute("transform", `translate(${r1(x)} ${r1(y)}) rotate(${r1(p.giro * 57 * (naCorda ? 1 : 0))} 0 ${-66 * K}) scale(${eu.dir * K} ${K})` + (tele ? ` translate(0 -33) rotate(${r1(300 * tele.u * tele.u)}) scale(${max(.001, round((1 - suave(tele.u)) * 1000) / 1000)}) translate(0 33)` : ""));
    rabiscar(s);

    // helicóptero e corda
    const fora = -70, querHy = naCorda ? topo() + 34 : fora;
    vara.hy = mix(vara.hy, querHy, 1 - exp(-dt * (naCorda ? 5 : 2.2)));
    vara.hx = mix(vara.hx ?? vara.sx, naCorda ? vara.sx - sin(p.giro) * 60 * K : (vara.hx ?? 0) + 260, 1 - exp(-dt * (naCorda ? 9 : .9)));
    const some = vara.hy > fora + 14;
    heli.setAttribute("opacity", some ? 1 : 0); heli.setAttribute("transform", `translate(${r1(vara.hx)} ${r1(vara.hy + sin(s * 5) * 2)}) rotate(${r1(lim(p.giro * 26, -14, 14) + 3)})`);
    helice.setAttribute("transform", `scale(${r1(cos(s * 38) * 10) / 10 || .1} 1)`);
    if (naCorda) { const g = p.giro, mao = [x, y - 66 * K], pontaX = x - sin(g) * 88 * K, pontaY = y + 20 * K; corda.setAttribute("d", `M${r1(vara.hx)} ${r1(vara.hy + 12)}Q${r1((vara.hx + mao[0]) / 2 + g * 30)} ${r1((vara.hy + mao[1]) / 2)} ${r1(mao[0] + eu.dir)} ${r1(mao[1])}Q${r1(x - sin(g) * 40)} ${r1(y - 20)} ${r1(pontaX + 3 * sin(s * 4))} ${r1(pontaY)}`); }
    else if (some) corda.setAttribute("d", `M${r1(vara.hx)} ${r1(vara.hy + 12)}q${r1(-6 + 4 * sin(s * 6))} 26 ${r1(-14 + 6 * sin(s * 5))} 52`); else corda.setAttribute("d", "");

    // escada: aparece riscada e some depois que ele sobe
    if (escada) {
      const e = escada, y1 = e.y1 - scrollY, y2 = e.y2 - scrollY - 4, sobe = mix(y1, y2, suave(e.u * 1.2)); let d = linha(e.x - 11 * K, y1, e.x - 10 * K, sobe) + linha(e.x + 11 * K, y1, e.x + 10 * K, sobe);
      for (let yy = y1 - 12; yy > sobe; yy -= 16) d += linha(e.x - 11 * K, yy, e.x + 11 * K, yy + 1.5 * sin(yy), 1);
      escadaNo.setAttribute("d", d); escadaNo.setAttribute("opacity", e.sai != null ? r1(max(0, 1 - e.sai * 2.5)) : 1);
      if (e.sai != null) { e.sai += dt; if (e.sai > .4) { escada = null; escadaNo.setAttribute("d", ""); } }
    } else if (escadaNo.getAttribute("d")) escadaNo.setAttribute("d", "");

    // balão de fala
    fala.u = lim(fala.u + (fala.ate > agora ? dt * 7 : -dt * 7), 0, 1);
    balao.setAttribute("opacity", r1(fala.u));
    if (fala.u > 0) {
      fala.w ||= balaoTexto.getComputedTextLength() + 26;
      const w = fala.w, h = 34, bx = lim(x, w / 2 + 8, innerWidth - w / 2 - 8), acima = y - 82 * K - 34 > topo(), by = acima ? y - 72 * K - 30 : y - 40 * K, cx = acima ? bx : lim(x + (x > innerWidth / 2 ? -1 : 1) * (w / 2 + 26), w / 2 + 8, innerWidth - w / 2 - 8);
      const a = cx - w / 2, b = cx + w / 2, bico = lim(x, a + 16, b - 16);
      balaoFundo.setAttribute("d", `M${a + 9} ${by - h / 2 + 1}Q${cx} ${by - h / 2 - 3} ${b - 8} ${by - h / 2}Q${b + 2} ${by - h / 2 + 2} ${b} ${by}Q${b + 1} ${by + h / 2} ${b - 9} ${by + h / 2}` + (acima ? `L${bico + 7} ${by + h / 2 + 1}L${bico + 1} ${by + h / 2 + 10}L${bico - 6} ${by + h / 2}` : "") + `Q${cx - w / 4} ${by + h / 2 + 2} ${a + 8} ${by + h / 2 - 1}Q${a - 2} ${by + h / 2 - 2} ${a + 1} ${by}Q${a - 1} ${by - h / 2 + 1} ${a + 9} ${by - h / 2 + 1}Z`);
      balaoTexto.setAttribute("x", cx); balaoTexto.setAttribute("y", by + 5);
    }
  }

  function rabiscar(s) {
    if (!tele || tele.fase === "longe") { if (magia.getAttribute("d")) { magia.setAttribute("d", ""); po.setAttribute("d", ""); } return; }
    const u = tele.u, forca = sin(PI * lim(u, 0, 1)), cy = tele.y - 33 * K; let d = "", g = "";
    for (let i = 0; i <= 46; i++) { const a = i / 46 * PI * 5.2 + s * 9, raio = (6 + i * .92) * K * (.35 + .75 * forca), q = torto(tele.x + cos(a) * raio, cy + sin(a) * raio * 1.15, 2.4); d += (i ? "L" : "M") + r1(q[0]) + " " + r1(q[1]); }
    for (let i = 0; i < 12; i++) { const a = i * 2.4 + .5, r = (26 + 46 * (tele.fase === "sai" ? u : 1 - u) + 7 * (i % 3)) * K; g += `M${r1(tele.x + cos(a) * r)} ${r1(cy + sin(a) * r)}l${r1(cos(a) * 7)} ${r1(sin(a) * 7 + 1)}`; }
    magia.setAttribute("d", d); magia.setAttribute("opacity", r1(forca)); po.setAttribute("d", g); po.setAttribute("opacity", r1(forca));
  }

  // ----- vida -----
  let antes = 0, pedido = 0, calmo = mouse.x, pressa = 0, yAntes = scrollY;
  function quadro(agora) {
    pedido = requestAnimationFrame(quadro);
    // Em página pesada ele pula quadros em vez de andar em câmera lenta.
    const total = min(.4, max(.001, (agora - antes) / 1000)), partes = Math.ceil(total / .05); antes = agora; relogio = agora;
    for (let i = 0; i < partes; i++) viver(agora, agora / 1000, total / partes);
    if (eu.modo === "chao" && abs(eu.vx) < 14) ensaiar(agora);
    desenhar(agora, agora / 1000, total);
  }
  function viver(agora, s, dt) {
    calmo = mix(calmo, mouse.x, 1 - exp(-dt * 1.8));
    velRola = mix(velRola, (scrollY - ultimoY) / dt, 1 - exp(-dt * 13)); ultimoY = scrollY;
    lerChaos(agora);
    if (eu.chao && !tele) { const c = chaos.find(o => o.no === eu.chao.no); if (c) { eu.chao = c; if (eu.modo === "chao") { eu.y = c.y; eu.x = lim(eu.x, c.x1, c.x2); } } else if (eu.modo === "chao") pegarCorda(null); }
    gesto = max(0, gesto - dt);
    // Rolagem somada nos últimos instantes: calma vai de corda, apressada vai de teleporte.
    pressa = pressa * exp(-dt * 2.2) + abs(scrollY - yAntes); yAntes = scrollY;
    if (pressa > innerHeight * .85 && agora - rolou < 200 && !dentro && eu.modo !== "tele") sumir();
    if (eu.modo === "tele") teleportar(agora, dt);
    else if (eu.modo === "chao") {
      if (!visivel(eu.chao)) pegarCorda(null);
      else if (gesto <= 0) seguir(agora, dt);
    } else if (eu.modo === "pulo") {
      pulo.t += dt / pulo.dura; const u = min(1, pulo.t), c = chaos.find(o => o.no === pulo.c.no) ?? pulo.c;
      eu.x = mix(pulo.x1, pulo.x2, u); eu.y = mix(pulo.y1, c.y, u) - 4 * u * (1 - u) * (34 + max(0, pulo.y1 - c.y) * .35);
      if (u >= 1) pousar(c);
    } else if (eu.modo === "escada") {
      const e = escada, longa = (e.y1 - e.y2) / 300; e.u += dt * 2.6;
      if (e.u > .55) { const v = 82 * max(1, longa); eu.y -= v * dt; eu.fase += dt * 8 / K * min(1.6, max(1, longa)); }
      if (eu.y <= e.y2) { e.sai = 0; pousar(e.c); }
      else if (eu.y - scrollY < topo() || eu.y - scrollY > innerHeight + 60) pegarCorda(null);
    } else {
      const rolando = agora - rolou < 260;
      let c = vara.alvo && chaos.find(o => o.no === vara.alvo.no);
      if (rolando || !c || !visivel(c)) {
        vara.alvo = null;
        if (!rolando) {
          const vistos = chaos.filter(visivel), t = tarefa && vistos.find(o => o.no === tarefa.no);
          if (tarefa && !t && !chaos.some(o => o.no === tarefa.no)) tarefa = null;
          const px = agora - mouse.quando < 5000 ? mouse.x : vara.sx, py = agora - mouse.quando < 5000 ? mouse.y + scrollY : scrollY + innerHeight * .55;
          c = t ?? (vistos.length ? vistos.reduce((a, b) => distancia(b, px, py) < distancia(a, px, py) ? b : a) : null);
          if (c) vara.alvo = { no: c.no, x: lim(px, c.x1, c.x2) };
        }
        vara.sy = mix(vara.sy, max(topo() + 40 + 66 * K, innerHeight * .42), 1 - exp(-dt * 3.4));
      } else {
        const tx = lim(vara.alvo.x, c.x1, c.x2), ty = c.y - scrollY, falta = tx - vara.sx;
        vara.sx += sign(falta) * min(abs(falta), (45 + abs(falta) * 1.5) * dt);
        if (abs(falta) > 6) eu.dir = sign(falta);
        const altura = abs(falta) > 30 ? min(ty - 40, max(topo() + 30 + 66 * K, vara.sy)) : ty, dy = altura - vara.sy;
        vara.sy += sign(dy) * min(abs(dy), (42 + abs(dy) * 1.5) * dt);
        if (abs(falta) < 3 && abs(ty - vara.sy) < 2) { eu.x = tx; eu.dir = mouse.x >= tx ? 1 : -1; pousar(c); chegada(c); }
      }
      vara.giro = mix(vara.giro, lim(velRola / 3800, -.5, .5) + .07 * sin(s * 2.6), 1 - exp(-dt * 5));
    }
    if (eu.modo === "chao" && abs(eu.vx) < 14) {
      const m = tarefa?.fim ? tarefa.mira.getBoundingClientRect() : null, olhar = m ? m.left + m.width / 2 : mouse.x;
      if (abs(olhar - eu.x) > 14 && !(m && m.width > 200)) eu.dir = sign(olhar - eu.x);
    }
  }

  // ----- o que ele fala e mostra -----
  const FALAS = { "o-que-e": "isso tudo num arquivo só", demo: "clica no quadro e aperta B!", video: "e no final vira vídeo!", recursos: "olha quanta coisa vem junto", instalar: "é aqui! escolhe só um jeito", pedir: "troca o que tá entre [ ]", english: "hello!" };
  function chegada(c) {
    if (tarefa || dentro) return;
    const secao = c.no.closest("section[id]")?.id;
    if (FALAS[secao]) dizer(FALAS[secao], 2800, secao);
    else if (!ditas.size) dizer(window.livechalkCenas ? "opa! mexe em tudo aí" : "opa! me segue... ou eu te sigo", 3000, "oi");
  }
  document.addEventListener("click", e => {
    if (!vivo) return;
    const copia = e.target.closest?.(".copiar"), metodo = e.target.closest?.("summary")?.parentElement, atalho = e.target.closest?.('a[href^="#"]');
    // Espera o botão dizer se a cópia deu certo antes de comentar.
    if (copia) setTimeout(() => { const deu = copia.textContent; mandar(copia.parentElement.querySelector("pre"), { mira: copia, texto: deu === "copiado!" ? "copiou! agora cola lá" : deu === "use Ctrl+C" ? "não copiou: aperta Ctrl+C" : "", dura: 3000 }); }, 150);
    else if (metodo?.matches(".metodo")) setTimeout(() => {
      if (!metodo.open) return;
      leu = -1e9;
      const passos = metodo.querySelectorAll("li").length, codigo = metodo.querySelector(".codigo pre");
      mandar(metodo, { mira: metodo.querySelector("summary"), texto: passos ? `são ${passos} passos, vai na ordem` : "é só seguir isso aqui", dura: 2600, x: .3, chegou: () => { if (codigo) setTimeout(() => { if (metodo.open && !tarefa?.no?.matches?.("pre")) mandar(codigo, { mira: codigo.parentElement.querySelector(".copiar") ?? codigo, texto: "copia por aqui", dura: 3200 }); }, 2700); } });
    }, 60);
    else if (atalho) { const s = document.getElementById(atalho.hash.slice(1)), alvo = s?.matches(".metodo") ? s : s?.querySelector("h2"); if (alvo) { ditas.delete(s.id); mandar(alvo, { mira: alvo, texto: FALAS[s.id] ?? "é esse aqui", dura: 3000 }); } }
  }, true);

  // Na página das cenas ele pega o lápis e troca os textos na frente da pessoa.
  const TROCAS = { no_ao_plano: ["o que dói", "o caminho", "virou!"], xeque_mate: ["negócio fechado!"], funil_de_vendas: ["curtiu", "chamou", "pagou!"], anuncio_decola: ["promover", "visitas"], livro_magico: ["sua aula"],
    formatura: ["passamos, galera!"], golaco: ["É NOSSA!"], fase_de_plataforma: ["moedas"], hamburguer: ["pão de batata", "carne 200 g", "cheddar", "picles", "rúcula", "CROC!"], churrasco: ["no capricho!"] };
  let proxima = 0, vez = 0;
  const espera = ms => new Promise(ok => setTimeout(ok, ms));
  // Apaga e escreve letra por letra; "seguir" devolve falso quando a pessoa assume.
  async function digitar(de, para, mostrar, continua) {
    for (let n = de.length; n >= 0; n -= 1) { if (!continua()) return false; mostrar(de.slice(0, n) || " "); await espera(34); }
    for (let n = 1; n <= para.length; n++) { if (!continua()) return false; mostrar(para.slice(0, n)); await espera(85); }
    return true;
  }
  function ensaiar(agora) {
    const lista = window.livechalkCenas;
    if (!lista || tarefa || editando || dentro || agora < proxima || agora - rolou < 900) return;
    const c = lista.map((o, i) => [o, i]).filter(([o]) => { const r = o.no.getBoundingClientRect(); return r.width && r.top > topo() + 58 * K && r.bottom < innerHeight + 90; }).sort((a, b) => (a[0].vezes ?? 0) - (b[0].vezes ?? 0))[0]?.[0];
    if (!c || !TROCAS[c.nome]) { proxima = agora + 1200; return; }
    c.vezes = (c.vezes ?? 0) + 1; const minha = ++vez, falas = ["dá pra trocar o texto, olha", "esse aqui também muda", "põe o nome que quiser"];
    mandar(c.no, { mira: c.no.querySelector("svg"), texto: falas[(vez - 1) % 3], dura: 60000, x: .16, chegou: async () => {
      const textos = [...c.textos], novos = TROCAS[c.nome], continua = () => vivo && minha === vez && tarefa?.no === c.no && !dentro && eu.modo === "chao";
      editando = true; tarefa.limite = relogio + 60000;
      try {
        for (let i = 0; i < min(novos.length, 3); i++) if (!await digitar(c.textos[i], novos[i], t => { textos[i] = t; c.trocar(textos); }, continua)) return;
        editando = false; dizer("viu? é tudo seu", 2400); await espera(3600);
      } finally { editando = false; c.trocar(c.textos); if (tarefa?.no === c.no) tarefa = null; proxima = relogio + 5200; }
    } });
  }
  // Janela da cena: ele desce junto, para dentro, e mostra os campos.
  addEventListener("cena-aberta", e => {
    if (!vivo) return;
    vez++; editando = false; tarefa = null; dentro = e.detail.janela; dentro.appendChild(palco); leu = -1e9; lerChaos(relogio, true);
    eu.x = lim(eu.x, 60, innerWidth - 60); pegarCorda(null); vara.sy = -30; vara.hy = -60;
    const minha = vez, campo = dentro.querySelector("#campos input"), botaoInstalar = dentro.querySelector(".instalar");
    if (!campo) { mandar(botaoInstalar, { texto: "essa anima quando instala. é grátis", dura: 5000 }); return; }
    let mexeu = false; const larga = ev => { if (ev.isTrusted && ev.target.closest?.("#campos")) { if (!mexeu) dizer("isso! manda ver", 2400); mexeu = true; } };
    dentro.addEventListener("pointerdown", larga); dentro.addEventListener("input", larga);
    const continua = () => vivo && minha === vez && dentro && !mexeu;
    mandar(campo, { texto: "escreve aqui e muda na hora", dura: 60000, x: .5, chegou: async () => {
      const original = campo.value, novo = TROCAS[e.detail.nome]?.[0] ?? "o seu texto", por = t => { campo.value = t; campo.dispatchEvent(new Event("input")); };
      tarefa.limite = relogio + 60000; await espera(900);
      if (continua()) { editando = true; const foi = await digitar(original, novo, por, continua); editando = false; if (foi) { dizer("agora você", 2600); await espera(3200); if (continua()) await digitar(novo, original, por, continua); } if (!mexeu && minha === vez) por(original); }
      if (minha === vez) tarefa = null;
    } });
    dentro.addEventListener("close", () => { dentro?.removeEventListener("pointerdown", larga); dentro?.removeEventListener("input", larga); }, { once: true });
  });
  addEventListener("cena-fechada", () => { if (!dentro) return; vez++; editando = false; tarefa = null; dentro = null; document.body.appendChild(palco); leu = -1e9; lerChaos(relogio, true); if (vivo) pegarCorda(null); proxima = relogio + 4000; });

  addEventListener("pointermove", e => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.quando = performance.now(); }, { passive: true });
  addEventListener("pointerdown", e => { mouse.x = e.clientX; mouse.y = e.clientY; mouse.quando = performance.now(); }, { passive: true });
  addEventListener("scroll", () => { rolou = performance.now(); }, { passive: true });
  addEventListener("resize", () => { leu = -1e9; });

  function ligar(v) {
    vivo = v; palco.style.display = v ? "" : "none"; botao.textContent = v ? "esconder o carinha" : "chamar o carinha";
    cancelAnimationFrame(pedido);
    if (v) { antes = performance.now(); eu.modo = "corda"; tele = null; eu.chao = null; vara.sx = innerWidth * .72; vara.sy = -40; vara.hy = -70; vara.hx = vara.sx; vara.alvo = null; pedido = requestAnimationFrame(quadro); }
    else { vez++; editando = false; tarefa = null; }
  }
  botao.onclick = () => { ligar(!vivo); salvar(vivo ? "sim" : "nao"); };
  window.carinha = { estado: () => ({ modo: eu.modo, x: round(eu.x), y: round(eu.y), chao: eu.chao?.no.id || eu.chao?.no.tagName || null, tarefa: Boolean(tarefa), editando, fala: fala.ate > relogio ? balaoTexto.textContent : "" }), mandar };
  ligar(lerSalvo() !== "nao");
})();
