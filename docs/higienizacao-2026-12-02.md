# Higienização estrutural — 02/12/2026

Escopo: lotes 1 a 4 da auditoria, aprovados pelo proprietário. Alterações locais
anteriores foram preservadas fora dos commits em cópia privada ignorada pelo Git,
com manifesto SHA-256 e patches. Branch: `codex/higienizacao-estrutural`;
referência inicial: `34a64e1`.

## Referência antes das alterações

| Verificação | Resultado |
| --- | --- |
| Build de produção | Passou; saída temporária |
| Vitest | 26 arquivos, 125 testes aprovados |
| ESLint | 63 erros, 27 avisos |
| TypeScript da aplicação | 403 diagnósticos |
| TypeScript da configuração Vite | Sem diagnósticos |
| Análise adicional de declarações não utilizadas | 73 diagnósticos |

O ESLint inicial inclui 19 erros e 8 avisos de `dev-dist`. O build alerta sobre
`@import` de fontes após diretivas Tailwind e chunks grandes. Esses problemas
já existiam. A análise adicional usa `noUnusedLocals` e `noUnusedParameters`
somente na verificação, sem alterar o tsconfig.

## Controle de escopo

`dev-dist` é saída gerada do desenvolvimento PWA; seus quatro arquivos locais foram
preservados e os três anteriormente versionados foram retirados do índice. O ESLint exclui
diretórios locais terminados em `.local`, usados para recuperação privada.

O README substitui o modelo Lovable. Quatro relatórios anteriores recebem avisos
históricos, mantendo seu conteúdo. Os SQLs, migrations, Edge Functions, assets,
dependências e scripts de recuperação permanecem fora das alterações.

## Alterações realizadas

- Removidos `src/App.css` (modelo Vite sem import), `src/test/example.test.ts`
  (apenas `true === true`), `patch.cjs` e `patch.py` (reescritas pontuais antigas do
  onboarding, sem ligação ao build, testes ou deploy). Os hashes foram conferidos
  contra a referência inicial antes da remoção; o Git preserva os conteúdos.
- Adicionada a regra `/dev-dist/` ao Git e excluídas saídas geradas/locais do
  ESLint. A alteração anterior que ignora `.npm-cache` permaneceu fora do commit.
- Substituído o README genérico; identificados como históricos quatro relatórios:
  auditoria de julho, auditoria inicial dos golpes, investigação de outubro e egress.
- Removidos 43 nomes importados sem uso (41 iniciais e dois tipos que ficaram sem
  uso após remover declarações), sem excluir seus módulos ou assets.
- Removidas 14 declarações locais puras, incluindo uma constante dependente
  identificada na segunda passagem. Nenhum hook, componente completo ou callback
  com operação externa foi removido.

### Imports removidos por arquivo

Caminhos abaixo são relativos a `src/`. A evidência foi o diagnóstico do compilador,
com revisão dos módulos importados. A comparação de AST do lote de imports confirmou
que o restante do código dos 17 arquivos daquele lote permaneceu igual.

| Arquivo | Nomes removidos |
| --- | --- |
| `App.tsx` | `DataSettings` |
| `components/ErrorBoundary.tsx` | import default `React` |
| `components/agenda/AddEventDialog.tsx` | `AGENDA_CATEGORIES` |
| `components/dashboard/EnergyCheckin.tsx` | `X` |
| `components/layout/BottomNav.tsx` | `motion`, `AnimatePresence` |
| `components/layout/Sidebar.tsx` | `Menu`, `X` |
| `components/onboarding/OnboardingWizard.tsx` | `Link`, `Sparkles`, `Shield`, `hakimV3`, `hakimOwlRunesAsset`, `hakimOwlMentor`, `hakimOwlSkills`, `hakimOwlSummary`, `hakimSummaryOwlAsset`, `passeBatalhaLogo` |
| `components/training/TrainingPlanDialog.tsx` | `UserCheck` |
| `hooks/useAgenda.ts` | tipo `WeekDay` |
| `pages/BossDetail.tsx` | `DialogTrigger` |
| `pages/Dashboard.tsx` | `AlertDialog`, `AlertDialogAction`, `AlertDialogCancel`, `AlertDialogContent`, `AlertDialogDescription`, `AlertDialogFooter`, `AlertDialogHeader`, `AlertDialogTitle`, `toast`, `Shield`, `addFragments` |
| `pages/Diet.tsx` | `UtensilsCrossed` |
| `pages/InactiveSubscription.tsx` | import default `React` |
| `pages/Settings.tsx` | `Paintbrush` |
| `pages/Skills.tsx` | `cn` |
| `pages/Training.tsx` | `useEffect`, tipo `MuscleId` |
| `pages/settings/AccountSettings.tsx` | `Trash2`, `AlertTriangle`, `Download` |
| `pages/settings/IntegrationsSettings.tsx` | `Wallet`, `Phone` |

### Declarações locais removidas

| Arquivo em `src/` | Declarações | Evidência de baixo risco |
| --- | --- | --- |
| `components/dashboard/EnergyCheckin.tsx` | `getTodayKey` | Função local sem chamadas; não escreve dados |
| `components/dashboard/SkillsRadar.tsx` | `point`, `MAX` | Função de coordenadas sem chamadas e constante numérica usada apenas nela |
| `components/onboarding/OnboardingWizard.tsx` | `loginMode` | Literal remanescente do fluxo antigo, sem leitores |
| `components/training/TrainingPlanDialog.tsx` | `hasFullBio` | Cálculo booleano descartado; `useMemo` e inicializações mantidos |
| `hooks/useAchievementsData.ts` | `Stats` | Alias de tipo sem consumidores, sem emissão JavaScript |
| `hooks/useAgenda.ts` | `WEEKDAY_TO_INDEX` | Objeto literal sem leitores; outro mapa ativo foi preservado |
| `hooks/useJournal.ts` | `STORAGE_KEY` | String não utilizada; nenhuma chave persistida foi apagada |
| `pages/BossDetail.tsx` | `successCount`, `failCount` | Filtros puros sobre os dias, sem consumo do resultado |
| `pages/Inventory.tsx` | `investDisplay` | Formatação numérica descartada; valor exibido usa outro cálculo |
| `pages/Skills.tsx` | `XP_PER_LEVEL` | Constante numérica sem leitores; regras de XP mantidas |
| `pages/Training.tsx` | `STORAGE_KEY`, `MUSCLE_NAME` | Literal e mapa derivado de catálogo local; redução altera apenas acumulador recém-criado |

A comparação de AST do último lote confirmou que o restante das declarações,
hooks e corpos dos componentes não mudou, descontando os imports relacionados.

## Decisão sobre os 73 diagnósticos iniciais

Foram resolvidos 46 dos diagnósticos iniciais. A remoção de `point` revelou o
diagnóstico adicional de `MAX`, também resolvido. Os 27 restantes foram revisados
e mantidos como pendências, sem desabilitar regras ou alterar o tsconfig:

| Grupo / arquivo em `src/` | Nomes mantidos | Motivo |
| --- | --- | --- |
| Componentes locais do onboarding | `RunicCircle`, `HakimV2`, `ChecklistAnimated`, `HakimBubble`, `HakimMascot`, `RadarChart` | Exclusão de componentes completos fica para avaliação própria |
| `components/layout/Sidebar.tsx` | `isOpen` | Preservar chamada e estrutura de estado do hook |
| `hooks/useAgenda.ts`; `pages/Inventory.tsx` | `missions`; `user` | Preservar consumo de contexto e inicializações |
| `pages/BossDetail.tsx`; `pages/TrainingDay.tsx` | `setTestUnlocked`; `completedWorkoutDetails` | Preservar estado e setters existentes |
| `pages/settings/AccountSettings.tsx` | `step`, `setStep`, `setDeleteInput`, `exportData`, `deleteAccount` | Hooks e callbacks de exportação/exclusão exigem análise específica |
| `pages/Shop.tsx`; `pages/Training.tsx` | `isLoading` em cada arquivo | Não alterar tratamento de estados dos hooks nesta etapa |
| `components/missions/AreaMissionsView.tsx`; onboarding; `pages/ResetPassword.tsx` | `onComplete`, `chosenClass`, `session` | Preservar assinaturas e bindings de callbacks/props |
| `components/ui/calendar.tsx` | `_props` em dois callbacks, `props` no Dropdown | Desestruturação/rest de props exige revisão da integração |
| `components/skills/SkillNode.tsx`; `pages/Bosses.tsx` | `attributeButtonColors`, `areaBadge` | Catálogos ligados a classes Tailwind; evitar alterar geração de estilos |
| `pages/Diet.tsx` | `error` | Tratamento de resposta remota deve ser avaliado separadamente |

