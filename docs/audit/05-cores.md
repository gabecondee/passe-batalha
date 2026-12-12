# Cores por significado

Leitura estática da árvore local. Contagens da interface excluem testes e dependências. As referências indicam arquivo e linha da ocorrência no código auditado. O inventário cobre literais de estilo em src, configuração Tailwind, HTML e SVG públicos textuais. Valores de imagens raster, folhas de dependência e cores arbitrárias provenientes do banco ficam fora. Variantes de estado/responsividade compartilham a entrada Tailwind da cor. utilitário e opacidade permanecem visíveis. A mesma cor pode constar em mais de um significado. Classificação deriva de tokens e do contexto local. Usos sem semântica explícita aparecem em Outros. Cada contagem deduplica caminhos dentro da linha ou categoria.

## Seis temas

| ID | Nome / subtítulo | Primária HSL | Acento HSL | Fundo HSL | Definições |
| --- | --- | --- | --- | --- | --- |
| `hunter` | Laranja / Padrão | `38 95% 55%` | `30 100% 60%` | `0 0% 3%` | `src/contexts/ThemeContext.tsx:17` · `src/index.css:7` |
| `azul` | Azul / Hunter Neon | `210 100% 55%` | `195 100% 60%` | `220 25% 4%` | `src/contexts/ThemeContext.tsx:26` · `src/index.css:215` |
| `berserker` | Vermelho / Berserker | `0 80% 55%` | `15 90% 55%` | `0 15% 5%` | `src/contexts/ThemeContext.tsx:35` · `src/index.css:90` |
| `arcane` | Roxo / Arcano | `270 70% 60%` | `285 80% 65%` | `270 20% 5%` | `src/contexts/ThemeContext.tsx:44` · `src/index.css:121` |
| `nature` | Verde / Nature | `145 70% 45%` | `160 80% 50%` | `150 20% 4%` | `src/contexts/ThemeContext.tsx:53` · `src/index.css:152` |
| `minimal` | Cinza / Minimal | `220 15% 55%` | `220 10% 65%` | `220 10% 4%` | `src/contexts/ThemeContext.tsx:62` · `src/index.css:183` |

| Aplicação | Evidência |
| --- | --- |
| ThemeProvider envolve a aplicação · lê e grava app_theme e aplica data-theme ao elemento html. | src/App.tsx:55 · src/contexts/ThemeContext.tsx:81 · src/contexts/ThemeContext.tsx:87 · src/contexts/ThemeContext.tsx:96 |
| Aparência monta ThemeSelector e suas seis prévias · escolha atualiza o contexto. | src/pages/settings/AppearanceSettings.tsx:10 · src/components/theme/ThemeSelector.tsx:26 · src/components/theme/ThemeSelector.tsx:61 |
| Variáveis CSS alimentam a configuração de cor Tailwind. O seletor padrão :root fornece valores herdados pelos temas que sobrescrevem um subconjunto. | src/index.css:6 · config/tailwind.config.ts:27 |

## Conflitos semânticos no código

| Significado | Sobreposição ou divergência | Evidência |
| --- | --- | --- |
| Área Física | sky em areaConfig · vermelho no token physical de CSS | src/lib/areaConfig.ts:5 · src/index.css:42 |
| Área Mental | violeta em areaConfig · azul no token mental | src/lib/areaConfig.ts:6 · src/index.css:43 |
| Área Espiritual | âmbar em areaConfig · roxo no token spiritual | src/lib/areaConfig.ts:7 · src/index.css:44 |
| Área Profissional | esmeralda em areaConfig · laranja/âmbar no token professional | src/lib/areaConfig.ts:8 · src/index.css:45 |
| Área Financeira | laranja em areaConfig · verde no token financial | src/lib/areaConfig.ts:9 · src/index.css:46 |
| Lendária, Mítica e tema | Medalhas fixam âmbar para Lendária e vermelho para Mítica. O token legendary muda com o tema e chega ao mesmo vermelho do rank SSS no tema Berserker. | src/data/achievementsData.ts:247 · src/data/achievementsData.ts:248 · src/index.css:61 · src/index.css:107 |
| Dificuldade, status e área | Emerald identifica Fácil e área Profissional. O mesmo matiz indica Conectado. | src/lib/missionDifficultyConfig.ts:7 · src/lib/areaConfig.ts:8 · src/pages/settings/IntegrationsSettings.tsx:39 |
| Insana, erro e publicidade de tema | Red identifica Insana e aparece em erros/ações destrutivas. O tema Vermelho também tem primária vermelha. | src/lib/missionDifficultyConfig.ts:4 · src/pages/settings/IntegrationsSettings.tsx:79 · src/index.css:94 |
| Acentos fixos e seleção de tema | A landing e títulos autenticados fixam âmbar · tokens primários variam com o tema. | src/pages/Landing.tsx:121 · src/pages/Inventory.tsx:69 · src/pages/settings/SettingsHub.tsx:35 · src/index.css:90 |

## Totais por significado

| Significado | Arquivos | Valores/utilitários distintos |
| --- | --- | --- |
| Marca / tema | 78 | 146 |
| Dificuldade | 7 | 15 |
| Área | 11 | 56 |
| Raridade | 4 | 40 |
| Status | 38 | 61 |
| Outros · superfícies e neutros | 101 | 176 |
| Outros · patente | 2 | 46 |
| Outros · energia/XP | 2 | 15 |
| Outros · contextual | 80 | 457 |

## Marca / tema

| Formato | Cor ou classe | Arquivos | Ocorrências |
| --- | --- | --- | --- |
| Cor nomeada / palavra CSS | `transparent` | 1 | `src/index.css:79` |
| Hex | `#f59e0b` | 1 | `src/pages/settings/SettingsHub.tsx:30`, `src/pages/settings/SettingsHub.tsx:35` |
| Hex | `#fcd34d` | 1 | `src/pages/settings/SettingsHub.tsx:35` |
| HSL de variável | `0 0% 100%` | 1 | `src/index.css:95`, `src/index.css:97`, `src/index.css:126`, `src/index.css:128`, `src/index.css:157`, `src/index.css:159`, `src/index.css:188`, `src/index.css:190`, `src/index.css:220` |
| HSL de variável | `0 0% 5%` | 1 | `src/index.css:20`, `src/index.css:30`, `src/index.css:222` |
| HSL de variável | `0 80% 55%` | 1 | `src/index.css:94`, `src/index.css:100` |
| HSL de variável | `145 70% 45%` | 1 | `src/index.css:156`, `src/index.css:162` |
| HSL de variável | `15 90% 55%` | 1 | `src/index.css:96` |
| HSL de variável | `160 80% 50%` | 1 | `src/index.css:158` |
| HSL de variável | `195 100% 60%` | 1 | `src/index.css:221` |
| HSL de variável | `210 100% 55%` | 1 | `src/index.css:219`, `src/index.css:225` |
| HSL de variável | `220 10% 65%` | 1 | `src/index.css:189` |
| HSL de variável | `220 15% 55%` | 1 | `src/index.css:187`, `src/index.css:193` |
| HSL de variável | `270 70% 60%` | 1 | `src/index.css:125`, `src/index.css:131` |
| HSL de variável | `285 80% 65%` | 1 | `src/index.css:127` |
| HSL de variável | `30 100% 60%` | 1 | `src/index.css:29` |
| HSL de variável | `38 95% 55%` | 1 | `src/index.css:19`, `src/index.css:37` |
| HSL em definição de tema | `0 80% 55%` | 1 | `src/contexts/ThemeContext.tsx:39` |
| HSL em definição de tema | `145 70% 45%` | 1 | `src/contexts/ThemeContext.tsx:57` |
| HSL em definição de tema | `15 90% 55%` | 1 | `src/contexts/ThemeContext.tsx:40` |
| HSL em definição de tema | `160 80% 50%` | 1 | `src/contexts/ThemeContext.tsx:58` |
| HSL em definição de tema | `195 100% 60%` | 1 | `src/contexts/ThemeContext.tsx:31` |
| HSL em definição de tema | `210 100% 55%` | 1 | `src/contexts/ThemeContext.tsx:30` |
| HSL em definição de tema | `220 10% 65%` | 1 | `src/contexts/ThemeContext.tsx:67` |
| HSL em definição de tema | `220 15% 55%` | 1 | `src/contexts/ThemeContext.tsx:66` |
| HSL em definição de tema | `270 70% 60%` | 1 | `src/contexts/ThemeContext.tsx:48` |
| HSL em definição de tema | `285 80% 65%` | 1 | `src/contexts/ThemeContext.tsx:49` |
| HSL em definição de tema | `30 100% 60%` | 1 | `src/contexts/ThemeContext.tsx:22` |
| HSL em definição de tema | `38 95% 55%` | 1 | `src/contexts/ThemeContext.tsx:21` |
| HSL(A) | `hsl(0 0% 0% / 0.7)` | 1 | `src/index.css:83` |
| HSL(A) | `hsl(0 0% 1%)` | 1 | `src/index.css:76` |
| HSL(A) | `hsl(0 0% 3%)` | 1 | `src/contexts/ThemeContext.tsx:23` |
| HSL(A) | `hsl(0 0% 5%)` | 1 | `src/index.css:76`, `src/index.css:77` |
| HSL(A) | `hsl(0 0% 9%)` | 1 | `src/index.css:77` |
| HSL(A) | `hsl(0 15% 5%)` | 1 | `src/contexts/ThemeContext.tsx:41` |
| HSL(A) | `hsl(0 20% 11%)` | 1 | `src/index.css:113` |
| HSL(A) | `hsl(0 25% 7%)` | 1 | `src/index.css:113` |
| HSL(A) | `hsl(0 80% 50%)` | 1 | `src/index.css:112` |
| HSL(A) | `hsl(0 80% 55% / 0.2)` | 1 | `src/index.css:111` |
| HSL(A) | `hsl(0 80% 55% / 0.3)` | 1 | `src/index.css:110`, `src/index.css:117` |
| HSL(A) | `hsl(0 80% 55% / 0.4)` | 1 | `src/index.css:111`, `src/index.css:115` |
| HSL(A) | `hsl(0 80% 55% / 0.5)` | 1 | `src/index.css:114`, `src/index.css:117` |
| HSL(A) | `hsl(0 80% 55% / 0.6)` | 1 | `src/index.css:110` |
| HSL(A) | `hsl(0 80% 55% / 0.8)` | 1 | `src/index.css:111` |
| HSL(A) | `hsl(0 80% 55%)` | 1 | `src/contexts/ThemeContext.tsx:41` |
| HSL(A) | `hsl(0 80% 65%)` | 1 | `src/index.css:112` |
| HSL(A) | `hsl(145 70% 40%)` | 1 | `src/index.css:174` |
| HSL(A) | `hsl(145 70% 45% / 0.2)` | 1 | `src/index.css:173` |
| HSL(A) | `hsl(145 70% 45% / 0.3)` | 1 | `src/index.css:172`, `src/index.css:179` |
| HSL(A) | `hsl(145 70% 45% / 0.4)` | 1 | `src/index.css:173`, `src/index.css:177` |
| HSL(A) | `hsl(145 70% 45% / 0.5)` | 1 | `src/index.css:176`, `src/index.css:179` |
| HSL(A) | `hsl(145 70% 45% / 0.6)` | 1 | `src/index.css:172` |
| HSL(A) | `hsl(145 70% 45% / 0.8)` | 1 | `src/index.css:173` |
| HSL(A) | `hsl(145 70% 45%)` | 1 | `src/contexts/ThemeContext.tsx:59` |
| HSL(A) | `hsl(145 70% 55%)` | 1 | `src/index.css:174` |
| HSL(A) | `hsl(15 90% 55% / 0.3)` | 1 | `src/index.css:114` |
| HSL(A) | `hsl(15 90% 55%)` | 2 | `src/contexts/ThemeContext.tsx:41`, `src/index.css:112` |
| HSL(A) | `hsl(150 20% 4%)` | 1 | `src/contexts/ThemeContext.tsx:59` |
| HSL(A) | `hsl(150 25% 10%)` | 1 | `src/index.css:175` |
| HSL(A) | `hsl(150 30% 6%)` | 1 | `src/index.css:175` |
| HSL(A) | `hsl(160 80% 50% / 0.3)` | 1 | `src/index.css:176` |
| HSL(A) | `hsl(160 80% 50%)` | 2 | `src/contexts/ThemeContext.tsx:59`, `src/index.css:174` |
| HSL(A) | `hsl(195 100% 60% / 0.3)` | 1 | `src/index.css:239` |
| HSL(A) | `hsl(195 100% 60%)` | 2 | `src/contexts/ThemeContext.tsx:32`, `src/index.css:237` |
| HSL(A) | `hsl(210 100% 50%)` | 1 | `src/index.css:237` |
| HSL(A) | `hsl(210 100% 55% / 0.2)` | 1 | `src/index.css:236` |
| HSL(A) | `hsl(210 100% 55% / 0.3)` | 1 | `src/index.css:235`, `src/index.css:242` |
| HSL(A) | `hsl(210 100% 55% / 0.4)` | 1 | `src/index.css:236`, `src/index.css:240` |
| HSL(A) | `hsl(210 100% 55% / 0.5)` | 1 | `src/index.css:239`, `src/index.css:242` |
| HSL(A) | `hsl(210 100% 55% / 0.6)` | 1 | `src/index.css:235` |
| HSL(A) | `hsl(210 100% 55% / 0.8)` | 1 | `src/index.css:236` |
| HSL(A) | `hsl(210 100% 55%)` | 1 | `src/contexts/ThemeContext.tsx:32` |
| HSL(A) | `hsl(210 100% 65%)` | 1 | `src/index.css:237` |
| HSL(A) | `hsl(220 10% 10%)` | 1 | `src/index.css:206` |
| HSL(A) | `hsl(220 10% 4%)` | 1 | `src/contexts/ThemeContext.tsx:68` |
| HSL(A) | `hsl(220 10% 60%)` | 1 | `src/index.css:205` |
| HSL(A) | `hsl(220 10% 65% / 0.2)` | 1 | `src/index.css:207` |
| HSL(A) | `hsl(220 10% 65%)` | 1 | `src/contexts/ThemeContext.tsx:68` |
| HSL(A) | `hsl(220 12% 7%)` | 1 | `src/index.css:206` |
| HSL(A) | `hsl(220 15% 50%)` | 1 | `src/index.css:205` |
| HSL(A) | `hsl(220 15% 55% / 0.3)` | 1 | `src/index.css:207` |
| HSL(A) | `hsl(220 15% 55%)` | 2 | `src/contexts/ThemeContext.tsx:68`, `src/index.css:205` |
| HSL(A) | `hsl(220 20% 4%)` | 1 | `src/contexts/ThemeContext.tsx:32` |
| HSL(A) | `hsl(220 25% 10%)` | 1 | `src/index.css:238` |
| HSL(A) | `hsl(220 30% 6%)` | 1 | `src/index.css:238` |
| HSL(A) | `hsl(270 20% 5%)` | 1 | `src/contexts/ThemeContext.tsx:50` |
| HSL(A) | `hsl(270 25% 11%)` | 1 | `src/index.css:144` |
| HSL(A) | `hsl(270 30% 7%)` | 1 | `src/index.css:144` |
| HSL(A) | `hsl(270 70% 55%)` | 1 | `src/index.css:143` |
| HSL(A) | `hsl(270 70% 60% / 0.2)` | 1 | `src/index.css:142` |
| HSL(A) | `hsl(270 70% 60% / 0.3)` | 1 | `src/index.css:141`, `src/index.css:148` |
| HSL(A) | `hsl(270 70% 60% / 0.4)` | 1 | `src/index.css:142`, `src/index.css:146` |
| HSL(A) | `hsl(270 70% 60% / 0.5)` | 1 | `src/index.css:145`, `src/index.css:148` |
| HSL(A) | `hsl(270 70% 60% / 0.6)` | 1 | `src/index.css:141` |
| HSL(A) | `hsl(270 70% 60% / 0.8)` | 1 | `src/index.css:142` |
| HSL(A) | `hsl(270 70% 60%)` | 1 | `src/contexts/ThemeContext.tsx:50` |
| HSL(A) | `hsl(270 70% 70%)` | 1 | `src/index.css:143` |
| HSL(A) | `hsl(285 80% 65% / 0.3)` | 1 | `src/index.css:145` |
| HSL(A) | `hsl(285 80% 65%)` | 2 | `src/contexts/ThemeContext.tsx:50`, `src/index.css:143` |
| HSL(A) | `hsl(30 100% 60%)` | 1 | `src/contexts/ThemeContext.tsx:23` |
| HSL(A) | `hsl(38 95% 55%)` | 1 | `src/contexts/ThemeContext.tsx:23` |
| HSL(A) | `hsl(42 100% 65%)` | 1 | `src/index.css:75` |
| HSL(A) | `hsl(var(--accent-foreground))` | 1 | `config/tailwind.config.ts:49` |
| HSL(A) | `hsl(var(--accent) / 0.06)` | 1 | `src/index.css:274` |
| HSL(A) | `hsl(var(--accent) / 0.2)` | 1 | `src/index.css:299` |
| HSL(A) | `hsl(var(--accent) / 0.3)` | 1 | `src/index.css:78` |
| HSL(A) | `hsl(var(--accent))` | 3 | `config/tailwind.config.ts:48`, `src/components/ui/LevelUpOverlay.tsx:20`, `src/index.css:75` |
| HSL(A) | `hsl(var(--primary-foreground))` | 1 | `config/tailwind.config.ts:33` |
| HSL(A) | `hsl(var(--primary) / 0.05)` | 1 | `src/index.css:512` |
| HSL(A) | `hsl(var(--primary) / 0.08)` | 1 | `src/index.css:83` |
| HSL(A) | `hsl(var(--primary) / 0.1)` | 2 | `src/components/ui/LevelUpOverlay.tsx:95`, `src/index.css:79`, `src/index.css:343`, `src/index.css:441` |
| HSL(A) | `hsl(var(--primary) / 0.10)` | 1 | `src/index.css:273` |
| HSL(A) | `hsl(var(--primary) / 0.15)` | 1 | `src/index.css:439`, `src/index.css:590` |
| HSL(A) | `hsl(var(--primary) / 0.2)` | 1 | `src/index.css:72`, `src/index.css:291`, `src/index.css:331`, `src/index.css:343`, `src/index.css:486` |
| HSL(A) | `hsl(var(--primary) / 0.25)` | 1 | `src/index.css:71`, `src/index.css:84` |
| HSL(A) | `hsl(var(--primary) / 0.3)` | 1 | `src/index.css:299`, `src/index.css:451`, `src/index.css:486`, `src/index.css:565`, `src/index.css:566` |
| HSL(A) | `hsl(var(--primary) / 0.4)` | 3 | `src/components/ui/LevelUpOverlay.tsx:144`, `src/index.css:72`, `src/index.css:82`, `src/index.css:307`, `src/index.css:344`, `src/index.css:393`, `src/index.css:463`, `src/index.css:511`, `src/pages/settings/LegalSettings.tsx:27` |
| HSL(A) | `hsl(var(--primary) / 0.5)` | 3 | `src/components/dashboard/StreakRewardScreen.tsx:221`, `src/components/ui/LevelUpOverlay.tsx:95`, `src/components/ui/LevelUpOverlay.tsx:151`, `src/components/ui/LevelUpOverlay.tsx:152`, `src/index.css:78`, `src/index.css:84`, `src/index.css:321`, `src/index.css:325`, `src/index.css:346`, `src/index.css:356`, `src/index.css:395` |
| HSL(A) | `hsl(var(--primary) / 0.55)` | 2 | `src/index.css:71`, `src/pages/settings/LegalSettings.tsx:23` |
| HSL(A) | `hsl(var(--primary) / 0.6)` | 2 | `src/components/layout/BottomNav.tsx:47`, `src/index.css:337`, `src/index.css:393` |
| HSL(A) | `hsl(var(--primary) / 0.7)` | 2 | `src/components/ui/LevelUpOverlay.tsx:22`, `src/index.css:566` |
| HSL(A) | `hsl(var(--primary) / 0.8)` | 2 | `src/components/ui/LevelUpOverlay.tsx:151`, `src/components/ui/LevelUpOverlay.tsx:226`, `src/index.css:72`, `src/index.css:321`, `src/index.css:325`, `src/index.css:358`, `src/index.css:537` |
| HSL(A) | `hsl(var(--primary) / 0.9)` | 1 | `src/components/layout/BottomNav.tsx:47` |
| HSL(A) | `hsl(var(--primary) / 1)` | 2 | `src/components/ui/LevelUpOverlay.tsx:151`, `src/index.css:325` |
| HSL(A) | `hsl(var(--primary))` | 4 | `config/tailwind.config.ts:32`, `src/components/dashboard/EnergyCheckin.tsx:180`, `src/components/ui/LevelUpOverlay.tsx:19`, `src/components/ui/LevelUpOverlay.tsx:149`, `src/index.css:75`, `src/index.css:345`, `src/index.css:354`, `src/index.css:394`, `src/index.css:440`, `src/index.css:462`, `src/index.css:536` |
| HSL(A) | `hsl(var(--primary)/0.25)` | 1 | `src/pages/MealDetail.tsx:98` |
| HSL(A) | `hsl(var(--ring))` | 1 | `config/tailwind.config.ts:28` |
| Tailwind | `accent-primary` | 1 | `src/pages/settings/GameplaySettings.tsx:98` |
| Tailwind | `bg-accent` | 5 | `src/components/inventory/ExpenseBreakdown.tsx:32`, `src/components/ui/button.tsx:14`, `src/components/ui/button.tsx:16`, `src/components/ui/calendar.tsx:36`, `src/components/ui/calendar.tsx:41`, `src/components/ui/calendar.tsx:45`, `src/components/ui/dialog.tsx:45`, `src/components/ui/select.tsx:108` |
| Tailwind | `bg-primary` | 16 | `src/components/bosses/BossQuizDialog.tsx:455`, `src/components/theme/ThemeSelector.tsx:23`, `src/components/training/ExerciseCard.tsx:137`, `src/components/ui/button.tsx:12`, `src/components/ui/calendar.tsx:40`, `src/components/ui/checkbox.tsx:14`, `src/components/ui/LevelUpOverlay.tsx:195`, `src/components/ui/slider.tsx:16`, `src/components/ui/sonner.tsx:19`, `src/pages/Agenda.tsx:265`, `src/pages/BossDetail.tsx:231`, `src/pages/BossDetail.tsx:587`, `src/pages/Bosses.tsx:128`, `src/pages/ForgotPassword.tsx:71`, `src/pages/ResetPassword.tsx:106`, `src/pages/settings/IntegrationsSettings.tsx:65`, `src/pages/settings/ProfileSettings.tsx:343` |
| Tailwind | `bg-primary/10` | 1 | `src/components/theme/ThemeSelector.tsx:17` |
| Tailwind | `border-primary` | 12 | `src/components/dashboard/StreakRewardScreen.tsx:214`, `src/components/diet/DietPlanDialog.tsx:225`, `src/components/diet/DietPlanDialog.tsx:306`, `src/components/diet/DietPlanDialog.tsx:328`, `src/components/missions/MissionDailySteps.tsx:60`, `src/components/skills/AddSkillDialog.tsx:115`, `src/components/theme/ThemeSelector.tsx:17`, `src/components/training/ExerciseCard.tsx:137`, `src/components/ui/checkbox.tsx:14`, `src/components/ui/slider.tsx:18`, `src/pages/BossDetail.tsx:335`, `src/pages/Diet.tsx:345`, `src/pages/settings/GameplaySettings.tsx:57`, `src/pages/settings/GameplaySettings.tsx:78`, `src/pages/settings/ProfileSettings.tsx:203` |
| Tailwind | `fill-primary` | 2 | `src/components/ui/LevelUpOverlay.tsx:129`, `src/components/ui/LevelUpOverlay.tsx:131`, `src/pages/settings/SettingsHub.tsx:74` |
| Tailwind | `from-primary` | 12 | `src/components/agenda/AddEventDialog.tsx:178`, `src/components/diet/DietPlanDialog.tsx:342`, `src/components/diet/FoodDialog.tsx:276`, `src/components/diet/MealDialog.tsx:82`, `src/components/journal/JournalEntryDialog.tsx:126`, `src/components/training/AddExerciseDialog.tsx:138`, `src/components/training/MuscleSelectorDialog.tsx:141`, `src/components/training/TrainingPlanDialog.tsx:267`, `src/components/training/TrainingPlanDialog.tsx:296`, `src/pages/Agenda.tsx:313`, `src/pages/Journal.tsx:153`, `src/pages/Journal.tsx:196`, `src/pages/Journal.tsx:333`, `src/pages/Journal.tsx:398`, `src/pages/Training.tsx:238`, `src/pages/TrainingDay.tsx:441` |
| Tailwind | `outline-primary` | 1 | `src/pages/Agenda.tsx:178`, `src/pages/Agenda.tsx:186`, `src/pages/Agenda.tsx:189`, `src/pages/Agenda.tsx:192`, `src/pages/Agenda.tsx:208`, `src/pages/Agenda.tsx:218`, `src/pages/Agenda.tsx:256`, `src/pages/Agenda.tsx:283`, `src/pages/Agenda.tsx:299`, `src/pages/Agenda.tsx:361`, `src/pages/Agenda.tsx:378` |
| Tailwind | `ring-primary` | 3 | `src/components/bosses/BossQuizDialog.tsx:483`, `src/components/training/ExerciseCard.tsx:118`, `src/components/training/ExerciseCard.tsx:125`, `src/pages/Agenda.tsx:192` |
| Tailwind | `ring-ring` | 21 | `src/components/dashboard/DailyMissionFilters.tsx:22`, `src/components/dashboard/DailyMissionFilters.tsx:72`, `src/components/dashboard/DailyMissionFilters.tsx:79`, `src/components/dashboard/DailyMissionFilters.tsx:80`, `src/components/dashboard/DailyMissionFilters.tsx:81`, `src/components/dashboard/DailyMissionFilters.tsx:82`, `src/components/dashboard/DailyMissionOrder.tsx:35`, `src/components/dashboard/DailyMissionOrder.tsx:39`, `src/components/dashboard/DailyMissionRow.tsx:35`, `src/components/dashboard/EnergyHistoryCard.tsx:83`, `src/components/dashboard/EnergyHistoryCard.tsx:118`, `src/components/dashboard/EnergyHistoryCard.tsx:195`, `src/components/inventory/ExpenseBreakdown.tsx:32`, `src/components/inventory/TransactionTable.tsx:34`, `src/components/missions/AreaMissionsView.tsx:275`, `src/components/missions/CreateMissionDialog.tsx:232`, `src/components/missions/CreateMissionDialog.tsx:292`, `src/components/missions/MissionFilterBands.tsx:15`, `src/components/missions/MissionFilterBands.tsx:41`, `src/components/missions/MissionFilterBands.tsx:42`, `src/components/missions/MissionFilterBands.tsx:43`, `src/components/missions/MissionLimitsInfo.tsx:15`, `src/components/missions/MissionListRow.tsx:19`, `src/components/ui/button.tsx:8`, `src/components/ui/checkbox.tsx:14`, `src/components/ui/dialog.tsx:45`, `src/components/ui/input.tsx:11`, `src/components/ui/select.tsx:20`, `src/components/ui/slider.tsx:18`, `src/components/ui/tabs.tsx:30`, `src/components/ui/tabs.tsx:45`, `src/components/ui/textarea.tsx:11`, `src/components/ui/toast.tsx:55`, `src/pages/Dashboard.tsx:372` |
| Tailwind | `text-accent` | 4 | `src/components/dashboard/CharacterCard.tsx:99`, `src/components/dashboard/CharacterCard.tsx:100`, `src/components/dashboard/StreakRewardScreen.tsx:245`, `src/components/dashboard/StreakRewardScreen.tsx:246`, `src/components/dashboard/StreakRewardScreen.tsx:271`, `src/components/dashboard/StreakRewardScreen.tsx:272`, `src/components/dashboard/StreakRewardScreen.tsx:290`, `src/components/dashboard/StreakRewardScreen.tsx:313`, `src/components/dashboard/StreakRewardScreen.tsx:356`, `src/components/dashboard/StreakRewardScreen.tsx:360`, `src/components/diet/FoodDialog.tsx:192`, `src/pages/Journal.tsx:210` |
| Tailwind | `text-accent-foreground` | 3 | `src/components/ui/button.tsx:14`, `src/components/ui/button.tsx:16`, `src/components/ui/calendar.tsx:41`, `src/components/ui/calendar.tsx:45`, `src/components/ui/select.tsx:108` |
| Tailwind | `text-amber-200` | 3 | `src/pages/Landing.tsx:139`, `src/pages/Landing.tsx:209`, `src/pages/Landing.tsx:212`, `src/pages/Privacy.tsx:87`, `src/pages/Privacy.tsx:136`, `src/pages/Privacy.tsx:146`, `src/pages/Terms.tsx:35`, `src/pages/Terms.tsx:72`, `src/pages/Terms.tsx:82` |
| Tailwind | `text-amber-300` | 3 | `src/pages/Landing.tsx:102`, `src/pages/Landing.tsx:116`, `src/pages/Landing.tsx:150`, `src/pages/Landing.tsx:161`, `src/pages/Landing.tsx:233`, `src/pages/Privacy.tsx:72`, `src/pages/Privacy.tsx:92`, `src/pages/Privacy.tsx:110`, `src/pages/Privacy.tsx:136`, `src/pages/Terms.tsx:20`, `src/pages/Terms.tsx:40`, `src/pages/Terms.tsx:57`, `src/pages/Terms.tsx:72` |
| Tailwind | `text-primary` | 48 | `src/components/bosses/BossQuizDialog.tsx:390`, `src/components/bosses/BossQuizDialog.tsx:392`, `src/components/bosses/BossQuizDialog.tsx:394`, `src/components/bosses/BossQuizDialog.tsx:412`, `src/components/bosses/BossQuizDialog.tsx:519`, `src/components/dashboard/CharacterCard.tsx:42`, `src/components/dashboard/CharacterCard.tsx:78`, `src/components/dashboard/CharacterCard.tsx:95`, `src/components/dashboard/CharacterCard.tsx:96`, `src/components/dashboard/EnergyCheckin.tsx:196`, `src/components/dashboard/EnergyCheckin.tsx:276`, `src/components/dashboard/EnergyCheckin.tsx:344`, `src/components/dashboard/StreakRewardScreen.tsx:87`, `src/components/dashboard/StreakRewardScreen.tsx:97`, `src/components/dashboard/StreakRewardScreen.tsx:98`, `src/components/dashboard/StreakRewardScreen.tsx:179`, `src/components/dashboard/StreakRewardScreen.tsx:202`, `src/components/dashboard/StreakRewardScreen.tsx:214`, `src/components/dashboard/StreakRewardScreen.tsx:309`, `src/components/dashboard/StreakRewardScreen.tsx:322`, `src/components/dashboard/StreakRewardScreen.tsx:356`, `src/components/dashboard/StreakRewardScreen.tsx:360`, `src/components/diet/DietPlanDialog.tsx:75`, `src/components/diet/DietPlanDialog.tsx:97`, `src/components/diet/DietPlanDialog.tsx:208`, `src/components/diet/DietPlanDialog.tsx:225`, `src/components/diet/DietPlanDialog.tsx:249`, `src/components/diet/DietPlanDialog.tsx:306`, `src/components/diet/DietPlanDialog.tsx:328`, `src/components/diet/FoodDialog.tsx:169`, `src/components/diet/FoodDialog.tsx:204`, `src/components/diet/MealDialog.tsx:63`, `src/components/inventory/ExpenseBreakdown.tsx:30`, `src/components/inventory/ExpenseBreakdown.tsx:40`, `src/components/inventory/ExpenseBreakdown.tsx:41`, `src/components/inventory/ResourceBag.tsx:56`, `src/components/inventory/ResourceBag.tsx:67`, `src/components/journal/JournalEntryDialog.tsx:53`, `src/components/layout/BottomNav.tsx:46`, `src/components/layout/BottomNav.tsx:53`, `src/components/layout/Sidebar.tsx:48`, `src/components/layout/Sidebar.tsx:74`, `src/components/layout/Sidebar.tsx:78`, `src/components/missions/AreaMissionsView.tsx:309`, `src/components/missions/CreateMissionDialog.tsx:293`, `src/components/missions/MissionHistoryCalendar.tsx:13`, `src/components/settings/SettingsCard.tsx:40`, `src/components/settings/SettingsHeader.tsx:17`, `src/components/settings/SettingsHeader.tsx:24`, `src/components/theme/ThemeSelector.tsx:58`, `src/components/training/AddExerciseDialog.tsx:50`, `src/components/training/AddExerciseDialog.tsx:72`, `src/components/training/AddExerciseDialog.tsx:109`, `src/components/training/ExerciseCard.tsx:65`, `src/components/training/ExerciseCard.tsx:73`, `src/components/training/ExerciseCard.tsx:111`, `src/components/training/ExerciseCard.tsx:173`, `src/components/training/TrainingPlanDialog.tsx:79`, `src/components/training/TrainingPlanDialog.tsx:101`, `src/components/training/TrainingPlanDialog.tsx:197`, `src/components/training/TrainingPlanDialog.tsx:220`, `src/components/ui/button.tsx:17`, `src/components/ui/HexagonRank.tsx:52`, `src/components/ui/LevelUpOverlay.tsx:129`, `src/components/ui/LevelUpOverlay.tsx:130`, `src/components/ui/LevelUpOverlay.tsx:131`, `src/components/ui/LevelUpOverlay.tsx:186`, `src/index.css:438`, `src/pages/Achievements.tsx:58`, `src/pages/Achievements.tsx:59`, `src/pages/Agenda.tsx:59`, `src/pages/Agenda.tsx:181`, `src/pages/Agenda.tsx:182`, `src/pages/Agenda.tsx:187`, `src/pages/Agenda.tsx:259`, `src/pages/Agenda.tsx:275`, `src/pages/Agenda.tsx:299`, `src/pages/Agenda.tsx:365`, `src/pages/Agenda.tsx:378`, `src/pages/BossDetail.tsx:148`, `src/pages/BossDetail.tsx:166`, `src/pages/BossDetail.tsx:178`, `src/pages/BossDetail.tsx:205`, `src/pages/BossDetail.tsx:206`, `src/pages/BossDetail.tsx:249`, `src/pages/BossDetail.tsx:275`, `src/pages/BossDetail.tsx:331`, `src/pages/BossDetail.tsx:335`, `src/pages/BossDetail.tsx:361`, `src/pages/BossDetail.tsx:467`, `src/pages/BossDetail.tsx:476`, `src/pages/BossDetail.tsx:552`, `src/pages/BossDetail.tsx:564`, `src/pages/Dashboard.tsx:321`, `src/pages/Dashboard.tsx:338`, `src/pages/Diet.tsx:217`, `src/pages/Diet.tsx:218`, `src/pages/Diet.tsx:239`, `src/pages/Diet.tsx:280`, `src/pages/Diet.tsx:327`, `src/pages/Diet.tsx:331`, `src/pages/Diet.tsx:345`, `src/pages/Diet.tsx:361`, `src/pages/Diet.tsx:395`, `src/pages/Diet.tsx:409`, `src/pages/Diet.tsx:424`, `src/pages/Journal.tsx:107`, `src/pages/Journal.tsx:124`, `src/pages/Journal.tsx:134`, `src/pages/Journal.tsx:135`, `src/pages/Journal.tsx:154`, `src/pages/Journal.tsx:167`, `src/pages/Journal.tsx:183`, `src/pages/Journal.tsx:204`, `src/pages/Journal.tsx:210`, `src/pages/Journal.tsx:231`, `src/pages/Journal.tsx:261`, `src/pages/Journal.tsx:268`, `src/pages/Journal.tsx:384`, `src/pages/MealDetail.tsx:85`, `src/pages/MealDetail.tsx:172`, `src/pages/MissionDetail.tsx:95`, `src/pages/NotFound.tsx:16`, `src/pages/Profile.tsx:92`, `src/pages/Profile.tsx:113`, `src/pages/Profile.tsx:125`, `src/pages/Ranking.tsx:127`, `src/pages/Ranking.tsx:154`, `src/pages/Ranking.tsx:217`, `src/pages/Ranking.tsx:223`, `src/pages/Ranking.tsx:243`, `src/pages/Ranking.tsx:271`, `src/pages/Resources.tsx:29`, `src/pages/Resources.tsx:30`, `src/pages/settings/AccountSettings.tsx:67`, `src/pages/settings/AccountSettings.tsx:97`, `src/pages/settings/AccountSettings.tsx:111`, `src/pages/settings/FragmentsSettings.tsx:27`, `src/pages/settings/FragmentsSettings.tsx:30`, `src/pages/settings/FragmentsSettings.tsx:53`, `src/pages/settings/GameplaySettings.tsx:48`, `src/pages/settings/GameplaySettings.tsx:69`, `src/pages/settings/GameplaySettings.tsx:90`, `src/pages/settings/GameplaySettings.tsx:100`, `src/pages/settings/GameplaySettings.tsx:102`, `src/pages/settings/IntegrationsSettings.tsx:33`, `src/pages/settings/LegalSettings.tsx:13`, `src/pages/settings/LegalSettings.tsx:22`, `src/pages/settings/LegalSettings.tsx:26`, `src/pages/settings/ProfileSettings.tsx:171`, `src/pages/settings/ProfileSettings.tsx:192`, `src/pages/settings/ProfileSettings.tsx:253`, `src/pages/settings/SettingsHub.tsx:63`, `src/pages/settings/SettingsHub.tsx:66`, `src/pages/settings/SettingsHub.tsx:73`, `src/pages/settings/SettingsHub.tsx:82`, `src/pages/settings/StatisticsSettings.tsx:17`, `src/pages/settings/StatisticsSettings.tsx:25`, `src/pages/settings/SupportSettings.tsx:27`, `src/pages/settings/SupportSettings.tsx:33`, `src/pages/Training.tsx:105`, `src/pages/Training.tsx:106`, `src/pages/Training.tsx:176`, `src/pages/Training.tsx:192`, `src/pages/Training.tsx:206`, `src/pages/Training.tsx:240`, `src/pages/Training.tsx:252`, `src/pages/Training.tsx:290`, `src/pages/Training.tsx:293`, `src/pages/TrainingDay.tsx:384`, `src/pages/TrainingDay.tsx:404`, `src/pages/TrainingDay.tsx:437`, `src/pages/TrainingDay.tsx:470`, `src/pages/TrainingDay.tsx:501`, `src/pages/TrainingDay.tsx:511`, `src/pages/TrainingDay.tsx:613`, `src/pages/TrainingDay.tsx:622`, `src/pages/TrainingDay.tsx:657`, `src/pages/TrainingDay.tsx:658` |
| Tailwind | `text-primary-foreground` | 21 | `src/components/bosses/BossQuizDialog.tsx:455`, `src/components/diet/DietPlanDialog.tsx:342`, `src/components/diet/FoodDialog.tsx:276`, `src/components/diet/MealDialog.tsx:82`, `src/components/theme/ThemeSelector.tsx:24`, `src/components/training/AddExerciseDialog.tsx:138`, `src/components/training/ExerciseCard.tsx:137`, `src/components/training/MuscleSelectorDialog.tsx:141`, `src/components/training/TrainingPlanDialog.tsx:267`, `src/components/training/TrainingPlanDialog.tsx:296`, `src/components/ui/button.tsx:12`, `src/components/ui/calendar.tsx:40`, `src/components/ui/checkbox.tsx:14`, `src/components/ui/LevelUpOverlay.tsx:195`, `src/components/ui/sonner.tsx:19`, `src/pages/Agenda.tsx:313`, `src/pages/BossDetail.tsx:231`, `src/pages/BossDetail.tsx:587`, `src/pages/Bosses.tsx:128`, `src/pages/ForgotPassword.tsx:71`, `src/pages/ResetPassword.tsx:106`, `src/pages/settings/IntegrationsSettings.tsx:65`, `src/pages/settings/ProfileSettings.tsx:343` |
| Tailwind | `to-accent` | 12 | `src/components/agenda/AddEventDialog.tsx:178`, `src/components/diet/DietPlanDialog.tsx:342`, `src/components/diet/FoodDialog.tsx:276`, `src/components/diet/MealDialog.tsx:82`, `src/components/journal/JournalEntryDialog.tsx:126`, `src/components/training/AddExerciseDialog.tsx:138`, `src/components/training/MuscleSelectorDialog.tsx:141`, `src/components/training/TrainingPlanDialog.tsx:267`, `src/components/training/TrainingPlanDialog.tsx:296`, `src/pages/Agenda.tsx:313`, `src/pages/Journal.tsx:153`, `src/pages/Journal.tsx:196`, `src/pages/Journal.tsx:333`, `src/pages/Journal.tsx:398`, `src/pages/Training.tsx:238`, `src/pages/TrainingDay.tsx:441` |
| Tailwind | `to-primary` | 1 | `src/components/bosses/BossQuizDialog.tsx:424` |
| Tailwind | `via-primary` | 1 | `src/pages/BossDetail.tsx:116`, `src/pages/BossDetail.tsx:456` |

