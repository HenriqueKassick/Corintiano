# DESIGN_DIRECTION.md

> Guia de direção visual, UX e motion para o redesign do site do Escritório Corintiano.
> Complementa o [`CLAUDE.md`](../CLAUDE.md). Não substitui os arquivos oficiais de marca nem decisões visuais aprovadas posteriormente.

## 1. Norte criativo

**Tradição construída desde 1975 + uma empresa preparada para o futuro.**

A identidade deve parecer contemporânea, elegante, humana, editorial e segura. Não deve parecer uma fintech genérica nem um escritório parado no tempo.

**Síntese:** a modernidade da interface deve destacar a confiança que o Corintiano construiu por gerações.

## 2. Fontes de referência

### Site atual — identidade e história

https://corintianors.com.br/

Preservar como referência:

- logotipo e símbolo oficiais;
- predominância institucional de azul e azul-marinho;
- mensagem de confiança e proximidade;
- história dos fundadores e gestão familiar;
- imagens reais de equipe, pessoas e escritório;
- principais nomes de serviços e canais de contato.

**Não copiar literalmente a UI antiga.** O site existente serve como origem de marca e conteúdo, não como limite de design.

### Facilite — direção visual e motion

https://www.facilite.co/

Observar:

- tipografia contemporânea em grande escala;
- respiro entre blocos;
- composição editorial;
- fotografia e mídia de destaque;
- hierarquia visual forte;
- uso cuidadoso de motion;
- percepção de serviço moderno e acessível.

Não copiar cores, ilustrações, componentes ou identidade de terceiros.

### Contabilizei — conversão e clareza

https://www.contabilizei.com.br/porto-alegre/

Observar:

- benefício principal compreensível rapidamente;
- CTAs claros e repetidos no momento certo;
- presença humana e sinais de confiança;
- argumentos comerciais escaneáveis;
- organização de serviços, benefícios e objeções;
- estrutura que conduz a tomada de decisão.

Não reproduzir a marca, precificação ou promessas comerciais da Contabilizei.

### Combinação desejada

| Fonte            | O que absorver                                           |
| ---------------- | -------------------------------------------------------- |
| Corintiano atual | identidade, legado, credibilidade e pessoas              |
| Facilite         | modernidade visual, ritmo editorial, fotografia e motion |
| Contabilizei     | proposta de valor, arquitetura de conversão e clareza    |

## 3. Identidade e marca

### Logotipo

O logo atual é composto por símbolo geométrico, wordmark `CORINTIANO` em caixa alta e assinatura institucional. Usar **arquivo oficial** em vez de reconstruir o nome em HTML, CSS ou outra fonte.

Preparar variantes adequadas a fundos claros e escuros, somente quando os assets oficiais permitirem. Respeitar proporção, margem de proteção e contraste.

### Cores

A marca trabalha com:

- azul-marinho profundo;
- azuis de marca como apoio e destaque;
- branco;
- neutros claros.

**Os valores HEX exatos ainda devem ser extraídos de assets oficiais, do CSS atual ou aprovados pelo designer. Não consolidar paleta a partir de suposições.**

Estrutura semântica sugerida:

```css
:root {
  /* TODO: validar valores com os arquivos oficiais da marca */
  --color-brand-primary: initial;
  --color-brand-accent: initial;
  --color-bg-dark: initial;
  --color-bg-light: initial;
  --color-surface: initial;
  --color-text-primary: initial;
  --color-text-secondary: initial;
  --color-border: initial;
  --color-focus: initial;
}
```

Os `initial` acima são **placeholders de documentação**, não código final pronto para produção.

### Direção de aplicação

- Predominância de branco, off-white ou neutros claros nas áreas de leitura.
- Azul-marinho para momentos institucionais de alto impacto, CTA e footer.
- Azul de marca como acento intencional, não decoração permanente.
- Contraste de conteúdo acima de efeitos, gradientes ou tendências passageiras.

Evitar que o site inteiro seja azul; alternar superfícies cria ritmo e valoriza a identidade.

## 4. Tipografia

### Características desejadas

Fonte sans serif moderna, legível, com personalidade discreta, bons pesos e excelente renderização na web. A fonte da interface não precisa imitar o lettering do logotipo.

**Fonte definitiva: pendente de definição visual.** Qualquer fallback é provisório.

### Escala de referência

| Elemento          | Mobile   | Desktop  |
| ----------------- | -------- | -------- |
| H1 / Hero         | 40–48 px | 64–88 px |
| H2                | 32–40 px | 44–56 px |
| H3                | 24–28 px | 24–32 px |
| Texto de destaque | 18–20 px | 18–22 px |
| Body              | 16–18 px | 16–18 px |
| Small             | 14–15 px | 14–15 px |

