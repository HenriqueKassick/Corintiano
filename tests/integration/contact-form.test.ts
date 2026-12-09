// O Astro renderiza no servidor; o HTML resultante é lido com o happy-dom.
import { experimental_AstroContainer as AstroContainer } from 'astro/container';
import { Window } from 'happy-dom';
import { beforeAll, describe, expect, it } from 'vitest';
import ContactForm from '../../src/components/ContactForm.astro';
import { REQUIRED_FIELDS } from '../../src/lib/form-validation';

describe('ContactForm (integração)', () => {
  let html = '';
  let doc: Document;

  beforeAll(async () => {
    const container = await AstroContainer.create();
    html = await container.renderToString(ContactForm, { props: { endpoint: '/teste/contato' } });
    const window = new Window();
    window.document.body.innerHTML = html;
    doc = window.document as unknown as Document;
  });

  it('usa o endpoint recebido', () => {
    expect(doc.querySelector('form')?.getAttribute('data-endpoint')).toBe('/teste/contato');
  });

  it('liga cada campo ao seu rótulo', () => {
    for (const field of doc.querySelectorAll('input, select, textarea')) {
      expect(doc.querySelector(`label[for="${field.id}"]`), field.id).not.toBeNull();
    }
  });

  it('marca como obrigatórios exatamente os campos exigidos', () => {
    const required = [...doc.querySelectorAll('[required]')].map((el) => el.getAttribute('name'));
    expect(required.sort()).toEqual([...REQUIRED_FIELDS].sort());
  });

  it('tem área de mensagem de erro para cada campo obrigatório', () => {
    for (const name of REQUIRED_FIELDS) {
      const field = doc.querySelector(`[name="${name}"]`);
      expect(doc.getElementById(`${field?.id}-e`), name).not.toBeNull();
    }
  });

  it('anuncia o resultado do envio para leitores de tela', () => {
    expect(doc.querySelector('.form__status')?.getAttribute('role')).toBe('status');
  });

  it('lista os seis serviços e a opção "Outro assunto"', () => {
    const options = [...doc.querySelectorAll('select option')].map((o) => o.textContent?.trim());
    expect(options).toHaveLength(8);
    expect(options).toContain('Outro assunto');
  });
});
