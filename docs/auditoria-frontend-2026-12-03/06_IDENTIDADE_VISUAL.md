# Identidade visual e levantamento quantitativo

Data: 03/12/2026 · Escopo: diretório de trabalho atual, incluindo alterações locais preexistentes.

Evidências `arquivo:linha` referem-se à numeração observada nesta auditoria. **Análise estática não equivale a validação visual ou funcional em produção.** Metodologia, limitações e verificações: [resumo executivo](00_RESUMO_EXECUTIVO.md).

## Método quantitativo

Corpus: 151 arquivos .ts/.tsx/.css de src, excluindo *.test.*, *.spec.* e src/test; inclui tipos/serviços. Leitura do diretório de trabalho, não do HEAD. Contagem lexical via RegExp global por arquivo; inclui comentários, imports, definições repetidas, tags de abertura/fechamento, strings e tokens. Não representa número de elementos renderizados, violações ou estilos CSS únicos. As expressões abaixo tornam as contagens reproduzíveis com Node e leitura dos mesmos arquivos.

| Padrão | Expressão RegExp | Ocorrências | Arquivos |
| --- | --- | --- | --- |
| style={ | /style=\{/g | 190 | 31 |
| Hexadecimal | /#[\da-fA-F]{3,8}\b/g | 122 | 24 |
| hsl()/hsla() | /\bhsla?\(/g | 276 | 20 |
| rgb()/rgba() | /\brgba?\(/g | 47 | 10 |
| gradient | /gradient/g | 209 | 44 |
| glow/neon | /glow\|neon/g | 138 | 16 |
| blur | /blur/g | 59 | 30 |
| motion. | /motion\./g | 263 | 33 |
| Valor arbitrário Tailwind (candidato) | /[\w-]+-\[[^\]\r\n]+\]/g | 727 | 78 |
| !important CSS | /!important/g | 0 | 0 |
| Prefixo ! de utilitário em literal TS/TSX | AST TypeScript: literais string/template; RegExp `/(?:^|\s)(![a-z][\w-]*(?:\[[^\]]*\])?)(?=\s|$)/g` | 8 | 4 |
| focus/focus-visible (candidato) | /focus(?:-visible)?:/g | 83 | 21 |
| aria-* (candidato) | /\baria-[a-z-]+/g | 96 | 36 |

## Uso dos elementos visuais

| Elemento | Padrão atual | Evidência / implicação |
| --- | --- | --- |
| Primária / secundária | Primary por tema; secondary em superfícies baixas. Dourado/amber reaparece fixo em títulos e recompensas. | index.css:20; ThemeContext:15; Bosses:66; Ranking:65 |
| Fundos / texto / borda | Tokens semânticos em wrappers; superfícies pretas/azuis próprias em auth/públicas/loja; foreground não é redefinido em todo tema. | ProtectedRoute:16; Shop:116; ErrorBoundary:32 |
| Cores semânticas | destructive e atributos/ranks/raridades globais coexistem com green/red/amber/sky e hex por módulo. | SkillsRadar:17; achievementsData; types/finance; Diet:23 |
| Tipografia | Inter no body; Orbitron em headings/display; Cinzel e Cormorant Garamond no onboarding/auth; uppercase e tracking-wider globais. | index.css:5 e h1…h6; tailwind.config.ts:19; OnboardingWizard:38 |
| Tamanhos / pesos | Escala Tailwind text-xs a text-5xl e tamanhos arbitrários 9/10/11/13/15px; títulos 2xl/3xl/4xl/5xl e semibold/bold. | BottomNav:50; Sidebar:47; TrainingDay:377; Ranking:290 |
| Espaçamento | p-3/4/5/6/8; gap e space-y por módulo, max-w-2xl/3xl/4xl; não há contrato único de seção/header. | MainLayout:24; Settings páginas; módulos Diet/Agenda/Skills |
| Raios | --radius .75rem com lg/md/sm; rounded-xl/2xl/3xl/full e clip hexagonal independentes. | index.css:40; tailwind.config.ts borderRadius; WorkoutResultDialog:39 |
| Sombras / neon | --glow e --shadow-*; glow-text, filtros drop-shadow e shadow-[…]. | index.css; LevelUpOverlay; SkillsRadar; ThemeSelector |
| Gradientes | Tokens de tema, bg-gradient-to-*, radial-gradient e texto transparente com background-clip. | index.css; Landing; BossDetail; Shop; Skills |
| Transparência / blur / glass | bg-card/40/60/95, border/30 e backdrop-blur em navegação, cards e modais. | BottomNav:35; Sidebar:38; ExpenseBreakdown:28 |
| Animação / transição | Framer Motion, keyframes CSS, tailwindcss-animate/Radix; opacity, scale, deslocamentos, count-ups, partículas. | MainLayout:25; PageTransition:10; StreakRewardScreen; LevelUpOverlay |
| Iconografia | Lucide majoritário; emojis de classe/área; MuscleIcon com arte raster; SVG próprio no radar. | ThemeContext; GameplaySettings; MuscleIcon; SkillsRadar |
| Hierarquia / densidade | Headings globais uppercase/Orbitron; painéis de indicadores e cards densos; labels pequenos e tracking amplo. | Dashboard; Agenda; TrainingDay; BottomNav. Legibilidade real não inspecionada. |

## Funcional versus decorativo

Funcionais: progresso/HP/XP, energia, seleção/disabled, dias disponíveis, raridade/rank, categoria de transação, série concluída e saldo suficiente comunicam estado; devem manter texto/ícone/valor e interação. Decorativos: glows, partículas, reflexos animate-shine, fundo radial, bordas neon e transições de entrada. Há casos mistos: cor por status comunica estado, enquanto brilho sobre a cor é ornamental. Remover apresentação sem revisar a condição pode alterar disabled, click, cálculo ou confirmação.

## Distribuição completa dos matches por arquivo

| Arquivo | inline | hex | hsl | rgb | gradient | glow/neon | blur | motion. | arbitrário |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `src/components/achievements/GlobalAchievementPopup.tsx:1` | 6 | 0 | 0 | 0 | 1 | 2 | 1 | 4 | 6 |
| `src/components/agenda/AddEventDialog.tsx:1` | 0 | 0 | 0 | 0 | 3 | 0 | 0 | 0 | 2 |
| `src/components/auth/ProtectedRoute.tsx:1` | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| `src/components/auth/SetPassword.tsx:1` | 2 | 2 | 0 | 0 | 1 | 0 | 0 | 4 | 7 |
| `src/components/bosses/BossQuizDialog.tsx:1` | 1 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 5 |
| `src/components/dashboard/AttributeRadar.tsx:1` | 1 | 0 | 6 | 0 | 1 | 0 | 0 | 0 | 0 |
| `src/components/dashboard/CharacterCard.tsx:1` | 5 | 0 | 3 | 0 | 7 | 3 | 2 | 0 | 11 |
| `src/components/dashboard/EnergyCheckin.tsx:1` | 6 | 0 | 12 | 0 | 3 | 0 | 1 | 17 | 3 |
| `src/components/dashboard/SkillsRadar.tsx:1` | 8 | 8 | 0 | 6 | 0 | 0 | 0 | 4 | 1 |
| `src/components/dashboard/StreakRewardScreen.tsx:1` | 7 | 0 | 13 | 0 | 1 | 16 | 0 | 22 | 4 |
| `src/components/diet/DietPlanDialog.tsx:1` | 0 | 0 | 0 | 0 | 3 | 0 | 2 | 2 | 10 |
| `src/components/diet/FoodDialog.tsx:1` | 0 | 0 | 0 | 0 | 2 | 0 | 1 | 2 | 7 |
| `src/components/diet/MealDialog.tsx:1` | 0 | 0 | 0 | 0 | 2 | 0 | 1 | 2 | 1 |
| `src/components/ErrorBoundary.tsx:1` | 1 | 1 | 0 | 0 | 0 | 0 | 1 | 0 | 1 |
| `src/components/inventory/AddTransactionDialog.tsx:1` | 3 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `src/components/inventory/ExpenseBreakdown.tsx:1` | 1 | 12 | 4 | 0 | 0 | 0 | 1 | 0 | 2 |
| `src/components/inventory/ResourceBag.tsx:1` | 0 | 0 | 0 | 0 | 1 | 0 | 1 | 0 | 2 |
| `src/components/inventory/TransactionTable.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| `src/components/journal/JournalEntryDialog.tsx:1` | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 2 |
| `src/components/layout/BottomNav.tsx:1` | 1 | 0 | 2 | 0 | 1 | 0 | 1 | 0 | 4 |
| `src/components/layout/MainLayout.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2 | 0 |
| `src/components/layout/PageTransition.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2 | 0 |
| `src/components/layout/Sidebar.tsx:1` | 0 | 0 | 0 | 0 | 2 | 0 | 1 | 0 | 1 |
| `src/components/missions/AreaMissionsView.tsx:1` | 6 | 0 | 4 | 0 | 0 | 0 | 3 | 0 | 5 |
| `src/components/missions/CreateMissionDialog.tsx:1` | 0 | 0 | 1 | 0 | 11 | 7 | 0 | 7 | 22 |
| `src/components/missions/MissionSaveDialog.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `src/components/missions/MissionSummaryDialog.tsx:1` | 0 | 0 | 0 | 0 | 10 | 7 | 0 | 0 | 14 |
| `src/components/onboarding/OnboardingWizard.tsx:1` | 56 | 30 | 0 | 10 | 20 | 7 | 4 | 32 | 134 |
| `src/components/onboarding/StepIndicator.tsx:1` | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 4 |
| `src/components/ranking/RankingAvatar.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `src/components/settings/SettingsCard.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2 | 3 |
| `src/components/settings/SettingsHeader.tsx:1` | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 | 1 |
| `src/components/skills/AddSkillDialog.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| `src/components/theme/ThemeSelector.tsx:1` | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 2 | 1 |
| `src/components/training/AddExerciseDialog.tsx:1` | 0 | 0 | 0 | 0 | 4 | 0 | 2 | 0 | 7 |
| `src/components/training/ExerciseCard.tsx:1` | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 10 | 9 |
| `src/components/training/MuscleIcon.tsx:1` | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 0 | 0 |
| `src/components/training/MuscleSelectorDialog.tsx:1` | 0 | 0 | 3 | 0 | 2 | 0 | 2 | 4 | 11 |
| `src/components/training/TrainingPlanDialog.tsx:1` | 0 | 0 | 0 | 0 | 6 | 1 | 4 | 2 | 12 |
| `src/components/training/WorkoutResultDialog.tsx:1` | 13 | 2 | 2 | 0 | 0 | 0 | 0 | 7 | 4 |
| `src/components/ui/alert-dialog.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 20 |
| `src/components/ui/button.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `src/components/ui/calendar.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2 |
| `src/components/ui/checkbox.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2 |
| `src/components/ui/dialog.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 22 |
| `src/components/ui/HexagonRank.tsx:1` | 0 | 0 | 0 | 0 | 9 | 10 | 0 | 0 | 5 |
| `src/components/ui/input.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `src/components/ui/LevelUpOverlay.tsx:1` | 6 | 0 | 13 | 0 | 2 | 1 | 4 | 20 | 3 |
| `src/components/ui/popover.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 10 |
| `src/components/ui/scroll-area.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3 |
| `src/components/ui/select.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 19 |
| `src/components/ui/slider.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `src/components/ui/sonner.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 9 |
| `src/components/ui/tabs.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3 |
| `src/components/ui/textarea.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| `src/components/ui/toast.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 23 |
| `src/components/ui/tooltip.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 7 |
| `src/contexts/AuthContext.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `src/contexts/BossContext.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `src/contexts/GameContext.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `src/contexts/ThemeContext.tsx:1` | 0 | 0 | 18 | 0 | 0 | 0 | 0 | 0 | 0 |
| `src/data/achievementsData.ts:1` | 0 | 6 | 0 | 0 | 0 | 7 | 0 | 0 | 6 |
| `src/hooks/useAchievementsData.ts:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `src/hooks/useAgenda.ts:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `src/hooks/useShop.ts:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `src/hooks/useStreakReward.ts:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `src/hooks/useXpBalance.ts:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `src/index.css:1` | 0 | 8 | 172 | 0 | 73 | 50 | 0 | 0 | 0 |
| `src/lib/bossImageStorage.ts:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `src/lib/bossValidation.ts:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `src/lib/missionRewards.ts:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `src/lib/missionStatus.ts:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `src/lib/streakReward.ts:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `src/lib/workoutStorage.ts:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `src/pages/Achievements.tsx:1` | 8 | 0 | 0 | 0 | 2 | 8 | 1 | 4 | 13 |
| `src/pages/Agenda.tsx:1` | 0 | 0 | 0 | 0 | 1 | 0 | 4 | 12 | 13 |
| `src/pages/BossDetail.tsx:1` | 9 | 0 | 0 | 0 | 2 | 0 | 1 | 0 | 20 |
| `src/pages/Bosses.tsx:1` | 3 | 4 | 0 | 2 | 1 | 0 | 1 | 0 | 13 |
| `src/pages/Dashboard.tsx:1` | 11 | 2 | 12 | 2 | 4 | 0 | 2 | 22 | 26 |
| `src/pages/Diet.tsx:1` | 3 | 0 | 4 | 0 | 0 | 0 | 7 | 10 | 12 |
| `src/pages/InactiveSubscription.tsx:1` | 2 | 1 | 0 | 0 | 1 | 0 | 0 | 4 | 5 |
| `src/pages/Index.tsx:1` | 0 | 1 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| `src/pages/Inventory.tsx:1` | 2 | 5 | 0 | 1 | 3 | 8 | 2 | 7 | 13 |
| `src/pages/Journal.tsx:1` | 0 | 0 | 0 | 0 | 4 | 0 | 0 | 2 | 10 |
| `src/pages/Landing.tsx:1` | 0 | 7 | 0 | 1 | 4 | 0 | 0 | 0 | 24 |
| `src/pages/MealDetail.tsx:1` | 0 | 0 | 1 | 0 | 3 | 0 | 2 | 4 | 7 |
| `src/pages/Missions.tsx:1` | 4 | 3 | 1 | 1 | 1 | 7 | 2 | 0 | 7 |
| `src/pages/Privacy.tsx:1` | 0 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 9 |
| `src/pages/Profile.tsx:1` | 1 | 0 | 1 | 0 | 1 | 0 | 1 | 0 | 1 |
| `src/pages/Ranking.tsx:1` | 2 | 3 | 0 | 1 | 4 | 0 | 0 | 13 | 17 |
| `src/pages/Resources.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 1 | 0 | 1 |
| `src/pages/settings/AccountSettings.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2 |
| `src/pages/settings/FragmentsSettings.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2 |
| `src/pages/settings/GameplaySettings.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 2 |
| `src/pages/settings/IntegrationsSettings.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 3 |
| `src/pages/settings/LegalSettings.tsx:1` | 2 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 2 |
| `src/pages/settings/ProfileSettings.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 4 |
| `src/pages/settings/SettingsHub.tsx:1` | 2 | 3 | 0 | 1 | 1 | 0 | 0 | 0 | 3 |
| `src/pages/settings/StatisticsSettings.tsx:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 1 |
| `src/pages/Shop.tsx:1` | 0 | 5 | 0 | 0 | 3 | 3 | 2 | 14 | 35 |
| `src/pages/Skills.tsx:1` | 15 | 10 | 0 | 22 | 2 | 0 | 0 | 4 | 6 |
| `src/pages/Terms.tsx:1` | 0 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 8 |
| `src/pages/Training.tsx:1` | 0 | 1 | 0 | 0 | 2 | 0 | 0 | 8 | 9 |
| `src/pages/TrainingDay.tsx:1` | 0 | 0 | 2 | 0 | 1 | 0 | 0 | 11 | 24 |
| `src/services/economy.ts:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `src/services/googleCalendar.ts:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `src/services/missionPersistence.ts:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| `src/services/workoutCompletion.ts:1` | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 |

## Inconsistências concretas

- SkillsRadar usa físico azul/mental roxo/espiritual amarelo/profissional verde/financeiro laranja, enquanto os tokens globais representam físico vermelho/mental azul/espiritual roxo/profissional dourado/financeiro verde. Isso impede tratar nome de atributo como paleta única.
- AttributeRadar usa cyan fixo e nível absoluto, enquanto SkillsRadar usa XP relativo. Há diferença funcional e cromática.
- Minimal não neutraliza backgrounds pretos/azuis independentes, sombras arbitrárias nem cores dos gráficos.
- Títulos dourados inline repetidos coexistem com text-primary; rótulos semânticos mudam conforme página.
- O preview azul tem fundo HSL diferente do CSS. --gradient-dark e metadados PWA continuam escuros mesmo diante de futura paleta clara.
- Ausência de centralização total não torna todos os valores arbitrários defeitos. Geometria de gráficos, safe-area, tamanho de imagens e limites de viewport podem ser funcionais.


## Utilitários important confirmados em literais

A busca lexical anterior em código poderia capturar negações JavaScript. Para esse item, foram inspecionados apenas literais string e segmentos literais de template via AST, aplicando a expressão da tabela. Não há !important escrito no CSS, mas há 8 utilitários com prefixo !, distribuídos em quatro arquivos:

| Utilitário | Evidência |
| --- | --- |
| !flex | `src/components/agenda/AddEventDialog.tsx:162` |
| !flex-col | `src/components/agenda/AddEventDialog.tsx:162` |
| !flex | `src/components/missions/CreateMissionDialog.tsx:264` |
| !flex-col | `src/components/missions/CreateMissionDialog.tsx:264` |
| !flex | `src/components/missions/MissionSummaryDialog.tsx:67` |
| !flex-col | `src/components/missions/MissionSummaryDialog.tsx:67` |
| !flex-row | `src/pages/Journal.tsx:322` |
| !flex-row | `src/pages/Journal.tsx:358` |
