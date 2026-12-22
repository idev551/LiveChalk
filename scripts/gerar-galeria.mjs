// Gera a galeria de animações em um único HTML offline.
//   node scripts/gerar-galeria.mjs   ->  docs/galeria-animacoes.html
// Usa o motor do modelo.html com os addons (o mesmo conteúdo do modelo-v2.html, sempre atualizado). Sem dependências.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import vm from "node:vm";
import { MARCA_CENAS, RAIZ, avisarFaltando, extrairScript, montar } from "./build.mjs";
import { separar } from "./vitrine.mjs";

const DESTINO = join(RAIZ, "docs", "galeria-animacoes.html");

// Do CSS do modelo, só as regras das peças e os @keyframes; a interface do quadro não entra.
function cssDasAnimacoes(html) {
  const css = html.slice(html.indexOf("<style>") + 7, html.indexOf("</style>"));
  const inicio = css.indexOf(".peca, .confete");
  if (inicio < 0) throw new Error("Não encontrei o CSS das peças no modelo.");
  return css.slice(inicio).trimEnd();
}

const CSS = `
  :root { --fundo:#030806; --vidro:#08100c; --borda:#1d3227; --texto:#e8efe9; --suave:#93a89b; --verde:#4ade80; }
  * { box-sizing:border-box; margin:0; }
  body { font-family:"Segoe Print","Ink Free","Comic Sans MS",cursive; background:var(--fundo); color:var(--texto); min-height:100vh; }
  text { fill:var(--texto); }
  [hidden] { display:none !important; }
  header { position:sticky; top:0; z-index:5; display:flex; flex-wrap:wrap; gap:8px 16px; align-items:center;
    padding:10px 20px; background:#030806f2; border-bottom:1.5px solid var(--borda); }
  h1 { font-size:20px; font-weight:700; margin-right:auto; }
  h1 span { color:var(--verde); }
  button, input { font:inherit; font-size:14px; color:var(--texto); background:none; border:1.5px solid #3d5448; border-radius:9px; padding:4px 11px; }
  button { cursor:pointer; }
  button:hover { border-color:var(--verde); }
  :is(button, input):focus-visible { outline:2px solid var(--verde); outline-offset:2px; }
  button[aria-pressed="true"] { background:#10281b; border-color:var(--verde); color:var(--verde); }
  #busca { width:min(230px,100%); }
  label { display:flex; align-items:center; gap:6px; font-size:14px; color:var(--suave); }
  input[type=range] { width:120px; padding:0; accent-color:var(--verde); }
  output { min-width:44px; }
  #filtros { display:flex; flex-wrap:wrap; gap:6px; width:100%; }
  #aviso { padding:12px 20px 0; color:var(--suave); font-size:14px; }
  h2 { font-weight:normal; font-size:19px; padding:18px 20px 0; color:var(--verde); }
  h2 small { color:var(--suave); font-size:13px; }
  .grade { display:grid; grid-template-columns:repeat(auto-fill,minmax(min(220px,100%),1fr)); gap:14px; padding:12px 20px 6px; }
  .grade.larga { grid-template-columns:repeat(auto-fill,minmax(min(480px,100%),1fr)); }
  .grade.mini { grid-template-columns:repeat(auto-fill,minmax(96px,1fr)); gap:8px; }
  .mini .cartao svg { aspect-ratio:1; width:62px; margin:0 auto; }
  .mini .cartao strong { font-size:12px; line-height:1.3; }
  .mini .cartao code { display:none; }
  .emoji { font-family:"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif; }
  .cartao { display:flex; flex-direction:column; background:var(--vidro); border-color:var(--borda); border-radius:14px 11px 15px 10px; padding:8px; text-align:center; }
  .cartao svg { width:100%; aspect-ratio:6/5; display:block; margin-bottom:auto; }
  .larga .cartao svg { aspect-ratio:1280/600; }
  .cartao strong { font-weight:normal; font-size:16px; }
  .cartao code { font:12px/1.4 Consolas,monospace; color:#b1c7b9; overflow-wrap:anywhere; }
  #vazio { padding:30px 20px; color:var(--suave); }
  #recado { position:fixed; left:50%; bottom:18px; transform:translateX(-50%); max-width:94vw; padding:9px 16px; z-index:9;
    background:#10281b; border:1.5px solid var(--verde); border-radius:12px; font-size:14px; overflow-wrap:anywhere; }
  #recado:empty { display:none; }
  #quadro { position:absolute; width:0; height:0; }
`;

