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
    await expect(titulo).toHaveText('Sua empresa merece uma contabilidade que caminha junto.');
    await expect(titulo).toBeInViewport();
    await expect(
      page.locator('.hero').getByRole('link', { name: 'Converse com um especialista' }),
    ).toBeInViewport();
  });

  test('a foto da Hero carrega de imediato, por ser o maior elemento da primeira dobra', async ({ page }) => {
    const foto = page.locator('.hero__media img');
    await expect(foto).toHaveAttribute('loading', 'eager');
    await expect(foto).toHaveAttribute('fetchpriority', 'high');
    await expect(foto).toHaveAttribute('alt', /Fabrício Werb/);
  });

  test('renderiza o SVG oficial transparente na proporção correta', async ({ page }) => {
    const logo = page.getByRole('banner').locator('.logo-corintiano');
    const logoAsset = await logo.evaluate((el) => {
      const style = getComputedStyle(el);
      const source = style.maskImage.match(/^url\(["']?(.*?)["']?\)$/)?.[1];
      const { width, height } = el.getBoundingClientRect();

      if (!source) throw new Error('A máscara do logo oficial não foi configurada');
      return { source, aspectRatio: width / height };
    });

    expect(logoAsset.source).toContain('logo-corintiano');
    // Caminhos com espaço (pasta "Site Corintiano" no `astro dev`) só funcionam com a URL entre aspas.
    await expect(logo).toHaveAttribute('style', /url\("[^"]+"\)/);
    expect(logoAsset.aspectRatio).toBeCloseTo(454 / 99, 2);

    const alpha = await page.evaluate(async (source) => {
      const image = new Image();
      image.src = source;
      await image.decode();

      const canvas = document.createElement('canvas');
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext('2d');
      if (!context) throw new Error('Não foi possível verificar a transparência do logo');
      context.drawImage(image, 0, 0);

      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      let transparent = 0;
      let painted = 0;
      for (let index = 3; index < pixels.length; index += 4) {
        if (pixels[index] === 0) transparent += 1;
        else painted += 1;
      }
      return { transparent, painted };
    }, logoAsset.source);

    expect(alpha.transparent).toBeGreaterThan(0);
    expect(alpha.painted).toBeGreaterThan(0);
  });

  test('a frase institucional é lida inteira por leitores de tela', async ({ page }) => {
    await expect(page.locator('.hero__frase')).toContainText(
      'Há mais de 50 anos, oferecemos soluções contábeis, fiscais e trabalhistas para empresas de Sapiranga e região, com experiência e atendimento próximo.',
    );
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

  test('o CTA secundário do Hero leva aos serviços', async ({ page }) => {
    await page.getByRole('link', { name: 'Conheça nossos serviços' }).click();
    await expect(page).toHaveURL(/#servicos$/);
    await expect(page.getByRole('heading', { level: 2, name: /Serviços contábeis/ })).toBeInViewport();
  });

  test('o link "Pular para o conteúdo" é o primeiro foco da página', async ({ page, browserName }) => {
    test.skip(browserName === 'webkit', 'No Safari, Tab só foca links com a opção do sistema ativada.');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Pular para o conteúdo' })).toBeFocused();
  });

  test('traz endereço canônico, ícone e prévia para links compartilhados', async ({ page }) => {
    const head = page.locator('head');
    await expect(head.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://corintianors.com.br/',
    );
    await expect(head.locator('link[rel="icon"]')).toHaveAttribute('href', /\.svg$/);
    await expect(head.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#ffffff');
    await expect(head.locator('meta[property="og:title"]')).toHaveAttribute('content', await page.title());
    await expect(head.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      /^https:\/\/corintianors\.com\.br\/_astro\/.+\.jpg$/,
    );
    await expect(head.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
  });
});

test.describe('Acessibilidade', () => {
  // O contexto já nasce com movimento reduzido: os momentos de rolagem e a Hero mostram o estado final.
  test.use({ reducedMotion: 'reduce' });

  test('não tem violações de acessibilidade (axe)', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('html')).not.toHaveClass(/hero-motion/);
    await page.evaluate(() => document.fonts.ready);
    const result = await new AxeBuilder({ page })
      .include('header')
      .include('#top')
      .include('footer')
      .withTags(['wcag2a', 'wcag2aa', 'wcag22aa'])
      .analyze();
    expect(result.violations).toEqual([]);
  });
});

test.describe('Serviços: lista e foto (peek-list)', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
    await page.locator('#servicos').scrollIntoViewIfNeeded();
  });

  test('cada serviço tem a sua foto, com texto alternativo, e só a primeira aparece de início', async ({
    page,
  }) => {
    const fotos = page.locator('#servicos [data-peek-for]');
    await expect(fotos).toHaveCount(SERVICOS.length);
    for (const foto of await fotos.all()) await expect(foto).toHaveAttribute('alt', /\S/);
    await expect(fotos.first()).toBeVisible();
    await expect(page.locator('#servicos [data-peek-for]:not([hidden])')).toHaveCount(1);
  });

  test('o foco do teclado em um serviço troca a foto', async ({ page }) => {
    await page.locator('[data-peek-to="folha-de-pagamento"]').focus();
    await expect(page.locator('[data-peek-for="folha-de-pagamento"]')).toBeVisible();
    await expect(page.locator('[data-peek-for="escrituracao-fiscal"]')).toBeHidden();
  });
});

test.describe('Menu mobile', () => {
  test.beforeEach(async ({ page }, info) => {
    test.skip(!info.project.use.isMobile, 'O menu com botão só existe em telas pequenas.');
    await page.goto('/');
  });

  test('abre, mostra os links e fecha com Escape devolvendo o foco', async ({ page }) => {
    const botao = page.getByRole('button', { name: 'Menu' });
    await botao.click();
    await expect(botao).toHaveAttribute('aria-expanded', 'true');
    const nav = page.getByRole('navigation', { name: 'Principal' });
    await expect(nav.getByRole('link', { name: 'Sobre nós' })).toBeVisible();
    await expect(
      page.getByRole('banner').getByRole('link', { name: 'Converse com um especialista' }),
    ).toBeVisible();

    await page.keyboard.press('Escape');
    await expect(botao).toHaveAttribute('aria-expanded', 'false');
    await expect(botao).toBeFocused();
    await expect(nav.getByRole('link', { name: 'Sobre nós' })).toBeHidden();
  });

  test('fecha ao escolher um link', async ({ page }) => {
    const botao = page.getByRole('button', { name: 'Menu' });
    await botao.click();
    await page
      .getByRole('navigation', { name: 'Principal' })
      .getByRole('link', { name: 'Sobre nós' })
      .click();
    await expect(botao).toHaveAttribute('aria-expanded', 'false');
    await expect(page).toHaveURL(/#historia$/);
  });
});

test.describe('Hero em dois tempos (desktop)', () => {
  test.beforeEach(async ({ page }, info) => {
    test.skip(Boolean(info.project.use.isMobile), 'A coreografia completa é só no desktop.');
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
  });

  test('ao rolar, a foto recolhe e a frase acende palavra a palavra', async ({ page }) => {
    await expect(page.locator('html')).toHaveClass(/hero-motion/);
    const frase = page.locator('.hero__frase');
    await expect(frase).toHaveCSS('opacity', '0');

    const trecho = await page.evaluate(
      () => (document.querySelector<HTMLElement>('.hero')?.offsetHeight ?? 0) - innerHeight,
    );
    await page.evaluate((y) => window.scrollTo(0, y), trecho);
    await expect(frase).toHaveCSS('opacity', '1');
    await expect(page.locator('.hero__media')).toHaveCSS('clip-path', /inset\(0px 0px 0px 65\.8\d*%\)/);
    await expect(page.locator('.hero__frase .w').last()).toHaveCSS('opacity', '1');
    await expect(page.locator('.hero__intro')).toHaveCSS('opacity', '0');
  });

  test('o foco por teclado em um botão escondido volta ao início da Hero', async ({ page }) => {
    const trecho = await page.evaluate(
      () => (document.querySelector<HTMLElement>('.hero')?.offsetHeight ?? 0) - innerHeight,
    );
    await page.evaluate((y) => window.scrollTo(0, y), trecho);
    // Espera a rolagem suavizada assentar, com os botões já escondidos.
    await expect(page.locator('.hero__intro')).toHaveCSS('opacity', '0');
    await page.locator('.hero').getByRole('link', { name: 'Converse com um especialista' }).focus();
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  });

  test('com movimento reduzido, não há coreografia nem conteúdo escondido', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.reload();
    await expect(page.locator('html')).not.toHaveClass(/hero-motion/);
    await expect(page.locator('.hero__frase')).toHaveCSS('opacity', '1');
    await expect(page.locator('.hero__frase .w').first()).toHaveCSS('opacity', '1');
  });
});

test.describe('Navegação no desktop', () => {
  test('links e botão de contato ficam visíveis sem abrir menu', async ({ page }, info) => {
    test.skip(Boolean(info.project.use.isMobile), 'No mobile os links ficam no menu.');
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    const nav = page.getByRole('navigation', { name: 'Principal' });
    for (const nome of ['Serviços', 'Sobre nós', 'Equipe', 'Conteúdos']) {
      await expect(nav.getByRole('link', { name: nome, exact: true })).toBeVisible();
    }
    await expect(
      page.getByRole('banner').getByRole('link', { name: 'Converse com um especialista' }),
    ).toBeVisible();
    await expect(page.getByRole('button', { name: 'Menu' })).toBeHidden();
  });

  test('Serviços abre o painel com os seis serviços ao passar o mouse', async ({ page }, info) => {
    test.skip(Boolean(info.project.use.isMobile), 'No mobile o painel fica dentro do menu.');
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
    await page.getByRole('navigation', { name: 'Principal' }).getByRole('link', { name: 'Serviços' }).hover();
    const painel = page.locator('.nav__menu');
    await expect(painel).toBeVisible();
    for (const nome of SERVICOS)
      await expect(painel.getByRole('link', { name: new RegExp(nome) })).toBeVisible();
  });
});
