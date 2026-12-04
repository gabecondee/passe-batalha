# Arquitetura atual do frontend

Data: 03/12/2026 · Escopo: diretório de trabalho atual, incluindo alterações locais preexistentes.

Evidências `arquivo:linha` referem-se à numeração observada nesta auditoria. **Análise estática não equivale a validação visual ou funcional em produção.** Metodologia, limitações e verificações: [resumo executivo](00_RESUMO_EXECUTIVO.md).

## Stack e dependências

As versões declaradas vêm de package.json; as resolvidas vêm de package-lock.json, sem instalação/atualização. Dependência declarada não implica uso efetivo.

| Dependência | Declarada | Resolvida no lock | Arquivos importadores em src (estático) |
| --- | --- | --- | --- |
| @radix-ui/react-alert-dialog | ^1.1.14 | 1.1.14 | 1 |
| @radix-ui/react-checkbox | ^1.3.2 | 1.3.2 | 1 |
| @radix-ui/react-dialog | ^1.1.14 | 1.1.14 | 2 |
| @radix-ui/react-label | ^2.1.7 | 2.1.7 | 1 |
| @radix-ui/react-popover | ^1.1.14 | 1.1.14 | 1 |
| @radix-ui/react-scroll-area | ^1.2.9 | 1.2.9 | 1 |
| @radix-ui/react-select | ^2.2.5 | 2.2.5 | 1 |
| @radix-ui/react-slider | ^1.3.5 | 1.3.5 | 1 |
| @radix-ui/react-slot | ^1.2.3 | 1.2.3 | 1 |
| @radix-ui/react-tabs | ^1.1.12 | 1.1.12 | 1 |
| @radix-ui/react-toast | ^1.2.14 | 1.2.14 | 1 |
| @radix-ui/react-tooltip | ^1.2.7 | 1.2.7 | 1 |
| @supabase/supabase-js | ^2.112.3 | 2.112.3 | 2 |
| @tanstack/react-query | ^5.83.0 | 5.83.0 | 2 |
| class-variance-authority | ^0.7.1 | 0.7.1 | 3 |
| clsx | ^2.1.1 | 2.1.1 | 1 |
| date-fns | ^3.6.0 | 3.6.0 | 18 |
| dotenv | ^17.4.2 | 17.4.2 | 0 |
| embla-carousel-react | ^8.6.0 | 8.6.0 | 1 |
| framer-motion | ^12.34.0 | 12.34.0 | 33 |
| lucide-react | ^0.462.0 | 0.462.0 | 75 |
| next-themes | ^0.3.0 | 0.3.0 | 1 |
| react | ^18.3.1 | 18.3.1 | 86 |
| react-day-picker | ^8.10.1 | 8.10.1 | 2 |
| react-dom | ^18.3.1 | 18.3.1 | 1 |
| react-router-dom | ^6.30.1 | 6.30.4 | 33 |
| recharts | ^2.15.4 | 2.15.4 | 3 |
| sonner | ^1.7.4 | 1.7.4 | 23 |
| tailwind-merge | ^2.6.0 | 2.6.0 | 1 |
| tailwindcss-animate | ^1.0.7 | 1.0.7 | 0 |
| @eslint/js | ^9.32.0 | 9.32.0 | 0 |
| @tailwindcss/typography | ^0.5.16 | 0.5.16 | 0 |
| @testing-library/jest-dom | ^6.6.0 | 6.9.1 | 0 |
| @testing-library/react | ^16.0.0 | 16.3.2 | 0 |
| @types/node | ^22.16.5 | 22.16.5 | 0 |
| @types/react | ^18.3.23 | 18.3.23 | 0 |
| @types/react-dom | ^18.3.7 | 18.3.7 | 0 |
| @vitejs/plugin-react-swc | ^3.11.0 | 3.11.0 | 0 |
| autoprefixer | ^10.4.21 | 10.4.21 | 0 |
| eslint | ^9.32.0 | 9.32.0 | 0 |
| eslint-plugin-react-hooks | ^5.2.0 | 5.2.0 | 0 |
| eslint-plugin-react-refresh | ^0.4.20 | 0.4.20 | 0 |
| globals | ^15.15.0 | 15.15.0 | 0 |
| jsdom | ^20.0.3 | 20.0.3 | 0 |
| lovable-tagger | ^1.1.13 | 1.1.13 | 0 |
| postcss | ^8.5.6 | 8.5.25 | 0 |
| tailwindcss | ^3.4.17 | 3.4.17 | 0 |
| typescript | ^5.8.3 | 5.8.3 | 0 |
| typescript-eslint | ^8.38.0 | 8.38.0 | 0 |
| vite | ^5.4.19 | 5.4.21 | 0 |
| vite-plugin-pwa | ^1.3.0 | 1.3.0 | 0 |
| vitest | ^3.2.4 | 3.2.7 | 0 |

React 18 + React DOM compõem uma SPA TypeScript; Vite 5 com SWC empacota. React Router 6 fornece BrowserRouter e rotas explícitas. A biblioteca visual é um conjunto local de wrappers no estilo shadcn sobre Radix, sem pacote shadcn de runtime. Tailwind 3, PostCSS, autoprefixer, CVA, clsx e tailwind-merge organizam os estilos. Lucide fornece SVGs; emojis e imagens de domínio também são usados. Framer Motion e tailwindcss-animate animam; Recharts desenha gráficos e SkillsRadar implementa SVG próprio; Embla implementa carrossel do onboarding; DayPicker e date-fns atendem calendário/datas. TanStack Query está no topo e no ranking; parte importante dos dados usa hooks/efeitos próprios. Supabase é o cliente de persistência/autenticação, não foi acessado pela auditoria.

