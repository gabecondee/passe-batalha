# MIGRATION.md — Plano, status e definição de "pronto"

> Fluxo: **decisões → fundação → piloto → migração por página → limpeza e travas.** Uma tarefa por chat, um commit por tarefa. Atualize a tabela de status ao concluir cada uma.

## Definição de "pronto" (toda página)

- [ ] `npm run check:design` sem violações novas **e 0 violações no arquivo** (cores literais, paleta Tailwind, arbitrários, glow, gradiente, blur, loops, caixa alta, legado)
- [ ] Só componentes de `ui/`, `game/`, `layout/` (nenhum card, modal, botão, filtro, stepper local)
- [ ] `PageHeader`, `PageState` (loading, vazio, erro) presentes
- [ ] Textos conforme `CONVENTIONS.md` (português, sentence case, glossário)
- [ ] Funciona em **375, 768 e 1280px**, **claro e escuro**, sem rolagem horizontal
- [ ] Alvos de toque ≥ 44px, foco visível, modais com foco e `Esc`
- [ ] Movimento respeita `prefers-reduced-motion`
- [ ] `tsc`, `lint`, `test`, `build` verdes; lógica de negócio **inalterada**
- [ ] Código morto removido; arquivo ≤ 300 linhas (ou justificativa)
- [ ] Linha atualizada nesta tabela + captura antes/depois anexada ao PR

## Fases

### Fase 0 — Preparação
- [x] Auditoria (`docs/design-system/migration/audit/00–07`)
- [x] Documentos (`docs/design-system/`, `AGENTS.md`, `scripts/diagnostics/check-design.mjs`)
- [ ] Branch `refactor/design-system` + **preview deploy** da branch (há `vercel.json`)
- [ ] Capturas de todas as telas atuais (375 e 1280) em `docs/design-system/migration/screens/before/`
- [ ] Rodar `npm test` e anotar o estado inicial (verde? quais falham?)

### Fase 1 — Decisões (você)
Fechar D1–D8 (`UX_AUDIT.md §9`). Se alguma mudar, atualize `DESIGN.md`/`UX.md` **antes** de começar a Fase 2.

### Fase 2 — Fundação (uma tarefa por item, nesta ordem)

| Tarefa | Entrega | Critério de aceite |
| --- | --- | --- |
| **T1 Tokens e tema** | `styles/tokens.css` (claro/escuro), `tailwind.config.ts` conforme `DESIGN.md §11`, `next-themes` com `class`, fonte Nunito auto-hospedada, `index.css` enxuto, `legacy.css` **temporário** mapeando tokens antigos (`--physical`, `--legendary`…) para os novos, `theme-color` do `<meta>` e do manifest PWA | App abre em claro/escuro/automático; 6 temas e `ThemeContext` removidos; páginas legadas funcionam (aparência aproximada); service worker não serve CSS antigo (versão do cache atualizada) |
| **T2 Trava** | `scripts/diagnostics/check-design.mjs`, baseline inicial, script `check:design` no `package.json`, a ser encadeado em `npm run validate` e no CI ao concluir a T2 | `npm run check:design` passa; criar uma violação o faz falhar |
| **T3 Primitivas** | `card`, `badge`, `progress`, `skeleton`, `switch`, `separator`, `avatar`, `drawer`, `toggle-group`; `button`/`input`/`select`/etc. alinhados (alturas, raios); Sonner único | Catálogo de `COMPONENTS.md` implementado; página temporária `/__ui` (só em dev) mostra todas as variantes em claro/escuro |
| **T4 Peças de jogo** | `game/*` (`XpBar`, `LevelBadge`, `AreaBadge`, `DifficultyPips`, `RarityBadge`, `RankBadge`, `RewardChip`, `BossHealthBar`, `StatTile`, `Celebration`); `areaConfig` unificado (fim das 2 paletas); `missionDifficultyConfig` sem cor | Visíveis em `/__ui`; nenhuma classe de cor literal nos arquivos de config |
| **T5 Layout e estados** | `AppShell`, `PageHeader`, `PageSection`, `PageState`, `EmptyState`, `ErrorState`, `ResponsiveDialog`, `NumberStepper`, `FilterChips`, `SegmentedControl` | Em `/__ui`; `MotionConfig reducedMotion="user"` na raiz |
| **T6 Navegação** *(requer D3)* | `navModules.ts` como fonte única; `Sidebar`, `BottomNav` (≤ 5), `SiblingTabs`; rótulos em português | Todas as rotas alcançáveis; Loja e telas órfãs com entrada; URLs inalteradas |

