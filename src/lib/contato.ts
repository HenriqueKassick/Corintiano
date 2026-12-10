/**
 * Dados de contato do escritório (NAP). Uma única fonte para todas as seções.
 * Origem: protótipo aprovado. TODO: validar com o cliente antes da publicação.
 */
export const CONTATO = {
  telefone: '(51) 93039-6414',
  email: 'contato@escritoriocorintiano.com.br',
  endereco: 'Rua Piratini, 49, Sala 02, Centro',
  cidade: 'Sapiranga',
  uf: 'RS',
  cep: '93800-054',
  horario: 'Segunda a sexta-feira, das 8h às 18h',
  cnpj: '05.999.745/0001-20',
} as const;

/** Só os dígitos, com o código do país, para links de telefone e WhatsApp. */
export function digitosTelefone(telefone: string, pais = '55'): string {
  return pais + telefone.replace(/\D/g, '');
}

export const LINKS_CONTATO = {
  whatsapp: `https://wa.me/${digitosTelefone(CONTATO.telefone)}`,
  telefone: `tel:+${digitosTelefone(CONTATO.telefone)}`,
  email: `mailto:${CONTATO.email}`,
} as const;
