import { expect, test } from '@playwright/test';

test.describe('Seções institucionais', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('o CTA intermediário leva ao contato e os canais usam o mesmo número', async ({ page }) => {
    const secao = page.locator('.conversa');
    await secao.scrollIntoViewIfNeeded();
    await expect(secao.getByRole('heading', { level: 2 })).toContainText('Queremos conhecer a sua.');
    await expect(secao.getByRole('link', { name: 'Vamos conversar?' })).toHaveAttribute('href', '#contato');
    await expect(secao.getByRole('link', { name: 'Falar pelo WhatsApp' })).toHaveAttribute(
      'href',
      'https://wa.me/5551930396414',
    );
    await expect(secao.getByRole('link', { name: /Ligar para/ })).toHaveAttribute(
      'href',
      'tel:+5551930396414',
    );
  });

  test('o Bento Grid dos diferenciais mostra os quatro argumentos', async ({ page }) => {
    const secao = page.locator('.diferenciais');
    await secao.scrollIntoViewIfNeeded();
    for (const titulo of [
      'Mais de 50 anos de experiência',
      'Atendimento próximo',
      'Compromisso em cada detalhe',
      'Pessoas que fazem a diferença',
    ]) {
      await expect(secao.getByRole('heading', { level: 3, name: titulo })).toBeVisible();
    }
  });

  test('o card de experiência traz a foto da família Werb e leva ao contato', async ({ page }) => {
    const card = page.locator('.bento__experiencia');
    const foto = card.getByRole('img', { name: /Celso, Fabrício e Neusa Werb/ });
    await expect(foto).toHaveAttribute('loading', 'lazy');
    await card.scrollIntoViewIfNeeded();
    await expect(card.locator('.midia')).toHaveClass(/is-loaded/);
    await expect(card.getByRole('link', { name: 'Fale com um especialista' })).toHaveAttribute(
      'href',
      '#contato',
    );
  });

  test('chat e rotina contábil são componentes visíveis, mas decorativos', async ({ page }) => {
    const secao = page.locator('.diferenciais');
    await secao.scrollIntoViewIfNeeded();
    const chat = secao.locator('[data-chat]');
    await expect(chat).toBeVisible();
    await expect(chat).toHaveAttribute('aria-hidden', 'true');
    await expect(chat.locator('[data-chat-mensagem]')).toHaveCount(2);
    const rotina = secao.locator('[data-rotina]');
    await expect(rotina).toBeVisible();
    await expect(rotina).toHaveAttribute('aria-hidden', 'true');
    await expect(rotina.locator('[data-rotina-item]')).toHaveCount(3);
  });

  test('a pilha de avatares mostra as seis fotos, decorativas enquanto não têm nome', async ({ page }) => {
    const avatares = page.locator('.bento__pessoas [data-avatares]');
    await avatares.scrollIntoViewIfNeeded();
    await expect(avatares).toBeVisible();
    await expect(avatares).toHaveAttribute('aria-hidden', 'true');
    await expect(avatares.locator('img')).toHaveCount(6);
  });

  test('a História mostra a foto dos fundadores, carregada sob demanda', async ({ page }) => {
    const secao = page.locator('#historia');
    await expect(secao.getByRole('heading', { level: 2 })).toHaveText(
      'O tempo passa. Nosso compromisso permanece.',
    );
    const foto = secao.getByRole('img', { name: /Celso e Neusa Werb/ });
    await expect(foto).toHaveAttribute('loading', 'lazy');
    await foto.scrollIntoViewIfNeeded();
    await expect(secao.locator('.midia')).toHaveClass(/is-loaded/);
  });

  test('Pessoas apresenta Fabrício, Neusa e Celso', async ({ page }) => {
    const secao = page.locator('.pessoas');
    await secao.scrollIntoViewIfNeeded();
    await expect(secao.getByRole('img', { name: /Retrato de Fabrício Werb/ })).toBeVisible();
    await expect(secao.getByRole('img', { name: /Retrato de Neusa Werb/ })).toBeVisible();
    await expect(
      secao.getByRole('img', { name: 'Espaço reservado para o retrato de Celso Werb' }),
    ).toBeVisible();
    await secao.getByRole('link', { name: 'Conheça nossa história' }).click();
    await expect(page).toHaveURL(/#historia$/);
  });

  test('o menu "Sobre nós" leva à História', async ({ page }, info) => {
    test.skip(Boolean(info.project.use.isMobile), 'No mobile o link fica no menu, testado em home.spec.ts.');
    await page.setViewportSize({ width: 1440, height: 900 });
    await page
      .getByRole('navigation', { name: 'Principal' })
      .getByRole('link', { name: 'Sobre nós' })
      .click();
    await expect(page).toHaveURL(/#historia$/);
    await expect(page.locator('#historia h2')).toBeInViewport();
  });
});

test.describe('Parallax', () => {
  test('as colunas de logos andam em sentidos opostos ao rolar', async ({ page }) => {
    await page.goto('/');
    const parede = page.locator('.parede');
    await parede.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    const deslocamento = (i: number) =>
      page
        .locator('.parede__coluna')
        .nth(i)
        .evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m42);
    // Espera a suavização assentar antes de medir.
    await page.waitForTimeout(800);
    const antes = [await deslocamento(0), await deslocamento(1)];
    await page.evaluate(() => window.scrollBy(0, 300));
    // A primeira coluna (amplitude negativa) sobe; a segunda desce.
    await expect.poll(() => deslocamento(0)).toBeLessThan(antes[0] - 20);
    await expect.poll(() => deslocamento(1)).toBeGreaterThan(antes[1] + 20);
  });

  test('com movimento reduzido, nada se desloca', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const parede = page.locator('.parede');
    await parede.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }));
    await page.evaluate(() => window.scrollBy(0, 300));
    await expect(page.locator('.parede__coluna').first()).toHaveCSS('transform', 'none');
    await expect(page.locator('.historia__ano')).toHaveCSS('transform', 'none');
  });
});
