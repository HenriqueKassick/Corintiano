import { expect, test } from '@playwright/test';

test.describe('Seções institucionais', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('o CTA intermediário leva ao contato e ao WhatsApp oficial', async ({ page }) => {
    const secao = page.locator('.conversa');
    await secao.scrollIntoViewIfNeeded();
    await expect(secao.getByRole('heading', { level: 2 })).toContainText('Queremos conhecer a sua.');
    await expect(secao.getByRole('link', { name: 'Vamos conversar?' })).toHaveAttribute('href', '#contato');
    await expect(secao.getByRole('link', { name: 'Falar pelo WhatsApp' })).toHaveAttribute(
      'href',
      'https://wa.me/5551930396414',
    );
    await expect(secao.getByRole('img', { name: /conversa no WhatsApp/i })).toHaveAttribute(
      'loading',
      'lazy',
    );
  });

  test('o símbolo de fundo da Conversa fica atrás do conteúdo e não captura cliques', async ({ page }) => {
    const simbolo = page.locator('.conversa__simbolo');
    await expect(simbolo).toHaveAttribute('aria-hidden', 'true');
    await expect(simbolo).toHaveCSS('pointer-events', 'none');
    const botao = page.locator('.conversa').getByRole('link', { name: 'Vamos conversar?' });
    await botao.scrollIntoViewIfNeeded();
    await botao.click();
    await expect(page).toHaveURL(/#contato$/);
  });

  for (const largura of [375, 768, 1440]) {
    test(`a Conversa não cria rolagem horizontal em ${largura}px`, async ({ page }) => {
      await page.setViewportSize({ width: largura, height: 900 });
      await page.locator('.conversa').scrollIntoViewIfNeeded();
      const largo = await page.evaluate(() => document.documentElement.scrollWidth);
      expect(largo).toBeLessThanOrEqual(largura);
    });
  }

  test('no desktop, o celular sai pela borda de cima do painel e termina na de baixo', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.locator('.conversa').scrollIntoViewIfNeeded();
    // O painel entra com escala e deslocamento; mede só depois que a entrada termina.
    await expect(page.locator('.conversa__painel')).toHaveClass(/is-visible/);
    const medir = async () => {
      const painel = await page.locator('.conversa__painel').boundingBox();
      const celular = await page.locator('.conversa__celular').boundingBox();
      if (!painel || !celular) throw new Error('painel ou celular sem caixa');
      return {
        sobe: celular.y < painel.y,
        diferencaBase: Math.round(Math.abs(celular.y + celular.height - (painel.y + painel.height))),
      };
    };
    await expect.poll(medir).toEqual({ sobe: true, diferencaBase: 0 });
  });

  test('o card "Compromisso" não tem o traço acima do título', async ({ page }) => {
    await expect(page.locator('.bento__compromisso .compromisso__traco')).toHaveCount(0);
  });

  test('a parede de clientes mostra logos ilustrativos, descritos como tal', async ({ page }) => {
    const parede = page.getByRole('img', { name: 'Logos ilustrativos de empresas clientes' });
    await expect(parede).toBeVisible();
    await expect(parede.locator('.logo-exemplo')).toHaveCount(8);
  });

  test('no desktop, a introdução de Clientes fica centralizada na altura da tela', async ({ page }, info) => {
    test.skip(Boolean(info.project.use.isMobile), 'No mobile, a introdução segue o fluxo da página.');
    await page.setViewportSize({ width: 1440, height: 900 });
    // Rola até o meio da parede de logos, onde a introdução já está presa.
    await page.evaluate(() => {
      const parede = document.querySelector<HTMLElement>('.parede');
      if (!parede) return;
      const r = parede.getBoundingClientRect();
      scrollTo({ top: scrollY + r.top + r.height / 2 - innerHeight / 2, behavior: 'instant' });
    });
    const centroUtil = 96 + (900 - 96) / 2;
    await expect
      .poll(async () => {
        const intro = await page.locator('.clientes__intro').boundingBox();
        return intro ? Math.round(Math.abs(intro.y + intro.height / 2 - centroUtil)) : 999;
      })
      .toBeLessThan(4);
  });

  test('o contato tem foto de fundo decorativa sob o degradê', async ({ page }) => {
    const fundo = page.locator('.contato__fundo');
    await expect(fundo).toHaveAttribute('aria-hidden', 'true');
    await expect(fundo.locator('img')).toHaveAttribute('loading', 'lazy');
    await expect(fundo.locator('img')).toHaveAttribute('alt', '');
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

  test('os cards do bento animam ao entrar e terminam no estado final', async ({ page }) => {
    const enviada = page.locator('.balao--enviada');
    const ultimoCheck = page.locator('[data-rotina-item]:last-child .rotina-item__preenchimento');
    // Antes de o card entrar na tela, a conversa ainda não começou.
    await expect(enviada).toHaveCSS('opacity', '0');
    await page.locator('.bento__atendimento').scrollIntoViewIfNeeded();
    await page.locator('.bento__compromisso').scrollIntoViewIfNeeded();
    await expect(enviada).toHaveCSS('opacity', '1', { timeout: 8000 });
    await expect(ultimoCheck).toHaveCSS('transform', 'matrix(1, 0, 0, 1, 0, 0)', { timeout: 8000 });
    await expect(page.locator('[data-chat-digitando]')).toHaveCSS('opacity', '0');
  });

  test('depois de uma pausa no estado final, a sequência recomeça sozinha', async ({ page }) => {
    test.slow();
    const chat = page.locator('.atendimento__chat');
    await page.locator('.bento__atendimento').scrollIntoViewIfNeeded();
    await expect(page.locator('.balao--enviada')).toHaveCSS('opacity', '1', { timeout: 8000 });
    await expect(chat).not.toHaveAttribute('data-ciclo');
    // Fim da sequência (~4 s) + pausa de 4,5 s: o chat recomeça e a mensagem enviada some de novo.
    await expect(chat).toHaveAttribute('data-ciclo', '1', { timeout: 15000 });
    await expect(page.locator('.balao--enviada')).toHaveCSS('opacity', '0');
    await expect(page.locator('.balao--enviada')).toHaveCSS('opacity', '1', { timeout: 8000 });
  });

  test('com movimento reduzido, a sequência não recomeça', async ({ page }) => {
    test.slow();
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    await page.locator('.bento__atendimento').scrollIntoViewIfNeeded();
    await page.waitForTimeout(10000);
    await expect(page.locator('.atendimento__chat')).not.toHaveAttribute('data-ciclo');
    await expect(page.locator('.balao--enviada')).toHaveCSS('opacity', '1');
  });

  test('com movimento reduzido, chat, rotina e avatares aparecem já no estado final', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    await expect(page.locator('.balao--enviada')).toHaveCSS('opacity', '1');
    await expect(page.locator('[data-chat-lida]')).toHaveCSS('opacity', '1');
    await expect(page.locator('[data-chat-digitando]')).toHaveCSS('opacity', '0');
    await expect(page.locator('.rotina-item__preenchimento').first()).toHaveCSS('transform', 'none');
    await expect(page.locator('.status-selo')).toHaveCSS('opacity', '1');
    await expect(page.locator('.avatares__item').last()).toHaveCSS('opacity', '1');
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
