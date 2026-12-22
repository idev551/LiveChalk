// Passa docs/demo.html para o motor atual do modelo.html, mantendo os dados e as cenas da padaria (blocos 1 e 2).
// Uso, na raiz do projeto: node scripts/build.mjs && node scripts/atualizar-demo.mjs
import { readFile, writeFile } from "node:fs/promises";
import { separar } from "./vitrine.mjs";

const demo = new URL("../docs/demo.html", import.meta.url);
const ler = async url => (await readFile(url, "utf8")).replaceAll("\r\n", "\n");
const antiga = await ler(demo);
let nova = await ler(new URL("../skills/livechalk/assets/modelo.html", import.meta.url));

function limites(texto, n, onde) {
  const fim = `// ===== fim do bloco ${n} =====`;
  const de = texto.indexOf(`// ===== BLOCO ${n}:`), ate = texto.indexOf(fim, de);
  if (de < 0 || ate < 0) throw new Error(`Bloco ${n} não encontrado em ${onde}.`);
  return [de, ate + fim.length];
}
for (const n of [1, 2]) {
  const [a, b] = limites(antiga, n, "docs/demo.html"), [c, d] = limites(nova, n, "modelo.html");
  nova = nova.slice(0, c) + antiga.slice(a, b) + nova.slice(d);
}
nova = separar(nova).saida; // na demonstração vão só as cenas de amostra
await writeFile(demo, nova);
console.log(`docs/demo.html atualizado (${Math.round(Buffer.byteLength(nova) / 1024)} KB).`);
