import type { ContactField } from './form-validation';
import { captureError, withSpan } from './observability';

export type ContactPayload = Partial<Record<ContactField, string>>;

export type SubmitResult = { ok: true } | { ok: false; reason: 'http' | 'network' };

/**
 * Envia o formulário de contato.
 * TODO: validar com o cliente o destino das mensagens (e-mail, CRM etc.) e o endpoint final.
 */
export async function submitContact(
  payload: ContactPayload,
  endpoint: string,
  fetchImpl: typeof fetch = fetch,
): Promise<SubmitResult> {
  return withSpan('contact.submit', { 'contact.service': payload.servico ?? '' }, async () => {
    try {
      const response = await fetchImpl(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      if (response.ok) return { ok: true };
      captureError(new Error(`Falha no envio do contato: HTTP ${response.status}`), {
        area: 'contato',
        status: response.status,
      });
      return { ok: false, reason: 'http' };
    } catch (error) {
      // Só o erro técnico é registrado; os dados digitados nunca saem daqui.
      captureError(error, { area: 'contato' });
      return { ok: false, reason: 'network' };
    }
  });
}