const CORPO = `
<svg id="quadro" aria-hidden="true"></svg><div id="marca" hidden></div>
<header>
  <h1>Live<span>Chalk</span> · biblioteca</h1>
  <p class="mais"><!--MAIS--></p>
  <input id="busca" type="search" placeholder="Buscar…" aria-label="Buscar na biblioteca">
  <button id="tocar">Pausar</button>
  <label>Velocidade <input id="velocidade" type="range" min="0.25" max="2" step="0.25" value="1"> <output id="valorVelocidade">1×</output></label>
  <div id="filtros" role="group" aria-label="Categorias"></div>
</header>
<p id="aviso" hidden>Seu sistema pede menos movimento, então a galeria abre parada. O botão Tocar move só os bonecos.</p>
<main id="galeria"></main>
<p id="vazio" hidden>Nenhuma animação com esse nome.</p>
<div id="recado" role="status"></div>
`;

// Roda no navegador, logo depois do motor. ORIGINAIS chega pelo gerador.
function galeria(ORIGINAIS) {
  const no = id => document.getElementById(id);
  document.title = "LiveChalk · biblioteca";
  const rotulosDaqui = { balancar: "balançar", ...(typeof rotulosExtras === "undefined" ? {} : rotulosExtras) };
  const itens = [];
  const somar = (categoria, nome, codigo, caixaDeVista, desenhar, termos = "", larga = false) =>
    itens.push({ categoria, nome, codigo, caixaDeVista, desenhar, termos, larga });

  for (const [acao, def] of Object.entries(acoes)) {
    const area = areaAtleta(acao), folga = 12;
    somar(ORIGINAIS.acoes.includes(acao) ? "Bonecos" : "Bonecos extras", def.nome || acao, `atleta(g, 700, 390, '${acao}');`,
      [area[0] - folga, area[1] - folga, area[2] + 2 * folga, area[3] + 2 * folga], g => atleta(g, 0, 0, acao), `${acao} ${def.busca || ""}`);
  }
  for (const nome of Object.keys(efeitos)) {
    somar(ORIGINAIS.efeitos.includes(nome) ? "Efeitos" : "Efeitos extras", rotulosDaqui[nome] || nome,
      `efeito(icone(g, 700, 390, 'estrela', 96, LARANJA), '${nome}');`, [-120, -100, 240, 200],
      g => efeito(icone(g, 0, 0, "estrela", 96, LARANJA), nome), nome);
  }
  if (typeof maoComGiz === "function") {
    somar("Giz e metamorfose", "Mão que desenha", "maoComGiz(g, [[500, 390], [600, 330], [700, 400], [800, 340], [900, 390]], { cor: LARANJA, repetir: true });",
      [470, 230, 540, 300], g => maoComGiz(g, [[500, 390], [600, 330], [700, 400], [800, 340], [900, 390]], { cor: LARANJA, repetir: true }), "giz escrever riscar pó", true);
  }
  if (typeof metamorfose === "function") {
    somar("Giz e metamorfose", "Semente, árvore e gráfico",
      "metamorfose(g, formasGiz.semente, formasGiz.arvore, { x: 700, y: 390, depois: [formasGiz.grafico], cores: [LARANJA, VERDE, AZUL] });",
      [440, 265, 520, 245], g => metamorfose(g, formasGiz.semente, formasGiz.arvore, { x: 700, y: 390, depois: [formasGiz.grafico], cores: [LARANJA, VERDE, AZUL] }), "transformar crescer forma", true);
  }
  if (typeof cenasKit === "object") {
    const nomes = { fabrica: "Fábrica", sala_de_aula: "Sala de aula", foguete: "Foguete", cidade: "Cidade" };
    for (const kit of Object.keys(cenasKit)) {
      somar("Cenas-kit", nomes[kit] || kit, `cenasKit.${kit}(g, 700, 410, 1);`, [60, 110, 1280, 600], g => cenasKit[kit](g, 700, 410, 1), kit + " cenário", true);
    }
  }
  if (typeof cenasVivas === "object") {
    for (const [cena, def] of Object.entries(cenasVivas)) {
      somar("Cenas · " + nichos[def.nicho], def.nome, `cenaViva(g, 700, 390, "${cena}");`, [0, 0, 640, 400], g => cenaViva(g, 320, 200, cena), `${cena} ${def.busca}`, true);
    }
  }

  for (const [tema, nomes] of Object.entries(gruposIcones)) for (const nome of nomes) {
    const tinta = [VERDE, LARANJA, AZUL][itens.length % 3];
    somar("Ícones · " + tema, rotulosDaqui[nome] || nome.replaceAll("_", " "), `icone(g, 700, 390, "${nome}", 96, VERDE);`, [-30, -30, 60, 60],
      g => icone(g, 0, 0, nome, 48, tinta), `${nome} ${termosIcones[nome] || ""}`, "mini");
  }
  for (const [tema, lista] of Object.entries(emojis)) for (const entrada of lista) {
    const simbolo = entrada.split(" ")[0];
    somar("Emojis · " + tema, entrada.slice(simbolo.length + 1), `emoji(g, 700, 390, "${simbolo}", 96);`, [-30, -30, 60, 60], g => emoji(g, 0, 0, simbolo, 44), "", "mini");
  }

  // ----- cartões -----
  const secoes = new Map();
  for (const item of itens) {
    if (!secoes.has(item.categoria)) {
      const secao = document.createElement("section"), titulo = document.createElement("h2"), conta = document.createElement("small"), grade = document.createElement("div");
      titulo.append(item.categoria + " ", conta);
      grade.className = "grade" + (item.larga === "mini" ? " mini" : item.larga ? " larga" : "");
      secao.append(titulo, grade);
      no("galeria").appendChild(secao);
      secoes.set(item.categoria, { secao, conta, grade });
    }
    const b = item.cartao = document.createElement("button");
    b.className = "cartao";
    b.title = "Copiar o código";
    const desenho = el("svg", { viewBox: item.caixaDeVista.join(" "), "aria-hidden": "true" }, b);
    const nome = document.createElement("strong"), codigo = document.createElement("code");
    nome.textContent = item.nome;
    codigo.textContent = item.codigo;
    b.append(nome, codigo);
    b.onclick = () => copiar(item);
    // Na página antes de desenhar: o pó de giz mede a figura.
    secoes.get(item.categoria).grade.appendChild(b);
    const g = peca(desenho, 1);
    g.classList.add("visivel");
    try { item.desenhar(g); } catch (erro) { console.error("Galeria: falhou em " + item.nome, erro); }
  }

  let espera;
  async function copiar({ codigo, nome }) {
    let certo = true;
    try { await navigator.clipboard.writeText(codigo); } catch {
      const area = document.createElement("textarea"), foco = document.activeElement;
      area.value = codigo;
      area.style.cssText = "position:fixed;opacity:0";
      document.body.appendChild(area);
      area.select();
      try { certo = document.execCommand("copy"); } catch { certo = false; }
      area.remove();
      foco?.focus({ preventScroll: true });
    }
    no("recado").textContent = certo ? `Copiado: ${nome}` : `Copie na mão: ${codigo}`;
    clearTimeout(espera);
    espera = setTimeout(() => no("recado").textContent = "", certo ? 2200 : 9000);
  }

  // ----- relógio: os bonecos e a metamorfose usam este; o resto é animação CSS -----
  const menosMovimento = matchMedia("(prefers-reduced-motion:reduce)");
  let tocando = !menosMovimento.matches, velocidade = 1, relogio = 0, ultimo = null;
  no("aviso").hidden = tocando;
  function ajustarCss() {
    for (const a of document.getAnimations()) {
      a.playbackRate = velocidade;
      if (tocando) a.play(); else a.pause();
    }
  }
  function quadroGaleria(agora) {
    requestAnimationFrame(quadroGaleria);
    if (ultimo !== null && agora - ultimo < 1000 / 30 - 1) return;
    const passou = ultimo === null ? 0 : Math.min(100, agora - ultimo);
    ultimo = agora;
    if (!tocando) return;
    relogio += passou * velocidade;
    for (const a of atletas.values()) if (a.naTela) a.pose(relogio);
  }
  function mostrarEstado() {
    no("tocar").textContent = tocando ? "Pausar" : "Tocar";
    no("valorVelocidade").textContent = String(velocidade).replace(".", ",") + "×";
    ajustarCss();
  }
  no("tocar").onclick = () => { tocando = !tocando; mostrarEstado(); };
  no("velocidade").oninput = e => { velocidade = +e.target.value; mostrarEstado(); };

  // ----- filtro e busca -----
  // Um botão por família; os temas continuam como títulos na página.
  const familia = nome => nome.replace(/ · .*| extras$/, "").replace("Cenas-kit", "Cenas");
  let categoria = "";
  const limpar = s => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[-_ ]/g, "");
  function filtrar() {
    const termo = limpar(no("busca").value);
    let total = 0;
    for (const [nome, { secao, conta }] of secoes) {
      let n = 0;
      for (const item of itens) {
        if (item.categoria !== nome) continue;
        const ver = (!categoria || categoria === familia(nome)) && limpar(`${item.nome} ${nome} ${item.codigo} ${item.termos}`).includes(termo);
        item.cartao.hidden = !ver;
        n += ver;
      }
      conta.textContent = n;
      secao.hidden = !n;
      total += n;
    }
    no("vazio").hidden = total > 0;
    // Quem volta a aparecer recomeça a animação CSS: repassa a velocidade e a pausa.
    ajustarCss();
  }
  for (const nome of ["", ...new Set([...secoes.keys()].map(familia))]) {
    const b = document.createElement("button");
    b.textContent = nome || "Tudo";
    b.setAttribute("aria-pressed", String(!nome));
    b.onclick = () => {
      categoria = nome;
      no("filtros").querySelectorAll("button").forEach(o => o.setAttribute("aria-pressed", String(o === b)));
      filtrar();
      scrollTo(0, 0);
    };
    no("filtros").appendChild(b);
  }
  no("busca").oninput = filtrar;
  filtrar();
  mostrarEstado();
  requestAnimationFrame(quadroGaleria);
}

