import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const ENDPOINT = '**/api/contato';

async function fill(page: import('@playwright/test').Page) {
  await page.getByLabel('Nome completo').fill('Maria Teste');
  await page.getByLabel('Telefone / WhatsApp').fill('(51) 93039-6414');
  await page.getByLabel('E-mail', { exact: true }).fill('maria@exemplo.com.br');
  await page.getByLabel('Serviço de interesse').selectOption('Assessoria Contábil');
}

test.describe('Formulário de contato', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('mostra os erros e leva o foco ao primeiro campo inválido', async ({ page }) => {
    await page.getByRole('button', { name: 'Converse com um especialista' }).click();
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
    await page.getByRole('button', { name: 'Converse com um especialista' }).click();
    await expect(page.getByRole('status')).toHaveText(/Mensagem enviada!/);
    expect(body).toMatchObject({ nome: 'Maria Teste', servico: 'Assessoria Contábil' });
    await expect(page.getByLabel('Nome completo')).toHaveValue('');
  });

  test('avisa e mantém os dados quando o envio falha', async ({ page }) => {
    await page.route(ENDPOINT, (route) => route.fulfill({ status: 500 }));
    await fill(page);
    await page.getByRole('button', { name: 'Converse com um especialista' }).click();
    await expect(page.getByRole('status')).toHaveText(/Não foi possível enviar/);
    await expect(page.getByLabel('Nome completo')).toHaveValue('Maria Teste');
  });

  test('mostra o carregamento enquanto espera a resposta, sem perder o foco', async ({ page }) => {
    let release: () => void = () => {};
    const answered = new Promise<void>((done) => {
      release = done;
    });
    await page.route(ENDPOINT, async (route) => {
      await answered;
      await route.fulfill({ status: 200 });
    });
    await fill(page);
    const submit = page.locator('.form__submit');
    await submit.focus();
    await page.keyboard.press('Enter');
    await expect(submit).toHaveAttribute('aria-busy', 'true');
    await expect(submit).toHaveText('Enviando…');
    await expect(page.locator('.form__spinner')).toBeVisible();
    await expect(submit).toBeFocused();
    release();
    await expect(page.getByRole('status')).toHaveText(/Mensagem enviada!/);
    await expect(submit).not.toHaveAttribute('aria-busy');
    await expect(submit).toHaveText('Converse com um especialista');
    await expect(page.locator('.form__spinner')).toBeHidden();
  });

  test('ignora um segundo envio enquanto o primeiro está em andamento', async ({ page }) => {
    let calls = 0;
    await page.route(ENDPOINT, async (route) => {
      calls += 1;
      await new Promise((done) => setTimeout(done, 300));
      await route.fulfill({ status: 200 });
    });
    await fill(page);
    const submit = page.locator('.form__submit');
    await submit.click();
    await submit.click();
    await expect(page.getByRole('status')).toHaveText(/Mensagem enviada!/);
    expect(calls).toBe(1);
  });

  test('a mensagem anterior sai antes do novo resultado', async ({ page }) => {
    await page.route(ENDPOINT, (route) => route.fulfill({ status: 500 }));
    await fill(page);
    const submit = page.getByRole('button', { name: 'Converse com um especialista' });
    await submit.click();
    const status = page.getByRole('status');
    await expect(status).toHaveText(/Não foi possível enviar/);
    // A saída dura 200 ms: registra quando a classe aparece, em vez de tentar flagrá-la.
    await status.evaluate((el) => {
      const w = window as Window & { saiu?: boolean };
      w.saiu = false;
      new MutationObserver(() => {
        if (el.classList.contains('is-leaving')) w.saiu = true;
      }).observe(el, { attributes: true, attributeFilter: ['class'] });
    });
    await submit.click();
    await expect.poll(() => page.evaluate(() => (window as Window & { saiu?: boolean }).saiu)).toBe(true);
    await expect(status).toHaveText(/Não foi possível enviar/);
    await expect(status).not.toHaveClass(/is-leaving/);
  });

  test('com movimento reduzido, nada se move e o carregamento continua claro', async ({ browser }) => {
    const context = await browser.newContext({ reducedMotion: 'reduce' });
    const page = await context.newPage();
    let release: () => void = () => {};
    const answered = new Promise<void>((done) => {
      release = done;
    });
    await page.route(ENDPOINT, async (route) => {
      await answered;
      await route.fulfill({ status: 200 });
    });
    await page.goto('/');
    await fill(page);
    await page.getByRole('button', { name: 'Converse com um especialista' }).click();
    await expect(page.locator('.form__submit')).toHaveText('Enviando…');
    await expect(page.locator('.form__spinner')).toHaveCSS('animation-name', 'none');
    release();
    const status = page.getByRole('status');
    await expect(status).toHaveText(/Mensagem enviada!/);
    await expect(status).toHaveCSS('animation-name', 'none');
    await context.close();
  });

  test('não tem violações de acessibilidade detectáveis', async ({ page }) => {
    // A página inteira é coberta em home.spec.ts (com movimento reduzido, sem medir no meio de uma animação).
    const { violations } = await new AxeBuilder({ page })
      .include('#contato')
      .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
      .analyze();
    expect(violations).toEqual([]);
  });
});
