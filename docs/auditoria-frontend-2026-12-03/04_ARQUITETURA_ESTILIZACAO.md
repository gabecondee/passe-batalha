# Arquitetura de estilização

Data: 03/12/2026 · Escopo: diretório de trabalho atual, incluindo alterações locais preexistentes.

Evidências `arquivo:linha` referem-se à numeração observada nesta auditoria. **Análise estática não equivale a validação visual ou funcional em produção.** Metodologia, limitações e verificações: [resumo executivo](00_RESUMO_EXECUTIVO.md).

## Classificação: parcialmente centralizada

Há uma base semântica central em src/index.css e tailwind.config.ts, mas páginas, gráficos e overlays mantêm paletas e estilos próprios. O estado visual deriva tanto de tokens como de dados de domínio.

## Respostas às dez questões

| Questão | Conclusão e evidência |
| --- | --- |
| 1. Fonte central para cores? | Parcial. index.css define tokens por data-theme; tailwind.config.ts os expõe. ThemeContext duplica prévias; SkillsRadar, radares, macros, raridades e loja têm cores próprias. |
| 2. Globais ou independentes? | Ambos. Todas entram pelo CSS global; utilitários, objetos e estilos inline são definidos nas próprias telas. Não foi encontrado CSS de página ou CSS Module no conjunto src. |
| 3. Compartilhados usam semântica? | Button/Input/Dialog/Select/Tabs usam background, foreground, primary, border, ring etc. Overlay do Dialog continua bg-black/80; componentes de domínio acrescentam cores fixas. |
| 4. Cores inseridas? | Sim: 122 matches hex, 276 hsl/hsla e 47 rgb/rgba no escopo lexical; incluem tokens e comentários, não apenas violações. |
| 5. Mecanismos coexistentes? | Tailwind, @apply/CSS em camadas, variáveis, CVA, cn/clsx/twMerge, style inline, props SVG/Recharts, objetos TS e animações Framer Motion/Radix. Não há styled-components/Emotion/CSS Modules identificados. |
| 6. Precedência? | Cascata CSS de base/components/utilities, especificidade e ordem; inline tende a prevalecer sobre declarações normais da mesma propriedade; prefixo ! gera important. cn resolve conflitos reconhecidos pelo tailwind-merge, não toda a cascata ou style. |
| 7. Maior influência? | src/index.css, tailwind.config.ts, ThemeContext, MainLayout, ui/button/dialog/input/select, OnboardingWizard e arquivos de metadados de domínio. |
| 8. Troca global basta? | Não. Corrige consumidores de tokens, mas não rgba/hex/cores Tailwind explícitas, arte raster, cores de gráficos, páginas públicas, auth, navegador/PWA e overlays. |
| 9. Exceções? | AttributeRadar cyan fixo; SkillsRadar COLORS; WorkoutResultDialog hsl fixo; Shop gold/sky; Landing/Terms/Privacy escuros; Index/ProtectedRoute/ErrorBoundary com #0c1830; tokens por área coexistem com paletas próprias. |
| 10. Estilo acoplado à lógica? | Saldo/canAfford/resgatado/accent na loja; status de batalha/dia/campanha; dificuldade e slots de missão; energia e recomendação; raridade e recompensa; sets concluídos/locked; XP relativo e geometria do radar. |

## Fontes e precedência concreta

`src/main.tsx:4` é a única entrada CSS de src. O CSS inclui @tailwind base/components/utilities, blocos @layer base/components/utilities e Google Fonts. `cn` em `src/lib/utils.ts:5` combina classes condicionais. `buttonVariants` em `src/components/ui/button.tsx:7` define um contrato limitado de variantes; diversos botões não o usam.

`style` é utilizado tanto para decoração (fontFamily, gradients/shadows) quanto para dados (largura de progresso, SVG coordenadas, cores de raridade). Framer Motion pode escrever transform/opacity inline durante animação. Portais Radix montam fora da hierarquia DOM local, mas herdam os tokens aplicados em html pelo atributo data-theme. Não existe garantia de que trocar uma classe do pai mude portais/cores fixas.

O selector `.dark` está depois dos seis temas em index.css, e define apenas background/foreground. Com mesma especificidade e classe/atributo simultâneos no elemento, a ordem pode sobrescrever esses tokens. O ThemeProvider atual altera data-theme, não adiciona .dark. Tailwind está em darkMode class; isso não implementa um modo claro/escuro completo.

## Tokens e classes próprias

