// Junta o motor do LiveChalk com os addons em um único HTML offline.
//   node scripts/build.mjs   ->  skills/livechalk/assets/modelo.html e modelo-v2.html (iguais)
// Edite o motor no modelo.html, fora dos trechos "ADDONS: início/fim": esses são refeitos a cada build. Sem dependências.
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

export const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const ASSETS = join(RAIZ, "skills", "livechalk", "assets");
const ORIGEM = join(ASSETS, "modelo.html");
const DESTINO = join(ASSETS, "modelo-v2.html");
const ADDONS = ["acoes-extras.js", "efeitos-extras.js", "cenas-nichos.js",
  "cenas-consultoria.js", "cenas-trafego.js", "cenas-cursos.js", "cenas-jogos.js", "cenas-restaurantes.js",
  "acoes-mais.js", "biblioteca-extras.js", "apresentador.js"];
export const MARCA_CENAS = "// ===== BLOCO 2: CENAS";

const ler = arquivo => readFileSync(arquivo, "utf8").replace(/^\uFEFF/, "").replace(/\r\n/g, "\n");

// Insere antes de um trecho que precisa existir uma única vez: se o motor mudar, o build para em vez de errar calado.
function inserirAntes(html, marca, novo) {
  const partes = html.split(marca);
  if (partes.length !== 2) throw new Error(`Esperava "${marca}" uma vez no modelo.html e encontrei ${partes.length - 1}.`);
  return partes[0] + novo + marca + partes[1];
}

export function extrairScript(html) {
  const inicio = html.indexOf("<script>"), fim = html.lastIndexOf("</script>");
  if (inicio < 0 || fim < inicio) throw new Error("Não encontrei o <script> do modelo.");
  return html.slice(inicio + "<script>".length, fim);
}

// Tira os addons do build anterior, para poder rodar quantas vezes quiser.
const semAddons = html => html.replace(/^\/\* ADDONS: início \*\/\n[\s\S]*?^\/\* ADDONS: fim \*\/\n/gm, "").replace(/^\/\/ ADDONS: início\n[\s\S]*?^\/\/ ADDONS: fim\n/gm, "");

// Devolve { html, addons, faltando, acoesOriginais, efeitosOriginais } sem gravar nada.
export function montar() {
  const original = semAddons(ler(ORIGEM));
  const addons = [], faltando = [];
  for (const nome of ADDONS) {
    const arquivo = join(ASSETS, "addons", nome);
    if (existsSync(arquivo)) addons.push({ nome, codigo: ler(arquivo).trim() });
    else faltando.push(nome);
  }
  for (const { nome, codigo } of addons) {
    if (/<\/(script|style)/i.test(codigo)) throw new Error(`${nome} contém </script> ou </style> e quebraria o HTML.`);
    try { new vm.Script(codigo, { filename: nome }); } catch (erro) { throw new Error(`${nome} não compila: ${erro.message}`); }
  }

  let html = original;
  // CSS: toda constante ..._CSS dos addons, escrita como texto entre crases.
  const css = addons.flatMap(a => [...a.codigo.matchAll(/^const \w+_CSS = `([^`]*)`/gm)].map(m => m[1].replace(/^\n+|\s+$/g, ""))).join("\n");
  if (css) html = inserirAntes(html, "</style>", "/* ADDONS: início */\n" + css + "\n/* ADDONS: fim */\n");
  const codigo = addons.map(a => a.codigo).join("\n\n");
  if (codigo) html = inserirAntes(html, MARCA_CENAS, "// ADDONS: início\n" + codigo + "\n\n// ADDONS: fim\n");

  // Os addons registram ações e efeitos nos objetos do motor. Os rótulos nascem depois, então entram aqui.
  if (codigo) {
    const linhas = [];
    if (/^const rotulosExtras\b/m.test(codigo)) linhas.push("Object.assign(rotulos, rotulosExtras);");
    linhas.push('for (const [nome, a] of Object.entries(acoes)) if (nome.includes("_") && a.nome) rotulos[nome] ??= a.nome.toLowerCase();');
    html = inserirAntes(html, 'let aba = "emojis"', "// ADDONS: início\n" + linhas.join("\n") + "\n// ADDONS: fim\n");
  }

  // Pega nome repetido entre motor e addons antes de chegar no navegador.
  try { new vm.Script(extrairScript(html), { filename: "modelo-v2.html" }); }
  catch (erro) { throw new Error(`O arquivo montado não compila (nome repetido entre os addons?): ${erro.message}`); }

  const blocoEfeitos = original.match(/const efeitos = \{([\s\S]*?)\n\};/)?.[1] ?? "";
  return { html, addons: addons.map(a => a.nome), faltando,
    acoesOriginais: [...original.matchAll(/^acoes\.(\w+) =/gm)].map(m => m[1]),
    efeitosOriginais: [...blocoEfeitos.matchAll(/(\w+): "/g)].map(m => m[1]) };
}

// Mensagem comum aos dois scripts.
export function avisarFaltando(faltando) {
  for (const nome of faltando) console.warn(`Aviso: addons/${nome} não existe ainda; segui sem ele.`);
}
export function executadoDireto(url) {
  return Boolean(process.argv[1]) && resolve(process.argv[1]) === fileURLToPath(url);
}

if (executadoDireto(import.meta.url)) {
  try {
    const { html, addons, faltando } = montar();
    avisarFaltando(faltando);
    for (const arquivo of [ORIGEM, DESTINO]) writeFileSync(arquivo, html);
    console.log(`modelo.html e ${relative(RAIZ, DESTINO)} gravados (${Math.round(Buffer.byteLength(html) / 1024)} KB) com: ${addons.join(", ") || "nenhum addon"}.`);
  } catch (erro) {
    console.error("Build parou: " + erro.message);
    process.exitCode = 1;
  }
}