Esses valores são _direção_, não tokens finais. Preferir `clamp()` quando houver benefício real.

### Hierarquia e legibilidade

- Contraste principalmente por tamanho, espaço, peso e composição.
- Headlines concisas, com entrelinha compacta, sem perder leitura.
- Parágrafos com largura confortável (ex.: 55–75 caracteres como alvo de leitura, quando apropriado).
- Evitar blocos com linhas extensas em telas grandes.
- Não usar texto minúsculo apenas para parecer sofisticado.

## 5. Grid, espaçamento e composição

### Grid conceitual

- Desktop: aproximadamente 12 colunas.
- Tablet: aproximadamente 8 colunas, quando útil.
- Mobile: 4 colunas conceituais.
- Container máximo sugerido: aproximadamente **1200–1320 px**.

### Ritmo de espaçamento

Sistema base em múltiplos de 8: `8, 16, 24, 32, 48, 64, 80, 96, 128, 160`.

- Separação entre seções: cerca de 64–96 px no mobile e 96–160 px no desktop, refinada caso a caso.
- Alinhamentos devem ser intencionais, mesmo com composições editoriais assimétricas.
- Respiro não significa deixar conteúdo importante abaixo da dobra sem motivo.

### Arredondamentos

- Grandes mídias: cerca de 20–32 px;
- cards: cerca de 16–24 px;
- botões/inputs: cerca de 10–16 px.

Evitar arredondar todos os elementos igualmente e criar aparência genérica de SaaS.

### Sombras

Poucas e discretas. Priorizar contraste de superfície, bordas sutis e composição em vez de grandes sombras difusas.

## 6. Fotografia e mídia

**Prioridade: imagens reais do Corintiano.**

1. Equipe e atendimento;
2. Fabrício;
3. Neusa e Celso;
4. ambiente do escritório;
5. situações autênticas de trabalho e relacionamento.

Evitar fotografias de banco genéricas (aperto de mãos, calculadoras, gráficos flutuantes, executivo sorrindo para notebook).

Fotografia deve transmitir humanidade, competência e proximidade. Definir direção de tratamento, enquadramento e cor de forma consistente. Não inventar fotografias documentais de colaboradores ou clientes reais.

Se utilizar vídeo na Hero, exigir versão otimizada, poster, fallback e respeito a preferências de movimento reduzido.

## 7. Hero: conceito principal

A Hero deve fugir do padrão genérico **“texto à esquerda + imagem à direita”**. Preferir composição imersiva e editorial com mídia protagonista.

### Primeiro tempo — imersão

- Foto ou vídeo em grande escala, possivelmente quase toda a viewport.
- Headline curta e facilmente legível.
- CTA principal imediatamente visível.
- Camadas e contraste calculados para que a mídia não prejudique conteúdo.

### Segundo tempo — transição pelo scroll

Conforme o usuário rola a página:

- a mídia pode reduzir sua escala;
- passar a ocupar um espaço mais editorial;
- ganhar margens e cantos arredondados;
- revelar texto institucional e a história desde 1975;
- preparar a transição para seções seguintes.

**Intenção:** começar com presença de marca e terminar em proximidade e história.

### Regras para esta interação

- Não sequestrar o scroll.
- Não exigir que a animação finalize para o usuário continuar.
- Não mover elementos de forma desorientadora.
- Manter o CTA comercial sempre disponível no header durante a animação. O H1 e os CTAs da primeira dobra podem subir e perder opacidade suavemente, apenas depois de terem sido vistos, e o H1 permanece no HTML.
- Implementar fallback estático para `prefers-reduced-motion`.
- Avaliar impacto no LCP e em aparelhos menos potentes.
- Priorizar `transform` e `opacity` em vez de animações de layout dispendiosas.

### Mobile

Não replicar mecanicamente a coreografia desktop. Versão mobile pode ser mais simples, com excelente legibilidade e poster estático caso vídeo prejudique experiência.

## 8. Serviços: solução visual prioritária

**Problema a resolver:** apresentar seis serviços de modo moderno, sem tornar a navegação confusa.

### Desktop — lista editorial + painel contextual

Visual desejado:

```text
SERVIÇOS

01  Abertura de Empresas       ┌──────────────────────────┐
02  Escrituração Fiscal       │                          │
03  Assessoria Trabalhista    │   Mídia/descrição        │
04  Folha de Pagamento        │   do serviço ativo       │
05  Assessoria Contábil       │                          │
06  Serviços Societários      └──────────────────────────┘
```

