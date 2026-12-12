# Estrutura de src

## Árvore até o terceiro nível

A raiz src tem nível zero. As reticências indicam subárvores abaixo do limite.

```text
src/
├── assets/
│   ├── muscles/
│   │   ├── abductors.webp
│   │   ├── abs.webp
│   │   ├── adductors.webp
│   │   ├── back.webp
│   │   ├── biceps.webp
│   │   ├── calves.webp
│   │   ├── cardio.webp
│   │   ├── chest.webp
│   │   ├── forearms.webp
│   │   ├── full_body.webp
│   │   ├── glutes.webp
│   │   ├── hamstrings.webp
│   │   ├── quads.webp
│   │   ├── shoulders.webp
│   │   ├── trapezius.webp
│   │   └── triceps.webp
│   ├── originals/
│   │   ├── muscles/ …
│   │   ├── class-curandeiro.png
│   │   ├── class-mage-v2.jpeg
│   │   ├── class-paladin-v2.jpeg
│   │   ├── class-rogue-v2.jpeg
│   │   ├── class-warrior-v2.jpeg
│   │   ├── hakim-mascot.png
│   │   ├── hakim.png
│   │   └── hakim2.png
│   ├── boss-morthzul.webp
│   ├── boss-nargul.webp
│   ├── boss-oculus-somnus.webp
│   ├── class-curandeiro.webp
│   ├── class-mage-v2.webp
│   ├── class-paladin-v2.webp
│   ├── class-rogue-v2.webp
│   ├── class-warrior-v2.webp
│   ├── hakim-mascot.webp
│   ├── hakim2.webp
│   └── logo.png
├── components/
│   ├── achievements/
│   │   └── GlobalAchievementPopup.tsx
│   ├── agenda/
│   │   ├── AddEventDialog.test.tsx
│   │   └── AddEventDialog.tsx
│   ├── auth/
│   │   ├── ProtectedRoute.test.tsx
│   │   ├── ProtectedRoute.tsx
│   │   └── SetPassword.tsx
│   ├── bosses/
│   │   └── BossQuizDialog.tsx
│   ├── dashboard/
│   │   ├── AttributeRadar.tsx
│   │   ├── CharacterCard.tsx
│   │   ├── DailyMissionFilters.tsx
│   │   ├── DailyMissionOrder.test.tsx
│   │   ├── DailyMissionOrder.tsx
│   │   ├── DailyMissionRow.test.tsx
│   │   ├── DailyMissionRow.tsx
│   │   ├── EnergyCheckin.tsx
│   │   ├── EnergyHistoryCard.test.tsx
│   │   ├── EnergyHistoryCard.tsx
│   │   ├── SkillsRadar.tsx
│   │   └── StreakRewardScreen.tsx
│   ├── diet/
│   │   ├── DietPlanDialog.tsx
│   │   ├── FoodDialog.tsx
│   │   ├── MealDialog.tsx
│   │   ├── NutritionRewardDialog.tsx
│   │   ├── WaterIntake.test.tsx
│   │   └── WaterIntake.tsx
│   ├── inventory/
│   │   ├── AddTransactionDialog.tsx
│   │   ├── ExpenseBreakdown.tsx
│   │   ├── ResourceBag.test.tsx
│   │   ├── ResourceBag.tsx
│   │   └── TransactionTable.tsx
│   ├── journal/
│   │   └── JournalEntryDialog.tsx
│   ├── layout/
│   │   ├── BottomNav.tsx
│   │   ├── MainLayout.tsx
│   │   ├── PageTransition.tsx
│   │   └── Sidebar.tsx
│   ├── missions/
│   │   ├── AreaMissionsView.tsx
│   │   ├── CreateMissionDialog.test.tsx
│   │   ├── CreateMissionDialog.tsx
│   │   ├── MissionDailySteps.test.tsx
│   │   ├── MissionDailySteps.tsx
│   │   ├── MissionFilterBands.test.tsx
│   │   ├── MissionFilterBands.tsx
│   │   ├── MissionHistoryCalendar.tsx
│   │   ├── MissionLimitsInfo.tsx
│   │   ├── MissionListRow.tsx
│   │   └── MissionSaveDialog.tsx
│   ├── onboarding/
│   │   ├── OnboardingWizard.tsx
│   │   └── StepIndicator.tsx
│   ├── ranking/
│   │   ├── RankingAvatar.test.tsx
│   │   └── RankingAvatar.tsx
│   ├── settings/
│   │   ├── SettingsCard.tsx
│   │   └── SettingsHeader.tsx
│   ├── skills/
│   │   └── AddSkillDialog.tsx
│   ├── theme/
│   │   └── ThemeSelector.tsx
│   ├── training/
│   │   ├── AddExerciseDialog.tsx
│   │   ├── ExerciseCard.tsx
│   │   ├── ExerciseOrder.test.tsx
│   │   ├── ExerciseOrder.tsx
│   │   ├── MuscleIcon.tsx
│   │   ├── MuscleSelectorDialog.tsx
│   │   ├── TrainingPlanDialog.tsx
│   │   └── WorkoutResultDialog.tsx
│   ├── ui/
│   │   ├── alert-dialog.tsx
│   │   ├── button.tsx
│   │   ├── calendar.tsx
│   │   ├── checkbox.tsx
│   │   ├── dialog.tsx
│   │   ├── HexagonRank.tsx
│   │   ├── input.tsx
│   │   ├── label.tsx
│   │   ├── LevelUpOverlay.tsx
│   │   ├── popover.tsx
│   │   ├── reorder-button.tsx
│   │   ├── scroll-area.tsx
│   │   ├── select.tsx
│   │   ├── slider.tsx
│   │   ├── sonner.tsx
│   │   ├── tabs.tsx
│   │   ├── textarea.tsx
│   │   ├── toast.tsx
│   │   ├── toaster.tsx
│   │   └── tooltip.tsx
│   └── ErrorBoundary.tsx
├── contexts/
│   ├── AuthContext.test.tsx
│   ├── AuthContext.tsx
│   ├── BossContext.audit.test.tsx
│   ├── BossContext.test.ts
│   ├── BossContext.tsx
│   ├── GameContext.tsx
│   ├── GameContext.xp.test.tsx
│   └── ThemeContext.tsx
├── data/
│   ├── achievementsData.ts
│   ├── bossData.ts
│   └── mockData.ts
├── hooks/
│   ├── use-toast.ts
│   ├── useAchievementsData.ts
│   ├── useAgenda.google.test.tsx
│   ├── useAgenda.test.tsx
│   ├── useAgenda.ts
│   ├── useDragScroll.ts
│   ├── useEnergyHistory.test.tsx
│   ├── useEnergyHistory.ts
│   ├── useFinances.ts
│   ├── useGlobalRanking.test.tsx
│   ├── useGlobalRanking.ts
│   ├── useGoogleCalendar.test.tsx
│   ├── useGoogleCalendar.ts
│   ├── useJournal.ts
│   ├── useMeals.test.tsx
│   ├── useMeals.ts
│   ├── useMissionDailySteps.ts
│   ├── useMissionPersistence.test.tsx
│   ├── useMissionPersistence.ts
│   ├── useNutritionDay.test.tsx
│   ├── useNutritionDay.ts
│   ├── useShop.test.tsx
│   ├── useShop.ts
│   ├── useStreakReward.test.tsx
│   ├── useStreakReward.ts
│   ├── useSubscriptionStatus.ts
│   ├── useTrainingExerciseOrder.ts
│   ├── useXpBalance.test.tsx
│   └── useXpBalance.ts
├── integrations/
│   └── supabase/
│       ├── client.ts
│       ├── energyHistoryContract.ts
│       ├── missionContract.ts
│       ├── nutritionContract.ts
│       ├── trainingOrderContract.ts
│       └── types.ts
├── lib/
│   ├── areaConfig.ts
│   ├── bossImageStorage.ts
│   ├── bossValidation.test.ts
│   ├── bossValidation.ts
│   ├── dailyMissionFilters.test.ts
│   ├── dailyMissionFilters.ts
│   ├── edgeFunctionError.test.ts
│   ├── edgeFunctionError.ts
│   ├── energyHistory.ts
│   ├── eventBus.ts
│   ├── financeDates.test.ts
│   ├── financeDates.ts
│   ├── leveling.ts
│   ├── localImageManifest.json
│   ├── localImages.test.ts
│   ├── localImages.ts
│   ├── mealIcon.ts
│   ├── missionDifficultyConfig.ts
│   ├── missionList.test.ts
│   ├── missionList.ts
│   ├── missionRewards.ts
│   ├── missionStatus.test.ts
│   ├── missionStatus.ts
│   ├── navModules.ts
│   ├── optimizePortrait.test.ts
│   ├── optimizePortrait.ts
│   ├── profileImage.ts
│   ├── progression.test.ts
│   ├── progression.ts
│   ├── safeDomMutations.ts
│   ├── storageImageCache.test.ts
│   ├── storageImageCache.ts
│   ├── streakReward.test.ts
│   ├── streakReward.ts
│   ├── utils.ts
│   └── workoutStorage.ts
├── pages/
│   ├── settings/
│   │   ├── AccountSettings.test.tsx
│   │   ├── AccountSettings.tsx
│   │   ├── AppearanceSettings.tsx
│   │   ├── FragmentsSettings.tsx
│   │   ├── GameplaySettings.tsx
│   │   ├── IntegrationsSettings.tsx
│   │   ├── LegalSettings.tsx
│   │   ├── ProfileSettings.tsx
│   │   ├── SettingsHub.tsx
│   │   ├── StatisticsSettings.tsx
│   │   └── SupportSettings.tsx
│   ├── Achievements.tsx
│   ├── Agenda.test.tsx
│   ├── Agenda.tsx
│   ├── BossDetail.tsx
│   ├── Bosses.tsx
│   ├── Dashboard.dailyMissions.test.tsx
│   ├── Dashboard.tsx
│   ├── Diet.tsx
│   ├── ForgotPassword.tsx
│   ├── InactiveSubscription.tsx
│   ├── Index.tsx
│   ├── Inventory.tsx
│   ├── Journal.tsx
│   ├── Landing.test.tsx
│   ├── Landing.tsx
│   ├── MealDetail.tsx
│   ├── MissionDetail.test.tsx
│   ├── MissionDetail.tsx
│   ├── Missions.tsx
│   ├── NotFound.tsx
│   ├── OnboardingPreview.tsx
│   ├── Privacy.tsx
│   ├── Profile.tsx
│   ├── Ranking.tsx
│   ├── ResetPassword.tsx
│   ├── Resources.tsx
│   ├── Shop.tsx
│   ├── Skills.tsx
│   ├── Terms.tsx
│   ├── Training.tsx
│   └── TrainingDay.tsx
├── services/
│   ├── auth.ts
│   ├── economy.test.ts
│   ├── economy.ts
│   ├── googleCalendar.test.ts
│   ├── googleCalendar.ts
│   ├── missionPersistence.test.ts
│   ├── missionPersistence.ts
│   ├── profileAvatar.test.ts
│   ├── profileAvatar.ts
│   ├── workoutCompletion.test.ts
│   └── workoutCompletion.ts
├── test/
│   └── setup.ts
├── types/
│   ├── agenda.ts
│   ├── boss.ts
│   ├── finance.ts
│   └── game.ts
├── App.tsx
├── index.css
├── main.tsx
└── vite-env.d.ts
```