## Validação por lote e comparação final

| Momento | Build | Vitest | ESLint: erros / avisos | TypeScript app / config | Não utilizadas |
| --- | --- | --- | --- | --- | --- |
| Referência inicial | Passou | 125 / 125 | 63 / 27 | 403 / 0 | 73 |
| Documentação e configuração | Passou | 125 / 125 | 44 / 19 | 403 / 0 | 73 |
| Quatro resíduos removidos | Passou | 124 / 124 | 44 / 19 | 403 / 0 | 73 |
| Imports removidos | Passou | 124 / 124 | 44 / 19 | 403 / 0 | 40 |
| Declarações locais, incluindo `MAX` | Passou | 124 / 124 | 44 / 19 | 403 / 0 | 27 |

Vitest passou de 26 para 25 arquivos exclusivamente pela remoção do exemplo.
ESLint e TypeScript continuam falhando pelos problemas anteriores. Comparando
arquivo, código/regra e mensagem, sem depender dos números de linha deslocados,
não surgiram novos diagnósticos; os 403 diagnósticos de tipos são os mesmos.
A redução do lint corresponde apenas à exclusão de `dev-dist` da análise.

O build foi gerado fora de `dist`, sem sobrescrever saídas locais anteriores.
Para conferir estilos, foi reconstruída uma cópia isolada do commit inicial com
o hook local preexistente e a mesma configuração de ambiente. O CSS produzido
antes/depois é idêntico por SHA-256. Essa evidência não substitui inspeção visual.

Foram conferidos 200 arquivos protegidos por hash, incluindo Supabase, assets,
lockfiles e arquivos de recuperação. Não houve mudanças. Os seis arquivos locais
preexistentes foram preservados; no `.gitignore`, a comparação desconta somente a
nova regra de PWA, mantendo inclusive os finais de linha anteriores.

### Quantidades

| Medida | Antes | Depois |
| --- | --- | --- |
| Arquivos versionados | 494 | 488 |
| Saídas PWA versionadas | 3 | 0 (cópias locais preservadas) |
| Arquivos TypeScript em `src` | 237 | 236 |
| Imagens locais inventariadas | 119 | 119 |
| Migrations | 14 | 14 |
| Dependências removidas | — | 0 |
| Imports/declarações locais removidos | — | 43 / 14 |

### Commits de implementação

- `a5bb96b`: documentação e retirada da saída PWA do versionamento.
- `9fa2ee2`: quatro resíduos autorizados.
- `151a89d`: imports não utilizados.
- `654708c`: declarações locais puras e imports de tipos relacionados.

Este relatório é concluído em commit próprio de documentação. Não houve push,
merge ou deploy. A árvore de trabalho mantém as alterações locais anteriores.

## Pendências e limites

- Reconciliação completa do Supabase: histórico oficial, migrations, SQLs manuais,
  tabelas, funções, triggers, RLS, índices e demais objetos. Nenhuma alteração
  nessa área foi executada.
- `supabase/.temp/linked-project.json` permanece versionado: é metadado local,
  mas sua retirada requer conferir o procedimento de vinculação por ambiente.
  Não foram encontrados outros caches versionados que justificassem remoção
  automática. Backups e arquivos de incidentes foram preservados.
- Permanecem os 403 diagnósticos TypeScript, 44 erros/19 avisos de lint, os
  avisos de fontes/bundle, componentes candidatos, dependências e assets em revisão.
- Não houve instalação limpa de dependências, publicação, teste em navegador,
  OAuth/pagamentos reais, chamada de APIs pagas ou validação de dados remotos.
  Os testes Deno e os testes administrativos de imagens não foram executados.
  Os 50 testes PostgreSQL isolados da auditoria anterior não foram repetidos:
  SQLs e scripts correspondentes não mudaram.
- A primeira tentativa de aplicar o README encontrou codificação antiga inválida
  em UTF-8. O arquivo foi substituído por texto UTF-8; não houve mudança de runtime.
- Detalhes das verificações, hashes e cópias privadas ficam na pasta local ignorada
  `.hygiene-recovery.local`. Ela pode conter informações administrativas e não
  deve ser adicionada ao Git ou compartilhada como documentação pública.


## Higienização geral executada após a organização do Supabase

Esta seção registra o estado posterior e substitui as pendências de limpeza já
resolvidas nas seções anteriores. Não houve acesso remoto, push, merge ou deploy.

- Gerenciador oficial: npm. Os lockfiles Bun só tinham histórico inicial de julho;
  a instalação local, documentação e comandos usam npm, e o deploy estático publica
  artefatos. Não foi encontrado pipeline Bun. package-lock.json foi atualizado por
  npm uninstall; nenhuma versão dos pacotes mantidos foi alterada.
- Scripts separados em diagnostics/maintenance, preservando executores úteis e
  corrigindo profundidade de caminhos relativos em Node/Python. Documentos de
  imagens e planos históricos foram transferidos para docs.
- Removidos test-base64.ts e test-deno.ts: experimentos de rede/import remoto sem
  consumidores e fora da suíte oficial, substituídos pelos testes das funções reais.
- 61 módulos sem consumidores operacionais foram removidos, incluindo 55 arquivos de
  componentes, três páginas, hook legado e contratos/reexport legados. Verificação
  combinou grafo a partir do app, testes, configs e scripts, rotas explícitas, ausência
  de descoberta dinâmica e busca exata de referências por string. bossData e
  storageImageCache foram preservados por seus consumidores indiretos.
- Nove imagens em files eram cópias exatas (8.35 MiB) de arquivos canônicos
  preservados. O original único hakim.png foi movido a src/assets/originals.
  Os 14 metadados .asset.json sem consumidores também foram retirados.
  Nenhum recurso público, original necessário ao otimizador ou objeto Storage
  foi excluído. O inventário de imagens passa de 119 para 110.
- Adicionados AGENTS.md e .env.example sanitizado, sem valores reais.

### Decisão sobre os itens da raiz

