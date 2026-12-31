// Generated from the Portuguese original, one folder up. Edit that one, not this one.
// Lê os instantes das teclas em um campo de texto. Guarda tempos, e nunca o que foi escrito fora da frase pedida.
/** alvo: a frase. pronto(ev, completo): ev = [{desce, sobe}]; completo diz se há o tempo de tecla presa (celular não informa). */
export function captura(campo, alvo, { aoAndar, aoErrar, pronto, relogio = () => performance.now() }) {
  let ev = [], fim = false; const limpa = () => { ev = []; fim = false; campo.value = ''; aoAndar(0); }, falha = (m) => { limpa(); aoErrar(m); };
  const entrega = () => { if (fim || ev.length !== alvo.length) return; const completo = ev.every((e) => e.desce != null && e.sobe != null); fim = true; const q = ev; setTimeout(() => { limpa(); pronto(q, completo); }, 0); };
  campo.addEventListener('keydown', (e) => { if (e.key === 'Backspace' && ev.length) { e.preventDefault(); return falha('You erased a letter. Let\'s start over, so as not to spoil the rhythm.'); } if (e.repeat && e.key.length === 1) return e.preventDefault(); if (e.key?.length === 1 && !e.ctrlKey && !e.metaKey) campo._t = { code: e.code, desce: relogio() }; });
  campo.addEventListener('input', () => { const v = campo.value.toLowerCase(); if (!v) return limpa(); if (!alvo.startsWith(v)) return falha('A different letter came out. Start again, no rush.'); if (v.length !== ev.length + 1) return falha('Type letter by letter, without pasting or using suggestions.'); const t = campo._t; campo._t = null; ev.push({ code: t?.code, desce: t?.desce ?? relogio(), sobe: null }); aoAndar(ev.length); if (ev.length === alvo.length) setTimeout(entrega, 260); });
  campo.addEventListener('keyup', (e) => { const x = ev.findLast((y) => y.code && y.code === e.code && y.sobe == null); if (x) x.sobe = relogio(); if (ev.length === alvo.length && ev.every((y) => y.sobe != null)) entrega(); });
  campo.addEventListener('paste', (e) => e.preventDefault()); campo.addEventListener('drop', (e) => e.preventDefault()); campo.addEventListener('blur', () => { if (ev.length) limpa(); });
  return { limpa };
}