## Dificuldade

| Formato | Cor ou classe | Arquivos | Ocorrências |
| --- | --- | --- | --- |
| Tailwind | `border-border` | 2 | `src/components/dashboard/DailyMissionFilters.tsx:80`, `src/components/missions/MissionFilterBands.tsx:41` |
| Tailwind | `border-current` | 1 | `src/components/missions/MissionListRow.tsx:25` |
| Tailwind | `border-cyan-400/40` | 1 | `src/pages/Missions.tsx:40` |
| Tailwind | `border-orange-500/40` | 1 | `src/pages/Missions.tsx:37` |
| Tailwind | `border-red-500/40` | 1 | `src/pages/Missions.tsx:36` |
| Tailwind | `border-yellow-400/40` | 1 | `src/pages/Missions.tsx:38` |
| Tailwind | `text-cyan-400` | 3 | `src/components/missions/AreaMissionsView.tsx:63`, `src/lib/missionDifficultyConfig.ts:8`, `src/pages/Missions.tsx:40` |
| Tailwind | `text-cyan-400/80` | 1 | `src/components/dashboard/DailyMissionRow.tsx:75` |
| Tailwind | `text-emerald-400` | 1 | `src/lib/missionDifficultyConfig.ts:7` |
| Tailwind | `text-muted-foreground` | 2 | `src/components/missions/MissionFilterBands.tsx:21`, `src/components/missions/MissionFilterBands.tsx:39`, `src/components/missions/MissionListRow.tsx:25` |
| Tailwind | `text-orange-400` | 2 | `src/components/missions/AreaMissionsView.tsx:66`, `src/lib/missionDifficultyConfig.ts:5` |
| Tailwind | `text-orange-500` | 1 | `src/pages/Missions.tsx:37` |
| Tailwind | `text-red-400` | 1 | `src/lib/missionDifficultyConfig.ts:4` |
| Tailwind | `text-red-500` | 2 | `src/components/missions/AreaMissionsView.tsx:67`, `src/pages/Missions.tsx:36` |
| Tailwind | `text-yellow-400` | 3 | `src/components/missions/AreaMissionsView.tsx:65`, `src/lib/missionDifficultyConfig.ts:6`, `src/pages/Missions.tsx:38` |

## Área

| Formato | Cor ou classe | Arquivos | Ocorrências |
| --- | --- | --- | --- |
| Hex | `#22c55e` | 2 | `src/components/dashboard/SkillsRadar.tsx:21`, `src/components/onboarding/OnboardingWizard.tsx:1227` |
| Hex | `#3b82f6` | 2 | `src/components/dashboard/SkillsRadar.tsx:18`, `src/components/onboarding/OnboardingWizard.tsx:1224` |
| Hex | `#a855f7` | 2 | `src/components/dashboard/SkillsRadar.tsx:19`, `src/components/onboarding/OnboardingWizard.tsx:1225` |
| Hex | `#f59e0b` | 2 | `src/components/dashboard/SkillsRadar.tsx:22`, `src/components/onboarding/OnboardingWizard.tsx:1228` |
| Hex | `#facc15` | 2 | `src/components/dashboard/SkillsRadar.tsx:20`, `src/components/onboarding/OnboardingWizard.tsx:1226` |
| HSL de variável | `0 75% 55%` | 1 | `src/index.css:42` |
| HSL de variável | `140 70% 45%` | 1 | `src/index.css:46` |
| HSL de variável | `210 90% 60%` | 1 | `src/index.css:43` |
| HSL de variável | `280 70% 60%` | 1 | `src/index.css:44` |
| HSL de variável | `38 95% 55%` | 1 | `src/index.css:45` |
| HSL(A) | `hsl(195 100% 50% / 0.2)` | 1 | `src/components/dashboard/AttributeRadar.tsx:31` |
| HSL(A) | `hsl(195 100% 50% / 0.5)` | 1 | `src/components/dashboard/AttributeRadar.tsx:52` |
| HSL(A) | `hsl(195 100% 50%)` | 1 | `src/components/dashboard/AttributeRadar.tsx:48` |
| HSL(A) | `hsl(195 100% 55%)` | 1 | `src/components/dashboard/AttributeRadar.tsx:47` |
| HSL(A) | `hsl(200 15% 55%)` | 1 | `src/components/dashboard/AttributeRadar.tsx:41` |
| HSL(A) | `hsl(200 20% 80%)` | 1 | `src/components/dashboard/AttributeRadar.tsx:36` |
| HSL(A) | `hsl(var(--financial))` | 1 | `config/tailwind.config.ts:64` |
| HSL(A) | `hsl(var(--mental))` | 1 | `config/tailwind.config.ts:61` |
| HSL(A) | `hsl(var(--physical))` | 1 | `config/tailwind.config.ts:60` |
| HSL(A) | `hsl(var(--professional))` | 1 | `config/tailwind.config.ts:63` |
| HSL(A) | `hsl(var(--spiritual))` | 1 | `config/tailwind.config.ts:62` |
| Tailwind | `bg-amber-300/[0.13]` | 1 | `src/lib/areaConfig.ts:7` |
| Tailwind | `bg-amber-300/10` | 2 | `src/components/missions/AreaMissionsView.tsx:57`, `src/lib/areaConfig.ts:7` |
| Tailwind | `bg-blue-400/10` | 1 | `src/components/missions/AreaMissionsView.tsx:55` |
| Tailwind | `bg-emerald-400/[0.13]` | 1 | `src/lib/areaConfig.ts:8` |
| Tailwind | `bg-emerald-400/10` | 2 | `src/components/missions/AreaMissionsView.tsx:58`, `src/lib/areaConfig.ts:8` |
| Tailwind | `bg-muted` | 1 | `src/lib/areaConfig.ts:13` |
| Tailwind | `bg-orange-400/[0.13]` | 1 | `src/lib/areaConfig.ts:9` |
| Tailwind | `bg-orange-400/10` | 2 | `src/components/missions/AreaMissionsView.tsx:59`, `src/lib/areaConfig.ts:9` |
| Tailwind | `bg-purple-400/10` | 1 | `src/components/bosses/BossQuizDialog.tsx:70` |
| Tailwind | `bg-sky-400/[0.13]` | 1 | `src/lib/areaConfig.ts:5` |
| Tailwind | `bg-sky-400/10` | 1 | `src/lib/areaConfig.ts:5` |
| Tailwind | `bg-violet-400/[0.13]` | 1 | `src/lib/areaConfig.ts:6` |
| Tailwind | `bg-violet-400/10` | 2 | `src/components/missions/AreaMissionsView.tsx:56`, `src/lib/areaConfig.ts:6` |
| Tailwind | `border-amber-300/30` | 1 | `src/lib/areaConfig.ts:7` |
| Tailwind | `border-amber-300/50` | 1 | `src/components/missions/AreaMissionsView.tsx:57` |
| Tailwind | `border-blue-400/50` | 1 | `src/components/missions/AreaMissionsView.tsx:55` |
| Tailwind | `border-border` | 2 | `src/components/missions/MissionFilterBands.tsx:42`, `src/lib/areaConfig.ts:13` |
| Tailwind | `border-emerald-400/30` | 1 | `src/lib/areaConfig.ts:8` |
| Tailwind | `border-emerald-400/40` | 1 | `src/pages/Missions.tsx:39` |
| Tailwind | `border-emerald-400/50` | 1 | `src/components/missions/AreaMissionsView.tsx:58` |
| Tailwind | `border-orange-400/30` | 1 | `src/lib/areaConfig.ts:9` |
| Tailwind | `border-orange-400/50` | 1 | `src/components/missions/AreaMissionsView.tsx:59` |
| Tailwind | `border-purple-400/40` | 1 | `src/components/bosses/BossQuizDialog.tsx:70` |
| Tailwind | `border-sky-400/30` | 1 | `src/lib/areaConfig.ts:5` |
| Tailwind | `border-violet-400/30` | 1 | `src/lib/areaConfig.ts:6` |
| Tailwind | `border-violet-400/50` | 1 | `src/components/missions/AreaMissionsView.tsx:56` |
| Tailwind | `text-amber-300` | 2 | `src/components/missions/AreaMissionsView.tsx:57`, `src/lib/areaConfig.ts:7` |
| Tailwind | `text-amber-400` | 1 | `src/pages/Bosses.tsx:264` |
| Tailwind | `text-blue-400` | 1 | `src/components/missions/AreaMissionsView.tsx:55` |
| Tailwind | `text-emerald-400` | 3 | `src/components/missions/AreaMissionsView.tsx:58`, `src/lib/areaConfig.ts:8`, `src/pages/Missions.tsx:39` |
| Tailwind | `text-muted-foreground` | 1 | `src/lib/areaConfig.ts:13` |
| Tailwind | `text-orange-400` | 2 | `src/components/missions/AreaMissionsView.tsx:59`, `src/lib/areaConfig.ts:9` |
| Tailwind | `text-purple-400` | 1 | `src/components/bosses/BossQuizDialog.tsx:70` |
| Tailwind | `text-sky-400` | 1 | `src/lib/areaConfig.ts:5` |
| Tailwind | `text-violet-400` | 2 | `src/components/missions/AreaMissionsView.tsx:56`, `src/lib/areaConfig.ts:6` |

## Raridade

| Formato | Cor ou classe | Arquivos | Ocorrências |
| --- | --- | --- | --- |
| Cor nomeada / palavra CSS | `transparent` | 1 | `src/components/achievements/GlobalAchievementPopup.tsx:133` |
| Hex | `#22c55e` | 1 | `src/data/achievementsData.ts:244` |
| Hex | `#3b82f6` | 1 | `src/data/achievementsData.ts:245` |
| Hex | `#9ca3af` | 1 | `src/data/achievementsData.ts:243` |
| Hex | `#a855f7` | 1 | `src/data/achievementsData.ts:246` |
| Hex | `#ef4444` | 1 | `src/data/achievementsData.ts:248` |
| Hex | `#f59e0b` | 1 | `src/data/achievementsData.ts:247` |
| HSL de variável | `0 0% 60%` | 1 | `src/index.css:64` |
| HSL de variável | `0 80% 55%` | 1 | `src/index.css:107` |
| HSL de variável | `140 60% 50%` | 1 | `src/index.css:65` |
| HSL de variável | `145 70% 50%` | 1 | `src/index.css:169` |
| HSL de variável | `210 100% 55%` | 1 | `src/index.css:232` |
| HSL de variável | `210 90% 60%` | 1 | `src/index.css:66` |
| HSL de variável | `220 15% 55%` | 1 | `src/index.css:200` |
| HSL de variável | `270 70% 60%` | 1 | `src/index.css:138` |
| HSL de variável | `280 70% 60%` | 1 | `src/index.css:67` |
| HSL de variável | `38 95% 55%` | 1 | `src/index.css:68` |
| HSL(A) | `hsl(var(--common))` | 1 | `config/tailwind.config.ts:66` |
| HSL(A) | `hsl(var(--epic))` | 1 | `config/tailwind.config.ts:69` |
| HSL(A) | `hsl(var(--legendary))` | 1 | `config/tailwind.config.ts:70` |
| HSL(A) | `hsl(var(--rare))` | 1 | `config/tailwind.config.ts:68` |
| HSL(A) | `hsl(var(--uncommon))` | 1 | `config/tailwind.config.ts:67` |
| Tailwind | `bg-amber-500/10` | 1 | `src/data/achievementsData.ts:247` |
| Tailwind | `bg-emerald-500/10` | 1 | `src/data/achievementsData.ts:244` |
| Tailwind | `bg-purple-500/10` | 1 | `src/data/achievementsData.ts:246` |
| Tailwind | `bg-red-500/10` | 1 | `src/data/achievementsData.ts:248` |
| Tailwind | `bg-sky-500/10` | 1 | `src/data/achievementsData.ts:245` |
| Tailwind | `bg-slate-500/10` | 1 | `src/data/achievementsData.ts:243` |
| Tailwind | `ring-amber-400/70` | 1 | `src/data/achievementsData.ts:247` |
| Tailwind | `ring-emerald-400/60` | 1 | `src/data/achievementsData.ts:244` |
| Tailwind | `ring-purple-400/60` | 1 | `src/data/achievementsData.ts:246` |
| Tailwind | `ring-red-400/80` | 1 | `src/data/achievementsData.ts:248` |
| Tailwind | `ring-sky-400/60` | 1 | `src/data/achievementsData.ts:245` |
| Tailwind | `ring-slate-400/50` | 1 | `src/data/achievementsData.ts:243` |
| Tailwind | `text-amber-300` | 1 | `src/data/achievementsData.ts:247` |
| Tailwind | `text-emerald-300` | 1 | `src/data/achievementsData.ts:244` |
| Tailwind | `text-purple-300` | 1 | `src/data/achievementsData.ts:246` |
| Tailwind | `text-red-300` | 1 | `src/data/achievementsData.ts:248` |
| Tailwind | `text-sky-300` | 1 | `src/data/achievementsData.ts:245` |
| Tailwind | `text-slate-300` | 1 | `src/data/achievementsData.ts:243` |

## Status

| Formato | Cor ou classe | Arquivos | Ocorrências |
| --- | --- | --- | --- |
| Hex | `#0c1830` | 1 | `src/pages/Landing.tsx:84` |
| HSL de variável | `0 75% 55%` | 1 | `src/index.css:32` |
| HSL de variável | `40 20% 96%` | 1 | `src/index.css:33` |
| HSL(A) | `hsl(0 85% 60%)` | 1 | `src/components/training/WorkoutResultDialog.tsx:24` |
| HSL(A) | `hsl(38 95% 55%)` | 1 | `src/components/training/WorkoutResultDialog.tsx:24` |
| HSL(A) | `hsl(var(--destructive-foreground))` | 1 | `config/tailwind.config.ts:41` |
| HSL(A) | `hsl(var(--destructive))` | 1 | `config/tailwind.config.ts:40` |
| Tailwind | `bg-[#0c1830]` | 1 | `src/pages/Landing.tsx:84` |
| Tailwind | `bg-background` | 1 | `src/components/missions/MissionDailySteps.tsx:60` |
| Tailwind | `bg-destructive` | 3 | `src/components/ui/button.tsx:13`, `src/components/ui/toast.tsx:31`, `src/components/ui/toast.tsx:55`, `src/contexts/GameContext.tsx:481` |
| Tailwind | `bg-destructive/10` | 10 | `src/components/agenda/AddEventDialog.tsx:298`, `src/components/bosses/BossQuizDialog.tsx:402`, `src/components/dashboard/StreakRewardScreen.tsx:76`, `src/components/dashboard/StreakRewardScreen.tsx:104`, `src/components/inventory/AddTransactionDialog.tsx:282`, `src/components/missions/AreaMissionsView.tsx:317`, `src/components/settings/SettingsCard.tsx:36`, `src/components/training/ExerciseCard.tsx:161`, `src/pages/Agenda.tsx:192`, `src/pages/MealDetail.tsx:154`, `src/pages/settings/ProfileSettings.tsx:181` |
| Tailwind | `bg-destructive/20` | 1 | `src/components/dashboard/StreakRewardScreen.tsx:104` |
| Tailwind | `bg-destructive/90` | 1 | `src/components/ui/button.tsx:13` |
| Tailwind | `bg-green-500/10` | 2 | `src/pages/BossDetail.tsx:434`, `src/pages/Bosses.tsx:331` |
| Tailwind | `bg-muted/20` | 1 | `src/pages/Bosses.tsx:205` |
| Tailwind | `bg-muted/40` | 1 | `src/pages/Agenda.tsx:186`, `src/pages/Agenda.tsx:189` |
| Tailwind | `bg-primary/10` | 1 | `src/components/missions/MissionDailySteps.tsx:58`, `src/components/missions/MissionDailySteps.tsx:59` |
| Tailwind | `bg-primary/15` | 1 | `src/components/missions/MissionHistoryCalendar.tsx:13` |
| Tailwind | `bg-red-400` | 1 | `src/pages/Agenda.tsx:265` |
| Tailwind | `bg-red-500/10` | 2 | `src/pages/BossDetail.tsx:434`, `src/pages/Bosses.tsx:331` |
| Tailwind | `bg-secondary` | 1 | `src/components/ui/toast.tsx:55` |
| Tailwind | `bg-sky-400/20` | 1 | `src/components/diet/WaterIntake.tsx:174` |
| Tailwind | `bg-transparent` | 1 | `src/components/ui/toast.tsx:55` |
| Tailwind | `border-amber-500/60` | 1 | `src/pages/Shop.tsx:328` |
| Tailwind | `border-border` | 1 | `src/components/diet/WaterIntake.tsx:174` |
| Tailwind | `border-destructive` | 2 | `src/components/ui/toast.tsx:31`, `src/pages/Ranking.tsx:79` |
| Tailwind | `border-destructive/30` | 2 | `src/components/ui/toast.tsx:55`, `src/pages/MissionDetail.tsx:48` |
| Tailwind | `border-destructive/40` | 2 | `src/components/dashboard/StreakRewardScreen.tsx:76`, `src/components/dashboard/StreakRewardScreen.tsx:104`, `src/components/inventory/AddTransactionDialog.tsx:282` |
| Tailwind | `border-destructive/50` | 3 | `src/components/bosses/BossQuizDialog.tsx:402`, `src/components/settings/SettingsCard.tsx:36`, `src/pages/settings/ProfileSettings.tsx:181` |
| Tailwind | `border-destructive/60` | 1 | `src/components/agenda/AddEventDialog.tsx:298` |
| Tailwind | `border-emerald-400/40` | 1 | `src/components/missions/AreaMissionsView.tsx:252` |
| Tailwind | `border-green-500/30` | 2 | `src/pages/BossDetail.tsx:434`, `src/pages/Bosses.tsx:331` |
| Tailwind | `border-muted-foreground/70` | 1 | `src/components/missions/MissionDailySteps.tsx:60` |
| Tailwind | `border-muted/30` | 1 | `src/pages/Bosses.tsx:205` |
| Tailwind | `border-muted/40` | 1 | `src/components/ui/toast.tsx:55` |
| Tailwind | `border-primary/40` | 1 | `src/components/missions/MissionHistoryCalendar.tsx:13` |
| Tailwind | `border-red-500/30` | 2 | `src/pages/BossDetail.tsx:434`, `src/pages/Bosses.tsx:331` |
| Tailwind | `border-sky-300` | 1 | `src/components/diet/WaterIntake.tsx:174` |
| Tailwind | `border-white/15` | 1 | `src/pages/Shop.tsx:328` |
| Tailwind | `fill-sky-300/50` | 1 | `src/components/diet/WaterIntake.tsx:175` |
| Tailwind | `ring-destructive` | 1 | `src/components/ui/toast.tsx:55` |
| Tailwind | `ring-offset-background` | 2 | `src/components/ui/checkbox.tsx:14`, `src/components/ui/toast.tsx:55` |
| Tailwind | `ring-offset-red-600` | 1 | `src/components/ui/toast.tsx:70` |
| Tailwind | `ring-red-400` | 1 | `src/components/ui/toast.tsx:70` |
| Tailwind | `text-amber-400` | 2 | `src/pages/Bosses.tsx:259`, `src/pages/TrainingDay.tsx:715`, `src/pages/TrainingDay.tsx:722` |
| Tailwind | `text-amber-500` | 1 | `src/pages/Landing.tsx:84` |
| Tailwind | `text-destructive` | 19 | `src/components/agenda/AddEventDialog.tsx:298`, `src/components/bosses/BossQuizDialog.tsx:402`, `src/components/dashboard/CharacterCard.tsx:105`, `src/components/dashboard/DailyMissionOrder.tsx:111`, `src/components/dashboard/EnergyCheckin.tsx:338`, `src/components/dashboard/StreakRewardScreen.tsx:81`, `src/components/dashboard/StreakRewardScreen.tsx:83`, `src/components/dashboard/StreakRewardScreen.tsx:104`, `src/components/diet/FoodDialog.tsx:286`, `src/components/inventory/AddTransactionDialog.tsx:282`, `src/components/missions/AreaMissionsView.tsx:317`, `src/components/missions/CreateMissionDialog.tsx:225`, `src/components/missions/CreateMissionDialog.tsx:325`, `src/components/missions/CreateMissionDialog.tsx:337`, `src/components/missions/MissionDailySteps.tsx:47`, `src/components/missions/MissionDailySteps.tsx:70`, `src/components/settings/SettingsCard.tsx:40`, `src/components/training/ExerciseCard.tsx:161`, `src/components/training/ExerciseCard.tsx:182`, `src/pages/Agenda.tsx:193`, `src/pages/Agenda.tsx:283`, `src/pages/Dashboard.tsx:125`, `src/pages/MealDetail.tsx:154`, `src/pages/MealDetail.tsx:194`, `src/pages/settings/AccountSettings.tsx:74`, `src/pages/settings/ProfileSettings.tsx:181`, `src/pages/Shop.tsx:202` |
| Tailwind | `text-destructive-foreground` | 3 | `src/components/ui/button.tsx:13`, `src/components/ui/toast.tsx:31`, `src/components/ui/toast.tsx:55`, `src/contexts/GameContext.tsx:481` |
| Tailwind | `text-destructive/70` | 1 | `src/components/settings/SettingsCard.tsx:49` |
| Tailwind | `text-emerald-400` | 3 | `src/components/missions/AreaMissionsView.tsx:183`, `src/components/missions/AreaMissionsView.tsx:262`, `src/pages/Agenda.tsx:193`, `src/pages/TrainingDay.tsx:715`, `src/pages/TrainingDay.tsx:722` |
| Tailwind | `text-foreground` | 3 | `src/components/ui/toast.tsx:70`, `src/pages/Agenda.tsx:369`, `src/pages/Bosses.tsx:248` |
| Tailwind | `text-foreground/50` | 1 | `src/components/ui/toast.tsx:70` |
| Tailwind | `text-green-400` | 2 | `src/pages/BossDetail.tsx:438`, `src/pages/Bosses.tsx:331` |
| Tailwind | `text-muted-foreground` | 19 | `src/components/dashboard/DailyMissionOrder.tsx:110`, `src/components/dashboard/DailyMissionRow.tsx:73`, `src/components/dashboard/EnergyHistoryCard.tsx:35`, `src/components/diet/FoodDialog.tsx:286`, `src/components/diet/WaterIntake.tsx:50`, `src/components/missions/AreaMissionsView.tsx:317`, `src/components/missions/CreateMissionDialog.tsx:231`, `src/components/missions/CreateMissionDialog.tsx:337`, `src/components/missions/MissionDailySteps.tsx:45`, `src/components/missions/MissionDailySteps.tsx:63`, `src/components/missions/MissionDailySteps.tsx:71`, `src/components/missions/MissionListRow.tsx:24`, `src/components/settings/SettingsCard.tsx:49`, `src/components/training/ExerciseCard.tsx:182`, `src/contexts/GameContext.tsx:488`, `src/pages/Agenda.tsx:186`, `src/pages/Agenda.tsx:189`, `src/pages/Agenda.tsx:192`, `src/pages/Agenda.tsx:284`, `src/pages/Agenda.tsx:294`, `src/pages/Bosses.tsx:248`, `src/pages/Dashboard.tsx:366`, `src/pages/MealDetail.tsx:194`, `src/pages/MissionDetail.tsx:59`, `src/pages/MissionDetail.tsx:109`, `src/pages/Missions.tsx:64`, `src/pages/Ranking.tsx:82` |
| Tailwind | `text-muted-foreground/40` | 1 | `src/components/diet/WaterIntake.tsx:174` |
| Tailwind | `text-muted-foreground/60` | 1 | `src/pages/MealDetail.tsx:154` |
| Tailwind | `text-muted-foreground/70` | 1 | `src/components/training/ExerciseCard.tsx:161` |
| Tailwind | `text-red-300` | 1 | `src/components/ui/toast.tsx:70` |
| Tailwind | `text-red-400` | 4 | `src/pages/Agenda.tsx:197`, `src/pages/BossDetail.tsx:438`, `src/pages/Bosses.tsx:331`, `src/pages/Dashboard.tsx:280` |
| Tailwind | `text-red-50` | 1 | `src/components/ui/toast.tsx:70` |
| Tailwind | `text-sky-200` | 1 | `src/components/diet/WaterIntake.tsx:174` |