## Entradas, árvore e ciclo de renderização

```mermaid
flowchart TD
 HTML[index.html / root] --> MAIN[src/main.tsx]
 MAIN --> DOM[safeDomMutations]
 MAIN --> CSS[src/index.css]
 MAIN --> APP[App]
 APP --> QUERY[QueryClientProvider]
 QUERY --> TOOLTIP[TooltipProvider]
 TOOLTIP --> AUTH[AuthProvider]
 AUTH --> THEME[ThemeProvider]
 THEME --> GAME[GameProvider]
 GAME --> BOSS[BossProvider]
 BOSS --> TOAST[Toaster Radix + Sonner]
 BOSS --> BOUND[ErrorBoundary]
 BOUND --> ROUTER[BrowserRouter]
 ROUTER --> ROUTES[Routes explícitas]
 ROUTER --> ACH[GlobalAchievementPopup]
 ROUTES --> PUBLIC[Landing / legais / auth / preview / 404]
 ROUTES --> GUARD[ProtectedRoute]
 GUARD --> PAGE[Páginas internas]
 PAGE --> LAYOUT[MainLayout]
 LAYOUT --> NAV[Sidebar + BottomNav]
 LAYOUT --> CONTENT[children animados por pathname]
 LAYOUT --> LEVEL[LevelUpOverlay]
```

`src/main.tsx:1`; `src/App.tsx:51`; `src/components/layout/MainLayout.tsx:22`.

Não há Outlet ou árvore de layouts aninhados no roteador: cada página monta MainLayout por composição. Index é um controlador de fluxo e só mostra Dashboard depois das verificações de perfil/senha/onboarding. ProtectedRoute consulta auth e assinatura; o acesso em erro de assinatura é fail-open e o caso inativo executa signOut durante a renderização. As regras atuais devem ser preservadas até decisão específica.

ErrorBoundary engloba Router e páginas, mas Auth/Theme/Game/Boss e os toasters ficam fora dele. GameProvider também renderiza carregamento/alerta e MissionSaveDialog; BossProvider renderiza diálogo de confirmação de golpe, logo UI global não está toda dentro do shell. `safeDomMutations` altera Node.prototype para lidar com tradutores/WebView; isso participa da montagem e deve entrar na regressão de navegação/portais, sem ser removido como limpeza visual.

## Estrutura

| Diretório/arquivo | Função | Quantidade de arquivos analisados |
| --- | --- | --- |
| src/pages | 36 telas, incluindo 10 de settings; Dashboard indireto | 36 |
| src/components | 59 módulos visuais, incluindo 19 em ui | 59 |
| src/contexts | Auth, Theme, Game e Boss | 4 |
| src/hooks | Dados, estados de feedback, drag-scroll e toast | 14 |
| src/lib | Cálculo, domínio, storage, eventos, imagens e utilitários | 19 |
| src/services | Chamadas/serviços de auth, economia, avatar, missão e treino | 6 |
| src/data e src/types | Catálogos, modelos e metadados visuais | Ver inventário de dependências abaixo |
| src/integrations/supabase | Cliente e tipos gerados | 2 |
| src/assets | Recursos importados e originais | 85 |
| public | URLs públicas estáveis; não auditadas por remoção/deduplicação | 29 |
| supabase | Migrations, candidatos, históricos, funções e diagnósticos | Somente leitura de texto |
| docs | Documentação operacional/histórica | Auditoria nova em diretório dedicado |

## Providers, hooks e acoplamentos

