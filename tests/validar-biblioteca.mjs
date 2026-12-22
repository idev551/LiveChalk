// Execute com node tests/validar-biblioteca.mjs, sem DOM nem dependências externas.
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { performance } from "node:perf_hooks";
import vm from "node:vm";

const ler = nome => readFileSync(new URL("../skills/livechalk/assets/" + nome, import.meta.url), "utf8");
const html = ler("modelo.html");
const inicio = html.indexOf("const FUNDO =");
const fim = html.indexOf("const atletas =", inicio);
const distancia = html.match(/^const distancia = .*$/m);
assert(inicio >= 0 && fim > inicio && distancia, "Trecho do motor não encontrado em modelo.html");
const { acoes, originais, CENAS, OSSO, resolver } = vm.runInNewContext([
  distancia[0], html.slice(inicio, fim),
  "const originais = { ...acoes };",
  ler("addons/acoes-extras.js"),
  "const gruposBonecos = {}, fmt = v => Math.round(v * 10) / 10;",
  ler("addons/acoes-mais.js"),
  "({ acoes, originais, CENAS, OSSO, resolver })"
].join("\n"), {}, { filename: "biblioteca.js" });

const novas = [
  "acenar", "digitar", "telefonar", "operar_maquina", "apontar_quadro",
  "subir_escadas", "saltar", "pedalar", "nadar", "dancar", "empurrar_caixa",
  "tropecar", "apertar_maos", "entregar_objeto"
];
const chaves = new Set([...Object.keys(originais), ...novas, ...Object.keys(acoes)]);
const dist = (a, b) => Math.hypot(a[0] - b[0], a[1] - b[1]);
const EPS = 1e-7;

function contrato(d) {
  assert(d && typeof d.pose === "function", "ação ou pose ausente");
  for (const campo of ["nome", "busca"])
    assert(typeof d[campo] === "string" && d[campo].trim(), campo + " inválido");
  assert(Number.isFinite(d.duracao) && d.duracao > 0, "duração inválida");
  assert(Number.isFinite(d.parada) && d.parada >= 0 && d.parada <= 1, "parada inválida");
  assert(["frente", "lado"].includes(d.vista), "vista inválida");
  assert(Array.isArray(d.caixa) && d.caixa.length === 4 && d.caixa.every(Number.isFinite)
    && d.caixa[2] > 0 && d.caixa[3] > 0, "caixa inválida");
  if (d.cena) assert(typeof CENAS[d.cena] === "function", "cena ausente");
}

function finitos(obj, campo) {
  if (typeof obj === "number") assert(Number.isFinite(obj), campo + " não finito");
  else if (obj && typeof obj === "object")
    for (const [k, v] of Object.entries(obj)) finitos(v, campo + "." + k);
}

function verificarCorpo(p, vista, original, caixa) {
  const j = resolver(p, vista);
  finitos(j, "juntas");
  assert(j.bracos.length === 2 && j.pernas.length === 2, "membros ausentes");
  const pontos = [j.cabeca, j.queixo, j.pescoco, j.quadril];
  function membro(nome, a, meio, b, alvo, l1, l2, erro, lado) {
    pontos.push(a, meio, b);
    assert(Math.abs(dist(a, meio) - l1) < EPS && Math.abs(dist(meio, b) - l2) < EPS,
      nome + " com comprimento incorreto");
    assert(dist(a, alvo) <= l1 + l2 + EPS, nome + " fora de alcance");
    // O IK limita a extensão em 0,001. Na troca de lado do cotovelo original,
    // o motor interpola a dobra e admite um pequeno desvio da mão.
    const limite = original && Math.abs(lado) < 1 ? .15 : .001 + EPS;
    assert(erro <= limite && Math.abs(dist(b, alvo) - erro) < EPS, nome + " com erro " + erro);
  }
  j.bracos.forEach((b, i) => membro("braço " + i, b.ombro, b.cotovelo, b.mao,
    p.bracos[i].alvo ?? b.mao, OSSO.braco, OSSO.antebraco, b.erro, p.bracos[i].lado));
  j.pernas.forEach((l, i) => {
    membro("perna " + i, l.quadril, l.joelho, l.tornozelo, p.pernas[i].tornozelo,
      OSSO.coxa, OSSO.canela, l.erro);
    pontos.push(l.calcanhar, l.ponta);
  });
  if (!original) {
    const [x, y, w, h] = caixa;
    pontos.forEach(([u, v], i) => {
      const r = i === 0 ? OSSO.cabeca : 0;
      assert(u - r >= x && u + r <= x + w && v - r >= y && v + r <= y + h,
        "fora da caixa em " + [u, v]);
    });
  }
  return pontos;
}

