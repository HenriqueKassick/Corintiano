# AGENTS.md

> Instruções para qualquer agente de IA que trabalhe neste repositório, de qualquer modelo ou ferramenta.

A fonte única de instruções do projeto é o [`CLAUDE.md`](CLAUDE.md). Apesar do nome, ele vale para todos os agentes. Leia o arquivo inteiro antes de qualquer tarefa. Se este resumo e o `CLAUDE.md` divergirem, o `CLAUDE.md` prevalece.

## Fluxo obrigatório de trabalho

Detalhes na seção 16 do `CLAUDE.md`.

1. **Issue primeiro:** toda tarefa que altera arquivos começa com uma Issue no GitHub, classificada como Correção (`correcao`), Melhoria (`melhoria`) ou Nova função (`nova-funcao`). Antes de criar, procure se já existe uma aberta.
2. **Uma branch por Issue:** `<tipo>/<numero-da-issue>-<slug>`, criada a partir de `main`.
3. **Pull Request:** um PR por Issue, contra `main`, com `Closes #<numero>` na primeira linha da descrição.
4. **Qualidade:** todo código passa por Biome, Commitlint, Knip, contrato de arquitetura, Vitest, Playwright e Codecov, com observabilidade via Sentry e OpenTelemetry (seção 17 do `CLAUDE.md`).
5. **Deploy:** só pelo merge de um PR revisado. Nada vai direto para `main`, e agentes não fazem merge sem aprovação explícita de uma pessoa.
