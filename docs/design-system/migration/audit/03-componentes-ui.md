# Componentes de interface

Leitura estática da árvore local. Contagens da interface excluem testes e dependências. As referências indicam arquivo e linha da ocorrência no código auditado. Uso direto corresponde a uma abertura JSX. Um arquivo conta uma vez por componente, inclusive quando o componente é usado dentro do próprio arquivo de definição. Radix aparece quando consumido pelos wrappers. Elementos HTML de ação e links estão incluídos. A lista de composições inline usa atributos e classes como sinais, pois esses blocos não possuem identidade de componente.

## Componentes e elementos em uso

| Família | Componente / elemento | Definição local | Arquivos | Instâncias JSX | Arquivos consumidores |
| --- | --- | --- | --- | --- | --- |
| Ação nativa / link | `a` | Nativo, alias ou biblioteca | 4 | 4 | `src/pages/Landing.tsx`, `src/pages/NotFound.tsx`, `src/pages/Privacy.tsx`, `src/pages/Terms.tsx` |
| Ação nativa / link | `button` | Nativo, alias ou biblioteca | 55 | 168 | `src/components/achievements/GlobalAchievementPopup.tsx`, `src/components/auth/SetPassword.tsx`, `src/components/bosses/BossQuizDialog.tsx`, `src/components/dashboard/CharacterCard.tsx`, `src/components/dashboard/DailyMissionFilters.tsx`, `src/components/dashboard/DailyMissionOrder.tsx`, `src/components/dashboard/DailyMissionRow.tsx`, `src/components/dashboard/EnergyCheckin.tsx`, `src/components/dashboard/EnergyHistoryCard.tsx`, `src/components/dashboard/StreakRewardScreen.tsx`, `src/components/diet/DietPlanDialog.tsx`, `src/components/diet/FoodDialog.tsx`, `src/components/diet/MealDialog.tsx`, `src/components/diet/WaterIntake.tsx`, `src/components/inventory/ExpenseBreakdown.tsx`, `src/components/inventory/ResourceBag.tsx`, `src/components/inventory/TransactionTable.tsx`, `src/components/missions/AreaMissionsView.tsx`, `src/components/missions/CreateMissionDialog.tsx`, `src/components/missions/MissionDailySteps.tsx`, `src/components/missions/MissionFilterBands.tsx`, `src/components/missions/MissionLimitsInfo.tsx`, `src/components/onboarding/OnboardingWizard.tsx`, `src/components/settings/SettingsHeader.tsx`, `src/components/skills/AddSkillDialog.tsx`, `src/components/training/AddExerciseDialog.tsx`, `src/components/training/ExerciseCard.tsx`, `src/components/training/MuscleSelectorDialog.tsx`, `src/components/training/TrainingPlanDialog.tsx`, `src/components/training/WorkoutResultDialog.tsx`, `src/contexts/GameContext.tsx`, `src/pages/Achievements.tsx`, `src/pages/Agenda.tsx`, `src/pages/BossDetail.tsx`, `src/pages/Bosses.tsx`, `src/pages/Dashboard.tsx`, `src/pages/Diet.tsx`, `src/pages/ForgotPassword.tsx`, `src/pages/Journal.tsx`, `src/pages/MealDetail.tsx`, `src/pages/MissionDetail.tsx`, `src/pages/Missions.tsx`, `src/pages/Ranking.tsx`, `src/pages/ResetPassword.tsx`, `src/pages/Resources.tsx`, `src/pages/Shop.tsx`, `src/pages/Skills.tsx`, `src/pages/Training.tsx`, `src/pages/TrainingDay.tsx`, `src/pages/settings/AccountSettings.tsx`, `src/pages/settings/FragmentsSettings.tsx`, `src/pages/settings/GameplaySettings.tsx`, `src/pages/settings/LegalSettings.tsx`, `src/pages/settings/ProfileSettings.tsx`, `src/pages/settings/SettingsHub.tsx` |
| Ação nativa / link | `Link` | Nativo, alias ou biblioteca | 8 | 21 | `src/components/missions/AreaMissionsView.tsx`, `src/components/missions/MissionListRow.tsx`, `src/pages/ForgotPassword.tsx`, `src/pages/Landing.tsx`, `src/pages/MissionDetail.tsx`, `src/pages/Missions.tsx`, `src/pages/Privacy.tsx`, `src/pages/Terms.tsx` |
| Ação nativa / link | `motion.button` | Nativo, alias ou biblioteca | 14 | 15 | `src/components/dashboard/StreakRewardScreen.tsx`, `src/components/onboarding/OnboardingWizard.tsx`, `src/components/settings/SettingsCard.tsx`, `src/components/theme/ThemeSelector.tsx`, `src/components/training/ExerciseCard.tsx`, `src/components/training/MuscleSelectorDialog.tsx`, `src/components/training/TrainingPlanDialog.tsx`, `src/components/ui/LevelUpOverlay.tsx`, `src/pages/Dashboard.tsx`, `src/pages/Diet.tsx`, `src/pages/Inventory.tsx`, `src/pages/Journal.tsx`, `src/pages/MealDetail.tsx`, `src/pages/Training.tsx` |
| Ação nativa / link | `NavLink` | Nativo, alias ou biblioteca | 2 | 2 | `src/components/layout/BottomNav.tsx`, `src/components/layout/Sidebar.tsx` |
| Badge / indicador | `AchievementBadge` | `src/pages/Achievements.tsx:181` | 1 | 1 | `src/pages/Achievements.tsx` |
| Badge / indicador | `HexagonRank` | `src/components/ui/HexagonRank.tsx:70` | 2 | 4 | `src/components/dashboard/CharacterCard.tsx`, `src/components/ui/HexagonRank.tsx` |
| Badge / indicador | `StatusIcon` | `src/pages/Agenda.tsx:353` | 1 | 1 | `src/pages/Agenda.tsx` |
| Botão | `Button` | `src/components/ui/button.tsx:39` | 35 | 97 | `src/components/ErrorBoundary.tsx`, `src/components/agenda/AddEventDialog.tsx`, `src/components/auth/SetPassword.tsx`, `src/components/bosses/BossQuizDialog.tsx`, `src/components/dashboard/DailyMissionFilters.tsx`, `src/components/dashboard/DailyMissionRow.tsx`, `src/components/dashboard/EnergyHistoryCard.tsx`, `src/components/diet/DietPlanDialog.tsx`, `src/components/diet/FoodDialog.tsx`, `src/components/diet/MealDialog.tsx`, `src/components/inventory/AddTransactionDialog.tsx`, `src/components/inventory/ResourceBag.tsx`, `src/components/journal/JournalEntryDialog.tsx`, `src/components/missions/CreateMissionDialog.tsx`, `src/components/missions/MissionDailySteps.tsx`, `src/components/missions/MissionHistoryCalendar.tsx`, `src/components/missions/MissionSaveDialog.tsx`, `src/components/onboarding/OnboardingWizard.tsx`, `src/components/skills/AddSkillDialog.tsx`, `src/components/training/AddExerciseDialog.tsx`, `src/components/training/ExerciseOrder.tsx`, `src/components/training/MuscleSelectorDialog.tsx`, `src/components/training/TrainingPlanDialog.tsx`, `src/components/ui/reorder-button.tsx`, `src/contexts/BossContext.tsx`, `src/pages/BossDetail.tsx`, `src/pages/Bosses.tsx`, `src/pages/InactiveSubscription.tsx`, `src/pages/Journal.tsx`, `src/pages/MealDetail.tsx`, `src/pages/MissionDetail.tsx`, `src/pages/Training.tsx`, `src/pages/TrainingDay.tsx`, `src/pages/settings/IntegrationsSettings.tsx`, `src/pages/settings/ProfileSettings.tsx` |
| Botão | `ReorderButton` | `src/components/ui/reorder-button.tsx:5` | 2 | 2 | `src/components/dashboard/DailyMissionFilters.tsx`, `src/components/training/ExerciseOrder.tsx` |
| Botão | `SelectPrimitive.ScrollDownButton` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/select.tsx` |
| Botão | `SelectPrimitive.ScrollUpButton` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/select.tsx` |
| Botão | `SelectScrollDownButton` | `src/components/ui/select.tsx:47` | 1 | 1 | `src/components/ui/select.tsx` |
| Botão | `SelectScrollUpButton` | `src/components/ui/select.tsx:33` | 1 | 1 | `src/components/ui/select.tsx` |
| Card / bloco | `CharacterCard` | `src/components/dashboard/CharacterCard.tsx:21` | 1 | 1 | `src/pages/Profile.tsx` |
| Card / bloco | `CollapsibleCard` | `src/pages/Dashboard.tsx:495` | 1 | 3 | `src/pages/Dashboard.tsx` |
| Card / bloco | `CompletedWorkoutSummary` | `src/pages/TrainingDay.tsx:685` | 1 | 1 | `src/pages/TrainingDay.tsx` |
| Card / bloco | `EnergyHistoryCard` | `src/components/dashboard/EnergyHistoryCard.tsx:177` | 1 | 1 | `src/pages/Dashboard.tsx` |
| Card / bloco | `EnergyHistoryDetails` | `src/components/dashboard/EnergyHistoryCard.tsx:102` | 1 | 1 | `src/components/dashboard/EnergyHistoryCard.tsx` |
| Card / bloco | `ExerciseCard` | `src/components/training/ExerciseCard.tsx:14` | 1 | 1 | `src/pages/TrainingDay.tsx` |
| Card / bloco | `ExpenseBreakdown` | `src/components/inventory/ExpenseBreakdown.tsx:10` | 1 | 1 | `src/components/inventory/ResourceBag.tsx` |
| Card / bloco | `InfoCard` | `src/pages/Landing.tsx:222` | 1 | 2 | `src/pages/Landing.tsx` |
| Card / bloco | `ProfileRow` | `src/pages/Training.tsx:286` | 1 | 3 | `src/pages/Training.tsx` |
| Card / bloco | `ResourceBag` | `src/components/inventory/ResourceBag.tsx:28` | 1 | 1 | `src/pages/Resources.tsx` |
| Card / bloco | `RewardRow` | `src/components/dashboard/StreakRewardScreen.tsx:333` | 1 | 2 | `src/components/dashboard/StreakRewardScreen.tsx` |
| Card / bloco | `Section` | `src/pages/settings/StatisticsSettings.tsx:22` | 1 | 8 | `src/pages/settings/StatisticsSettings.tsx` |
| Card / bloco | `SettingsCard` | `src/components/settings/SettingsCard.tsx:15` | 3 | 15 | `src/pages/settings/LegalSettings.tsx`, `src/pages/settings/SettingsHub.tsx`, `src/pages/settings/SupportSettings.tsx` |
| Card / bloco | `Stat` | `src/pages/settings/StatisticsSettings.tsx:13` | 1 | 31 | `src/pages/settings/StatisticsSettings.tsx` |
| Card / bloco | `StatBlock` | `src/pages/Journal.tsx:414` | 1 | 3 | `src/pages/Journal.tsx` |
| Card / bloco | `SummaryCard` | `src/pages/Ranking.tsx:270` | 1 | 3 | `src/pages/Ranking.tsx` |
| Card / bloco | `SummaryStat` | `src/pages/Achievements.tsx:162`, `src/pages/TrainingDay.tsx:763` | 2 | 6 | `src/pages/Achievements.tsx`, `src/pages/TrainingDay.tsx` |
| Card / bloco | `ThemeCard` | `src/components/theme/ThemeSelector.tsx:5` | 1 | 1 | `src/components/theme/ThemeSelector.tsx` |
| Card / bloco | `WaterHistoryCard` | `src/components/diet/WaterIntake.tsx:128` | 1 | 1 | `src/components/diet/WaterIntake.tsx` |
| Card / bloco | `WorkoutHistorySection` | `src/pages/TrainingDay.tsx:583` | 1 | 1 | `src/pages/TrainingDay.tsx` |
| Formulário / controle | `AreaMissionsView` | `src/components/missions/AreaMissionsView.tsx:112` | 1 | 1 | `src/pages/Missions.tsx` |
| Formulário / controle | `Calendar` | `src/components/ui/calendar.tsx:13` | 11 | 11 | `src/components/agenda/AddEventDialog.tsx`, `src/components/diet/DietPlanDialog.tsx`, `src/components/inventory/AddTransactionDialog.tsx`, `src/components/inventory/ResourceBag.tsx`, `src/components/missions/CreateMissionDialog.tsx`, `src/components/training/TrainingPlanDialog.tsx`, `src/pages/Shop.tsx`, `src/pages/Training.tsx`, `src/pages/settings/AccountSettings.tsx`, `src/pages/settings/IntegrationsSettings.tsx`, `src/pages/settings/ProfileSettings.tsx` |
| Formulário / controle | `Checkbox` | `src/components/ui/checkbox.tsx:7` | 3 | 3 | `src/components/agenda/AddEventDialog.tsx`, `src/components/missions/MissionDailySteps.tsx`, `src/pages/Diet.tsx` |
| Formulário / controle | `CheckboxPrimitive.Indicator` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/checkbox.tsx` |
| Formulário / controle | `CheckboxPrimitive.Root` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/checkbox.tsx` |
| Formulário / controle | `ClassCarousel` | `src/components/onboarding/OnboardingWizard.tsx:1232` | 1 | 1 | `src/components/onboarding/OnboardingWizard.tsx` |
| Formulário / controle | `CompactStepper` | `src/components/diet/FoodDialog.tsx:32` | 1 | 5 | `src/components/diet/FoodDialog.tsx` |
| Formulário / controle | `DailyMissionFilters` | `src/components/dashboard/DailyMissionFilters.tsx:44` | 1 | 1 | `src/pages/Dashboard.tsx` |
| Formulário / controle | `DailyMissionOrder` | `src/components/dashboard/DailyMissionOrder.tsx:50` | 1 | 1 | `src/pages/Dashboard.tsx` |
| Formulário / controle | `DailyMissionRow` | `src/components/dashboard/DailyMissionRow.tsx:11` | 1 | 1 | `src/components/dashboard/DailyMissionOrder.tsx` |
| Formulário / controle | `DayPicker` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/calendar.tsx` |
| Formulário / controle | `details` | Nativo, alias ou biblioteca | 2 | 2 | `src/components/dashboard/EnergyHistoryCard.tsx`, `src/components/missions/CreateMissionDialog.tsx` |
| Formulário / controle | `EnergyCheckin` | `src/components/dashboard/EnergyCheckin.tsx:90` | 1 | 1 | `src/pages/Dashboard.tsx` |
| Formulário / controle | `ExerciseOrder` | `src/components/training/ExerciseOrder.tsx:53` | 1 | 1 | `src/pages/TrainingDay.tsx` |
| Formulário / controle | `ExerciseRow` | `src/components/training/ExerciseOrder.tsx:10` | 1 | 1 | `src/components/training/ExerciseOrder.tsx` |
| Formulário / controle | `FilterContents` | `src/components/dashboard/DailyMissionFilters.tsx:18` | 1 | 1 | `src/components/dashboard/DailyMissionFilters.tsx` |
| Formulário / controle | `Input` | `src/components/ui/input.tsx:5` | 13 | 26 | `src/components/agenda/AddEventDialog.tsx`, `src/components/auth/SetPassword.tsx`, `src/components/bosses/BossQuizDialog.tsx`, `src/components/dashboard/EnergyHistoryCard.tsx`, `src/components/diet/FoodDialog.tsx`, `src/components/diet/MealDialog.tsx`, `src/components/inventory/AddTransactionDialog.tsx`, `src/components/journal/JournalEntryDialog.tsx`, `src/components/missions/CreateMissionDialog.tsx`, `src/components/onboarding/OnboardingWizard.tsx`, `src/components/skills/AddSkillDialog.tsx`, `src/components/training/AddExerciseDialog.tsx`, `src/pages/Journal.tsx` |
| Formulário / controle | `Label` | `src/components/ui/label.tsx:9` | 9 | 30 | `src/components/agenda/AddEventDialog.tsx`, `src/components/diet/FoodDialog.tsx`, `src/components/diet/MealDialog.tsx`, `src/components/inventory/AddTransactionDialog.tsx`, `src/components/journal/JournalEntryDialog.tsx`, `src/components/missions/CreateMissionDialog.tsx`, `src/components/skills/AddSkillDialog.tsx`, `src/components/training/AddExerciseDialog.tsx`, `src/pages/Journal.tsx` |
| Formulário / controle | `LabelPrimitive.Root` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/label.tsx` |
| Formulário / controle | `MissionDailyChecklist` | `src/components/missions/MissionDailySteps.tsx:34` | 2 | 2 | `src/components/dashboard/DailyMissionRow.tsx`, `src/components/missions/MissionDailySteps.tsx` |
| Formulário / controle | `MissionDailySteps` | `src/components/missions/MissionDailySteps.tsx:7` | 1 | 1 | `src/pages/MissionDetail.tsx` |
| Formulário / controle | `MissionHistoryCalendar` | `src/components/missions/MissionHistoryCalendar.tsx:19` | 1 | 1 | `src/pages/MissionDetail.tsx` |
| Formulário / controle | `MissionLimitsInfo` | `src/components/missions/MissionLimitsInfo.tsx:6` | 1 | 1 | `src/components/missions/MissionFilterBands.tsx` |
| Formulário / controle | `NumberStepper` | `src/components/diet/DietPlanDialog.tsx:56` | 1 | 2 | `src/components/diet/DietPlanDialog.tsx` |
| Formulário / controle | `NumberStepper` | `src/components/training/AddExerciseDialog.tsx:21` | 1 | 3 | `src/components/training/AddExerciseDialog.tsx` |
| Formulário / controle | `NumberStepper` | `src/components/training/TrainingPlanDialog.tsx:66` | 1 | 2 | `src/components/training/TrainingPlanDialog.tsx` |
| Formulário / controle | `OnboardingWizard` | `src/components/onboarding/OnboardingWizard.tsx:68` | 2 | 2 | `src/pages/Index.tsx`, `src/pages/OnboardingPreview.tsx` |
| Formulário / controle | `ReadOnlySkillRow` | `src/pages/Skills.tsx:93` | 1 | 1 | `src/pages/Skills.tsx` |
| Formulário / controle | `Select` | `src/components/ui/select.tsx:7` | 7 | 9 | `src/components/agenda/AddEventDialog.tsx`, `src/components/inventory/AddTransactionDialog.tsx`, `src/components/inventory/ResourceBag.tsx`, `src/components/journal/JournalEntryDialog.tsx`, `src/components/missions/CreateMissionDialog.tsx`, `src/components/ui/calendar.tsx`, `src/pages/settings/ProfileSettings.tsx` |
| Formulário / controle | `SelectContent` | `src/components/ui/select.tsx:61` | 7 | 9 | `src/components/agenda/AddEventDialog.tsx`, `src/components/inventory/AddTransactionDialog.tsx`, `src/components/inventory/ResourceBag.tsx`, `src/components/journal/JournalEntryDialog.tsx`, `src/components/missions/CreateMissionDialog.tsx`, `src/components/ui/calendar.tsx`, `src/pages/settings/ProfileSettings.tsx` |
| Formulário / controle | `SelectItem` | `src/components/ui/select.tsx:101` | 7 | 15 | `src/components/agenda/AddEventDialog.tsx`, `src/components/inventory/AddTransactionDialog.tsx`, `src/components/inventory/ResourceBag.tsx`, `src/components/journal/JournalEntryDialog.tsx`, `src/components/missions/CreateMissionDialog.tsx`, `src/components/ui/calendar.tsx`, `src/pages/settings/ProfileSettings.tsx` |
| Formulário / controle | `SelectPrimitive.Content` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/select.tsx` |
| Formulário / controle | `SelectPrimitive.Icon` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/select.tsx` |
| Formulário / controle | `SelectPrimitive.Item` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/select.tsx` |
| Formulário / controle | `SelectPrimitive.ItemIndicator` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/select.tsx` |
| Formulário / controle | `SelectPrimitive.ItemText` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/select.tsx` |
| Formulário / controle | `SelectPrimitive.Label` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/select.tsx` |
| Formulário / controle | `SelectPrimitive.Portal` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/select.tsx` |
| Formulário / controle | `SelectPrimitive.Separator` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/select.tsx` |
| Formulário / controle | `SelectPrimitive.Trigger` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/select.tsx` |
| Formulário / controle | `SelectPrimitive.Viewport` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/select.tsx` |
| Formulário / controle | `SelectTrigger` | `src/components/ui/select.tsx:13` | 7 | 9 | `src/components/agenda/AddEventDialog.tsx`, `src/components/inventory/AddTransactionDialog.tsx`, `src/components/inventory/ResourceBag.tsx`, `src/components/journal/JournalEntryDialog.tsx`, `src/components/missions/CreateMissionDialog.tsx`, `src/components/ui/calendar.tsx`, `src/pages/settings/ProfileSettings.tsx` |
| Formulário / controle | `SelectValue` | `src/components/ui/select.tsx:11` | 7 | 9 | `src/components/agenda/AddEventDialog.tsx`, `src/components/inventory/AddTransactionDialog.tsx`, `src/components/inventory/ResourceBag.tsx`, `src/components/journal/JournalEntryDialog.tsx`, `src/components/missions/CreateMissionDialog.tsx`, `src/components/ui/calendar.tsx`, `src/pages/settings/ProfileSettings.tsx` |
| Formulário / controle | `SetPassword` | `src/components/auth/SetPassword.tsx:14` | 1 | 1 | `src/pages/Index.tsx` |
| Formulário / controle | `SettingsHeader` | `src/components/settings/SettingsHeader.tsx:11` | 8 | 8 | `src/pages/settings/AccountSettings.tsx`, `src/pages/settings/AppearanceSettings.tsx`, `src/pages/settings/FragmentsSettings.tsx`, `src/pages/settings/GameplaySettings.tsx`, `src/pages/settings/IntegrationsSettings.tsx`, `src/pages/settings/ProfileSettings.tsx`, `src/pages/settings/StatisticsSettings.tsx`, `src/pages/settings/SupportSettings.tsx` |
| Formulário / controle | `Slider` | `src/components/ui/slider.tsx:6` | 1 | 1 | `src/components/onboarding/OnboardingWizard.tsx` |
| Formulário / controle | `SliderPrimitive.Range` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/slider.tsx` |
| Formulário / controle | `SliderPrimitive.Root` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/slider.tsx` |
| Formulário / controle | `SliderPrimitive.Thumb` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/slider.tsx` |
| Formulário / controle | `SliderPrimitive.Track` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/slider.tsx` |
| Formulário / controle | `SortableMission` | `src/components/dashboard/DailyMissionOrder.tsx:17` | 1 | 1 | `src/components/dashboard/DailyMissionOrder.tsx` |
| Formulário / controle | `span` | Nativo, alias ou biblioteca | 1 | 1 | `src/pages/Bosses.tsx` |
| Formulário / controle | `StepIndicator` | `src/components/onboarding/StepIndicator.tsx:8` | 1 | 6 | `src/components/onboarding/OnboardingWizard.tsx` |
| Formulário / controle | `summary` | Nativo, alias ou biblioteca | 2 | 2 | `src/components/dashboard/EnergyHistoryCard.tsx`, `src/components/missions/CreateMissionDialog.tsx` |
| Formulário / controle | `SummaryScreen` | `src/components/onboarding/OnboardingWizard.tsx:1089` | 1 | 1 | `src/components/onboarding/OnboardingWizard.tsx` |
| Formulário / controle | `Tabs` | `src/components/ui/tabs.tsx:6` | 2 | 2 | `src/components/inventory/ResourceBag.tsx`, `src/pages/Agenda.tsx` |
| Formulário / controle | `TabsContent` | `src/components/ui/tabs.tsx:38` | 1 | 1 | `src/components/inventory/ResourceBag.tsx` |
| Formulário / controle | `TabsList` | `src/components/ui/tabs.tsx:8` | 2 | 2 | `src/components/inventory/ResourceBag.tsx`, `src/pages/Agenda.tsx` |
| Formulário / controle | `TabsPrimitive.Content` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/tabs.tsx` |
| Formulário / controle | `TabsPrimitive.List` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/tabs.tsx` |
| Formulário / controle | `TabsPrimitive.Trigger` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/tabs.tsx` |
| Formulário / controle | `TabsTrigger` | `src/components/ui/tabs.tsx:23` | 2 | 4 | `src/components/inventory/ResourceBag.tsx`, `src/pages/Agenda.tsx` |
| Formulário / controle | `Textarea` | `src/components/ui/textarea.tsx:7` | 4 | 4 | `src/components/agenda/AddEventDialog.tsx`, `src/components/journal/JournalEntryDialog.tsx`, `src/components/missions/CreateMissionDialog.tsx`, `src/components/skills/AddSkillDialog.tsx` |
| Formulário / controle | `ThemeSelector` | `src/components/theme/ThemeSelector.tsx:52` | 1 | 1 | `src/pages/settings/AppearanceSettings.tsx` |
| Formulário / controle | `TodayRow` | `src/pages/Agenda.tsx:338` | 1 | 1 | `src/pages/Agenda.tsx` |
| Formulário / controle | `TransactionTable` | `src/components/inventory/TransactionTable.tsx:18` | 1 | 1 | `src/components/inventory/ResourceBag.tsx` |
| Formulário / controle | `WaterIntake` | `src/components/diet/WaterIntake.tsx:162` | 1 | 1 | `src/pages/Diet.tsx` |
| Formulário / controle | `WaterPeriod` | `src/components/diet/WaterIntake.tsx:25` | 1 | 2 | `src/components/diet/WaterIntake.tsx` |
| Formulário nativo | `fieldset` | Nativo, alias ou biblioteca | 3 | 5 | `src/components/dashboard/DailyMissionFilters.tsx`, `src/components/inventory/AddTransactionDialog.tsx`, `src/components/missions/CreateMissionDialog.tsx` |
| Formulário nativo | `form` | Nativo, alias ou biblioteca | 8 | 8 | `src/components/auth/SetPassword.tsx`, `src/components/dashboard/EnergyHistoryCard.tsx`, `src/components/inventory/AddTransactionDialog.tsx`, `src/components/missions/CreateMissionDialog.tsx`, `src/components/onboarding/OnboardingWizard.tsx`, `src/components/skills/AddSkillDialog.tsx`, `src/pages/ForgotPassword.tsx`, `src/pages/ResetPassword.tsx` |
| Formulário nativo | `input` | Nativo, alias ou biblioteca | 12 | 18 | `src/components/diet/DietPlanDialog.tsx`, `src/components/diet/FoodDialog.tsx`, `src/components/onboarding/OnboardingWizard.tsx`, `src/components/training/AddExerciseDialog.tsx`, `src/components/training/ExerciseCard.tsx`, `src/components/training/TrainingPlanDialog.tsx`, `src/components/ui/input.tsx`, `src/pages/ForgotPassword.tsx`, `src/pages/Profile.tsx`, `src/pages/ResetPassword.tsx`, `src/pages/settings/GameplaySettings.tsx`, `src/pages/settings/ProfileSettings.tsx` |
| Formulário nativo | `label` | Nativo, alias ou biblioteca | 6 | 13 | `src/components/agenda/AddEventDialog.tsx`, `src/components/dashboard/EnergyHistoryCard.tsx`, `src/components/diet/FoodDialog.tsx`, `src/components/missions/MissionDailySteps.tsx`, `src/pages/Profile.tsx`, `src/pages/settings/ProfileSettings.tsx` |
| Formulário nativo | `legend` | Nativo, alias ou biblioteca | 3 | 5 | `src/components/dashboard/DailyMissionFilters.tsx`, `src/components/inventory/AddTransactionDialog.tsx`, `src/components/missions/CreateMissionDialog.tsx` |
| Formulário nativo | `textarea` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/textarea.tsx` |
| Modal / sobreposição | `AddEventDialog` | `src/components/agenda/AddEventDialog.tsx:43` | 1 | 1 | `src/pages/Agenda.tsx` |
| Modal / sobreposição | `AddExerciseDialog` | `src/components/training/AddExerciseDialog.tsx:82` | 1 | 1 | `src/pages/TrainingDay.tsx` |
| Modal / sobreposição | `AddSkillDialog` | `src/components/skills/AddSkillDialog.tsx:37` | 1 | 1 | `src/pages/Skills.tsx` |
| Modal / sobreposição | `AddTransactionDialog` | `src/components/inventory/AddTransactionDialog.tsx:47` | 1 | 2 | `src/components/inventory/ResourceBag.tsx` |
| Modal / sobreposição | `AlertDialog` | `src/components/ui/alert-dialog.tsx:7` | 4 | 4 | `src/components/missions/AreaMissionsView.tsx`, `src/pages/BossDetail.tsx`, `src/pages/Bosses.tsx`, `src/pages/Training.tsx` |
| Modal / sobreposição | `AlertDialogAction` | `src/components/ui/alert-dialog.tsx:72` | 4 | 4 | `src/components/missions/AreaMissionsView.tsx`, `src/pages/BossDetail.tsx`, `src/pages/Bosses.tsx`, `src/pages/Training.tsx` |
| Modal / sobreposição | `AlertDialogCancel` | `src/components/ui/alert-dialog.tsx:80` | 4 | 4 | `src/components/missions/AreaMissionsView.tsx`, `src/pages/BossDetail.tsx`, `src/pages/Bosses.tsx`, `src/pages/Training.tsx` |
| Modal / sobreposição | `AlertDialogContent` | `src/components/ui/alert-dialog.tsx:28` | 4 | 4 | `src/components/missions/AreaMissionsView.tsx`, `src/pages/BossDetail.tsx`, `src/pages/Bosses.tsx`, `src/pages/Training.tsx` |
| Modal / sobreposição | `AlertDialogDescription` | `src/components/ui/alert-dialog.tsx:64` | 4 | 4 | `src/components/missions/AreaMissionsView.tsx`, `src/pages/BossDetail.tsx`, `src/pages/Bosses.tsx`, `src/pages/Training.tsx` |
| Modal / sobreposição | `AlertDialogFooter` | `src/components/ui/alert-dialog.tsx:51` | 4 | 4 | `src/components/missions/AreaMissionsView.tsx`, `src/pages/BossDetail.tsx`, `src/pages/Bosses.tsx`, `src/pages/Training.tsx` |
| Modal / sobreposição | `AlertDialogHeader` | `src/components/ui/alert-dialog.tsx:46` | 4 | 4 | `src/components/missions/AreaMissionsView.tsx`, `src/pages/BossDetail.tsx`, `src/pages/Bosses.tsx`, `src/pages/Training.tsx` |
| Modal / sobreposição | `AlertDialogOverlay` | `src/components/ui/alert-dialog.tsx:13` | 1 | 1 | `src/components/ui/alert-dialog.tsx` |
| Modal / sobreposição | `AlertDialogPortal` | `src/components/ui/alert-dialog.tsx:11` | 1 | 1 | `src/components/ui/alert-dialog.tsx` |
| Modal / sobreposição | `AlertDialogPrimitive.Action` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/alert-dialog.tsx` |
| Modal / sobreposição | `AlertDialogPrimitive.Cancel` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/alert-dialog.tsx` |
| Modal / sobreposição | `AlertDialogPrimitive.Content` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/alert-dialog.tsx` |
| Modal / sobreposição | `AlertDialogPrimitive.Description` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/alert-dialog.tsx` |
| Modal / sobreposição | `AlertDialogPrimitive.Overlay` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/alert-dialog.tsx` |
| Modal / sobreposição | `AlertDialogPrimitive.Title` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/alert-dialog.tsx` |
| Modal / sobreposição | `AlertDialogTitle` | `src/components/ui/alert-dialog.tsx:56` | 4 | 4 | `src/components/missions/AreaMissionsView.tsx`, `src/pages/BossDetail.tsx`, `src/pages/Bosses.tsx`, `src/pages/Training.tsx` |
| Modal / sobreposição | `AlertDialogTrigger` | `src/components/ui/alert-dialog.tsx:9` | 1 | 1 | `src/components/missions/AreaMissionsView.tsx` |
| Modal / sobreposição | `BossQuizDialog` | `src/components/bosses/BossQuizDialog.tsx:132` | 1 | 1 | `src/pages/Bosses.tsx` |
| Modal / sobreposição | `CreateMissionDialog` | `src/components/missions/CreateMissionDialog.tsx:66` | 1 | 2 | `src/components/missions/AreaMissionsView.tsx` |
| Modal / sobreposição | `DetailDialog` | `src/pages/Achievements.tsx:261` | 1 | 1 | `src/pages/Achievements.tsx` |
| Modal / sobreposição | `Dialog` | `src/components/ui/dialog.tsx:7` | 22 | 28 | `src/components/agenda/AddEventDialog.tsx`, `src/components/bosses/BossQuizDialog.tsx`, `src/components/dashboard/DailyMissionFilters.tsx`, `src/components/dashboard/EnergyHistoryCard.tsx`, `src/components/diet/DietPlanDialog.tsx`, `src/components/diet/FoodDialog.tsx`, `src/components/diet/MealDialog.tsx`, `src/components/diet/WaterIntake.tsx`, `src/components/inventory/AddTransactionDialog.tsx`, `src/components/journal/JournalEntryDialog.tsx`, `src/components/missions/CreateMissionDialog.tsx`, `src/components/missions/MissionLimitsInfo.tsx`, `src/components/missions/MissionSaveDialog.tsx`, `src/components/skills/AddSkillDialog.tsx`, `src/components/training/AddExerciseDialog.tsx`, `src/components/training/MuscleSelectorDialog.tsx`, `src/components/training/TrainingPlanDialog.tsx`, `src/contexts/BossContext.tsx`, `src/pages/BossDetail.tsx`, `src/pages/Bosses.tsx`, `src/pages/Journal.tsx`, `src/pages/Skills.tsx` |
| Modal / sobreposição | `DialogContent` | `src/components/ui/dialog.tsx:30` | 21 | 27 | `src/components/agenda/AddEventDialog.tsx`, `src/components/bosses/BossQuizDialog.tsx`, `src/components/dashboard/DailyMissionFilters.tsx`, `src/components/dashboard/EnergyHistoryCard.tsx`, `src/components/diet/DietPlanDialog.tsx`, `src/components/diet/FoodDialog.tsx`, `src/components/diet/MealDialog.tsx`, `src/components/diet/WaterIntake.tsx`, `src/components/inventory/AddTransactionDialog.tsx`, `src/components/journal/JournalEntryDialog.tsx`, `src/components/missions/CreateMissionDialog.tsx`, `src/components/missions/MissionLimitsInfo.tsx`, `src/components/missions/MissionSaveDialog.tsx`, `src/components/skills/AddSkillDialog.tsx`, `src/components/training/AddExerciseDialog.tsx`, `src/components/training/TrainingPlanDialog.tsx`, `src/contexts/BossContext.tsx`, `src/pages/BossDetail.tsx`, `src/pages/Bosses.tsx`, `src/pages/Journal.tsx`, `src/pages/Skills.tsx` |
| Modal / sobreposição | `DialogDescription` | `src/components/ui/dialog.tsx:76` | 11 | 12 | `src/components/agenda/AddEventDialog.tsx`, `src/components/dashboard/DailyMissionFilters.tsx`, `src/components/dashboard/EnergyHistoryCard.tsx`, `src/components/diet/WaterIntake.tsx`, `src/components/inventory/AddTransactionDialog.tsx`, `src/components/missions/CreateMissionDialog.tsx`, `src/components/missions/MissionLimitsInfo.tsx`, `src/components/missions/MissionSaveDialog.tsx`, `src/contexts/BossContext.tsx`, `src/pages/Journal.tsx`, `src/pages/Skills.tsx` |
| Modal / sobreposição | `DialogFooter` | `src/components/ui/dialog.tsx:59` | 1 | 2 | `src/pages/Journal.tsx` |
| Modal / sobreposição | `DialogHeader` | `src/components/ui/dialog.tsx:54` | 17 | 23 | `src/components/agenda/AddEventDialog.tsx`, `src/components/bosses/BossQuizDialog.tsx`, `src/components/diet/DietPlanDialog.tsx`, `src/components/diet/FoodDialog.tsx`, `src/components/diet/MealDialog.tsx`, `src/components/inventory/AddTransactionDialog.tsx`, `src/components/journal/JournalEntryDialog.tsx`, `src/components/missions/CreateMissionDialog.tsx`, `src/components/missions/MissionSaveDialog.tsx`, `src/components/skills/AddSkillDialog.tsx`, `src/components/training/AddExerciseDialog.tsx`, `src/components/training/TrainingPlanDialog.tsx`, `src/contexts/BossContext.tsx`, `src/pages/BossDetail.tsx`, `src/pages/Bosses.tsx`, `src/pages/Journal.tsx`, `src/pages/Skills.tsx` |
| Modal / sobreposição | `DialogOverlay` | `src/components/ui/dialog.tsx:15` | 2 | 2 | `src/components/training/MuscleSelectorDialog.tsx`, `src/components/ui/dialog.tsx` |
| Modal / sobreposição | `DialogPortal` | `src/components/ui/dialog.tsx:11` | 2 | 2 | `src/components/training/MuscleSelectorDialog.tsx`, `src/components/ui/dialog.tsx` |
| Modal / sobreposição | `DialogPrimitive.Close` | Nativo, alias ou biblioteca | 2 | 2 | `src/components/training/MuscleSelectorDialog.tsx`, `src/components/ui/dialog.tsx` |
| Modal / sobreposição | `DialogPrimitive.Content` | Nativo, alias ou biblioteca | 2 | 2 | `src/components/training/MuscleSelectorDialog.tsx`, `src/components/ui/dialog.tsx` |
| Modal / sobreposição | `DialogPrimitive.Description` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/dialog.tsx` |
| Modal / sobreposição | `DialogPrimitive.Overlay` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/dialog.tsx` |
| Modal / sobreposição | `DialogPrimitive.Title` | Nativo, alias ou biblioteca | 2 | 2 | `src/components/training/MuscleSelectorDialog.tsx`, `src/components/ui/dialog.tsx` |
| Modal / sobreposição | `DialogTitle` | `src/components/ui/dialog.tsx:64` | 21 | 27 | `src/components/agenda/AddEventDialog.tsx`, `src/components/bosses/BossQuizDialog.tsx`, `src/components/dashboard/DailyMissionFilters.tsx`, `src/components/dashboard/EnergyHistoryCard.tsx`, `src/components/diet/DietPlanDialog.tsx`, `src/components/diet/FoodDialog.tsx`, `src/components/diet/MealDialog.tsx`, `src/components/diet/WaterIntake.tsx`, `src/components/inventory/AddTransactionDialog.tsx`, `src/components/journal/JournalEntryDialog.tsx`, `src/components/missions/CreateMissionDialog.tsx`, `src/components/missions/MissionLimitsInfo.tsx`, `src/components/missions/MissionSaveDialog.tsx`, `src/components/skills/AddSkillDialog.tsx`, `src/components/training/AddExerciseDialog.tsx`, `src/components/training/TrainingPlanDialog.tsx`, `src/contexts/BossContext.tsx`, `src/pages/BossDetail.tsx`, `src/pages/Bosses.tsx`, `src/pages/Journal.tsx`, `src/pages/Skills.tsx` |
| Modal / sobreposição | `DialogTrigger` | `src/components/ui/dialog.tsx:9` | 7 | 7 | `src/components/agenda/AddEventDialog.tsx`, `src/components/dashboard/DailyMissionFilters.tsx`, `src/components/dashboard/EnergyHistoryCard.tsx`, `src/components/diet/WaterIntake.tsx`, `src/components/missions/CreateMissionDialog.tsx`, `src/components/missions/MissionLimitsInfo.tsx`, `src/components/skills/AddSkillDialog.tsx` |
| Modal / sobreposição | `DietPlanDialog` | `src/components/diet/DietPlanDialog.tsx:107` | 1 | 1 | `src/pages/Diet.tsx` |
| Modal / sobreposição | `FoodDialog` | `src/components/diet/FoodDialog.tsx:86` | 1 | 1 | `src/pages/MealDetail.tsx` |
| Modal / sobreposição | `GlobalAchievementPopup` | `src/components/achievements/GlobalAchievementPopup.tsx:18` | 1 | 1 | `src/App.tsx` |
| Modal / sobreposição | `JournalEntryDialog` | `src/components/journal/JournalEntryDialog.tsx:26` | 1 | 2 | `src/pages/Journal.tsx` |
| Modal / sobreposição | `LevelUpOverlay` | `src/components/ui/LevelUpOverlay.tsx:70` | 2 | 2 | `src/components/layout/MainLayout.tsx`, `src/pages/Dashboard.tsx` |
| Modal / sobreposição | `MealDialog` | `src/components/diet/MealDialog.tsx:19` | 2 | 2 | `src/pages/Diet.tsx`, `src/pages/MealDetail.tsx` |
| Modal / sobreposição | `MissionSaveDialog` | `src/components/missions/MissionSaveDialog.tsx:9` | 1 | 1 | `src/contexts/GameContext.tsx` |
| Modal / sobreposição | `MuscleSelectorDialog` | `src/components/training/MuscleSelectorDialog.tsx:18` | 1 | 1 | `src/pages/TrainingDay.tsx` |
| Modal / sobreposição | `NutritionRewardDialog` | `src/components/diet/NutritionRewardDialog.tsx:2` | 2 | 2 | `src/pages/Dashboard.tsx`, `src/pages/Diet.tsx` |
| Modal / sobreposição | `StreakRewardScreen` | `src/components/dashboard/StreakRewardScreen.tsx:50` | 1 | 1 | `src/components/dashboard/EnergyCheckin.tsx` |
| Modal / sobreposição | `TrainingPlanDialog` | `src/components/training/TrainingPlanDialog.tsx:111` | 1 | 1 | `src/pages/Training.tsx` |
| Modal / sobreposição | `WorkoutResultDialog` | `src/components/training/WorkoutResultDialog.tsx:14` | 2 | 2 | `src/components/diet/NutritionRewardDialog.tsx`, `src/pages/TrainingDay.tsx` |
| Sobreposição ancorada | `Popover` | `src/components/ui/popover.tsx:6` | 9 | 9 | `src/components/agenda/AddEventDialog.tsx`, `src/components/dashboard/DailyMissionFilters.tsx`, `src/components/diet/DietPlanDialog.tsx`, `src/components/inventory/AddTransactionDialog.tsx`, `src/components/inventory/ResourceBag.tsx`, `src/components/missions/CreateMissionDialog.tsx`, `src/components/missions/MissionLimitsInfo.tsx`, `src/components/training/TrainingPlanDialog.tsx`, `src/pages/settings/ProfileSettings.tsx` |
| Sobreposição ancorada | `PopoverContent` | `src/components/ui/popover.tsx:10` | 9 | 9 | `src/components/agenda/AddEventDialog.tsx`, `src/components/dashboard/DailyMissionFilters.tsx`, `src/components/diet/DietPlanDialog.tsx`, `src/components/inventory/AddTransactionDialog.tsx`, `src/components/inventory/ResourceBag.tsx`, `src/components/missions/CreateMissionDialog.tsx`, `src/components/missions/MissionLimitsInfo.tsx`, `src/components/training/TrainingPlanDialog.tsx`, `src/pages/settings/ProfileSettings.tsx` |
| Sobreposição ancorada | `PopoverPrimitive.Content` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/popover.tsx` |
| Sobreposição ancorada | `PopoverPrimitive.Portal` | Nativo, alias ou biblioteca | 1 | 1 | `src/components/ui/popover.tsx` |
| Sobreposição ancorada | `PopoverTrigger` | `src/components/ui/popover.tsx:8` | 9 | 9 | `src/components/agenda/AddEventDialog.tsx`, `src/components/dashboard/DailyMissionFilters.tsx`, `src/components/diet/DietPlanDialog.tsx`, `src/components/inventory/AddTransactionDialog.tsx`, `src/components/inventory/ResourceBag.tsx`, `src/components/missions/CreateMissionDialog.tsx`, `src/components/missions/MissionLimitsInfo.tsx`, `src/components/training/TrainingPlanDialog.tsx`, `src/pages/settings/ProfileSettings.tsx` |

## Composições inline e ações sem componente comum

| Padrão | Arquivos | Instâncias identificadas | Ocorrências por arquivo |
| --- | --- | --- | --- |
| Modal/backdrop local | 6 | 1 | `src/components/achievements/GlobalAchievementPopup.tsx` · 96 |
| ↳ Modal/backdrop local |  | 1 | `src/components/training/WorkoutResultDialog.tsx` · 29 |
| ↳ Modal/backdrop local |  | 1 | `src/components/ui/alert-dialog.tsx` · 17 |
| ↳ Modal/backdrop local |  | 1 | `src/components/ui/dialog.tsx` · 19 |
| ↳ Modal/backdrop local |  | 1 | `src/pages/Achievements.tsx` · 274 |
| ↳ Modal/backdrop local |  | 2 | `src/pages/Shop.tsx` · 314, 407 |
| Elemento local com ação | 8 | 2 | `src/components/achievements/GlobalAchievementPopup.tsx` · 96, 101 |
| ↳ Elemento local com ação |  | 1 | `src/components/dashboard/EnergyCheckin.tsx` · 161 |
| ↳ Elemento local com ação |  | 2 | `src/components/training/WorkoutResultDialog.tsx` · 29, 36 |
| ↳ Elemento local com ação |  | 2 | `src/pages/Achievements.tsx` · 274, 279 |
| ↳ Elemento local com ação |  | 1 | `src/pages/Bosses.tsx` · 282 |
| ↳ Elemento local com ação |  | 1 | `src/pages/Dashboard.tsx` · 294 |
| ↳ Elemento local com ação |  | 1 | `src/pages/MealDetail.tsx` · 129 |
| ↳ Elemento local com ação |  | 5 | `src/pages/Shop.tsx` · 123, 314, 321, 407, 414 |
| Card com classe compartilhada | 14 | 1 | `src/components/achievements/GlobalAchievementPopup.tsx` · 101 |
| ↳ Card com classe compartilhada |  | 1 | `src/components/dashboard/AttributeRadar.tsx` · 23 |
| ↳ Card com classe compartilhada |  | 1 | `src/components/settings/SettingsCard.tsx` · 22 |
| ↳ Card com classe compartilhada |  | 1 | `src/components/theme/ThemeSelector.tsx` · 56 |
| ↳ Card com classe compartilhada |  | 3 | `src/pages/Achievements.tsx` · 69, 136, 279 |
| ↳ Card com classe compartilhada |  | 3 | `src/pages/Profile.tsx` · 112, 123, 135 |
| ↳ Card com classe compartilhada |  | 3 | `src/pages/settings/AccountSettings.tsx` · 66, 96, 109 |
| ↳ Card com classe compartilhada |  | 4 | `src/pages/settings/FragmentsSettings.tsx` · 24, 36, 43, 52 |
| ↳ Card com classe compartilhada |  | 3 | `src/pages/settings/GameplaySettings.tsx` · 47, 68, 89 |
| ↳ Card com classe compartilhada |  | 1 | `src/pages/settings/IntegrationsSettings.tsx` · 30 |
| ↳ Card com classe compartilhada |  | 2 | `src/pages/settings/ProfileSettings.tsx` · 162, 189 |
| ↳ Card com classe compartilhada |  | 1 | `src/pages/settings/SettingsHub.tsx` · 50 |
| ↳ Card com classe compartilhada |  | 1 | `src/pages/settings/StatisticsSettings.tsx` · 24 |
| ↳ Card com classe compartilhada |  | 1 | `src/pages/settings/SupportSettings.tsx` · 25 |
| Badge/chip candidato | 8 | 2 | `src/components/achievements/GlobalAchievementPopup.tsx` · 126, 162 |
| ↳ Badge/chip candidato |  | 1 | `src/components/dashboard/CharacterCard.tsx` · 116 |
| ↳ Badge/chip candidato |  | 1 | `src/pages/Achievements.tsx` · 325 |
| ↳ Badge/chip candidato |  | 1 | `src/pages/BossDetail.tsx` · 536 |
| ↳ Badge/chip candidato |  | 2 | `src/pages/Bosses.tsx` · 227, 322 |
| ↳ Badge/chip candidato |  | 1 | `src/pages/Diet.tsx` · 409 |
| ↳ Badge/chip candidato |  | 1 | `src/pages/Landing.tsx` · 116 |
| ↳ Badge/chip candidato |  | 1 | `src/pages/settings/IntegrationsSettings.tsx` · 80 |
| Card/composição local | 27 | 2 | `src/components/bosses/BossQuizDialog.tsx` · 476, 513 |
| ↳ Card/composição local |  | 1 | `src/components/dashboard/EnergyCheckin.tsx` · 167 |
| ↳ Card/composição local |  | 1 | `src/components/dashboard/EnergyHistoryCard.tsx` · 187 |
| ↳ Card/composição local |  | 3 | `src/components/diet/DietPlanDialog.tsx` · 218, 299, 321 |
| ↳ Card/composição local |  | 1 | `src/components/diet/MealDialog.tsx` · 59 |
| ↳ Card/composição local |  | 2 | `src/components/diet/WaterIntake.tsx` · 134, 165 |
| ↳ Card/composição local |  | 1 | `src/components/inventory/ExpenseBreakdown.tsx` · 28 |
| ↳ Card/composição local |  | 4 | `src/components/missions/AreaMissionsView.tsx` · 152, 180, 241, 267 |
| ↳ Card/composição local |  | 1 | `src/components/missions/MissionDailySteps.tsx` · 16 |
| ↳ Card/composição local |  | 1 | `src/components/missions/MissionHistoryCalendar.tsx` · 43 |
| ↳ Card/composição local |  | 1 | `src/components/theme/ThemeSelector.tsx` · 11 |
| ↳ Card/composição local |  | 1 | `src/components/ui/LevelUpOverlay.tsx` · 174 |
| ↳ Card/composição local |  | 2 | `src/pages/Achievements.tsx` · 46, 108 |
| ↳ Card/composição local |  | 4 | `src/pages/Agenda.tsx` · 178, 185, 200, 274 |
| ↳ Card/composição local |  | 6 | `src/pages/BossDetail.tsx` · 132, 204, 209, 214, 219, 279 |
| ↳ Card/composição local |  | 2 | `src/pages/Bosses.tsx` · 76, 193 |
| ↳ Card/composição local |  | 8 | `src/pages/Dashboard.tsx` · 131, 145, 185, 213, 221, 229, 251, 500 |
| ↳ Card/composição local |  | 3 | `src/pages/Diet.tsx` · 204, 232, 355 |
| ↳ Card/composição local |  | 2 | `src/pages/Inventory.tsx` · 103, 135 |
| ↳ Card/composição local |  | 5 | `src/pages/Journal.tsx` · 99, 122, 152, 191, 202 |
| ↳ Card/composição local |  | 2 | `src/pages/MealDetail.tsx` · 106, 120 |
| ↳ Card/composição local |  | 2 | `src/pages/Missions.tsx` · 127, 176 |
| ↳ Card/composição local |  | 3 | `src/pages/Ranking.tsx` · 110, 146, 273 |
| ↳ Card/composição local |  | 1 | `src/pages/Resources.tsx` · 16 |
| ↳ Card/composição local |  | 5 | `src/pages/Skills.tsx` · 95, 179, 204, 216, 251 |
| ↳ Card/composição local |  | 3 | `src/pages/Training.tsx` · 90, 118, 184 |
| ↳ Card/composição local |  | 3 | `src/pages/TrainingDay.tsx` · 366, 391, 601 |

## Equivalências e sobreposições observadas

| Padrão | Implementações em paralelo | Diferença observável |
| --- | --- | --- |
| Controles numéricos incrementais | src/components/diet/DietPlanDialog.tsx:56 · src/components/diet/FoodDialog.tsx:32 · src/components/training/AddExerciseDialog.tsx:21 · src/components/training/TrainingPlanDialog.tsx:66 | Quatro controles com decremento, valor e incremento · validação, formatação, unidade ou edição variam. |
| Botão acionável | src/components/ui/button.tsx · src/components/ui/reorder-button.tsx · elementos button e motion.button do inventário | ReorderButton monta a base Button · botões nativos e motion têm classes e estados próprios. |
| Formulário e campos | src/components/ui/input.tsx · src/components/ui/textarea.tsx · src/components/ui/select.tsx · inputs, textareas e selects nativos | Controles Radix e nativos coexistem com wrappers locais. |
| Sobreposição modal | src/components/ui/dialog.tsx · src/components/ui/alert-dialog.tsx · src/pages/Shop.tsx:319 e :412 · src/pages/Achievements.tsx:261 · src/components/ui/LevelUpOverlay.tsx:70 | Dialog e AlertDialog têm finalidades diferentes · Loja, Conquistas e recompensas também montam sobreposições próprias. |
| Card informativo/acionável | src/index.css · src/components/settings/SettingsCard.tsx · src/pages/Inventory.tsx:100 e :140 · src/pages/Ranking.tsx:270 · src/pages/Landing.tsx:222 | fantasy-card é classe CSS. O conteúdo e a semântica da interação variam nas composições locais. |
| Badge de domínio | src/pages/Achievements.tsx:181 · src/components/ui/HexagonRank.tsx · src/pages/Agenda.tsx · src/pages/settings/IntegrationsSettings.tsx:38 | Medalha, patente e indicadores de estado têm representações próprias. A árvore src/components/ui não tem um Badge/Card shadcn genérico. |
| Filtros | src/components/dashboard/DailyMissionFilters.tsx · src/components/missions/MissionFilterBands.tsx · src/components/missions/AreaMissionsView.tsx | Área/dificuldade aparecem em controles distintos. A tabela de JSX indica consumo direto, inclusive zero no caso de componentes sem chamada correspondente. |

| Definição localizada sem abertura JSX | Local |
| --- | --- |
| `MissionFilterBands` | `src/components/missions/MissionFilterBands.tsx:9` |
| `MissionListRow` | `src/components/missions/MissionListRow.tsx:13` |