## Organização dos componentes

| Local | Papel | Evidência |
| --- | --- | --- |
| src/components/ui/ | Primitivas compartilhadas, wrappers Radix e extensões de jogo. | src/components/ui/button.tsx, dialog.tsx, reorder-button.tsx, HexagonRank.tsx, LevelUpOverlay.tsx |
| src/components/layout/ | Estrutura do aplicativo e navegação compartilhadas. | src/components/layout/MainLayout.tsx, Sidebar.tsx, BottomNav.tsx, PageTransition.tsx |
| src/components/ErrorBoundary.tsx | Fallback de renderização usado como infraestrutura. | src/App.tsx:60 |
| src/components/{achievements,agenda,auth,bosses,dashboard,diet,inventory,journal,missions,onboarding,ranking,settings,skills,theme,training}/ | Componentes de domínio. Alguns atravessam módulos, como Calendar, checklist diário e resultado de treino. | src/components/missions/MissionDailySteps.tsx · src/components/dashboard/DailyMissionRow.tsx · src/components/diet/WaterIntake.tsx |
| src/pages/ e src/pages/settings/ | Composição de cada tela e componentes locais declarados no arquivo da página. | src/App.tsx · src/pages/Achievements.tsx · src/pages/TrainingDay.tsx |
| src/contexts/, src/hooks/, src/lib/ e src/services/ | Estado compartilhado, consulta, utilitários puros/configurações de domínio e serviços. | src/contexts/GameContext.tsx · src/hooks/useAgenda.ts · src/lib/areaConfig.ts · src/services/workoutCompletion.ts |
| src/integrations/supabase/, src/types/, src/data/ | Cliente/contratos/tipos gerados, tipos de domínio e catálogos. | src/integrations/supabase/types.ts · src/types/game.ts · src/data/achievementsData.ts |
| src/assets/ e src/test/ | Imagens importadas e originais · configuração de testes. Testes de unidade e interface também ficam próximos dos módulos. | src/assets/originals/ · src/test/setup.ts · src/pages/Agenda.test.tsx |

