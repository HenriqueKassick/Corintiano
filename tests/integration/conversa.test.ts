// Chamada comercial "Cada empresa tem uma história" (Issue #27), renderizada no servidor e lida com o happy-dom.
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { Window } from 'happy-dom';
import { beforeAll, describe, expect, it } from 'vitest';
import ConversaSection from '../../src/components/ConversaSection.astro';

let doc: Document;

beforeAll(async () => {
  const container = await AstroContainer.create();
  const window = new Window();
  window.document.body.innerHTML = await container.renderToString(ConversaSection);
  doc = window.document as unknown as Document;
});

describe('Chamada comercial Conversa', () => {
  it('o título destaca a segunda frase em negrito', () => {
    const titulo = doc.querySelector('h2#conversa-titulo');
    expect(titulo?.textContent?.replace(/\s+/g, ' ').trim()).toBe(
      'Cada empresa tem uma história. Queremos conhecer a sua.',
    );
    expect(titulo?.querySelector('strong')?.textContent).toBe('Queremos conhecer a sua');
  });

  it('o botão principal leva ao formulário e o secundário abre o WhatsApp oficial', () => {
    const links = [...doc.querySelectorAll<HTMLAnchorElement>('.conversa__acoes a')];
    expect(links.map((a) => [a.textContent?.trim(), a.getAttribute('href')])).toEqual([
      ['Vamos conversar?', '#contato'],
      ['Falar pelo WhatsApp', 'https://wa.me/5551930396414'],
    ]);
  });

  it('o celular é uma imagem otimizada, sob demanda, com skeleton e texto alternativo', () => {
    const quadro = doc.querySelector('.conversa__celular');
    expect(quadro?.classList.contains('midia')).toBe(true);
    const img = quadro?.querySelector('img');
    expect(img?.getAttribute('loading')).toBe('lazy');
    expect(img?.getAttribute('srcset')).toBeTruthy();
    expect(img?.getAttribute('alt')).toMatch(/conversa no WhatsApp/i);
  });

  it('o símbolo de fundo é decorativo', () => {
    const simbolo = doc.querySelector('.conversa__simbolo');
    expect(simbolo?.getAttribute('aria-hidden')).toBe('true');
    expect(simbolo?.getAttribute('alt')).toBe('');
  });
});