- Todos os títulos descobríveis.
- Item ativo com hierarquia visual clara.
- Painel mostra descrição, benefício, mídia e CTA relacionado.
- Hover pode atualizar visualização, mas **clique e foco também devem funcionar**.
- Respeitar teclado, toque e usuários sem hover.

### Mobile — accordion

- Seis títulos visíveis no fluxo vertical.
- Abertura revela resumo e CTA.
- Interação por toque e teclado.
- Ícone de expansão acessível e estados previsíveis.
- Não exigir gestos horizontais para encontrar serviços.

Evitar seis cards quase idênticos, carrossel obrigatório ou elementos cuja única função é esconder informação.

## 9. Outras seções e direção composicional

### Necessidades do empresário (removida da Home)

Decisão da V01 da arquitetura: esta seção não faz parte da Home.

### Diferenciais

Preferir três argumentos sólidos, com evidência quando houver. Alternar fotografia, escala tipográfica e pequenas informações de apoio.

### História e pessoas

Composição editorial, imagens de arquivo ou retratos reais, narrativa curta. A história deve criar confiança, não parecer uma linha do tempo interminável.

### Prova social

Depoimentos reais e logos autorizados. Se não existirem, não fabricar placeholders que possam ser confundidos com fatos.

### Conteúdos

Cards editoriais simples, boas imagens quando existirem, título legível, categoria/data quando úteis e clareza no clique.

### CTA final

Mensagem direta, contraste visual, opção de WhatsApp e/ou formulário curto.

## 10. Motion e microinterações

### Filosofia

Motion deve orientar atenção, mostrar relações, dar feedback e reforçar percepção de acabamento. **Não animar tudo por animar.**

### Durações orientativas

- Hover e microinterações: 180–300 ms.
- Transições maiores: duração ajustada à distância e ao contexto.
- Easing discreto e natural; evitar bounce excessivo.

### Locais apropriados

- Hero em dois tempos;
- lista de serviços e mudança de painel;
- abertura de accordion;
- botões, links, setas e menu;
- revelação pontual de imagem ou conteúdo.

### Padrão de motion e carregamento (obrigatório em toda interface)

