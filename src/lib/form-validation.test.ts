import { describe, expect, it } from 'vitest';
import {
  FIELD_MESSAGES,
  isValidEmail,
  isValidPhone,
  validateContact,
  validateField,
} from './form-validation';

describe('isValidPhone', () => {
  it.each([
    ['(51) 93039-6414', true],
    ['51930396414', true],
    ['(51) 3599-1234', true],
    ['93039-6414', false],
    ['(51) 93039-64145', false],
    ['', false],
  ])('%s → %s', (value, expected) => {
    expect(isValidPhone(value)).toBe(expected);
  });
});

describe('isValidEmail', () => {
  it.each([
    ['contato@empresa.com.br', true],
    ['  contato@empresa.com  ', true],
    ['contato@empresa', false],
    ['contato@empresa.c', false],
    ['contato empresa@x.com', false],
    ['@empresa.com', false],
  ])('%s → %s', (value, expected) => {
    expect(isValidEmail(value)).toBe(expected);
  });
});

describe('validateField', () => {
  it('exige os campos obrigatórios', () => {
    expect(validateField('nome', '   ')).toBe(FIELD_MESSAGES.nome);
    expect(validateField('servico', '')).toBe(FIELD_MESSAGES.servico);
  });

  it('aceita campos opcionais vazios', () => {
    expect(validateField('empresa', '')).toBe('');
    expect(validateField('mensagem', '')).toBe('');
  });

  it('valida o formato de telefone e e-mail', () => {
    expect(validateField('telefone', '1234')).toBe(FIELD_MESSAGES.telefone);
    expect(validateField('telefone', '(51) 93039-6414')).toBe('');
    expect(validateField('email', 'sem-arroba')).toBe(FIELD_MESSAGES.email);
    expect(validateField('email', 'a@b.co')).toBe('');
  });

  it('aceita qualquer texto preenchido nos demais campos', () => {
    expect(validateField('nome', 'Maria')).toBe('');
    expect(validateField('servico', 'Folha de Pagamento')).toBe('');
  });
});

describe('validateContact', () => {
  it('devolve só os campos com erro', () => {
    expect(validateContact({ nome: 'Maria', telefone: '12', email: 'a@b.co' })).toEqual({
      telefone: FIELD_MESSAGES.telefone,
      servico: FIELD_MESSAGES.servico,
    });
  });

  it('devolve objeto vazio quando tudo é válido', () => {
    expect(
      validateContact({
        nome: 'Maria',
        telefone: '51930396414',
        email: 'maria@empresa.com.br',
        servico: 'Assessoria Contábil',
      }),
    ).toEqual({});
  });
});