| Grupo | Origem e consumidores |
| --- | --- |
| Superfície/texto/controle | --background/foreground/card/popover/primary/secondary/muted/accent/destructive/border/input/ring; wrappers e Tailwind |
| Domínio | --physical/mental/spiritual/professional/financial, --rank-*, --common/uncommon/rare/epic/legendary; parte do domínio usa paletas paralelas |
| Efeitos | --glow-primary/intense, --shadow-glow/card/neon, --gradient-primary/dark/card/border/lightning, --glow-enabled |
| Classes de domínio | fantasy-card, mission-card, skill-node, progress-bar/fill, xp-badge, level-badge, rank-hexagon, character-frame, stat-gauge |
| Classes de navegação | nav-link e active; no-scrollbar |
| Utilidades visuais | text-gradient-cyan, glow-cyan/text/intense, clip-hexagon e animações locais/CSS |

## Duplicação e estilos possivelmente sem consumo

A paleta de preview em ThemeContext não é derivada do CSS. O azul de preview usa fundo 220 20% 4%, mas o bloco azul do CSS define 220 25% 4%. A definição de keyframe float aparece no Tailwind e no CSS global. Ranks existem como tokens, classes rank-hexagon e objeto rankStyles; revisar sem assumir que representam exatamente a mesma UI.

A tabela abaixo busca o nome literal de classes definidas em index.css nos demais arquivos src. **Zero match é candidato, não prova de CSS morto**: composição dinâmica, prefixos e plugins podem gerar usos. Não remover sem inspeção do bundle/DOM.

