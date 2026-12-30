// O que do plano já foi preparado em cada dia: marca o item na tela inicial e impede que um
// segundo toque desconte a despensa de novo. Preferência local (entra no backup).

import { useState } from 'react';
import { somarDias } from './consumo';
import type { ItemAgendado } from './agenda';

const CHAVE_LS = 'dumbfood:preparadas';
const DIAS_GUARDADOS = 14;

export type Preparadas = Record<string, string[]>;

/** Identidade de um lugar do plano no dia: a mesma receita pode estar no almoço e no jantar. */
export function chavePreparo(i: Pick<ItemAgendado, 'recipe' | 'refeicao'>): string {
  return `${i.recipe.id}|${i.refeicao ?? ''}`;
}

/**
 * Parte da receita base que este lugar do plano gasta. Uma panelada em três refeições
 * desconta um terço em cada uma, como na nutrição do dia (PlanoSemana).
 */
export function fracaoDoPreparo(i: Pick<ItemAgendado, 'item' | 'vezesNaSemana'>): number {
  return i.item.fator / Math.max(1, i.vezesNaSemana);
}

/** Marca ou desmarca; dias com mais de duas semanas saem. */
export function marcar(atual: Preparadas, dia: string, chave: string, feita: boolean, hoje: string): Preparadas {
  const limite = somarDias(hoje, -DIAS_GUARDADOS);
  const out: Preparadas = {};
  for (const [d, chaves] of Object.entries(atual)) if (d >= limite) out[d] = chaves;
  const doDia = (out[dia] ?? []).filter((c) => c !== chave);
  if (feita) doDia.push(chave);
  if (doDia.length > 0) out[dia] = doDia;
  else delete out[dia];
  return out;
}

function ler(): Preparadas {
  try {
    const v = JSON.parse(localStorage.getItem(CHAVE_LS) ?? '{}');
    return v && typeof v === 'object' && !Array.isArray(v) ? v : {};
  } catch {
    return {};
  }
}

export function usePreparadas(): [Preparadas, (dia: string, chave: string, feita: boolean, hoje: string) => void] {
  const [valor, setValor] = useState<Preparadas>(ler);
  return [
    valor,
    (dia, chave, feita, hoje) => {
      // Lê de novo: o "Desfazer" do aviso roda depois, com o estado do momento.
      const novo = marcar(ler(), dia, chave, feita, hoje);
      localStorage.setItem(CHAVE_LS, JSON.stringify(novo));
      setValor(novo);
    },
  ];
}
