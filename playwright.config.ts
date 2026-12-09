import { defineConfig, devices } from '@playwright/test';

const SITE_PORT = 4329; // porta própria do e2e, separada do `astro dev`/`preview` (4321)
const PROTOTYPE_PORT = 4189;

export default defineConfig({
  testDir: 'tests/e2e',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'list',
  use: {
    baseURL: `http://localhost:${SITE_PORT}`,
    trace: 'on-first-retry',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'mobile-chrome', use: { ...devices['Pixel 7'] } },
    { name: 'mobile-safari', use: { ...devices['iPhone 14'] } },
  ],
  webServer: [
    {
      // O build roda antes (npm run test:e2e); aqui só o servidor, para que ele encerre junto.
      command: `npx astro preview --port ${SITE_PORT} --ignore-lock`,
      url: `http://localhost:${SITE_PORT}`,
      reuseExistingServer: !process.env.CI,
      timeout: 120_000,
    },
    {
      // Protótipo navegável usado como referência de comportamento da Home.
      command: `python3 -m http.server ${PROTOTYPE_PORT} --directory prototipo`,
      url: `http://localhost:${PROTOTYPE_PORT}`,
      reuseExistingServer: !process.env.CI,
    },
  ],
});
