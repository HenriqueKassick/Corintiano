import * as Sentry from '@sentry/astro';

// Erros e performance no navegador, incluindo Core Web Vitals.
// Privacidade (LGPD): sem dados pessoais e sem gravação de sessão. Ver CLAUDE.md, seção 17.
Sentry.init({
  dsn: import.meta.env.PUBLIC_SENTRY_DSN,
  environment: import.meta.env.MODE,
  // Sentry 11 substituiu `sendDefaultPii` por `dataCollection`: nada de dado pessoal é coletado.
  dataCollection: {
    userInfo: false,
    cookies: false,
    httpHeaders: false,
    httpBodies: [],
    urlQueryParams: false,
  },
  integrations: [Sentry.browserTracingIntegration()],
  tracesSampleRate: 0.2,
  beforeSend(event) {
    // Nunca enviar o que foi digitado no formulário.
    if (event.request) event.request.data = undefined;
    return event;
  },
});