Base: skill **Design Motion Principles** ([kylezantos/design-motion-principles](https://github.com/kylezantos/design-motion-principles)), em modo _Create_. Para um site institucional e comercial, o peso é: **Jakub Krehel** (acabamento sutil) como principal, **Jhey Tompkins** (expressão) como secundário e **Emil Kowalski** (contenção) em formulários e navegação.

| Necessidade        | Padrão                                                                                                                                                                                                                                                                                              |
| ------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Skeleton**       | Toda mídia carregada sob demanda (foto, vídeo, imagem de artigo, logo de cliente) mostra um skeleton no tamanho final, sem deslocar o layout. Texto que já vem no HTML **não** recebe skeleton: atrasaria a leitura e o LCP. Conteúdo buscado depois do carregamento da página também usa skeleton. |
| **Lazy loading**   | Imagens e vídeos abaixo da primeira dobra usam `loading="lazy"` e `decoding="async"`. A mídia da Hero nunca é lazy: ela é o LCP e usa `fetchpriority="high"`.                                                                                                                                       |
| **Entrada**        | Opacidade + deslocamento curto (8–16 px) + blur (4–6 px → 0), com easing de desaceleração (`--ease-out`). Seções: ~750 ms; componentes: ~450 ms. Atrasos em sequência de 40–80 ms entre irmãos.                                                                                                     |
| **Saída**          | Sempre mais curta e discreta que a entrada: ~200 ms, só opacidade ou deslocamento mínimo, easing de aceleração (`--ease-in`).                                                                                                                                                                       |
| **Carregamento**   | Ações que esperam resposta (envio de formulário) mostram indicador no próprio botão, bloqueiam reenvio e usam `aria-busy`. Resultado entra com ícone de sucesso ou erro.                                                                                                                            |
| **Progresso**      | Barra de progresso de leitura no header; barra de tempo em avisos que somem sozinhos; indicadores contínuos usam easing linear.                                                                                                                                                                     |
| **Toque e clique** | Botões respondem com `scale(.97)` em ~160 ms.                                                                                                                                                                                                                                                       |

**Regras que valem para todos os casos:**

- Frequência decide a intensidade: o que acontece uma vez por visita (entrada da Hero) pode ter mais presença; o que se repete muito (hover nos serviços) é rápido; **ações feitas pelo teclado não animam**.
- Animar só `transform`, `translate`, `scale`, `opacity` e `filter`. Exceção documentada: altura do accordion via `grid-template-rows`.
- Nada de animação em loop para chamar atenção. Loops só como indicador de carregamento.
- Nunca partir de `scale(0)`; mínimo `scale(.9)`.
- Toda animação tem caminho para `prefers-reduced-motion`: o estado final aparece direto, sem perder conteúdo nem função.
- Tokens no CSS: `--ease-out`, `--ease-in`, `--dur-press`, `--dur-exit`, `--dur-enter`, `--dur-reveal`.

### Estratégia técnica

Investigar primeiro as capacidades do projeto. Considerar CSS scroll-driven animations, bibliotecas já instaladas ou GSAP **somente quando a complexidade justificar**. Não adicionar dependências automaticamente.

Com ou sem JS/motion, conteúdo e CTA devem continuar disponíveis.

## 11. Componentes de UI

### Header

Logo + links + CTA. Menu mobile acessível. Sticky header opcional, desde que discreto e não reduza espaço útil excessivamente.

### Botões

Três tipos possíveis: primário, secundário e link com seta. Contraste claro, foco visível, estados consistentes e rótulos objetivos.

### Ícones

Linha minimalista, stroke consistente, mesma família. Evitar misturar estilos 3D, preenchidos e lineares sem critério.

### Cards

Só utilizar quando o agrupamento de informação justificar. Não transformar toda seção em grid de cartões.

### Formulários

Labels reais, campos necessários, validação compreensível, estados de carregamento/erro/sucesso e consentimento quando necessário. Não exigir dados sem benefício comercial ou operacional.

## 12. Responsividade

Validar pelo menos estas larguras:

`360`, `390`, `430`, `768`, `1024`, `1280`, `1440` px.

Mobile first significa **redesenhar comportamento e hierarquia** quando necessário, não apenas empilhar blocos do desktop.

Checklist mínimo:

- nenhum overflow horizontal acidental;
- textos legíveis e sem cortes;
- menus e accordions acessíveis;
- CTAs com alvo de toque confortável;
- imagens com enquadramento adequado;
- formulários utilizáveis sem zoom forçado;
- sem efeitos que comprometam scroll e leitura.

## 13. Estados, acessibilidade e performance

Cada componente interativo deve contemplar o que for aplicável:

`default`, `hover`, `focus-visible`, `active`, `disabled`, `loading`, `error`, `success`.

Aplicar HTML semântico, contraste adequado, foco visível, descrição de controles, navegação por teclado e respeito a `prefers-reduced-motion`.

Priorizar Core Web Vitals (LCP, INP, CLS), minimizar JS desnecessário e carregar imagens/vídeos de forma adequada. Não sacrificar experiência real por uma captura de tela bonita.

## 14. Elementos a evitar

- Carrosséis automáticos;
- sliders meramente decorativos;
- vídeos com áudio automático;
- jargão e blocos longos sem hierarquia;
- excesso de cards;
- gradientes SaaS genéricos;
- glassmorphism gratuito;
- ícones 3D de banco;
- sombras pesadas;
- parallax agressivo;
- scroll hijacking;
- cursor customizado sem função;
- loaders longos;
- menus experimentais difíceis de usar;
- conteúdo essencial oculto por hover.

## 15. O que está definido x o que ainda precisa ser validado

### Direções já estabelecidas

- Preservar marca e história do Corintiano;
- experiência moderna, editorial e humana;
- foco em mobile e conversão;
- Hero imersiva com possível transição em dois tempos;
- serviços em lista editorial no desktop e accordion no mobile;
- fotografia real e motion intencional;
- referências: Facilite e Contabilizei.

### Pendências antes de consolidar o design system

- [ ] Receber os arquivos oficiais da marca;
- [ ] Confirmar paleta HEX e suas aplicações;
- [ ] Definir e aprovar fontes da interface;
- [ ] Reunir e selecionar fotos e vídeos reais;
- [ ] Aprovar headlines, CTAs e textos;
- [ ] Confirmar dados de contato e provas sociais;
- [ ] Validar layouts e comportamentos no Figma;
- [ ] Validar stack e ferramentas de motion já existentes no projeto.

## 16. Critérios de aprovação

Antes de considerar um componente pronto:

1. **Marca:** ainda parece o Corintiano?
2. **Hierarquia:** em cinco segundos é possível compreender a mensagem?
3. **Negócio:** há um próximo passo claro?
4. **Mobile:** a solução funciona em telas pequenas?
5. **Motion:** o movimento melhora a experiência?
6. **Performance:** o resultado continua rápido?
7. **Acessibilidade:** funciona por teclado e com movimento reduzido?

Se alguma resposta for não, revisar ou simplificar antes de finalizar.