## Arquivos com mais de 300 linhas

28 arquivos textuais acima do limite. A contagem inclui linhas em branco e considera a última linha mesmo sem newline de encerramento. Tipos gerados, testes e catálogos constam no inventário.

| Arquivo | Linhas | Tipo |
| --- | --- | --- |
| `src/components/onboarding/OnboardingWizard.tsx` | 1356 | Fonte |
| `src/integrations/supabase/types.ts` | 1273 | Tipos gerados |
| `src/pages/TrainingDay.tsx` | 777 | Fonte |
| `src/contexts/BossContext.tsx` | 721 | Fonte |
| `src/pages/BossDetail.tsx` | 667 | Fonte |
| `src/index.css` | 616 | CSS |
| `src/hooks/useAgenda.ts` | 545 | Fonte |
| `src/components/bosses/BossQuizDialog.tsx` | 541 | Fonte |
| `src/pages/Dashboard.tsx` | 536 | Fonte |
| `src/contexts/GameContext.tsx` | 501 | Fonte |
| `src/hooks/useAchievementsData.ts` | 490 | Fonte |
| `src/pages/Shop.tsx` | 478 | Fonte |
| `src/lib/workoutStorage.ts` | 451 | Fonte |
| `src/pages/Diet.tsx` | 443 | Fonte |
| `src/pages/Journal.tsx` | 436 | Fonte |
| `src/pages/Agenda.tsx` | 384 | Fonte |
| `src/pages/Bosses.tsx` | 375 | Fonte |
| `src/components/dashboard/EnergyCheckin.tsx` | 370 | Fonte |
| `src/components/dashboard/StreakRewardScreen.tsx` | 368 | Fonte |
| `src/pages/settings/ProfileSettings.tsx` | 361 | Fonte |
| `src/components/missions/AreaMissionsView.tsx` | 357 | Fonte |
| `src/components/missions/CreateMissionDialog.tsx` | 356 | Fonte |
| `src/components/diet/DietPlanDialog.tsx` | 352 | Fonte |
| `src/pages/Skills.tsx` | 346 | Fonte |
| `src/pages/Achievements.tsx` | 331 | Fonte |
| `src/components/inventory/AddTransactionDialog.tsx` | 314 | Fonte |
| `src/components/agenda/AddEventDialog.tsx` | 308 | Fonte |
| `src/components/training/TrainingPlanDialog.tsx` | 303 | Fonte |
