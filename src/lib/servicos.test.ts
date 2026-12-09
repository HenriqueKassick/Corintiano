import { describe, expect, it } from 'vitest';
import { INDICADORES, SERVICOS } from './servicos';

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