### Fase 3 — Piloto: **Missões**
Escolhida por ser o núcleo de uso diário, exercitar quase todos os componentes (cards, filtros, formulário, estados, game) e já ter problemas claros (M1–M8). Implementar a proposta de `UX_AUDIT.md §1` (nível B **aprovado**). **Pare e revise você mesmo** antes de seguir: ela vira a referência viva e o custo de mudar depois é muito maior.

### Fase 4 — Migração por página (ordem)

Critério: reaproveitar o que o piloto criou e atacar primeiro o que o usuário vê todo dia.

| # | Página / módulo | Principais componentes reaproveitados | Observações |
| --- | --- | --- | --- |
| 1 | Início | `MissionCard`, `XpBar`, `StatTile`, lista "Hoje" | nível B aprovado antes |
| 2 | Detalhe de missão | `Card`, `Celebration`, `Tabs` | |
| 3 | Chefões + detalhe + questionário | `BossHealthBar`, `ResponsiveDialog` | quebrar `BossDetail` (667) |
| 4 | Habilidades | `FilterChips`, `AreaBadge`, `NumberStepper` | |
| 5 | Conquistas | `RarityBadge`, `ResponsiveDialog` | remove 2 modais artesanais |
| 6 | Loja | `ResponsiveDialog`, `RewardChip`, `PageState` | usa `isLoading` do catálogo |
| 7 | Ranking · Perfil · Inventário | `RankBadge`, `Avatar`, `StatTile` | Inventário vira só recursos (C) |
| 8 | Agenda | `Calendar`, `FilterChips` | |
| 9 | Treino + dia do treino | `NumberStepper`, `Progress` | quebrar `TrainingDay` (777) |
| 10 | Dieta + refeição | `Progress`, `NumberStepper` | |
| 11 | Finanças | `Tabs`, `StatTile` | |
| 12 | Diário | `Calendar` | |
| 13 | Configurações (hub + subtelas) | `SegmentedControl`, `Switch` | remove `ThemeSelector` e aba Aparência |
| 14 | Auth · esqueci/redefinir senha · 404 · legais · landing | `FormField`, `Card` | |
| 15 | Onboarding | `FormField`, `Progress` | **extrair `steps/` antes** de estilizar |

### Fase 5 — Limpeza e travas
- [ ] Remover `legacy.css`, `fantasy-card`, `ThemeContext`, `ThemeSelector`, `use-toast`/`toaster` Radix, código morto (`MissionFilterBands`, `MissionListRow` se confirmados)
- [ ] `npm run check:design -- --update-baseline` → baseline vazio (`{}`)
- [ ] CI falha em qualquer violação (sem baseline)
- [ ] Regras ESLint complementares: `no-restricted-imports` (componentes legados), `jsx-a11y/click-events-have-key-events` e `no-static-element-interactions`
- [ ] Capturas "depois" e comparação final
- [ ] Revisar `DESIGN.md`/`COMPONENTS.md` com o que mudou na prática

## Status

Legenda: ⬜ não iniciado · 🟨 em andamento · ✅ pronto

