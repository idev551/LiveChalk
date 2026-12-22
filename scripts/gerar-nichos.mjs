// Gera a página das cenas por nicho.
//   node scripts/gerar-nichos.mjs                       ->  docs/cenas-nichos.html (vitrine: só as amostras vão vivas)
//   node scripts/gerar-nichos.mjs --completa pagina.html ->  as 50 cenas vivas, para conferir no computador
// As outras cenas aparecem na vitrine como foto (docs/img/cenas/nome.webp); quem instala recebe todas.
import { writeFileSync } from "node:fs";
import { join, relative, resolve } from "node:path";
import vm from "node:vm";
import { MARCA_CENAS, RAIZ, extrairScript, montar } from "./build.mjs";
import { separar } from "./vitrine.mjs";

const completa = process.argv[2] === "--completa";
if (completa && !process.argv[3]) { console.error("Diga o arquivo: --completa pagina.html"); process.exit(1); }
const DESTINO = completa ? resolve(process.argv[3]) : join(RAIZ, "docs", "cenas-nichos.html");


const CSS = `
  :root { --fundo:#030806; --borda:#1d3227; --texto:#e8efe9; --suave:#93a89b; --verde:#4ade80; }
  * { box-sizing:border-box; margin:0; }
  html { scroll-behavior:smooth; scroll-padding-top:76px; }
  body { font-family:"Segoe Print","Ink Free","Comic Sans MS",cursive; background:var(--fundo); color:var(--texto); min-height:100vh; }
  text { fill:var(--texto); }
  [hidden] { display:none !important; }
  .miolo { max-width:1360px; margin:0 auto; padding:0 24px; }
  header { padding:34px 0 18px; }
  h1 { font-size:clamp(28px,4vw,46px); font-weight:700; line-height:1.2; text-wrap:balance; }
  h1 span, .nome-marca span { color:var(--verde); }
  .nome-marca { font-size:18px; margin-bottom:14px; }
  header p { color:var(--suave); font-size:16px; margin-top:8px; }
  nav { position:sticky; top:0; z-index:5; background:#030806f2; border-bottom:1.5px solid var(--borda); }
  nav .miolo { display:flex; gap:8px; align-items:center; padding-top:10px; padding-bottom:10px; overflow-x:auto; }
  button, input { font:inherit; font-size:14px; color:var(--texto); background:none; border:1.5px solid #3d5448; border-radius:9px; padding:5px 12px; }
  button { cursor:pointer; white-space:nowrap; }
  button:hover { border-color:var(--verde); }
  :is(button, input):focus-visible { outline:2px solid var(--verde); outline-offset:2px; }
  button[aria-pressed="true"] { background:#10281b; border-color:var(--verde); color:var(--verde); }
  #tocar { margin-left:auto; }
  h2 { font-size:25px; font-weight:700; color:var(--verde); margin:36px 0 12px; }
  .grade { display:grid; grid-template-columns:repeat(auto-fit,minmax(min(370px,100%),1fr)); gap:18px; }
  .cartao { background:var(--fundo); border:1.5px solid var(--borda); border-radius:16px 12px 17px 11px; padding:8px 8px 12px; text-align:left; }
  .cartao :is(svg, img) { width:100%; height:auto; aspect-ratio:8/5; display:block; }
  .cartao strong { display:block; font-weight:normal; font-size:18px; padding:4px 8px 0; }
  .cartao.presa img { opacity:.5; transition:opacity .2s; }
  .cartao.presa:is(:hover, :focus-visible) img { opacity:.85; }
  .cartao em { display:block; font-style:normal; font-size:14px; color:var(--suave); padding:0 8px; }
  .cartao .viva { color:var(--verde); }
  .instalar { display:inline-block; font-size:16px; color:#04130a; background:var(--verde); border-radius:11px 9px 12px 8px; padding:8px 18px; text-decoration:none; white-space:nowrap; }
  .instalar:hover { background:#6ee79a; }
  .instalar:focus-visible { outline:2px solid var(--texto); outline-offset:2px; }
  header .instalar { margin-top:16px; }
  dialog img { width:100%; aspect-ratio:8/5; max-height:62vh; object-fit:contain; display:block; }
  .convite { display:flex; justify-content:space-between; align-items:center; gap:14px; }
  .convite p { color:var(--suave); font-size:15px; }
  main { padding-bottom:60px; }
  dialog { margin:auto; width:min(1080px,96vw); max-height:96vh; background:var(--fundo); color:var(--texto); border:1.5px solid #3d5448; border-radius:18px; padding:14px 20px 20px; }
  dialog::backdrop { background:#000c; }
  dialog .topo { display:flex; justify-content:space-between; align-items:center; gap:12px; }
  dialog h3 { font-size:23px; font-weight:700; }
  dialog svg { width:100%; aspect-ratio:8/5; max-height:62vh; display:block; }
  #campos { display:flex; flex-wrap:wrap; gap:10px; margin:10px 0; }
  #campos input { flex:1 1 150px; min-width:0; }
  #quadro { position:absolute; width:0; height:0; }
  @media (max-width:600px) { .miolo { padding:0 14px; } .convite { flex-direction:column; align-items:stretch; text-align:center; } }
`;

