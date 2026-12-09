import { beforeEach, describe, expect, it, vi } from 'vitest';

const { captureError } = vi.hoisted(() => ({ captureError: vi.fn() }));
vi.mock('./observability', () => ({
  captureError,
  withSpan: (_name: string, _attrs: unknown, run: () => Promise<unknown>) => run(),
}));

import { submitContact } from './submit-contact';

const payload = { nome: 'Maria', email: 'maria@empresa.com.br', servico: 'Assessoria Contábil' };

describe('submitContact', () => {
  beforeEach(() => captureError.mockClear());

  it('envia o JSON para o endpoint e confirma o sucesso', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response(null, { status: 200 }));
    await expect(submitContact(payload, '/api/contato', fetchImpl)).resolves.toEqual({ ok: true });
    expect(fetchImpl).toHaveBeenCalledWith('/api/contato', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
    expect(captureError).not.toHaveBeenCalled();
  });

  it('registra falha HTTP sem enviar os dados digitados', async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response(null, { status: 500 }));
    await expect(submitContact(payload, '/api/contato', fetchImpl)).resolves.toEqual({
      ok: false,
      reason: 'http',
    });
    expect(captureError).toHaveBeenCalledTimes(1);
    const [error, context] = captureError.mock.calls[0] ?? [];
    expect(String(error)).toContain('HTTP 500');
    expect(context).toEqual({ area: 'contato', status: 500 });
    expect(JSON.stringify(captureError.mock.calls)).not.toContain('maria@empresa.com.br');
  });

  it('trata falha de rede', async () => {
    const fetchImpl = vi.fn().mockRejectedValue(new TypeError('Failed to fetch'));
    await expect(submitContact(payload, '/api/contato', fetchImpl)).resolves.toEqual({
      ok: false,
      reason: 'network',
    });
    expect(captureError).toHaveBeenCalledWith(expect.any(TypeError), { area: 'contato' });
  });
});
