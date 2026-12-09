import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const ENDPOINT = '**/api/contato';

async function fill(page: import('@playwright/test').Page) {
  await page.getByLabel('Nome completo').fill('Maria Teste');
  await page.getByLabel('Telefone / WhatsApp').fill('(51) 93039-6414');
  await page.getByLabel('E-mail').fill('maria@exemplo.com.br');
  await page.getByLabel('Serviço de interesse').selectOption('Assessoria Contábil');
}

test.describe('Formulário de contato', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('mostra os erros e leva o foco ao primeiro campo inválido', async ({ page }) => {
    await page.getByRole('button', { name: 'Enviar mensagem' }).click();
    await expect(page.getByText('Informe seu nome.')).toBeVisible();
    await expect(page.getByText('Informe um telefone com DDD.')).toBeVisible();
    await expect(page.getByLabel('Nome completo')).toBeFocused();
    await expect(page.getByLabel('Nome completo')).toHaveAttribute('aria-invalid', 'true');
  });

  test('confirma o envio quando o servidor aceita', async ({ page }) => {
    let body: unknown;
    await page.route(ENDPOINT, async (route) => {
      body = route.request().postDataJSON();
      await route.fulfill({ status: 200 });
    });
    await fill(page);
    await page.getByRole('button', { name: 'Enviar mensagem' }).click();
    await expect(page.getByRole('status')).toHaveText(/Mensagem enviada!/);
    expect(body).toMatchObject({ nome: 'Maria Teste', servico: 'Assessoria Contábil' });
    await expect(page.getByLabel('Nome completo')).toHaveValue('');
  });

  test('avisa e mantém os dados quando o envio falha', async ({ page }) => {
    await page.route(ENDPOINT, (route) => route.fulfill({ status: 500 }));
    await fill(page);
    await page.getByRole('button', { name: 'Enviar mensagem' }).click();
    await expect(page.getByRole('status')).toHaveText(/Não foi possível enviar/);
    await expect(page.getByLabel('Nome completo')).toHaveValue('Maria Teste');
  });

  test('não tem violações de acessibilidade detectáveis', async ({ page }) => {
    const { violations } = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
      .analyze();
    expect(violations).toEqual([]);
  });
});