## Outros · superfícies e neutros

| Formato | Cor ou classe | Arquivos | Ocorrências |
| --- | --- | --- | --- |
| Cor nomeada / palavra CSS | `currentColor` | 3 | `src/components/dashboard/DailyMissionRow.tsx:58`, `src/components/onboarding/OnboardingWizard.tsx:356`, `src/components/onboarding/OnboardingWizard.tsx:592`, `src/components/onboarding/OnboardingWizard.tsx:666`, `src/components/onboarding/OnboardingWizard.tsx:761`, `src/components/onboarding/OnboardingWizard.tsx:947`, `src/components/onboarding/OnboardingWizard.tsx:1138`, `src/components/onboarding/OnboardingWizard.tsx:1326`, `src/components/onboarding/StepIndicator.tsx:55` |
| Cor nomeada / palavra CSS | `transparent` | 9 | `public/privacy/index.html:25`, `src/components/dashboard/EnergyCheckin.tsx:179`, `src/components/dashboard/EnergyCheckin.tsx:180`, `src/components/dashboard/SkillsRadar.tsx:159`, `src/components/dashboard/StreakRewardScreen.tsx:122`, `src/components/onboarding/OnboardingWizard.tsx:648`, `src/components/onboarding/OnboardingWizard.tsx:650`, `src/components/onboarding/OnboardingWizard.tsx:724`, `src/components/onboarding/OnboardingWizard.tsx:726`, `src/components/onboarding/OnboardingWizard.tsx:924`, `src/components/onboarding/OnboardingWizard.tsx:926`, `src/components/onboarding/OnboardingWizard.tsx:1115`, `src/components/onboarding/OnboardingWizard.tsx:1117`, `src/components/ui/LevelUpOverlay.tsx:95`, `src/components/ui/LevelUpOverlay.tsx:226`, `src/index.css:273`, `src/index.css:274`, `src/index.css:299`, `src/index.css:439`, `src/index.css:486`, `src/index.css:548`, `src/index.css:556`, `src/index.css:590`, `src/pages/Achievements.tsx:212`, `src/pages/Achievements.tsx:306`, `src/pages/Dashboard.tsx:168` |
| Hex | `#cbd5e1` | 1 | `public/privacy/index.html:13` |
| HSL de variável | `0 0% 11%` | 1 | `src/index.css:22`, `src/index.css:36` |
| HSL de variável | `0 0% 13%` | 1 | `src/index.css:25` |
| HSL de variável | `0 0% 3%` | 1 | `src/index.css:9` |
| HSL de variável | `0 0% 5%` | 1 | `src/index.css:15` |
| HSL de variável | `0 0% 7%` | 1 | `src/index.css:12` |
| HSL de variável | `0 10% 55%` | 1 | `src/index.css:102` |
| HSL de variável | `0 10% 95%` | 1 | `src/index.css:104` |
| HSL de variável | `0 15% 15%` | 1 | `src/index.css:101` |
| HSL de variável | `0 15% 5%` | 1 | `src/index.css:91` |
| HSL de variável | `0 20% 12%` | 1 | `src/index.css:99`, `src/index.css:103` |
| HSL de variável | `0 20% 7%` | 1 | `src/index.css:93` |
| HSL de variável | `0 20% 9%` | 1 | `src/index.css:92` |
| HSL de variável | `0 40% 20%` | 1 | `src/index.css:98` |
| HSL de variável | `150 10% 55%` | 1 | `src/index.css:164` |
| HSL de variável | `150 10% 95%` | 1 | `src/index.css:166` |
| HSL de variável | `150 15% 14%` | 1 | `src/index.css:163` |
| HSL de variável | `150 20% 12%` | 1 | `src/index.css:161`, `src/index.css:165` |
| HSL de variável | `150 20% 4%` | 1 | `src/index.css:153` |
| HSL de variável | `150 25% 6%` | 1 | `src/index.css:155` |
| HSL de variável | `150 25% 8%` | 1 | `src/index.css:154` |
| HSL de variável | `150 40% 18%` | 1 | `src/index.css:160` |
| HSL de variável | `200 20% 95%` | 1 | `src/index.css:248` |
| HSL de variável | `210 10% 95%` | 1 | `src/index.css:229` |
| HSL de variável | `210 40% 20%` | 1 | `src/index.css:223` |
| HSL de variável | `220 10% 12%` | 1 | `src/index.css:192`, `src/index.css:196` |
| HSL de variável | `220 10% 18%` | 1 | `src/index.css:191` |
| HSL de variável | `220 10% 4%` | 1 | `src/index.css:184` |
| HSL de variável | `220 10% 6%` | 1 | `src/index.css:186` |
| HSL de variável | `220 10% 60%` | 1 | `src/index.css:227` |
| HSL de variável | `220 10% 8%` | 1 | `src/index.css:185` |
| HSL de variável | `220 15% 14%` | 1 | `src/index.css:226` |
| HSL de variável | `220 20% 12%` | 1 | `src/index.css:224`, `src/index.css:228` |
| HSL de variável | `220 20% 4%` | 1 | `src/index.css:247` |
| HSL de variável | `220 25% 4%` | 1 | `src/index.css:216` |
| HSL de variável | `220 25% 6%` | 1 | `src/index.css:218` |
| HSL de variável | `220 25% 8%` | 1 | `src/index.css:217` |
| HSL de variável | `220 5% 50%` | 1 | `src/index.css:195` |
| HSL de variável | `220 5% 90%` | 1 | `src/index.css:197` |
| HSL de variável | `220 8% 14%` | 1 | `src/index.css:194` |
| HSL de variável | `270 10% 55%` | 1 | `src/index.css:133` |
| HSL de variável | `270 10% 95%` | 1 | `src/index.css:135` |
| HSL de variável | `270 15% 16%` | 1 | `src/index.css:132` |
| HSL de variável | `270 20% 12%` | 1 | `src/index.css:130`, `src/index.css:134` |
| HSL de variável | `270 20% 5%` | 1 | `src/index.css:122` |
| HSL de variável | `270 25% 7%` | 1 | `src/index.css:124` |
| HSL de variável | `270 25% 9%` | 1 | `src/index.css:123` |
| HSL de variável | `270 40% 22%` | 1 | `src/index.css:129` |
| HSL de variável | `38 30% 18%` | 1 | `src/index.css:35` |
| HSL de variável | `40 20% 96%` | 1 | `src/index.css:10`, `src/index.css:13`, `src/index.css:16`, `src/index.css:23` |
| HSL de variável | `40 8% 60%` | 1 | `src/index.css:26` |
| HSL(A) | `hsl(var(--background))` | 3 | `config/tailwind.config.ts:29`, `src/index.css:275`, `src/index.css:510`, `src/pages/Missions.tsx:153` |
| HSL(A) | `hsl(var(--border))` | 3 | `config/tailwind.config.ts:26`, `src/components/inventory/ExpenseBreakdown.tsx:51`, `src/index.css:458` |
| HSL(A) | `hsl(var(--card-foreground))` | 1 | `config/tailwind.config.ts:57` |
| HSL(A) | `hsl(var(--card))` | 3 | `config/tailwind.config.ts:56`, `src/components/inventory/ExpenseBreakdown.tsx:51`, `src/index.css:510` |
| HSL(A) | `hsl(var(--foreground))` | 2 | `config/tailwind.config.ts:30`, `src/components/inventory/ExpenseBreakdown.tsx:51` |
| HSL(A) | `hsl(var(--input))` | 1 | `config/tailwind.config.ts:27` |
| HSL(A) | `hsl(var(--muted-foreground))` | 1 | `config/tailwind.config.ts:45` |
| HSL(A) | `hsl(var(--muted))` | 2 | `config/tailwind.config.ts:44`, `src/pages/Dashboard.tsx:173` |
| HSL(A) | `hsl(var(--popover-foreground))` | 1 | `config/tailwind.config.ts:53` |
| HSL(A) | `hsl(var(--popover))` | 1 | `config/tailwind.config.ts:52` |
| HSL(A) | `hsl(var(--secondary-foreground))` | 1 | `config/tailwind.config.ts:37` |
| HSL(A) | `hsl(var(--secondary))` | 1 | `config/tailwind.config.ts:36` |
| Tailwind | `bg-background` | 18 | `src/components/dashboard/EnergyHistoryCard.tsx:119`, `src/components/diet/WaterIntake.tsx:153`, `src/components/layout/Sidebar.tsx:44`, `src/components/missions/AreaMissionsView.tsx:88`, `src/components/missions/CreateMissionDialog.tsx:293`, `src/components/ui/alert-dialog.tsx:37`, `src/components/ui/button.tsx:14`, `src/components/ui/dialog.tsx:39`, `src/components/ui/input.tsx:11`, `src/components/ui/select.tsx:20`, `src/components/ui/slider.tsx:18`, `src/components/ui/sonner.tsx:17`, `src/components/ui/tabs.tsx:30`, `src/components/ui/textarea.tsx:11`, `src/components/ui/toast.tsx:30`, `src/index.css:258`, `src/pages/ForgotPassword.tsx:66`, `src/pages/ResetPassword.tsx:92`, `src/pages/ResetPassword.tsx:101` |
| Tailwind | `bg-background/30` | 6 | `src/components/inventory/ResourceBag.tsx:73`, `src/pages/Diet.tsx:366`, `src/pages/Journal.tsx:267`, `src/pages/Missions.tsx:192`, `src/pages/Missions.tsx:212`, `src/pages/Training.tsx:214`, `src/pages/TrainingDay.tsx:635`, `src/pages/TrainingDay.tsx:733`, `src/pages/TrainingDay.tsx:765` |
| Tailwind | `bg-background/35` | 1 | `src/pages/TrainingDay.tsx:658`, `src/pages/TrainingDay.tsx:740` |
| Tailwind | `bg-background/40` | 9 | `src/components/missions/MissionHistoryCalendar.tsx:15`, `src/components/training/ExerciseCard.tsx:138`, `src/pages/Achievements.tsx:325`, `src/pages/Bosses.tsx:64`, `src/pages/Bosses.tsx:79`, `src/pages/Diet.tsx:289`, `src/pages/Diet.tsx:325`, `src/pages/Diet.tsx:393`, `src/pages/Journal.tsx:229`, `src/pages/Journal.tsx:429`, `src/pages/Missions.tsx:146`, `src/pages/Ranking.tsx:192`, `src/pages/settings/StatisticsSettings.tsx:15` |
| Tailwind | `bg-background/50` | 6 | `src/components/bosses/BossQuizDialog.tsx:487`, `src/components/diet/FoodDialog.tsx:55`, `src/pages/Bosses.tsx:322`, `src/pages/Missions.tsx:192`, `src/pages/settings/AccountSettings.tsx:70`, `src/pages/settings/ProfileSettings.tsx:203`, `src/pages/settings/ProfileSettings.tsx:211`, `src/pages/settings/ProfileSettings.tsx:227`, `src/pages/settings/ProfileSettings.tsx:249`, `src/pages/settings/ProfileSettings.tsx:273`, `src/pages/settings/ProfileSettings.tsx:307` |
| Tailwind | `bg-background/60` | 10 | `src/components/agenda/AddEventDialog.tsx:275`, `src/components/bosses/BossQuizDialog.tsx:449`, `src/components/diet/DietPlanDialog.tsx:75`, `src/components/diet/DietPlanDialog.tsx:97`, `src/components/diet/FoodDialog.tsx:177`, `src/components/diet/FoodDialog.tsx:184`, `src/components/journal/JournalEntryDialog.tsx:74`, `src/components/training/AddExerciseDialog.tsx:50`, `src/components/training/AddExerciseDialog.tsx:72`, `src/components/training/ExerciseCard.tsx:118`, `src/components/training/ExerciseCard.tsx:125`, `src/components/training/TrainingPlanDialog.tsx:79`, `src/components/training/TrainingPlanDialog.tsx:101`, `src/components/training/TrainingPlanDialog.tsx:216`, `src/components/training/TrainingPlanDialog.tsx:287`, `src/pages/Achievements.tsx:168`, `src/pages/Ranking.tsx:237` |
| Tailwind | `bg-background/80` | 4 | `src/components/achievements/GlobalAchievementPopup.tsx:97`, `src/components/diet/DietPlanDialog.tsx:197`, `src/components/ui/LevelUpOverlay.tsx:85`, `src/pages/Achievements.tsx:275` |
| Tailwind | `bg-background/85` | 3 | `src/components/diet/FoodDialog.tsx:158`, `src/components/diet/MealDialog.tsx:39`, `src/components/training/MuscleSelectorDialog.tsx:37` |
| Tailwind | `bg-background/90` | 1 | `src/components/dashboard/CharacterCard.tsx:77` |
| Tailwind | `bg-background/95` | 1 | `src/components/training/MuscleSelectorDialog.tsx:123` |
| Tailwind | `bg-black/40` | 2 | `src/components/ErrorBoundary.tsx:44`, `src/components/onboarding/OnboardingWizard.tsx:788`, `src/components/onboarding/OnboardingWizard.tsx:864`, `src/components/onboarding/OnboardingWizard.tsx:963`, `src/components/onboarding/OnboardingWizard.tsx:1160`, `src/components/onboarding/OnboardingWizard.tsx:1176`, `src/components/onboarding/OnboardingWizard.tsx:1189` |
| Tailwind | `bg-black/60` | 2 | `src/pages/BossDetail.tsx:156`, `src/pages/Shop.tsx:94`, `src/pages/Shop.tsx:106`, `src/pages/Shop.tsx:333`, `src/pages/Shop.tsx:362`, `src/pages/Shop.tsx:382`, `src/pages/Shop.tsx:423`, `src/pages/Shop.tsx:429` |
| Tailwind | `bg-black/70` | 2 | `src/components/dashboard/EnergyCheckin.tsx:162`, `src/pages/Shop.tsx:85`, `src/pages/Shop.tsx:88`, `src/pages/Shop.tsx:99`, `src/pages/Shop.tsx:102` |
| Tailwind | `bg-black/80` | 4 | `src/components/training/WorkoutResultDialog.tsx:33`, `src/components/ui/alert-dialog.tsx:19`, `src/components/ui/dialog.tsx:22`, `src/pages/Shop.tsx:140`, `src/pages/Shop.tsx:318`, `src/pages/Shop.tsx:411` |
| Tailwind | `bg-border` | 2 | `src/components/achievements/GlobalAchievementPopup.tsx:176`, `src/components/ui/scroll-area.tsx:33` |
| Tailwind | `bg-border/40` | 1 | `src/components/missions/AreaMissionsView.tsx:84` |
| Tailwind | `bg-border/60` | 1 | `src/components/diet/FoodDialog.tsx:207` |
| Tailwind | `bg-card` | 13 | `src/components/agenda/AddEventDialog.tsx:185`, `src/components/bosses/BossQuizDialog.tsx:385`, `src/components/dashboard/EnergyCheckin.tsx:168`, `src/components/journal/JournalEntryDialog.tsx:51`, `src/components/journal/JournalEntryDialog.tsx:78`, `src/components/missions/CreateMissionDialog.tsx:201`, `src/components/theme/ThemeSelector.tsx:18`, `src/index.css:288`, `src/pages/Achievements.tsx:48`, `src/pages/BossDetail.tsx:359`, `src/pages/BossDetail.tsx:454`, `src/pages/BossDetail.tsx:550`, `src/pages/BossDetail.tsx:604`, `src/pages/Bosses.tsx:308`, `src/pages/Dashboard.tsx:185`, `src/pages/Journal.tsx:293`, `src/pages/Journal.tsx:349`, `src/pages/Journal.tsx:382`, `src/pages/settings/ProfileSettings.tsx:214`, `src/pages/settings/ProfileSettings.tsx:230` |
| Tailwind | `bg-card/30` | 3 | `src/components/missions/AreaMissionsView.tsx:241`, `src/pages/MealDetail.tsx:120`, `src/pages/Skills.tsx:204`, `src/pages/Skills.tsx:251` |
| Tailwind | `bg-card/35` | 2 | `src/components/missions/MissionDailySteps.tsx:16`, `src/components/missions/MissionHistoryCalendar.tsx:43` |
| Tailwind | `bg-card/40` | 12 | `src/components/diet/DietPlanDialog.tsx:226`, `src/components/diet/DietPlanDialog.tsx:307`, `src/components/diet/DietPlanDialog.tsx:329`, `src/components/diet/MealDialog.tsx:63`, `src/components/inventory/ResourceBag.tsx:56`, `src/components/missions/AreaMissionsView.tsx:180`, `src/components/missions/MissionFilterBands.tsx:16`, `src/pages/Journal.tsx:108`, `src/pages/Journal.tsx:191`, `src/pages/MealDetail.tsx:124`, `src/pages/Missions.tsx:127`, `src/pages/Missions.tsx:176`, `src/pages/Ranking.tsx:114`, `src/pages/Ranking.tsx:150`, `src/pages/Ranking.tsx:283`, `src/pages/Skills.tsx:96`, `src/pages/Skills.tsx:219`, `src/pages/Training.tsx:122`, `src/pages/Training.tsx:188`, `src/pages/TrainingDay.tsx:395`, `src/pages/TrainingDay.tsx:604` |
| Tailwind | `bg-card/50` | 1 | `src/components/missions/AreaMissionsView.tsx:270` |
| Tailwind | `bg-card/60` | 18 | `src/components/bosses/BossQuizDialog.tsx:484`, `src/components/bosses/BossQuizDialog.tsx:518`, `src/components/diet/FoodDialog.tsx:217`, `src/components/diet/MealDialog.tsx:53`, `src/components/diet/MealDialog.tsx:75`, `src/components/inventory/ExpenseBreakdown.tsx:28`, `src/components/inventory/ResourceBag.tsx:26`, `src/components/missions/AreaMissionsView.tsx:155`, `src/pages/Achievements.tsx:48`, `src/pages/Achievements.tsx:117`, `src/pages/Agenda.tsx:178`, `src/pages/Agenda.tsx:185`, `src/pages/Agenda.tsx:203`, `src/pages/Agenda.tsx:274`, `src/pages/BossDetail.tsx:108`, `src/pages/BossDetail.tsx:204`, `src/pages/BossDetail.tsx:209`, `src/pages/BossDetail.tsx:214`, `src/pages/BossDetail.tsx:219`, `src/pages/BossDetail.tsx:279`, `src/pages/Bosses.tsx:76`, `src/pages/Bosses.tsx:194`, `src/pages/Dashboard.tsx:134`, `src/pages/Dashboard.tsx:149`, `src/pages/Diet.tsx:206`, `src/pages/Inventory.tsx:109`, `src/pages/Inventory.tsx:142`, `src/pages/Journal.tsx:124`, `src/pages/Journal.tsx:152`, `src/pages/Journal.tsx:202`, `src/pages/MealDetail.tsx:106`, `src/pages/Resources.tsx:18`, `src/pages/Training.tsx:94`, `src/pages/TrainingDay.tsx:370` |
| Tailwind | `bg-card/70` | 5 | `src/components/dashboard/EnergyHistoryCard.tsx:187`, `src/components/diet/WaterIntake.tsx:134`, `src/components/diet/WaterIntake.tsx:165`, `src/pages/Dashboard.tsx:213`, `src/pages/Dashboard.tsx:221`, `src/pages/Dashboard.tsx:229`, `src/pages/Dashboard.tsx:252`, `src/pages/Dashboard.tsx:501`, `src/pages/Diet.tsx:235`, `src/pages/Diet.tsx:359`, `src/pages/Skills.tsx:181`, `src/pages/Skills.tsx:219` |
| Tailwind | `bg-card/80` | 3 | `src/components/ui/LevelUpOverlay.tsx:175`, `src/pages/BossDetail.tsx:133`, `src/pages/Resources.tsx:18` |
| Tailwind | `bg-card/90` | 2 | `src/components/training/AddExerciseDialog.tsx:105`, `src/components/training/TrainingPlanDialog.tsx:191` |
| Tailwind | `bg-card/95` | 1 | `src/components/layout/BottomNav.tsx:33` |
| Tailwind | `bg-current` | 2 | `src/pages/Agenda.tsx:373`, `src/pages/Missions.tsx:152` |
| Tailwind | `bg-current/10` | 1 | `src/components/missions/AreaMissionsView.tsx:199` |
| Tailwind | `bg-foreground` | 1 | `src/components/training/MuscleSelectorDialog.tsx:85` |
| Tailwind | `bg-muted` | 13 | `src/components/dashboard/CharacterCard.tsx:139`, `src/components/dashboard/EnergyCheckin.tsx:237`, `src/components/dashboard/EnergyHistoryCard.tsx:114`, `src/components/diet/WaterIntake.tsx:149`, `src/components/ui/select.tsx:128`, `src/components/ui/sonner.tsx:20`, `src/components/ui/tabs.tsx:15`, `src/index.css:330`, `src/index.css:434`, `src/pages/Agenda.tsx:257`, `src/pages/Dashboard.tsx:416`, `src/pages/NotFound.tsx:12`, `src/pages/Profile.tsx:151`, `src/types/finance.ts:54`, `src/types/finance.ts:69` |
| Tailwind | `bg-muted-foreground/40` | 2 | `src/components/dashboard/DailyMissionFilters.tsx:67`, `src/components/missions/MissionLimitsInfo.tsx:22` |
| Tailwind | `bg-muted-foreground/60` | 2 | `src/components/dashboard/EnergyHistoryCard.tsx:70`, `src/components/diet/WaterIntake.tsx:102` |
| Tailwind | `bg-muted/10` | 2 | `src/components/skills/AddSkillDialog.tsx:64`, `src/pages/BossDetail.tsx:337` |
| Tailwind | `bg-muted/20` | 3 | `src/components/dashboard/EnergyCheckin.tsx:277`, `src/components/dashboard/StreakRewardScreen.tsx:215`, `src/components/dashboard/StreakRewardScreen.tsx:307`, `src/components/dashboard/StreakRewardScreen.tsx:311`, `src/pages/BossDetail.tsx:365` |
| Tailwind | `bg-muted/30` | 6 | `src/components/dashboard/EnergyCheckin.tsx:219`, `src/components/dashboard/EnergyCheckin.tsx:324`, `src/components/dashboard/StreakRewardScreen.tsx:348`, `src/components/skills/AddSkillDialog.tsx:64`, `src/pages/BossDetail.tsx:194`, `src/pages/Bosses.tsx:177`, `src/pages/Dashboard.tsx:292`, `src/pages/Dashboard.tsx:407` |
| Tailwind | `bg-muted/40` | 3 | `src/components/bosses/BossQuizDialog.tsx:422`, `src/components/diet/FoodDialog.tsx:59`, `src/components/diet/FoodDialog.tsx:77`, `src/pages/settings/ProfileSettings.tsx:280`, `src/pages/settings/ProfileSettings.tsx:298`, `src/pages/settings/ProfileSettings.tsx:314`, `src/pages/settings/ProfileSettings.tsx:332` |
| Tailwind | `bg-muted/5` | 1 | `src/pages/BossDetail.tsx:338` |
| Tailwind | `bg-muted/50` | 2 | `src/components/dashboard/EnergyCheckin.tsx:219`, `src/pages/settings/ProfileSettings.tsx:249` |
| Tailwind | `bg-popover` | 3 | `src/components/ui/popover.tsx:20`, `src/components/ui/select.tsx:69`, `src/components/ui/tooltip.tsx:20` |
| Tailwind | `bg-secondary` | 3 | `src/components/training/TrainingPlanDialog.tsx:268`, `src/components/ui/button.tsx:15`, `src/components/ui/slider.tsx:15` |
| Tailwind | `bg-secondary/20` | 1 | `src/pages/TrainingDay.tsx:507` |
| Tailwind | `bg-secondary/30` | 1 | `src/components/training/ExerciseCard.tsx:108` |
| Tailwind | `bg-secondary/40` | 4 | `src/components/diet/DietPlanDialog.tsx:70`, `src/components/diet/DietPlanDialog.tsx:245`, `src/components/training/AddExerciseDialog.tsx:42`, `src/components/training/AddExerciseDialog.tsx:123`, `src/components/training/TrainingPlanDialog.tsx:71`, `src/components/training/TrainingPlanDialog.tsx:206`, `src/components/training/TrainingPlanDialog.tsx:279`, `src/types/agenda.ts:92` |
| Tailwind | `bg-secondary/60` | 5 | `src/components/ranking/RankingAvatar.tsx:10`, `src/components/training/MuscleSelectorDialog.tsx:52`, `src/components/training/TrainingPlanDialog.tsx:268`, `src/pages/Training.tsx:126`, `src/pages/TrainingDay.tsx:439` |
| Tailwind | `bg-secondary/80` | 1 | `src/components/ui/button.tsx:15` |
| Tailwind | `bg-transparent` | 14 | `src/components/auth/SetPassword.tsx:107`, `src/components/auth/SetPassword.tsx:129`, `src/components/dashboard/DailyMissionRow.tsx:69`, `src/components/diet/DietPlanDialog.tsx:90`, `src/components/diet/FoodDialog.tsx:72`, `src/components/onboarding/OnboardingWizard.tsx:436`, `src/components/onboarding/OnboardingWizard.tsx:450`, `src/components/onboarding/OnboardingWizard.tsx:601`, `src/components/onboarding/OnboardingWizard.tsx:801`, `src/components/onboarding/OnboardingWizard.tsx:890`, `src/components/onboarding/OnboardingWizard.tsx:898`, `src/components/onboarding/StepIndicator.tsx:37`, `src/components/training/AddExerciseDialog.tsx:65`, `src/components/training/MuscleSelectorDialog.tsx:86`, `src/components/training/TrainingPlanDialog.tsx:94`, `src/components/ui/calendar.tsx:28`, `src/components/ui/input.tsx:11`, `src/pages/settings/ProfileSettings.tsx:290`, `src/pages/settings/ProfileSettings.tsx:324`, `src/pages/Training.tsx:176`, `src/pages/TrainingDay.tsx:469`, `src/pages/TrainingDay.tsx:470` |
| Tailwind | `bg-white/[0.035]` | 3 | `src/pages/Landing.tsx:139`, `src/pages/Landing.tsx:160`, `src/pages/Privacy.tsx:108`, `src/pages/Terms.tsx:56` |
| Tailwind | `bg-white/5` | 2 | `src/components/training/WorkoutResultDialog.tsx:51`, `src/pages/Agenda.tsx:208`, `src/pages/Agenda.tsx:218` |
| Tailwind | `border-border` | 18 | `src/components/dashboard/DailyMissionFilters.tsx:23`, `src/components/dashboard/DailyMissionFilters.tsx:79`, `src/components/dashboard/DailyMissionFilters.tsx:81`, `src/components/dashboard/EnergyCheckin.tsx:168`, `src/components/dashboard/EnergyHistoryCard.tsx:169`, `src/components/dashboard/EnergyHistoryCard.tsx:187`, `src/components/diet/WaterIntake.tsx:134`, `src/components/inventory/ExpenseBreakdown.tsx:40`, `src/components/inventory/ExpenseBreakdown.tsx:41`, `src/components/missions/AreaMissionsView.tsx:228`, `src/components/missions/CreateMissionDialog.tsx:293`, `src/components/missions/MissionHistoryCalendar.tsx:15`, `src/components/skills/AddSkillDialog.tsx:116`, `src/components/theme/ThemeSelector.tsx:18`, `src/components/training/TrainingPlanDialog.tsx:216`, `src/components/ui/sonner.tsx:17`, `src/index.css:254`, `src/pages/Achievements.tsx:117`, `src/pages/Dashboard.tsx:134`, `src/pages/Dashboard.tsx:213`, `src/pages/Dashboard.tsx:229`, `src/pages/Dashboard.tsx:501`, `src/pages/settings/GameplaySettings.tsx:58`, `src/pages/settings/GameplaySettings.tsx:79`, `src/pages/settings/ProfileSettings.tsx:203`, `src/pages/settings/ProfileSettings.tsx:211`, `src/pages/settings/ProfileSettings.tsx:227`, `src/pages/settings/ProfileSettings.tsx:249`, `src/pages/settings/ProfileSettings.tsx:273`, `src/pages/settings/ProfileSettings.tsx:307`, `src/types/finance.ts:54`, `src/types/finance.ts:69` |
| Tailwind | `border-border/10` | 1 | `src/components/training/MuscleSelectorDialog.tsx:40` |
| Tailwind | `border-border/20` | 1 | `src/components/training/MuscleSelectorDialog.tsx:75` |
| Tailwind | `border-border/30` | 6 | `src/components/dashboard/EnergyCheckin.tsx:277`, `src/components/training/ExerciseCard.tsx:108`, `src/pages/BossDetail.tsx:338`, `src/pages/Bosses.tsx:196`, `src/pages/Ranking.tsx:192`, `src/pages/Training.tsx:288` |
| Tailwind | `border-border/40` | 16 | `src/components/bosses/BossQuizDialog.tsx:410`, `src/components/diet/DietPlanDialog.tsx:70`, `src/components/diet/DietPlanDialog.tsx:245`, `src/components/diet/FoodDialog.tsx:59`, `src/components/diet/FoodDialog.tsx:77`, `src/components/skills/AddSkillDialog.tsx:64`, `src/components/training/AddExerciseDialog.tsx:42`, `src/components/training/ExerciseCard.tsx:51`, `src/components/training/ExerciseCard.tsx:90`, `src/components/training/MuscleSelectorDialog.tsx:123`, `src/components/training/TrainingPlanDialog.tsx:71`, `src/components/training/TrainingPlanDialog.tsx:206`, `src/components/training/TrainingPlanDialog.tsx:279`, `src/components/training/TrainingPlanDialog.tsx:287`, `src/pages/BossDetail.tsx:194`, `src/pages/Bosses.tsx:107`, `src/pages/Bosses.tsx:135`, `src/pages/Bosses.tsx:322`, `src/pages/Dashboard.tsx:530`, `src/pages/Ranking.tsx:114`, `src/pages/Ranking.tsx:150`, `src/pages/Ranking.tsx:237`, `src/pages/Ranking.tsx:283`, `src/pages/settings/ProfileSettings.tsx:239`, `src/pages/settings/ProfileSettings.tsx:280`, `src/pages/settings/ProfileSettings.tsx:298`, `src/pages/settings/ProfileSettings.tsx:314`, `src/pages/settings/ProfileSettings.tsx:332`, `src/pages/Skills.tsx:204`, `src/pages/Skills.tsx:337`, `src/pages/Training.tsx:122`, `src/pages/Training.tsx:188`, `src/pages/TrainingDay.tsx:604`, `src/pages/TrainingDay.tsx:733`, `src/pages/TrainingDay.tsx:740` |
| Tailwind | `border-border/50` | 18 | `src/components/bosses/BossQuizDialog.tsx:385`, `src/components/dashboard/DailyMissionOrder.tsx:44`, `src/components/dashboard/EnergyCheckin.tsx:219`, `src/components/dashboard/EnergyCheckin.tsx:324`, `src/components/dashboard/StreakRewardScreen.tsx:215`, `src/components/dashboard/StreakRewardScreen.tsx:268`, `src/components/dashboard/StreakRewardScreen.tsx:307`, `src/components/dashboard/StreakRewardScreen.tsx:311`, `src/components/inventory/ResourceBag.tsx:73`, `src/components/missions/MissionFilterBands.tsx:16`, `src/components/missions/MissionListRow.tsx:18`, `src/components/training/ExerciseCard.tsx:173`, `src/components/training/MuscleSelectorDialog.tsx:75`, `src/pages/Achievements.tsx:117`, `src/pages/Agenda.tsx:178`, `src/pages/Agenda.tsx:356`, `src/pages/BossDetail.tsx:108`, `src/pages/BossDetail.tsx:204`, `src/pages/BossDetail.tsx:209`, `src/pages/BossDetail.tsx:214`, `src/pages/BossDetail.tsx:219`, `src/pages/BossDetail.tsx:279`, `src/pages/BossDetail.tsx:337`, `src/pages/BossDetail.tsx:359`, `src/pages/BossDetail.tsx:365`, `src/pages/BossDetail.tsx:454`, `src/pages/BossDetail.tsx:550`, `src/pages/BossDetail.tsx:604`, `src/pages/Bosses.tsx:197`, `src/pages/Bosses.tsx:308`, `src/pages/Dashboard.tsx:292`, `src/pages/Dashboard.tsx:407`, `src/pages/MealDetail.tsx:106`, `src/pages/MealDetail.tsx:124`, `src/pages/Resources.tsx:18`, `src/pages/Training.tsx:214`, `src/pages/TrainingDay.tsx:658` |
| Tailwind | `border-border/60` | 31 | `src/components/agenda/AddEventDialog.tsx:275`, `src/components/agenda/AddEventDialog.tsx:285`, `src/components/bosses/BossQuizDialog.tsx:449`, `src/components/bosses/BossQuizDialog.tsx:484`, `src/components/bosses/BossQuizDialog.tsx:518`, `src/components/dashboard/DailyMissionFilters.tsx:37`, `src/components/diet/DietPlanDialog.tsx:226`, `src/components/diet/DietPlanDialog.tsx:307`, `src/components/diet/DietPlanDialog.tsx:329`, `src/components/diet/FoodDialog.tsx:55`, `src/components/diet/FoodDialog.tsx:177`, `src/components/diet/FoodDialog.tsx:184`, `src/components/diet/FoodDialog.tsx:217`, `src/components/diet/MealDialog.tsx:53`, `src/components/diet/MealDialog.tsx:63`, `src/components/diet/MealDialog.tsx:75`, `src/components/diet/WaterIntake.tsx:165`, `src/components/inventory/ExpenseBreakdown.tsx:28`, `src/components/inventory/ResourceBag.tsx:26`, `src/components/inventory/ResourceBag.tsx:56`, `src/components/inventory/ResourceBag.tsx:121`, `src/components/journal/JournalEntryDialog.tsx:74`, `src/components/journal/JournalEntryDialog.tsx:78`, `src/components/missions/AreaMissionsView.tsx:155`, `src/components/missions/AreaMissionsView.tsx:180`, `src/components/missions/AreaMissionsView.tsx:228`, `src/components/missions/AreaMissionsView.tsx:241`, `src/components/missions/CreateMissionDialog.tsx:277`, `src/components/missions/CreateMissionDialog.tsx:344`, `src/components/missions/MissionDailySteps.tsx:16`, `src/components/missions/MissionDailySteps.tsx:52`, `src/components/missions/MissionHistoryCalendar.tsx:43`, `src/components/missions/MissionHistoryCalendar.tsx:106`, `src/components/training/ExerciseCard.tsx:138`, `src/pages/Achievements.tsx:48`, `src/pages/Achievements.tsx:325`, `src/pages/Agenda.tsx:185`, `src/pages/Agenda.tsx:203`, `src/pages/Agenda.tsx:274`, `src/pages/Dashboard.tsx:513`, `src/pages/Diet.tsx:206`, `src/pages/Diet.tsx:235`, `src/pages/Diet.tsx:289`, `src/pages/Diet.tsx:325`, `src/pages/Diet.tsx:359`, `src/pages/Diet.tsx:366`, `src/pages/Diet.tsx:393`, `src/pages/Inventory.tsx:142`, `src/pages/Journal.tsx:108`, `src/pages/Journal.tsx:124`, `src/pages/Journal.tsx:152`, `src/pages/Journal.tsx:175`, `src/pages/Journal.tsx:191`, `src/pages/Journal.tsx:202`, `src/pages/Journal.tsx:229`, `src/pages/Journal.tsx:267`, `src/pages/MealDetail.tsx:120`, `src/pages/MissionDetail.tsx:68`, `src/pages/Missions.tsx:127`, `src/pages/Missions.tsx:162`, `src/pages/Missions.tsx:176`, `src/pages/Missions.tsx:193`, `src/pages/Missions.tsx:212`, `src/pages/Missions.tsx:213`, `src/pages/Ranking.tsx:192`, `src/pages/settings/AccountSettings.tsx:70`, `src/pages/settings/AccountSettings.tsx:100`, `src/pages/settings/StatisticsSettings.tsx:15`, `src/pages/Skills.tsx:181`, `src/pages/Training.tsx:94`, `src/pages/TrainingDay.tsx:370`, `src/pages/TrainingDay.tsx:507`, `src/pages/TrainingDay.tsx:635`, `src/types/agenda.ts:91` |
| Tailwind | `border-border/70` | 2 | `src/components/dashboard/EnergyHistoryCard.tsx:68`, `src/components/diet/WaterIntake.tsx:101` |
| Tailwind | `border-border/80` | 1 | `src/pages/settings/ProfileSettings.tsx:214`, `src/pages/settings/ProfileSettings.tsx:230` |
| Tailwind | `border-current` | 1 | `src/pages/Achievements.tsx:115` |
| Tailwind | `border-foreground` | 1 | `src/components/training/MuscleSelectorDialog.tsx:85` |
| Tailwind | `border-input` | 4 | `src/components/ui/button.tsx:14`, `src/components/ui/input.tsx:11`, `src/components/ui/select.tsx:20`, `src/components/ui/textarea.tsx:11` |
| Tailwind | `border-l-transparent` | 1 | `src/components/ui/scroll-area.tsx:27` |
| Tailwind | `border-muted-foreground/30` | 1 | `src/components/theme/ThemeSelector.tsx:18` |
| Tailwind | `border-muted-foreground/40` | 2 | `src/components/training/MuscleSelectorDialog.tsx:86`, `src/pages/Bosses.tsx:177` |
| Tailwind | `border-t-transparent` | 1 | `src/components/ui/scroll-area.tsx:28` |
| Tailwind | `border-transparent` | 2 | `src/components/missions/MissionHistoryCalendar.tsx:16`, `src/pages/BossDetail.tsx:306` |
| Tailwind | `border-white/10` | 5 | `src/components/theme/ThemeSelector.tsx:33`, `src/pages/Landing.tsx:160`, `src/pages/Landing.tsx:205`, `src/pages/Privacy.tsx:108`, `src/pages/Privacy.tsx:144`, `src/pages/Shop.tsx:140`, `src/pages/Shop.tsx:208`, `src/pages/Shop.tsx:333`, `src/pages/Shop.tsx:362`, `src/pages/Shop.tsx:423`, `src/pages/Terms.tsx:56`, `src/pages/Terms.tsx:80` |
| Tailwind | `border-white/12` | 1 | `src/pages/Landing.tsx:139` |
| Tailwind | `border-white/15` | 1 | `src/pages/Shop.tsx:382` |
| Tailwind | `border-white/30` | 1 | `src/pages/Shop.tsx:333`, `src/pages/Shop.tsx:382`, `src/pages/Shop.tsx:423` |
| Tailwind | `divide-border/50` | 2 | `src/pages/MealDetail.tsx:107`, `src/pages/MealDetail.tsx:124`, `src/pages/settings/FragmentsSettings.tsx:57` |
| Tailwind | `divide-border/60` | 2 | `src/components/inventory/TransactionTable.tsx:26`, `src/components/missions/AreaMissionsView.tsx:181` |
| Tailwind | `fill-current` | 1 | `src/pages/Bosses.tsx:238` |
| Tailwind | `from-background` | 2 | `src/components/dashboard/CharacterCard.tsx:30`, `src/components/training/MuscleSelectorDialog.tsx:41` |
| Tailwind | `from-black` | 1 | `src/pages/Shop.tsx:90`, `src/pages/Shop.tsx:91`, `src/pages/Shop.tsx:103` |
| Tailwind | `from-card` | 2 | `src/components/training/ExerciseCard.tsx:48`, `src/pages/Training.tsx:235` |
| Tailwind | `from-card/95` | 1 | `src/components/layout/Sidebar.tsx:38` |
| Tailwind | `from-transparent` | 5 | `src/components/dashboard/CharacterCard.tsx:35`, `src/components/dashboard/CharacterCard.tsx:36`, `src/components/layout/BottomNav.tsx:30`, `src/components/layout/Sidebar.tsx:95`, `src/components/ui/HexagonRank.tsx:88`, `src/pages/Inventory.tsx:125`, `src/pages/Inventory.tsx:127` |
| Tailwind | `ring-border/60` | 1 | `src/pages/Achievements.tsx:87`, `src/pages/Achievements.tsx:93` |
| Tailwind | `ring-offset-background` | 7 | `src/components/ui/button.tsx:8`, `src/components/ui/dialog.tsx:45`, `src/components/ui/input.tsx:11`, `src/components/ui/select.tsx:20`, `src/components/ui/slider.tsx:18`, `src/components/ui/tabs.tsx:30`, `src/components/ui/tabs.tsx:45`, `src/components/ui/textarea.tsx:11` |
| Tailwind | `ring-offset-card` | 1 | `src/components/dashboard/StreakRewardScreen.tsx:216` |
| Tailwind | `text-background` | 1 | `src/components/training/MuscleSelectorDialog.tsx:85` |
| Tailwind | `text-black` | 2 | `src/components/ErrorBoundary.tsx:52`, `src/pages/Shop.tsx:93`, `src/pages/Shop.tsx:105`, `src/pages/Shop.tsx:144`, `src/pages/Shop.tsx:355`, `src/pages/Shop.tsx:392`, `src/pages/Shop.tsx:393`, `src/pages/Shop.tsx:468` |
| Tailwind | `text-current` | 1 | `src/components/ui/checkbox.tsx:19` |
| Tailwind | `text-foreground` | 38 | `src/components/achievements/GlobalAchievementPopup.tsx:114`, `src/components/achievements/GlobalAchievementPopup.tsx:168`, `src/components/bosses/BossQuizDialog.tsx:491`, `src/components/bosses/BossQuizDialog.tsx:501`, `src/components/bosses/BossQuizDialog.tsx:529`, `src/components/dashboard/CharacterCard.tsx:89`, `src/components/dashboard/DailyMissionRow.tsx:41`, `src/components/dashboard/EnergyCheckin.tsx:199`, `src/components/dashboard/EnergyCheckin.tsx:309`, `src/components/dashboard/EnergyHistoryCard.tsx:135`, `src/components/dashboard/EnergyHistoryCard.tsx:141`, `src/components/dashboard/EnergyHistoryCard.tsx:170`, `src/components/dashboard/EnergyHistoryCard.tsx:190`, `src/components/diet/FoodDialog.tsx:59`, `src/components/diet/FoodDialog.tsx:72`, `src/components/diet/FoodDialog.tsx:77`, `src/components/diet/WaterIntake.tsx:137`, `src/components/diet/WaterIntake.tsx:166`, `src/components/inventory/ResourceBag.tsx:56`, `src/components/inventory/ResourceBag.tsx:64`, `src/components/journal/JournalEntryDialog.tsx:74`, `src/components/journal/JournalEntryDialog.tsx:84`, `src/components/missions/AreaMissionsView.tsx:325`, `src/components/missions/CreateMissionDialog.tsx:232`, `src/components/missions/CreateMissionDialog.tsx:293`, `src/components/missions/CreateMissionDialog.tsx:346`, `src/components/missions/MissionHistoryCalendar.tsx:15`, `src/components/missions/MissionHistoryCalendar.tsx:107`, `src/components/training/ExerciseCard.tsx:61`, `src/components/training/MuscleSelectorDialog.tsx:48`, `src/components/training/MuscleSelectorDialog.tsx:52`, `src/components/training/MuscleSelectorDialog.tsx:111`, `src/components/training/MuscleSelectorDialog.tsx:130`, `src/components/training/WorkoutResultDialog.tsx:142`, `src/components/ui/input.tsx:11`, `src/components/ui/sonner.tsx:17`, `src/components/ui/tabs.tsx:30`, `src/components/ui/toast.tsx:30`, `src/index.css:258`, `src/index.css:434`, `src/pages/Achievements.tsx:173`, `src/pages/Achievements.tsx:244`, `src/pages/Achievements.tsx:291`, `src/pages/Achievements.tsx:322`, `src/pages/Achievements.tsx:326`, `src/pages/Agenda.tsx:179`, `src/pages/Agenda.tsx:190`, `src/pages/Agenda.tsx:208`, `src/pages/Agenda.tsx:213`, `src/pages/Agenda.tsx:218`, `src/pages/Agenda.tsx:257`, `src/pages/BossDetail.tsx:106`, `src/pages/BossDetail.tsx:367`, `src/pages/BossDetail.tsx:537`, `src/pages/BossDetail.tsx:538`, `src/pages/BossDetail.tsx:539`, `src/pages/BossDetail.tsx:559`, `src/pages/BossDetail.tsx:562`, `src/pages/BossDetail.tsx:580`, `src/pages/BossDetail.tsx:594`, `src/pages/BossDetail.tsx:618`, `src/pages/BossDetail.tsx:632`, `src/pages/Bosses.tsx:324`, `src/pages/Dashboard.tsx:137`, `src/pages/Dashboard.tsx:202`, `src/pages/Dashboard.tsx:509`, `src/pages/Diet.tsx:206`, `src/pages/Diet.tsx:264`, `src/pages/Diet.tsx:304`, `src/pages/Diet.tsx:334`, `src/pages/Diet.tsx:400`, `src/pages/Inventory.tsx:150`, `src/pages/Journal.tsx:108`, `src/pages/Journal.tsx:124`, `src/pages/Journal.tsx:241`, `src/pages/Journal.tsx:312`, `src/pages/MealDetail.tsx:76`, `src/pages/MealDetail.tsx:110`, `src/pages/MealDetail.tsx:137`, `src/pages/MealDetail.tsx:142`, `src/pages/Missions.tsx:164`, `src/pages/Ranking.tsx:128`, `src/pages/Ranking.tsx:157`, `src/pages/Ranking.tsx:217`, `src/pages/Ranking.tsx:243`, `src/pages/Ranking.tsx:287`, `src/pages/Resources.tsx:21`, `src/pages/settings/ProfileSettings.tsx:280`, `src/pages/settings/ProfileSettings.tsx:298`, `src/pages/settings/ProfileSettings.tsx:314`, `src/pages/settings/ProfileSettings.tsx:332`, `src/pages/Shop.tsx:154`, `src/pages/Shop.tsx:211`, `src/pages/Shop.tsx:365`, `src/pages/Shop.tsx:369`, `src/pages/Skills.tsx:233`, `src/pages/Training.tsx:143`, `src/pages/Training.tsx:244`, `src/pages/TrainingDay.tsx:515`, `src/pages/TrainingDay.tsx:742` |
| Tailwind | `text-foreground/80` | 4 | `src/components/dashboard/EnergyCheckin.tsx:333`, `src/components/dashboard/StreakRewardScreen.tsx:86`, `src/components/dashboard/StreakRewardScreen.tsx:354`, `src/pages/BossDetail.tsx:460`, `src/pages/Bosses.tsx:258` |
| Tailwind | `text-foreground/85` | 2 | `src/components/agenda/AddEventDialog.tsx:193`, `src/components/missions/CreateMissionDialog.tsx:209` |
| Tailwind | `text-foreground/90` | 7 | `src/components/bosses/BossQuizDialog.tsx:518`, `src/components/ui/LevelUpOverlay.tsx:185`, `src/pages/BossDetail.tsx:120`, `src/pages/BossDetail.tsx:576`, `src/pages/Bosses.tsx:96`, `src/pages/Journal.tsx:319`, `src/pages/Shop.tsx:347`, `src/pages/Shop.tsx:459`, `src/pages/TrainingDay.tsx:424` |
| Tailwind | `text-foreground/95` | 1 | `src/components/bosses/BossQuizDialog.tsx:436`, `src/components/bosses/BossQuizDialog.tsx:464`, `src/components/bosses/BossQuizDialog.tsx:508` |
| Tailwind | `text-muted-foreground` | 82 | `src/components/achievements/GlobalAchievementPopup.tsx:114`, `src/components/achievements/GlobalAchievementPopup.tsx:169`, `src/components/achievements/GlobalAchievementPopup.tsx:173`, `src/components/achievements/GlobalAchievementPopup.tsx:178`, `src/components/agenda/AddEventDialog.tsx:201`, `src/components/agenda/AddEventDialog.tsx:206`, `src/components/agenda/AddEventDialog.tsx:221`, `src/components/agenda/AddEventDialog.tsx:230`, `src/components/agenda/AddEventDialog.tsx:251`, `src/components/agenda/AddEventDialog.tsx:257`, `src/components/agenda/AddEventDialog.tsx:270`, `src/components/bosses/BossQuizDialog.tsx:397`, `src/components/bosses/BossQuizDialog.tsx:418`, `src/components/bosses/BossQuizDialog.tsx:439`, `src/components/bosses/BossQuizDialog.tsx:467`, `src/components/bosses/BossQuizDialog.tsx:492`, `src/components/bosses/BossQuizDialog.tsx:501`, `src/components/bosses/BossQuizDialog.tsx:529`, `src/components/dashboard/CharacterCard.tsx:112`, `src/components/dashboard/CharacterCard.tsx:131`, `src/components/dashboard/DailyMissionFilters.tsx:23`, `src/components/dashboard/DailyMissionFilters.tsx:25`, `src/components/dashboard/DailyMissionFilters.tsx:29`, `src/components/dashboard/DailyMissionFilters.tsx:33`, `src/components/dashboard/DailyMissionOrder.tsx:26`, `src/components/dashboard/DailyMissionOrder.tsx:35`, `src/components/dashboard/DailyMissionOrder.tsx:39`, `src/components/dashboard/DailyMissionRow.tsx:44`, `src/components/dashboard/EnergyCheckin.tsx:202`, `src/components/dashboard/EnergyCheckin.tsx:219`, `src/components/dashboard/EnergyCheckin.tsx:250`, `src/components/dashboard/EnergyCheckin.tsx:260`, `src/components/dashboard/EnergyCheckin.tsx:277`, `src/components/dashboard/EnergyCheckin.tsx:312`, `src/components/dashboard/EnergyCheckin.tsx:318`, `src/components/dashboard/EnergyHistoryCard.tsx:37`, `src/components/dashboard/EnergyHistoryCard.tsx:56`, `src/components/dashboard/EnergyHistoryCard.tsx:74`, `src/components/dashboard/EnergyHistoryCard.tsx:94`, `src/components/dashboard/EnergyHistoryCard.tsx:119`, `src/components/dashboard/EnergyHistoryCard.tsx:133`, `src/components/dashboard/EnergyHistoryCard.tsx:139`, `src/components/dashboard/EnergyHistoryCard.tsx:150`, `src/components/dashboard/EnergyHistoryCard.tsx:192`, `src/components/dashboard/StreakRewardScreen.tsx:90`, `src/components/dashboard/StreakRewardScreen.tsx:99`, `src/components/dashboard/StreakRewardScreen.tsx:182`, `src/components/dashboard/StreakRewardScreen.tsx:202`, `src/components/dashboard/StreakRewardScreen.tsx:269`, `src/components/dashboard/StreakRewardScreen.tsx:296`, `src/components/dashboard/StreakRewardScreen.tsx:308`, `src/components/dashboard/StreakRewardScreen.tsx:312`, `src/components/diet/DietPlanDialog.tsx:92`, `src/components/diet/DietPlanDialog.tsx:215`, `src/components/diet/DietPlanDialog.tsx:226`, `src/components/diet/DietPlanDialog.tsx:239`, `src/components/diet/DietPlanDialog.tsx:246`, `src/components/diet/DietPlanDialog.tsx:279`, `src/components/diet/DietPlanDialog.tsx:287`, `src/components/diet/DietPlanDialog.tsx:296`, `src/components/diet/DietPlanDialog.tsx:307`, `src/components/diet/DietPlanDialog.tsx:318`, `src/components/diet/DietPlanDialog.tsx:329`, `src/components/diet/FoodDialog.tsx:52`, `src/components/diet/FoodDialog.tsx:59`, `src/components/diet/FoodDialog.tsx:77`, `src/components/diet/FoodDialog.tsx:179`, `src/components/diet/FoodDialog.tsx:212`, `src/components/diet/MealDialog.tsx:48`, `src/components/diet/MealDialog.tsx:63`, `src/components/diet/MealDialog.tsx:70`, `src/components/diet/WaterIntake.tsx:44`, `src/components/diet/WaterIntake.tsx:57`, `src/components/diet/WaterIntake.tsx:107`, `src/components/diet/WaterIntake.tsx:120`, `src/components/diet/WaterIntake.tsx:139`, `src/components/diet/WaterIntake.tsx:153`, `src/components/diet/WaterIntake.tsx:167`, `src/components/diet/WaterIntake.tsx:168`, `src/components/inventory/AddTransactionDialog.tsx:222`, `src/components/inventory/ExpenseBreakdown.tsx:37`, `src/components/inventory/ExpenseBreakdown.tsx:40`, `src/components/inventory/ExpenseBreakdown.tsx:41`, `src/components/inventory/ExpenseBreakdown.tsx:43`, `src/components/inventory/ExpenseBreakdown.tsx:44`, `src/components/inventory/ExpenseBreakdown.tsx:54`, `src/components/inventory/ExpenseBreakdown.tsx:62`, `src/components/inventory/ResourceBag.tsx:56`, `src/components/inventory/ResourceBag.tsx:63`, `src/components/inventory/ResourceBag.tsx:65`, `src/components/inventory/ResourceBag.tsx:75`, `src/components/inventory/ResourceBag.tsx:101`, `src/components/inventory/ResourceBag.tsx:109`, `src/components/inventory/ResourceBag.tsx:121`, `src/components/inventory/TransactionTable.tsx:21`, `src/components/inventory/TransactionTable.tsx:22`, `src/components/inventory/TransactionTable.tsx:40`, `src/components/inventory/TransactionTable.tsx:48`, `src/components/inventory/TransactionTable.tsx:50`, `src/components/journal/JournalEntryDialog.tsx:106`, `src/components/layout/BottomNav.tsx:46`, `src/components/layout/BottomNav.tsx:53`, `src/components/layout/Sidebar.tsx:49`, `src/components/layout/Sidebar.tsx:74`, `src/components/layout/Sidebar.tsx:87`, `src/components/missions/AreaMissionsView.tsx:159`, `src/components/missions/AreaMissionsView.tsx:176`, `src/components/missions/AreaMissionsView.tsx:228`, `src/components/missions/AreaMissionsView.tsx:243`, `src/components/missions/AreaMissionsView.tsx:284`, `src/components/missions/AreaMissionsView.tsx:291`, `src/components/missions/AreaMissionsView.tsx:309`, `src/components/missions/AreaMissionsView.tsx:353`, `src/components/missions/CreateMissionDialog.tsx:64`, `src/components/missions/CreateMissionDialog.tsx:232`, `src/components/missions/CreateMissionDialog.tsx:238`, `src/components/missions/CreateMissionDialog.tsx:256`, `src/components/missions/CreateMissionDialog.tsx:278`, `src/components/missions/CreateMissionDialog.tsx:293`, `src/components/missions/CreateMissionDialog.tsx:306`, `src/components/missions/CreateMissionDialog.tsx:345`, `src/components/missions/MissionDailySteps.tsx:18`, `src/components/missions/MissionDailySteps.tsx:53`, `src/components/missions/MissionDailySteps.tsx:72`, `src/components/missions/MissionDailySteps.tsx:74`, `src/components/missions/MissionFilterBands.tsx:19`, `src/components/missions/MissionFilterBands.tsx:20`, `src/components/missions/MissionFilterBands.tsx:27`, `src/components/missions/MissionFilterBands.tsx:32`, `src/components/missions/MissionFilterBands.tsx:35`, `src/components/missions/MissionHistoryCalendar.tsx:64`, `src/components/missions/MissionHistoryCalendar.tsx:98`, `src/components/missions/MissionHistoryCalendar.tsx:106`, `src/components/missions/MissionLimitsInfo.tsx:15`, `src/components/missions/MissionListRow.tsx:22`, `src/components/ranking/RankingAvatar.tsx:11`, `src/components/settings/SettingsCard.tsx:44`, `src/components/settings/SettingsHeader.tsx:17`, `src/components/settings/SettingsHeader.tsx:30`, `src/components/skills/AddSkillDialog.tsx:65`, `src/components/skills/AddSkillDialog.tsx:67`, `src/components/skills/AddSkillDialog.tsx:76`, `src/components/theme/ThemeSelector.tsx:46`, `src/components/theme/ThemeSelector.tsx:61`, `src/components/training/AddExerciseDialog.tsx:43`, `src/components/training/AddExerciseDialog.tsx:67`, `src/components/training/AddExerciseDialog.tsx:116`, `src/components/training/ExerciseCard.tsx:70`, `src/components/training/ExerciseCard.tsx:76`, `src/components/training/ExerciseCard.tsx:92`, `src/components/training/ExerciseCard.tsx:127`, `src/components/training/ExerciseOrder.tsx:28`, `src/components/training/ExerciseOrder.tsx:36`, `src/components/training/ExerciseOrder.tsx:42`, `src/components/training/ExerciseOrder.tsx:104`, `src/components/training/MuscleSelectorDialog.tsx:52`, `src/components/training/MuscleSelectorDialog.tsx:111`, `src/components/training/MuscleSelectorDialog.tsx:124`, `src/components/training/TrainingPlanDialog.tsx:72`, `src/components/training/TrainingPlanDialog.tsx:96`, `src/components/training/TrainingPlanDialog.tsx:207`, `src/components/training/TrainingPlanDialog.tsx:217`, `src/components/training/TrainingPlanDialog.tsx:221`, `src/components/training/TrainingPlanDialog.tsx:252`, `src/components/training/TrainingPlanDialog.tsx:268`, `src/components/training/TrainingPlanDialog.tsx:280`, `src/components/training/WorkoutResultDialog.tsx:94`, `src/components/training/WorkoutResultDialog.tsx:107`, `src/components/training/WorkoutResultDialog.tsx:114`, `src/components/training/WorkoutResultDialog.tsx:124`, `src/components/training/WorkoutResultDialog.tsx:131`, `src/components/training/WorkoutResultDialog.tsx:145`, `src/components/ui/alert-dialog.tsx:68`, `src/components/ui/calendar.tsx:34`, `src/components/ui/calendar.tsx:43`, `src/components/ui/calendar.tsx:44`, `src/components/ui/dialog.tsx:45`, `src/components/ui/dialog.tsx:80`, `src/components/ui/input.tsx:11`, `src/components/ui/LevelUpOverlay.tsx:166`, `src/components/ui/LevelUpOverlay.tsx:167`, `src/components/ui/select.tsx:20`, `src/components/ui/sonner.tsx:18`, `src/components/ui/sonner.tsx:20`, `src/components/ui/tabs.tsx:15`, `src/components/ui/textarea.tsx:11`, `src/index.css:430`, `src/pages/Achievements.tsx:53`, `src/pages/Achievements.tsx:63`, `src/pages/Achievements.tsx:84`, `src/pages/Achievements.tsx:90`, `src/pages/Achievements.tsx:117`, `src/pages/Achievements.tsx:133`, `src/pages/Achievements.tsx:136`, `src/pages/Achievements.tsx:174`, `src/pages/Achievements.tsx:244`, `src/pages/Achievements.tsx:291`, `src/pages/Achievements.tsx:323`, `src/pages/Achievements.tsx:325`, `src/pages/Agenda.tsx:208`, `src/pages/Agenda.tsx:218`, `src/pages/Agenda.tsx:229`, `src/pages/Agenda.tsx:289`, `src/pages/Agenda.tsx:354`, `src/pages/Agenda.tsx:365`, `src/pages/Agenda.tsx:372`, `src/pages/Agenda.tsx:378`, `src/pages/BossDetail.tsx:49`, `src/pages/BossDetail.tsx:106`, `src/pages/BossDetail.tsx:165`, `src/pages/BossDetail.tsx:207`, `src/pages/BossDetail.tsx:212`, `src/pages/BossDetail.tsx:217`, `src/pages/BossDetail.tsx:222`, `src/pages/BossDetail.tsx:261`, `src/pages/BossDetail.tsx:266`, `src/pages/BossDetail.tsx:276`, `src/pages/BossDetail.tsx:281`, `src/pages/BossDetail.tsx:282`, `src/pages/BossDetail.tsx:337`, `src/pages/BossDetail.tsx:366`, `src/pages/BossDetail.tsx:422`, `src/pages/BossDetail.tsx:442`, `src/pages/BossDetail.tsx:470`, `src/pages/BossDetail.tsx:477`, `src/pages/BossDetail.tsx:490`, `src/pages/BossDetail.tsx:506`, `src/pages/BossDetail.tsx:536`, `src/pages/BossDetail.tsx:557`, `src/pages/BossDetail.tsx:594`, `src/pages/BossDetail.tsx:611`, `src/pages/BossDetail.tsx:632`, `src/pages/Bosses.tsx:70`, `src/pages/Bosses.tsx:100`, `src/pages/Bosses.tsx:113`, `src/pages/Bosses.tsx:120`, `src/pages/Bosses.tsx:177`, `src/pages/Bosses.tsx:210`, `src/pages/Bosses.tsx:254`, `src/pages/Bosses.tsx:257`, `src/pages/Bosses.tsx:262`, `src/pages/Bosses.tsx:296`, `src/pages/Bosses.tsx:317`, `src/pages/Bosses.tsx:325`, `src/pages/Dashboard.tsx:205`, `src/pages/Dashboard.tsx:215`, `src/pages/Dashboard.tsx:223`, `src/pages/Dashboard.tsx:231`, `src/pages/Dashboard.tsx:241`, `src/pages/Dashboard.tsx:260`, `src/pages/Dashboard.tsx:282`, `src/pages/Dashboard.tsx:330`, `src/pages/Dashboard.tsx:370`, `src/pages/Dashboard.tsx:371`, `src/pages/Dashboard.tsx:372`, `src/pages/Dashboard.tsx:394`, `src/pages/Dashboard.tsx:412`, `src/pages/Dashboard.tsx:457`, `src/pages/Dashboard.tsx:510`, `src/pages/Dashboard.tsx:517`, `src/pages/Diet.tsx:211`, `src/pages/Diet.tsx:222`, `src/pages/Diet.tsx:267`, `src/pages/Diet.tsx:351`, `src/pages/Diet.tsx:368`, `src/pages/Diet.tsx:403`, `src/pages/Diet.tsx:412`, `src/pages/ForgotPassword.tsx:41`, `src/pages/ForgotPassword.tsx:57`, `src/pages/Inventory.tsx:77`, `src/pages/Inventory.tsx:114`, `src/pages/Journal.tsx:108`, `src/pages/Journal.tsx:129`, `src/pages/Journal.tsx:139`, `src/pages/Journal.tsx:174`, `src/pages/Journal.tsx:193`, `src/pages/Journal.tsx:242`, `src/pages/Journal.tsx:256`, `src/pages/Journal.tsx:261`, `src/pages/Journal.tsx:267`, `src/pages/Journal.tsx:308`, `src/pages/Journal.tsx:315`, `src/pages/Journal.tsx:433`, `src/pages/MealDetail.tsx:27`, `src/pages/MealDetail.tsx:39`, `src/pages/MealDetail.tsx:80`, `src/pages/MealDetail.tsx:85`, `src/pages/MealDetail.tsx:111`, `src/pages/MealDetail.tsx:121`, `src/pages/MealDetail.tsx:138`, `src/pages/MealDetail.tsx:145`, `src/pages/MissionDetail.tsx:62`, `src/pages/MissionDetail.tsx:73`, `src/pages/MissionDetail.tsx:80`, `src/pages/MissionDetail.tsx:86`, `src/pages/MissionDetail.tsx:90`, `src/pages/MissionDetail.tsx:94`, `src/pages/MissionDetail.tsx:98`, `src/pages/Missions.tsx:120`, `src/pages/Missions.tsx:132`, `src/pages/Missions.tsx:159`, `src/pages/Missions.tsx:165`, `src/pages/Missions.tsx:201`, `src/pages/Missions.tsx:205`, `src/pages/Missions.tsx:218`, `src/pages/NotFound.tsx:15`, `src/pages/Profile.tsx:80`, `src/pages/Profile.tsx:115`, `src/pages/Profile.tsx:126`, `src/pages/Profile.tsx:147`, `src/pages/Profile.tsx:160`, `src/pages/Ranking.tsx:44`, `src/pages/Ranking.tsx:74`, `src/pages/Ranking.tsx:128`, `src/pages/Ranking.tsx:160`, `src/pages/Ranking.tsx:174`, `src/pages/Ranking.tsx:228`, `src/pages/Ranking.tsx:290`, `src/pages/ResetPassword.tsx:57`, `src/pages/ResetPassword.tsx:67`, `src/pages/Resources.tsx:23`, `src/pages/Resources.tsx:34`, `src/pages/settings/AccountSettings.tsx:72`, `src/pages/settings/AccountSettings.tsx:78`, `src/pages/settings/AccountSettings.tsx:84`, `src/pages/settings/AccountSettings.tsx:91`, `src/pages/settings/AccountSettings.tsx:103`, `src/pages/settings/AccountSettings.tsx:115`, `src/pages/settings/FragmentsSettings.tsx:26`, `src/pages/settings/FragmentsSettings.tsx:55`, `src/pages/settings/FragmentsSettings.tsx:62`, `src/pages/settings/GameplaySettings.tsx:93`, `src/pages/settings/IntegrationsSettings.tsx:44`, `src/pages/settings/LegalSettings.tsx:13`, `src/pages/settings/LegalSettings.tsx:32`, `src/pages/settings/ProfileSettings.tsx:191`, `src/pages/settings/ProfileSettings.tsx:197`, `src/pages/settings/ProfileSettings.tsx:209`, `src/pages/settings/ProfileSettings.tsx:225`, `src/pages/settings/ProfileSettings.tsx:242`, `src/pages/settings/ProfileSettings.tsx:250`, `src/pages/settings/ProfileSettings.tsx:254`, `src/pages/settings/ProfileSettings.tsx:272`, `src/pages/settings/ProfileSettings.tsx:280`, `src/pages/settings/ProfileSettings.tsx:298`, `src/pages/settings/ProfileSettings.tsx:306`, `src/pages/settings/ProfileSettings.tsx:314`, `src/pages/settings/ProfileSettings.tsx:332`, `src/pages/settings/SettingsHub.tsx:43`, `src/pages/settings/SettingsHub.tsx:70`, `src/pages/settings/StatisticsSettings.tsx:16`, `src/pages/settings/SupportSettings.tsx:30`, `src/pages/Shop.tsx:146`, `src/pages/Shop.tsx:237`, `src/pages/Shop.tsx:336`, `src/pages/Shop.tsx:350`, `src/pages/Shop.tsx:368`, `src/pages/Shop.tsx:376`, `src/pages/Shop.tsx:382`, `src/pages/Shop.tsx:426`, `src/pages/Shop.tsx:462`, `src/pages/Skills.tsx:112`, `src/pages/Skills.tsx:162`, `src/pages/Skills.tsx:234`, `src/pages/Skills.tsx:255`, `src/pages/Skills.tsx:309`, `src/pages/Skills.tsx:331`, `src/pages/Training.tsx:99`, `src/pages/Training.tsx:110`, `src/pages/Training.tsx:196`, `src/pages/Training.tsx:216`, `src/pages/Training.tsx:252`, `src/pages/Training.tsx:289`, `src/pages/TrainingDay.tsx:375`, `src/pages/TrainingDay.tsx:387`, `src/pages/TrainingDay.tsx:398`, `src/pages/TrainingDay.tsx:411`, `src/pages/TrainingDay.tsx:435`, `src/pages/TrainingDay.tsx:495`, `src/pages/TrainingDay.tsx:520`, `src/pages/TrainingDay.tsx:616`, `src/pages/TrainingDay.tsx:637`, `src/pages/TrainingDay.tsx:658`, `src/pages/TrainingDay.tsx:718`, `src/pages/TrainingDay.tsx:733`, `src/pages/TrainingDay.tsx:769`, `src/types/agenda.ts:91`, `src/types/boss.ts:62`, `src/types/finance.ts:54`, `src/types/finance.ts:69` |
| Tailwind | `text-muted-foreground/40` | 4 | `src/components/dashboard/StreakRewardScreen.tsx:215`, `src/pages/Agenda.tsx:257`, `src/pages/BossDetail.tsx:338`, `src/pages/Training.tsx:215` |
| Tailwind | `text-muted-foreground/50` | 4 | `src/components/missions/AreaMissionsView.tsx:290`, `src/pages/Bosses.tsx:294`, `src/pages/Diet.tsx:367`, `src/pages/TrainingDay.tsx:636` |
| Tailwind | `text-muted-foreground/55` | 1 | `src/pages/BossDetail.tsx:346` |
| Tailwind | `text-muted-foreground/60` | 5 | `src/components/missions/AreaMissionsView.tsx:242`, `src/pages/BossDetail.tsx:294`, `src/pages/Diet.tsx:308`, `src/pages/Journal.tsx:192`, `src/pages/TrainingDay.tsx:508` |
| Tailwind | `text-muted-foreground/65` | 1 | `src/components/missions/MissionHistoryCalendar.tsx:16` |
| Tailwind | `text-muted-foreground/70` | 1 | `src/pages/Diet.tsx:271`, `src/pages/Diet.tsx:371` |
| Tailwind | `text-muted-foreground/80` | 4 | `src/components/training/MuscleSelectorDialog.tsx:130`, `src/pages/Diet.tsx:309`, `src/pages/Training.tsx:219`, `src/pages/TrainingDay.tsx:514`, `src/pages/TrainingDay.tsx:523`, `src/pages/TrainingDay.tsx:640` |
| Tailwind | `text-muted-foreground/90` | 1 | `src/pages/Shop.tsx:157` |
| Tailwind | `text-popover-foreground` | 3 | `src/components/ui/popover.tsx:20`, `src/components/ui/select.tsx:69`, `src/components/ui/tooltip.tsx:20` |
| Tailwind | `text-secondary-foreground` | 1 | `src/components/ui/button.tsx:15` |
| Tailwind | `text-transparent` | 1 | `src/pages/BossDetail.tsx:116`, `src/pages/BossDetail.tsx:456` |
| Tailwind | `text-white` | 13 | `src/components/auth/SetPassword.tsx:86`, `src/components/auth/SetPassword.tsx:107`, `src/components/auth/SetPassword.tsx:129`, `src/components/ErrorBoundary.tsx:37`, `src/components/inventory/AddTransactionDialog.tsx:268`, `src/components/inventory/AddTransactionDialog.tsx:270`, `src/components/inventory/AddTransactionDialog.tsx:271`, `src/components/inventory/AddTransactionDialog.tsx:295`, `src/components/inventory/AddTransactionDialog.tsx:297`, `src/components/inventory/AddTransactionDialog.tsx:298`, `src/components/onboarding/OnboardingWizard.tsx:362`, `src/components/onboarding/OnboardingWizard.tsx:411`, `src/components/onboarding/OnboardingWizard.tsx:436`, `src/components/onboarding/OnboardingWizard.tsx:450`, `src/components/onboarding/OnboardingWizard.tsx:535`, `src/components/onboarding/OnboardingWizard.tsx:571`, `src/components/onboarding/OnboardingWizard.tsx:601`, `src/components/onboarding/OnboardingWizard.tsx:618`, `src/components/onboarding/OnboardingWizard.tsx:671`, `src/components/onboarding/OnboardingWizard.tsx:698`, `src/components/onboarding/OnboardingWizard.tsx:746`, `src/components/onboarding/OnboardingWizard.tsx:768`, `src/components/onboarding/OnboardingWizard.tsx:833`, `src/components/onboarding/OnboardingWizard.tsx:852`, `src/components/onboarding/OnboardingWizard.tsx:952`, `src/components/onboarding/OnboardingWizard.tsx:967`, `src/components/onboarding/OnboardingWizard.tsx:1012`, `src/components/onboarding/OnboardingWizard.tsx:1170`, `src/components/onboarding/OnboardingWizard.tsx:1192`, `src/components/onboarding/OnboardingWizard.tsx:1209`, `src/pages/BossDetail.tsx:625`, `src/pages/BossDetail.tsx:656`, `src/pages/Bosses.tsx:360`, `src/pages/InactiveSubscription.tsx:36`, `src/pages/Journal.tsx:367`, `src/pages/Landing.tsx:91`, `src/pages/Landing.tsx:121`, `src/pages/Landing.tsx:139`, `src/pages/Landing.tsx:153`, `src/pages/Landing.tsx:162`, `src/pages/Landing.tsx:189`, `src/pages/Landing.tsx:234`, `src/pages/Privacy.tsx:67`, `src/pages/Privacy.tsx:95`, `src/pages/Privacy.tsx:111`, `src/pages/Privacy.tsx:125`, `src/pages/settings/AccountSettings.tsx:79`, `src/pages/Terms.tsx:15`, `src/pages/Terms.tsx:43`, `src/pages/Terms.tsx:64`, `src/pages/Training.tsx:272` |
| Tailwind | `to-background/95` | 1 | `src/components/layout/Sidebar.tsx:38` |
| Tailwind | `to-card/60` | 1 | `src/components/inventory/ResourceBag.tsx:60` |
| Tailwind | `to-secondary/30` | 2 | `src/components/training/ExerciseCard.tsx:48`, `src/pages/Training.tsx:235` |
| Tailwind | `to-transparent` | 5 | `src/components/dashboard/CharacterCard.tsx:30`, `src/components/dashboard/CharacterCard.tsx:31`, `src/components/dashboard/CharacterCard.tsx:35`, `src/components/dashboard/CharacterCard.tsx:36`, `src/components/dashboard/CharacterCard.tsx:73`, `src/components/layout/BottomNav.tsx:30`, `src/components/layout/Sidebar.tsx:95`, `src/components/onboarding/OnboardingWizard.tsx:1302`, `src/pages/Inventory.tsx:125`, `src/pages/Inventory.tsx:127` |
| Tailwind | `to-white/10` | 1 | `src/components/ui/HexagonRank.tsx:88` |
| Tailwind | `via-background` | 1 | `src/components/training/MuscleSelectorDialog.tsx:41` |
| Tailwind | `via-border` | 1 | `src/pages/Inventory.tsx:125`, `src/pages/Inventory.tsx:127` |
| Tailwind | `via-transparent` | 3 | `src/components/dashboard/CharacterCard.tsx:73`, `src/components/training/AddExerciseDialog.tsx:106`, `src/components/training/TrainingPlanDialog.tsx:193` |
| Tailwind | `via-white/5` | 1 | `src/components/ui/HexagonRank.tsx:88` |