| Módulo | Responsabilidade | Consumidores diretos |
| --- | --- | --- |
| `src/contexts/AuthContext.tsx:1` | Auth: sessão; Theme: aparência; Game: usuário/XP/missões/skills; Boss: batalhas (conforme nome) | src/App.tsx; src/components/achievements/GlobalAchievementPopup.tsx; src/components/auth/ProtectedRoute.tsx; src/components/onboarding/OnboardingWizard.tsx; src/contexts/BossContext.tsx; src/contexts/GameContext.tsx; src/hooks/useAchievementsData.ts; src/hooks/useAgenda.ts; src/hooks/useFinances.ts; src/hooks/useGlobalRanking.ts; src/hooks/useGoogleCalendar.ts; src/hooks/useJournal.ts; src/hooks/useMeals.ts; src/hooks/useShop.ts; src/hooks/useStreakReward.ts; src/lib/workoutStorage.ts; src/pages/Diet.tsx; src/pages/Index.tsx; src/pages/Landing.tsx; src/pages/settings/AccountSettings.tsx |
| `src/contexts/BossContext.tsx:1` | Auth: sessão; Theme: aparência; Game: usuário/XP/missões/skills; Boss: batalhas (conforme nome) | src/App.tsx; src/components/bosses/BossQuizDialog.tsx; src/hooks/useAchievementsData.ts; src/lib/bossValidation.ts; src/pages/BossDetail.tsx; src/pages/Bosses.tsx; src/pages/Dashboard.tsx; src/pages/settings/StatisticsSettings.tsx |
| `src/contexts/GameContext.tsx:1` | Auth: sessão; Theme: aparência; Game: usuário/XP/missões/skills; Boss: batalhas (conforme nome) | src/App.tsx; src/components/achievements/GlobalAchievementPopup.tsx; src/components/dashboard/EnergyCheckin.tsx; src/components/diet/DietPlanDialog.tsx; src/components/layout/MainLayout.tsx; src/components/missions/CreateMissionDialog.tsx; src/components/training/TrainingPlanDialog.tsx; src/hooks/useAchievementsData.ts; src/hooks/useAgenda.ts; src/pages/Bosses.tsx; src/pages/Dashboard.tsx; src/pages/Diet.tsx; src/pages/Index.tsx; src/pages/Inventory.tsx; src/pages/Missions.tsx; src/pages/Profile.tsx; src/pages/Ranking.tsx; src/pages/settings/GameplaySettings.tsx; src/pages/settings/ProfileSettings.tsx; src/pages/settings/SettingsHub.tsx; src/pages/settings/StatisticsSettings.tsx; src/pages/Skills.tsx; src/pages/Training.tsx |
| `src/contexts/ThemeContext.tsx:1` | Auth: sessão; Theme: aparência; Game: usuário/XP/missões/skills; Boss: batalhas (conforme nome) | src/App.tsx; src/components/theme/ThemeSelector.tsx |

EventBus conecta domínio e apresentação: missões, XP, economia, conquistas, treino, agenda, diário e refeições invalidam/recarregam estados em outras telas (`src/lib/eventBus.ts:1`). MainLayout depende diretamente de GameContext para level-up; ThemeProvider não sincroniza o banco. Gráficos recebem atributos ou transações e não compartilham um único adaptador de cores.

## Grafo de imports internos, completo por módulo analisado

Método: AST TypeScript de imports estáticos, resolução do alias @/ e caminhos relativos .ts/.tsx. Inclui imports só de tipo (não equivalem a dependência runtime). Não detecta dependências por evento, localStorage, strings de URL, injeção externa nem imports dinâmicos como prova de uso.

