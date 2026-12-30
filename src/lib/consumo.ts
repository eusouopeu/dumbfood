// Dias em chave local 'AAAA-MM-DD': a base da água, do exercício, do plano do dia e dos
// pacotes para o Nexo e o Brita. O diário do que foi comido fica no Pombo.

/** Chave do dia no fuso local ('AAAA-MM-DD'), usada como índice do consumo. */
export function chaveDia(d: Date = new Date()): string {
  const mes = String(d.getMonth() + 1).padStart(2, '0');
  const dia = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${mes}-${dia}`;
}

/** Data (meia-noite local) a partir da chave — o caminho de volta de `chaveDia`. */
export function dataDaChave(chave: string): Date {
  const [ano, mes, dia] = chave.split('-').map(Number);
  return new Date(ano, (mes ?? 1) - 1, dia ?? 1);
}

/** Desloca uma chave de dia em `n` dias (negativo volta no tempo). */
export function somarDias(chave: string, n: number): string {
  const d = dataDaChave(chave);
  d.setDate(d.getDate() + n);
  return chaveDia(d);
}

/**
 * Rótulo do cabeçalho navegável no formato do dia a dia: "Sexta, 12/09". O dia da
 * semana vem antes porque é ele que localiza a pessoa; a data confirma.
 */
export function rotuloDiaCurto(chave: string): string {
  const d = dataDaChave(chave);
  const semana = d.toLocaleDateString('pt-BR', { weekday: 'long' }).replace(/-feira$/, '');
  const data = d.toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' });
  return `${semana.charAt(0).toUpperCase()}${semana.slice(1)}, ${data}`;
}