| Item | Status | PR / commit | Antes / depois | Notas |
| --- | --- | --- | --- | --- |
| T1 Tokens e tema | 🟨 | | `/__ui` em claro/escuro | Implementada. Seletor com 3 modos, Nunito e precache versionado. Falta conferir a atualização em uma instalação do PWA. |
| T2 Trava | ⬜ | | | |
| T3 Primitivas | 🟨 | | `/__ui` em claro/escuro | Primitivas e `FormField` implementados e testados. Código novo usa Sonner. Toast Radix fica para a limpeza final. |
| T4 Peças de jogo | 🟨 | | `/__ui` em claro/escuro | Escopo reduzido implementado (`AreaBadge`/`AreaIcon`, `DifficultyPips`, `XpBar`, `LevelBadge`, `StatTile`). `ReorderButton` movido. `BossHealthBar` foi adicionada na migração do detalhe de chefão. Demais peças, `HexagonRank` e `LevelUpOverlay` ficam para outro trabalho. |
| T5 Layout e estados | 🟨 | | `/__ui` em claro/escuro | Componentes e `MotionConfig` implementados. `MainLayout` continua como shell. |
| T6 Navegação | 🟨 | | Capturas em 375, 768 e 1280 px, claro e escuro | Sidebar desktop recolhível com fixação, perfil, tema e saída. Barra inferior conserva os sete destinos, com rótulos em português, estado ativo e foco visíveis. As duas barras usam a mesma definição em `navModules.ts`. Zero violações nas barras, 260 testes e build aprovados. `validate` parou em dois erros de lint preexistentes no Supabase. Conferência visual autenticada, D3 e abas irmãs pendentes. |
| Missões (piloto) | 🟨 | | Capturas autenticadas pendentes | Lista única com filtros de situação e área, Ativas selecionada na primeira aba, abas distribuídas pela largura da lista e limites sob demanda. Criar missão mantém horário e etapas na seção opcional. Na edição, o horário fica à vista. O corpo dos formulários rola com o rodapé fixo. A confirmação de criação e edição aparece no próprio formulário, preservando o rascunho em falhas recuperáveis. No Edge com dados simulados, foram conferidos lista, filtros, rolagem, rodapé, calendário, Esc e retorno de foco em 375, 768 e 1280 px, em claro e escuro. Zero violações nos arquivos migrados. TypeScript, 256 testes e build passaram. `validate` parou no lint preexistente do Supabase. Pendem sessão autenticada e teclado móvel real. Ação diária no cartão e dificuldades lotadas desabilitadas no seletor seguem como propostas B. |
| Início | ⬜ | | | |
| Detalhe de missão | ⬜ | | | |
| Chefões | 🟨 | | Capturas autenticadas pendentes | Coleção `/bosses` migrada, com resumo compacto, criação no cabeçalho ou acima da navegação móvel e aba Derrotas com os registros mais recentes disponíveis. A ação de hoje abre pelo cartão elegível (B1), e o questionário mantém as seis etapas em diálogo responsivo (B3). Aba Derrotas, posição da criação, histórico, ação diária, questionário, cancelamento, Esc e foco conferidos no Edge com dados simulados em 375, 768 e 1280 px, em claro e escuro. Zero violações nos arquivos migrados. TypeScript, 265 testes e build passaram. Pendem os estados reais de carregamento, erro e vazio da coleção, a conferência autenticada e o lint preexistente do Supabase. O Bestiário em `/bosses/:id` usa `ResponsiveDialog`, com regras primeiro e história por último. A orientação sobre a Arena foi retirada. Morthzul, Oculus Somnus e Nargul foram cobertos por testes e conferidos no Edge em 375, 768 e 1280 px, em claro e escuro, com dados locais. O novo diálogo tem zero violações; a dívida do detalhe caiu em 17. TypeScript, 269 testes e build passaram após essa etapa. O restante do detalhe foi migrado para a mesma rota dos três chefões predefinidos e dos personalizados. A ação diária elegível aparece no cabeçalho ou acima da navegação móvel (B1). O detalhe usa PageHeader, barra de vida com percentual, calendário com alvos de 44 px e diálogos do catálogo. No Edge com dados simulados, as quatro variantes passaram pela checagem de largura, alvos e visibilidade da ação em 375, 768 e 1280 px nos dois temas. Esc e retorno de foco do atalho do dia também passaram. Zero violações nos arquivos migrados. TypeScript, 274 testes e build passaram. Pendem as capturas e a conferência autenticada, os estados reais de carregamento e erro do contexto e o lint preexistente do Supabase. Consultar bestiário foi movido para o cabeçalho junto da ação de batalha no desktop. No celular, o retrato e seus dados ficam centralizados, Consultar bestiário aparece alinhado ao título com a variante ghost e a ação principal permanece acima da navegação. Posição, quebra de título longo, Esc e retorno de foco do Bestiário conferidos no Edge com dados simulados em 349, 375, 768 e 1280 px nos dois temas. TypeScript, 277 testes e build passaram nesta revisão. Concentrar as regras de XP no Bestiário durante a campanha segue como proposta B. |
| Habilidades | 🟨 | | Capturas autenticadas pendentes | Lista com filtro por área, criação visível e confirmação de exclusão. O botão “Ver progresso por área” abre o radar antes dos filtros e preserva a seleção ao fechar. Tela e componentes migrados com 0 violações. Lista, formulário e abertura do radar conferidos no Edge com dados simulados em 375, 768 e 1280 px, em claro e escuro. Pendentes: carregamento e erro próprios da consulta de habilidades, ajuste visual e acessível do radar compartilhado e reorganização da ajuda (nível B). `validate` bloqueado pelo lint preexistente no Supabase. |
| Conquistas | 🟨 | | Capturas antes/depois pendentes em 375, 768 e 1280 px, claro e escuro | `/achievements` usa resumo único com barra de progresso (B aprovado), chips de seleção exclusiva, coleção responsiva e detalhe com `ResponsiveDialog`. As seis raridades aparecem em texto, incluindo Incomum. No Edge com dados simulados, grade, filtro, progresso, alvos de 44 px, foco, Esc e retorno à medalha foram conferidos nas três larguras e nos dois temas. Zero violações nos arquivos migrados e 41 a menos no baseline. TypeScript, lint dos arquivos alterados, 299 testes e build passaram. O `validate` parou nos dois erros preexistentes do Supabase. Pendem a conferência autenticada, os estados de carregamento e erro próprios da consulta, `RarityBadge` e a migração da celebração global. |
| Loja | ⬜ | | | |
| Ranking | 🟨 | | Capturas autenticadas pendentes | Ranking migrado com classificação por XP acumulado, sem seletor de período. A lista identifica a linha “Você” e preserva os resultados anteriores se a atualização falhar. Carregamento, vazio e erro cobertos por testes. O resumo usa três indicadores compactos em uma linha, conferidos no Edge nos dois temas e nas três larguras com valor de nove dígitos e posição indisponível. No Edge com dados simulados, a falha com lista anterior passou pelas checagens de largura, foco por teclado, nova tentativa e alvo de 44 px em 375, 768 e 1280 px, nos dois temas. Zero violações nos arquivos migrados, 45 a menos no baseline, TypeScript, lint dos arquivos alterados, 285 testes e build aprovados. Pendem a conferência com sessão autenticada, as capturas antes/depois e o lint preexistente do Supabase. A proposta B de consolidar a posição pessoal no resumo segue pendente. |
| Perfil | 🟨 | | Capturas antes/depois pendentes em 375, 768 e 1280 px, claro e escuro | `/profile` migrado com edição no cabeçalho ou acima da navegação móvel, patente em texto e sequência real de dias. A lista de atributos mantém nível, progresso e XP. O radar duplicado foi removido. Missões e sequência usam os estados que as consultas já expõem. Carregamento e erro próprios de perfil, habilidades e atributos seguem pendentes. Zero violações no Perfil e no cartão do personagem, 52 a menos no baseline. TypeScript, lint dos arquivos alterados, 293 testes e build passaram. O `validate` parou no lint preexistente do Supabase. A troca de foto fica disponível em Editar perfil. Pende a conferência visual. A unificação da leitura com a edição segue como proposta C separada. |
| Editar perfil | 🟨 | | Capturas antes/depois pendentes em 375, 768 e 1280 px, claro e escuro | `/settings/profile` migrado com retorno ao Perfil, ações de foto abaixo do avatar centralizado e botão Salvar alterações acima da navegação móvel (B1). Peso e altura preservam digitação, valor opcional e atalhos −/+ no modo editável do NumberStepper. A página usa PageState no carregamento e mantém a gravação dos dados separada da foto. Zero violações nos arquivos migrados e 11 a menos no baseline. TypeScript, lint dos arquivos alterados, 293 testes e build passaram. O `validate` parou nos dois erros preexistentes de lint do Supabase. Pendem a conferência em navegador, o fluxo autenticado e o tratamento da falha de leitura. A unificação de leitura e edição segue como proposta C. |
| Inventário | 🟨 | | Capturas antes/depois pendentes em 375, 768 e 1280 px, claro e escuro | `/inventory` usa cabeçalho e cards do catálogo e mantém os seis destinos. A mochila estática fica antes dos três indicadores compactos, com rótulo acima do saldo e ícone ao lado do valor. `PageState` mostra carregamento e erro de bloqueadores e fragmentos, com nova tentativa e preservação dos saldos confirmados. No Edge com dados simulados, os estados de conteúdo, carregamento e erro passaram pelas checagens de largura, foco por teclado e alvos de 44 px nas três larguras e nos dois temas. Zero violações na tela e 38 a menos no baseline. TypeScript, lint dos arquivos alterados, 296 testes e build passaram. O `validate` parou nos dois erros preexistentes de lint do Supabase. Pendem a conferência autenticada e os estados próprios de investimentos. Tornar Inventário uma tela de recursos quando a navegação for revista segue como proposta C. |
| Agenda | 🟨 | | Capturas autenticadas antes/depois pendentes em 375, 768 e 1280 px, claro e escuro | `/agenda` usa `PageHeader`, `Calendar` com alvos de 44 px, cartões com situação em texto e `PageState` para os vazios por recorte e para os estados do Google. Criar evento fica no cabeçalho ou acima da navegação móvel (B1). Criação e edição usam `ResponsiveDialog` com `FormField`, e a exclusão pede confirmação (B3). No Edge com dados simulados, foram conferidos layout sem rolagem horizontal, posição da ação, calendário, Esc, cancelamento, exclusão e retorno de foco nas seis combinações. Zero violações nos arquivos migrados e 20 a menos no baseline. Nesta revisão, os três indicadores ficaram na mesma linha, o calendário passou a usar sete colunas de largura uniforme e a opção do Google ficou em linha com o interruptor. As oito combinações de 375, 629, 768 e 1280 px em claro e escuro passaram na conferência com dados simulados no Edge. TypeScript, lint dos arquivos alterados, 305 testes e build passaram. `validate` parou nos dois erros de lint preexistentes no Supabase. Pendem carregamento e erro da leitura geral, fluxo autenticado, sincronização real, teclado móvel e capturas. Consolidar filtros (B2), fixar o retorno ao Inventário (B4) e adicionar abas irmãs da Rotina (C/R1) seguem como propostas. |
| Treino | ⬜ | | | |
| Dieta | ⬜ | | | |
| Finanças | 🟨 | | Capturas autenticadas antes/depois pendentes em 375, 768 e 1280 px, claro e escuro | `/resources` usa cabeçalho e resumo do catálogo, com Registrar lançamento no desktop e acima da navegação no celular (B1). O período filtra resumo, lista e distribuição das saídas. Tipo e categoria filtram só a lista, com subtotal para o recorte por categoria (B2). Criação e edição usam `ResponsiveDialog` e `FormField`; a exclusão pede confirmação (B3). Na lista, os valores de entradas são verdes e os de saídas, vermelhos, com sinais e rótulos. Os tipos são centralizados na criação, e os valores aparecem com duas casas decimais ao sair do campo. Na edição, a ação Excluir tem texto vermelho. No Edge com dados simulados, passaram as checagens de largura, posição da ação, alvos de toque, validação, Esc, foco, cancelamento e confirmação da exclusão, abas e distribuição nas três larguras e nos dois temas. Contraste dos valores, centralização dos tipos e formatação ao sair do campo passaram nas mesmas seis combinações. O calendário de período personalizado foi conferido também em 375 px nos dois temas, com alvos de 44 px. Zero violações nos arquivos migrados e 30 a menos no baseline. TypeScript, lint dos arquivos alterados, 308 testes e build passaram. `validate` parou nos dois erros preexistentes de lint do Supabase. Pendem a conferência autenticada, as capturas, o teclado móvel real, os estados de leitura do hook (R2) e o feedback baseado no resultado da edição. Abas irmãs da Rotina (R1) seguem como proposta C. |
| Diário de bordo | 🟨 | | Capturas antes/depois pendentes em 375, 768 e 1280 px, claro e escuro | `/journal` segue a hierarquia de Missões. Cabeçalho curto, filtros discretos e lista logo abaixo, com título, data e categoria por registro. Texto e tempo de leitura ficam no detalhe. As orientações permanentes saíram da lista. Título, botão Ver resumo, filtros e lista compartilham a margem esquerda. A ação Voltar fica à direita do cabeçalho. Ver resumo fica antes dos filtros e apresenta os três indicadores em linhas compactas, com rótulos discretos e números alinhados à direita. O formulário de registro usa uma área de texto mais compacta, e o período personalizado mostra Data inicial e Data final. Os pares de campos usam duas colunas no desktop e uma no celular. A criação continua no cabeçalho ou acima da navegação móvel e o período personalizado só é aplicado ao confirmar. PageState distingue o período sem resultados. No Edge com dados simulados, os filtros ficaram em uma linha, sem rolagem horizontal, em 375, 768 e 1280 px nos dois temas. A abertura do resumo, os alvos de 44 px, o rodapé dos formulários, Esc e o retorno de foco foram conferidos nas seis combinações. Zero violações nos arquivos migrados, com o baseline da migração sem alteração nesta revisão. TypeScript, lint dos arquivos alterados, 303 testes e build passaram. O `validate` parou nos dois erros preexistentes de lint do Supabase. Pendem a sessão autenticada, carregamento e erro de leitura e confirmação de gravação baseada no resultado. Fixar o retorno ao Inventário e adicionar abas irmãs à Rotina seguem como propostas. O R8 descreve calendário e agrupamento ausentes na tela atual. |
| Configurações | 🟨 | | Capturas autenticadas pendentes em 375, 768 e 1280 px, claro e escuro | Hub migrado com quatro atalhos e alternância claro/escuro por ícone. Comunidade e o atalho Aparência saíram do hub. A URL direta de Aparência continua disponível com o modo Automático. O resumo do perfil saiu do hub e a edição passou a abrir a partir do Perfil. No celular, o cabeçalho mantém um atalho para a página separada. No Edge com dados simulados, as seis combinações passaram pelas checagens de largura, alvo mínimo de 44 px, foco por teclado e alternância de tema. Zero violações no hub, 12 a menos no baseline, TypeScript, 279 testes e build aprovados. O `validate` parou nos dois erros de lint preexistentes do Supabase. Pendem as capturas e o percurso autenticado. Integrações e Documentos legais também foram migradas, com 0 violações em cada tela e redução adicional de 16 no baseline. No Edge com dados simulados, foram conferidos os estados conectado, não conectado, carregando e erro do Google Agenda, os links de documentos e o retorno ao hub, em 375, 768 e 1280 px nos dois temas. Na revisão das subtelas, TypeScript, lint dos arquivos alterados, 282 testes e build passaram. O cartão do Google Agenda foi simplificado com estado em texto, ação alinhada à direita no desktop e botão neutro para desconectar. A revisão passou pelas mesmas checagens no Edge com dados simulados. Pendem as capturas com sessão autenticada e a validação do OAuth real. |
| Auth / legais / landing | ⬜ | | | |
| Onboarding | ⬜ | | | |

