// Refeições do dia: as quatro fixas mais as que o usuário criou no antigo diário. Criar e
// registrar refeição agora é no Pombo; aqui restam os rótulos, para o plano e os pacotes.

import { REFEICOES } from './agenda';

const CHAVE_LS = 'dumbfood:refeicoesExtras';

function extras(): { chave: string; label: string }[] {
  try {
    const dados = JSON.parse(localStorage.getItem(CHAVE_LS) ?? '[]');
    if (!Array.isArray(dados)) return [];
    return dados.filter((r) => r && typeof r.chave === 'string' && typeof r.label === 'string');
  } catch {
    return [];
  }
}

/** Chave da refeição → nome para mostrar. */
export function rotulosRefeicoes(): Record<string, string> {
  return Object.fromEntries([...REFEICOES, ...extras()].map((r) => [r.chave, r.label]));
}