## Outros · patente

| Formato | Cor ou classe | Arquivos | Ocorrências |
| --- | --- | --- | --- |
| HSL de variável | `0 0% 40%` | 1 | `src/index.css:54` |
| HSL de variável | `0 80% 55%` | 1 | `src/index.css:61`, `src/index.css:108` |
| HSL de variável | `140 50% 40%` | 1 | `src/index.css:56` |
| HSL de variável | `145 70% 50%` | 1 | `src/index.css:170` |
| HSL de variável | `210 100% 55%` | 1 | `src/index.css:233` |
| HSL de variável | `210 70% 50%` | 1 | `src/index.css:57` |
| HSL de variável | `220 15% 55%` | 1 | `src/index.css:201` |
| HSL de variável | `270 70% 60%` | 1 | `src/index.css:139` |
| HSL de variável | `280 60% 55%` | 1 | `src/index.css:58` |
| HSL de variável | `330 80% 55%` | 1 | `src/index.css:60` |
| HSL de variável | `35 50% 45%` | 1 | `src/index.css:55` |
| HSL de variável | `38 95% 55%` | 1 | `src/index.css:59` |
| HSL(A) | `hsl(0 0% 20%)` | 1 | `src/index.css:370` |
| HSL(A) | `hsl(0 0% 30%)` | 1 | `src/index.css:370` |
| HSL(A) | `hsl(0 0% 60%)` | 1 | `src/index.css:371` |
| HSL(A) | `hsl(0 70% 30%)` | 1 | `src/index.css:403` |
| HSL(A) | `hsl(0 70% 40%)` | 1 | `src/index.css:403` |
| HSL(A) | `hsl(0 80% 55% / 0.6)` | 1 | `src/index.css:405` |
| HSL(A) | `hsl(0 90% 75%)` | 1 | `src/index.css:404` |
| HSL(A) | `hsl(140 40% 20%)` | 1 | `src/index.css:379` |
| HSL(A) | `hsl(140 40% 30%)` | 1 | `src/index.css:379` |
| HSL(A) | `hsl(140 60% 60%)` | 1 | `src/index.css:380` |
| HSL(A) | `hsl(210 60% 25%)` | 1 | `src/index.css:383` |
| HSL(A) | `hsl(210 60% 35%)` | 1 | `src/index.css:383` |
| HSL(A) | `hsl(210 70% 50% / 0.4)` | 1 | `src/index.css:385` |
| HSL(A) | `hsl(210 80% 70%)` | 1 | `src/index.css:384` |
| HSL(A) | `hsl(280 50% 25%)` | 1 | `src/index.css:388` |
| HSL(A) | `hsl(280 50% 35%)` | 1 | `src/index.css:388` |
| HSL(A) | `hsl(280 60% 55% / 0.4)` | 1 | `src/index.css:390` |
| HSL(A) | `hsl(280 70% 70%)` | 1 | `src/index.css:389` |
| HSL(A) | `hsl(330 70% 25%)` | 1 | `src/index.css:398` |
| HSL(A) | `hsl(330 70% 35%)` | 1 | `src/index.css:398` |
| HSL(A) | `hsl(330 80% 55% / 0.5)` | 1 | `src/index.css:400` |
| HSL(A) | `hsl(330 90% 75%)` | 1 | `src/index.css:399` |
| HSL(A) | `hsl(35 40% 25%)` | 1 | `src/index.css:374` |
| HSL(A) | `hsl(35 40% 35%)` | 1 | `src/index.css:374` |
| HSL(A) | `hsl(35 50% 45%)` | 1 | `src/index.css:376` |
| HSL(A) | `hsl(35 60% 65%)` | 1 | `src/index.css:375` |
| HSL(A) | `hsl(var(--rank-a))` | 1 | `config/tailwind.config.ts:76` |
| HSL(A) | `hsl(var(--rank-b))` | 1 | `config/tailwind.config.ts:75` |
| HSL(A) | `hsl(var(--rank-c))` | 1 | `config/tailwind.config.ts:74` |
| HSL(A) | `hsl(var(--rank-d))` | 1 | `config/tailwind.config.ts:73` |
| HSL(A) | `hsl(var(--rank-e))` | 1 | `config/tailwind.config.ts:72` |
| HSL(A) | `hsl(var(--rank-s))` | 1 | `config/tailwind.config.ts:77` |
| HSL(A) | `hsl(var(--rank-ss))` | 1 | `config/tailwind.config.ts:78` |
| HSL(A) | `hsl(var(--rank-sss))` | 1 | `config/tailwind.config.ts:79` |