try {
  const { html, faltando, acoesOriginais, efeitosOriginais } = montar();
  avisarFaltando(faltando);
  const script = extrairScript(html);
  const { saida: motor, presas } = separar(script.slice(0, script.indexOf(MARCA_CENAS)).trim());
  const js = `${motor}

// ===== GALERIA =====
// O motor avisa quando um boneco entra ou sai da tela; aqui o relógio da galeria já consulta isso.
function atualizarAtletas() {}
(${galeria})(${JSON.stringify({ acoes: acoesOriginais, efeitos: efeitosOriginais })});`;
  new vm.Script(js, { filename: "galeria-animacoes.html" });
  const pagina = `<!DOCTYPE html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>LiveChalk · biblioteca</title>
<!-- Gerado por scripts/gerar-galeria.mjs. Não edite à mão. -->
<style>${CSS}
  .mais { color:#93a89b; font-size:15px; margin:4px 0 10px; } .mais a { color:#4ade80; }
  ${cssDasAnimacoes(html)}
</style>
</head>
<body>${CORPO.replace("<!--MAIS-->", `Mais ${presas.length} cenas animadas chegam quando você instala. <a href="index.html#instalar">Instalar, é grátis</a>`)}<script>
${js}
</script>
</body>
</html>
`;
  mkdirSync(dirname(DESTINO), { recursive: true });
  writeFileSync(DESTINO, pagina);
  console.log(`${relative(RAIZ, DESTINO)} gravado (${Math.round(Buffer.byteLength(pagina) / 1024)} KB).`);
} catch (erro) {
  console.error("Galeria parou: " + erro.message);
  process.exitCode = 1;
}
