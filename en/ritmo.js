// Generated from the Portuguese original, one folder up. Edit that one, not this one.
// O detector: aprende o ritmo de quem digita e mede a distância de uma nova digitação. Tudo roda no navegador e nada é enviado.
const media = (v) => v.reduce((a, b) => a + b, 0) / v.length;
const mediana = (v) => { const s = [...v].sort((a, b) => a - b), i = s.length >> 1; return s.length % 2 ? s[i] : (s[i - 1] + s[i]) / 2; };

/** Transforma os eventos das teclas em tempos, em milissegundos: quanto cada tecla ficou presa e o intervalo entre duas teclas. */
export function tempos(ev) {
  const t = []; ev.forEach((e, i) => { t.push({ tipo: 'presa', i, v: e.sobe - e.desce }); if (i) t.push({ tipo: 'intervalo', i, v: e.desce - ev[i - 1].desce }); }); return t;
}
/** amostras: lista de vetores de tempo. Devolve o ritmo típico e o quanto ele costuma variar. */
export function aprende(amostras) {
  const n = amostras.length, k = amostras[0].length, centro = [], espalha = [];
  for (let j = 0; j < k; j++) {
    const v = amostras.map((a) => a[j]), c = mediana(v), d = media(v.map((x) => Math.abs(x - c)));
    // com poucas amostras a variação medida engana, então ela é misturada com uma variação comum a todos
    centro.push(c); espalha.push((n * d + 4 * (12 + .22 * Math.abs(c))) / (n + 4));
  }
  return { centro, espalha, n };
}
/** Distância média, em "variações típicas". Cada tempo conta no máximo 4, para uma pausa longa não decidir sozinha. */
export function distancia(m, x) { return media(partes(m, x)); }
export const partes = (m, x) => x.map((v, j) => Math.min(4, Math.abs(v - m.centro[j]) / m.espalha[j]));
/** Taxas de erro em cada corte possível, dadas as distâncias da própria pessoa e as dos outros. */
export function erros(dono, outros, cortes) { return cortes.map((c) => ({ corte: c, barra: dono.filter((d) => d > c).length / dono.length, deixa: outros.filter((d) => d <= c).length / outros.length })); }
/** Ponto em que os dois erros se igualam. */
export function empate(dono, outros) { const c = [...dono, ...outros].sort((a, b) => a - b); let m = null; for (const e of erros(dono, outros, c)) { const d = Math.abs(e.barra - e.deixa); if (!m || d < m.d) m = { ...e, d }; } return { corte: m.corte, erro: (m.barra + m.deixa) / 2 }; }
/** Distância de cada amostra ao ritmo aprendido sem ela: mostra o quanto a própria pessoa varia. */
export function semEla(amostras) { return amostras.map((x, i) => distancia(aprende(amostras.filter((_, j) => j !== i)), x)); }