| Item anterior | Ação e justificativa |
| --- | --- |
| .lovable/ | Plano preservado em docs/legacy-lovable-plan.md; pasta vazia removida. lovable-tagger permanece porque participa do Vite em desenvolvimento. |
| .npm-cache/ | Cache regenerável removido fisicamente após instalação limpa; aproximadamente 295 MiB. A CLI administrativa pode ser obtida novamente em cache isolado. |
| .tmp/ | Mantida e ignorada: fixtures privadas de incidentes e runtime isolado PGlite usado nos testes; não é descartável integralmente. |
| .storage-image-optimization/ | Preservada e ignorada: manifestos, arquivos de referência e recuperação de imagens. Pasta de teste vazia removida. Sem destino externo aprovado, não transferir nem excluir backups. |
| .hygiene-recovery.local/ | Preservada e ignorada: snapshots, hashes e recuperação das alterações locais. Logs de validação mantidos; instalação limpa temporária descartada após passar. |
| bun.lock, bun.lockb | Removidos; npm é o gerenciador escolhido e validado por instalação limpa. |
| check-rusthur.ts | scripts/diagnostics/check-latest-bosses.ts; nome identifica finalidade, não pessoa. Não executado contra produção. |
| fix-boss-images.ts | scripts/maintenance/set-default-boss-images.ts; operação administrativa preservada, não executada. |
| test-base64.ts, test-deno.ts | Experimentos obsoletos removidos, com cópia privada e recuperação pelo Git. |
| test-db.mjs | scripts/diagnostics/check-ranking.mjs; consulta manual preservada, não executada. |
| features-pendentes.md | docs/features-pendentes.md, explicitamente histórico/desatualizado. |
| files/ | Nove duplicatas removidas, original único preservado em src/assets/originals; pasta vazia removida. |
| dev-dist/ | Saída PWA ignorada; cópia anterior preservada antes de remover a saída. Pode ser recriada pelas ferramentas de desenvolvimento em execução. |
| dist/ | Build regenerável removido da raiz após cópia privada conferida; builds de validação foram direcionados a pastas isoladas. |
| vercel.json | Mantido: configura rewrites/headers reais para hospedagem alternativa; não há comprovação de abandono de todos os consumidores. |

### Validação

| Verificação | Antes desta etapa | Depois |
| --- | --- | --- |
| Build | Passou | Passou |
| Vitest | 124 / 25 arquivos | 124 / 25 arquivos |
| ESLint erros / avisos | 44 / 19 | 42 / 14 |
| TypeScript app / config | 403 / 0 | 403 / 0 |
| Declarações não utilizadas | 27 | 26 |

Instalação isolada npm ci: passou, com 754 pacotes instalados. Build e Vitest
nessa cópia limpa passaram usando configuração fictícia, sem chaves de produção.
Avisos de depreciação/install scripts do npm foram registrados, sem atualizar
versões para resolvê-los. npm ls retornou sucesso. Comparação de diagnósticos por
arquivo/regra/mensagem, normalizando caminhos movidos: nenhum diagnóstico novo.

Testes adicionais: 11 PostgreSQL de golpes, 32 de XP e sete de recuperação passaram
com PGlite em memória; 22 testes Python do otimizador passaram; contrato de geração
de chefões passou com fetch simulado, gerando seu módulo apenas em pasta privada.
Nenhum script administrativo ou SQL histórico foi executado contra produção.

CSS caiu de 191931 para 149039 bytes. As 433 classes retiradas não correspondem
a tokens estáticos do código mantido, e nenhuma declaração de regra sobrevivente
mudou na comparação de CSS. Não foi realizada inspeção visual em navegador nem
validação de pagamentos, OAuth, APIs pagas ou fluxos autenticados reais.

Cópias anteriores de dist/dev-dist foram verificadas por hash e preservadas antes
da limpeza; não são contadas como espaço líquido recuperado. Foram descartados
309294309 bytes de cache npm antigo e 20462 bytes de bytecode Python. A instalação
isolada criada para esta etapa, de 351422948 bytes, também foi descartada após
a validação; esse último valor não representa ganho contra o estado inicial.
Backups privados continuam ocupando espaço deliberadamente.

### Inventário das remoções de código e metadados

<details><summary>Arquivos removidos nesta etapa</summary>

- `src/components/NavLink.tsx`
- `src/components/achievements/AchievementCard.tsx`
- `src/components/achievements/AchievementsSection.tsx`
- `src/components/bosses/BossCard.tsx`
- `src/components/dashboard/AttributeCard.tsx`
- `src/components/dashboard/MissionPreview.tsx`
- `src/components/dashboard/StreakSeal.tsx`
- `src/components/inventory/CategoryDetailDialog.tsx`
- `src/components/inventory/CategoryGrid.tsx`
- `src/components/inventory/InventoryHero.tsx`
- `src/components/inventory/InventoryItem.tsx`
- `src/components/inventory/InventoryTabs.tsx`
- `src/components/inventory/ItemsGrid.tsx`
- `src/components/missions/AreaCard.tsx`
- `src/components/missions/MissionCard.tsx`
- `src/components/missions/MissionEvolutionChart.tsx`
- `src/components/npc/DialogueBubble.tsx`
- `src/components/npc/NpcGuide.tsx`
- `src/components/ranking/RankingTable.tsx`
- `src/components/skills/SkillNode.tsx`
- `src/components/skills/SkillTree.tsx`
- `src/components/ui/FloatingXp.tsx`
- `src/components/ui/LightningBackground.tsx`
- `src/components/ui/StatGauge.tsx`
- `src/components/ui/accordion.tsx`
- `src/components/ui/alert.tsx`
- `src/components/ui/aspect-ratio.tsx`
- `src/components/ui/avatar.tsx`
- `src/components/ui/badge.tsx`
- `src/components/ui/breadcrumb.tsx`
- `src/components/ui/card.tsx`
- `src/components/ui/carousel.tsx`
- `src/components/ui/chart.tsx`
- `src/components/ui/collapsible.tsx`
- `src/components/ui/command.tsx`
- `src/components/ui/context-menu.tsx`
- `src/components/ui/drawer.tsx`
- `src/components/ui/dropdown-menu.tsx`
- `src/components/ui/form.tsx`
- `src/components/ui/hover-card.tsx`
- `src/components/ui/input-otp.tsx`
- `src/components/ui/menubar.tsx`
- `src/components/ui/navigation-menu.tsx`
- `src/components/ui/pagination.tsx`
- `src/components/ui/progress.tsx`
- `src/components/ui/radio-group.tsx`
- `src/components/ui/resizable.tsx`
- `src/components/ui/separator.tsx`
- `src/components/ui/sheet.tsx`
- `src/components/ui/sidebar.tsx`
- `src/components/ui/skeleton.tsx`
- `src/components/ui/switch.tsx`
- `src/components/ui/table.tsx`
- `src/components/ui/toggle-group.tsx`
- `src/components/ui/toggle.tsx`
- `src/components/ui/use-toast.ts`
- `src/hooks/use-mobile.tsx`
- `src/pages/Paywall.tsx`
- `src/pages/Settings.tsx`
- `src/pages/settings/DataSettings.tsx`
- `src/types/achievements.ts`
- `src/assets/hakim-01.png.asset.json`
- `src/assets/hakim-02.png.asset.json`
- `src/assets/hakim-03-v2.png.asset.json`
- `src/assets/hakim-03.png.asset.json`
- `src/assets/hakim-owl-runes.png.asset.json`
- `src/assets/hakim-summary-owl.png.asset.json`
- `src/assets/mochila.png.asset.json`
- `src/assets/passe-batalha-logo.png.asset.json`
- `src/assets/shop/bloqueio-2x.png.asset.json`
- `src/assets/shop/bloqueio.png.asset.json`
- `src/assets/shop/camiseta.png.asset.json`
- `src/assets/shop/caneca.png.asset.json`
- `src/assets/shop/coqueteleira.png.asset.json`
- `src/assets/star-logo.png.asset.json`

</details>

## Auditoria visual e frontend — 03/12/2026

Auditoria exclusivamente documental em
[auditoria-frontend-2026-12-03/00_RESUMO_EXECUTIVO.md](auditoria-frontend-2026-12-03/00_RESUMO_EXECUTIVO.md),
com 12 documentos, inventários de rotas/componentes, contratos funcionais,
temas, contagens de estilos e evidências de dívida visual. Não houve alteração
do código da aplicação, estilos, configurações, dependências ou banco pela
auditoria. Alterações externas ocorridas durante a execução foram preservadas.

Pendências para o planejamento visual: obter screenshots e validar teclado,
zoom, leitores de tela, responsividade e os seis temas em ambiente isolado;
confirmar contratos de prévia do onboarding e período do ranking; avaliar
contraste, fontes, modais independentes e integração de temas do Sonner.
Nenhuma página foi visualmente validada: a automação de navegador falhou.

