import { expect, test } from '@playwright/test';

const TELEFONE = '(51) 93039-6414';

test.describe('Conteúdos, Contato e Footer', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('Conteúdos mostra três artigos com links descritivos', async ({ page }) => {
    const secao = page.locator('#conteudos');
    await secao.scrollIntoViewIfNeeded();
    await expect(secao.getByRole('article')).toHaveCount(3);
    await expect(secao.getByRole('link', { name: /^Ler artigo: / })).toHaveCount(3);
    await expect(secao.getByRole('link', { name: 'Ver todos os conteúdos' })).toBeVisible();
  });

  test('o botão do header leva ao formulário de contato', async ({ page }, info) => {
    test.skip(Boolean(info.project.use.isMobile), 'No mobile o botão fica no menu.');
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.getByRole('banner').getByRole('link', { name: 'Fale com um especialista' }).click();
    await expect(page).toHaveURL(/#contato$/);
    await expect(
      page.getByRole('heading', { name: 'Vamos conversar sobre o futuro da sua empresa?' }),
    ).toBeVisible();
    await expect(page.getByLabel('Nome completo')).toBeVisible();
  });

  test('o telefone é o mesmo no contato, no CTA e no rodapé (NAP)', async ({ page }) => {
    const contato = page.locator('#contato');
    await expect(contato.getByRole('link', { name: TELEFONE })).toHaveAttribute('href', 'tel:+5551930396414');
    await expect(page.getByRole('contentinfo').getByRole('link', { name: TELEFONE })).toHaveAttribute(
      'href',
      'tel:+5551930396414',
    );
    await expect(
      page.locator('.conversa').getByRole('link', { name: 'Falar pelo WhatsApp' }),
    ).toHaveAttribute('href', 'https://wa.me/5551930396414');
    await expect(contato).toContainText('Sapiranga, RS | CEP 93800-054');
  });

  test('o rodapé traz navegação, contatos e CNPJ', async ({ page }) => {
    const rodape = page.getByRole('contentinfo');
    await rodape.scrollIntoViewIfNeeded();
    const nav = rodape.getByRole('navigation', { name: 'Rodapé' });
    for (const nome of ['Início', 'Sobre nós', 'Serviços', 'Conteúdos de Valor', 'Contato']) {
      await expect(nav.getByRole('link', { name: nome })).toBeVisible();
    }
    await expect(rodape).toContainText('CNPJ: 05.999.745/0001-20');
    await expect(rodape).toContainText(`© ${new Date().getFullYear()} Escritório Corintiano`);
    await expect(rodape.getByRole('img', { name: 'Escritório Corintiano' })).toBeVisible();
  });

  test('o formulário avisa sobre a política de privacidade', async ({ page }) => {
    await expect(page.locator('.form__privacidade')).toContainText('em nossa Política de Privacidade.');
  });
});
