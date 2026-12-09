(() => {
  const root = document.documentElement;
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => [...c.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const span = (p, a, b) => clamp((p - a) / (b - a));
  const ease = (t) => t * t * (3 - 2 * t);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const desktop = matchMedia('(min-width: 900px)');
  const canHover = matchMedia('(hover: hover)');

  /* Palavras da frase da Hero */
  const body = $('#hero-body');
  const label = body.textContent;
  body.setAttribute('aria-label', label);
  body.innerHTML = label.split(' ')
    .map((w) => `<span class="w" aria-hidden="true">${w}</span>`).join(' ');
  const words = $$('.w', body);

  const hero = $('.hero');
  const media = $('.hero__media');
  const intro = $('.hero__intro');
  const sign = $('.hero__sign');
  const numbers = $('.numbers');
  const next = $('.hero__next');
  const header = $('#header');
  const bar = $('.scroll-progress');
  let maxScroll = 1;
  const heroLayers = [media, intro, sign, body, numbers, next];

  let pinned = false;
  let animate = false;
  let vh = innerHeight;
  let u = 1;
  let heroTop = 0;
  let heroRange = 1;
  let storyTop = 0;
  let lastLit = -1;
  let parallax = [];
  let themes = [];
  let progress = 0;

  const docTop = (el) => el.getBoundingClientRect().top + scrollY;

  function measure() {
    vh = innerHeight;
    u = Math.min(innerWidth / 1440, vh / 1000);
    heroTop = docTop(hero);
    heroRange = Math.max(1, hero.offsetHeight - vh);
    maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    storyTop = pinned ? 0 : docTop($('.hero__story'));
    themes = $$('[data-header]').map((el) => ({
      top: docTop(el), bottom: docTop(el) + el.offsetHeight, dark: el.dataset.header === 'dark',
    }));
    parallax = !animate ? [] : $$('[data-parallax]').map((el) => {
      const host = el.closest('[data-scroll-host]') || el.parentElement;
      return {
        el,
        top: docTop(host),
        h: host.offsetHeight,
        amt: Number(el.dataset.parallax),
        rot: Number(el.dataset.rotate || 0),
      };
    });
    render(current);
    updateHeader(scrollY);
  }

  function renderHero(p) {
    const split = ease(span(p, 0, 0.26));
    const grow = ease(span(p, 0.3, 1));

    // Imagem: recolhe para a direita e depois sobe devagar
    media.style.clipPath = `inset(0 0 0 ${split * 65.8}%)`;
    media.style.transform = `translate3d(0, ${-grow * vh * 0.56}px, 0)`;
    media.style.opacity = 1 - ease(span(p, 0.62, 1)) * 0.84;

    // Título e CTAs sobem e desaparecem
    const introY = split * -210 * u + grow * -250 * u;
    intro.style.transform = `translate3d(0, ${introY}px, 0)`;
    intro.style.opacity = 1 - ease(span(p, 0.42, 0.88));

    sign.style.opacity = next.style.opacity = 1 - ease(span(p, 0, 0.09));
    next.style.pointerEvents = p > 0.09 ? 'none' : '';

    // Frase: entra, acende palavra a palavra e cresce
    const inBody = ease(span(p, 0.15, 0.3));
    const bodyY = (1 - inBody) * 70 * u + grow * -372 * u;
    body.style.opacity = inBody;
    body.style.transform = `translate3d(0, ${bodyY}px, 0) scale(${1 + grow * 0.68})`;
    paintWords(span(p, 0.27, 0.78));

    // Números: entram e crescem junto
    const inNum = ease(span(p, 0.22, 0.38));
    const numY = (1 - inNum) * 70 * u + grow * -120 * u;
    numbers.style.opacity = inNum;
    numbers.style.transform = `translate3d(0, ${numY}px, 0) scale(${1 + grow * 0.7})`;
  }

  function paintWords(t) {
    const pos = t * words.length;
    const key = Math.round(pos * 24);
    if (key === lastLit) return;
    lastLit = key;
    words.forEach((w, i) => { w.style.opacity = 0.26 + clamp(pos - i) * 0.74; });
  }

  function render(y) {
    if (pinned) {
      progress = clamp((y - heroTop) / heroRange);
      renderHero(progress);
    } else if (animate) {
      paintWords(span(y + vh * 0.82 - storyTop, 0, vh * 0.6));
    }
    for (const p of parallax) {
      const rel = clamp(((y + vh / 2) - (p.top + p.h / 2)) / (vh / 2 + p.h / 2), -1, 1);
      const rot = p.rot ? ` rotate(${(rel + 1) * p.rot}deg)` : '';
      p.el.style.transform = `translate3d(0, ${rel * p.amt}px, 0)${rot}`;
    }
  }

  /* Header: acompanha o tema da seção que está embaixo dele */
  function updateHeader(y) {
    const probe = y + 40;
    const t = themes.find((s) => probe >= s.top && probe < s.bottom);
    if (t) header.classList.toggle('is-light', !t.dark);
    header.classList.toggle('is-solid', y > 24);
    bar.style.transform = `scaleX(${clamp(y / maxScroll)})`;
  }

  /* Suavização do progresso, sem interferir no scroll nativo */
  let current = scrollY;
  let raf = 0;
  let last = 0;
  function tick(now) {
    const dt = Math.min(48, now - last || 16);
    last = now;
    const target = scrollY;
    current += (target - current) * (1 - Math.exp(-dt / 120));
    if (Math.abs(target - current) < 0.15) current = target;
    render(current);
    raf = current === target ? 0 : requestAnimationFrame(tick);
    if (!raf) last = 0;
  }
  function onScroll() {
    updateHeader(scrollY);
    if (!animate) return;
    if (!raf) raf = requestAnimationFrame(tick);
  }

  function setMode() {
    animate = !reduced.matches;
    pinned = animate && desktop.matches;
    root.classList.toggle('hero-motion', pinned);
    if (!pinned) heroLayers.forEach((el) => el.removeAttribute('style'));
    if (!animate) {
      words.forEach((w) => w.removeAttribute('style'));
      $$('[data-parallax]').forEach((el) => el.removeAttribute('style'));
    }
    lastLit = -1;
    current = scrollY;
    measure();
    syncServices();
  }

  /* Foco por teclado em um CTA já oculto volta ao início da Hero */
  intro.addEventListener('focusin', () => {
    if (pinned && progress > 0.35) scrollTo({ top: heroTop, behavior: 'auto' });
  });

  /* Serviços: lista + painel no desktop, accordion no mobile */
  const items = $$('.svc__item');
  const svc = $('#svc');
  // Teclado (foco por Tab, ou Enter/Espaço, que geram click com detail 0) troca sem animação
  let fromPointer = false;
  svc.addEventListener('pointerdown', () => { fromPointer = true; });
  const instant = (on) => svc.classList.toggle('is-instant', on);
  function setActive(item, toggle) {
    const close = toggle && item.classList.contains('is-active');
    items.forEach((it) => {
      const on = it === item && !close;
      it.classList.toggle('is-active', on);
      $('.svc__btn', it).setAttribute('aria-expanded', String(on));
    });
  }
  function syncServices() {
    if (desktop.matches && !items.some((i) => i.classList.contains('is-active'))) setActive(items[0]);
  }
  items.forEach((item) => {
    const btn = $('.svc__btn', item);
    btn.addEventListener('click', (e) => { instant(e.detail === 0); setActive(item, !desktop.matches); });
    btn.addEventListener('focus', () => {
      if (!desktop.matches) return;
      instant(!fromPointer);
      fromPointer = false;
      setActive(item);
    });
    btn.addEventListener('pointerenter', () => {
      if (desktop.matches && canHover.matches) { instant(false); setActive(item); }
    });
  });

  /* Menu mobile */
  const menuBtn = $('#menu-btn');
  const nav = $('#nav');
  $$('.nav__list a, .nav__cta', nav).forEach((a, i) => a.style.setProperty('--i', i));
  function setMenu(open, viaKeyboard = false) {
    nav.classList.toggle('is-instant', viaKeyboard);
    nav.classList.toggle('is-open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuBtn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
    document.body.style.overflow = open ? 'hidden' : '';
  }
  menuBtn.addEventListener('click', (e) => setMenu(!nav.classList.contains('is-open'), e.detail === 0));
  nav.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false, e.detail === 0); });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && nav.classList.contains('is-open')) { setMenu(false, true); menuBtn.focus(); }
  });

  /* Links de páginas que ainda não fazem parte do protótipo */
  const toast = $('#toast');
  let toastTimer;
  document.addEventListener('click', (e) => {
    const a = e.target.closest('[data-proto]');
    if (!a) return;
    e.preventDefault();
    clearTimeout(toastTimer);
    toast.textContent = 'Esta página ainda não faz parte do protótipo.';
    toast.classList.remove('is-on', 'is-out');
    void toast.offsetWidth; // reinicia a barra de tempo
    toast.classList.add('is-on');
    toastTimer = setTimeout(() => {
      toast.classList.replace('is-on', 'is-out');
      toastTimer = setTimeout(() => toast.classList.remove('is-out'), 250);
    }, 2600);
  });

  /* Formulário: o envio é simulado e nada sai desta página.
     Para ver a mensagem de erro, abra o protótipo com ?erro=1 */
  const form = $('#form');
  const status = $('#form-status');
  const submit = $('.form__submit');
  const submitText = $('.btn__label', submit);
  const submitLabel = submitText.textContent;
  function showStatus(text, isError) {
    status.classList.remove('is-shown');
    status.classList.toggle('is-error', isError);
    status.textContent = text;
    void status.offsetWidth; // reinicia a animação de entrada
    status.classList.add('is-shown');
  }
  const messages = {
    nome: 'Informe seu nome.',
    telefone: 'Informe um telefone com DDD.',
    email: 'Informe um e-mail válido.',
    servico: 'Selecione uma opção.',
  };
  function validate(field) {
    const err = document.getElementById(`${field.id}-e`);
    if (!err) return true;
    const ok = field.checkValidity();
    err.textContent = ok ? '' : (messages[field.name] || '');
    if (ok) {
      field.removeAttribute('aria-invalid');
      field.removeAttribute('aria-describedby');
    } else {
      field.setAttribute('aria-invalid', 'true');
      field.setAttribute('aria-describedby', err.id);
    }
    return ok;
  }
  const fields = $$('input, select', form);
  fields.forEach((f) => f.addEventListener('blur', () => { if (f.hasAttribute('aria-invalid')) validate(f); }));
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    status.textContent = '';
    status.classList.remove('is-error', 'is-shown');
    const invalid = fields.filter((f) => !validate(f));
    if (invalid.length) { invalid[0].focus(); return; }
    submit.disabled = true;
    submit.classList.add('is-loading');
    submit.setAttribute('aria-busy', 'true');
    submitText.textContent = 'Enviando…';
    setTimeout(() => {
      submit.disabled = false;
      submit.classList.remove('is-loading');
      submit.removeAttribute('aria-busy');
      submitText.textContent = submitLabel;
      if (new URLSearchParams(location.search).has('erro')) {
        showStatus('Não foi possível enviar sua mensagem. Tente novamente ou entre em contato pelo WhatsApp.', true);
      } else {
        showStatus('Mensagem enviada! Agradecemos seu contato. Nossa equipe retornará assim que possível.', false);
        form.reset();
      }
    }, 1400);
  });

  /* Mídia sob demanda: skeleton enquanto carrega e entrada em foco ao terminar.
     No site real cada .ph será um <img loading="lazy" decoding="async"> e o
     estado muda no evento load. Aqui o tempo de rede é simulado.
     A foto da Hero fica de fora: ela é o LCP e carrega imediatamente. */
  const loaded = (el) => {
    el.dataset.state = 'loaded';
    el.removeAttribute('aria-busy');
    setTimeout(() => el.removeAttribute('data-state'), 800);
  };
  const lazy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      lazy.unobserve(en.target);
      setTimeout(() => loaded(en.target), 600 + Math.random() * 900);
    });
  }, { rootMargin: '200px 0px' });
  $$('.ph:not(.ph--hero)').forEach((el) => {
    el.dataset.state = 'loading';
    el.setAttribute('aria-busy', 'true');
    lazy.observe(el);
  });

  /* Revelações */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  $$('.reveal, .tile-in').forEach((el) => io.observe(el));

  /* Inicialização */
  addEventListener('scroll', onScroll, { passive: true });
  let resizeTimer;
  addEventListener('resize', () => { clearTimeout(resizeTimer); resizeTimer = setTimeout(measure, 120); });
  reduced.addEventListener('change', setMode);
  desktop.addEventListener('change', setMode);
  document.fonts?.ready.then(measure);
  addEventListener('load', measure);
  setMode();
})();
