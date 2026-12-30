import { describe, expect, it } from 'vitest';
import { barrasSemana } from './metas';
import { gramasDaMeta, kcalDoMacro } from './metas';

describe('gramasDaMeta', () => {
  it('converte percentual de energia em gramas usando 4/4/9 kcal por grama', () => {
    const g = gramasDaMeta(2000, { carboidrato: 50, proteina: 20, gorduraTotal: 30 });
    expect(g.carboidrato).toBe(250); // 1000 kcal / 4
    expect(g.proteina).toBe(100); // 400 kcal / 4
    expect(g.gorduraTotal).toBe(67); // 600 kcal / 9
  });

  it('kcalDoMacro devolve a energia da fatia', () => {
    expect(kcalDoMacro(1727, 27)).toBe(466);
  });
});

describe('barrasSemana', () => {
  it('leva a meta diária do perfil para a semana, em gramas, mantendo o percentual do perfil', () => {
    const barras = barrasSemana(
      { carboidrato: 850.4, proteina: 400, gorduraTotal: 300 },
      {
        gramas: { carboidrato: 245, proteina: 115, gorduraTotal: 62 },
        macros: { carboidrato: 49, proteina: 23, gorduraTotal: 28 },
      },
    );
    expect(barras.map((b) => b.chave)).toEqual(['carboidrato', 'proteina', 'gorduraTotal']);
    expect(barras.map((b) => b.metaSemanal)).toEqual([1715, 805, 434]);
    expect(barras.map((b) => b.pct)).toEqual([49, 23, 28]);
    expect(barras[0].atual).toBe(850);
  });
});
