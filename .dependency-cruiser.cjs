/**
 * Contrato de arquitetura do site (CLAUDE.md, seção 17).
 * Camadas, de cima para baixo: pages → layouts → components → lib.
 * Uma camada só pode depender das que estão abaixo dela.
 */
/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: 'sem-ciclos',
      severity: 'error',
      comment: 'Dependências circulares dificultam manutenção e testes.',
      from: {},
      to: { circular: true },
    },
    {
      name: 'lib-independente',
      severity: 'error',
      comment: 'src/lib guarda regras e utilitários puros: não conhece a interface.',
      from: { path: '^src/lib' },
      to: { path: '^src/(components|layouts|pages)' },
    },
    {
      name: 'components-sem-paginas',
      severity: 'error',
      comment: 'Componentes são reutilizáveis: não importam páginas nem layouts.',
      from: { path: '^src/components' },
      to: { path: '^src/(pages|layouts)' },
    },
    {
      name: 'layouts-sem-paginas',
      severity: 'error',
      from: { path: '^src/layouts' },
      to: { path: '^src/pages' },
    },
    {
      name: 'observabilidade-centralizada',
      severity: 'error',
      comment: 'Sentry e OpenTelemetry só entram pelo módulo src/lib/observability.',
      from: { path: '^src', pathNot: '^src/lib/observability\\.ts$' },
      to: { path: 'node_modules/(@sentry|@opentelemetry)/' },
    },
    {
      name: 'sem-orfaos',
      severity: 'warn',
      // Módulos usados só por arquivos .astro parecem órfãos: o cruiser não lê .astro.
      // As camadas desses arquivos são checadas em tests/arch/astro-layers.test.ts.
      from: { orphan: true, pathNot: ['\\.d\\.ts$', '^src/pages/', '\\.test\\.ts$', '^src/lib/'] },
      to: {},
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    tsConfig: { fileName: 'tsconfig.json' },
    exclude: { path: '\\.test\\.ts$' },
    enhancedResolveOptions: { extensions: ['.ts', '.mjs', '.js', '.astro'] },
  },
};
