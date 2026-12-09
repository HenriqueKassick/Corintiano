# CLAUDE.md

> Contexto permanente para o Claude Code e para qualquer outro agente de IA, de qualquer modelo — Redesign do site do Escritório Corintiano.
> Leia também [`docs/DESIGN_DIRECTION.md`](docs/DESIGN_DIRECTION.md) antes de implementar qualquer interface.
> Para a Home, a ordem das seções e os textos estão em [`docs/HOME_ARQUITETURA_E_COPY.md`](docs/HOME_ARQUITETURA_E_COPY.md).
> **Toda tarefa que altera arquivos segue o fluxo de Issues e Pull Requests da [seção 16](#16-fluxo-de-trabalho-com-github-issues-e-pull-requests).**

## 1. Visão geral do projeto

Este repositório contém o redesign e desenvolvimento do novo site do **Escritório Corintiano**, empresa de contabilidade localizada em **Sapiranga, Rio Grande do Sul, Brasil**.

O projeto não é apenas uma atualização estética. O site deve ser uma ferramenta de:

- posicionamento de marca e construção de confiança;
- aquisição de novos clientes e geração de leads qualificados;
- descoberta orgânica (SEO) e busca local;
- apresentação clara dos serviços;
- educação de empresários e autoridade técnica;
- relacionamento com clientes atuais;
- apoio à expansão comercial além de Sapiranga.

**Princípio central:** preservar a credibilidade de uma empresa fundada em 1975 e apresentá-la com uma experiência digital contemporânea, acessível, rápida e comercialmente eficiente.

## 2. Sobre o cliente

- **Nome:** Escritório Corintiano.
- **Setor:** contabilidade empresarial.
- **Sede:** Sapiranga/RS.
- **Fundação:** início de 1975.
- **Fundadores:** Neusa e Celso Werb.
- **Gestão atual:** Fabrício Werb, filho dos fundadores, à frente do escritório há mais de 20 anos.
- **Site de referência/legado:** https://corintianors.com.br/
- **Mensagens institucionais:** “Seu sucesso é o nosso compromisso” e “Contabilidade é no Corintiano”.

A história familiar é um ativo importante. A evolução visual não deve apagar a tradição, a proximidade e a continuidade entre gerações.

### Atributos de marca

Confiança, segurança, experiência, atendimento próximo, relacionamento de longo prazo, seriedade, comprometimento e clareza.

### Percepção desejada

> Uma contabilidade experiente e confiável que entende empresas de verdade, acompanha seus clientes de perto e está preparada para os próximos desafios dos negócios.

### O que evitar

- Visual de startup de tecnologia genérica ou fintech;
- tom frio, impessoal ou excessivamente burocrático;
- imagem de escritório antiquado;
- promessas absolutas ou resultados não comprovados;
- clichês de contabilidade e ícones decorativos sem função.

## 3. Público e principais jornadas

O foco são **empresários e gestores de pequenas e médias empresas**, sobretudo de comércio e serviços, sem restringir o posicionamento a esses segmentos.

| Jornada                     | Necessidade real                                    | Direção de UX/conteúdo                                    |
| --------------------------- | --------------------------------------------------- | --------------------------------------------------------- |
| Abrir uma empresa           | Entender etapas, burocracia e enquadramento         | Explicação simples, serviço claro e CTA contextual        |
| Trocar de contador          | Encontrar atendimento melhor e uma transição segura | Reforço de confiança, diferenciais reais e contato rápido |
| Resolver demanda específica | Fiscal, trabalhista, folha, societário ou contábil  | Serviços encontráveis e páginas específicas               |
| Cliente atual               | Contatos, informações e conteúdo atualizado         | Navegação simples, conteúdo e canais de atendimento       |

A linguagem do site deve falar primeiro sobre **necessidades empresariais**, não apenas sobre termos técnicos de contabilidade.

## 4. Objetivos de negócio

1. Gerar mais contatos comerciais qualificados.
2. Aumentar novos contratos atribuíveis ao site.
3. Ampliar a visibilidade orgânica e local.
4. Ajudar o visitante a compreender qual serviço precisa.
5. Reforçar a confiança e a reputação conquistadas desde 1975.
6. Atrair empresas com maior potencial de relacionamento de longo prazo.
7. Valorizar o conteúdo do escritório como canal de autoridade e aquisição.

**North Star Metric proposta:** novos clientes qualificados atribuídos ao site por mês. Validar esta definição com o cliente antes de estabelecê-la oficialmente.

## 5. Métricas e mensuração

### Aquisição

- Sessões e usuários por canal;
- tráfego orgânico, inclusive não relacionado diretamente à marca;
- impressões, cliques e consultas do Google Search Console;
- acessos oriundos do Perfil da Empresa no Google, quando mensuráveis;
- páginas de entrada e consultas locais relevantes.

### Conversão

- Taxa de conversão visitante → lead;
- leads por página e por serviço;
- cliques no WhatsApp, telefone e e-mail;
- início, conclusão e abandono de formulário;
- cliques em CTAs contextuais.

### Resultado de negócio

- Leads qualificados;
- oportunidades ou reuniões geradas;
- taxa de fechamento;
- contratos e receita recorrente originados pelo site, **se houver integração confiável com o processo comercial**.

### Experiência e performance

- Core Web Vitals: LCP, INP e CLS;
- desempenho por dispositivo;
- erros de formulário e problemas de navegação;
- interação com serviços e scroll depth, apenas quando gerar aprendizado útil.

### Eventos sugeridos para GA4

`generate_lead`, `whatsapp_click`, `phone_click`, `email_click`, `form_start`, `form_submit`, `service_view`, `service_cta_click`.

Eventos adicionais de qualificação e fechamento dependem de integração real com CRM/processo comercial. Não simular mensuração que não existe. Configurar consentimento e tratamento de dados conforme os requisitos de privacidade aplicáveis.

## 6. Arquitetura de informação

Estrutura-base aprovada como direção de projeto; rotas e slugs exatos devem ser definidos conforme o repositório, SEO e migração das URLs existentes.

```text
/
├── sobre-nos/
├── servicos/
│   ├── abertura-de-empresas/
│   ├── escrituracao-fiscal/
│   ├── assessoria-trabalhista/
│   ├── folha-de-pagamento/
│   ├── assessoria-contabil/
│   └── servicos-societarios/
├── conteudos/ (ou blog/)
│   └── [slug-do-artigo]/
├── contato/
├── politica-de-privacidade/
├── termos-de-uso/ (se necessário)
├── confirmacao/ (se houver formulário)
└── 404
```

### Serviços do cliente

**Manter os seis serviços descobríveis**, mesmo que a Home destaque alguns deles:

1. **Abertura de Empresas:** abertura, regularização inicial e orientação no processo de constituição.
2. **Escrituração Fiscal:** registros fiscais, apuração e acompanhamento de obrigações.
3. **Assessoria Trabalhista:** orientação e apoio em rotinas e obrigações trabalhistas.
4. **Folha de Pagamento:** processamento e gerenciamento das rotinas de folha.
5. **Assessoria Contábil:** escrituração, demonstrativos e orientação contábil.
6. **Serviços Societários:** constituições, alterações contratuais, distratos e documentação societária.

**Atenção:** os nomes e descrições acima são referência de trabalho. Confirmar serviços, escopo e nomenclatura finais com o Corintiano antes da publicação.

### Futuras landing pages (não implementar sem solicitação)

- Trocar de contador;
- Contabilidade em Sapiranga;
- Contabilidade para comércio;
- Contabilidade para segmentos específicos;
- outras páginas locais embasadas em pesquisa de palavras-chave.

## 7. Estrutura e narrativa da Home

> **Fonte principal da Home:** [`docs/HOME_ARQUITETURA_E_COPY.md`](docs/HOME_ARQUITETURA_E_COPY.md) (V01). Em caso de divergência sobre ordem de seções ou textos, esse documento prevalece. Esta seção continua valendo como direção conceitual, de UX e de comportamento.

A Home precisa contar uma história que transforme **atenção → entendimento → confiança → contato**, em vez de apenas empilhar seções.

### 01 — Header

Logo, navegação simples, CTA comercial evidente. Destinos principais: Início, Sobre, Serviços, Conteúdos, Contato. Responsividade e navegação por teclado são obrigatórias.

### 02 — Hero

Foto ou vídeo real, com presença visual forte. Deixar claro quem é o Corintiano, o que faz e qual o próximo passo.

**Headline exploratória:** “Sua empresa merece uma contabilidade que caminha junto.”

**CTA principal:** “Converse com um especialista.”

**CTA secundário:** “Conheça nossos serviços.”

Essas copies são **propostas**, não textos aprovados. O conteúdo essencial precisa estar visível sem scroll ou animação obrigatória.

### 03 — Hero em dois tempos / introdução institucional

Conceito visual importante: uma Hero inicialmente imersiva que, com o scroll, revela uma composição mais editorial e a história do escritório.

- Primeiro tempo: mídia em grande escala e mensagem principal.
- Segundo tempo: mídia diminui, ganha respiro e cantos arredondados; texto institucional entra naturalmente.
- Revelação de história e confiança desde 1975.
- Não sequestrar o scroll; oferecer fallback sem animação e respeitar `prefers-reduced-motion`.

### 04 — Serviços

No desktop: **lista editorial numerada + painel contextual**. Hover, foco ou clique podem atualizar imagem, descrição e CTA. No mobile: **accordion**, com todos os títulos visíveis e acessíveis.

**Não usar carrossel horizontal como único meio de descobrir os serviços.**

### 05 — Necessidades do empresário (removida da Home)

**Decisão:** esta seção não faz parte da Home, conforme a V01 da arquitetura. Não implementar na Home. As jornadas da seção 3 continuam orientando textos e CTAs.

### 06 — Diferenciais

Poucos argumentos fortes, preferencialmente apoiados em evidência real:

- experiência que atravessa gerações;
- atendimento próximo;
- conhecimento para decisões empresariais mais seguras.

Não publicar diferenciais vazios ou resultados não verificados.

### 07 — História e pessoas

Valorizar Neusa, Celso e Fabrício; integrar história, equipe, fotos reais e continuidade do relacionamento. Evitar repetir textos institucionais em várias seções.

### 08 — Prova social

Utilizar logos autorizados, depoimentos reais, cases reais e números validados **apenas quando fornecidos**. Nunca inventar avaliações, clientes, porcentagens ou depoimentos.

### 09 — Conteúdos / autoridade

Exibir artigos relevantes ou recentes. Conectar atualização fiscal, trabalhista e tributária a decisões do empresário. Cada artigo deve apoiar leitura, compartilhamento, SEO e navegação para serviços relacionados.

### 10 — CTA final

Contato humano, proposta clara e formulário enxuto, com alternativa de WhatsApp.

**Copy exploratória:** “Vamos conversar sobre sua empresa?”

### 11 — Localização e footer

Presença em Sapiranga, contatos oficiais, links institucionais, horário quando confirmado e acesso aos serviços. Consistência de nome, endereço e telefone (NAP) em todos os canais.

## 8. SEO e migração

O SEO precisa existir desde a arquitetura, não ser adicionado no final.

### SEO local

Priorizar buscas relevantes para Sapiranga e região, depois validar oportunidades para outros municípios com pesquisa e objetivo comercial. Não criar páginas duplicadas de cidades sem conteúdo e proposta reais.

### SEO por serviço

Cada página deve ter:

- `title` e meta description próprios;
- um `h1` claro;
- hierarquia semântica de headings;
- conteúdo útil, original e compreensível;
- links internos coerentes;
- CTA relacionado ao serviço;
- marcação estruturada pertinente, sem informações inventadas.

### SEO técnico

- URLs canônicas;
- sitemap e robots adequados;
- metadados Open Graph;
- imagens otimizadas e alt text;
- renderização/indexação compatíveis com o framework;
- redirecionamentos 301 ao alterar URLs de conteúdo existente;
- não remover URLs antigas sem planejamento de migração.

Schema possíveis quando aplicáveis: `Organization`, `LocalBusiness` / `AccountingService`, `BreadcrumbList` e `Article`. Usar propriedades verdadeiras e verificar a elegibilidade atual de cada tipo.

## 9. Tom de voz e conteúdo

**Idioma:** português brasileiro.

Características: humano, direto, profissional, seguro, próximo e claro.

- Escrever para empresários, não para contadores.
- Explicar benefícios e situações práticas antes de jargões.
- Preferir parágrafos curtos e subtítulos descritivos.
- Não exagerar em emojis, slogans e frases publicitárias genéricas.
- Usar CTAs naturais: “Vamos conversar sobre sua empresa?” e “Entre em contato com o Escritório Corintiano”.
- Não fazer afirmações jurídicas, tributárias ou financeiras sem validação técnica.
- Não repetir no texto uma informação visual já apresentada quando isso não acrescentar contexto.

**Regra de dados ausentes:** não inventar telefones, e-mails, endereço, integrantes da equipe, prêmios, certificações, quantidade de clientes, resultados ou depoimentos. Sinalizar com `TODO: validar com o cliente`.

## 10. UX e acessibilidade

**Mobile first**, partindo de telas pequenas (360–430 px), e depois adaptando para tablet, notebook e desktop.

- Navegação simples e previsível;
- conteúdo escaneável e CTAs contextuais;
- estados de interação visíveis;
- alvos de toque confortáveis;
- formulários curtos, acessíveis e com feedback claro;
- HTML semântico;
- navegação completa por teclado;
- contraste suficiente;
- links e botões com textos compreensíveis;
- informações essenciais nunca dependentes de hover ou animação.

Alvo de referência: **WCAG 2.2 AA**.

## 11. Performance e motion

Metas orientativas de campo para Core Web Vitals:

- **LCP:** até 2,5 s;
- **INP:** até 200 ms;
- **CLS:** até 0,1.

Priorizar recursos críticos, mídia responsiva e formatos eficientes. Vídeos devem ter poster, compressão adequada, `muted`, `playsinline`, comportamento acessível e fallback quando necessário.

Preferir animações em `transform` e `opacity`. Nunca deixar que efeitos escondam conteúdo ou prejudiquem navegação. Honrar `prefers-reduced-motion`.

**Padrão obrigatório em toda interface:** skeleton em mídia e conteúdo carregados sob demanda, lazy loading abaixo da primeira dobra, entrada e saída suaves (saída sempre mais curta e discreta), indicador de carregamento em ações que esperam resposta e indicador de progresso onde houver espera ou percurso longo. Seguir a skill **Design Motion Principles** ([kylezantos/design-motion-principles](https://github.com/kylezantos/design-motion-principles)) e o detalhamento em `docs/DESIGN_DIRECTION.md`, seção 10.

## 12. Arquitetura técnica e componentes

**Stack escolhida: [Astro](https://astro.build/)**, com Node.js LTS. O site é quase todo de conteúdo: Astro gera HTML estático com pouco JavaScript, o que favorece SEO e Core Web Vitals. JavaScript só onde há interação (Hero, Serviços, menu, formulário). O protótipo em `prototipo/` continua sendo a referência de comportamento até a migração.

Antes de fazer recomendações técnicas, inspecione `package.json`, configuração, dependências, estrutura, rotas e componentes já existentes. Qualidade, testes e observabilidade seguem a [seção 17](#17-qualidade-testes-e-observabilidade).

Componentes possíveis, conforme necessidade real: `Header`, `Navigation`, `SectionHeader`, `Button`, `CTA`, `ServiceList`, `ServiceAccordion`, `ArticleCard`, `ContactForm`, `MediaReveal`, `Footer`.

- Reutilizar componentes antes de duplicar.
- Evitar abstrações prematuras.
- Não incluir bibliotecas pesadas sem justificativa.
- Centralizar tokens visuais e conteúdos estruturados quando adequado.
- Não trocar framework, bibliotecas ou padrões do repositório sem solicitação.

## 13. Fluxo de trabalho obrigatório do Claude Code

**Antes de alterar código:**

0. Garantir que a tarefa tem uma Issue no GitHub e trabalhar na branch dela (seção 16).
1. Ler este arquivo e `docs/DESIGN_DIRECTION.md`.
2. Inspecionar a estrutura do projeto e a stack existente.
3. Verificar componentes, assets e tokens reutilizáveis.
4. Identificar objetivo da tarefa e possíveis impactos.
5. Preservar o que já funciona e limitar alterações ao escopo solicitado.

**Ao implementar interfaces:**

1. Definir a hierarquia do conteúdo e a ação principal.
2. Resolver o layout mobile primeiro.
3. Implementar semântica, acessibilidade e estados de interação.
4. Aplicar direção visual e tokens.
5. Acrescentar motion somente se melhorar compreensão/experiência.
6. Verificar responsividade, overflow, performance e motion reduzido.
7. Rodar checks/build/testes disponíveis e relatar resultados reais.

**Ao finalizar uma tarefa:** abrir o Pull Request mencionando a Issue (seção 16) e resumir arquivos alterados, decisões principais, o que foi testado e pendências reais. Não afirmar que executou testes não executados.

## 14. Referências visuais

- **Site atual / identidade e conteúdo:** https://corintianors.com.br/
- **Facilite / linguagem visual, tipografia, fotografia e motion:** https://www.facilite.co/
- **Contabilizei / hierarquia de conversão e clareza comercial:** https://www.contabilizei.com.br/porto-alegre/

Interpretar as referências como **princípios**, nunca copiar layouts, imagens, marca ou código de terceiros.

A direção visual detalhada está em [`docs/DESIGN_DIRECTION.md`](docs/DESIGN_DIRECTION.md).

## 15. Critério final de qualidade

O site precisa ser **bonito + claro + rápido + acessível + confiável + comercialmente eficiente**.

Toda decisão importante deve ajudar a responder pelo menos uma pergunta:

- Isso facilita entendimento?
- Isso aumenta confiança?
- Isso ajuda o visitante a encontrar o serviço certo?
- Isso aproxima o visitante do contato?
- Isso reforça o Corintiano como marca?
- Isso melhora a experiência real em mobile?

Se não houver benefício claro, simplificar.

## 16. Fluxo de trabalho com GitHub: Issues e Pull Requests

> Vale para qualquer agente de IA (Claude, Codex, Gemini, Cursor, Copilot etc.) e também para pessoas. Não pular etapas, nem em tarefas pequenas.

### Regra geral

- Toda tarefa que altera arquivos do repositório começa com uma **Issue** no GitHub e termina com um **Pull Request (PR)** que menciona essa Issue.
- Perguntas, análises e conversas que não alteram arquivos não precisam de Issue.
- Nada é enviado direto para `main`.

### 1. Issue

Antes de alterar qualquer arquivo:

1. Procurar uma Issue aberta sobre o mesmo assunto (`gh issue list --search "<termos>"`). Se existir, usar essa Issue em vez de criar outra.
2. Se não existir, criar uma Issue com um dos três tipos abaixo.

| Tipo        | Label         | Prefixo da branch | Quando usar                                                                  |
| ----------- | ------------- | ----------------- | ---------------------------------------------------------------------------- |
| Correção    | `correcao`    | `correcao/`       | Algo que não funciona como deveria.                                          |
| Melhoria    | `melhoria`    | `melhoria/`       | Ajuste ou evolução de algo que já existe, incluindo conteúdo e documentação. |
| Nova função | `nova-funcao` | `nova-funcao/`    | Seção, página, componente ou recurso que ainda não existe.                   |

**Título:** `[Tipo] Descrição curta no infinitivo`, por exemplo `[Melhoria] Ajustar espaçamento da seção Pessoas`.

**Corpo mínimo:**

```markdown
## Contexto

Por que esta tarefa existe.

## Objetivo

O que deve estar verdadeiro quando terminar.

## Critérios de aceite

- [ ] Critério verificável

## Fora do escopo

O que não será feito aqui.

## Referências

Links do Figma, documentos do projeto, prints.
```

- Uma Issue por entrega independente. Tarefas grandes viram várias Issues.
- Dados ausentes ou decisões do cliente ficam registrados na Issue com `TODO: validar com o cliente`.

### 2. Branch e commits

- Criar a branch a partir de `main` atualizada: `<prefixo>/<numero-da-issue>-<slug>`, por exemplo `melhoria/12-espacamento-pessoas`.
- Uma branch trata uma única Issue.
- Commits pequenos, em português, com o número da Issue: `Ajusta espaçamento da seção Pessoas (#12)`.
- Nunca versionar senhas, tokens ou chaves.

### 3. Pull Request

- Um PR por Issue, aberto contra `main`, com a mesma label da Issue.
- Título igual ao da Issue.
- **A descrição deve mencionar a Issue na primeira linha** com `Closes #12`, que fecha a Issue no merge. Se o PR resolver só parte dela, usar `Refs #12` e dizer o que falta.

**Modelo de descrição:**

```markdown
Closes #12

## Resumo

O que este PR entrega, em uma ou duas frases.

## O que mudou

- Arquivos e decisões principais.

## Como foi testado

Larguras, navegadores, teclado e movimento reduzido. Listar somente testes realmente executados.

## Pendências e riscos

O que ficou de fora ou precisa de validação.

## Capturas

Prints ou vídeo, quando houver mudança visual.
```

### 4. Deploy

- `main` é a branch de produção: o que está em `main` é o que pode ir ao ar.
- O deploy acontece somente pelo merge de um PR revisado. Nunca fazer push direto em `main`.
- Agentes de IA não fazem merge nem aprovam o próprio PR. O merge depende da aprovação explícita de uma pessoa responsável.
- Problemas depois de um deploy seguem o mesmo fluxo: Issue de Correção e PR. Reverter também é feito por PR.
- `TODO: definir a plataforma de hospedagem e ligar o deploy automático ao merge em main.`

### 5. Ferramentas e configuração

- Usar o GitHub CLI (`gh`): `gh issue create`, `gh issue list`, `gh pr create --base main`.
- Repositório: [`HenriqueKassick/Corintiano`](https://github.com/HenriqueKassick/Corintiano).
- As labels `correcao`, `melhoria` e `nova-funcao` devem existir no repositório. Se faltarem, criar antes da primeira Issue.

## 17. Qualidade, testes e observabilidade

> Obrigatório para todo código do site. Nenhum PR é aprovado com um check abaixo falhando.
> Tudo configurado na raiz do projeto. Antes de abrir um PR, rode `npm run verify` (lint, tipos, Knip, arquitetura, testes com cobertura e e2e). O dependency-cruiser não lê `.astro`: as camadas desses arquivos são checadas em `tests/arch/astro-layers.test.ts`.

### Qualidade e lint

| Ferramenta                                       | Papel                                                                                                                                                        | Quando roda                             |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------ | --------------------------------------- |
| **Biome**                                        | Formatação e lint de JS, TS, JSON e CSS. Substitui ESLint e Prettier.                                                                                        | Pre-commit e CI (`biome ci`)            |
| **Commitlint**                                   | Valida a mensagem de commit: português, verbo no presente e número da Issue no fim, por exemplo `Ajusta espaçamento da seção Pessoas (#12)` (seção 16).      | Hook `commit-msg`                       |
| **Knip**                                         | Encontra arquivos, exports e dependências sem uso.                                                                                                           | CI                                      |
| **Contrato de arquitetura** (dependency-cruiser) | Garante as fronteiras entre camadas: `pages` usa `components`; `components` usa `lib`; `lib` não importa `components` nem `pages`; sem dependência circular. | CI                                      |
| **Stryker**                                      | Testes de mutação: mede se os testes realmente detectam erros, não só se passam pelas linhas.                                                                | CI semanal e PRs que mexem em `src/lib` |
| **`astro check`**                                | Tipos e diagnósticos do Astro.                                                                                                                               | CI                                      |

### Testes

| Camada         | Ferramenta                      | O que cobre                                                                                                                                                                                                           |
| -------------- | ------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Unitários**  | Vitest                          | Funções puras de `src/lib`: validação do formulário, cálculo de progresso da Hero, utilitários.                                                                                                                       |
| **Integração** | Vitest + Container API do Astro | Componentes renderizados com dados reais: Serviços, cards de conteúdo, formulário com mensagens de erro.                                                                                                              |
| **End-to-end** | Playwright                      | Fluxos completos em Chromium, Firefox e WebKit, desktop e mobile: navegação, menu, Serviços (mouse e teclado), envio do formulário com sucesso e erro, movimento reduzido. Inclui checagem de acessibilidade com axe. |
| **Cobertura**  | Codecov                         | Relatório de cobertura no PR. Meta inicial: 80% em `src/lib`; a cobertura de um PR não pode cair.                                                                                                                     |

Regras:

- Todo comportamento novo entra com teste na camada adequada.
- Correção de bug começa com um teste que reproduz o problema.
- Testes e2e não dependem de serviços externos reais: o envio do formulário usa um endpoint simulado.

### Observabilidade

- **Sentry** (`@sentry/astro`) captura erros de JavaScript e mede performance no navegador, incluindo Core Web Vitals (LCP, INP, CLS) da seção 11.
- **OpenTelemetry** é o padrão de instrumentação do que roda no servidor (por exemplo, o endpoint que recebe o formulário), exportando para o Sentry. Assim é possível trocar de fornecedor sem reescrever o código.
- Datadog e New Relic **não** são usados: duplicariam coleta, custo e scripts no navegador.
- Toda chamada passa por um módulo único, `src/lib/observability`, para não espalhar o SDK pelo código.
- **Privacidade (LGPD):** não enviar dados pessoais (`dataCollection` sem dados do usuário; antes `sendDefaultPii: false`), não usar gravação de sessão, filtrar nome, e-mail e telefone dos eventos do formulário. Ativar só depois do consentimento, quando o banner de consentimento existir.
- Chaves (DSN do Sentry, token do Codecov) ficam em variáveis de ambiente e segredos do GitHub, nunca no repositório. `TODO: criar as contas do Sentry e do Codecov e cadastrar os segredos.`

### CI (GitHub Actions)

Todo PR contra `main` roda, nesta ordem: `biome ci` → `astro check` → Knip → contrato de arquitetura → Vitest com cobertura → Playwright → envio da cobertura ao Codecov. O Stryker roda em agendamento semanal e nos PRs que alteram `src/lib`.
