import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const SERVICOS = ['Escrituração Fiscal', 'Abertura de Empresas', 'Assessoria Trabalhista'];

test.describe('Home: Header, Hero e Serviços', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/');
  });

  test('mostra a mensagem principal sem precisar rolar', async ({ page }) => {
    const titulo = page.getByRole('heading', { level: 1 });
    await expect(titulo).toHaveText('Sua empresa merece uma contabilidade que caminha junto.');
    await expect(titulo).toBeInViewport();
    await expect(page.getByRole('link', { name: 'Converse com um especialista' })).toBeInViewport();
  });

  test('a foto da Hero carrega de imediato, por ser o maior elemento da primeira dobra', async ({ page }) => {
    const foto = page.locator('.hero__media img');
    await expect(foto).toHaveAttribute('loading', 'eager');
    await expect(foto).toHaveAttribute('fetchpriority', 'high');
    await expect(foto).toHaveAttribute('alt', /Fabrício Werb/);
  });

  test('renderiza o SVG oficial transparente na proporção correta', async ({ page }) => {
    const logo = page.locator('.logo__marca');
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

  test('lista os três serviços em destaque, todos visíveis', async ({ page }) => {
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
    await expect(page.getByRole('heading', { level: 2, name: /Tudo o que sua/ })).toBeInViewport();
  });

  test('o link "Pular para o conteúdo" é o primeiro foco da página', async ({ page, browserName }) => {
    test.skip(browserName === 'webkit', 'No Safari, Tab só foca links com a opção do sistema ativada.');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Pular para o conteúdo' })).toBeFocused();
  });

  test('a foto dos serviços some do skeleton depois de carregar', async ({ page }) => {
    const foto = page.locator('.servicos__camada.midia').first();
    await page.locator('.servicos__foto').scrollIntoViewIfNeeded();
    await expect(foto).toHaveClass(/is-loaded/);
    await expect(foto.getByRole('img')).toHaveAttribute('loading', 'lazy');
  });

  test('traz endereço canônico, ícone e prévia para links compartilhados', async ({ page }) => {
    const head = page.locator('head');
    await expect(head.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://corintianors.com.br/',
    );
    await expect(head.locator('link[rel="icon"]')).toHaveAttribute('href', /\.svg$/);
    await expect(head.locator('meta[name="theme-color"]')).toHaveAttribute('content', '#1f4c6f');
    await expect(head.locator('meta[property="og:title"]')).toHaveAttribute('content', await page.title());
    await expect(head.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      /^https:\/\/corintianors\.com\.br\/_astro\/.+\.jpg$/,
    );
    await expect(head.locator('meta[name="twitter:card"]')).toHaveAttribute('content', 'summary_large_image');
  });

  test('um bloco ainda não revelado aparece na hora quando recebe o foco do teclado', async ({ page }) => {
    const painel = page.locator('.conversa__painel');
    await expect(painel).not.toHaveClass(/is-visible/);
    await page.getByRole('link', { name: 'Vamos conversar?' }).focus();
    await expect(painel).toHaveCSS('opacity', '1');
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

test.describe('Serviços: foto e barrinha acompanham a rolagem (desktop)', () => {
  test.beforeEach(async ({ page }, info) => {
    test.skip(Boolean(info.project.use.isMobile), 'No mobile, a lista e a foto seguem o fluxo da página.');
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto('/');
  });

  /** Rola até a fração do percurso dos serviços (0 a 1). */
  const rolarPara = async (page: import('@playwright/test').Page, fracao: number) => {
    await page.evaluate((f) => {
      const palco = document.querySelector<HTMLElement>('.servicos__palco');
      const fixo = document.querySelector<HTMLElement>('.servicos__fixo');
      if (!palco || !fixo) return;
      const topo = Number.parseFloat(getComputedStyle(fixo).top);
      const inicio = palco.getBoundingClientRect().top + scrollY - topo;
      scrollTo({ top: inicio + (palco.offsetHeight - fixo.offsetHeight) * f, behavior: 'instant' });
    }, fracao);
  };

  test('cada serviço em foco traz a sua foto e enche a sua barrinha', async ({ page }) => {
    const itens = page.locator('.servico');
    const camadas = page.locator('.servicos__camada');
    for (const [fracao, indice] of [
      [0.15, 0],
      [0.5, 1],
      [0.85, 2],
    ] as const) {
      await rolarPara(page, fracao);
      await expect(itens.nth(indice)).toHaveClass(/is-ativo/);
      await expect(camadas.nth(indice)).toHaveClass(/is-ativa/);
      await expect(camadas.nth(indice)).not.toHaveAttribute('aria-hidden');
      await expect(itens.nth(indice)).toHaveCSS('--preenchido', /0\.[1-9]/);
      for (const outro of [0, 1, 2].filter((i) => i !== indice)) {
        await expect(camadas.nth(outro)).toHaveAttribute('aria-hidden', '');
      }
    }
  });

  test('o selo, o título, o texto, a lista e a foto ficam na tela enquanto os serviços passam', async ({
    page,
  }) => {
    await page.setViewportSize({ width: 1440, height: 800 });
    await rolarPara(page, 0.1);
    const antes = await page.locator('.servicos__fixo').boundingBox();
    await rolarPara(page, 0.9);
    const depois = await page.locator('.servicos__fixo').boundingBox();
    expect(Math.abs((depois?.y ?? 0) - (antes?.y ?? 1))).toBeLessThan(2);
    for (const alvo of [
      '.servicos__eyebrow',
      '.servicos__titulo',
      '.servicos__intro',
      '.servicos__lista',
      '.servicos__foto',
    ]) {
      await expect(page.locator(alvo)).toBeInViewport({ ratio: 1 });
    }
  });

  test('o ícone do tópico em foco troca de cor junto com a barrinha', async ({ page }) => {
    const icones = page.locator('.servico__icone');
    await rolarPara(page, 0.5);
    await expect(icones.nth(1)).toHaveCSS('background-color', 'rgb(31, 76, 111)');
    await expect(icones.nth(0)).toHaveCSS('background-color', 'rgb(230, 242, 255)');
    await rolarPara(page, 0.85);
    await expect(icones.nth(2)).toHaveCSS('background-color', 'rgb(31, 76, 111)');
    await expect(icones.nth(1)).toHaveCSS('background-color', 'rgb(230, 242, 255)');
  });

  test('cada serviço tem a sua foto, com texto alternativo', async ({ page }) => {
    const fotos = page.locator('.servicos__camada img');
    await expect(fotos).toHaveCount(3);
    for (const nome of [/notebook/, /telefone/, /anotações/]) {
      await expect(
        page.locator('.servicos__foto').getByRole('img', { name: nome, includeHidden: true }),
      ).toHaveCount(1);
    }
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
    await page.getByRole('link', { name: 'Converse com um especialista' }).focus();
    await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  });

  test('o header acompanha o tema da seção embaixo dele', async ({ page }) => {
    const header = page.locator('.header');
    const logo = page.locator('.logo__marca');
    await expect(header).not.toHaveClass(/is-light/);
    const expectLogoColorToMatchHeader = async () => {
      await expect
        .poll(async () => {
          const [logoColor, headerColor] = await Promise.all([
            logo.evaluate((el) => getComputedStyle(el).backgroundColor),
            header.evaluate((el) => getComputedStyle(el).color),
          ]);
          return logoColor === headerColor;
        })
        .toBe(true);
    };
    await expectLogoColorToMatchHeader();

    await page.locator('#servicos').evaluate((el) => el.scrollIntoView({ behavior: 'instant' }));
    await expect(header).toHaveClass(/is-light/);
    await expect(header).toHaveClass(/is-solid/);
    await expectLogoColorToMatchHeader();
    const progresso = await page
      .locator('.header__progresso')
      .evaluate((el) => getComputedStyle(el).transform);
    expect(progresso).not.toBe('matrix(0, 0, 0, 1, 0, 0)');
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
    for (const nome of ['Início', 'Sobre nós', 'Serviços', 'Conteúdos de Valor']) {
      await expect(nav.getByRole('link', { name: nome })).toBeVisible();
    }
    await expect(page.getByRole('button', { name: 'Abrir menu' })).toBeHidden();
  });
});
