# STRUCTURE.md — Estrutura do projeto

> Princípio: **evoluir a estrutura atual, sem mudança em massa.** A organização por domínio (`components/<módulo>`) já funciona. O problema não é a árvore, é o que falta nela (primitivas, peças de jogo, estados) e o excesso dentro das páginas.

## Árvore alvo (`src/`)

```text
src/
├── components/
│   ├── ui/            # primitivas shadcn (button, card, badge, progress, drawer...). Sem regra de negócio
│   ├── game/          # XpBar, LevelBadge, AreaBadge, DifficultyPips, RarityBadge, RankBadge,
│   │                  # BossHealthBar, Celebration, StatTile  (+ HexagonRank, LevelUpOverlay movidos de ui/)
│   ├── layout/        # AppShell, Sidebar, BottomNav, SiblingTabs, PageHeader, PageSection,
│   │                  # PageState, EmptyState, ErrorState, ResponsiveDialog, NumberStepper
│   └── <módulo>/      # achievements, agenda, auth, bosses, dashboard, diet, inventory, journal,
│                      # missions, onboarding, ranking, settings, skills, training  (como hoje)
├── pages/             # só composição: busca dados via hook + monta componentes do módulo
│   └── settings/
├── styles/
│   └── tokens.css     # ÚNICO lugar com valores de cor, raio, sombra (claro e escuro)
├── contexts/ hooks/ services/ lib/ integrations/ types/ data/   # sem mudança estrutural
└── index.css          # @tailwind + base + utilitários mínimos (meta ≤ 120 linhas; hoje 616)
```

Fora de `src/`: `docs/design-system/` (estes documentos; `migration/` é temporário), `scripts/diagnostics/check-design.mjs` + `scripts/diagnostics/design-baseline.json`, `AGENTS.md` na raiz. Confirme o local do `tailwind.config.ts` (hoje `config/tailwind.config.ts`) e mantenha-o referenciado no `components.json` do shadcn.

## Onde colocar cada coisa

| Se é... | Vai para |
| --- | --- |
| Controle genérico (botão, campo, modal) | `components/ui/` |
| Algo que só existe por causa do jogo (XP, nível, área, raridade, chefão) e é usado em mais de um módulo | `components/game/` |
| Estrutura de página, navegação, estados | `components/layout/` |
| Peça usada em **um** módulo (ex.: `MissionCard`) | `components/<módulo>/` |
| Peça usada em **dois ou mais** módulos | promover para `game/` ou `layout/` — **não** importe de um módulo para outro |
| Bloco declarado dentro de um arquivo de página e com mais de ~40 linhas | extrair para `components/<módulo>/` |
| Valor de cor, raio, sombra | `styles/tokens.css` |
| Configuração de domínio (áreas, dificuldade, raridade) | `lib/*Config.ts`, **sem classes de cor literais**: só nome de token |

Conhecidos transversais para promover: `Calendar` (agenda, diário, missões), checklist diário (`MissionDailySteps`, `DailyMissionRow`), `WorkoutResultDialog`, `WaterIntake`.

## Páginas: composição, não implementação

Uma página tem, em ordem: hooks de dados → `PageHeader` → controles de filtro → `PageState` → lista/seções de componentes do módulo → diálogos. Limite: **300 linhas**. Acima disso, extraia por seção durante a migração da página.

Maiores candidatos (da auditoria, linhas): `OnboardingWizard` 1356 (separar por etapa em `onboarding/steps/`) · `TrainingDay` 777 · `BossDetail` 667 · `Dashboard` 536 · `Shop` 478 · `Diet` 443 · `Journal` 436 · `Agenda` 384 · `Bosses` 375. Contextos grandes (`BossContext` 721, `GameContext` 501) são lógica: **não** mexa neles em tarefa visual.

## Rotas

**Manter as URLs atuais** (PWA instalado, links, e-mails, retorno do OAuth do Google dependem delas). O que muda é o **rótulo** e o **agrupamento no menu**, não o caminho. Se alguma URL precisar mudar, deixe `<Navigate replace>` da antiga. A definição de navegação (grupos, rótulos, ícones, rotas) fica **num único arquivo**, `lib/navModules.ts`, lido por `Sidebar`, `BottomNav` e `SiblingTabs`.

Higiene de rotas (da auditoria): `/profile` e `/settings/profile` duplicam o conceito; `/settings/data` é alias de `/settings/account`; `/onboarding-preview` está público. Ver `UX_AUDIT.md`.

## Testes

Mantenha os testes existentes verdes. Migração visual não deve quebrar teste de comportamento: se um teste depende de classe/texto que mudou, atualize o teste **para o novo texto do glossário**, não o contrário. Componentes novos de `ui/`, `game/` e `layout/` ganham ao menos um teste de renderização/estado (loading, vazio, erro, variantes).