const CORPO = `
<svg id="quadro" aria-hidden="true"></svg><div id="marca" hidden></div>
<header class="miolo">
  <div class="nome-marca">Live<span>Chalk</span></div>
  <h1>Cenas animadas para cada <span>tipo de negócio</span></h1>
  <p id="resumo"></p>
  <a class="instalar" href="index.html#instalar">Instalar e receber todas</a>
</header>
<nav aria-label="Nichos"><div class="miolo" id="filtros"></div></nav>
<main class="miolo" id="galeria"></main>
<dialog id="ampliada" aria-labelledby="titulo">
  <div class="topo"><h3 id="titulo"></h3><button id="fechar">Fechar</button></div>
  <svg id="palco" viewBox="0 0 640 400"></svg>
  <div id="campos"></div>
  <img id="foto" alt="" hidden>
  <div class="convite"><p id="recado"></p><a class="instalar" href="index.html#instalar">Instalar o LiveChalk</a></div>
</dialog>
`;

// Roda no navegador, depois do motor.
function pagina(presas) {
  document.title = "LiveChalk · cenas por nicho";
  const no = id => document.getElementById(id), criar = (tag, texto, pai) => { const n = document.createElement(tag); n.textContent = texto; pai?.appendChild(n); return n; };
  const vivas = [], secoes = {};
  let tocando = !matchMedia("(prefers-reduced-motion:reduce)").matches, aberta = null;
  const visivel = new IntersectionObserver(es => es.forEach(e => { const v = vivas.find(o => o.svg === e.target); if (v) v.naTela = e.isIntersecting; }));
  for (const [chave, titulo] of Object.entries(nichos)) {
    const secao = secoes[chave] = criar("section", "", no("galeria"));
    criar("h2", titulo, secao);
    const grade = criar("div", "", secao);
    grade.className = "grade";
    for (const [nome, def] of Object.entries(cenasVivas).filter(([, d]) => d.nicho === chave)) {
      const b = criar("button", "", grade);
      b.className = "cartao";
      const svg = el("svg", { viewBox: "0 0 640 400", "aria-hidden": "true" }, b);
      criar("strong", def.nome, b);
      if (presas.length) criar("em", "amostra viva, clique e mexa", b).className = "viva";
      const viva = { nome, no: b, textos: def.textos, svg, def, cena: cenaViva(svg, 320, 200, nome), t: def.parada, naTela: false };
      // O carinha (carinha.js) usa isto para trocar os textos na frente da pessoa.
      viva.trocar = textos => { svg.replaceChildren(); viva.cena = cenaViva(svg, 320, 200, nome, 1, { textos }); viva.cena.definir(viva.t); };
      vivas.push(viva);
      visivel.observe(svg);
      b.onclick = () => abrir(nome);
    }
    for (const cena of presas.filter(c => c.nicho === chave)) {
      const b = criar("button", "", grade);
      b.className = "cartao presa";
      const foto = criar("img", "", b);
      Object.assign(foto, { loading: "lazy", width: 640, height: 400, alt: "", src: `img/cenas/${cena.nome}.webp` });
      criar("strong", cena.titulo, b);
      criar("em", "anima quando você instala", b);
      b.onclick = () => mostrarFoto(cena);
    }
  }
  const total = vivas.length + presas.length;
  no("resumo").textContent = presas.length
    ? `${vivas.length} amostras para mexer aqui. As ${total} cenas, animadas e com os seus textos, vêm quando você instala. É grátis.`
    : `${total} cenas. Clique em uma para ampliar e trocar os textos.`;
  if (presas.length) window.livechalkCenas = vivas;
  const avisar = nome => dispatchEvent(new CustomEvent("cena-aberta", { detail: { janela: no("ampliada"), nome } }));
  function mostrarFoto(cena) {
    aberta = null;
    no("titulo").textContent = cena.titulo;
    no("palco").toggleAttribute("hidden", true); no("foto").hidden = false;
    no("foto").src = `img/cenas/${cena.nome}.webp`;
    no("campos").replaceChildren();
    no("recado").textContent = "Esta é só a foto. Instale, é grátis, e peça ao seu agente a cena animada com os seus textos.";
    no("ampliada").showModal();
    avisar(cena.nome);
  }
  function abrir(nome) {
    no("palco").toggleAttribute("hidden", false); no("foto").hidden = true;
    no("recado").textContent = "Gostou? Instale, é grátis, para usar esta e as outras cenas no seu quadro.";
    const def = cenasVivas[nome], textos = [...def.textos];
    aberta = { def, t: 0 };
    no("titulo").textContent = def.nome;
    const redesenhar = () => {
      no("palco").replaceChildren();
      aberta.cena = cenaViva(no("palco"), 320, 200, nome, 1, { textos });
      aberta.cena.definir(tocando ? aberta.t : def.parada);
    };
    no("campos").replaceChildren();
    textos.forEach((valor, i) => {
      const campo = criar("input", "", no("campos"));
      campo.value = valor;
      campo.setAttribute("aria-label", "Texto " + (i + 1));
      campo.oninput = () => { textos[i] = campo.value; redesenhar(); };
    });
    redesenhar();
    no("ampliada").showModal();
    avisar(nome);
  }
  no("fechar").onclick = () => no("ampliada").close();
  no("ampliada").onclick = e => { if (e.target === no("ampliada")) no("ampliada").close(); };
  no("ampliada").onclose = () => { aberta = null; no("palco").replaceChildren(); dispatchEvent(new Event("cena-fechada")); };
  for (const [chave, titulo] of [["", "Todos"], ...Object.entries(nichos)]) {
    const b = criar("button", titulo, no("filtros"));
    b.setAttribute("aria-pressed", String(!chave));
    b.onclick = () => {
      no("filtros").querySelectorAll("[aria-pressed]").forEach(o => o.setAttribute("aria-pressed", String(o === b)));
      for (const [k, s] of Object.entries(secoes)) s.hidden = Boolean(chave) && k !== chave;
    };
  }
  const tocar = criar("button", tocando ? "Pausar" : "Tocar", no("filtros"));
  tocar.id = "tocar";
  tocar.onclick = () => { tocando = !tocando; tocar.textContent = tocando ? "Pausar" : "Tocar"; };
  let ultimo = 0;
  requestAnimationFrame(function quadro(agora) {
    requestAnimationFrame(quadro);
    const passou = agora - ultimo;
    if (passou < 1000 / 60 - 2) return;
    ultimo = agora;
    if (!tocando) return;
    for (const v of aberta ? [aberta] : vivas) {
      if (!aberta && !v.naTela) continue;
      v.t = frac(v.t + Math.min(passou, 100) / v.def.duracao);
      v.cena.definir(v.t);
    }
  });
}

try {
  const script = extrairScript(montar().html);
  const motor = script.slice(0, script.indexOf(MARCA_CENAS)).trim();
  const { saida, presas } = completa ? { saida: motor, presas: [] } : separar(motor);
  const js = `${saida}

// ===== PÁGINA =====
function atualizarAtletas() {}
(${pagina})(${JSON.stringify(presas)});`;
  new vm.Script(js, { filename: "cenas-nichos.html" });
  const html = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>LiveChalk · cenas por nicho</title>
<!-- Gerado por scripts/gerar-nichos.mjs. Não edite à mão. -->
<style>${CSS}</style>
</head>
<body>${CORPO}<script>
${js}
</script>${completa ? "" : '\n<script src="carinha.js" defer></script>'}
</body>
</html>
`;
  writeFileSync(DESTINO, html);
  console.log(`${relative(RAIZ, DESTINO)} gravado (${Math.round(Buffer.byteLength(html) / 1024)} KB).`);
} catch (erro) {
  console.error("Página parou: " + erro.message);
  process.exitCode = 1;
}