## Outros · energia/XP

| Formato | Cor ou classe | Arquivos | Ocorrências |
| --- | --- | --- | --- |
| HSL de variável | `0 80% 55%` | 1 | `src/index.css:105` |
| HSL de variável | `0 80% 65%` | 1 | `src/index.css:106` |
| HSL de variável | `145 70% 45%` | 1 | `src/index.css:167` |
| HSL de variável | `145 70% 60%` | 1 | `src/index.css:168` |
| HSL de variável | `195 100% 65%` | 1 | `src/index.css:231` |
| HSL de variável | `210 100% 55%` | 1 | `src/index.css:230` |
| HSL de variável | `220 15% 55%` | 1 | `src/index.css:198` |
| HSL de variável | `220 15% 65%` | 1 | `src/index.css:199` |
| HSL de variável | `270 70% 60%` | 1 | `src/index.css:136` |
| HSL de variável | `270 70% 70%` | 1 | `src/index.css:137` |
| HSL de variável | `30 100% 55%` | 1 | `src/index.css:51` |
| HSL de variável | `38 95% 55%` | 1 | `src/index.css:49` |
| HSL de variável | `42 100% 65%` | 1 | `src/index.css:50` |
| HSL(A) | `hsl(var(--energy))` | 1 | `config/tailwind.config.ts:81` |
| HSL(A) | `hsl(var(--xp-glow))` | 1 | `config/tailwind.config.ts:82` |

## Outros · contextual