| Classe CSS | Arquivos com nome literal fora de index.css |
| --- | --- |
| dark | src/components/bosses/BossQuizDialog.tsx |
| fantasy-card | src/components/achievements/GlobalAchievementPopup.tsx; src/components/dashboard/AttributeRadar.tsx; src/components/settings/SettingsCard.tsx; src/components/theme/ThemeSelector.tsx; src/pages/Achievements.tsx; src/pages/Profile.tsx; src/pages/settings/AccountSettings.tsx; src/pages/settings/FragmentsSettings.tsx; src/pages/settings/GameplaySettings.tsx; src/pages/settings/IntegrationsSettings.tsx; src/pages/settings/ProfileSettings.tsx; src/pages/settings/SettingsHub.tsx; src/pages/settings/StatisticsSettings.tsx; src/pages/settings/SupportSettings.tsx |
| glow-cyan | 0 — candidato a ausência de consumo literal |
| glow-intense | 0 — candidato a ausência de consumo literal |
| glow-text | src/components/dashboard/CharacterCard.tsx; src/components/dashboard/StreakRewardScreen.tsx |
| glow-text-intense | src/components/dashboard/CharacterCard.tsx |
| progress-bar | src/components/dashboard/CharacterCard.tsx |
| progress-fill | src/components/dashboard/CharacterCard.tsx |
| xp-badge | src/components/dashboard/CharacterCard.tsx; src/components/missions/CreateMissionDialog.tsx; src/components/missions/MissionSummaryDialog.tsx |
| level-badge | 0 — candidato a ausência de consumo literal |
| rank-hexagon | 0 — candidato a ausência de consumo literal |
| rank-e | 0 — candidato a ausência de consumo literal |
| rank-d | 0 — candidato a ausência de consumo literal |
| rank-c | 0 — candidato a ausência de consumo literal |
| rank-b | 0 — candidato a ausência de consumo literal |
| rank-a | 0 — candidato a ausência de consumo literal |
| rank-s | 0 — candidato a ausência de consumo literal |
| rank-ss | 0 — candidato a ausência de consumo literal |
| rank-sss | 0 — candidato a ausência de consumo literal |
| attribute-physical | 0 — candidato a ausência de consumo literal |
| attribute-mental | 0 — candidato a ausência de consumo literal |
| attribute-spiritual | 0 — candidato a ausência de consumo literal |
| attribute-professional | 0 — candidato a ausência de consumo literal |
| attribute-financial | 0 — candidato a ausência de consumo literal |
| rarity-common | 0 — candidato a ausência de consumo literal |
| rarity-uncommon | 0 — candidato a ausência de consumo literal |
| rarity-rare | 0 — candidato a ausência de consumo literal |
| rarity-epic | 0 — candidato a ausência de consumo literal |
| rarity-legendary | 0 — candidato a ausência de consumo literal |
| nav-link | src/components/layout/Sidebar.tsx |
| active | src/components/auth/ProtectedRoute.tsx; src/components/dashboard/CharacterCard.tsx; src/components/dashboard/SkillsRadar.tsx; src/components/diet/DietPlanDialog.tsx; src/components/inventory/ResourceBag.tsx; src/components/layout/Sidebar.tsx; src/components/missions/AreaMissionsView.tsx; src/components/missions/CreateMissionDialog.tsx; src/components/missions/MissionSummaryDialog.tsx; src/components/onboarding/OnboardingWizard.tsx; src/components/onboarding/StepIndicator.tsx; src/components/training/AddExerciseDialog.tsx; src/components/training/MuscleIcon.tsx; src/components/training/MuscleSelectorDialog.tsx; src/components/training/TrainingPlanDialog.tsx; src/components/ui/HexagonRank.tsx; src/components/ui/tabs.tsx; src/contexts/AuthContext.tsx; src/contexts/BossContext.tsx; src/hooks/useMeals.ts; src/hooks/useMissionPersistence.ts; src/hooks/useSubscriptionStatus.ts; src/lib/bossValidation.ts; src/lib/missionStatus.ts; src/lib/workoutStorage.ts; src/pages/Achievements.tsx; src/pages/Agenda.tsx; src/pages/BossDetail.tsx; src/pages/Bosses.tsx; src/pages/Inventory.tsx; src/pages/Ranking.tsx; src/pages/settings/AccountSettings.tsx; src/pages/settings/StatisticsSettings.tsx; src/pages/TrainingDay.tsx; src/services/missionPersistence.ts; src/types/game.ts |
| mission-card | 0 — candidato a ausência de consumo literal |
| skill-node | 0 — candidato a ausência de consumo literal |
| unlocked | src/contexts/GameContext.tsx; src/data/mockData.ts; src/hooks/useAchievementsData.ts; src/hooks/useGlobalRanking.ts; src/hooks/useXpBalance.ts; src/lib/eventBus.ts; src/pages/Achievements.tsx; src/pages/Profile.tsx; src/pages/settings/StatisticsSettings.tsx; src/types/game.ts |
| locked | src/components/training/ExerciseCard.tsx; src/hooks/useAchievementsData.ts; src/pages/Achievements.tsx; src/pages/settings/StatisticsSettings.tsx; src/pages/TrainingDay.tsx |
| lightning-bg | 0 — candidato a ausência de consumo literal |
| character-frame | src/components/dashboard/CharacterCard.tsx |
| stat-gauge | 0 — candidato a ausência de consumo literal |
| stat-gauge-ring | 0 — candidato a ausência de consumo literal |
| text-gradient-cyan | src/components/agenda/AddEventDialog.tsx; src/components/dashboard/AttributeRadar.tsx; src/components/diet/DietPlanDialog.tsx; src/components/diet/FoodDialog.tsx; src/components/diet/MealDialog.tsx; src/components/training/AddExerciseDialog.tsx; src/components/training/TrainingPlanDialog.tsx |
| text-gradient-gold | src/components/missions/CreateMissionDialog.tsx; src/components/missions/MissionSummaryDialog.tsx; src/components/settings/SettingsHeader.tsx; src/pages/Profile.tsx |
| animate-pulse-glow | src/components/dashboard/CharacterCard.tsx |
| animate-float | 0 — candidato a ausência de consumo literal |
| animate-shine | 0 — candidato a ausência de consumo literal |
| animate-electric | 0 — candidato a ausência de consumo literal |
| clip-hexagon | src/components/ui/HexagonRank.tsx |
| no-scrollbar | src/components/missions/AreaMissionsView.tsx; src/components/missions/CreateMissionDialog.tsx; src/pages/Achievements.tsx |

Seletores extraídos por PostCSS, sem tratar URLs de fontes ou comentários como definições de classe.

## Sobrescritas e important

Não foi encontrado `!important` textual em src; há prefixos ! em classes (por exemplo `!flex-row` no Journal), que Tailwind compila com prioridade important. ClassName customizado pode substituir o default por cn/twMerge. A tabela quantitativa do documento 06 diferencia esses mecanismos. Classes utilitárias geradas, CSS de bibliotecas e estilos injetados pelo runtime não foram inventariados como regras CSS únicas; seria necessário inspecionar o CSS computado.

## Problema de fontes confirmado pelo build

`src/index.css:5` coloca @import após @tailwind. O build passou, mas avisou que @import deve anteceder outras regras. A presença do nome de uma fonte na configuração não comprova download/renderização dessa fonte. Priorizar verificação de computed font e rede antes de usar screenshots como baseline tipográfico.
