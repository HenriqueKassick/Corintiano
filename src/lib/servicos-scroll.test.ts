import { describe, expect, it } from 'vitest';
import { etapaServicos } from './servicos-scroll';

describe('etapaServicos', () => {
  it('começa no primeiro serviço, com a barrinha vazia', () => {
    expect(etapaServicos(0, 3)).toEqual({ ativo: 0, preenchimento: [0, 0, 0] });
  });

  it('troca de serviço a cada terço do percurso', () => {
    expect(etapaServicos(0.2, 3).ativo).toBe(0);
    expect(etapaServicos(0.34, 3).ativo).toBe(1);
    expect(etapaServicos(0.5, 3).ativo).toBe(1);
    expect(etapaServicos(0.7, 3).ativo).toBe(2);
  });

  it('enche só a barrinha do serviço em foco, conforme a rolagem', () => {
    const { preenchimento } = etapaServicos(0.5, 3);
    expect(preenchimento[0]).toBe(0);
    expect(preenchimento[1]).toBeCloseTo(0.5);
    expect(preenchimento[2]).toBe(0);
  });

  it('termina no último serviço com a barrinha cheia', () => {
    expect(etapaServicos(1, 3)).toEqual({ ativo: 2, preenchimento: [0, 0, 1] });
  });

  it('ignora progresso fora de 0 a 1', () => {
    expect(etapaServicos(-0.5, 3).ativo).toBe(0);
    expect(etapaServicos(1.5, 3)).toEqual({ ativo: 2, preenchimento: [0, 0, 1] });
  });

  it('não quebra sem serviços', () => {
    expect(etapaServicos(0.5, 0)).toEqual({ ativo: 0, preenchimento: [] });
  });
});
