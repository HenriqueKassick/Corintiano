import { expect, test } from '@playwright/test';

test.describe('Seções institucionais', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('Diferenciais mostra os três argumentos, cada um com a sua foto', async ({ page }) => {
    const secao = page.locator('#diferenciais');
    await expect(secao.getByRole('heading', { level: 2 })).toHaveText(
      'Experiência importa. Proximidade também.',
    );
    const passos = secao.locator('.mo-pc__step');
    await expect(passos).toHaveCount(3);
    for (const titulo of [
      'Mais de 50 anos de experiência',
      'Atendimento próximo',
      'Compromisso em cada detalhe',
    ]) {
      await expect(secao.getByRole('heading', { level: 3, name: titulo })).toHaveCount(1);
    }
    await expect(secao.getByRole('img', { name: /Celso e Neusa Werb, fundadores/ })).toHaveCount(1);
  });

  test('com movimento reduzido, os três diferenciais ficam visíveis sem rolagem fixa', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    const secao = page.locator('#diferenciais');
    await secao.scrollIntoViewIfNeeded();
    for (const titulo of await secao.locator('.mo-pc__step h3').all()) {
      await titulo.scrollIntoViewIfNeeded();
      await expect(titulo).toBeVisible();
    }
  });

  test('a frase sobre o escritório é lida inteira, com a história desde 1975', async ({ page }) => {
    const secao = page.locator('#historia');
    await expect(secao).toContainText('Desde 1975, a família Werb acompanha empresas de Sapiranga e região');
    await expect(secao).toContainText('20 anos');
  });

  test('Equipe apresenta Fabrício, Neusa e Celso, com a foto da família', async ({ page }) => {
    const secao = page.locator('#equipe');
    await secao.scrollIntoViewIfNeeded();
    for (const nome of ['Fabrício Werb', 'Neusa Werb', 'Celso Werb']) {
      await expect(secao.getByRole('heading', { level: 3, name: nome })).toBeVisible();
    }
    await expect(secao.getByRole('img', { name: /Celso, Fabrício e Neusa Werb/ })).toBeVisible();
  });

  test('o menu "Sobre nós" leva à seção sobre o escritório', async ({ page }, info) => {
    test.skip(Boolean(info.project.use.isMobile), 'No mobile o link fica no menu, testado em home.spec.ts.');
    await page.setViewportSize({ width: 1440, height: 900 });
    await page
      .getByRole('navigation', { name: 'Principal' })
      .getByRole('link', { name: 'Sobre nós' })
      .click();
    await expect(page).toHaveURL(/#historia$/);
    await expect(page.locator('#historia .mo-wh__text')).toBeInViewport();
  });

  for (const largura of [320, 390, 768, 1024, 1440]) {
    test(`nenhuma seção cria rolagem horizontal em ${largura}px`, async ({ page }) => {
      await page.setViewportSize({ width: largura, height: 900 });
      await page.reload();
      const larguras = await page.evaluate(() => [document.documentElement.scrollWidth, innerWidth]);
      expect(larguras[0]).toBeLessThanOrEqual(larguras[1]);
    });
  }
});
