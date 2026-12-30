import { afterEach, describe, expect, it, vi } from 'vitest';
import { rotulosRefeicoes } from './refeicoes';

const comExtras = (v: string | null) => vi.stubGlobal('localStorage', { getItem: () => v });

describe('rotulosRefeicoes', () => {
  afterEach(() => vi.unstubAllGlobals());

  it('junta as fixas e as criadas pelo usuário', () => {
    comExtras('[{"chave":"ceia","label":"Ceia"},{"chave":3}]');
    expect(rotulosRefeicoes()).toEqual({ cafe: 'Café', almoco: 'Almoço', lanche: 'Lanche', jantar: 'Jantar', ceia: 'Ceia' });
  });

  it('dado corrompido não derruba as fixas', () => {
    comExtras('{');
    expect(rotulosRefeicoes().almoco).toBe('Almoço');
  });
});
