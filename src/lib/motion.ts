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

export type Deslocamento = { y: number; rotacao: number };

/**
 * Parallax: deslocamento de um elemento conforme a área que o contém passa pela tela.
 * Fica em -amplitude quando a área entra por baixo, 0 no centro e +amplitude quando sai por cima.
 * Com `giro`, gira de 0 até 2 × giro graus no mesmo percurso.
 */
export function parallax(
  y: number,
  vh: number,
  topo: number,
  altura: number,
  amplitude: number,
  giro = 0,
): Deslocamento {
  const relativo = clamp((y + vh / 2 - (topo + altura / 2)) / (vh / 2 + altura / 2), -1, 1);
  return { y: relativo * amplitude, rotacao: giro ? (relativo + 1) * giro : 0 };
}
