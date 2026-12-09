/**
 * Ponto único de observabilidade do site (CLAUDE.md, seção 17).
 * - Erros vão para o Sentry, sem dados pessoais.
 * - Operações são medidas com a API do OpenTelemetry. Sem um SDK registrado, a API
 *   não faz nada; no servidor, o SDK exporta os spans para o Sentry.
 * Nenhum outro arquivo deve importar o Sentry ou o OpenTelemetry diretamente.
 */
import { SpanStatusCode, trace } from '@opentelemetry/api';
import * as Sentry from '@sentry/astro';

const tracer = trace.getTracer('site-corintiano');

type Attributes = Record<string, string | number | boolean>;

export function captureError(error: unknown, context: Attributes = {}): void {
  Sentry.captureException(error, { tags: context });
}

export async function withSpan<T>(name: string, attributes: Attributes, run: () => Promise<T>): Promise<T> {
  return tracer.startActiveSpan(name, { attributes }, async (span) => {
    try {
      const result = await run();
      span.setStatus({ code: SpanStatusCode.OK });
      return result;
    } catch (error) {
      span.setStatus({ code: SpanStatusCode.ERROR });
      span.recordException(error as Error);
      throw error;
    } finally {
      span.end();
    }
  });
}
