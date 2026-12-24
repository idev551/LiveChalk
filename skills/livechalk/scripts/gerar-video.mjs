#!/usr/bin/env node
// Transforma um quadro pronto em vídeo MP4, no tempo escolhido. Tudo no computador, sem internet.
//   node gerar-video.mjs quadro.html                       tempo sugerido, calmo
//   node gerar-video.mjs quadro.html --duracao 90          90 segundos (aceita 1:30)
//   node gerar-video.mjs quadro.html --formato vertical    (sem dizer, segue o formato do quadro) horizontal ou 16:9 (1920x1080), vertical ou 9:16 (1080x1920), quadrado ou 1:1 (1080x1080)
//   node gerar-video.mjs quadro.html --so-tempo            só mostra os tempos, sem gerar
// Outras opções: --saida arquivo.mp4  --fps 30  --musica trilha.mp3  --volume-musica 0.12  --sem-voz  --sem-marca  --substituir
// Precisa de Node 22 ou mais novo, ffmpeg e Edge ou Chrome já instalados. Não instala nada.
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from "node:fs";
import { cpus, tmpdir } from "node:os";
import { basename, dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

const sair = mensagem => { throw Object.assign(new Error(mensagem), { conhecido: true }); };
const TAMANHOS = { horizontal: [1920, 1080], vertical: [1080, 1920], quadrado: [1080, 1080] };
const APELIDOS = { "16:9": "horizontal", "9:16": "vertical", "1:1": "quadrado" };
const ABERTURA = 2, FINAL = 4;

function navegador() {
  const env = process.env, lugares = [env.LIVECHALK_NAVEGADOR,
    ...[env["ProgramFiles(x86)"], env.ProgramFiles, env.LOCALAPPDATA].filter(Boolean).flatMap(p => [
      join(p, "Microsoft/Edge/Application/msedge.exe"), join(p, "Google/Chrome/Application/chrome.exe")]),
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/usr/bin/google-chrome", "/usr/bin/chromium", "/usr/bin/chromium-browser", "/usr/bin/microsoft-edge"];
  return lugares.find(p => p && existsSync(p)) ?? sair("Não achei Edge nem Chrome. Indique o programa em LIVECHALK_NAVEGADOR.");
}

// Entra antes da página: o tempo passa a andar só quando o script manda, quadro a quadro.
function relogioFalso() {
  let agora = 0, id = 0, pinturas = new Map(), sorte = 1;
  const esperas = new Map(), nascidas = new WeakMap(), base = 1.7e12;
  performance.now = () => agora;
  Date.now = () => base + agora;
  Math.random = () => (sorte = sorte * 16807 % 2147483647) / 2147483647;
  window.requestAnimationFrame = f => { pinturas.set(++id, f); return id; };
  window.cancelAnimationFrame = n => pinturas.delete(n);
  window.setTimeout = (f, ms = 0, ...a) => { esperas.set(++id, { f, a, quando: agora + Math.max(0, +ms || 0) }); return id; };
  window.setInterval = (f, ms = 0, ...a) => { const cada = Math.max(4, +ms || 0); esperas.set(++id, { f, a, quando: agora + cada, cada }); return id; };
  window.clearTimeout = window.clearInterval = n => esperas.delete(n);
  // Sem o observador, o motor considera todo boneco na tela.
  delete window.IntersectionObserver;
  window.__quadro = t => {
    for (;;) {
      let prox = null;
      for (const e of esperas) if (e[1].quando <= t && (!prox || e[1].quando < prox[1].quando)) prox = e;
      if (!prox) break;
      const [n, e] = prox;
      agora = Math.max(agora, e.quando);
      if (e.cada) e.quando += e.cada; else esperas.delete(n);
      if (typeof e.f === "function") e.f(...e.a);
    }
    agora = t;
    const vez = pinturas; pinturas = new Map();
    for (const f of vez.values()) f(t);
    for (const a of document.getAnimations()) {
      if (!nascidas.has(a)) { nascidas.set(a, t); a.pause(); }
      a.currentTime = t - nascidas.get(a);
    }
  };
}

// Vídeo em pé ou quadrado: o mesmo quadro, com a câmera de perto em cada parte, título fixo em cima
// e as etapas reempilhadas na visão geral. Roda dentro da página e não muda o arquivo.
function filmarDePerto() {
  const W = svg.clientWidth, H = svg.clientHeight, alta = H > W * 1.2;
  // No vertical, o alto e o pé ficam livres para os botões do Reels e do TikTok.
  const EM_PE_NATIVO = LARG < ALT; // desenhado em pé: a cena já enche a tela, sem precisar chegar perto
  const topo = alta ? 440 : 235, pe = alta ? 300 : 50, lado = 50, LARGURA_MAX = 820, LARGURA_MIN = 640;
  const estilo = document.createElement("style");
  estilo.textContent = `.cena.apagada{opacity:0!important}.perto .titulo-cena{visibility:hidden}
    .marca{top:${alta ? 130 : 22}px!important;left:${lado}px!important;font-size:26px!important}
    #faixa{position:fixed;left:0;right:0;top:0;height:${topo - 30}px;background:#030806;pointer-events:none}
    .perto::before,.perto::after{content:"";position:fixed;top:0;bottom:0;width:90px;pointer-events:none;background:linear-gradient(90deg,#030806 12%,#03080600)}
    .perto::before{left:0}.perto::after{right:0;transform:scaleX(-1)}
    #faixa,.marca{z-index:2}
    #faixa div{position:absolute;left:${lado}px;right:${lado}px;bottom:0;white-space:nowrap}
    #faixa b{display:block;font-weight:400;line-height:1.35}#faixa i{display:block;font-style:normal;color:#f59e42;font-size:${alta ? 34 : 26}px;line-height:1.5;white-space:normal}
    #faixa svg{display:block;width:100%;height:16px;overflow:visible}`;
  document.head.append(estilo);
  const faixa = document.createElement("div"); faixa.id = "faixa";
  faixa.innerHTML = "<div><b></b><svg></svg><i></i></div>";
  document.body.insertBefore(faixa, document.querySelector(".marca"));
  const [nome, linha, apoio] = ["b", "svg", "i"].map(t => faixa.querySelector(t));
  el("path", { d: amao(`M0 7Q${W * .3} 2 ${W * .62} 8`, { amplitude: 2.4 }), fill: "none", stroke: VERDE, "stroke-width": 5, "stroke-linecap": "round" }, linha);
  function titular(texto, abaixo) {
    nome.textContent = texto; apoio.textContent = abaixo ?? "";
    let tam = alta ? 68 : 50; nome.style.fontSize = tam + "px";
    while (nome.scrollWidth > W - 2 * lado && tam > 30) nome.style.fontSize = (tam -= 2) + "px";
  }

  // Caixa de cada peça dentro da sua etapa, medida com tudo visível.
  const bolinhas = new Set(fluxos.flatMap(f => f.pontos)), caixas = new Map();
  const juntar = (a, b) => a ? [Math.min(a[0], b[0]), Math.min(a[1], b[1]), Math.max(a[2], b[2]), Math.max(a[3], b[3])] : b;
  cenas.forEach((c, i) => {
    const volta = c.g.getCTM().inverse();
    for (const p of pecas) {
      if (p.g.parentNode !== c.g) continue;
      if (p.passo === i * 3 + 1 && !c.titulo) { c.titulo = p.g; p.g.classList.add("titulo-cena"); continue; }
      let caixa = null;
      const somar = (no, b) => {
        const m = volta.multiply(no.getCTM());
        for (const [x, y] of [[b.x, b.y], [b.x + b.width, b.y], [b.x, b.y + b.height], [b.x + b.width, b.y + b.height]]) {
          const px = m.a * x + m.c * y + m.e, py = m.b * x + m.d * y + m.f; caixa = juntar(caixa, [px, py, px, py]);
        }
      };
      for (const no of p.g.querySelectorAll("path,text,circle,rect,ellipse,line,image,[data-cena-viva]")) {
        if (bolinhas.has(no) || no.closest("defs,clipPath,mask")) continue;
        if (no.dataset.cenaViva) somar(no, { x: 0, y: 0, width: 640, height: 400 });
        else if (!no.closest("[data-cena-viva]")) { const b = no.getBBox(); if (b.width || b.height) somar(no, b); }
      }
      if (caixa) caixas.set(p, [Math.max(0, caixa[0]), Math.max(0, caixa[1]), Math.min(LARG, caixa[2]), Math.min(ALT, caixa[3])]);
    }
  });

  // Visão geral: escolhe quantas colunas deixam as etapas maiores.
  const dw = W - 2 * lado, dh = H - topo - pe, N = cenas.length;
  const medida = n => [n * (LARG + VAO) - VAO, Math.ceil(N / n) * (ALT + VAO) - VAO];
  const escala = n => Math.min(dw / medida(n)[0], dh / medida(n)[1]);
  const colunas = [1, 2, 3].reduce((a, b) => escala(b) > escala(a) ? b : a);
  cenas.forEach((c, i) => { c.x = i % colunas * (LARG + VAO); c.y = Math.floor(i / colunas) * (ALT + VAO); c.g.setAttribute("transform", `translate(${c.x} ${c.y})`); });
  ligacoes.style.display = cabeca.style.display = "none";

  const mirar = ([x1, y1, x2, y2]) => {
    const k = Math.max((x2 - x1) / dw, (y2 - y1) / dh);
    return [(x1 + x2) / 2 - W * k / 2, (y1 + y2) / 2 - (topo + dh / 2) * k, W * k, H * k];
  };
  const naEtapa = (c, [x1, y1, x2, y2], folga = 24) => {
    if (x2 - x1 < 320 && y2 - y1 < 120) return inteira(c); // legenda solta: melhor ver com a cena
    const sobra = Math.max(0, LARGURA_MIN - (x2 - x1 + 2 * folga)) / 2 + folga;
    return mirar([c.x + x1 - sobra, c.y + y1 - folga, c.x + x2 + sobra, c.y + y2 + folga]);
  };
  const inteira = c => mirar([c.x, c.y + 70, c.x + LARG, c.y + ALT]);
  let alvo = mirar([0, 0, ...medida(colunas)]), esperas = [];
  const geral = alvo;
  destino = () => alvo;
  if (typeof vistaDoPalco === "function") vistaDoPalco = c => { const [x, y, w, h] = apresentador.area(c); return mirar([x, y, x + w, y + h]); };
  const voar = para => { alvo = para; voo = { de: vista, para, inicio: performance.now() }; agendarQuadro(); };

  // Chamado logo antes de cada passo: decide os planos e quando a câmera muda.
  window.__plano = (n, tempo) => {
    esperas.forEach(clearTimeout); esperas = [];
    document.body.classList.toggle("perto", n > 0);
    if (!n) { titular(projeto.nome, projeto.resumo); alvo = geral; return; }
    const i = Math.floor((n - 1) / 3), c = cenas[i];
    titular(`${i + 1}. ${projeto.etapas[i].titulo}`, projeto.etapas[i].prazo);
    if (EM_PE_NATIVO) { alvo = inteira(c); return; }
    const planos = [];
    for (const p of pecas.filter(p => p.passo === n && caixas.has(p)).sort((a, b) => a.atraso - b.atraso)) {
      const u = planos.at(-1), nova = juntar(u?.caixa, caixas.get(p));
      // Plano novo só quando não cabe mais de perto e o anterior já teve tempo de ser visto.
      if (u && (nova[2] - nova[0] <= LARGURA_MAX || p.atraso - u.quando < 1500)) u.caixa = nova;
      else planos.push({ caixa: caixas.get(p), quando: p.atraso });
    }
    // Caixa vizinha que ficaria cortada entra inteira, se ainda couber de perto.
    for (const plano of planos) for (const p of pecas) {
      const b = p.passo <= n && p.g.parentNode === c.g && caixas.get(p); if (!b) continue;
      const a = plano.caixa, sobra = Math.max(0, LARGURA_MIN - (a[2] - a[0])) / 2 + 24, x1 = a[0] - sobra, x2 = a[2] + sobra;
      const cortada = b[0] < x2 && b[2] > x1 && (b[0] < x1 || b[2] > x2), nova = juntar(a, b);
      if (cortada && nova[2] - nova[0] <= 960) plano.caixa = nova;
    }
    alvo = planos.length ? naEtapa(c, planos[0].caixa) : inteira(c);
    for (const p of planos.slice(1)) esperas.push(setTimeout(() => voar(naEtapa(c, p.caixa)), p.quando));
    // Fim da etapa: abre e mostra a cena completa.
    if (n % 3 === 0) esperas.push(setTimeout(() => voar(inteira(c)), Math.max(atrasoFinal(n) + 900, tempo * 1000 - 3000)));
  };
  __plano(0);
}

async function abrir(exe, pasta, n, url, [largura, altura], marca) {
  const perfil = join(pasta, "perfil" + n), porta = join(perfil, "DevToolsActivePort");
  // Sem placa de vídeo cada foto sai umas 10 vezes mais rápido (medido: 70 ms contra 700 ms).
  const proc = spawn(exe, ["--headless=new", "--disable-gpu", "--remote-debugging-port=0", "--user-data-dir=" + perfil, "--edge-skip-compat-layer-relaunch",
    "--no-first-run", "--no-default-browser-check", "--disable-extensions", "--disable-background-networking", "--hide-scrollbars",
    "--mute-audio", "--allow-file-access-from-files", "about:blank"], { stdio: "ignore" });
  let falhou = ""; proc.on("error", e => { falhou = e.message; });
  // O navegador grava a porta no perfil; vale mesmo quando ele se relança em outro processo.
  let endereco = "";
  for (const limite = Date.now() + 25000; !endereco;) {
    if (falhou || Date.now() > limite) { proc.kill(); throw new Error("O navegador não abriu. " + falhou); }
    await new Promise(ok => setTimeout(ok, 100));
    try { const [n1, caminho] = readFileSync(porta, "utf8").trim().split("\n"); if (caminho) endereco = `ws://127.0.0.1:${n1.trim()}${caminho.trim()}`; } catch {}
  }
  const ws = new WebSocket(endereco), pedidos = new Map();
  await new Promise((ok, ruim) => { ws.onopen = ok; ws.onerror = () => ruim(new Error("Sem conexão com o navegador.")); });
  let id = 0, sessao, carregou;
  const carregada = new Promise(ok => { carregou = ok; });
  ws.onmessage = e => {
    const m = JSON.parse(e.data), p = pedidos.get(m.id);
    if (p) { pedidos.delete(m.id); m.error ? p.ruim(new Error(m.error.message)) : p.ok(m.result); }
    else if (m.method === "Page.loadEventFired") carregou();
  };
  ws.onclose = () => { for (const p of pedidos.values()) p.ruim(new Error("O navegador fechou no meio.")); };
  const cdp = (method, params = {}) => new Promise((ok, ruim) => {
    pedidos.set(++id, { ok, ruim });
    ws.send(JSON.stringify({ id, method, params, ...(sessao ? { sessionId: sessao } : {}) }));
  });
  const fechar = () => new Promise(ok => {
    const limite = setTimeout(() => { proc.kill(); ok(); }, 4000);
    ws.onclose = () => { clearTimeout(limite); ok(); };
    sessao = null; cdp("Browser.close").catch(() => {});
  });
  try {
  const { targetId } = await cdp("Target.createTarget", { url: "about:blank" });
  ({ sessionId: sessao } = await cdp("Target.attachToTarget", { targetId, flatten: true }));
  await cdp("Page.enable");
  await cdp("Emulation.setDeviceMetricsOverride", { width: largura, height: altura, deviceScaleFactor: 1, mobile: false });
  await cdp("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });
  await cdp("Page.addScriptToEvaluateOnNewDocument", { source: `(${relogioFalso})()` });
  await cdp("Page.navigate", { url });
  await carregada;
  // O aviso pode ser da página em branco: espera a certa terminar.
  for (let i = 0; i < 300; i++) {
    const r = await cdp("Runtime.evaluate", { expression: `location.href !== "about:blank" && document.readyState === "complete"` }).catch(() => null);
    if (r?.result?.value) break;
    await new Promise(ok => setTimeout(ok, 100));
  }
  const js = async expression => {
    const r = await cdp("Runtime.evaluate", { expression, returnByValue: true, awaitPromise: true });
    if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text);
    return r.result.value;
  };
  if (!await js(`typeof ir === "function" && typeof atrasoFinal === "function" && typeof TOTAL === "number"`)) sair("Este arquivo não parece um quadro do LiveChalk.");
  await js(`{ const s = document.createElement("style");
    s.textContent = ".painel,.ferramentas,.barra,#roteiro,#biblioteca,#opcoes,#avisoVoz,#sair${marca ? "" : ",.marca"}{display:none!important}";
    document.head.append(s); document.fonts.ready.then(() => { ${altura >= largura ? `(${filmarDePerto})();` : ""} posicionar(false); __quadro(0); }); }`);
  return { js, cdp, fechar };
  } catch (e) { await fechar(); throw e; }
}

// Lê cada passo: tempo para desenhar, historinha da cena animada, fala e áudio.
const LER_PASSOS = `Array.from({ length: TOTAL }, (_, i) => {
  const n = i + 1, vivas = pecas.filter(p => p.passo === n).flatMap(p => [...p.g.querySelectorAll("[data-cena-viva]")]);
  return { nome: nomes[n], desenho: atrasoFinal(n) / 1000, historia: Math.max(0, ...vivas.map(v => cenasVivas[v.dataset.cenaViva].duracao / 1000)),
    truque: typeof tempoDoTruque === "function" ? tempoDoTruque(n) : 0, palavras: falas[n].split(/\\s+/).filter(Boolean).length, audio: audios[n] };
})`;

// O truque do boneco (quadro com apresentador) acontece antes do passo e não encurta a leitura dele.
export function dividirTempo(passos, duracao) {
  const FIXO = ABERTURA + FINAL + passos.reduce((a, p) => a + (p.truque || 0), 0);
  const minimo = passos.map(p => Math.max(p.desenho + 2.2, p.historia ? p.desenho + p.historia + .5 : 0, p.som ? p.som + .9 : 0));
  const calmo = passos.map((p, i) => Math.max(minimo[i], p.desenho + 4.5, p.palavras / 2.4 + 1.2));
  const soma = l => l.reduce((a, b) => a + b, 0), menor = soma(minimo) + FIXO, sugerido = soma(calmo) + FIXO;
  const util = (duracao ?? sugerido) - FIXO, a = soma(minimo), b = soma(calmo);
  const tempos = util >= b ? calmo.map(t => t * util / b) : minimo.map((t, i) => t + (calmo[i] - t) * (b > a ? (util - a) / (b - a) : 0));
  return { tempos, menor: Math.ceil(menor), sugerido: Math.ceil(sugerido) };
}
const relogio = s => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")}`;

async function principal() {
  const { values: o, positionals } = parseArgs({ allowPositionals: true, options: {
    duracao: { type: "string" }, formato: { type: "string" }, saida: { type: "string" }, fps: { type: "string", default: "30" },
    musica: { type: "string" }, "volume-musica": { type: "string", default: "0.12" }, "sem-voz": { type: "boolean" }, "sem-marca": { type: "boolean" },
    "so-tempo": { type: "boolean" }, substituir: { type: "boolean" } } });
  const [quadro] = positionals;
  if (!quadro) sair("Diga o arquivo: node gerar-video.mjs quadro.html --duracao 90");
  if (typeof WebSocket === "undefined") sair("Precisa do Node 22 ou mais novo.");
  const html = resolve(quadro);
  if (!existsSync(html)) sair("Não achei " + quadro);
  // Quadro que nasceu em pé vira vídeo em pé sem precisar pedir.
  const emPe = /^\s*formato:\s*["']9:16["']/m.test(readFileSync(html, "utf8")), formato = o.formato ?? (emPe ? "vertical" : "horizontal");
  if (emPe && !["vertical", "9:16"].includes(formato)) console.log("Aviso: este quadro foi desenhado em 9:16; em outro formato vai sobrar tela vazia.");
  const tamanho = TAMANHOS[APELIDOS[formato] ?? formato] ?? sair("Formato: horizontal (16:9), vertical (9:16) ou quadrado (1:1)."), fps = +o.fps, volume = +o["volume-musica"];
  if (!Number.isInteger(fps) || fps < 10 || fps > 60) sair("Use --fps de 10 a 60.");
  if (!(volume >= 0 && volume <= 1)) sair("Use --volume-musica de 0 a 1.");
  let duracao;
  if (o.duracao != null) {
    if (!/^(\d+:[0-5]?\d|\d+(\.\d+)?)$/.test(o.duracao)) sair("Use --duracao em segundos (90) ou minutos (1:30).");
    duracao = o.duracao.split(":").reduce((t, p) => t * 60 + +p, 0);
    if (duracao > 1800) sair("O máximo é 30 minutos.");
  }
  if (o.musica && !existsSync(o.musica)) sair("Não achei a música " + o.musica);
  const saida = resolve(o.saida ?? html.replace(/\.html?$/i, "") + ".mp4");
  if (existsSync(saida) && !o.substituir && !o["so-tempo"]) sair(`${basename(saida)} já existe. Mude --saida ou use --substituir.`);
  for (const p of ["ffmpeg", "ffprobe"]) if (spawnSync(p, ["-version"]).status !== 0) sair(`Falta o ${p}. Peça autorização à pessoa antes de instalar (no Windows: winget install Gyan.FFmpeg).`);

  const pasta = mkdtempSync(join(tmpdir(), "livechalk-video-")), exe = navegador(), url = pathToFileURL(html).href, abertas = [];
  const abrirPagina = async n => { const p = await abrir(exe, pasta, n, url, tamanho, !o["sem-marca"]); abertas.push(p); return p; };
  try {
    const primeira = await abrirPagina(0), passos = await primeira.js(LER_PASSOS);
    passos.forEach((p, i) => {
      if (!p.audio || o["sem-voz"]) return;
      if (/^data:/i.test(p.audio)) { p.arquivo = join(pasta, `fala${i}`); writeFileSync(p.arquivo, Buffer.from(p.audio.slice(p.audio.indexOf(",") + 1), "base64")); }
      else {
        let nome = p.audio;
        try { nome = decodeURIComponent(p.audio); } catch { /* % literal no nome (100%.mp3): usa como está */ }
        p.arquivo = resolve(dirname(html), nome);
      }
      const r = spawnSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", p.arquivo], { encoding: "utf8" });
      p.som = parseFloat(r.stdout);
      if (!(p.som > 0)) sair(`Não consegui ler o áudio do passo ${i + 1}.`);
    });
    // De perto, o último passo de cada etapa precisa de tempo para a câmera abrir.
    if (!emPe && tamanho[1] >= tamanho[0]) passos.forEach((p, i) => { if (i % 3 === 2) p.desenho += 1.6; });
    const { tempos, menor, sugerido } = dividirTempo(passos, duracao);
    if (duracao != null && duracao < menor) sair(`${relogio(duracao)} fica corrido demais. O mínimo para este quadro é ${relogio(menor)}; o tempo calmo é ${relogio(sugerido)}.`);
    const total = duracao ?? tempos.reduce((a, d, i) => a + d + passos[i].truque, ABERTURA + FINAL), inicios = [];
    tempos.reduce((t, d, i) => { inicios.push(t + passos[i].truque); return t + passos[i].truque + d; }, ABERTURA);
    console.log(`Vídeo de ${relogio(total)} (mínimo ${relogio(menor)}, tempo calmo ${relogio(sugerido)}), ${tamanho.join("x")}, ${fps} quadros por segundo.`);
    passos.forEach((p, i) => console.log(`  ${relogio(inicios[i])}  ${p.nome}  (${tempos[i].toFixed(1)} s${p.som ? ", com voz" : ""})`));
    if (o["so-tempo"]) return;

    const quadros = Math.round(total * fps), equipe = Math.max(1, Math.min(4, Math.floor(cpus().length / 3), Math.ceil(quadros / 90)));
    const mudancas = [...inicios.map((t, i) => [t - passos[i].truque, i + 1, tempos[i]]), [total - FINAL, 0, FINAL]].map(([t, ...m]) => [Math.round(t * fps), ...m]);
    const andar = `(de, ate) => { for (let q = de; q < ate; q++) { const m = ${JSON.stringify(mudancas)}.find(x => x[0] === q); __quadro(q * 1000 / ${fps}); if (m) { const plano = () => window.__plano?.(m[1], m[2]); if (m[1] && typeof tempoDoTruque === "function" && tempoDoTruque(m[1])) apresentador.aoEntregar = plano; else plano(); ir(m[1]); __quadro(q * 1000 / ${fps}); } } }`;
    let feitos = 0, dito = -1;
    const pedacos = await Promise.all(Array.from({ length: equipe }, async (_, n) => {
      const pagina = n ? await abrirPagina(n) : primeira, de = Math.round(quadros * n / equipe), ate = Math.round(quadros * (n + 1) / equipe), arquivo = join(pasta, `parte${n}.mp4`);
      await pagina.js(`window.__andar = ${andar}; 0`);
      for (let q = 0; q < de; q += 150) await pagina.js(`__andar(${q}, ${Math.min(de, q + 150)})`);
      const ff = spawn("ffmpeg", ["-y", "-loglevel", "error", "-f", "image2pipe", "-c:v", "mjpeg", "-framerate", String(fps), "-i", "-", "-c:v", "libx264",
        "-preset", "medium", "-crf", "18", "-vf", "scale=out_range=tv:out_color_matrix=bt709,format=yuv420p", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", arquivo], { stdio: ["pipe", "ignore", "pipe"] });
      let erro = ""; ff.stderr.on("data", d => { erro += d; }); ff.stdin.on("error", () => {});
      const fim = new Promise(ok => ff.on("close", ok));
      for (let q = de; q < ate; q++) {
        await pagina.js(`__andar(${q}, ${q + 1})`);
        const { data } = await pagina.cdp("Page.captureScreenshot", { format: "jpeg", quality: 95, optimizeForSpeed: true });
        if (!ff.stdin.write(Buffer.from(data, "base64")) && ff.exitCode == null) await Promise.race([new Promise(ok => ff.stdin.once("drain", ok)), fim]);
        const pc = Math.floor(++feitos / quadros * 10) * 10;
        if (pc > dito) { dito = pc; console.log(`  ${pc}%`); }
      }
      ff.stdin.end();
      if (await fim !== 0) throw new Error("ffmpeg: " + erro.slice(0, 400));
      return arquivo;
    }));

    writeFileSync(join(pasta, "lista.txt"), pedacos.map(p => `file '${p.replaceAll("\\", "/")}'`).join("\n"));
    const entradas = ["-f", "concat", "-safe", "0", "-i", join(pasta, "lista.txt")], filtros = [], sons = [];
    passos.forEach((p, i) => { if (!p.som) return; entradas.push("-i", p.arquivo); const n = sons.length + 1; filtros.push(`[${n}:a]aresample=48000,adelay=${Math.round((inicios[i] + .4) * 1000)}:all=1[s${n}]`); sons.push(`[s${n}]`); });
    if (o.musica) { entradas.push("-stream_loop", "-1", "-i", resolve(o.musica)); const n = sons.length + 1; filtros.push(`[${n}:a]aresample=48000,volume=${volume},afade=t=in:d=1.5,afade=t=out:st=${Math.max(0, total - 2.5)}:d=2.5[s${n}]`); sons.push(`[s${n}]`); }
    if (sons.length) filtros.push(`${sons.join("")}amix=inputs=${sons.length}:duration=longest:normalize=0,alimiter=limit=0.95[som]`);
    const pronto = join(pasta, "pronto.mp4");
    const r = spawnSync("ffmpeg", ["-y", "-loglevel", "error", ...entradas, ...(sons.length ? ["-filter_complex", filtros.join(";"), "-map", "0:v", "-map", "[som]", "-c:a", "aac", "-b:a", "192k"] : ["-map", "0:v"]),
      "-c:v", "copy", "-t", String(total), "-movflags", "+faststart", pronto], { encoding: "utf8" });
    if (r.status !== 0) throw new Error("ffmpeg: " + r.stderr.slice(0, 400));
    try { renameSync(pronto, saida); } catch { writeFileSync(saida, readFileSync(pronto)); }
    console.log(`Pronto: ${saida}`);
  } finally {
    await Promise.all(abertas.map(p => p.fechar()));
    try { rmSync(pasta, { recursive: true, force: true, maxRetries: 8, retryDelay: 250 }); } catch {}
  }
}

principal().catch(e => { console.error(e.conhecido || e.code?.startsWith?.("ERR_PARSE") ? e.message : "Parou: " + e.message); process.exitCode = 1; });
