// Padrão de commit do projeto (CLAUDE.md, seção 16):
// mensagem em português, verbo no presente e número da Issue no fim.
// Exemplo: "Ajusta espaçamento da seção Pessoas (#12)"
export default {
  parserPreset: { parserOpts: { issuePrefixes: ['#'] } },
  rules: {
    'references-empty': [2, 'never'],
    'header-max-length': [2, 'always', 100],
    'header-full-stop': [2, 'never', '.'],
    'body-leading-blank': [2, 'always'],
  },
  helpUrl: 'https://github.com/HenriqueKassick/Corintiano/blob/main/CLAUDE.md',
};