function testar(chave) {
  const d = acoes[chave], original = Object.hasOwn(originais, chave);
  contrato(d);
  if (original) assert(d === originais[chave], "ação original substituída");
  const dupla = ["apertar_maos", "entregar_objeto"].includes(chave);
  const tempos = new Set([0, .25, .5, .75, 1, d.parada]);
  if (!original) {
    for (let i = 1; i < 240; i++) tempos.add(i / 240);
    // Veja também o instante anterior à volta de frac(t) para zero.
    tempos.add(1 - EPS);
  }
  let inicio, corpoInicial;
  for (const t of tempos) {
    try {
      const p = d.pose(t);
      finitos(p, "pose");
      const copia = structuredClone(p);
      assert.deepEqual(structuredClone(d.pose(t)), copia, "pose não determinística");
      if (d.cena) assert(p.cena && typeof p.cena === "object", "dados de cena ausentes");
      const pontos = verificarCorpo(p, d.vista, original, d.caixa);
      if (dupla) {
        const { parceiro, distancia, envelope } = p.cena;
        const [x, y, w, h] = d.caixa;
        pontos.push(...verificarCorpo(parceiro, d.vista, false, [distancia - x - w, y, w, h]));
        const [a, b] = [p, parceiro].map(pose => resolver(pose, d.vista).bracos[0].mao);
        b[0] = distancia - b[0];
        if (chave === "apertar_maos") {
          if (t === d.parada || t === .5) assert(dist(a, b) < EPS, "mãos separadas");
        } else {
          const [u, v] = envelope;
          const esquerda = dist(a, [u - 15, v]), direita = dist(b, [u + 15, v]);
          assert(Math.min(esquerda, direita) < EPS, "envelope solto");
          if (t === d.parada) assert(Math.max(esquerda, direita) < EPS, "entrega sem contato");
        }
      }
      if (t === 0) { inicio = copia; corpoInicial = pontos; }
      if (t >= 1 - EPS) {
        // Os originais também carregam relógio, expressão e marcas de chão
        // na pose. Compare a geometria com folga subpixel para as molas.
        assert(pontos.every((p, i) => dist(p, corpoInicial[i]) < .01), "ciclo corporal aberto");
        if (!original && t === 1) assert.deepEqual(copia, inicio, "ciclo da pose aberto");
      }
    } catch (e) {
      throw new Error("t=" + t + " " + e.message);
    }
  }
  return tempos.size;
}

const linhas = Array.from(chaves, chave => {
  try {
    return { ação: chave, amostras: testar(chave), resultado: "OK" };
  } catch (e) {
    return { ação: chave, amostras: "—", resultado: "FALHA " + e.message.split("\n")[0] };
  }
});
console.table(linhas);
const falhas = linhas.filter(l => l.resultado !== "OK").length;
console.log(`${linhas.length - falhas}/${linhas.length} ações aprovadas, ${falhas} falha(s).`);

function benchmark() {
  const defs = Object.values(acoes);
  const grupo = Array.from({ length: 50 }, (_, i) => defs[i % defs.length]);
  const tempos = [];
  for (let quadro = -30; quadro < 180; quadro++) {
    const inicio = performance.now();
    grupo.forEach((d, i) => {
      const t = (1 + i / grupo.length + quadro * 1000 / 60 / d.duracao) % 1;
      const p = d.pose(t);
      resolver(p, d.vista);
      if (p.cena?.parceiro) resolver(p.cena.parceiro, d.vista);
    });
    if (quadro >= 0) tempos.push(performance.now() - inicio);
  }
  const media = tempos.reduce((a, b) => a + b, 0) / tempos.length;
  const pico = Math.max(...tempos);
  console.log(`50 animações × ${tempos.length} quadros (pose + juntas), média ${media.toFixed(2)} ms, pico ${pico.toFixed(2)} ms, meta < 50 ms.`);
  assert(pico < 50, "Meta de tempo por quadro excedida");
}

if (falhas) process.exitCode = 1;
else benchmark();
