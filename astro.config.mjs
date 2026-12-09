// @ts-check
import sentry from '@sentry/astro';
import { defineConfig } from 'astro/config';

const sentryEnabled = Boolean(process.env.PUBLIC_SENTRY_DSN);
const uploadSourceMaps = Boolean(process.env.SENTRY_AUTH_TOKEN);

export default defineConfig({
  // TODO: validar com o cliente o domínio final (corintianors.com.br ou escritoriocorintiano.com.br).
  site: 'https://corintianors.com.br',
  integrations: [
    sentry({
      // Sem DSN, nenhum código do Sentry entra no bundle.
      enabled: { client: sentryEnabled, server: false },
      telemetry: false,
      org: process.env.SENTRY_ORG,
      project: process.env.SENTRY_PROJECT,
      authToken: process.env.SENTRY_AUTH_TOKEN,
      sourcemaps: { upload: uploadSourceMaps },
    }),
  ],
});