**Validação de T1, T3, T4 e T5.** TypeScript, build e 250 testes passaram. A trava de design passou e o baseline caiu de 1.969 para 1.766 violações, todas em arquivos legados. As quatro linhas seguem em andamento porque `npm run validate` para nos erros preexistentes de `no-explicit-any` em `supabase/functions/generate-boss/index.ts:518` e `supabase/functions/stripe-webhook/index.ts:100`.

A vitrine foi conferida no Edge em 375, 768 e 1280 px, em claro e escuro. Ficaram pendentes as capturas de Aparência com sessão autenticada e a comparação do PWA instalado antes e depois de atualizar.

## Riscos e cuidados

| Risco | Mitigação |
| --- | --- |
| Entre T1 e o fim, páginas legadas ficam "estranhas" | Branch + preview deploy; `legacy.css` aproxima; **não** faça merge em `main` antes de Início, Missões e a navegação estarem prontos |
| Agente "arruma" além do pedido | `AGENTS.md`, escopo por página, níveis A/B/C, revisão do diff por arquivos alterados |
| Regressão de lógica de XP/missões | Testes existentes (`GameContext.xp`, `missionPersistence`, `BossContext`) verdes a cada tarefa; sem edição de contextos/serviços em tarefas visuais |
| PWA servindo versão antiga | Atualizar versão do cache/service worker em T1; testar "atualizar" no app instalado |
| Cor das áreas ficar parecida com semânticas | Revisar na página piloto, em claro e escuro, com texto sempre ao lado |
| Mudar URLs quebra instalados/links | Manter URLs; se mudar, redirecionar |
