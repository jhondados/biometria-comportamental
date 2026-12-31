// Mede o detector em dados reais: 51 pessoas digitando a mesma senha 400 vezes (Killourhy e Maxion, CMU, 2009).
// Uso: node avalia.mjs DSL-StrongPasswordData.csv saida.json
import fs from 'node:fs'; import { aprende, distancia, erros, empate } from './ritmo.js';
const [, , arq, sai] = process.argv, L = fs.readFileSync(arq, 'utf8').trim().split(/\r?\n/), cab = L[0].split(','), col = cab.map((c, i) => [c, i]).filter(([c]) => /^(H|DD)\./.test(c)).map(([, i]) => i);
const P = new Map(); for (const l of L.slice(1)) { const c = l.split(','); if (!P.has(c[0])) P.set(c[0], []); P.get(c[0]).push({ s: +c[1], r: +c[2], x: col.map((i) => 1000 * +c[i]) }); }
const nomes = [...P.keys()], q = (v, p) => { const s = [...v].sort((a, b) => a - b); return s[Math.floor((s.length - 1) * p)]; };
/** ini: a partir de qual digitação aprende. Os impostores usam as 5 primeiras tentativas, quando ainda não têm prática. */
function roda(n, ini, de, ate) {
  const dono = [], fora = [], porP = [], porT = [];
  for (const p of nomes) { const a = P.get(p), m = aprende(a.slice(ini, ini + n).map((y) => y.x)), d = a.slice(ini + n + de, ini + n + ate).map((y) => distancia(m, y.x)), o = nomes.filter((y) => y !== p).flatMap((y) => P.get(y).slice(0, 5).map((z) => distancia(m, z.x))); dono.push(...d); fora.push(...o); porP.push(empate(d, o).erro); porT.push({ d, o }); }
  return { dono, fora, porP, porT };
}
const R = {}; for (const n of [3, 5, 8, 10, 20, 50]) { const r = roda(n, 0, 0, 40), e = empate(r.dono, r.fora); R[n] = e.erro; console.log(`aprende com ${n}: erro igual ${(100 * e.erro).toFixed(1)}%, corte ${e.corte.toFixed(2)}, por pessoa: mediana ${(100 * q(r.porP, .5)).toFixed(1)}%`); }
// o corte é escolhido em 25 pessoas e provado nas outras 26
const r = roda(8, 0, 0, 40), A = r.porT.slice(0, 25), B = r.porT.slice(25), corte = empate(A.flatMap((x) => x.d), A.flatMap((x) => x.o)).corte, pb = erros(B.flatMap((x) => x.d), B.flatMap((x) => x.o), [corte])[0];
console.log('corte escolhido em 25 pessoas:', corte.toFixed(3), 'nas outras 26: barra o dono', (100 * pb.barra).toFixed(1), '% e deixa passar', (100 * pb.deixa).toFixed(1), '%');
const seg = []; for (let s = 2; s <= 8; s++) { const d = [], o = []; for (const p of nomes) { const a = P.get(p), m = aprende(a.filter((y) => y.s === 1).slice(0, 8).map((y) => y.x)); d.push(...a.filter((y) => y.s === s).map((y) => distancia(m, y.x))); } seg.push({ sessao: s, barra: d.filter((x) => x > corte).length / d.length }); }
console.log('sem reaprender, dono barrado por sessão:', seg.map((x) => `${x.sessao}: ${(100 * x.barra).toFixed(0)}%`).join(' '));
const cortes = Array.from({ length: 41 }, (_, i) => +(i * .1).toFixed(1)), hist = (v) => { const h = Array(40).fill(0); for (const x of v) h[Math.min(39, Math.floor(x * 10))]++; return h.map((x) => +(x / v.length).toFixed(4)); };
if (sai) fs.writeFileSync(sai, JSON.stringify({ pessoas: nomes.length, digitacoes: L.length - 1, corte: +corte.toFixed(3), prova: { barra: +pb.barra.toFixed(4), deixa: +pb.deixa.toFixed(4) }, porAmostras: Object.entries(R).map(([n, e]) => [+n, +e.toFixed(4)]), curva: erros(r.dono, r.fora, cortes).map((e) => [e.corte, +e.barra.toFixed(4), +e.deixa.toFixed(4)]), dono: hist(r.dono), outros: hist(r.fora), porPessoa: r.porP.map((x) => +x.toFixed(4)).sort((a, b) => a - b), sessoes: seg.map((x) => [x.sessao, +x.barra.toFixed(4)]) }));
