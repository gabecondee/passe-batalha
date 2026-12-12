# Design system — Passe de Batalha

Fonte única de verdade para a interface. O agente lê o `AGENTS.md` da raiz, que aponta para cá.

## Permanente (continua valendo depois do refactor)

| Documento | Conteúdo |
| --- | --- |
| [DESIGN.md](DESIGN.md) | Direção visual, tokens (claro/escuro), cor por significado, tipografia, proibições |
| [COMPONENTS.md](COMPONENTS.md) | Catálogo de componentes e padrões de composição |
| [CONVENTIONS.md](CONVENTIONS.md) | Nomenclatura, regras de texto, glossário do produto |
| [STRUCTURE.md](STRUCTURE.md) | Onde cada arquivo vive |
| [UX.md](UX.md) | Princípios, gabarito de tela, padrões confusos, níveis A/B/C |

## Temporário (apague ou arquive ao concluir a migração)

| Documento | Conteúdo |
| --- | --- |
| [migration/MIGRATION.md](migration/MIGRATION.md) | Plano, ordem, definição de "pronto" e status |
| [migration/UX_AUDIT.md](migration/UX_AUDIT.md) | Diagnóstico e propostas por módulo; decisões pendentes |
| [migration/PROMPTS.md](migration/PROMPTS.md) | Prompts prontos para cada tarefa |
| `migration/audit/` | Relatórios de auditoria `00`–`07` |
| `migration/screens/` | Capturas `before/` e `after/` |

## Trava de CI

`scripts/diagnostics/check-design.mjs` impede novas violações; o baseline fica em `scripts/diagnostics/design-baseline.json`. Será encadeado em `npm run validate` ao final da tarefa T2.
