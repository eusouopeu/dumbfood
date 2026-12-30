// Preferências de comportamento da lista de mercado, persistidas em localStorage —
// mesmo padrão de orcamento.ts/diet.ts: preferência de interface, fora do Dexie/backup.

import { useEffect, useState } from 'react';

const KEY_GELADEIRA = 'dumbfood:descontarGeladeira';
const KEY_EMBALAGEM = 'dumbfood:arredondarEmbalagem';

function useFlag(chave: string, padrao: boolean): [boolean, (v: boolean) => void] {
  const [valor, setValor] = useState(() => {
    const v = localStorage.getItem(chave);
    return v === null ? padrao : v === '1';
  });
  useEffect(() => {
    localStorage.setItem(chave, valor ? '1' : '0');
  }, [chave, valor]);
  return [valor, setValor];
}

/** Separa da lista o que a geladeira já cobre, em vez de mandar comprar de novo. */
export function useDescontarGeladeira(): [boolean, (v: boolean) => void] {
  return useFlag(KEY_GELADEIRA, true);
}

/** Arredonda as quantidades para as embalagens vendidas no mercado. */
export function useArredondarEmbalagem(): [boolean, (v: boolean) => void] {
  return useFlag(KEY_EMBALAGEM, true);
}

const KEY_BAIXA_CONSUMO = 'dumbfood:baixaPorConsumo';

/** Ler o valor fora de componente (no momento de marcar um preparo). */
export function baixaPorPreparoLigada(): boolean {
  try {
    return localStorage.getItem(KEY_BAIXA_CONSUMO) !== '0';
  } catch {
    return true;
  }
}

/** Ao marcar uma receita do plano como preparada, desconta os ingredientes da despensa. */
export function useBaixaPorPreparo(): [boolean, (v: boolean) => void] {
  return useFlag(KEY_BAIXA_CONSUMO, true);
}

/** Entrega as refeições dos últimos 14 dias ao Nexo (mesmo celular, sem internet). */
export function useEnviarNexo(): [boolean, (v: boolean) => void] {
  return useFlag('dumbfood:enviarNexo', true);
}

/** Entrega ao Brita as kcal do dia, o cardápio da semana e o que está acabando. */
export function useEnviarBrita(): [boolean, (v: boolean) => void] {
  return useFlag('dumbfood:enviarBrita', true);
}

/** Lê do Nexo o que evitar (alergias e teste de eliminação) e marca nas receitas. */
export function useReceberNexo(): [boolean, (v: boolean) => void] {
  return useFlag('dumbfood:receberNexo', true);
}
