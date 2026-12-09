import { expect, test } from '@playwright/test';

const PROTOTYPE_URL = 'http://localhost:4189/';

// Garante que o comportamento de referência do protótipo continua funcionando.
test.describe('Protótipo da Home', () => {
  test('Serviços: um painel aberto por vez, por clique', async ({ page }) => {
    await page.goto(PROTOTYPE_URL);
    const second = page.getByRole('button', { name: /Abertura de Empresas/ });
    await second.click();
    await expect(second).toHaveAttribute('aria-expanded', 'true');
    const expanded = page.locator('.svc__btn[aria-expanded="true"]');
    await expect(expanded).toHaveCount(1);
  });

  test('menu mobile abre, fecha com Esc e devolve o foco', async ({ page, isMobile }) => {
    test.skip(!isMobile, 'O menu em tela cheia só existe no mobile.');
    await page.goto(PROTOTYPE_URL);
    const button = page.getByRole('button', { name: 'Abrir menu' });
    await button.click();
    await expect(page.getByRole('navigation', { name: 'Principal' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('button', { name: 'Abrir menu' })).toBeFocused();
  });

  test('com movimento reduzido, o conteúdo aparece sem animação', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(PROTOTYPE_URL);
    await expect(page.locator('html')).not.toHaveClass(/hero-motion/);
    await expect(page.locator('.services .reveal').first()).toHaveCSS('opacity', '1');
    await context.close();
  });
});
