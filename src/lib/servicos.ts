/**
 * Serviços do escritório. Textos de docs/HOME_ARQUITETURA_E_COPY.md (seção 03).
 * TODO: validar com o cliente nomes, escopo e descrições finais (CLAUDE.md, seção 6).
 */
export type Servico = {
  slug: string;
  titulo: string;
  /** Uma linha, para a lista de serviços e o menu. */
  resumo: string;
  descricao: string;
};

export const SERVICOS: readonly Servico[] = [
  {
    slug: 'escrituracao-fiscal',
    resumo: 'Obrigações, documentos e prazos fiscais em dia.',
    titulo: 'Escrituração Fiscal',
    descricao:
      'Mais organização e segurança para a rotina fiscal da sua empresa, com acompanhamento das obrigações, documentos e prazos que fazem parte do dia a dia.',
  },
  {
    slug: 'abertura-de-empresas',
    resumo: 'Formalizar o negócio com orientação em cada etapa.',
    titulo: 'Abertura de Empresas',
    descricao:
      'Todo grande projeto começa com um primeiro passo. Ajudamos você a formalizar seu negócio e começar essa jornada com orientação e segurança.',
  },
  {
    slug: 'assessoria-trabalhista',
    resumo: 'Admissões, férias e as rotinas de pessoal.',
    titulo: 'Assessoria Trabalhista',
    descricao:
      'Apoio para lidar com as rotinas e obrigações trabalhistas da sua empresa, desde admissões e férias até os processos que fazem parte da gestão de pessoas.',
  },
  {
    slug: 'folha-de-pagamento',
    resumo: 'Cálculos, registros e obrigações da folha.',
    titulo: 'Folha de Pagamento',
    descricao:
      'Cuidamos dos cálculos, registros e obrigações da folha de pagamento para trazer mais organização e tranquilidade à rotina do seu negócio.',
  },
  {
    slug: 'assessoria-contabil',
    resumo: 'Números organizados e acompanhamento próximo.',
    titulo: 'Assessoria Contábil',
    descricao:
      'Informações contábeis organizadas e acompanhamento próximo para ajudar você a compreender melhor a realidade da sua empresa.',
  },
  {
    slug: 'servicos-societarios',
    resumo: 'Da constituição às alterações contratuais.',
    titulo: 'Serviços Societários',
    descricao:
      'Da constituição às alterações contratuais, oferecemos suporte para acompanhar as diferentes necessidades societárias do seu negócio.',
  },
];

/**
 * Serviços em destaque na Home, na ordem do Figma (seção 2). Os outros três continuam
 * descobríveis nas páginas de serviço. TODO: criar as páginas de serviço (CLAUDE.md, seção 6).
 */
const DESTAQUES_HOME = ['escrituracao-fiscal', 'abertura-de-empresas', 'assessoria-trabalhista'];

export const SERVICOS_HOME: readonly Servico[] = DESTAQUES_HOME.flatMap((slug) =>
  SERVICOS.filter((servico) => servico.slug === slug),
);

/** Indicadores da Hero. TODO: validar com o cliente: os números do layout não são reais. */
export type Indicador = { valor: string; unidade?: string; rotulo: string };

export const INDICADORES: readonly Indicador[] = [
  { valor: '00+', rotulo: 'Indicador 01' },
  { valor: '00+', rotulo: 'Indicador 02' },
  { valor: '00+', rotulo: 'Indicador 03' },
];
