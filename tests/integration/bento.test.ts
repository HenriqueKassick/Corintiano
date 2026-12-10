// Componentes do Bento Grid dos diferenciais, renderizados no servidor e lidos com o happy-dom.
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { Window } from 'happy-dom';
import { beforeAll, describe, expect, it } from 'vitest';
import ChatBalao from '../../src/components/bento/chat/ChatBalao.astro';
import ChatCabecalho from '../../src/components/bento/chat/ChatCabecalho.astro';
import ChatDigitando from '../../src/components/bento/chat/ChatDigitando.astro';
import ChatJanela from '../../src/components/bento/chat/ChatJanela.astro';
import RotinaItem from '../../src/components/bento/rotina/RotinaItem.astro';
import RotinaPainel from '../../src/components/bento/rotina/RotinaPainel.astro';

let container: AstroContainer;

function parse(html: string): Document {
  const window = new Window();
  window.document.body.innerHTML = html;
  return window.document as unknown as Document;
}

beforeAll(async () => {
  container = await AstroContainer.create();
});

describe('Chat do card "Atendimento próximo"', () => {
  it('a janela é decorativa para leitores de tela', async () => {
    const doc = parse(await container.renderToString(ChatJanela, { slots: { default: '<p>oi</p>' } }));
    expect(doc.querySelector('[data-chat]')?.getAttribute('aria-hidden')).toBe('true');
  });

  it('o cabeçalho mostra iniciais, nome e status', async () => {
    const doc = parse(
      await container.renderToString(ChatCabecalho, {
        props: { nome: 'Atendimento Contábil', iniciais: 'AC' },
      }),
    );
    expect(doc.querySelector('[data-chat-avatar]')?.textContent).toBe('AC');
    expect(doc.querySelector('strong')?.textContent).toBe('Atendimento Contábil');
    expect(doc.querySelector('[data-chat-status]')?.textContent?.trim()).toBe('Online');
  });

  it('o balão enviado e lido mostra a hora e os dois checks', async () => {
    const doc = parse(
      await container.renderToString(ChatBalao, {
        props: { lado: 'enviada', hora: '10:26', lida: true },
        slots: { default: 'Preciso de orientação sobre a folha.' },
      }),
    );
    const balao = doc.querySelector('[data-chat-mensagem]');
    expect(balao?.getAttribute('data-chat-mensagem')).toBe('enviada');
    expect(balao?.querySelector('time')?.textContent).toBe('10:26');
    expect(balao?.querySelector('[data-chat-lida]')).not.toBeNull();
  });

  it('o balão recebido não mostra confirmação de leitura', async () => {
    const doc = parse(
      await container.renderToString(ChatBalao, {
        props: { lado: 'recebida', hora: '10:24' },
        slots: { default: 'Olá!' },
      }),
    );
    expect(doc.querySelector('[data-chat-mensagem]')?.getAttribute('data-chat-mensagem')).toBe('recebida');
    expect(doc.querySelector('[data-chat-lida]')).toBeNull();
  });
});

describe('Linha do tempo da conversa', () => {
  it('cada balão recebe o seu momento de chegada', async () => {
    const doc = parse(
      await container.renderToString(ChatBalao, {
        props: { lado: 'enviada', hora: '10:26', atraso: 3 },
        slots: { default: 'Oi' },
      }),
    );
    expect(doc.querySelector('[data-chat-mensagem]')?.getAttribute('style')).toContain('--msg: 3s');
  });

  it('o indicador de digitação recebe início e duração', async () => {
    const doc = parse(
      await container.renderToString(ChatDigitando, { props: { atraso: 0.9, duracao: 1.2 } }),
    );
    const estilo = doc.querySelector('[data-chat-digitando]')?.getAttribute('style') ?? '';
    expect(estilo).toContain('--msg: 0.9s');
    expect(estilo).toContain('--dur: 1.2s');
    expect(doc.querySelectorAll('[data-chat-digitando] i')).toHaveLength(3);
  });
});

describe('Rotina do card "Compromisso em cada detalhe"', () => {
  it('o painel é decorativo e mostra o título', async () => {
    const doc = parse(await container.renderToString(RotinaPainel, { props: { titulo: 'Rotina contábil' } }));
    const painel = doc.querySelector('[data-rotina]');
    expect(painel?.getAttribute('aria-hidden')).toBe('true');
    expect(painel?.querySelector('strong')?.textContent).toBe('Rotina contábil');
  });

  it('o item é concluído por padrão e pode ficar pendente', async () => {
    const concluido = parse(await container.renderToString(RotinaItem, { slots: { default: 'Folha' } }));
    expect(concluido.querySelector('.rotina-item--concluido')).not.toBeNull();
    const pendente = parse(
      await container.renderToString(RotinaItem, {
        props: { concluido: false },
        slots: { default: 'Folha' },
      }),
    );
    expect(pendente.querySelector('.rotina-item--concluido')).toBeNull();
  });
});