Verificação final: `npm run typecheck` aprovado; Vitest com 147 testes em
31 arquivos aprovados; build aprovado com avisos de ordem do `@import` de
fontes e tamanho do bundle; lint manteve 2 erros `no-explicit-any` nas Edge
Functions `generate-boss:518` e `stripe-webhook:100`, além de 11 warnings
de Fast Refresh. Os erros existentes foram documentados, sem correção nesta
etapa. Fluxos autenticados, pagamentos, OAuth, IA e uploads não foram executados.

### Imagens: caminhos canônicos e original preservado

- `files/bloqueio_constancia-1x.png` → `public/images/shop/bloqueio_constancia_1x.png` (cópia idêntica removida).
- `files/bloqueio_constancia-2x.png` → `public/images/shop/bloqueio_constancia_2x.png` (cópia idêntica removida).
- `files/coqueteleira_da_ascensão.jpeg` → `public/images/shop/coqueteleira_da_ascensao.jpeg` (cópia idêntica removida).
- `files/cálice_da_constância.jpeg` → `public/images/shop/calice_da_constancia.jpeg` (cópia idêntica removida).
- `files/hakim.png` → `src/assets/originals/hakim.png` (original movido).
- `files/hakim2.png` → `src/assets/hakim2.png` (cópia idêntica removida).
- `files/Icone 2.png` → `src/assets/passe-batalha-logo.png` (cópia idêntica removida).
- `files/logo.png` → `src/assets/passe-batalha-logo.png` (cópia idêntica removida).
- `files/manto_do_construtor.jpeg` → `public/images/shop/manto_do_construtor.jpeg` (cópia idêntica removida).
- `files/mochila.PNG` → `src/assets/mochila.png` (cópia idêntica removida).

### Dependências removidas

`@hookform/resolvers`, `@radix-ui/react-accordion`, `@radix-ui/react-aspect-ratio`, `@radix-ui/react-avatar`, `@radix-ui/react-collapsible`, `@radix-ui/react-context-menu`, `@radix-ui/react-dropdown-menu`, `@radix-ui/react-hover-card`, `@radix-ui/react-menubar`, `@radix-ui/react-navigation-menu`, `@radix-ui/react-progress`, `@radix-ui/react-radio-group`, `@radix-ui/react-separator`, `@radix-ui/react-switch`, `@radix-ui/react-toggle`, `@radix-ui/react-toggle-group`, `cmdk`, `input-otp`, `react-hook-form`, `react-resizable-panels`, `vaul`, `zod`.

### Movimentações

- `scripts/audit-boss-requests.mjs` → `scripts/diagnostics/audit-boss-requests.mjs`.
- `scripts/audit-storage-egress.mjs` → `scripts/diagnostics/audit-storage-egress.mjs`.
- `scripts/backup-supabase-images.mjs` → `scripts/maintenance/backup-supabase-images.mjs`.
- `scripts/optimize-local-images.py` → `scripts/maintenance/optimize-local-images.py`.
- `scripts/optimize-supabase-images.mjs` → `scripts/maintenance/optimize-supabase-images.mjs`.
- `scripts/optimize-supabase-images.py` → `scripts/maintenance/optimize-supabase-images.py`.
- `scripts/test-boss-trigger.mjs` → `scripts/diagnostics/test-boss-trigger.mjs`.
- `scripts/test-generate-avatar.mjs` → `scripts/diagnostics/test-generate-avatar.mjs`.
- `scripts/test-generate-boss-images.mjs` → `scripts/diagnostics/test-generate-boss-images.mjs`.
- `scripts/test-lourenco-boss-recovery.mjs` → `scripts/diagnostics/test-lourenco-boss-recovery.mjs` (arquivo local, fora do commit).
- `scripts/test-optimize-supabase-images.py` → `scripts/diagnostics/test-optimize-supabase-images.py`.
- `scripts/test-xp-ledger.mjs` → `scripts/diagnostics/test-xp-ledger.mjs`.
- `check-rusthur.ts` → `scripts/diagnostics/check-latest-bosses.ts`.
- `test-db.mjs` → `scripts/diagnostics/check-ranking.mjs`.
- `fix-boss-images.ts` → `scripts/maintenance/set-default-boss-images.ts`.
- `features-pendentes.md` → `docs/features-pendentes.md`.
- `.lovable/plan.md` → `docs/legacy-lovable-plan.md`.
- `scripts/IMAGE_OPTIMIZATION_ROLLOUT.md` → `docs/image-optimization-rollout.md`.
- `scripts/OPTIMIZE_SUPABASE_IMAGES.md` → `docs/optimize-supabase-images.md`.

Permanecem pendentes a baseline completa na stack Docker, declarações locais com
hooks/callbacks/componentes ainda mantidos, confirmação de URLs externas antes de
remover recursos públicos e eventual transferência dos backups a destino privado
aprovado. Supabase, migrations, candidata e Edge Functions não foram alterados;
apenas referências de documentação foram ajustadas. Não foi criado novo relatório.


Fechamento em 03/12/2026: 491 → 405 arquivos versionados; 52 → 30 dependências diretas de runtime. Commits de implementação: c0829c1 (raiz/scripts/npm/regras) e 21b2a47 (módulos, assets e dependências). Este fechamento é registrado em commit separado. Menções aos caminhos antigos na tabela de movimentações são rastreabilidade histórica, não referências operacionais.


## Correção de dívida técnica — 03/12/2026

Execução na branch codex/higienizacao-estrutural. Referência atual executada antes
das correções; logs e cópias anteriores mantidos em diretório privado ignorado.

| Indicador | Antes | Depois |
| --- | --- | --- |
| TypeScript aplicação | 403 | 0 |
| TypeScript configuração Vite | 0 | 0 |
| Declarações não utilizadas (checagem adicional) | 26 | 0 |
| ESLint erros / avisos visíveis | 42 / 14 | 2 / 11 |
| Vitest arquivos / testes aprovados | 25 / 124 | 31 / 147 |
| PostgreSQL em memória | 11 + 32 + 7 aprovados | 11 + 32 + 7 aprovados |
| Build | aprovado, com avisos | aprovado, com os mesmos avisos |
| npm audit, ocorrências / pacotes críticos | 30 / 3 | 29 / 2 |

### Correções e evidências

- Tipos oficiais gerados pelo MCP para public, sem edição manual: 7 tabelas
  incompletas → 30 tabelas, global_ranking e 3 RPCs expostas pelo gerador. Os
  registros fictícios achievements/user_streaks deixaram os tipos; as 11 funções
  do inventário incluem funções trigger, que não são RPCs do PostgREST.
  Projeto confirmado rxkppgpujtxluqyygbvk; role supabase_read_only_user;
  transaction_read_only e default_transaction_read_only ligados. Nenhuma linha
  privada foi consultada. Geração isolada reduziu 403 → 28 diagnósticos.
- Os 28 restantes foram resolvidos por contratos reais de perfil, planos,
  eventos, JSON de bosses e respostas Google Calendar. Validação de JSON fica
  fora dos tipos gerados; dias numéricos em texto e timestamps legados foram
  preservados, com regressões existentes mantidas.
- Agenda: variável id sombreada causava ReferenceError antes da persistência;
  corrigida sem alterar a regra de conclusão. Contadores de atraso passaram a
  usar o relógio da renderização, inclusive quando a lista não muda.
- Refeições: loading não terminava em erro; respostas antigas podiam repor dados
  de outra conta. Cleanup ignora respostas antigas e finally encerra loading.
- Conta: logout só anuncia sucesso após confirmação; erros da consulta de
  assinatura são tratados e respostas de contas anteriores são ignoradas. Datas
  usam as colunas reais, sem fallbacks para campos inexistentes.