| Módulo | Dependências locais resolvidas |
| --- | --- |
| `src/App.tsx:1` | src/components/ui/toaster.tsx; src/components/ui/sonner.tsx; src/components/ui/tooltip.tsx; src/contexts/GameContext.tsx; src/contexts/BossContext.tsx; src/contexts/ThemeContext.tsx; src/contexts/AuthContext.tsx; src/components/auth/ProtectedRoute.tsx; src/components/ErrorBoundary.tsx; src/pages/Landing.tsx; src/pages/Index.tsx; src/pages/Privacy.tsx; src/pages/Terms.tsx; src/pages/Skills.tsx; src/pages/Missions.tsx; src/pages/Inventory.tsx; src/pages/Resources.tsx; src/pages/Diet.tsx; src/pages/MealDetail.tsx; src/pages/Ranking.tsx; src/pages/Profile.tsx; src/pages/settings/SettingsHub.tsx; src/pages/settings/ProfileSettings.tsx; src/pages/settings/GameplaySettings.tsx; src/pages/settings/AppearanceSettings.tsx; src/pages/settings/IntegrationsSettings.tsx; src/pages/settings/StatisticsSettings.tsx; src/pages/settings/FragmentsSettings.tsx; src/pages/settings/SupportSettings.tsx; src/pages/settings/AccountSettings.tsx; src/pages/settings/LegalSettings.tsx; src/components/achievements/GlobalAchievementPopup.tsx; src/pages/Bosses.tsx; src/pages/BossDetail.tsx; src/pages/Training.tsx; src/pages/TrainingDay.tsx; src/pages/Shop.tsx; src/pages/Agenda.tsx; src/pages/Achievements.tsx; src/pages/Journal.tsx; src/pages/NotFound.tsx; src/pages/OnboardingPreview.tsx; src/pages/ForgotPassword.tsx; src/pages/ResetPassword.tsx; src/pages/InactiveSubscription.tsx |
| `src/components/achievements/GlobalAchievementPopup.tsx:1` | src/hooks/useAchievementsData.ts; src/contexts/GameContext.tsx; src/contexts/AuthContext.tsx; src/hooks/useStreakReward.ts; src/lib/eventBus.ts; src/lib/missionRewards.ts; src/integrations/supabase/client.ts; src/data/achievementsData.ts; src/lib/utils.ts |
| `src/components/agenda/AddEventDialog.tsx:1` | src/components/ui/dialog.tsx; src/components/ui/button.tsx; src/components/ui/input.tsx; src/components/ui/label.tsx; src/components/ui/textarea.tsx; src/components/ui/select.tsx; src/components/ui/checkbox.tsx; src/components/ui/popover.tsx; src/components/ui/calendar.tsx; src/lib/utils.ts; src/types/agenda.ts; src/hooks/useAgenda.ts |
| `src/components/auth/ProtectedRoute.tsx:1` | src/contexts/AuthContext.tsx; src/integrations/supabase/client.ts; src/hooks/useSubscriptionStatus.ts |
| `src/components/auth/SetPassword.tsx:1` | src/integrations/supabase/client.ts; src/components/ui/button.tsx; src/components/ui/input.tsx |
| `src/components/bosses/BossQuizDialog.tsx:1` | src/components/ui/dialog.tsx; src/components/ui/input.tsx; src/components/ui/button.tsx; src/lib/utils.ts; src/integrations/supabase/client.ts; src/contexts/BossContext.tsx; src/types/boss.ts; src/lib/bossValidation.ts; src/lib/bossImageStorage.ts |
| `src/components/dashboard/AttributeRadar.tsx:1` | src/types/game.ts |
| `src/components/dashboard/CharacterCard.tsx:1` | src/types/game.ts; src/components/ui/HexagonRank.tsx; src/hooks/useStreakReward.ts |
| `src/components/dashboard/EnergyCheckin.tsx:1` | src/lib/eventBus.ts; src/lib/missionRewards.ts; src/lib/utils.ts; src/contexts/GameContext.tsx; src/hooks/useStreakReward.ts; src/components/dashboard/StreakRewardScreen.tsx |
| `src/components/dashboard/SkillsRadar.tsx:1` | src/types/game.ts; src/lib/utils.ts |
| `src/components/dashboard/StreakRewardScreen.tsx:1` | src/lib/utils.ts; src/hooks/useStreakReward.ts |
| `src/components/diet/DietPlanDialog.tsx:1` | src/components/ui/dialog.tsx; src/components/ui/button.tsx; src/components/ui/calendar.tsx; src/components/ui/popover.tsx; src/contexts/GameContext.tsx; src/integrations/supabase/client.ts; src/integrations/supabase/types.ts; src/lib/utils.ts |
| `src/components/diet/FoodDialog.tsx:1` | src/components/ui/dialog.tsx; src/components/ui/button.tsx; src/components/ui/input.tsx; src/components/ui/label.tsx; src/integrations/supabase/client.ts |
| `src/components/diet/MealDialog.tsx:1` | src/components/ui/dialog.tsx; src/components/ui/button.tsx; src/components/ui/input.tsx; src/components/ui/label.tsx |
| `src/components/ErrorBoundary.tsx:1` | src/components/ui/button.tsx |
| `src/components/inventory/AddTransactionDialog.tsx:1` | src/types/finance.ts; src/components/ui/dialog.tsx; src/components/ui/button.tsx; src/components/ui/input.tsx; src/components/ui/label.tsx; src/components/ui/select.tsx; src/components/ui/popover.tsx; src/components/ui/calendar.tsx; src/hooks/use-toast.ts; src/lib/utils.ts |
| `src/components/inventory/ExpenseBreakdown.tsx:1` | src/types/finance.ts; src/lib/utils.ts |
| `src/components/inventory/ResourceBag.tsx:1` | src/hooks/useFinances.ts; src/components/inventory/TransactionTable.tsx; src/components/inventory/AddTransactionDialog.tsx; src/components/inventory/ExpenseBreakdown.tsx; src/components/ui/button.tsx; src/components/ui/tabs.tsx; src/components/ui/select.tsx; src/types/finance.ts; src/lib/utils.ts; src/components/ui/popover.tsx; src/components/ui/calendar.tsx; src/lib/financeDates.ts |
| `src/components/inventory/TransactionTable.tsx:1` | src/types/finance.ts; src/lib/utils.ts |
| `src/components/journal/JournalEntryDialog.tsx:1` | src/components/ui/dialog.tsx; src/components/ui/button.tsx; src/components/ui/input.tsx; src/components/ui/textarea.tsx; src/components/ui/label.tsx; src/components/ui/select.tsx; src/hooks/useJournal.ts; src/lib/utils.ts |
| `src/components/layout/BottomNav.tsx:1` | src/lib/utils.ts; src/lib/navModules.ts |
| `src/components/layout/MainLayout.tsx:1` | src/components/layout/Sidebar.tsx; src/components/layout/BottomNav.tsx; src/components/ui/LevelUpOverlay.tsx; src/contexts/GameContext.tsx |
| `src/components/layout/PageTransition.tsx:1` | Nenhuma importação interna resolvida |
| `src/components/layout/Sidebar.tsx:1` | src/lib/utils.ts; src/lib/navModules.ts |
| `src/components/missions/AreaMissionsView.tsx:1` | src/hooks/useDragScroll.ts; src/types/game.ts; src/components/missions/CreateMissionDialog.tsx; src/services/missionPersistence.ts; src/components/missions/MissionSummaryDialog.tsx; src/lib/utils.ts; src/lib/missionStatus.ts |
| `src/components/missions/CreateMissionDialog.tsx:1` | src/contexts/GameContext.tsx; src/types/game.ts; src/components/ui/dialog.tsx; src/components/ui/button.tsx; src/components/ui/input.tsx; src/components/ui/label.tsx; src/components/ui/textarea.tsx; src/components/ui/popover.tsx; src/components/ui/calendar.tsx; src/lib/utils.ts; src/hooks/useDragScroll.ts; src/lib/missionRewards.ts; src/services/missionPersistence.ts; src/lib/missionStatus.ts |
| `src/components/missions/MissionSaveDialog.tsx:1` | src/components/ui/button.tsx; src/components/ui/dialog.tsx; src/services/missionPersistence.ts |
| `src/components/missions/MissionSummaryDialog.tsx:1` | src/types/game.ts; src/components/ui/dialog.tsx; src/components/ui/label.tsx; src/lib/utils.ts |
| `src/components/onboarding/OnboardingWizard.tsx:1` | src/components/ui/button.tsx; src/components/ui/input.tsx; src/components/ui/slider.tsx; src/integrations/supabase/client.ts; src/services/auth.ts; src/lib/edgeFunctionError.ts; src/contexts/AuthContext.tsx; src/components/onboarding/StepIndicator.tsx; src/components/dashboard/SkillsRadar.tsx |
| `src/components/onboarding/StepIndicator.tsx:1` | Nenhuma importação interna resolvida |
| `src/components/ranking/RankingAvatar.tsx:1` | Nenhuma importação interna resolvida |
| `src/components/settings/SettingsCard.tsx:1` | src/lib/utils.ts |
| `src/components/settings/SettingsHeader.tsx:1` | Nenhuma importação interna resolvida |
| `src/components/skills/AddSkillDialog.tsx:1` | src/components/ui/dialog.tsx; src/components/ui/button.tsx; src/components/ui/input.tsx; src/components/ui/label.tsx; src/components/ui/textarea.tsx; src/types/game.ts; src/lib/utils.ts |
| `src/components/theme/ThemeSelector.tsx:1` | src/contexts/ThemeContext.tsx |
| `src/components/training/AddExerciseDialog.tsx:1` | src/components/ui/dialog.tsx; src/components/ui/button.tsx; src/components/ui/input.tsx; src/components/ui/label.tsx |
| `src/components/training/ExerciseCard.tsx:1` | src/lib/workoutStorage.ts; src/lib/utils.ts |
| `src/components/training/MuscleIcon.tsx:1` | src/lib/workoutStorage.ts; src/lib/utils.ts |
| `src/components/training/MuscleSelectorDialog.tsx:1` | src/components/ui/dialog.tsx; src/components/ui/button.tsx; src/lib/workoutStorage.ts; src/components/training/MuscleIcon.tsx; src/lib/utils.ts |
| `src/components/training/TrainingPlanDialog.tsx:1` | src/components/ui/dialog.tsx; src/components/ui/button.tsx; src/components/ui/popover.tsx; src/components/ui/calendar.tsx; src/lib/utils.ts; src/contexts/GameContext.tsx; src/integrations/supabase/client.ts; src/lib/workoutStorage.ts; src/integrations/supabase/types.ts |
| `src/components/training/WorkoutResultDialog.tsx:1` | Nenhuma importação interna resolvida |
| `src/components/ui/alert-dialog.tsx:1` | src/lib/utils.ts; src/components/ui/button.tsx |
| `src/components/ui/button.tsx:1` | src/lib/utils.ts |
| `src/components/ui/calendar.tsx:1` | src/lib/utils.ts; src/components/ui/button.tsx; src/components/ui/select.tsx; src/components/ui/scroll-area.tsx |
| `src/components/ui/checkbox.tsx:1` | src/lib/utils.ts |
| `src/components/ui/dialog.tsx:1` | src/lib/utils.ts |
| `src/components/ui/HexagonRank.tsx:1` | src/lib/utils.ts |
| `src/components/ui/input.tsx:1` | src/lib/utils.ts |
| `src/components/ui/label.tsx:1` | src/lib/utils.ts |
| `src/components/ui/LevelUpOverlay.tsx:1` | Nenhuma importação interna resolvida |
| `src/components/ui/popover.tsx:1` | src/lib/utils.ts |
| `src/components/ui/scroll-area.tsx:1` | src/lib/utils.ts |
| `src/components/ui/select.tsx:1` | src/lib/utils.ts |
| `src/components/ui/slider.tsx:1` | src/lib/utils.ts |
| `src/components/ui/sonner.tsx:1` | Nenhuma importação interna resolvida |
| `src/components/ui/tabs.tsx:1` | src/lib/utils.ts |
| `src/components/ui/textarea.tsx:1` | src/lib/utils.ts |
| `src/components/ui/toast.tsx:1` | src/lib/utils.ts |
| `src/components/ui/toaster.tsx:1` | src/hooks/use-toast.ts; src/components/ui/toast.tsx |
| `src/components/ui/tooltip.tsx:1` | src/lib/utils.ts |
| `src/contexts/AuthContext.tsx:1` | src/integrations/supabase/client.ts |
| `src/contexts/BossContext.tsx:1` | src/components/ui/dialog.tsx; src/components/ui/button.tsx; src/types/boss.ts; src/integrations/supabase/client.ts; src/contexts/AuthContext.tsx; src/lib/eventBus.ts; src/lib/bossValidation.ts |
| `src/contexts/GameContext.tsx:1` | src/types/game.ts; src/data/mockData.ts; src/lib/leveling.ts; src/lib/eventBus.ts; src/integrations/supabase/client.ts; src/contexts/AuthContext.tsx; src/hooks/useMissionPersistence.ts; src/hooks/useXpBalance.ts; src/components/missions/MissionSaveDialog.tsx; src/services/missionPersistence.ts; src/services/profileAvatar.ts |
| `src/contexts/ThemeContext.tsx:1` | Nenhuma importação interna resolvida |
| `src/data/achievementsData.ts:1` | Nenhuma importação interna resolvida |
| `src/data/bossData.ts:1` | src/types/boss.ts |
| `src/data/mockData.ts:1` | src/types/game.ts |
| `src/hooks/use-toast.ts:1` | src/components/ui/toast.tsx |
| `src/hooks/useAchievementsData.ts:1` | src/data/achievementsData.ts; src/contexts/GameContext.tsx; src/contexts/BossContext.tsx; src/hooks/useFinances.ts; src/hooks/useStreakReward.ts; src/lib/eventBus.ts; src/hooks/useGlobalRanking.ts; src/contexts/AuthContext.tsx; src/integrations/supabase/client.ts |
| `src/hooks/useAgenda.ts:1` | src/types/agenda.ts; src/contexts/GameContext.tsx; src/services/googleCalendar.ts; src/integrations/supabase/client.ts; src/contexts/AuthContext.tsx; src/hooks/useGoogleCalendar.ts; src/lib/workoutStorage.ts; src/lib/eventBus.ts; src/lib/missionRewards.ts; src/services/workoutCompletion.ts |
| `src/hooks/useDragScroll.ts:1` | Nenhuma importação interna resolvida |
| `src/hooks/useFinances.ts:1` | src/types/finance.ts; src/hooks/use-toast.ts; src/lib/eventBus.ts; src/integrations/supabase/client.ts; src/integrations/supabase/types.ts; src/contexts/AuthContext.tsx; src/lib/financeDates.ts |
| `src/hooks/useGlobalRanking.ts:1` | src/integrations/supabase/client.ts; src/contexts/AuthContext.tsx; src/lib/eventBus.ts; src/lib/progression.ts |
| `src/hooks/useGoogleCalendar.ts:1` | src/contexts/AuthContext.tsx; src/types/agenda.ts; src/hooks/use-toast.ts; src/services/googleCalendar.ts |
| `src/hooks/useJournal.ts:1` | src/lib/eventBus.ts; src/integrations/supabase/client.ts; src/integrations/supabase/types.ts; src/contexts/AuthContext.tsx |
| `src/hooks/useMeals.ts:1` | src/components/diet/FoodDialog.tsx; src/lib/eventBus.ts; src/integrations/supabase/client.ts; src/contexts/AuthContext.tsx |
| `src/hooks/useMissionPersistence.ts:1` | src/types/game.ts; src/lib/eventBus.ts; src/lib/missionRewards.ts; src/services/missionPersistence.ts |
| `src/hooks/useShop.ts:1` | src/integrations/supabase/client.ts; src/contexts/AuthContext.tsx; src/services/economy.ts; src/lib/localImages.ts |
| `src/hooks/useStreakReward.ts:1` | src/lib/eventBus.ts; src/integrations/supabase/client.ts; src/contexts/AuthContext.tsx; src/lib/streakReward.ts; src/services/economy.ts |
| `src/hooks/useSubscriptionStatus.ts:1` | src/integrations/supabase/client.ts |
| `src/hooks/useXpBalance.ts:1` | src/integrations/supabase/client.ts; src/lib/eventBus.ts; src/types/game.ts; src/lib/progression.ts |
| `src/index.css:1` | Nenhuma importação interna resolvida |
| `src/integrations/supabase/client.ts:1` | src/integrations/supabase/types.ts |
| `src/integrations/supabase/types.ts:1` | Nenhuma importação interna resolvida |
| `src/lib/bossImageStorage.ts:1` | src/integrations/supabase/client.ts; src/lib/optimizePortrait.ts; src/lib/localImages.ts |
| `src/lib/bossValidation.ts:1` | src/contexts/BossContext.tsx; src/types/boss.ts |
| `src/lib/edgeFunctionError.ts:1` | Nenhuma importação interna resolvida |
| `src/lib/eventBus.ts:1` | Nenhuma importação interna resolvida |
| `src/lib/financeDates.ts:1` | Nenhuma importação interna resolvida |
| `src/lib/leveling.ts:1` | Nenhuma importação interna resolvida |
| `src/lib/localImages.ts:1` | Nenhuma importação interna resolvida |
| `src/lib/mealIcon.ts:1` | Nenhuma importação interna resolvida |
| `src/lib/missionRewards.ts:1` | src/types/game.ts |
| `src/lib/missionStatus.ts:1` | src/types/game.ts; src/lib/missionRewards.ts |
| `src/lib/navModules.ts:1` | Nenhuma importação interna resolvida |
| `src/lib/optimizePortrait.ts:1` | Nenhuma importação interna resolvida |
| `src/lib/profileImage.ts:1` | Nenhuma importação interna resolvida |
| `src/lib/progression.ts:1` | src/types/game.ts; src/lib/leveling.ts |
| `src/lib/safeDomMutations.ts:1` | Nenhuma importação interna resolvida |
| `src/lib/storageImageCache.ts:1` | Nenhuma importação interna resolvida |
| `src/lib/streakReward.ts:1` | src/lib/missionRewards.ts |
| `src/lib/utils.ts:1` | Nenhuma importação interna resolvida |
| `src/lib/workoutStorage.ts:1` | src/services/workoutCompletion.ts; src/components/training/TrainingPlanDialog.tsx; src/integrations/supabase/types.ts; src/integrations/supabase/client.ts; src/contexts/AuthContext.tsx; src/lib/eventBus.ts; src/lib/missionRewards.ts |
| `src/main.tsx:1` | src/lib/safeDomMutations.ts; src/App.tsx; src/index.css |
| `src/pages/Achievements.tsx:1` | src/hooks/useDragScroll.ts; src/components/layout/MainLayout.tsx; src/components/layout/PageTransition.tsx; src/hooks/useAchievementsData.ts; src/data/achievementsData.ts; src/lib/utils.ts |
| `src/pages/Agenda.tsx:1` | src/components/layout/MainLayout.tsx; src/components/layout/PageTransition.tsx; src/components/agenda/AddEventDialog.tsx; src/hooks/useAgenda.ts; src/types/agenda.ts; src/lib/utils.ts |
| `src/pages/BossDetail.tsx:1` | src/components/layout/MainLayout.tsx; src/components/layout/PageTransition.tsx; src/contexts/BossContext.tsx; src/types/boss.ts; src/lib/utils.ts; src/lib/localImages.ts; src/components/ui/button.tsx; src/components/ui/dialog.tsx; src/components/ui/alert-dialog.tsx |
| `src/pages/Bosses.tsx:1` | src/components/layout/MainLayout.tsx; src/components/layout/PageTransition.tsx; src/contexts/GameContext.tsx; src/contexts/BossContext.tsx; src/types/boss.ts; src/lib/utils.ts; src/components/ui/button.tsx; src/components/ui/dialog.tsx; src/components/ui/alert-dialog.tsx; src/components/bosses/BossQuizDialog.tsx; src/lib/localImages.ts |
| `src/pages/Dashboard.tsx:1` | src/components/dashboard/EnergyCheckin.tsx; src/components/layout/MainLayout.tsx; src/components/ui/LevelUpOverlay.tsx; src/components/dashboard/SkillsRadar.tsx; src/contexts/GameContext.tsx; src/contexts/BossContext.tsx; src/hooks/useAgenda.ts; src/lib/missionRewards.ts; src/lib/missionStatus.ts; src/hooks/useStreakReward.ts; src/lib/utils.ts |
| `src/pages/Diet.tsx:1` | src/components/layout/MainLayout.tsx; src/components/diet/DietPlanDialog.tsx; src/components/diet/MealDialog.tsx; src/hooks/useMeals.ts; src/lib/mealIcon.ts; src/integrations/supabase/client.ts; src/contexts/AuthContext.tsx; src/contexts/GameContext.tsx; src/lib/eventBus.ts |
| `src/pages/ForgotPassword.tsx:1` | src/integrations/supabase/client.ts |
| `src/pages/InactiveSubscription.tsx:1` | src/components/ui/button.tsx |
| `src/pages/Index.tsx:1` | src/pages/Dashboard.tsx; src/components/onboarding/OnboardingWizard.tsx; src/components/auth/SetPassword.tsx; src/integrations/supabase/client.ts; src/contexts/AuthContext.tsx; src/contexts/GameContext.tsx; src/components/auth/ProtectedRoute.tsx |
| `src/pages/Inventory.tsx:1` | src/components/layout/MainLayout.tsx; src/components/layout/PageTransition.tsx; src/contexts/GameContext.tsx; src/hooks/useFinances.ts; src/hooks/useStreakReward.ts; src/lib/utils.ts |
| `src/pages/Journal.tsx:1` | src/components/layout/MainLayout.tsx; src/components/layout/PageTransition.tsx; src/components/ui/button.tsx; src/components/ui/dialog.tsx; src/components/ui/input.tsx; src/components/ui/label.tsx; src/components/journal/JournalEntryDialog.tsx; src/hooks/useJournal.ts; src/lib/utils.ts |
| `src/pages/Landing.tsx:1` | src/contexts/AuthContext.tsx |
| `src/pages/MealDetail.tsx:1` | src/components/layout/MainLayout.tsx; src/components/ui/button.tsx; src/hooks/useMeals.ts; src/components/diet/MealDialog.tsx; src/components/diet/FoodDialog.tsx; src/lib/mealIcon.ts |
| `src/pages/Missions.tsx:1` | src/components/layout/MainLayout.tsx; src/components/missions/AreaMissionsView.tsx; src/contexts/GameContext.tsx; src/types/game.ts; src/lib/missionStatus.ts; src/lib/utils.ts |
| `src/pages/NotFound.tsx:1` | Nenhuma importação interna resolvida |
| `src/pages/OnboardingPreview.tsx:1` | src/components/onboarding/OnboardingWizard.tsx |
| `src/pages/Privacy.tsx:1` | Nenhuma importação interna resolvida |
| `src/pages/Profile.tsx:1` | src/components/layout/MainLayout.tsx; src/components/dashboard/CharacterCard.tsx; src/components/dashboard/AttributeRadar.tsx; src/contexts/GameContext.tsx; src/lib/profileImage.ts; src/lib/utils.ts |
| `src/pages/Ranking.tsx:1` | src/components/ranking/RankingAvatar.tsx; src/components/layout/MainLayout.tsx; src/contexts/GameContext.tsx; src/hooks/useGlobalRanking.ts; src/lib/utils.ts |
| `src/pages/ResetPassword.tsx:1` | src/integrations/supabase/client.ts |
| `src/pages/Resources.tsx:1` | src/components/layout/MainLayout.tsx; src/components/layout/PageTransition.tsx; src/components/inventory/ResourceBag.tsx |
| `src/pages/settings/AccountSettings.tsx:1` | src/components/layout/MainLayout.tsx; src/components/settings/SettingsHeader.tsx; src/integrations/supabase/client.ts; src/integrations/supabase/types.ts; src/contexts/AuthContext.tsx; src/hooks/useSubscriptionStatus.ts |
| `src/pages/settings/AppearanceSettings.tsx:1` | src/components/layout/MainLayout.tsx; src/components/settings/SettingsHeader.tsx; src/components/theme/ThemeSelector.tsx |
| `src/pages/settings/FragmentsSettings.tsx:1` | src/components/layout/MainLayout.tsx; src/components/settings/SettingsHeader.tsx; src/hooks/useStreakReward.ts |
| `src/pages/settings/GameplaySettings.tsx:1` | src/components/layout/MainLayout.tsx; src/components/settings/SettingsHeader.tsx; src/contexts/GameContext.tsx; src/lib/utils.ts |
| `src/pages/settings/IntegrationsSettings.tsx:1` | src/components/layout/MainLayout.tsx; src/components/settings/SettingsHeader.tsx; src/hooks/useAgenda.ts; src/components/ui/button.tsx |
| `src/pages/settings/LegalSettings.tsx:1` | src/components/layout/MainLayout.tsx; src/components/settings/SettingsCard.tsx |
| `src/pages/settings/ProfileSettings.tsx:1` | src/components/layout/MainLayout.tsx; src/components/settings/SettingsHeader.tsx; src/contexts/GameContext.tsx; src/integrations/supabase/client.ts; src/components/ui/popover.tsx; src/components/ui/calendar.tsx; src/components/ui/button.tsx; src/components/ui/select.tsx; src/lib/utils.ts; src/lib/profileImage.ts |
| `src/pages/settings/SettingsHub.tsx:1` | src/components/layout/MainLayout.tsx; src/components/settings/SettingsCard.tsx; src/contexts/GameContext.tsx |
| `src/pages/settings/StatisticsSettings.tsx:1` | src/components/layout/MainLayout.tsx; src/components/settings/SettingsHeader.tsx; src/contexts/GameContext.tsx; src/hooks/useAgenda.ts; src/hooks/useJournal.ts; src/hooks/useFinances.ts; src/hooks/useAchievementsData.ts; src/contexts/BossContext.tsx; src/hooks/useStreakReward.ts; src/hooks/useGlobalRanking.ts |
| `src/pages/settings/SupportSettings.tsx:1` | src/components/layout/MainLayout.tsx; src/components/settings/SettingsHeader.tsx; src/components/settings/SettingsCard.tsx |
| `src/pages/Shop.tsx:1` | src/components/layout/MainLayout.tsx; src/hooks/useStreakReward.ts; src/hooks/useShop.ts; src/lib/utils.ts |
| `src/pages/Skills.tsx:1` | src/components/layout/MainLayout.tsx; src/components/dashboard/SkillsRadar.tsx; src/components/skills/AddSkillDialog.tsx; src/contexts/GameContext.tsx; src/types/game.ts; src/components/ui/dialog.tsx |
| `src/pages/Terms.tsx:1` | Nenhuma importação interna resolvida |
| `src/pages/Training.tsx:1` | src/components/layout/MainLayout.tsx; src/components/ui/button.tsx; src/components/training/TrainingPlanDialog.tsx; src/components/ui/alert-dialog.tsx; src/contexts/GameContext.tsx; src/hooks/use-toast.ts; src/lib/workoutStorage.ts; src/lib/utils.ts |
| `src/pages/TrainingDay.tsx:1` | src/components/layout/MainLayout.tsx; src/components/ui/button.tsx; src/components/training/MuscleSelectorDialog.tsx; src/components/training/AddExerciseDialog.tsx; src/components/training/ExerciseCard.tsx; src/components/training/MuscleIcon.tsx; src/components/training/WorkoutResultDialog.tsx; src/lib/utils.ts; src/lib/workoutStorage.ts |
| `src/services/auth.ts:1` | src/integrations/supabase/client.ts |
| `src/services/economy.ts:1` | src/integrations/supabase/client.ts; src/integrations/supabase/types.ts |
| `src/services/googleCalendar.ts:1` | src/types/agenda.ts; src/integrations/supabase/client.ts |
| `src/services/missionPersistence.ts:1` | src/integrations/supabase/client.ts; src/integrations/supabase/types.ts; src/types/game.ts; src/lib/missionRewards.ts; src/lib/missionStatus.ts |
| `src/services/profileAvatar.ts:1` | src/integrations/supabase/client.ts; src/lib/optimizePortrait.ts |
| `src/services/workoutCompletion.ts:1` | src/integrations/supabase/client.ts; src/integrations/supabase/types.ts |
| `src/types/agenda.ts:1` | Nenhuma importação interna resolvida |
| `src/types/boss.ts:1` | Nenhuma importação interna resolvida |
| `src/types/finance.ts:1` | Nenhuma importação interna resolvida |
| `src/types/game.ts:1` | Nenhuma importação interna resolvida |
| `src/vite-env.d.ts:1` | Nenhuma importação interna resolvida |
