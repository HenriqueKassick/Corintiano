export type ContactField = 'nome' | 'telefone' | 'email' | 'empresa' | 'servico' | 'mensagem';

export const FIELD_MESSAGES: Partial<Record<ContactField, string>> = {
  nome: 'Informe seu nome.',
  telefone: 'Informe um telefone com DDD.',
  email: 'Informe um e-mail válido.',
  servico: 'Selecione uma opção.',
};

export const REQUIRED_FIELDS: readonly ContactField[] = ['nome', 'telefone', 'email', 'servico'];

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Telefone brasileiro com DDD: 10 dígitos (fixo) ou 11 (celular). */
export function isValidPhone(value: string): boolean {
  const digits = value.replace(/\D/g, '');
  return digits.length === 10 || digits.length === 11;
}

export function isValidEmail(value: string): boolean {
  return EMAIL.test(value.trim());
}

/** Retorna a mensagem de erro do campo ou uma string vazia quando o valor é válido. */
export function validateField(name: ContactField, rawValue: string): string {
  const value = rawValue.trim();
  const required = REQUIRED_FIELDS.includes(name);
  if (!value) return required ? (FIELD_MESSAGES[name] ?? '') : '';
  if (name === 'telefone' && !isValidPhone(value)) return FIELD_MESSAGES.telefone ?? '';
  if (name === 'email' && !isValidEmail(value)) return FIELD_MESSAGES.email ?? '';
  return '';
}

/** Valida todos os campos e devolve só os que têm erro. */
export function validateContact(
  values: Partial<Record<ContactField, string>>,
): Partial<Record<ContactField, string>> {
  const errors: Partial<Record<ContactField, string>> = {};
  for (const name of Object.keys(FIELD_MESSAGES) as ContactField[]) {
    const message = validateField(name, values[name] ?? '');
    if (message) errors[name] = message;
  }
  return errors;
}