- Removidas seis funções de componentes locais não exportadas e sem consumidores
  em OnboardingWizard; callbacks privados de exportação/exclusão de conta e JSX
  já comentado também não tinham caminho executável. Hooks/initializações ativos
  foram preservados. O catálogo histórico bossData continua necessário ao script
  audit-boss-requests e foi mantido com o contrato histórico correto.
- 23 testes novos em seis arquivos cobrem JSON inválido, histórico legado, Agenda,
  concorrência/retry, erros de rede, troca de contas, logout e contratos Google.
  Nenhum teste existente foi removido ou enfraquecido.
- Atualização pontual cross-spawn 7.0.6 → 7.1.2: somente uma entrada de pacote
  mudou no lockfile; nenhuma dependência declarada mudou. npm audit confirmou a
  retirada do aviso [GHSA-ghv9-86vm-4v8m](https://github.com/advisories/GHSA-ghv9-86vm-4v8m).
- npm run typecheck inclui aplicação, declarações sem uso e configuração Vite;
  npm run validate encadeia typecheck, lint, testes e build. README/AGENTS foram
  atualizados. Não há pipeline CI/CD versionado identificado.

### Validações e limites

Typecheck reforçado aprovado. Build e os 147 testes Vitest foram executados
separadamente e passaram. As 50 verificações PostgreSQL usam PGlite em memória,
com fixtures, sem conexão de produção; o teste de recuperação local permaneceu
não rastreado. A validação combinada foi executada e para no lint, corretamente:
ela ainda não está verde. Nenhuma configuração de rigor/exclusão foi enfraquecida.

O maior JS medido foi de 1.804.850 bytes (513.498 gzip) para
1.809.955 bytes (515.041 gzip). Não houve otimização de performance alegada nem
medição de latência real. Permanecem chunk grande e @import das fontes fora da
ordem; corrigir fontes pode alterar aparência e não foi feito automaticamente.

### Pendências específicas

- **Lint:** dois erros no-explicit-any permanecem em generate-boss/index.ts:518
  e stripe-webhook/index.ts:100. Proposta separada: estreitar erros/payloads pelos
  contratos reais e validar com Deno e fixtures de webhook antes de qualquer
  publicação. Edge Functions não foram editadas nem implantadas.
- **Fast Refresh:** 11 avisos em button, sonner e contextos por exports mistos.
  São avisos de desenvolvimento. Não foram ocultados; separar exports exige
  movimentar consumidores e deve ficar em lote próprio, sem refatoração ampla.
- **Supressões antigas:** execução adicional do ESLint com --no-inline-config
  confirmou duas pendências: tick em useAchievementsData:288 e finishWorkout em
  TrainingDay:352. Seis alertas anteriormente suprimidos foram eliminados; não
  foram criadas supressões novas. Antes de modificar as duas restantes, testar
  repetição de desbloqueios após falha e conclusão automática com requisição
  pendente, troca de dia e re-renderizações, evitando crédito duplicado/retry
  involuntário. Não foram removidas dependências mecanicamente.
- **Dependências:** audit final aponta 2 críticas, 8 altas, 18 moderadas e 1 baixa.
  A classificação crítica agrega Vitest/tinypool, ferramentas locais; não prova
  exploração em produção. Correção exige atualização direcionada da cadeia de
  testes em instalação isolada e revisão de compatibilidade; não executar audit
  fix --force. Avisos públicos incluem
  [tinypool](https://github.com/advisories/GHSA-5gmw-xhrv-c9v3) e
  [Vitest/mocker](https://github.com/advisories/GHSA-82fw-gwwq-j7x9).
  cross-spawn vinha de ESLint e Tailwind/Sucrase, não do bundle do navegador.
- **Supabase:** manter a proposta de menor privilégio/search_path para
  handle_new_user e delete_user_account da auditoria existente. Revisar grants
  Cakto/Google e isolamento do ledger em ambiente descartável antes de propor
  DDL. A leitura anterior não demonstrou exclusão arbitrária de contas; funções
  internas de crédito não tinham EXECUTE para anon/authenticated. Nenhuma mudança
  de RLS, grants, função, migration ou candidata foi feita nesta etapa.
- Docker, Deno, psql e pg_dump não foram encontrados no PATH. Docker bloqueia a
  validação integral da candidata, sem bloquear as correções locais concluídas.
  Pagamentos, OAuth real, geração paga, fluxos autenticados e aparência não foram
  validados em produção. Busca textual não encontrou service_role no frontend;
  isso não substitui uma avaliação completa de segurança.

As alterações locais anteriores em .gitignore/useSubscriptionStatus.ts foram
preservadas; o hash SHA-256 do hook coincide com a cópia inicial. Os dois arquivos
locais de recuperação continuam fora dos commits. Não houve push, merge ou deploy.

### Commits desta etapa

- 1db7713 fix: sync Supabase types with read-only production schema
- 94947a8 fix: validate database JSON and align domain contracts
- 40f4a78 fix: validate Google Calendar response contracts
- 80f7c00 fix: persist agenda workout completion without shadowed ID
- 34d44e8 fix: settle meal loading errors and ignore stale account responses
- 9e38397 fix: handle logout failures and stale subscription details
- 60c19e6 fix: express hook dependencies without stale request cleanup
- 1f91ea9 refactor: remove unused declarations and unchecked frontend types
- 162f3dc fix: patch critical cross-spawn vulnerability without broad upgrades
- b63f6d5 fix: handle rejected subscription detail queries
- 3349eeb fix: refresh agenda overdue summaries with the render clock

Os comandos de qualidade e este fechamento são registrados em commit separado.

<details>
<summary>Arquivos alterados nesta etapa (54)</summary>

- `AGENTS.md`
- `README.md`
- `docs/higienizacao-2026-12-02.md`
- `package-lock.json`
- `package.json`
- `src/components/achievements/GlobalAchievementPopup.tsx`
- `src/components/auth/SetPassword.tsx`
- `src/components/bosses/BossQuizDialog.tsx`
- `src/components/dashboard/SkillsRadar.tsx`
- `src/components/diet/DietPlanDialog.tsx`
- `src/components/diet/FoodDialog.tsx`
- `src/components/layout/Sidebar.tsx`
- `src/components/missions/AreaMissionsView.tsx`
- `src/components/missions/CreateMissionDialog.tsx`
- `src/components/onboarding/OnboardingWizard.tsx`
- `src/components/training/TrainingPlanDialog.tsx`
- `src/components/ui/calendar.tsx`
- `src/components/ui/textarea.tsx`
- `src/contexts/BossContext.audit.test.tsx`
- `src/contexts/BossContext.tsx`
- `src/data/bossData.ts`
- `src/hooks/useAgenda.test.tsx`
- `src/hooks/useAgenda.ts`
- `src/hooks/useDragScroll.ts`
- `src/hooks/useFinances.ts`
- `src/hooks/useJournal.ts`
- `src/hooks/useMeals.test.tsx`
- `src/hooks/useMeals.ts`
- `src/hooks/useMissionPersistence.ts`
- `src/hooks/useShop.ts`
- `src/hooks/useXpBalance.ts`
- `src/integrations/supabase/types.ts`
- `src/lib/bossValidation.test.ts`
- `src/lib/bossValidation.ts`
- `src/lib/eventBus.ts`
- `src/lib/workoutStorage.ts`
- `src/pages/Agenda.test.tsx`
- `src/pages/Agenda.tsx`
- `src/pages/BossDetail.tsx`
- `src/pages/Bosses.tsx`
- `src/pages/Dashboard.tsx`
- `src/pages/Diet.tsx`
- `src/pages/Inventory.tsx`
- `src/pages/ResetPassword.tsx`
- `src/pages/Shop.tsx`
- `src/pages/Training.tsx`
- `src/pages/TrainingDay.tsx`
- `src/pages/settings/AccountSettings.test.tsx`
- `src/pages/settings/AccountSettings.tsx`
- `src/services/auth.ts`
- `src/services/googleCalendar.test.ts`
- `src/services/googleCalendar.ts`
- `src/types/boss.ts`
- `tailwind.config.ts`

</details>

## Etapa 1 — Imagens e recursos estáticos — 03/12/2026

A referência desta etapa é `e43d9be`, na branch `codex/higienizacao-estrutural`.
O inventário histórico de 119 imagens já havia perdido nove cópias em `21b2a47`.
`files/` e `.lovable/` já estavam ausentes, assim como os 14 `.asset.json`
retirados naquela limpeza. Nenhum diretório precisou ser eliminado nesta etapa.

| Indicador | Antes | Depois |
| --- | ---: | ---: |
| Imagens | 110 | 76 |
| Recursos estáticos | 115 | 81 |
| Tamanho em bytes | 50.150.346 | 31.766.125 |
| Tamanho em MiB | 47,83 | 30,29 |
| Grupos SHA-256 duplicados | 9 | 2 |
| Bytes em cópias excedentes | 5.364.505 | 6.519 |

Foram recuperados 18.384.221 bytes (17,53 MiB). Foram removidos 34 arquivos e
movidos 23, com hash preservado. Duas referências diretas foram atualizadas
(inventário e fixture), uma entrada PWA foi retirada, e o otimizador passou a
buscar as fontes nos diretórios canônicos. Além das imagens, a contagem inclui
quatro arquivos públicos auxiliares e o manifesto local de imagens. Os arquivos
gerados do PWA, caches e backups foram contabilizados fora do total. A pasta
privada `.storage-image-optimization/` tem 20 arquivos (13.149.940 bytes),
incluindo quatro imagens, e foi preservada com seus manifestos e material
de recuperação.

O inventário por arquivo está em `.hygiene-recovery.local/assets-stage1-inventory.json`,
ignorado pelo Git. Contém caminhos, formato detectado, dimensões, tamanho,
SHA-256, ocorrências textuais, classificação, finalidade, variantes e destino.
A busca cruzou código, CSS, HTML, configuração, manifests, scripts, testes,
Edge Functions e SQL. As variantes de codificação foram comparadas por
dimensões e amostras de pixels, e a regeneração confirmou as relações usadas
pelo otimizador. Nenhum asset foi recomprimido na árvore de trabalho.

### Remoções e fontes canônicas

Todos os nomes da lista abaixo são relativos a `src/assets/`.

- Artes de áreas desativadas, cada uma em JPG e WebP: `area-financial`,
  `area-mental`, `area-physical`, `area-professional`, `area-spiritual`.
- Retratos de chefões sem consumidor: `boss-sir-lamento.png`, `boss-vorthen.png`.
- Classes antigas: `class-guardian-v2.jpeg`, `class-guardian.jpg`,
  `class-mage.jpg`, `class-monk-v2.jpeg`, `class-monk.jpg`,
  `class-paladin.jpg`, `class-rogue.jpg`, `class-warrior.jpg`.
- Variações antigas de onboarding: `hakim-mascot-v2.jpeg`,
  `hakim-mascot-v2.webp`, `hakim-mascot-v3.jpeg`, `hakim-owl-mentor.png`,
  `hakim-owl-skills.png`, `hakim-owl-summary.png`, `npc-guide.png`, `npc-guide.webp`.
  Os JPEGs `hakim-mascot-v2` e `hakim-mascot-v3` eram idênticos e o derivado
  `hakim-mascot-v2.webp` também havia perdido seu consumidor.
- As três fontes de chefões `boss-morthzul.jpg`, `boss-nargul.png` e
  `boss-oculus-somnus.png` ficaram canônicas em `public/images/bosses/`.
  Seus WebP de uso interno foram preservados. O catálogo histórico
  `src/data/bossData.ts` continua sendo lido pelo diagnóstico de chefões.
- `passe-batalha-logo.png` foi removido em favor de `src/assets/logo.png`,
  já usado pela landing, onboarding, navegação e telas legais.
- `mochila.png` e `mochila.webp` internos foram substituídos pelos arquivos
  públicos idênticos. O inventário resolve `/mochila.png` pelo manifesto para
  `/images/optimized/mochila-6ea1c9ddbf0a.webp`.

### Organização e preservação

- `src/assets/` mantém a marca, as artes importadas e os WebP internos.
  Foram movidos para `src/assets/originals/` os originais
  `class-curandeiro.png`, `class-mage-v2.jpeg`, `class-paladin-v2.jpeg`,
  `class-rogue-v2.jpeg`, `class-warrior-v2.jpeg`, `hakim-mascot.png`
  e `hakim2.png`. Os WebP continuam nos caminhos de importação existentes.
- Os 16 PNGs de `src/assets/muscles/` passaram para
  `src/assets/originals/muscles/` com os mesmos nomes: `abductors`, `abs`,
  `adductors`, `back`, `biceps`, `calves`, `cardio`, `chest`, `forearms`,
  `full_body`, `glutes`, `hamstrings`, `quads`, `shoulders`, `trapezius`
  e `triceps`. `chest.png` também continua sendo a fixture do teste de avatar.
- `public/` conserva todos os 29 arquivos e URLs. As duas duplicações
  restantes são `favicon.ico`/ `favicon.png` (ambos PNG no conteúdo) e
  `logo_arredondada.png`/ `pwa-192x192.png`. Os caminhos atendem ao HTML,
  PWA ou a clientes externos potencialmente independentes.
- `src/assets/originals/hakim.png` continua sob investigação. É o original
  único recuperado de `files/` na etapa anterior, sem derivação ativa demonstrada.
  A imagem de compartilhamento e o identificador do Lovable continuam referidos
  pelo HTML. As fontes Google continuam referidas pelo CSS. Esses recursos
  externos foram preservados.
- O MCP `supabase-auditoria` confirmou projeto `rxkppgpujtxluqyygbvk`,
  papel `supabase_read_only_user` e os dois indicadores de somente leitura.
  Consultas agregadas confirmaram os três caminhos públicos dos chefões de
  sistema, os cinco produtos da loja, 17 ocorrências de `/placeholder.svg`
  em avatar, retratos no Storage e uma referência de chefão aos WebP públicos
  otimizados. As consultas retornaram somente contagens. O Git recupera as
  imagens removidas, que estavam versionadas.
- Nenhuma dependência npm perdeu um consumidor identificado. `lovable-tagger`
  continua referenciado pelo Vite em modo de desenvolvimento. A próxima etapa
  pode partir desse registro.

### Validações

- Os builds da referência e dos dois lotes passaram com os avisos anteriores de
  ordem de `@import` e tamanho de chunk. O CSS emitido tem SHA-256 idêntico.
  Vitest passou com 147 testes em 31 arquivos nos três momentos. TypeScript da
  aplicação e da configuração passou, incluindo as verificações de declarações
  sem uso. Com os temporários de teste isolados, o ESLint final repetiu os
  dois erros `no-explicit-any` nas Edge Functions e os 11 avisos de Fast Refresh
  da referência. `npm run validate` continua parando nesse lint.
- Conferidos os 29 recursos públicos, as nove ligações do manifesto de imagens
  (incluindo os hashes nos nomes), os ícones e o precache do PWA. O único caminho
  ausente identificado no escopo foi `masked-icon.svg`, que constava no Vite
  sem arquivo correspondente e já estava ausente do service worker gerado.
  O build final emite 24 imagens internas em vez de 25. A imagem retirada
  da emissão corresponde byte a byte à mochila pública.
- Em cópias isoladas, o otimizador regenerou 35 imagens, uma a menos pela
  deduplicação da mochila. Os arquivos regenerados correspondentes e o manifesto
  foram idênticos ao resultado anterior com a mesma versão do Pillow. Passaram
  a geração simulada de avatar com WebP real, o contrato de geração de chefão,
  22 testes do otimizador de Storage e 50 verificações em PostgreSQL em memória.
- Edge local, 1280 × 900, com animações estabilizadas e tráfego externo bloqueado:
  capturas da landing, primeira tela da prévia de onboarding e inventário com
  sessão simulada coincidiram pixel a pixel. As imagens carregadas também foram
  comparadas por hash. O service worker serviu a mochila do cache após desconectar.
  Outros estados de tela, autenticação real, pagamentos, OAuth e serviços pagos
  ficaram fora da validação.
- Commits de implementação: `e95b0e7` (resíduos e PWA) e `e8e6ece`
  (duplicações, originais e referências). Documentação em commit separado.

## Etapa 2 — Dependências npm — 03/12/2026

Referência `752e8ad`, branch `codex/higienizacao-estrutural`. O README, as
regras do projeto e o fluxo de publicação estática confirmam npm. Já havia um
único lockfile, `package-lock.json`. O commit `c0829c1` removeu os dois
lockfiles Bun anteriormente. Não foi identificado pipeline Bun no repositório.

| Indicador | Antes | Depois |
| --- | ---: | ---: |
| `dependencies` | 30 | 29 |
| `devDependencies` | 22 | 22 |
| `optionalDependencies` e `peerDependencies` na raiz | 0 / 0 | 0 / 0 |
| Entradas no lockfile, sem a raiz | 834 | 830 |
| Instâncias instaladas no Windows, incluindo transitivas | 754 | 750 |
| Instâncias opcionais instaladas | 6 | 6 |
| Lockfiles | 1 | 1 |
| `node_modules` limpo, em bytes e sem cache Vite | 286.209.311 | 285.905.325 |
| JavaScript e CSS de produção, em bytes | 1.981.664 | 1.981.664 |
| Saída total de produção, em bytes | 13.330.103 | 13.330.103 |
| Ocorrências no `npm audit` | 29 | 28 |
| Build e TypeScript | aprovados | aprovados |
| Vitest | 147 testes | 147 testes |
| ESLint, erros / avisos | 2 / 11 | 2 / 11 |

O tamanho da instalação de trabalho na abertura era 327.773.899 bytes, com
resíduos de execuções anteriores. A comparação usa instalações limpas separadas.

- **`4599008`** removeu `@tailwindcss/typography@0.5.16`, sem registro no
  Tailwind e sem classes `prose` ou consumidor local. O npm retirou a instância
  exclusiva de `postcss-selector-parser@6.0.10`, `lodash.castarray` e
  `lodash.isplainobject`. As versões e integridades dos pacotes retidos coincidem.
- **`37c8338`** moveu `tailwindcss-animate@1.0.7` para `devDependencies`.
  O plugin continua em `tailwind.config.ts` e disponível no build via `npm ci`.
  O deploy estático recebe a saída compilada. O build requer as dependências
  de desenvolvimento instaladas.
- Radix UI permanece pelos consumidores da aplicação, inclusive `scroll-area`
  via calendário. `next-themes` atende ao Sonner, `dotenv` aos scripts
  operacionais e `lovable-tagger` ao Vite no modo de desenvolvimento.
  `@hookform/resolvers`, `zod` e os wrappers retirados na limpeza anterior
  já estavam ausentes. Nenhum componente precisou ser removido neste lote.
- O inventário local ignorado `.hygiene-recovery.local/deps-stage2-inventory.json`
  relaciona as 52 dependências diretas iniciais, versões, categorias, referências,
  peers, versões paralelas e hashes dos builds. A árvore final tem 34 nomes com
  versões paralelas, como esbuild e glob, exigidas por ferramentas diferentes.

### Validações e pendências

`npm ci` passou para a referência e os dois lotes em cópias isoladas, com
Node 24.21.0 e npm 11.19.0, usando valores fictícios para o frontend. Os
binários opcionais instalados permitiram os builds e testes com a política
padrão de scripts de instalação do npm. Os três builds de produção coincidiram
arquivo por arquivo por SHA-256. O build em modo development também passou.
`npm ls --all` não apontou dependências inválidas, ausentes ou extraneous.
TypeScript e Vitest passaram nos três estados. O lint manteve os diagnósticos
anteriores nas Edge Functions e os avisos de Fast Refresh. Por isso,
`npm run validate` encerra no ESLint. Não houve alterações a SQL, Edge Functions,
scripts ou frontend, nem validação visual ou de fluxos autenticados nesta etapa.

A remoção eliminou um apontamento moderado atribuído ao plugin. A árvore final
tem 2 críticas, 8 altas, 17 moderadas e 1 baixa. As críticas estão na cadeia
de testes Vitest e tinypool. O audit restrito a produção mostrou uma alta
em react-router e uma moderada em react-router-dom, sem críticas. O npm
também sinalizou depreciações em transitivos, entre eles glob e pacotes da
cadeia jsdom. Atualizações direcionadas, incluindo a mudança major indicada
pelo npm para Vitest, ficam para a etapa de dívida técnica, com validação
separada. Nenhuma atualização de versão foi aplicada aqui.

## Etapa 3 — Organização da raiz — 03/12/2026

Referência `5f7995f` em `codex/higienizacao-estrutural`. A raiz compartilha a
estrutura abaixo antes e depois. As duas saídas indicadas no fim saíram da
árvore após validação.

```text
passe-batalha/
├── .git/
├── .hygiene-recovery.local/      snapshots e evidências privadas
├── .storage-image-optimization/ backups e manifestos de Storage
├── .tmp/                        ferramentas isoladas, incluindo xp-tools/
├── docs/
├── node_modules/
├── public/
├── scripts/
├── src/
├── supabase/
├── .env
├── .env.example
├── .env.storage-production
├── .gitignore
├── AGENTS.md
├── README.md
├── components.json
├── eslint.config.js
├── index.html
├── package-lock.json
├── package.json
├── postcss.config.js
├── tailwind.config.ts
├── tsconfig.app.json
├── tsconfig.json
├── tsconfig.node.json
├── vercel.json
├── vite.config.ts
├── vitest.config.ts
├── dist/                       saída de produção, somente antes
└── dev-dist/                   saída PWA de desenvolvimento, somente antes
```

- Removidos 13.374.265 bytes em `dist/`, 178.556 em `dev-dist/`,
  41.564.592 no cache `node_modules/.vite/`, 60.132.550 no cache npm antigo
  `.hygiene-recovery.local/debt-fixes/npm-cache/_cacache/` e 13.271 de uma
  transpilação de teste de avatar reproduzida em cópia isolada, tirando a
  diferença do caminho absoluto do ImageMagick. Logs históricos, o pacote
  local de ImageMagick e a instalação de trabalho foram preservados.
- Os dois snapshots `lourenco-boss-before.local` e
  `lourenco-boss-recovery-before.local` saíram de `.tmp/` para
  `.hygiene-recovery.local/lourenco/`. O manifesto SHA-256 confirma a
  integridade das cópias. O módulo PGlite de `.tmp/xp-tools/` permanece
  no caminho usado pelo diagnóstico PostgreSQL documentado.
- A variante histórica de `generate-boss-test.mjs`, diferente da transpilação
  atual, passou de `.storage-image-optimization/` para
  `.hygiene-recovery.local/general-cleanup/boss-contract-test/generate-boss-test-historical.mjs`,
  com hash conferido e registrado. Backups, relatórios e manifestos de
  Storage permanecem no local usado pelos procedimentos e scripts.
- Os diagnósticos de imagens agora usam o temporário do sistema e limpam
  suas saídas. O otimizador local grava o relatório em
  `.tmp/image-optimization-report.json`, fora da raiz versionada.
- `.gitignore` explicita as áreas privadas. `.env` e `.env.storage-production`
  permaneceram com os mesmos SHA-256, sem registrar valores de variáveis.
  `.env.example` documenta a separação do ambiente administrativo.
- As configurações permanecem na raiz conforme a descoberta padrão de npm,
  Vite, Vitest, TypeScript, ESLint, Tailwind, PostCSS e shadcn/ui. Não foi
  identificado benefício operacional em introduzir `config/`. O deploy
  Apache/LiteSpeed lê `public/.htaccess` na saída, enquanto `vercel.json`
  conserva reescrita SPA, cache e cabeçalho de popups para publicações Vercel.
  O uso externo dessa alternativa não pôde ser descartado.
- A divisão em `scripts/diagnostics` e `scripts/maintenance` continua adequada.
  `docs/` conserva procedimentos e registros históricos identificados como
  tais. Os relatórios e o trabalho local de auditoria foram mantidos.

### Validações

Build e TypeScript passaram antes e depois. Os 60 arquivos de produção têm os
mesmos caminhos e SHA-256 usando variáveis fictícias. Vitest aprovou os mesmos
147 testes. ESLint repetiu 2 erros e 11 avisos anteriores, e
`npm run validate` terminou no lint. Passaram ainda 50 verificações PostgreSQL
em PGlite, 22 testes do otimizador de Storage, os contratos de avatar e chefão
com provedores simulados e a regeneração local de 35 imagens em cópia isolada.
A revisão de referências conferiu caminhos de scripts, proteções de arquivos
privados e Git. Sem validação externa de hosting, deploy ou fluxos autenticados.

Commit operacional `c82d0cf`. README, AGENTS, exemplo de ambiente e registro
da etapa em commit separado. Alterações locais preexistentes foram preservadas.

## Reorganização física da raiz — 03/12/2026

Seis configurações passaram para `config/`: ESLint, PostCSS, Tailwind, Vitest
e os projetos TypeScript de app e ferramentas. Os comandos npm preservam
a interface anterior. O TypeScript dos editores, o Vite e o shadcn/ui mantêm
seus pontos de entrada na raiz. O PWA de desenvolvimento agora escreve em
`node_modules/.cache/passe-batalha-pwa/`, verificado pelo service worker
servido em loopback.

A pasta externa `%LOCALAPPDATA%\PasseBatalha` recebeu os antigos diretórios
privados em `recovery/` e `storage/`, PGlite em `tools/xp-tools/` e a
configuração administrativa em `secrets/.env.storage-production`. A ACL do
destino restringe o acesso à conta do usuário e a SYSTEM. Foram verificados
1.921 arquivos por tamanho e SHA-256 antes da retirada das cópias da raiz.
O manifesto `transfer-sha256.json` fica no destino privado. Os caminhos
internos dos backups foram preservados. As referências a caminhos privados
nas seções anteriores descrevem o estado histórico.

`vercel.json` permanece porque tem reescrita SPA e cabeçalhos de cache e
popups próprios da Vercel. A inspeção de arquivos, histórico e metadados Git
identificou Hostinger como fluxo documentado, com `public/.htaccess`, e não
confirmou a desativação de publicações alternativas fora do repositório.

Build e TypeScript passaram, Vitest aprovou 147 testes e o ESLint manteve
2 erros e 11 avisos da referência. Os 60 arquivos do build coincidiram por
SHA-256 com valores fictícios. Também passaram o teste de avatar simulado,
22 testes do otimizador de Storage, a regeneração isolada com relatório
explícito e 50 verificações PostgreSQL usando o PGlite no destino externo.
Nenhum procedimento administrativo remoto foi executado.

## Ordenação dos exercícios de treino

A migração `20261209215320_training_exercise_order.sql` cria apenas uma
tabela para a ordem por conta e dia da semana. No PostgreSQL descartável,
o teste confirmou a leitura e a inclusão de exercícios pelo fluxo anterior,
a gravação por dia e o isolamento entre contas.

Para liberar a ordenação, aplicar essa migração antes da publicação do
frontend. Sem a tabela, a lista de exercícios mantém a ordem de cadastro.
A aplicação em produção e a conferência do gesto em uma sessão autenticada
no navegador permanecem pendentes.


### Dieta diária e água — 09/12/2026

Implementados checks por refeição na Dieta e nos Compromissos da Home, macros somente das refeições confirmadas, recompensa única diária de 10 XP físico e pop-up reutilizando WorkoutResultDialog. Água em copos reversíveis de 500 ml, com histórico de 7/30/365 dias (média dos dias registrados por mês no anual). Dia definido no servidor em America/Sao_Paulo. O plano/nutrientes são congelados no primeiro check; mudanças posteriores entram no próximo dia. O frontend usa contrato incremental separado, sem edição dos tipos gerados.

Migration local candidata: supabase/migrations/20261209220432_daily_nutrition_tracking.sql, criada pela CLI oficial em temporário e sem aplicação remota. Não adotar/publicar o frontend sem a migration correspondente. A migration depende do ledger atômico já existente. Produção permanece intocada; aplicação requer autorização específica conforme AGENTS.md.

Validação: TypeScript passou; 212 testes Vitest passaram; build passou com avisos existentes de CSS @import e tamanho de chunk. PostgreSQL PGlite isolado passou para snapshot nutricional, recompensa única, repetição/desmarcar/remarcar, correção de água, entradas inválidas, RLS, anonimato e isolamento entre contas. ESLint dos arquivos desta implementação passou; lint global permanece com os 2 erros anteriores de no-explicit-any em generate-boss/index.ts:518 e stripe-webhook/index.ts:100, além de 11 warnings existentes. Arquivos dessas funções sem diff. Revisão de referências e git diff --check realizadas, alterações locais anteriores preservadas.

Pendentes: aplicação autorizada no ambiente de destino, regeneração oficial dos tipos após adoção e validação visual/autenticada em navegador. Testes locais não comprovam esses fluxos nem concorrência real entre conexões; as operações do usuário são serializadas por lock do perfil no servidor.


### Seleção acumulada de água — 10/12/2026

Selecionar um copo agora preenche todos os anteriores em uma operação atômica; desmarcar remove o copo e os seguintes. Exemplo: quarto copo registra 2 L; desmarcar o terceiro deixa 1 L. Nova migration aditiva 20261210230706_cumulative_water_selection.sql, criada pela CLI oficial, substitui a função preservando a ação antiga water e adicionando water_range. Aplicar após daily_nutrition_tracking e antes de publicar este ajuste. Nenhuma operação remota executada.

Validação: TypeScript, 213 testes Vitest e build passaram; PostgreSQL isolado confirmou seleção acumulada, repetição idempotente, redução, zerar e limites, além das regressões anteriores. Lint global mantém os mesmos 2 erros e 11 warnings do baseline. Revisão Git e de referências realizada. Aplicação da migration e validação visual/autenticada continuam pendentes.

### Conclusão de eventos do Google Agenda

A marcação de eventos importados usa a tabela agenda_events existente, sem migration, e preserva o estado ao reabrir a agenda. Typecheck, 216 testes e build passaram; o lint global mantém os dois erros e 11 avisos já registrados no baseline. Pendente: validar com usuário autenticado, Google Agenda conectado e banco compatível, incluindo recarregar, desmarcar e falha de rede. Nenhuma alteração foi aplicada em produção.

### Entrada automática com sessão existente

A página inicial aguarda a restauração da sessão e encaminha usuários autenticados para /app, mantendo a verificação de assinatura. Typecheck, 219 testes e build passaram; lint global permanece com os dois erros e 11 avisos do baseline. Pendente validar a abertura do aplicativo instalado e a restauração de sessão com uma conta real. Nenhuma publicação foi realizada.

### Card de histórico de hidratação

A Dieta mostra um card com o total de hoje e a média diária dos últimos sete dias registrados. Ao tocar no card, abre o relatório com gráfico e média diária de 7 dias, 30 dias ou do último ano. Dias registrados com zero entram na média. Os copos preservam a seleção acumulada. Typecheck, 220 testes e build passaram. O lint global repete os dois erros e 11 avisos do baseline. Pendente conferir visualmente a Dieta no aplicativo instalado com uma conta autenticada.
