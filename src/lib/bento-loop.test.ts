import { describe, expect, it } from 'vitest';
import { atrasoReinicio, PAUSA_LOOP_MS, SAIDA_LOOP_MS } from './bento-loop';

describe('atrasoReinicio', () => {
  it('espera a animação mais longa terminar e depois a pausa', () => {
    expect(atrasoReinicio([700, 3800, 1200])).toBe(3800 + PAUSA_LOOP_MS);
  });

  it('ignora animações infinitas, negativas ou inválidas', () => {
    expect(atrasoReinicio([Number.POSITIVE_INFINITY, Number.NaN, -50, 1000], 2000)).toBe(3000);
  });

  it('sem animações, espera só a pausa', () => {
    expect(atrasoReinicio([])).toBe(PAUSA_LOOP_MS);
  });

  it('uma pausa negativa vira zero', () => {
    expect(atrasoReinicio([1500], -300)).toBe(1500);
  });

  it('a saída é mais curta que a pausa e discreta', () => {
    expect(SAIDA_LOOP_MS).toBeLessThan(400);
    expect(SAIDA_LOOP_MS).toBeLessThan(PAUSA_LOOP_MS);
  });
});
