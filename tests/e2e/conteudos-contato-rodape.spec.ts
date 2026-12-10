import { expect, test } from '@playwright/test';

const TELEFONE = '(51) 93039-6414';

test.describe('Conteúdos, Contato e Footer', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('Conteúdos mostra três artigos, cada um um link com título e foto descrita', async ({ page }) => {
    const secao = page.locator('#conteudos');
    await secao.scrollIntoViewIfNeeded();
    const cartoes = secao.locator('a.tile');
    await expect(cartoes).toHaveCount(3);
    for (const cartao of await cartoes.all()) {
      await expect(cartao.getByRole('heading', { level: 3 })).toBeVisible();
      await expect(cartao.getByRole('img')).toHaveAttribute('alt', /\S/);
    }
  });

  test('o botão do header leva ao formulário de contato', async ({ page }, info) => {
    test.skip(Boolean(info.project.use.isMobile), 'No mobile o botão fica na barra de ação.');
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.getByRole('banner').getByRole('link', { name: 'Converse com um especialista' }).click();
    await expect(page).toHaveURL(/#contato$/);
    await expect(page.getByRole('heading', { name: 'Vamos conversar sobre sua empresa?' })).toBeVisible();
    await expect(page.getByLabel('Nome completo')).toBeVisible();
  });

  test('no celular, a barra de ação aparece depois da Hero e leva ao contato', async ({ page }, info) => {
    test.skip(!info.project.use.isMobile, 'A barra de ação é só do celular.');
    const barra = page.getByRole('navigation', { name: 'Ação rápida' });
    await page.locator('#servicos').scrollIntoViewIfNeeded();
    const botao = barra.getByRole('link', { name: 'Converse com um especialista' });
    await expect(botao).toBeVisible();
    await botao.click();
    await expect(page).toHaveURL(/#contato$/);
  });

  test('o contato traz telefone, e-mail e endereço reais do escritório (NAP)', async ({ page }) => {
    const contato = page.locator('#contato');
    await expect(contato.getByRole('link', { name: TELEFONE })).toHaveAttribute(
      'href',
      'https://wa.me/5551930396414',
    );
    await expect(contato.getByRole('link', { name: 'contato@escritoriocorintiano.com.br' })).toHaveAttribute(
      'href',
      'mailto:contato@escritoriocorintiano.com.br',
    );
    await expect(contato).toContainText('Rua Piratini, 49, Sala 02, Centro, Sapiranga/RS');
    await expect(page.getByRole('contentinfo')).toContainText('Rua Piratini, 49, Sala 02, Centro');
  });

  test('o rodapé traz navegação, horário e os créditos das fotos', async ({ page }) => {
    const rodape = page.getByRole('contentinfo');
    await rodape.scrollIntoViewIfNeeded();
    const nav = rodape.getByRole('navigation', { name: 'Rodapé' });
    for (const nome of ['Serviços', 'Sobre nós', 'Equipe', 'Conteúdos', 'Contato']) {
      await expect(nav.getByRole('link', { name: nome, exact: true })).toBeVisible();
    }
    await expect(rodape).toContainText('Segunda a sexta');
    await expect(rodape).toContainText(`© ${new Date().getFullYear()} Escritório Corintiano`);
    await expect(rodape.getByRole('link', { name: /Fotos provisórias/ })).toHaveAttribute(
      'href',
      '/creditos/',
    );
  });

  test('a página de créditos lista as fotos provisórias com autor e licença', async ({ page }) => {
    await page.goto('/creditos/');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText('Créditos das fotos');
    await expect(page.locator('main li')).toHaveCount(8);
  });

  test('o formulário avisa sobre a política de privacidade', async ({ page }) => {
    await expect(page.locator('.form__privacidade')).toContainText('Política de Privacidade');
  });
});
