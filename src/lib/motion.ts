/**
 * Utilitários de motion conduzido pela rolagem (protótipo aprovado, prototipo/main.js).
 * Funções puras: o DOM fica nos componentes.
 */

/** Limita um valor a um intervalo (padrão: 0 a 1). */
export const clamp = (value: number, min = 0, max = 1): number => Math.min(max, Math.max(min, value));

/** Quanto `p` já percorreu do trecho entre `start` e `end`, de 0 a 1. */
export const span = (p: number, start: number, end: number): number => clamp((p - start) / (end - start));

/** Curva suave (smoothstep): começa e termina devagar. */
export const ease = (t: number): number => t * t * (3 - 2 * t);

/**
 * Aproxima `current` de `target` de forma exponencial, na mesma velocidade em qualquer taxa de quadros.
 * Encosta no alvo quando a diferença fica imperceptível, para o laço de animação poder parar.
 */
export function smooth(current: number, target: number, dt: number, tau = 120): number {
  const next = current + (target - current) * (1 - Math.exp(-dt / tau));
  return Math.abs(target - next) < 0.15 ? target : next;
}

export type Faixa = { top: number; bottom: number; escuro: boolean };

/** Tema da seção que está sob uma posição da página, ou `undefined` fora de qualquer seção. */
export function temaEm(y: number, faixas: readonly Faixa[]): 'escuro' | 'claro' | undefined {
  const faixa = faixas.find((f) => y >= f.top && y < f.bottom);
  if (!faixa) return undefined;
  return faixa.escuro ? 'escuro' : 'claro';
}
