/**
 * Loop das animações do Bento Grid (Issue #29).
 * Depois que a sequência de um card termina, o estado final fica na tela por uma pausa
 * e só então a sequência recomeça, para o visitante ler antes de ver o movimento de novo.
 */

/** Tempo, em ms, que o estado final fica parado antes de a sequência recomeçar. */
export const PAUSA_LOOP_MS = 4500;

/** Duração, em ms, da saída suave antes de recomeçar (mais curta que a entrada). */
export const SAIDA_LOOP_MS = 280;

/**
 * Quanto esperar, a partir do início da sequência, para recomeçá-la.
 * Recebe o fim (em ms) de cada animação do card; valores infinitos ou inválidos são ignorados.
 */
export function atrasoReinicio(fins: readonly number[], pausa = PAUSA_LOOP_MS): number {
  const validos = fins.filter((fim) => Number.isFinite(fim) && fim > 0);
  const fim = validos.length > 0 ? Math.max(...validos) : 0;
  return fim + Math.max(0, pausa);
}
