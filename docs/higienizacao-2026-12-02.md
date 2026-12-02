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
