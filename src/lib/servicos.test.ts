import { describe, expect, it } from 'vitest';
import { INDICADORES, SERVICOS, SERVICOS_HOME } from './servicos';

describe('SERVICOS', () => {
  it('mantém os seis serviços descobríveis (CLAUDE.md, seção 6)', () => {
    expect(SERVICOS).toHaveLength(6);
  });

  it('tem slugs únicos, em minúsculas e sem acento', () => {
    const slugs = SERVICOS.map((s) => s.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z]+(-[a-z]+)*$/);
  });

  it('todo serviço tem título e descrição', () => {
    for (const s of SERVICOS) {
      expect(s.titulo.trim()).not.toBe('');
      expect(s.descricao.trim().length).toBeGreaterThan(20);
    }
  });

  it('todo serviço tem um resumo de uma linha para a lista e o menu', () => {
    for (const s of SERVICOS) {
      expect(s.resumo.trim(), s.slug).not.toBe('');
      expect(s.resumo.length, s.slug).toBeLessThanOrEqual(60);
      expect(s.resumo, s.slug).toMatch(/\.$/);
    }
  });
});

describe('SERVICOS_HOME', () => {
  it('destaca na Home os três serviços do Figma, nessa ordem', () => {
    expect(SERVICOS_HOME.map((s) => s.titulo)).toEqual([
      'Escrituração Fiscal',
      'Abertura de Empresas',
      'Assessoria Trabalhista',
    ]);
  });
});

describe('INDICADORES', () => {
  it('mostra três indicadores com valor e rótulo', () => {
    expect(INDICADORES).toHaveLength(3);
    for (const item of INDICADORES) {
      expect(item.valor).not.toBe('');
      expect(item.rotulo).not.toBe('');
    }
  });
});