| Formato | Cor ou classe | Arquivos | Ocorrências |
| --- | --- | --- | --- |
| Hex | `#000` | 1 | `src/components/onboarding/OnboardingWizard.tsx:648`, `src/components/onboarding/OnboardingWizard.tsx:650`, `src/components/onboarding/OnboardingWizard.tsx:724`, `src/components/onboarding/OnboardingWizard.tsx:726`, `src/components/onboarding/OnboardingWizard.tsx:924`, `src/components/onboarding/OnboardingWizard.tsx:926`, `src/components/onboarding/OnboardingWizard.tsx:1115`, `src/components/onboarding/OnboardingWizard.tsx:1117` |
| Hex | `#02030a` | 1 | `src/components/onboarding/OnboardingWizard.tsx:311` |
| Hex | `#050505` | 5 | `public/privacy/index.html:10`, `public/terms/index.html:10`, `src/pages/Landing.tsx:91`, `src/pages/Privacy.tsx:67`, `src/pages/Terms.tsx:15` |
| Hex | `#05080f` | 2 | `src/components/dashboard/SkillsRadar.tsx:149`, `src/components/onboarding/OnboardingWizard.tsx:1286`, `src/components/onboarding/OnboardingWizard.tsx:1302` |
| Hex | `#050b14` | 3 | `src/pages/Bosses.tsx:85`, `src/pages/Dashboard.tsx:187`, `src/pages/Training.tsx:128` |
| Hex | `#060b1a` | 1 | `src/components/onboarding/OnboardingWizard.tsx:311` |
| Hex | `#080808` | 1 | `src/pages/Landing.tsx:147`, `src/pages/Landing.tsx:187` |
| Hex | `#0a0a0a` | 2 | `src/components/training/WorkoutResultDialog.tsx:42`, `src/components/training/WorkoutResultDialog.tsx:155`, `src/pages/Shop.tsx:116`, `src/pages/Shop.tsx:208`, `src/pages/Shop.tsx:217`, `src/pages/Shop.tsx:327`, `src/pages/Shop.tsx:419` |
| Hex | `#0a0f1e` | 1 | `src/components/onboarding/OnboardingWizard.tsx:1286` |
| Hex | `#0a1428` | 1 | `src/components/onboarding/OnboardingWizard.tsx:1286` |
| Hex | `#0b0b0b` | 4 | `public/privacy/index.html:11`, `src/pages/Landing.tsx:232`, `src/pages/Privacy.tsx:124`, `src/pages/Terms.tsx:63` |
| Hex | `#0c1830` | 6 | `src/components/auth/ProtectedRoute.tsx:15`, `src/components/auth/SetPassword.tsx:65`, `src/components/ErrorBoundary.tsx:31`, `src/components/onboarding/OnboardingWizard.tsx:311`, `src/pages/InactiveSubscription.tsx:7`, `src/pages/Index.tsx:71` |
| Hex | `#0f172a` | 2 | `index.html:6`, `vite.config.ts:71`, `vite.config.ts:72` |
| Hex | `#1a1208` | 7 | `public/privacy/index.html:71`, `public/terms/index.html:56`, `src/components/auth/SetPassword.tsx:144`, `src/components/onboarding/OnboardingWizard.tsx:370`, `src/components/onboarding/OnboardingWizard.tsx:477`, `src/components/onboarding/OnboardingWizard.tsx:555`, `src/components/onboarding/OnboardingWizard.tsx:610`, `src/components/onboarding/OnboardingWizard.tsx:690`, `src/components/onboarding/OnboardingWizard.tsx:844`, `src/components/onboarding/OnboardingWizard.tsx:880`, `src/components/onboarding/OnboardingWizard.tsx:1004`, `src/components/onboarding/OnboardingWizard.tsx:1200`, `src/pages/Landing.tsx:109`, `src/pages/Landing.tsx:132`, `src/pages/Landing.tsx:197`, `src/pages/Privacy.tsx:78`, `src/pages/Terms.tsx:26` |
| Hex | `#22c55e` | 1 | `src/pages/Skills.tsx:75` |
| Hex | `#22d3ee` | 4 | `src/components/dashboard/SkillsRadar.tsx:111`, `src/components/dashboard/SkillsRadar.tsx:127`, `src/components/inventory/ExpenseBreakdown.tsx:7`, `src/pages/Dashboard.tsx:176`, `src/pages/Skills.tsx:190` |
| Hex | `#34d399` | 1 | `src/components/inventory/ExpenseBreakdown.tsx:7` |
| Hex | `#38bdf8` | 1 | `src/pages/Inventory.tsx:50` |
| Hex | `#3b82f6` | 1 | `src/pages/Skills.tsx:45` |
| Hex | `#4ade80` | 1 | `src/components/inventory/ExpenseBreakdown.tsx:15` |
| Hex | `#60a5fa` | 1 | `src/components/inventory/ExpenseBreakdown.tsx:7` |
| Hex | `#666` | 1 | `public/placeholder.svg:1` |
| Hex | `#818cf8` | 1 | `src/components/inventory/ExpenseBreakdown.tsx:7` |
| Hex | `#94a3b8` | 3 | `public/privacy/index.html:14`, `public/terms/index.html:41`, `public/terms/index.html:90`, `src/components/inventory/ExpenseBreakdown.tsx:7` |
| Hex | `#a855f7` | 1 | `src/pages/Skills.tsx:55` |
| Hex | `#c084fc` | 1 | `src/components/inventory/ExpenseBreakdown.tsx:7` |
| Hex | `#c9c9c9` | 1 | `public/placeholder.svg:1` |
| Hex | `#cbd5e1` | 1 | `public/terms/index.html:86` |
| Hex | `#eaeaea` | 1 | `public/placeholder.svg:1` |
| Hex | `#eca634` | 1 | `src/components/inventory/AddTransactionDialog.tsx:45` |
| Hex | `#f472b6` | 1 | `src/components/inventory/ExpenseBreakdown.tsx:7` |
| Hex | `#f59e0b` | 5 | `src/pages/Bosses.tsx:65`, `src/pages/Bosses.tsx:66`, `src/pages/Inventory.tsx:64`, `src/pages/Inventory.tsx:69`, `src/pages/Missions.tsx:107`, `src/pages/Missions.tsx:112`, `src/pages/Ranking.tsx:61`, `src/pages/Ranking.tsx:66`, `src/pages/Skills.tsx:85`, `src/pages/Skills.tsx:149`, `src/pages/Skills.tsx:154`, `src/pages/Skills.tsx:207` |
| Hex | `#f87171` | 1 | `src/components/inventory/ExpenseBreakdown.tsx:16` |
| Hex | `#f8fafc` | 2 | `public/privacy/index.html:12`, `public/terms/index.html:11`, `public/terms/index.html:105` |
| Hex | `#facc15` | 2 | `src/components/inventory/ExpenseBreakdown.tsx:7`, `src/pages/Skills.tsx:65` |
| Hex | `#fafafa` | 1 | `public/placeholder.svg:1` |
| Hex | `#fb7185` | 1 | `src/components/inventory/ExpenseBreakdown.tsx:7` |
| Hex | `#fb923c` | 1 | `src/components/inventory/ExpenseBreakdown.tsx:7` |
| Hex | `#fbbf24` | 2 | `public/privacy/index.html:15`, `public/terms/index.html:17`, `public/terms/index.html:46`, `public/terms/index.html:54`, `public/terms/index.html:78` |
| Hex | `#fcd34d` | 5 | `src/pages/Bosses.tsx:66`, `src/pages/Inventory.tsx:69`, `src/pages/Missions.tsx:112`, `src/pages/Ranking.tsx:66`, `src/pages/Skills.tsx:154` |
| Hex | `#fff` | 2 | `public/placeholder.svg:1`, `src/index.css:300`, `src/index.css:301`, `src/index.css:523`, `src/index.css:524` |
| HSL(A) | `hsl(${cfg.hex} / 0.05)` | 1 | `src/components/missions/AreaMissionsView.tsx:202` |
| HSL(A) | `hsl(${cfg.hex} / 0.10)` | 1 | `src/components/missions/AreaMissionsView.tsx:230` |
| HSL(A) | `hsl(${cfg.hex} / 0.35)` | 1 | `src/components/missions/AreaMissionsView.tsx:171` |
| HSL(A) | `hsl(${cfg.hex} / 0.55)` | 1 | `src/components/missions/AreaMissionsView.tsx:167` |
| HSL(A) | `hsl(0 0% 0% / 0.4)` | 1 | `src/index.css:209` |
| HSL(A) | `hsl(0 0% 0% / 0.6)` | 1 | `src/index.css:116`, `src/index.css:147`, `src/index.css:178`, `src/index.css:241` |
| HSL(A) | `hsl(0 0% 15%)` | 1 | `src/pages/Diet.tsx:186` |
| HSL(A) | `hsl(0 70% 60% / 0.5)` | 1 | `src/pages/Dashboard.tsx:417` |
| HSL(A) | `hsl(0 80% 55% / 0.1)` | 1 | `src/index.css:116` |
| HSL(A) | `hsl(0 80% 55% / 0.5)` | 1 | `src/index.css:411` |
| HSL(A) | `hsl(0 80% 55% / 0.6)` | 1 | `src/index.css:410` |
| HSL(A) | `hsl(0 80% 55% / 0.9)` | 1 | `src/index.css:411` |
| HSL(A) | `hsl(0, 70%, 50%)` | 1 | `src/components/dashboard/EnergyCheckin.tsx:80`, `src/components/dashboard/EnergyCheckin.tsx:244` |
| HSL(A) | `hsl(0, 90%, 60%)` | 1 | `src/components/dashboard/StreakRewardScreen.tsx:19` |
| HSL(A) | `hsl(120, 60%, 45%)` | 1 | `src/components/dashboard/EnergyCheckin.tsx:85` |
| HSL(A) | `hsl(140 70% 50%)` | 1 | `src/pages/Diet.tsx:29` |
| HSL(A) | `hsl(140_90%_55%/0.05)` | 1 | `src/pages/TrainingDay.tsx:419` |
| HSL(A) | `hsl(140_90%_55%/0.5)` | 1 | `src/pages/TrainingDay.tsx:419` |
| HSL(A) | `hsl(140_90%_55%/0.7)` | 1 | `src/components/training/MuscleSelectorDialog.tsx:74` |
| HSL(A) | `hsl(140, 70%, 45%)` | 1 | `src/components/dashboard/EnergyCheckin.tsx:86`, `src/components/dashboard/EnergyCheckin.tsx:244` |
| HSL(A) | `hsl(145 70% 45% / 0.1)` | 1 | `src/index.css:178` |
| HSL(A) | `hsl(15, 100%, 60%)` | 1 | `src/components/dashboard/StreakRewardScreen.tsx:19` |
| HSL(A) | `hsl(15, 80%, 50%)` | 1 | `src/components/dashboard/EnergyCheckin.tsx:81` |
| HSL(A) | `hsl(195 100% 50% / 0.18)` | 1 | `src/pages/Dashboard.tsx:168` |
| HSL(A) | `hsl(195 100% 50% / 0.3)` | 1 | `config/tailwind.config.ts:99` |
| HSL(A) | `hsl(195 100% 50% / 0.7)` | 1 | `config/tailwind.config.ts:100` |
| HSL(A) | `hsl(20, 95%, 58%)` | 1 | `src/components/dashboard/StreakRewardScreen.tsx:21` |
| HSL(A) | `hsl(210 100% 55% / 0.1)` | 1 | `src/index.css:241` |
| HSL(A) | `hsl(210 90% 60%)` | 1 | `src/pages/Diet.tsx:28` |
| HSL(A) | `hsl(220 25% 15%)` | 1 | `src/index.css:353` |
| HSL(A) | `hsl(220 30% 8%)` | 1 | `src/index.css:353` |
| HSL(A) | `hsl(220_30%_3%)` | 1 | `src/components/training/MuscleSelectorDialog.tsx:41` |
| HSL(A) | `hsl(220_30%_6%)` | 1 | `src/components/training/MuscleSelectorDialog.tsx:72` |
| HSL(A) | `hsl(220, 20%, 4%)` | 1 | `src/components/dashboard/EnergyCheckin.tsx:225` |
| HSL(A) | `hsl(270 70% 60% / 0.1)` | 1 | `src/index.css:147` |
| HSL(A) | `hsl(280 70% 62%)` | 1 | `src/pages/Diet.tsx:30` |
| HSL(A) | `hsl(280, 100%, 70%)` | 1 | `src/components/dashboard/StreakRewardScreen.tsx:17` |
| HSL(A) | `hsl(280, 90%, 65%)` | 1 | `src/components/dashboard/StreakRewardScreen.tsx:17` |
| HSL(A) | `hsl(30 100% 50% / 0.5)` | 1 | `src/components/dashboard/CharacterCard.tsx:145` |
| HSL(A) | `hsl(30 100% 50%)` | 1 | `src/components/dashboard/CharacterCard.tsx:144` |
| HSL(A) | `hsl(30, 95%, 58%)` | 1 | `src/components/dashboard/StreakRewardScreen.tsx:23` |
| HSL(A) | `hsl(35, 100%, 60%)` | 1 | `src/components/dashboard/StreakRewardScreen.tsx:21` |
| HSL(A) | `hsl(35, 90%, 60%)` | 1 | `src/components/dashboard/StreakRewardScreen.tsx:26` |
| HSL(A) | `hsl(40, 90%, 50%)` | 1 | `src/components/dashboard/EnergyCheckin.tsx:82`, `src/components/dashboard/EnergyCheckin.tsx:244` |
| HSL(A) | `hsl(40, 95%, 60%)` | 1 | `src/components/dashboard/StreakRewardScreen.tsx:25` |
| HSL(A) | `hsl(45 100% 55%)` | 1 | `src/components/dashboard/CharacterCard.tsx:144` |
| HSL(A) | `hsl(45, 100%, 60%)` | 1 | `src/components/dashboard/StreakRewardScreen.tsx:23` |
| HSL(A) | `hsl(45, 100%, 65%)` | 1 | `src/components/dashboard/StreakRewardScreen.tsx:26` |
| HSL(A) | `hsl(50 100% 60%)` | 1 | `src/components/ui/LevelUpOverlay.tsx:21` |
| HSL(A) | `hsl(50, 100%, 65%)` | 1 | `src/components/dashboard/StreakRewardScreen.tsx:25` |
| HSL(A) | `hsl(50, 90%, 50%)` | 1 | `src/components/dashboard/EnergyCheckin.tsx:83` |
| HSL(A) | `hsl(80, 70%, 45%)` | 1 | `src/components/dashboard/EnergyCheckin.tsx:84` |
| HSL(A) | `hsl(var(--${attr.type}))` | 1 | `src/pages/Profile.tsx:156` |
| RGB(A) | `rgb(245 158 11 / 0.6)` | 1 | `src/components/onboarding/OnboardingWizard.tsx:792` |
| RGB(A) | `rgba(0,0,0,0.55)` | 1 | `src/components/onboarding/OnboardingWizard.tsx:724`, `src/components/onboarding/OnboardingWizard.tsx:726`, `src/components/onboarding/OnboardingWizard.tsx:924`, `src/components/onboarding/OnboardingWizard.tsx:926`, `src/components/onboarding/OnboardingWizard.tsx:1115`, `src/components/onboarding/OnboardingWizard.tsx:1117` |
| RGB(A) | `rgba(0,0,0,0.6)` | 1 | `src/components/onboarding/OnboardingWizard.tsx:648`, `src/components/onboarding/OnboardingWizard.tsx:650` |
| RGB(A) | `rgba(148,163,184,0.18)` | 1 | `src/components/dashboard/SkillsRadar.tsx:105` |
| RGB(A) | `rgba(148,163,184,0.25)` | 1 | `src/components/dashboard/SkillsRadar.tsx:98` |
| RGB(A) | `rgba(168,85,247,0.10)` | 1 | `src/pages/Skills.tsx:57` |
| RGB(A) | `rgba(168,85,247,0.30)` | 1 | `src/pages/Skills.tsx:58` |
| RGB(A) | `rgba(168,85,247,0.35)` | 1 | `src/pages/Skills.tsx:56` |
| RGB(A) | `rgba(245, 158, 11, 0.14)` | 1 | `public/privacy/index.html:25` |
| RGB(A) | `rgba(245,158,11,0.05)` | 1 | `src/pages/Skills.tsx:176` |
| RGB(A) | `rgba(245,158,11,0.06)` | 1 | `src/pages/Skills.tsx:175` |
| RGB(A) | `rgba(245,158,11,0.08)` | 1 | `src/pages/Bosses.tsx:76` |
| RGB(A) | `rgba(245,158,11,0.10)` | 1 | `src/pages/Skills.tsx:87` |
| RGB(A) | `rgba(245,158,11,0.14)` | 1 | `src/pages/Landing.tsx:93` |
| RGB(A) | `rgba(245,158,11,0.18)` | 1 | `src/pages/Skills.tsx:173` |
| RGB(A) | `rgba(245,158,11,0.30)` | 1 | `src/pages/Skills.tsx:88` |
| RGB(A) | `rgba(245,158,11,0.35)` | 1 | `src/pages/Skills.tsx:86` |
| RGB(A) | `rgba(245,158,11,0.55)` | 7 | `src/components/onboarding/OnboardingWizard.tsx:1313`, `src/pages/Bosses.tsx:65`, `src/pages/Inventory.tsx:64`, `src/pages/Missions.tsx:107`, `src/pages/Ranking.tsx:61`, `src/pages/settings/SettingsHub.tsx:30`, `src/pages/Skills.tsx:149` |
| RGB(A) | `rgba(250,204,21,0.10)` | 1 | `src/pages/Skills.tsx:67` |
| RGB(A) | `rgba(250,204,21,0.30)` | 1 | `src/pages/Skills.tsx:68` |
| RGB(A) | `rgba(250,204,21,0.35)` | 1 | `src/pages/Skills.tsx:66` |
| RGB(A) | `rgba(255, 255, 255, 0.035)` | 2 | `public/privacy/index.html:120`, `public/terms/index.html:98` |
| RGB(A) | `rgba(255, 255, 255, 0.1)` | 2 | `public/privacy/index.html:16`, `public/terms/index.html:32`, `public/terms/index.html:37`, `public/terms/index.html:99` |
| RGB(A) | `rgba(34,197,94,0.10)` | 1 | `src/pages/Skills.tsx:77` |
| RGB(A) | `rgba(34,197,94,0.30)` | 1 | `src/pages/Skills.tsx:78` |
| RGB(A) | `rgba(34,197,94,0.35)` | 1 | `src/pages/Skills.tsx:76` |
| RGB(A) | `rgba(34,211,238,0.18)` | 1 | `src/components/dashboard/SkillsRadar.tsx:110` |
| RGB(A) | `rgba(34,211,238,0.4)` | 1 | `src/pages/Skills.tsx:190` |
| RGB(A) | `rgba(34,211,238,0.6)` | 1 | `src/pages/Dashboard.tsx:224` |
| RGB(A) | `rgba(34,211,238,0.7)` | 1 | `src/components/dashboard/SkillsRadar.tsx:116` |
| RGB(A) | `rgba(34,211,238,0.75)` | 1 | `src/pages/Dashboard.tsx:181` |
| RGB(A) | `rgba(34,211,238,0.9)` | 1 | `src/components/dashboard/SkillsRadar.tsx:128` |
| RGB(A) | `rgba(5,8,15,0.6)` | 1 | `src/pages/Skills.tsx:175` |
| RGB(A) | `rgba(5,8,15,0.85)` | 1 | `src/pages/Skills.tsx:175` |
| RGB(A) | `rgba(5,8,15,0.95)` | 1 | `src/components/dashboard/SkillsRadar.tsx:206` |
| RGB(A) | `rgba(59,130,246,0.10)` | 1 | `src/pages/Skills.tsx:47` |
| RGB(A) | `rgba(59,130,246,0.30)` | 1 | `src/pages/Skills.tsx:48` |
| RGB(A) | `rgba(59,130,246,0.35)` | 1 | `src/pages/Skills.tsx:46` |
| Tailwind | `bg-[#050505]` | 3 | `src/pages/Landing.tsx:91`, `src/pages/Privacy.tsx:67`, `src/pages/Terms.tsx:15` |
| Tailwind | `bg-[#050b14]` | 3 | `src/pages/Bosses.tsx:85`, `src/pages/Dashboard.tsx:187`, `src/pages/Training.tsx:128` |
| Tailwind | `bg-[#080808]` | 1 | `src/pages/Landing.tsx:147`, `src/pages/Landing.tsx:187` |
| Tailwind | `bg-[#0a0a0a]` | 2 | `src/components/training/WorkoutResultDialog.tsx:42`, `src/pages/Shop.tsx:116`, `src/pages/Shop.tsx:208`, `src/pages/Shop.tsx:217`, `src/pages/Shop.tsx:327`, `src/pages/Shop.tsx:419` |
| Tailwind | `bg-[#0b0b0b]` | 3 | `src/pages/Landing.tsx:232`, `src/pages/Privacy.tsx:124`, `src/pages/Terms.tsx:63` |
| Tailwind | `bg-[#0c1830]` | 5 | `src/components/auth/ProtectedRoute.tsx:15`, `src/components/auth/SetPassword.tsx:65`, `src/components/ErrorBoundary.tsx:31`, `src/pages/InactiveSubscription.tsx:7`, `src/pages/Index.tsx:71` |
| Tailwind | `bg-[hsl(140_90%_55%/0.05)]` | 1 | `src/pages/TrainingDay.tsx:419` |
| Tailwind | `bg-[hsl(220_30%_6%)]` | 1 | `src/components/training/MuscleSelectorDialog.tsx:72` |
| Tailwind | `bg-accent/10` | 3 | `src/components/dashboard/CharacterCard.tsx:98`, `src/components/dashboard/StreakRewardScreen.tsx:348`, `src/components/diet/FoodDialog.tsx:192` |
| Tailwind | `bg-accent/20` | 1 | `src/components/diet/FoodDialog.tsx:192` |
| Tailwind | `bg-accent/40` | 2 | `src/components/dashboard/CharacterCard.tsx:58`, `src/components/inventory/TransactionTable.tsx:34` |
| Tailwind | `bg-accent/50` | 1 | `src/components/ui/calendar.tsx:36`, `src/components/ui/calendar.tsx:43` |
| Tailwind | `bg-accent/60` | 1 | `src/components/dashboard/CharacterCard.tsx:54` |
| Tailwind | `bg-amber-300` | 4 | `src/components/dashboard/EnergyHistoryCard.tsx:70`, `src/pages/Landing.tsx:109`, `src/pages/Privacy.tsx:78`, `src/pages/Terms.tsx:26` |
| Tailwind | `bg-amber-400` | 6 | `src/components/onboarding/OnboardingWizard.tsx:993`, `src/components/onboarding/OnboardingWizard.tsx:1348`, `src/hooks/useJournal.ts:65`, `src/pages/Landing.tsx:109`, `src/pages/Privacy.tsx:78`, `src/pages/Shop.tsx:93`, `src/pages/Shop.tsx:355`, `src/pages/Shop.tsx:392`, `src/pages/Shop.tsx:468`, `src/pages/Terms.tsx:26` |
| Tailwind | `bg-amber-400/10` | 5 | `src/components/bosses/BossQuizDialog.tsx:69`, `src/components/onboarding/OnboardingWizard.tsx:317`, `src/pages/Bosses.tsx:79`, `src/pages/Bosses.tsx:207`, `src/pages/Bosses.tsx:277`, `src/pages/Dashboard.tsx:149`, `src/pages/Dashboard.tsx:325`, `src/types/agenda.ts:57` |
| Tailwind | `bg-amber-400/20` | 1 | `src/pages/Dashboard.tsx:316` |
| Tailwind | `bg-amber-400/8` | 1 | `src/pages/Landing.tsx:116` |
| Tailwind | `bg-amber-500` | 3 | `src/components/ErrorBoundary.tsx:52`, `src/components/onboarding/StepIndicator.tsx:17`, `src/components/onboarding/StepIndicator.tsx:32`, `src/pages/Shop.tsx:93`, `src/pages/Shop.tsx:355`, `src/pages/Shop.tsx:392`, `src/pages/Shop.tsx:468` |
| Tailwind | `bg-amber-500/10` | 6 | `src/components/inventory/TransactionTable.tsx:14`, `src/components/onboarding/OnboardingWizard.tsx:392`, `src/components/onboarding/OnboardingWizard.tsx:814`, `src/components/onboarding/OnboardingWizard.tsx:890`, `src/components/onboarding/OnboardingWizard.tsx:898`, `src/pages/BossDetail.tsx:572`, `src/pages/Bosses.tsx:181`, `src/pages/Shop.tsx:341`, `src/pages/Shop.tsx:441`, `src/pages/Skills.tsx:252` |
| Tailwind | `bg-amber-500/15` | 5 | `src/hooks/useJournal.ts:63`, `src/pages/Achievements.tsx:116`, `src/pages/Dashboard.tsx:271`, `src/pages/Shop.tsx:166`, `src/types/finance.ts:68`, `src/types/finance.ts:73`, `src/types/finance.ts:74`, `src/types/finance.ts:75`, `src/types/finance.ts:76`, `src/types/finance.ts:77`, `src/types/finance.ts:78` |
| Tailwind | `bg-amber-500/25` | 1 | `src/pages/Shop.tsx:166` |
| Tailwind | `bg-amber-500/30` | 2 | `src/components/onboarding/OnboardingWizard.tsx:993`, `src/components/onboarding/OnboardingWizard.tsx:1348`, `src/components/onboarding/StepIndicator.tsx:14`, `src/components/onboarding/StepIndicator.tsx:35` |
| Tailwind | `bg-amber-500/40` | 2 | `src/components/onboarding/OnboardingWizard.tsx:665`, `src/components/onboarding/OnboardingWizard.tsx:667`, `src/components/onboarding/OnboardingWizard.tsx:760`, `src/components/onboarding/OnboardingWizard.tsx:762`, `src/components/onboarding/OnboardingWizard.tsx:946`, `src/components/onboarding/OnboardingWizard.tsx:948`, `src/components/onboarding/OnboardingWizard.tsx:1137`, `src/components/onboarding/OnboardingWizard.tsx:1139`, `src/components/onboarding/StepIndicator.tsx:53`, `src/components/onboarding/StepIndicator.tsx:57` |
| Tailwind | `bg-amber-500/5` | 3 | `src/pages/BossDetail.tsx:536`, `src/pages/Shop.tsx:231`, `src/pages/TrainingDay.tsx:709` |
| Tailwind | `bg-amber-500/50` | 1 | `src/components/onboarding/OnboardingWizard.tsx:355`, `src/components/onboarding/OnboardingWizard.tsx:357` |
| Tailwind | `bg-amber-500/75` | 1 | `src/components/dashboard/EnergyHistoryCard.tsx:70` |
| Tailwind | `bg-amber-500/90` | 1 | `src/pages/Shop.tsx:140` |
| Tailwind | `bg-amber-600` | 1 | `src/components/ErrorBoundary.tsx:52` |
| Tailwind | `bg-amber-950/10` | 1 | `src/pages/Shop.tsx:82` |
| Tailwind | `bg-blue-400/10` | 1 | `src/components/bosses/BossQuizDialog.tsx:72` |
| Tailwind | `bg-blue-500/10` | 2 | `src/components/onboarding/OnboardingWizard.tsx:316`, `src/pages/Bosses.tsx:179` |
| Tailwind | `bg-blue-500/15` | 1 | `src/types/finance.ts:61` |
| Tailwind | `bg-cyan-400` | 1 | `src/hooks/useJournal.ts:101` |
| Tailwind | `bg-cyan-400/10` | 4 | `src/components/dashboard/DailyMissionFilters.tsx:23`, `src/components/dashboard/DailyMissionRow.tsx:69`, `src/hooks/useAgenda.ts:133`, `src/pages/Dashboard.tsx:260` |
| Tailwind | `bg-cyan-500/15` | 3 | `src/hooks/useJournal.ts:99`, `src/pages/Dashboard.tsx:352`, `src/types/finance.ts:66` |
| Tailwind | `bg-emerald-400` | 1 | `src/hooks/useJournal.ts:56` |
| Tailwind | `bg-emerald-400/10` | 3 | `src/components/bosses/BossQuizDialog.tsx:73`, `src/pages/TrainingDay.tsx:749`, `src/pages/TrainingDay.tsx:766`, `src/types/agenda.ts:50` |
| Tailwind | `bg-emerald-500/10` | 1 | `src/pages/TrainingDay.tsx:466` |
| Tailwind | `bg-emerald-500/15` | 3 | `src/hooks/useJournal.ts:54`, `src/pages/Dashboard.tsx:436`, `src/types/finance.ts:63` |
| Tailwind | `bg-emerald-500/20` | 1 | `src/pages/settings/IntegrationsSettings.tsx:39` |
| Tailwind | `bg-emerald-500/25` | 1 | `src/pages/Dashboard.tsx:436` |
| Tailwind | `bg-emerald-500/5` | 1 | `src/pages/TrainingDay.tsx:710` |
| Tailwind | `bg-green-400/10` | 1 | `src/components/bosses/BossQuizDialog.tsx:71` |
| Tailwind | `bg-green-500` | 1 | `src/pages/BossDetail.tsx:84` |
| Tailwind | `bg-green-500/10` | 3 | `src/components/inventory/TransactionTable.tsx:12`, `src/pages/BossDetail.tsx:382`, `src/pages/BossDetail.tsx:414`, `src/pages/Bosses.tsx:108`, `src/pages/Bosses.tsx:178`, `src/pages/Bosses.tsx:206` |
| Tailwind | `bg-green-500/15` | 1 | `src/types/finance.ts:42` |
| Tailwind | `bg-green-500/20` | 1 | `src/pages/BossDetail.tsx:382` |
| Tailwind | `bg-green-500/5` | 1 | `src/pages/BossDetail.tsx:504` |
| Tailwind | `bg-green-600` | 1 | `src/components/inventory/AddTransactionDialog.tsx:268`, `src/components/inventory/AddTransactionDialog.tsx:295` |
| Tailwind | `bg-green-700` | 1 | `src/components/inventory/AddTransactionDialog.tsx:268`, `src/components/inventory/AddTransactionDialog.tsx:295` |
| Tailwind | `bg-indigo-500/15` | 1 | `src/types/finance.ts:64` |
| Tailwind | `bg-lime-400/10` | 1 | `src/types/agenda.ts:71` |
| Tailwind | `bg-orange-500/10` | 1 | `src/components/dashboard/CharacterCard.tsx:102` |
| Tailwind | `bg-orange-500/15` | 1 | `src/types/finance.ts:60` |
| Tailwind | `bg-pink-500/15` | 1 | `src/types/finance.ts:65` |
| Tailwind | `bg-primary/10` | 25 | `src/components/bosses/BossQuizDialog.tsx:484`, `src/components/bosses/BossQuizDialog.tsx:519`, `src/components/dashboard/CharacterCard.tsx:94`, `src/components/dashboard/EnergyCheckin.tsx:195`, `src/components/dashboard/EnergyCheckin.tsx:276`, `src/components/dashboard/EnergyCheckin.tsx:344`, `src/components/dashboard/StreakRewardScreen.tsx:322`, `src/components/inventory/ExpenseBreakdown.tsx:40`, `src/components/inventory/ExpenseBreakdown.tsx:41`, `src/components/inventory/ResourceBag.tsx:56`, `src/components/inventory/ResourceBag.tsx:67`, `src/components/journal/JournalEntryDialog.tsx:84`, `src/components/missions/AreaMissionsView.tsx:309`, `src/components/missions/CreateMissionDialog.tsx:293`, `src/components/missions/MissionFilterBands.tsx:16`, `src/components/settings/SettingsCard.tsx:37`, `src/components/training/ExerciseCard.tsx:73`, `src/components/training/ExerciseCard.tsx:107`, `src/components/ui/LevelUpOverlay.tsx:124`, `src/pages/BossDetail.tsx:178`, `src/pages/BossDetail.tsx:249`, `src/pages/BossDetail.tsx:335`, `src/pages/BossDetail.tsx:337`, `src/pages/Diet.tsx:345`, `src/pages/Diet.tsx:395`, `src/pages/Diet.tsx:409`, `src/pages/Diet.tsx:424`, `src/pages/Journal.tsx:107`, `src/pages/Journal.tsx:183`, `src/pages/Ranking.tsx:134`, `src/pages/Ranking.tsx:153`, `src/pages/Ranking.tsx:191`, `src/pages/Ranking.tsx:236`, `src/pages/settings/AccountSettings.tsx:110`, `src/pages/settings/FragmentsSettings.tsx:30`, `src/pages/settings/GameplaySettings.tsx:57`, `src/pages/settings/GameplaySettings.tsx:78`, `src/pages/settings/GameplaySettings.tsx:102`, `src/pages/settings/IntegrationsSettings.tsx:32`, `src/pages/settings/ProfileSettings.tsx:171`, `src/pages/settings/SettingsHub.tsx:82`, `src/pages/Training.tsx:176`, `src/pages/Training.tsx:206`, `src/pages/Training.tsx:240`, `src/pages/TrainingDay.tsx:404`, `src/pages/TrainingDay.tsx:470`, `src/pages/TrainingDay.tsx:501` |
| Tailwind | `bg-primary/15` | 5 | `src/components/diet/DietPlanDialog.tsx:225`, `src/components/diet/DietPlanDialog.tsx:306`, `src/components/diet/DietPlanDialog.tsx:328`, `src/pages/Agenda.tsx:258`, `src/pages/BossDetail.tsx:331`, `src/pages/Ranking.tsx:223`, `src/pages/TrainingDay.tsx:657` |
| Tailwind | `bg-primary/20` | 12 | `src/components/bosses/BossQuizDialog.tsx:389`, `src/components/dashboard/EnergyCheckin.tsx:276`, `src/components/dashboard/EnergyCheckin.tsx:344`, `src/components/dashboard/StreakRewardScreen.tsx:214`, `src/components/dashboard/StreakRewardScreen.tsx:322`, `src/components/diet/DietPlanDialog.tsx:75`, `src/components/diet/DietPlanDialog.tsx:97`, `src/components/skills/AddSkillDialog.tsx:115`, `src/components/training/AddExerciseDialog.tsx:50`, `src/components/training/AddExerciseDialog.tsx:72`, `src/components/training/ExerciseCard.tsx:65`, `src/components/training/TrainingPlanDialog.tsx:79`, `src/components/training/TrainingPlanDialog.tsx:101`, `src/pages/BossDetail.tsx:335`, `src/pages/Dashboard.tsx:338`, `src/pages/Profile.tsx:92`, `src/pages/TrainingDay.tsx:404`, `src/pages/TrainingDay.tsx:501` |
| Tailwind | `bg-primary/30` | 4 | `src/components/dashboard/CharacterCard.tsx:62`, `src/pages/BossDetail.tsx:284`, `src/pages/Dashboard.tsx:338`, `src/pages/Profile.tsx:92` |
| Tailwind | `bg-primary/40` | 1 | `src/components/dashboard/CharacterCard.tsx:57` |
| Tailwind | `bg-primary/5` | 8 | `src/components/dashboard/CharacterCard.tsx:41`, `src/components/dashboard/StreakRewardScreen.tsx:239`, `src/components/diet/DietPlanDialog.tsx:207`, `src/components/diet/FoodDialog.tsx:168`, `src/pages/Diet.tsx:237`, `src/pages/Diet.tsx:345`, `src/pages/Diet.tsx:424`, `src/pages/Journal.tsx:183`, `src/pages/Journal.tsx:231`, `src/pages/MealDetail.tsx:128`, `src/pages/Ranking.tsx:280` |
| Tailwind | `bg-primary/60` | 2 | `src/components/dashboard/CharacterCard.tsx:53`, `src/pages/Inventory.tsx:126` |
| Tailwind | `bg-primary/90` | 6 | `src/components/ui/button.tsx:12`, `src/components/ui/LevelUpOverlay.tsx:195`, `src/pages/BossDetail.tsx:231`, `src/pages/BossDetail.tsx:587`, `src/pages/Bosses.tsx:128`, `src/pages/settings/IntegrationsSettings.tsx:65`, `src/pages/settings/ProfileSettings.tsx:343` |
| Tailwind | `bg-purple-500/10` | 1 | `src/pages/Bosses.tsx:180` |
| Tailwind | `bg-red-400` | 1 | `src/hooks/useJournal.ts:74` |
| Tailwind | `bg-red-500` | 4 | `src/pages/BossDetail.tsx:86`, `src/pages/BossDetail.tsx:625`, `src/pages/BossDetail.tsx:656`, `src/pages/Bosses.tsx:360`, `src/pages/Journal.tsx:367`, `src/pages/Training.tsx:272` |
| Tailwind | `bg-red-500/10` | 9 | `src/components/inventory/TransactionTable.tsx:13`, `src/components/onboarding/OnboardingWizard.tsx:466`, `src/pages/BossDetail.tsx:240`, `src/pages/BossDetail.tsx:401`, `src/pages/BossDetail.tsx:415`, `src/pages/Bosses.tsx:115`, `src/pages/Bosses.tsx:287`, `src/pages/InactiveSubscription.tsx:18`, `src/pages/Missions.tsx:61`, `src/pages/settings/IntegrationsSettings.tsx:55`, `src/pages/settings/IntegrationsSettings.tsx:80`, `src/pages/Skills.tsx:122`, `src/pages/TrainingDay.tsx:469` |
| Tailwind | `bg-red-500/15` | 3 | `src/components/missions/MissionHistoryCalendar.tsx:14`, `src/hooks/useJournal.ts:72`, `src/pages/BossDetail.tsx:333` |
| Tailwind | `bg-red-500/20` | 3 | `src/components/ErrorBoundary.tsx:33`, `src/pages/BossDetail.tsx:156`, `src/pages/BossDetail.tsx:401`, `src/pages/Bosses.tsx:287` |
| Tailwind | `bg-red-500/30` | 1 | `src/pages/BossDetail.tsx:287` |
| Tailwind | `bg-red-500/5` | 1 | `src/pages/BossDetail.tsx:488` |
| Tailwind | `bg-red-500/90` | 1 | `src/pages/BossDetail.tsx:625` |
| Tailwind | `bg-red-600` | 5 | `src/components/inventory/AddTransactionDialog.tsx:271`, `src/components/inventory/AddTransactionDialog.tsx:298`, `src/pages/BossDetail.tsx:656`, `src/pages/Bosses.tsx:360`, `src/pages/Journal.tsx:367`, `src/pages/Training.tsx:272` |
| Tailwind | `bg-red-700` | 1 | `src/components/inventory/AddTransactionDialog.tsx:271`, `src/components/inventory/AddTransactionDialog.tsx:298` |
| Tailwind | `bg-rose-400` | 1 | `src/pages/Dashboard.tsx:417` |
| Tailwind | `bg-rose-400/10` | 1 | `src/types/agenda.ts:78` |
| Tailwind | `bg-rose-500/10` | 1 | `src/pages/Dashboard.tsx:421` |
| Tailwind | `bg-rose-500/15` | 2 | `src/pages/Dashboard.tsx:383`, `src/pages/Dashboard.tsx:450`, `src/types/finance.ts:67` |
| Tailwind | `bg-rose-500/25` | 1 | `src/pages/Dashboard.tsx:450` |
| Tailwind | `bg-sky-300` | 1 | `src/components/diet/WaterIntake.tsx:103` |
| Tailwind | `bg-sky-400` | 2 | `src/hooks/useJournal.ts:47`, `src/pages/Shop.tsx:105`, `src/pages/Shop.tsx:393` |
| Tailwind | `bg-sky-400/10` | 1 | `src/types/agenda.ts:64` |
| Tailwind | `bg-sky-500` | 1 | `src/pages/Shop.tsx:105`, `src/pages/Shop.tsx:393` |
| Tailwind | `bg-sky-500/15` | 2 | `src/hooks/useJournal.ts:45`, `src/types/finance.ts:48` |
| Tailwind | `bg-sky-500/5` | 1 | `src/pages/Ranking.tsx:282` |
| Tailwind | `bg-sky-500/75` | 1 | `src/components/diet/WaterIntake.tsx:103` |
| Tailwind | `bg-slate-800/60` | 1 | `src/pages/Achievements.tsx:209` |
| Tailwind | `bg-slate-900` | 1 | `src/pages/Achievements.tsx:237` |
| Tailwind | `bg-slate-900/80` | 1 | `src/components/ErrorBoundary.tsx:32` |
| Tailwind | `bg-violet-400` | 1 | `src/hooks/useJournal.ts:83` |
| Tailwind | `bg-violet-400/10` | 1 | `src/types/agenda.ts:85` |
| Tailwind | `bg-violet-500/15` | 1 | `src/hooks/useJournal.ts:81` |
| Tailwind | `bg-yellow-400` | 2 | `src/hooks/useJournal.ts:92`, `src/pages/BossDetail.tsx:85` |
| Tailwind | `bg-yellow-500/15` | 2 | `src/hooks/useJournal.ts:90`, `src/types/finance.ts:62` |
| Tailwind | `bg-zinc-800/60` | 1 | `src/pages/Shop.tsx:274` |
| Tailwind | `bg-zinc-900/60` | 1 | `src/pages/Shop.tsx:274` |
| Tailwind | `border-[#38bdf8]/40` | 1 | `src/pages/Inventory.tsx:50` |
| Tailwind | `border-[hsl(140_90%_55%/0.5)]` | 1 | `src/pages/TrainingDay.tsx:419` |
| Tailwind | `border-[hsl(140_90%_55%/0.7)]` | 1 | `src/components/training/MuscleSelectorDialog.tsx:74` |
| Tailwind | `border-accent/20` | 1 | `src/components/dashboard/CharacterCard.tsx:98` |
| Tailwind | `border-accent/30` | 1 | `src/components/dashboard/StreakRewardScreen.tsx:348` |
| Tailwind | `border-accent/40` | 1 | `src/components/diet/FoodDialog.tsx:192` |
| Tailwind | `border-amber-300/45` | 1 | `src/pages/Landing.tsx:139` |
| Tailwind | `border-amber-300/60` | 5 | `src/components/auth/SetPassword.tsx:144`, `src/components/onboarding/OnboardingWizard.tsx:370`, `src/components/onboarding/OnboardingWizard.tsx:477`, `src/components/onboarding/OnboardingWizard.tsx:555`, `src/components/onboarding/OnboardingWizard.tsx:610`, `src/components/onboarding/OnboardingWizard.tsx:690`, `src/components/onboarding/OnboardingWizard.tsx:844`, `src/components/onboarding/OnboardingWizard.tsx:880`, `src/components/onboarding/OnboardingWizard.tsx:1004`, `src/components/onboarding/OnboardingWizard.tsx:1200`, `src/pages/Landing.tsx:109`, `src/pages/Privacy.tsx:78`, `src/pages/Terms.tsx:26` |
| Tailwind | `border-amber-300/70` | 1 | `src/pages/Landing.tsx:132`, `src/pages/Landing.tsx:197` |
| Tailwind | `border-amber-400` | 3 | `src/components/auth/SetPassword.tsx:107`, `src/components/auth/SetPassword.tsx:129`, `src/components/onboarding/OnboardingWizard.tsx:436`, `src/components/onboarding/OnboardingWizard.tsx:453`, `src/components/onboarding/OnboardingWizard.tsx:601`, `src/components/onboarding/OnboardingWizard.tsx:801`, `src/pages/Shop.tsx:140` |
| Tailwind | `border-amber-400/10` | 1 | `src/pages/Landing.tsx:147` |
| Tailwind | `border-amber-400/15` | 1 | `src/pages/Landing.tsx:232` |
| Tailwind | `border-amber-400/20` | 2 | `src/pages/Privacy.tsx:124`, `src/pages/Terms.tsx:63` |
| Tailwind | `border-amber-400/30` | 2 | `src/pages/Bosses.tsx:76`, `src/pages/Bosses.tsx:207`, `src/pages/Landing.tsx:116` |
| Tailwind | `border-amber-400/40` | 4 | `src/components/bosses/BossQuizDialog.tsx:69`, `src/hooks/useJournal.ts:64`, `src/pages/Bosses.tsx:197`, `src/pages/Bosses.tsx:277`, `src/pages/Dashboard.tsx:292`, `src/pages/Dashboard.tsx:316`, `src/pages/Dashboard.tsx:325` |
| Tailwind | `border-amber-400/50` | 2 | `src/pages/Bosses.tsx:79`, `src/types/agenda.ts:56` |
| Tailwind | `border-amber-400/60` | 5 | `src/components/onboarding/OnboardingWizard.tsx:1160`, `src/pages/Achievements.tsx:116`, `src/pages/Bosses.tsx:85`, `src/pages/Dashboard.tsx:149`, `src/pages/Inventory.tsx:36` |
| Tailwind | `border-amber-400/70` | 2 | `src/pages/Bosses.tsx:181`, `src/pages/Shop.tsx:83`, `src/pages/Shop.tsx:88` |
| Tailwind | `border-amber-400/80` | 2 | `src/components/onboarding/OnboardingWizard.tsx:1151`, `src/components/onboarding/OnboardingWizard.tsx:1288`, `src/pages/Shop.tsx:82` |
| Tailwind | `border-amber-500/15` | 1 | `src/pages/Skills.tsx:251` |
| Tailwind | `border-amber-500/20` | 1 | `src/pages/BossDetail.tsx:536` |
| Tailwind | `border-amber-500/25` | 1 | `src/components/onboarding/StepIndicator.tsx:37` |
| Tailwind | `border-amber-500/30` | 3 | `src/components/onboarding/OnboardingWizard.tsx:1289`, `src/pages/BossDetail.tsx:572`, `src/types/finance.ts:68` |
| Tailwind | `border-amber-500/40` | 6 | `src/components/onboarding/OnboardingWizard.tsx:1176`, `src/components/onboarding/OnboardingWizard.tsx:1189`, `src/pages/Dashboard.tsx:271`, `src/pages/Shop.tsx:83`, `src/pages/Shop.tsx:91`, `src/pages/Shop.tsx:441`, `src/pages/Skills.tsx:181`, `src/pages/Skills.tsx:252`, `src/pages/TrainingDay.tsx:709`, `src/types/finance.ts:73`, `src/types/finance.ts:74`, `src/types/finance.ts:75`, `src/types/finance.ts:76`, `src/types/finance.ts:77`, `src/types/finance.ts:78` |
| Tailwind | `border-amber-500/50` | 3 | `src/components/auth/SetPassword.tsx:107`, `src/components/auth/SetPassword.tsx:129`, `src/components/onboarding/OnboardingWizard.tsx:436`, `src/components/onboarding/OnboardingWizard.tsx:453`, `src/components/onboarding/OnboardingWizard.tsx:601`, `src/components/onboarding/OnboardingWizard.tsx:788`, `src/components/onboarding/OnboardingWizard.tsx:864`, `src/components/onboarding/OnboardingWizard.tsx:890`, `src/components/onboarding/OnboardingWizard.tsx:898`, `src/components/onboarding/OnboardingWizard.tsx:963`, `src/pages/Shop.tsx:82`, `src/pages/Shop.tsx:90`, `src/pages/Shop.tsx:166`, `src/pages/Shop.tsx:208`, `src/pages/Shop.tsx:429` |
| Tailwind | `border-amber-500/60` | 2 | `src/components/onboarding/OnboardingWizard.tsx:797`, `src/pages/Shop.tsx:85`, `src/pages/Shop.tsx:231`, `src/pages/Shop.tsx:341`, `src/pages/Shop.tsx:419` |
| Tailwind | `border-amber-500/70` | 2 | `src/components/onboarding/OnboardingWizard.tsx:814`, `src/pages/Shop.tsx:93`, `src/pages/Shop.tsx:355`, `src/pages/Shop.tsx:392`, `src/pages/Shop.tsx:468` |
| Tailwind | `border-amber-500/80` | 1 | `src/components/onboarding/StepIndicator.tsx:35` |
| Tailwind | `border-amber-600` | 1 | `src/pages/Ranking.tsx:204` |
| Tailwind | `border-amber-700/50` | 1 | `src/components/ui/HexagonRank.tsx:30` |
| Tailwind | `border-amber-900/60` | 1 | `src/pages/Shop.tsx:94` |
| Tailwind | `border-blue-400/40` | 1 | `src/components/bosses/BossQuizDialog.tsx:72` |
| Tailwind | `border-blue-400/60` | 1 | `src/pages/Bosses.tsx:179` |
| Tailwind | `border-blue-500/30` | 1 | `src/types/finance.ts:61` |
| Tailwind | `border-blue-500/50` | 1 | `src/components/ui/HexagonRank.tsx:42` |
| Tailwind | `border-cyan-400/30` | 1 | `src/pages/Dashboard.tsx:252` |
| Tailwind | `border-cyan-400/40` | 3 | `src/components/dashboard/DailyMissionRow.tsx:69`, `src/hooks/useJournal.ts:100`, `src/pages/Dashboard.tsx:221` |
| Tailwind | `border-cyan-400/50` | 2 | `src/hooks/useAgenda.ts:132`, `src/pages/Dashboard.tsx:185` |
| Tailwind | `border-cyan-400/60` | 2 | `src/components/dashboard/DailyMissionFilters.tsx:23`, `src/pages/Dashboard.tsx:252` |
| Tailwind | `border-cyan-500/30` | 1 | `src/types/finance.ts:66` |
| Tailwind | `border-cyan-500/40` | 1 | `src/pages/Dashboard.tsx:352` |
| Tailwind | `border-emerald-400/20` | 1 | `src/pages/TrainingDay.tsx:765` |
| Tailwind | `border-emerald-400/30` | 1 | `src/pages/TrainingDay.tsx:749` |
| Tailwind | `border-emerald-400/40` | 3 | `src/components/bosses/BossQuizDialog.tsx:73`, `src/hooks/useJournal.ts:55`, `src/pages/Inventory.tsx:52` |
| Tailwind | `border-emerald-400/50` | 2 | `src/pages/Journal.tsx:161`, `src/types/agenda.ts:49` |
| Tailwind | `border-emerald-400/60` | 3 | `src/components/missions/AreaMissionsView.tsx:257`, `src/pages/Agenda.tsx:66`, `src/pages/Inventory.tsx:34` |
| Tailwind | `border-emerald-500/30` | 1 | `src/types/finance.ts:63` |
| Tailwind | `border-emerald-500/40` | 4 | `src/pages/Dashboard.tsx:436`, `src/pages/settings/AccountSettings.tsx:105`, `src/pages/settings/IntegrationsSettings.tsx:39`, `src/pages/TrainingDay.tsx:710` |
| Tailwind | `border-emerald-500/70` | 1 | `src/pages/TrainingDay.tsx:466` |
| Tailwind | `border-emerald-600/50` | 1 | `src/components/ui/HexagonRank.tsx:36` |
| Tailwind | `border-green-400/40` | 1 | `src/components/bosses/BossQuizDialog.tsx:71` |
| Tailwind | `border-green-400/60` | 2 | `src/pages/Bosses.tsx:178`, `src/pages/Inventory.tsx:38` |
| Tailwind | `border-green-500/20` | 2 | `src/pages/BossDetail.tsx:504`, `src/pages/Bosses.tsx:108`, `src/pages/Bosses.tsx:206` |
| Tailwind | `border-green-500/30` | 2 | `src/pages/BossDetail.tsx:382`, `src/pages/BossDetail.tsx:414`, `src/types/finance.ts:42` |
| Tailwind | `border-indigo-500/30` | 1 | `src/types/finance.ts:64` |
| Tailwind | `border-l-amber-400` | 1 | `src/pages/Achievements.tsx:69` |
| Tailwind | `border-lime-400/50` | 1 | `src/types/agenda.ts:70` |
| Tailwind | `border-orange-500/20` | 1 | `src/components/dashboard/CharacterCard.tsx:102`, `src/components/dashboard/CharacterCard.tsx:139` |
| Tailwind | `border-orange-500/30` | 1 | `src/types/finance.ts:60` |
| Tailwind | `border-pink-400/60` | 1 | `src/components/ui/HexagonRank.tsx:60` |
| Tailwind | `border-pink-500/30` | 1 | `src/types/finance.ts:65` |
| Tailwind | `border-primary/10` | 1 | `src/components/dashboard/CharacterCard.tsx:48` |
| Tailwind | `border-primary/15` | 1 | `src/components/layout/BottomNav.tsx:33` |
| Tailwind | `border-primary/20` | 6 | `src/components/dashboard/CharacterCard.tsx:49`, `src/components/dashboard/CharacterCard.tsx:94`, `src/components/diet/DietPlanDialog.tsx:207`, `src/components/diet/FoodDialog.tsx:168`, `src/components/layout/Sidebar.tsx:39`, `src/components/layout/Sidebar.tsx:86`, `src/components/ui/LevelUpOverlay.tsx:205`, `src/pages/Training.tsx:235` |
| Tailwind | `border-primary/30` | 16 | `src/components/dashboard/CharacterCard.tsx:41`, `src/components/dashboard/EnergyCheckin.tsx:195`, `src/components/dashboard/EnergyCheckin.tsx:219`, `src/components/dashboard/StreakRewardScreen.tsx:239`, `src/components/diet/DietPlanDialog.tsx:197`, `src/components/diet/FoodDialog.tsx:158`, `src/components/diet/MealDialog.tsx:39`, `src/components/journal/JournalEntryDialog.tsx:51`, `src/components/layout/Sidebar.tsx:44`, `src/components/training/AddExerciseDialog.tsx:105`, `src/components/training/ExerciseCard.tsx:73`, `src/components/training/TrainingPlanDialog.tsx:191`, `src/components/ui/LevelUpOverlay.tsx:175`, `src/pages/BossDetail.tsx:249`, `src/pages/Journal.tsx:293`, `src/pages/Journal.tsx:382`, `src/pages/MealDetail.tsx:96`, `src/pages/TrainingDay.tsx:395` |
| Tailwind | `border-primary/40` | 17 | `src/components/bosses/BossQuizDialog.tsx:484`, `src/components/dashboard/EnergyCheckin.tsx:276`, `src/components/dashboard/EnergyCheckin.tsx:344`, `src/components/dashboard/StreakRewardScreen.tsx:322`, `src/components/diet/DietPlanDialog.tsx:226`, `src/components/diet/DietPlanDialog.tsx:307`, `src/components/diet/DietPlanDialog.tsx:329`, `src/components/skills/AddSkillDialog.tsx:64`, `src/components/training/ExerciseCard.tsx:51`, `src/components/training/ExerciseCard.tsx:107`, `src/pages/BossDetail.tsx:178`, `src/pages/BossDetail.tsx:331`, `src/pages/BossDetail.tsx:337`, `src/pages/Dashboard.tsx:338`, `src/pages/Diet.tsx:395`, `src/pages/Diet.tsx:409`, `src/pages/Diet.tsx:424`, `src/pages/Journal.tsx:231`, `src/pages/MealDetail.tsx:172`, `src/pages/Missions.tsx:193`, `src/pages/Profile.tsx:92`, `src/pages/Ranking.tsx:153`, `src/pages/Ranking.tsx:205`, `src/pages/Ranking.tsx:223`, `src/pages/settings/AccountSettings.tsx:110`, `src/pages/settings/IntegrationsSettings.tsx:32`, `src/pages/TrainingDay.tsx:404`, `src/pages/TrainingDay.tsx:501`, `src/pages/TrainingDay.tsx:658` |
| Tailwind | `border-primary/50` | 18 | `src/components/bosses/BossQuizDialog.tsx:519`, `src/components/dashboard/CharacterCard.tsx:77`, `src/components/diet/MealDialog.tsx:63`, `src/components/inventory/ExpenseBreakdown.tsx:40`, `src/components/inventory/ExpenseBreakdown.tsx:41`, `src/components/missions/AreaMissionsView.tsx:155`, `src/components/missions/CreateMissionDialog.tsx:293`, `src/components/missions/MissionFilterBands.tsx:16`, `src/components/settings/SettingsCard.tsx:37`, `src/components/skills/AddSkillDialog.tsx:116`, `src/components/ui/LevelUpOverlay.tsx:124`, `src/components/ui/LevelUpOverlay.tsx:183`, `src/pages/BossDetail.tsx:134`, `src/pages/BossDetail.tsx:284`, `src/pages/Diet.tsx:206`, `src/pages/Diet.tsx:327`, `src/pages/Diet.tsx:393`, `src/pages/Journal.tsx:124`, `src/pages/Journal.tsx:168`, `src/pages/Journal.tsx:229`, `src/pages/Ranking.tsx:236`, `src/pages/settings/FragmentsSettings.tsx:30`, `src/pages/settings/GameplaySettings.tsx:58`, `src/pages/settings/GameplaySettings.tsx:79`, `src/pages/settings/GameplaySettings.tsx:102`, `src/pages/settings/ProfileSettings.tsx:171`, `src/pages/Training.tsx:235` |
| Tailwind | `border-primary/60` | 13 | `src/components/dashboard/CharacterCard.tsx:65`, `src/components/inventory/ResourceBag.tsx:56`, `src/components/training/ExerciseCard.tsx:50`, `src/components/training/ExerciseCard.tsx:138`, `src/components/training/ExerciseCard.tsx:173`, `src/components/training/TrainingPlanDialog.tsx:287`, `src/components/ui/HexagonRank.tsx:54`, `src/components/ui/LevelUpOverlay.tsx:55`, `src/pages/Agenda.tsx:60`, `src/pages/Journal.tsx:183`, `src/pages/Ranking.tsx:134`, `src/pages/Ranking.tsx:191`, `src/pages/Ranking.tsx:280`, `src/pages/settings/ProfileSettings.tsx:164`, `src/pages/settings/SettingsHub.tsx:66`, `src/pages/settings/SettingsHub.tsx:82`, `src/pages/Training.tsx:176`, `src/pages/TrainingDay.tsx:470` |
| Tailwind | `border-primary/70` | 4 | `src/pages/Journal.tsx:107`, `src/pages/settings/SettingsHub.tsx:56`, `src/pages/Training.tsx:126`, `src/pages/TrainingDay.tsx:657` |
| Tailwind | `border-purple-400/60` | 2 | `src/pages/Bosses.tsx:180`, `src/pages/Inventory.tsx:39` |
| Tailwind | `border-purple-500/50` | 1 | `src/components/ui/HexagonRank.tsx:48` |
| Tailwind | `border-red-400` | 1 | `src/components/onboarding/OnboardingWizard.tsx:452` |
| Tailwind | `border-red-400/40` | 1 | `src/hooks/useJournal.ts:73` |
| Tailwind | `border-red-400/50` | 1 | `src/pages/InactiveSubscription.tsx:36` |
| Tailwind | `border-red-400/60` | 2 | `src/pages/Agenda.tsx:72`, `src/pages/Inventory.tsx:37` |
| Tailwind | `border-red-400/70` | 1 | `src/components/ui/HexagonRank.tsx:66` |
| Tailwind | `border-red-500/20` | 3 | `src/pages/BossDetail.tsx:488`, `src/pages/Bosses.tsx:115`, `src/pages/settings/IntegrationsSettings.tsx:80` |
| Tailwind | `border-red-500/30` | 6 | `src/components/ErrorBoundary.tsx:32`, `src/components/onboarding/OnboardingWizard.tsx:466`, `src/pages/BossDetail.tsx:401`, `src/pages/BossDetail.tsx:415`, `src/pages/Bosses.tsx:287`, `src/pages/InactiveSubscription.tsx:18`, `src/pages/Missions.tsx:61` |
| Tailwind | `border-red-500/40` | 5 | `src/components/missions/AreaMissionsView.tsx:253`, `src/components/missions/MissionHistoryCalendar.tsx:14`, `src/pages/BossDetail.tsx:156`, `src/pages/BossDetail.tsx:240`, `src/pages/BossDetail.tsx:333`, `src/pages/Journal.tsx:349`, `src/pages/settings/IntegrationsSettings.tsx:55` |
| Tailwind | `border-red-500/50` | 1 | `src/pages/BossDetail.tsx:287` |
| Tailwind | `border-red-500/60` | 1 | `src/components/missions/AreaMissionsView.tsx:259` |
| Tailwind | `border-red-500/70` | 2 | `src/components/onboarding/OnboardingWizard.tsx:452`, `src/pages/TrainingDay.tsx:469` |
| Tailwind | `border-rose-400/50` | 1 | `src/types/agenda.ts:77` |
| Tailwind | `border-rose-500/30` | 2 | `src/pages/Dashboard.tsx:421`, `src/types/finance.ts:67` |
| Tailwind | `border-rose-500/40` | 1 | `src/pages/Dashboard.tsx:383`, `src/pages/Dashboard.tsx:450` |
| Tailwind | `border-sky-400/40` | 2 | `src/hooks/useJournal.ts:46`, `src/pages/Inventory.tsx:51` |
| Tailwind | `border-sky-400/50` | 1 | `src/types/agenda.ts:63` |
| Tailwind | `border-sky-400/60` | 1 | `src/pages/Inventory.tsx:35` |
| Tailwind | `border-sky-400/70` | 1 | `src/pages/Shop.tsx:97`, `src/pages/Shop.tsx:102` |
| Tailwind | `border-sky-500/30` | 1 | `src/types/finance.ts:48` |
| Tailwind | `border-sky-500/40` | 2 | `src/pages/Ranking.tsx:282`, `src/pages/Shop.tsx:97`, `src/pages/Shop.tsx:103`, `src/pages/Shop.tsx:217` |
| Tailwind | `border-sky-500/60` | 1 | `src/pages/Shop.tsx:99` |
| Tailwind | `border-sky-500/70` | 1 | `src/pages/Shop.tsx:105`, `src/pages/Shop.tsx:393` |
| Tailwind | `border-sky-900/60` | 1 | `src/pages/Shop.tsx:106` |
| Tailwind | `border-slate-300` | 1 | `src/pages/Ranking.tsx:203` |
| Tailwind | `border-slate-700` | 1 | `src/pages/Achievements.tsx:237` |
| Tailwind | `border-violet-400/40` | 1 | `src/hooks/useJournal.ts:82` |
| Tailwind | `border-violet-400/50` | 1 | `src/types/agenda.ts:84` |
| Tailwind | `border-yellow-400` | 1 | `src/pages/Ranking.tsx:202` |
| Tailwind | `border-yellow-400/40` | 1 | `src/hooks/useJournal.ts:91` |
| Tailwind | `border-yellow-500/30` | 1 | `src/types/finance.ts:62` |
| Tailwind | `border-zinc-600/50` | 1 | `src/components/ui/HexagonRank.tsx:24` |
| Tailwind | `border-zinc-800` | 1 | `src/pages/Shop.tsx:274` |
| Tailwind | `fill-amber-400` | 2 | `src/components/onboarding/OnboardingWizard.tsx:1165`, `src/pages/BossDetail.tsx:129` |
| Tailwind | `fill-amber-400/60` | 1 | `src/pages/Bosses.tsx:263` |
| Tailwind | `fill-amber-400/80` | 1 | `src/pages/Dashboard.tsx:214` |
| Tailwind | `fill-primary/20` | 1 | `src/pages/BossDetail.tsx:205` |
| Tailwind | `from-[#05080f]` | 1 | `src/components/onboarding/OnboardingWizard.tsx:1302` |
| Tailwind | `from-[#0a1428]` | 1 | `src/components/onboarding/OnboardingWizard.tsx:1286` |
| Tailwind | `from-amber-200` | 3 | `src/components/auth/SetPassword.tsx:144`, `src/components/onboarding/OnboardingWizard.tsx:370`, `src/components/onboarding/OnboardingWizard.tsx:477`, `src/components/onboarding/OnboardingWizard.tsx:555`, `src/components/onboarding/OnboardingWizard.tsx:610`, `src/components/onboarding/OnboardingWizard.tsx:690`, `src/components/onboarding/OnboardingWizard.tsx:844`, `src/components/onboarding/OnboardingWizard.tsx:880`, `src/components/onboarding/OnboardingWizard.tsx:1004`, `src/components/onboarding/OnboardingWizard.tsx:1200`, `src/pages/Landing.tsx:132`, `src/pages/Landing.tsx:197` |
| Tailwind | `from-amber-300` | 4 | `src/components/auth/SetPassword.tsx:144`, `src/components/onboarding/OnboardingWizard.tsx:370`, `src/components/onboarding/OnboardingWizard.tsx:477`, `src/components/onboarding/OnboardingWizard.tsx:555`, `src/components/onboarding/OnboardingWizard.tsx:610`, `src/components/onboarding/OnboardingWizard.tsx:690`, `src/components/onboarding/OnboardingWizard.tsx:844`, `src/components/onboarding/OnboardingWizard.tsx:880`, `src/components/onboarding/OnboardingWizard.tsx:1004`, `src/components/onboarding/OnboardingWizard.tsx:1200`, `src/pages/BossDetail.tsx:116`, `src/pages/BossDetail.tsx:456`, `src/pages/Landing.tsx:132`, `src/pages/Landing.tsx:197` |
| Tailwind | `from-amber-400` | 1 | `src/components/bosses/BossQuizDialog.tsx:424` |
| Tailwind | `from-amber-500/20` | 1 | `src/pages/Ranking.tsx:38` |
| Tailwind | `from-amber-700/40` | 1 | `src/components/ui/HexagonRank.tsx:27` |
| Tailwind | `from-blue-600/40` | 1 | `src/components/ui/HexagonRank.tsx:39` |
| Tailwind | `from-emerald-700/40` | 1 | `src/components/ui/HexagonRank.tsx:33` |
| Tailwind | `from-pink-500/40` | 1 | `src/components/ui/HexagonRank.tsx:57` |
| Tailwind | `from-primary/10` | 3 | `src/components/inventory/ResourceBag.tsx:60`, `src/components/training/AddExerciseDialog.tsx:106`, `src/components/training/TrainingPlanDialog.tsx:193` |
| Tailwind | `from-primary/15` | 1 | `src/pages/MealDetail.tsx:172` |
| Tailwind | `from-primary/20` | 1 | `src/components/dashboard/CharacterCard.tsx:31` |
| Tailwind | `from-primary/25` | 1 | `src/pages/MealDetail.tsx:96` |
| Tailwind | `from-primary/30` | 1 | `src/components/dashboard/CharacterCard.tsx:73` |
| Tailwind | `from-primary/40` | 1 | `src/components/ui/HexagonRank.tsx:51` |
| Tailwind | `from-purple-600/40` | 1 | `src/components/ui/HexagonRank.tsx:45` |
| Tailwind | `from-red-400` | 1 | `src/pages/InactiveSubscription.tsx:36` |
| Tailwind | `from-red-500` | 1 | `src/pages/InactiveSubscription.tsx:36` |
| Tailwind | `from-red-500/50` | 1 | `src/components/ui/HexagonRank.tsx:63` |
| Tailwind | `from-slate-200/20` | 1 | `src/pages/Ranking.tsx:32` |
| Tailwind | `from-yellow-300/20` | 1 | `src/pages/Ranking.tsx:26` |
| Tailwind | `from-zinc-600/40` | 1 | `src/components/ui/HexagonRank.tsx:21` |
| Tailwind | `ring-amber-400/60` | 1 | `src/pages/Achievements.tsx:80` |
| Tailwind | `ring-amber-500/30` | 1 | `src/components/onboarding/StepIndicator.tsx:32` |
| Tailwind | `ring-primary/40` | 2 | `src/components/bosses/BossQuizDialog.tsx:449`, `src/components/journal/JournalEntryDialog.tsx:74` |
| Tailwind | `ring-primary/60` | 1 | `src/components/dashboard/StreakRewardScreen.tsx:216` |
| Tailwind | `ring-primary/70` | 1 | `src/components/missions/MissionHistoryCalendar.tsx:83` |
| Tailwind | `ring-sky-300` | 1 | `src/components/diet/WaterIntake.tsx:112`, `src/components/diet/WaterIntake.tsx:142`, `src/components/diet/WaterIntake.tsx:152` |
| Tailwind | `ring-slate-700` | 1 | `src/pages/Achievements.tsx:209` |
| Tailwind | `text-[#1a1208]` | 5 | `src/components/auth/SetPassword.tsx:144`, `src/components/onboarding/OnboardingWizard.tsx:370`, `src/components/onboarding/OnboardingWizard.tsx:477`, `src/components/onboarding/OnboardingWizard.tsx:555`, `src/components/onboarding/OnboardingWizard.tsx:610`, `src/components/onboarding/OnboardingWizard.tsx:690`, `src/components/onboarding/OnboardingWizard.tsx:844`, `src/components/onboarding/OnboardingWizard.tsx:880`, `src/components/onboarding/OnboardingWizard.tsx:1004`, `src/components/onboarding/OnboardingWizard.tsx:1200`, `src/pages/Landing.tsx:109`, `src/pages/Landing.tsx:132`, `src/pages/Landing.tsx:197`, `src/pages/Privacy.tsx:78`, `src/pages/Terms.tsx:26` |
| Tailwind | `text-[#38bdf8]` | 1 | `src/pages/Inventory.tsx:50` |
| Tailwind | `text-amber-200/70` | 1 | `src/pages/Shop.tsx:94` |
| Tailwind | `text-amber-300` | 6 | `src/components/dashboard/EnergyHistoryCard.tsx:58`, `src/components/dashboard/EnergyHistoryCard.tsx:74`, `src/components/dashboard/EnergyHistoryCard.tsx:119`, `src/components/dashboard/EnergyHistoryCard.tsx:152`, `src/components/dashboard/EnergyHistoryCard.tsx:189`, `src/components/dashboard/EnergyHistoryCard.tsx:191`, `src/components/onboarding/OnboardingWizard.tsx:392`, `src/components/onboarding/OnboardingWizard.tsx:890`, `src/components/onboarding/OnboardingWizard.tsx:898`, `src/hooks/useJournal.ts:62`, `src/pages/Achievements.tsx:116`, `src/pages/Dashboard.tsx:325`, `src/pages/Shop.tsx:88`, `src/pages/Shop.tsx:166`, `src/pages/Shop.tsx:441` |
| Tailwind | `text-amber-400` | 17 | `src/components/achievements/GlobalAchievementPopup.tsx:118`, `src/components/achievements/GlobalAchievementPopup.tsx:119`, `src/components/achievements/GlobalAchievementPopup.tsx:122`, `src/components/achievements/GlobalAchievementPopup.tsx:165`, `src/components/achievements/GlobalAchievementPopup.tsx:174`, `src/components/bosses/BossQuizDialog.tsx:69`, `src/components/inventory/ResourceBag.tsx:54`, `src/components/inventory/TransactionTable.tsx:14`, `src/components/onboarding/OnboardingWizard.tsx:392`, `src/components/onboarding/OnboardingWizard.tsx:513`, `src/components/onboarding/OnboardingWizard.tsx:795`, `src/components/onboarding/OnboardingWizard.tsx:800`, `src/components/onboarding/OnboardingWizard.tsx:802`, `src/components/onboarding/OnboardingWizard.tsx:814`, `src/components/onboarding/OnboardingWizard.tsx:890`, `src/components/onboarding/OnboardingWizard.tsx:898`, `src/components/onboarding/OnboardingWizard.tsx:964`, `src/components/onboarding/OnboardingWizard.tsx:975`, `src/components/onboarding/OnboardingWizard.tsx:1059`, `src/components/onboarding/OnboardingWizard.tsx:1164`, `src/components/onboarding/OnboardingWizard.tsx:1171`, `src/components/onboarding/OnboardingWizard.tsx:1190`, `src/components/onboarding/OnboardingWizard.tsx:1194`, `src/components/onboarding/OnboardingWizard.tsx:1307`, `src/components/onboarding/OnboardingWizard.tsx:1325`, `src/pages/Achievements.tsx:71`, `src/pages/Achievements.tsx:77`, `src/pages/Achievements.tsx:100`, `src/pages/Achievements.tsx:130`, `src/pages/Achievements.tsx:295`, `src/pages/Achievements.tsx:296`, `src/pages/Achievements.tsx:299`, `src/pages/Achievements.tsx:319`, `src/pages/BossDetail.tsx:129`, `src/pages/BossDetail.tsx:535`, `src/pages/BossDetail.tsx:553`, `src/pages/BossDetail.tsx:573`, `src/pages/Bosses.tsx:79`, `src/pages/Bosses.tsx:95`, `src/pages/Bosses.tsx:99`, `src/pages/Bosses.tsx:101`, `src/pages/Bosses.tsx:181`, `src/pages/Bosses.tsx:223`, `src/pages/Bosses.tsx:263`, `src/pages/Bosses.tsx:277`, `src/pages/Bosses.tsx:296`, `src/pages/Bosses.tsx:310`, `src/pages/Dashboard.tsx:149`, `src/pages/Dashboard.tsx:214`, `src/pages/Dashboard.tsx:216`, `src/pages/Dashboard.tsx:270`, `src/pages/Dashboard.tsx:275`, `src/pages/Inventory.tsx:36`, `src/pages/Profile.tsx:124`, `src/pages/settings/AccountSettings.tsx:85`, `src/pages/Shop.tsx:85`, `src/pages/Shop.tsx:86`, `src/pages/Shop.tsx:87`, `src/pages/Shop.tsx:168`, `src/pages/Shop.tsx:214`, `src/pages/Shop.tsx:215`, `src/pages/Shop.tsx:232`, `src/pages/Shop.tsx:233`, `src/pages/Shop.tsx:246`, `src/pages/Shop.tsx:247`, `src/pages/Shop.tsx:277`, `src/pages/Shop.tsx:342`, `src/pages/Shop.tsx:344`, `src/pages/Shop.tsx:437`, `src/pages/Shop.tsx:442`, `src/pages/Skills.tsx:181`, `src/pages/Skills.tsx:253`, `src/pages/Skills.tsx:256`, `src/pages/Skills.tsx:267`, `src/types/agenda.ts:56`, `src/types/boss.ts:66`, `src/types/finance.ts:68`, `src/types/finance.ts:73`, `src/types/finance.ts:74`, `src/types/finance.ts:75`, `src/types/finance.ts:76`, `src/types/finance.ts:77`, `src/types/finance.ts:78` |
| Tailwind | `text-amber-400/90` | 1 | `src/pages/Skills.tsx:280` |
| Tailwind | `text-amber-500` | 6 | `src/components/auth/ProtectedRoute.tsx:16`, `src/components/auth/SetPassword.tsx:98`, `src/components/auth/SetPassword.tsx:112`, `src/components/auth/SetPassword.tsx:120`, `src/components/auth/SetPassword.tsx:134`, `src/components/onboarding/OnboardingWizard.tsx:349`, `src/components/onboarding/OnboardingWizard.tsx:356`, `src/components/onboarding/OnboardingWizard.tsx:361`, `src/components/onboarding/OnboardingWizard.tsx:427`, `src/components/onboarding/OnboardingWizard.tsx:441`, `src/components/onboarding/OnboardingWizard.tsx:591`, `src/components/onboarding/StepIndicator.tsx:47`, `src/components/ui/HexagonRank.tsx:28`, `src/pages/Index.tsx:72` |
| Tailwind | `text-amber-500/50` | 1 | `src/pages/Bosses.tsx:87` |
| Tailwind | `text-amber-500/70` | 1 | `src/components/onboarding/OnboardingWizard.tsx:1307` |
| Tailwind | `text-amber-500/80` | 2 | `src/components/onboarding/OnboardingWizard.tsx:419`, `src/components/onboarding/OnboardingWizard.tsx:666`, `src/components/onboarding/OnboardingWizard.tsx:761`, `src/components/onboarding/OnboardingWizard.tsx:947`, `src/components/onboarding/OnboardingWizard.tsx:1138`, `src/components/onboarding/StepIndicator.tsx:54` |
| Tailwind | `text-amber-600` | 1 | `src/pages/Ranking.tsx:39` |
| Tailwind | `text-blue-400` | 6 | `src/components/bosses/BossQuizDialog.tsx:72`, `src/components/ui/HexagonRank.tsx:40`, `src/pages/BossDetail.tsx:220`, `src/pages/BossDetail.tsx:221`, `src/pages/Bosses.tsx:179`, `src/types/boss.ts:64`, `src/types/finance.ts:61` |
| Tailwind | `text-cyan-300` | 2 | `src/components/onboarding/OnboardingWizard.tsx:1177`, `src/hooks/useJournal.ts:98` |
| Tailwind | `text-cyan-400` | 5 | `src/components/dashboard/DailyMissionFilters.tsx:23`, `src/components/dashboard/DailyMissionRow.tsx:57`, `src/components/dashboard/DailyMissionRow.tsx:69`, `src/hooks/useAgenda.ts:132`, `src/pages/Dashboard.tsx:222`, `src/pages/Dashboard.tsx:224`, `src/pages/Dashboard.tsx:256`, `src/pages/Dashboard.tsx:260`, `src/pages/Dashboard.tsx:351`, `src/pages/Dashboard.tsx:356`, `src/types/finance.ts:66` |
| Tailwind | `text-cyan-500/50` | 1 | `src/pages/Dashboard.tsx:188` |
| Tailwind | `text-emerald-300` | 3 | `src/hooks/useJournal.ts:53`, `src/pages/Dashboard.tsx:436`, `src/pages/TrainingDay.tsx:749`, `src/pages/TrainingDay.tsx:772` |
| Tailwind | `text-emerald-400` | 12 | `src/components/bosses/BossQuizDialog.tsx:73`, `src/components/missions/AreaMissionsView.tsx:64`, `src/components/missions/AreaMissionsView.tsx:257`, `src/pages/Agenda.tsx:65`, `src/pages/Dashboard.tsx:284`, `src/pages/Inventory.tsx:34`, `src/pages/Inventory.tsx:52`, `src/pages/Journal.tsx:160`, `src/pages/settings/AccountSettings.tsx:105`, `src/pages/settings/FragmentsSettings.tsx:37`, `src/pages/settings/FragmentsSettings.tsx:64`, `src/pages/settings/IntegrationsSettings.tsx:39`, `src/pages/TrainingDay.tsx:466`, `src/pages/TrainingDay.tsx:766`, `src/types/agenda.ts:49`, `src/types/finance.ts:63` |
| Tailwind | `text-emerald-500` | 1 | `src/components/ui/HexagonRank.tsx:34` |
| Tailwind | `text-green-400` | 8 | `src/components/bosses/BossQuizDialog.tsx:71`, `src/components/inventory/ResourceBag.tsx:52`, `src/components/inventory/TransactionTable.tsx:12`, `src/pages/BossDetail.tsx:88`, `src/pages/BossDetail.tsx:260`, `src/pages/BossDetail.tsx:262`, `src/pages/BossDetail.tsx:382`, `src/pages/BossDetail.tsx:414`, `src/pages/BossDetail.tsx:499`, `src/pages/BossDetail.tsx:505`, `src/pages/Bosses.tsx:109`, `src/pages/Bosses.tsx:178`, `src/pages/Bosses.tsx:223`, `src/pages/Inventory.tsx:38`, `src/types/boss.ts:63`, `src/types/finance.ts:42` |
| Tailwind | `text-green-500` | 1 | `src/components/inventory/AddTransactionDialog.tsx:150` |
| Tailwind | `text-indigo-400` | 1 | `src/types/finance.ts:64` |
| Tailwind | `text-lime-400` | 1 | `src/types/agenda.ts:70` |
| Tailwind | `text-orange-400` | 5 | `src/components/dashboard/CharacterCard.tsx:103`, `src/components/dashboard/CharacterCard.tsx:104`, `src/components/dashboard/CharacterCard.tsx:132`, `src/components/dashboard/CharacterCard.tsx:135`, `src/components/missions/AreaMissionsView.tsx:182`, `src/pages/Dashboard.tsx:230`, `src/pages/Dashboard.tsx:232`, `src/pages/Missions.tsx:129`, `src/pages/Missions.tsx:178`, `src/pages/Missions.tsx:202`, `src/pages/Missions.tsx:214`, `src/pages/Missions.tsx:217`, `src/types/finance.ts:60` |
| Tailwind | `text-pink-300` | 1 | `src/components/ui/HexagonRank.tsx:58` |
| Tailwind | `text-pink-400` | 1 | `src/types/finance.ts:65` |
| Tailwind | `text-primary/10` | 1 | `src/pages/settings/FragmentsSettings.tsx:25` |
| Tailwind | `text-primary/50` | 1 | `src/pages/Training.tsx:129` |
| Tailwind | `text-primary/60` | 1 | `src/components/layout/Sidebar.tsx:89` |
| Tailwind | `text-primary/70` | 1 | `src/components/training/ExerciseCard.tsx:173` |
| Tailwind | `text-primary/80` | 1 | `src/pages/Training.tsx:206`, `src/pages/Training.tsx:247` |
| Tailwind | `text-primary/90` | 2 | `src/pages/MealDetail.tsx:101`, `src/pages/NotFound.tsx:16` |
| Tailwind | `text-purple-400` | 5 | `src/components/ui/HexagonRank.tsx:46`, `src/pages/BossDetail.tsx:215`, `src/pages/BossDetail.tsx:216`, `src/pages/Bosses.tsx:180`, `src/pages/Inventory.tsx:39`, `src/types/boss.ts:65` |
| Tailwind | `text-red-300` | 4 | `src/components/onboarding/OnboardingWizard.tsx:466`, `src/components/ui/HexagonRank.tsx:64`, `src/hooks/useJournal.ts:71`, `src/pages/settings/IntegrationsSettings.tsx:55` |
| Tailwind | `text-red-400` | 15 | `src/components/ErrorBoundary.tsx:34`, `src/components/inventory/ResourceBag.tsx:53`, `src/components/inventory/ResourceBag.tsx:64`, `src/components/inventory/TransactionTable.tsx:13`, `src/components/missions/MissionHistoryCalendar.tsx:14`, `src/components/onboarding/OnboardingWizard.tsx:468`, `src/pages/Agenda.tsx:71`, `src/pages/BossDetail.tsx:90`, `src/pages/BossDetail.tsx:156`, `src/pages/BossDetail.tsx:210`, `src/pages/BossDetail.tsx:211`, `src/pages/BossDetail.tsx:240`, `src/pages/BossDetail.tsx:265`, `src/pages/BossDetail.tsx:267`, `src/pages/BossDetail.tsx:333`, `src/pages/BossDetail.tsx:401`, `src/pages/BossDetail.tsx:415`, `src/pages/BossDetail.tsx:483`, `src/pages/BossDetail.tsx:489`, `src/pages/BossDetail.tsx:606`, `src/pages/BossDetail.tsx:613`, `src/pages/Bosses.tsx:116`, `src/pages/Bosses.tsx:287`, `src/pages/Dashboard.tsx:363`, `src/pages/Inventory.tsx:37`, `src/pages/Journal.tsx:351`, `src/pages/Missions.tsx:61`, `src/pages/settings/IntegrationsSettings.tsx:55`, `src/pages/settings/IntegrationsSettings.tsx:80`, `src/pages/Skills.tsx:122`, `src/pages/TrainingDay.tsx:469` |
| Tailwind | `text-red-400/80` | 2 | `src/components/ErrorBoundary.tsx:44`, `src/pages/Bosses.tsx:268` |
| Tailwind | `text-red-500` | 4 | `src/components/inventory/AddTransactionDialog.tsx:154`, `src/components/missions/AreaMissionsView.tsx:184`, `src/components/missions/AreaMissionsView.tsx:259`, `src/components/missions/AreaMissionsView.tsx:263`, `src/pages/InactiveSubscription.tsx:18`, `src/pages/InactiveSubscription.tsx:24`, `src/pages/TrainingDay.tsx:469` |
| Tailwind | `text-rose-300` | 1 | `src/pages/Dashboard.tsx:450` |
| Tailwind | `text-rose-400` | 4 | `src/pages/Dashboard.tsx:382`, `src/pages/Dashboard.tsx:387`, `src/pages/Dashboard.tsx:395`, `src/pages/Dashboard.tsx:409`, `src/pages/Dashboard.tsx:414`, `src/pages/Dashboard.tsx:422`, `src/pages/settings/FragmentsSettings.tsx:44`, `src/pages/settings/FragmentsSettings.tsx:64`, `src/types/agenda.ts:77`, `src/types/finance.ts:67` |
| Tailwind | `text-sky-200/70` | 1 | `src/pages/Shop.tsx:106` |
| Tailwind | `text-sky-300` | 3 | `src/components/diet/WaterIntake.tsx:59`, `src/components/diet/WaterIntake.tsx:107`, `src/components/diet/WaterIntake.tsx:136`, `src/components/diet/WaterIntake.tsx:138`, `src/components/diet/WaterIntake.tsx:153`, `src/hooks/useJournal.ts:44`, `src/pages/Shop.tsx:99`, `src/pages/Shop.tsx:102`, `src/pages/Shop.tsx:219`, `src/pages/Shop.tsx:373` |
| Tailwind | `text-sky-300/80` | 1 | `src/pages/Shop.tsx:306` |
| Tailwind | `text-sky-400` | 7 | `src/components/dashboard/StreakRewardScreen.tsx:115`, `src/pages/Dashboard.tsx:136`, `src/pages/Inventory.tsx:35`, `src/pages/Inventory.tsx:51`, `src/pages/Ranking.tsx:271`, `src/pages/Shop.tsx:100`, `src/pages/Shop.tsx:101`, `src/pages/Shop.tsx:218`, `src/pages/Shop.tsx:259`, `src/pages/Shop.tsx:260`, `src/pages/Shop.tsx:372`, `src/types/agenda.ts:63`, `src/types/finance.ts:48` |
| Tailwind | `text-slate-100` | 2 | `src/pages/Privacy.tsx:132`, `src/pages/Privacy.tsx:133`, `src/pages/Privacy.tsx:135`, `src/pages/Privacy.tsx:140`, `src/pages/Terms.tsx:68`, `src/pages/Terms.tsx:69`, `src/pages/Terms.tsx:71`, `src/pages/Terms.tsx:76` |
| Tailwind | `text-slate-200` | 1 | `src/components/ErrorBoundary.tsx:31` |
| Tailwind | `text-slate-200/95` | 1 | `src/components/onboarding/OnboardingWizard.tsx:655`, `src/components/onboarding/OnboardingWizard.tsx:738`, `src/components/onboarding/OnboardingWizard.tsx:937`, `src/components/onboarding/OnboardingWizard.tsx:1128`, `src/components/onboarding/OnboardingWizard.tsx:1322` |
| Tailwind | `text-slate-300` | 5 | `src/components/onboarding/OnboardingWizard.tsx:491`, `src/components/onboarding/OnboardingWizard.tsx:1192`, `src/components/onboarding/OnboardingWizard.tsx:1193`, `src/components/onboarding/OnboardingWizard.tsx:1194`, `src/pages/Landing.tsx:125`, `src/pages/Landing.tsx:165`, `src/pages/Landing.tsx:192`, `src/pages/Landing.tsx:235`, `src/pages/Privacy.tsx:98`, `src/pages/Privacy.tsx:115`, `src/pages/Privacy.tsx:128`, `src/pages/Ranking.tsx:33`, `src/pages/Terms.tsx:46`, `src/pages/Terms.tsx:58`, `src/pages/Terms.tsx:67` |
| Tailwind | `text-slate-300/80` | 1 | `src/components/onboarding/OnboardingWizard.tsx:833` |
| Tailwind | `text-slate-300/90` | 1 | `src/components/onboarding/OnboardingWizard.tsx:540`, `src/components/onboarding/OnboardingWizard.tsx:576`, `src/components/onboarding/OnboardingWizard.tsx:751`, `src/components/onboarding/OnboardingWizard.tsx:872` |
| Tailwind | `text-slate-400` | 8 | `src/components/auth/SetPassword.tsx:92`, `src/components/auth/SetPassword.tsx:112`, `src/components/auth/SetPassword.tsx:134`, `src/components/ErrorBoundary.tsx:41`, `src/components/onboarding/OnboardingWizard.tsx:364`, `src/components/onboarding/OnboardingWizard.tsx:416`, `src/components/onboarding/OnboardingWizard.tsx:491`, `src/components/onboarding/OnboardingWizard.tsx:970`, `src/components/onboarding/OnboardingWizard.tsx:983`, `src/pages/Achievements.tsx:238`, `src/pages/InactiveSubscription.tsx:30`, `src/pages/Landing.tsx:206`, `src/pages/Privacy.tsx:87`, `src/pages/Terms.tsx:35` |
| Tailwind | `text-slate-400/50` | 1 | `src/components/onboarding/OnboardingWizard.tsx:1160` |
| Tailwind | `text-slate-400/70` | 2 | `src/components/auth/SetPassword.tsx:107`, `src/components/auth/SetPassword.tsx:129`, `src/components/onboarding/OnboardingWizard.tsx:436`, `src/components/onboarding/OnboardingWizard.tsx:450`, `src/components/onboarding/OnboardingWizard.tsx:601` |
| Tailwind | `text-slate-400/90` | 1 | `src/components/onboarding/OnboardingWizard.tsx:821` |
| Tailwind | `text-slate-500` | 5 | `src/components/onboarding/OnboardingWizard.tsx:513`, `src/components/onboarding/OnboardingWizard.tsx:618`, `src/components/onboarding/OnboardingWizard.tsx:698`, `src/components/onboarding/OnboardingWizard.tsx:852`, `src/components/onboarding/OnboardingWizard.tsx:1012`, `src/components/onboarding/OnboardingWizard.tsx:1209`, `src/pages/Achievements.tsx:232`, `src/pages/Privacy.tsx:101`, `src/pages/Privacy.tsx:144`, `src/pages/Skills.tsx:122`, `src/pages/Terms.tsx:49`, `src/pages/Terms.tsx:80` |
| Tailwind | `text-violet-300` | 1 | `src/hooks/useJournal.ts:80` |
| Tailwind | `text-violet-400` | 1 | `src/types/agenda.ts:84` |
| Tailwind | `text-yellow-300` | 1 | `src/hooks/useJournal.ts:89` |
| Tailwind | `text-yellow-400` | 4 | `src/components/ui/LevelUpOverlay.tsx:170`, `src/pages/BossDetail.tsx:89`, `src/pages/Ranking.tsx:27`, `src/types/finance.ts:62` |
| Tailwind | `text-zinc-300` | 1 | `src/pages/Shop.tsx:278` |
| Tailwind | `text-zinc-400` | 2 | `src/components/ui/HexagonRank.tsx:22`, `src/pages/Shop.tsx:284` |
| Tailwind | `to-[#05080f]` | 1 | `src/components/onboarding/OnboardingWizard.tsx:1286` |
| Tailwind | `to-[hsl(220_30%_3%)]` | 1 | `src/components/training/MuscleSelectorDialog.tsx:41` |
| Tailwind | `to-accent/10` | 2 | `src/components/training/AddExerciseDialog.tsx:106`, `src/components/training/TrainingPlanDialog.tsx:193` |
| Tailwind | `to-accent/15` | 1 | `src/pages/MealDetail.tsx:172` |
| Tailwind | `to-amber-400` | 3 | `src/components/auth/SetPassword.tsx:144`, `src/components/onboarding/OnboardingWizard.tsx:370`, `src/components/onboarding/OnboardingWizard.tsx:477`, `src/components/onboarding/OnboardingWizard.tsx:555`, `src/components/onboarding/OnboardingWizard.tsx:610`, `src/components/onboarding/OnboardingWizard.tsx:690`, `src/components/onboarding/OnboardingWizard.tsx:844`, `src/components/onboarding/OnboardingWizard.tsx:880`, `src/components/onboarding/OnboardingWizard.tsx:1004`, `src/components/onboarding/OnboardingWizard.tsx:1200`, `src/pages/Landing.tsx:132`, `src/pages/Landing.tsx:197` |
| Tailwind | `to-amber-500` | 4 | `src/components/auth/SetPassword.tsx:144`, `src/components/onboarding/OnboardingWizard.tsx:370`, `src/components/onboarding/OnboardingWizard.tsx:477`, `src/components/onboarding/OnboardingWizard.tsx:555`, `src/components/onboarding/OnboardingWizard.tsx:610`, `src/components/onboarding/OnboardingWizard.tsx:690`, `src/components/onboarding/OnboardingWizard.tsx:844`, `src/components/onboarding/OnboardingWizard.tsx:880`, `src/components/onboarding/OnboardingWizard.tsx:1004`, `src/components/onboarding/OnboardingWizard.tsx:1200`, `src/pages/BossDetail.tsx:116`, `src/pages/BossDetail.tsx:456`, `src/pages/Landing.tsx:132`, `src/pages/Landing.tsx:197` |
| Tailwind | `to-amber-800/10` | 1 | `src/pages/Ranking.tsx:38` |
| Tailwind | `to-amber-900/60` | 1 | `src/components/ui/HexagonRank.tsx:27` |
| Tailwind | `to-amber-950/30` | 1 | `src/pages/Shop.tsx:91` |
| Tailwind | `to-amber-950/40` | 1 | `src/pages/Shop.tsx:90` |
| Tailwind | `to-blue-800/60` | 1 | `src/components/ui/HexagonRank.tsx:39` |
| Tailwind | `to-emerald-900/60` | 1 | `src/components/ui/HexagonRank.tsx:33` |
| Tailwind | `to-pink-700/60` | 1 | `src/components/ui/HexagonRank.tsx:57` |
| Tailwind | `to-primary/10` | 1 | `src/pages/MealDetail.tsx:96` |
| Tailwind | `to-primary/70` | 1 | `src/components/ui/HexagonRank.tsx:51` |
| Tailwind | `to-purple-800/60` | 1 | `src/components/ui/HexagonRank.tsx:45` |
| Tailwind | `to-red-500` | 1 | `src/pages/InactiveSubscription.tsx:36` |
| Tailwind | `to-red-700` | 1 | `src/pages/InactiveSubscription.tsx:36` |
| Tailwind | `to-red-700/70` | 1 | `src/components/ui/HexagonRank.tsx:63` |
| Tailwind | `to-sky-950/40` | 1 | `src/pages/Shop.tsx:103` |
| Tailwind | `to-slate-500/10` | 1 | `src/pages/Ranking.tsx:32` |
| Tailwind | `to-yellow-600/10` | 1 | `src/pages/Ranking.tsx:26` |
| Tailwind | `to-zinc-800/60` | 1 | `src/components/ui/HexagonRank.tsx:21` |
| Tailwind | `via-[#05080f]/70` | 1 | `src/components/onboarding/OnboardingWizard.tsx:1302` |
| Tailwind | `via-[#0a0f1e]` | 1 | `src/components/onboarding/OnboardingWizard.tsx:1286` |
| Tailwind | `via-accent/15` | 1 | `src/pages/MealDetail.tsx:96` |
| Tailwind | `via-amber-400` | 3 | `src/components/auth/SetPassword.tsx:144`, `src/components/onboarding/OnboardingWizard.tsx:370`, `src/components/onboarding/OnboardingWizard.tsx:477`, `src/components/onboarding/OnboardingWizard.tsx:555`, `src/components/onboarding/OnboardingWizard.tsx:610`, `src/components/onboarding/OnboardingWizard.tsx:690`, `src/components/onboarding/OnboardingWizard.tsx:844`, `src/components/onboarding/OnboardingWizard.tsx:880`, `src/components/onboarding/OnboardingWizard.tsx:1004`, `src/components/onboarding/OnboardingWizard.tsx:1200`, `src/pages/Landing.tsx:132`, `src/pages/Landing.tsx:197` |
| Tailwind | `via-primary/20` | 1 | `src/components/dashboard/CharacterCard.tsx:35`, `src/components/dashboard/CharacterCard.tsx:36` |
| Tailwind | `via-primary/30` | 1 | `src/components/layout/Sidebar.tsx:95` |
| Tailwind | `via-primary/40` | 1 | `src/components/layout/BottomNav.tsx:30` |
| Tailwind | `via-primary/5` | 1 | `src/components/dashboard/CharacterCard.tsx:30`, `src/components/dashboard/CharacterCard.tsx:31` |
| Tailwind | `via-red-600` | 1 | `src/pages/InactiveSubscription.tsx:36` |
