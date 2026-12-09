import { describe, expect, it } from 'vitest';
import { CONTATO, digitosTelefone, LINKS_CONTATO } from './contato';

describe('digitosTelefone', () => {
  it('tira a formatação e põe o código do país', () => {
    expect(digitosTelefone('(51) 93039-6414')).toBe('5551930396414');
    expect(digitosTelefone('51 3599-0000', '1')).toBe('15135990000');
  });
});

describe('LINKS_CONTATO', () => {
  it('WhatsApp e telefone usam o mesmo número exibido', () => {
    const digitos = digitosTelefone(CONTATO.telefone);
    expect(LINKS_CONTATO.whatsapp).toBe(`https://wa.me/${digitos}`);
    expect(LINKS_CONTATO.telefone).toBe(`tel:+${digitos}`);
  });

  it('o link de e-mail aponta para o e-mail exibido', () => {
    expect(LINKS_CONTATO.email).toBe(`mailto:${CONTATO.email}`);
    expect(CONTATO.email).toMatch(/^[^\s@]+@[^\s@]+\.[a-z.]+$/);
  });
});
