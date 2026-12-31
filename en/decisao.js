// Generated from the Portuguese original, one folder up. Edit that one, not this one.
// Quanto vale um alarme? A mesma taxa de erro muda de sentido conforme a quantidade de impostores.
/** base: parte dos acessos que é de impostor. barra: dono barrado por engano. deixa: impostor que passa. n: acessos. */
export function alarmes({ base, barra, deixa, n = 1000 }) { const imp = n * base, pego = imp * (1 - deixa), engano = (n - imp) * barra; return { imp, pego, engano, fuga: imp - pego, acerto: pego + engano ? pego / (pego + engano) : 0 }; }
/** Dois sinais independentes: só alarma quando os dois desconfiam. */
export const doisSinais = (a, b) => ({ barra: a.barra * b.barra, deixa: 1 - (1 - a.deixa) * (1 - b.deixa) });
/** Lê a curva medida: para um corte, quanto barra o dono e quanto deixa o impostor passar. */
export function naCurva(curva, corte) { const i = curva.findIndex((c) => c[0] >= corte); if (i <= 0) return { barra: curva[0][1], deixa: curva[0][2] }; const [a, b] = [curva[i - 1], curva[i]], t = (corte - a[0]) / (b[0] - a[0]); return { barra: a[1] + t * (b[1] - a[1]), deixa: a[2] + t * (b[2] - a[2]) }; }
