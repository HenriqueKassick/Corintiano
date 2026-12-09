import { describe, expect, it } from 'vitest';
import { clamp, ease, smooth, span, temaEm } from './motion';

describe('clamp', () => {
  it('mantém o valor dentro do intervalo', () => {
    expect(clamp(-1)).toBe(0);
    expect(clamp(2)).toBe(1);
    expect(clamp(0.4)).toBe(0.4);
    expect(clamp(5, -2, 3)).toBe(3);
    expect(clamp(-5, -2, 3)).toBe(-2);
  });
});

describe('span', () => {
  it('mede o avanço dentro do trecho', () => {
    expect(span(0.1, 0.2, 0.6)).toBe(0);
    expect(span(0.4, 0.2, 0.6)).toBeCloseTo(0.5);
    expect(span(0.9, 0.2, 0.6)).toBe(1);
  });
});

describe('ease', () => {
  it('começa em 0, passa por 0,5 no meio e termina em 1', () => {
    expect(ease(0)).toBe(0);
    expect(ease(0.5)).toBe(0.5);
    expect(ease(1)).toBe(1);
    expect(ease(0.25)).toBeCloseTo(0.15625);
  });
});

describe('smooth', () => {
  it('aproxima do alvo sem ultrapassar', () => {
    const next = smooth(0, 100, 16);
    expect(next).toBeGreaterThan(0);
    expect(next).toBeLessThan(100);
    expect(next).toBeCloseTo(100 * (1 - Math.exp(-16 / 120)));
  });

  it('com mais tempo decorrido, anda mais', () => {
    expect(smooth(0, 100, 32)).toBeGreaterThan(smooth(0, 100, 16));
  });

  it('encosta no alvo quando a diferença é imperceptível', () => {
    expect(smooth(99.9, 100, 16)).toBe(100);
    expect(smooth(100, 100, 16)).toBe(100);
  });
});

describe('temaEm', () => {
  const faixas = [
    { top: 0, bottom: 1000, escuro: true },
    { top: 1000, bottom: 2000, escuro: false },
  ];

  it('devolve o tema da seção sob a posição', () => {
    expect(temaEm(0, faixas)).toBe('escuro');
    expect(temaEm(999, faixas)).toBe('escuro');
    expect(temaEm(1000, faixas)).toBe('claro');
  });

  it('fora das seções não muda nada', () => {
    expect(temaEm(2000, faixas)).toBeUndefined();
    expect(temaEm(-10, faixas)).toBeUndefined();
  });
});
