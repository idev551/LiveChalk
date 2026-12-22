// O que o site mostra vivo e o que só chega para quem instala.
// Usado por gerar-nichos.mjs, gerar-galeria.mjs e atualizar-demo.mjs. O modelo.html da skill sai sempre completo.
import { existsSync } from "node:fs";
import { join } from "node:path";
import { RAIZ } from "./build.mjs";

export const AMOSTRAS = ["no_ao_plano", "xeque_mate", "funil_de_vendas", "anuncio_decola", "livro_magico", "formatura",
  "golaco", "fase_de_plataforma", "hamburguer", "churrasco"];

// Tira do arquivo o código das cenas que não são amostra e guarda só nome e nicho.
export function separar(js) {
  const nichoDoArquivo = [], presas = [];
  const saida = js.replace(/^  cenasVivas\.(\w+) = \{\r?\n([\s\S]*?)^  \};\r?\n/gm, (tudo, nome, corpo, onde) => {
    const titulo = corpo.match(/nome: "([^"]+)"/)[1];
    const direto = corpo.match(/nicho: "(\w+)"/)?.[1], anterior = js.slice(0, onde).match(/const nicho = "(\w+)"/g)?.pop();
    const nicho = direto ?? anterior?.match(/"(\w+)"/)[1];
    if (!nicho) throw new Error("cena sem nicho: " + nome);
    nichoDoArquivo.push(nome);
    if (AMOSTRAS.includes(nome)) return tudo;
    presas.push({ nome, titulo, nicho });
    if (!existsSync(join(RAIZ, "docs", "img", "cenas", nome + ".webp"))) throw new Error("falta a foto docs/img/cenas/" + nome + ".webp");
    return "";
  });
  const sumiram = AMOSTRAS.filter(n => !nichoDoArquivo.includes(n));
  if (sumiram.length) throw new Error("amostra não encontrada: " + sumiram);
  return { saida, presas };
}
