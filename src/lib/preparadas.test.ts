import { describe, expect, it } from 'vitest';
import { chavePreparo, fracaoDoPreparo, marcar } from './preparadas';
import type { Recipe } from '../types';

const recipe = { id: 'r1' } as Recipe;

describe('preparadas', () => {
  it('separa a mesma receita em refeições diferentes', () => {
    expect(chavePreparo({ recipe, refeicao: 'almoco' })).not.toBe(chavePreparo({ recipe, refeicao: 'jantar' }));
  });

  it('divide a panelada entre os lugares da semana', () => {
    expect(fracaoDoPreparo({ item: { recipeId: 'r1', fator: 3 }, vezesNaSemana: 3 })).toBe(1);
    expect(fracaoDoPreparo({ item: { recipeId: 'r1', fator: 1 }, vezesNaSemana: 2 })).toBe(0.5);
  });

  it('marca uma vez só, desmarca e larga os dias antigos', () => {
    let p = marcar({ '2026-12-01': ['velha'] }, '2026-12-30', 'a', true, '2026-12-30');
    p = marcar(p, '2026-12-30', 'a', true, '2026-12-30');
    expect(p).toEqual({ '2026-12-30': ['a'] });
    expect(marcar(p, '2026-12-30', 'a', false, '2026-12-30')).toEqual({});
  });
});
