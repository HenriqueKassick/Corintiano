/**
 * Regras para repetir a animação dos cards do Bento Grid (Issue #24).
 * Funções puras: o DOM e a Web Animations API ficam no componente.
 *
 * - A primeira execução é disparada pelo CSS, quando o card ganha .is-visible.
 * - Quando o card sai da tela, as animações pausam (economia). Se a sequência já tinha terminado
 *   há pelo menos `respiro` ms, ela volta ao início, fora da vista, e toca de novo na volta do usuário.
 */

/** Tempo mínimo, depois do fim da sequência, para ela poder recomeçar. */
export const RESPIRO_REPLAY = 4000;

export type EstadoCard = {
  /** Momento (ms) em que a sequência terminou; `undefined` enquanto ainda toca ou depois de reiniciar. */
  terminouEm?: number;
  /** Se o controle já assumiu as animações deste card (pausou ou reiniciou ao sair da tela). */
  controlado: boolean;
};

export type AcaoAoSair = 'reiniciar' | 'pausar';
export type AcaoAoEntrar = 'tocar' | 'deixar-com-o-css';

/** O que fazer quando o card sai da tela. */
export function aoSair(estado: EstadoCard, agora: number, respiro = RESPIRO_REPLAY): AcaoAoSair {
  if (estado.terminouEm === undefined) return 'pausar';
  return agora - estado.terminouEm >= respiro ? 'reiniciar' : 'pausar';
}

/** O que fazer quando o card volta à tela. Na primeira vez, quem dispara é o CSS (.is-visible). */
export function aoEntrar(estado: EstadoCard): AcaoAoEntrar {
  return estado.controlado ? 'tocar' : 'deixar-com-o-css';
}
