import { clamp } from './motion';

export type EtapaServicos = {
  /** Índice do serviço em foco. */
  ativo: number;
  /** Quanto da barrinha lateral de cada serviço está preenchido, de 0 a 1. */
  preenchimento: number[];
};

/**
 * Converte o progresso da rolagem pela seção Serviços (0 a 1) no serviço em foco.
 * Cada serviço ocupa uma fatia igual do percurso; só a barrinha do serviço em foco
 * enche, acompanhando a rolagem dentro da fatia dele.
 */
export function etapaServicos(progresso: number, total: number): EtapaServicos {
  if (total <= 0) return { ativo: 0, preenchimento: [] };
  const posicao = clamp(progresso) * total;
  const ativo = Math.min(total - 1, Math.floor(posicao));
  const preenchimento = Array.from({ length: total }, (_, i) => (i === ativo ? clamp(posicao - i) : 0));
  return { ativo, preenchimento };
}
