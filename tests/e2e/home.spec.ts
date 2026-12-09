import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const SERVICOS = [
  'Escrituração Fiscal',
  'Abertura de Empresas',
  'Assessoria Trabalhista',
  'Folha de Pagamento',
  'Assessoria Contábil',
  'Serviços Societários',
];

test.describe('Home: Header, Hero e Serviços', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('mostra a mensagem principal sem precisar rolar', async ({ page }) => {
    const titulo = page.getByRole('heading', { level: 1 });
    await expect(titulo).toContainText('Há mais de 50 anos');
    await expect(titulo).toBeInViewport();
  });

  test('lista os seis serviços, todos visíveis', async ({ page }) => {
    const secao = page.locator('#servicos');
    await secao.scrollIntoViewIfNeeded();
    const itens = secao.getByRole('listitem');
    await expect(itens).toHaveCount(SERVICOS.length);
    for (const nome of SERVICOS) {
      const titulo = secao.getByRole('heading', { level: 3, name: nome });
      await titulo.scrollIntoViewIfNeeded();
      await expect(titulo).toBeVisible();
    }
  });

  test('a seta do Hero leva aos serviços', async ({ page }) => {
    await page.getByRole('link', { name: 'Ir para os serviços' }).click();
    await expect(page).toHaveURL(/#servicos$/);
    await expect(page.getByRole('heading', { level: 2, name: /Tudo o que sua/ })).toBeInViewport();
  });

  test('o link "Pular para o conteúdo" é o primeiro foco da página', async ({ page, browserName }) => {
    test.skip(browserName === 'webkit', 'No Safari, Tab só foca links com a opção do sistema ativada.');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Pular para o conteúdo' })).toBeFocused();
  });

  test('a foto dos serviços some do skeleton depois de carregar', async ({ page }) => {
    const foto = page.locator('.servicos__foto');
    await foto.scrollIntoViewIfNeeded();
    await expect(foto).toHaveClass(/is-loaded/);
    await expect(foto.getByRole('img')).toHaveAttribute('loading', 'lazy');
  });

  test('não tem violações de acessibilidade (axe)', async ({ page }) => {
    // O conteúdo com entrada animada é revelado antes da análise de contraste.
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    const result = await new AxeBuilder({ page })
      .include('header')
      .include('#conteudo')
      .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
      .analyze();
    expect(result.violations).toEqual([]);
  });

  test('com movimento reduzido, o conteúdo aparece sem esperar a rolagem', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    const ultimo = page.locator('.servico').last();
    await expect(ultimo).toHaveCSS('opacity', '1');
  });
});

test.describe('Menu mobile', () => {
  test.beforeEach(async ({ page }, info) => {
    test.skip(!info.project.use.isMobile, 'O menu com botão só existe em telas pequenas.');
    await page.goto('/');
  });

  test('abre, mostra os links e fecha com Escape devolvendo o foco', async ({ page }) => {
    const botao = page.getByRole('button', { name: 'Abrir menu' });
    await botao.click();
    await expect(page.getByRole('button', { name: 'Fechar menu' })).toHaveAttribute('aria-expanded', 'true');
    const nav = page.getByRole('navigation', { name: 'Principal' });
    await expect(nav.getByRole('link', { name: 'Início' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Fale com um especialista' })).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(botao).toHaveAttribute('aria-expanded', 'false');
    await expect(botao).toBeFocused();
    await expect(nav.getByRole('link', { name: 'Início' })).toBeHidden();
  });

  test('fecha ao escolher um link', async ({ page }) => {
    await page.getByRole('button', { name: 'Abrir menu' }).click();
    await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Serviços' }).click();
    await expect(page.getByRole('button', { name: 'Abrir menu' })).toHaveAttribute('aria-expanded', 'false');
    await expect(page).toHaveURL(/#servicos$/);
  });
});

test.describe('Navegação no desktop', () => {
  test('links e botão de contato ficam visíveis sem abrir menu', async ({ page }, info) => {
    test.skip(Boolean(info.project.use.isMobile), 'No mobile os links ficam no menu.');
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Principal' });
    for (const nome of ['Início', 'Sobre nós', 'Serviços', 'Conteúdos de Valor']) {
      await expect(nav.getByRole('link', { name: nome })).toBeVisible();
    }
    await expect(page.getByRole('button', { name: 'Abrir menu' })).toBeHidden();
  });
});
