# Textos de ações e títulos

Leitura estática da árvore local. Contagens da interface excluem testes e dependências. As referências indicam arquivo e linha da ocorrência no código auditado. O inventário inclui botões, links, abas, gatilhos, headings HTML/JSX, títulos de diálogo, rótulos com aparência de subtítulo e labels acessíveis identificáveis. As alternativas condicionais aparecem separadamente. Chaves marcam expressões resolvidas no runtime, incluindo nomes de usuário, dados do banco e conteúdo localizado por biblioteca. A tabela de fontes inclui catálogos locais candidatos usados por expressões. A capitalização descreve o literal e o CSS conhecido no nó/filho. Title Case é inferido pelas iniciais de palavras relevantes e pode incluir nomes próprios. Termos ingleses incluem empréstimos usuais, identificados como ocorrência textual.

| Grupo | Linhas distintas do inventário |
| --- | --- |
| Ação | 219 |
| Título visual / rótulo | 59 |
| Título | 152 |
| Ação / ícone | 1 |
| aria-label | 61 |
| title | 35 |
| Fonte de título/rótulo parametrizado | 364 |
| Título HTML | 12 |
| Ação HTML | 5 |

## Mistura de inglês com português na interface

| Texto ou termos | Onde aparecem | Contexto |
| --- | --- | --- |
| Home e Skills | src/components/layout/Sidebar.tsx · src/components/layout/BottomNav.tsx | Mesma navegação com Missões, Chefões, Inventário e Configurações. |
| Skills e skill | src/pages/Landing.tsx · src/pages/Skills.tsx · src/components/skills/AddSkillDialog.tsx | Vocabulário coexistente com Árvore de Habilidades. |
| Boss | src/pages/BossDetail.tsx | O mesmo domínio é chamado Chefões no menu. |
| Gameplay | src/pages/settings/GameplaySettings.tsx | Título inglês sobre conteúdo em português. |
| Hunter Neon, Nature e Minimal | src/contexts/ThemeContext.tsx · src/components/theme/ThemeSelector.tsx | Subtítulos de temas exibidos com nomes portugueses. |
| 404 e retorno em inglês | src/pages/NotFound.tsx | Mensagem e link de retorno em inglês na rota de erro. |
| Check-in, Ranking, Quiz, Skin | src/pages/Dashboard.tsx · src/pages/Ranking.tsx · src/components/bosses/BossQuizDialog.tsx · src/components/theme/ThemeSelector.tsx | Empréstimos e termos de produto em telas em português. |

## Inventário por texto

| Texto / expressão | Uso | Capitalização na origem | Transformação CSS identificada | Termos em inglês | Ocorrências |
| --- | --- | --- | --- | --- | --- |
| - | Ação | Sem letras | — | — | `src/components/diet/FoodDialog.tsx:56`, `src/pages/settings/ProfileSettings.tsx:274`, `src/pages/settings/ProfileSettings.tsx:308` |
| — | Título visual / rótulo | Sem letras | — | — | `src/pages/Dashboard.tsx:137` |
| ??? | Título | Sem letras | Caixa alta CSS | — | `src/pages/Bosses.tsx:246` |
| (sem rótulo textual direto) | Ação / ícone | Minúsculas | — | — | `src/components/achievements/GlobalAchievementPopup.tsx:114`, `src/components/auth/SetPassword.tsx:109`, `src/components/auth/SetPassword.tsx:131`, `src/components/bosses/BossQuizDialog.tsx:476`, `src/components/onboarding/OnboardingWizard.tsx:992`, `src/components/settings/SettingsCard.tsx:22`, `src/components/skills/AddSkillDialog.tsx:64`, `src/pages/Achievements.tsx:291`, `src/pages/Diet.tsx:399`, `src/pages/MealDetail.tsx:179`, `src/pages/settings/AccountSettings.tsx:109`, `src/pages/TrainingDay.tsx:606` |
| {a.icon} {a.label} | Ação | Dinâmico | — | — | `src/pages/settings/GameplaySettings.tsx:72` |
| {a.label} | Ação | Dinâmico | — | — | `src/components/diet/DietPlanDialog.tsx:299` |
| {a.label} | Título visual / rótulo | Dinâmico | — | — | `src/pages/settings/GameplaySettings.tsx:83` |
| {achievement.name} | Ação | Dinâmico | — | — | `src/pages/Achievements.tsx:193` |
| {achievement.name} | Título | Dinâmico | — | — | `src/pages/Achievements.tsx:313` |
| {area.label.toLocaleLowerCase('pt-BR').replace(/^./, c =&gt; c.toLocaleUpperCase('pt-BR'))} | Ação | Dinâmico | — | — | `src/components/dashboard/DailyMissionFilters.tsx:34` |
| {AREAS.find(area =&gt; area.id === id)?.label} | Ação | Dinâmico | — | — | `src/components/dashboard/DailyMissionFilters.tsx:81` |
| {c.icon} {c.label} | Ação | Dinâmico | — | — | `src/pages/settings/GameplaySettings.tsx:51` |
| {c.label} | Título visual / rótulo | Dinâmico | — | — | `src/pages/settings/GameplaySettings.tsx:62` |
| {c.name.toUpperCase()} | Ação | Dinâmico | — | — | `src/components/onboarding/OnboardingWizard.tsx:1277` |
| {cat.label} • {e.readingMinutes} min de leitura | Ação | Minúsculas | — | — | `src/pages/Journal.tsx:223` |
| {cfg.label} | Título | Dinâmico | Caixa alta CSS | — | `src/components/missions/AreaMissionsView.tsx:169` |
| {cfg.label} | Título visual / rótulo | Dinâmico | — | — | `src/pages/Missions.tsx:200` |
| {cfg.label} Missões em andamento: {count} | Ação | Sentence case | — | — | `src/pages/Missions.tsx:188` |
| {classLabel} | Título visual / rótulo | Dinâmico | Caixa alta CSS | — | `src/pages/settings/SettingsHub.tsx:63` |
| {column} | Ação | Dinâmico | — | — | `src/components/dashboard/EnergyHistoryCard.tsx:83`, `src/components/diet/WaterIntake.tsx:112` |
| {count} skills | Ação | Minúsculas | — | skills | `src/pages/Skills.tsx:216` |
| {ctaLabel} | Ação | Dinâmico | Caixa alta CSS | — | `src/pages/Landing.tsx:107`, `src/pages/Landing.tsx:130`, `src/pages/Landing.tsx:195` |
| {customTrigger ?? &lt;Button&gt;&lt;Plus aria-hidden="true" /&gt; Criar Nova Missão&lt;/Button&gt;} | Ação | Dinâmico | — | — | `src/components/missions/CreateMissionDialog.tsx:197` |
| {d.full} | aria-label | Dinâmico | — | — | `src/components/training/TrainingPlanDialog.tsx:259` |
| {d.label} | Ação | Dinâmico | Caixa alta CSS | — | `src/components/training/TrainingPlanDialog.tsx:259` |
| {d.label} | Título visual / rótulo | Dinâmico | — | — | `src/pages/Missions.tsx:158` |
| {d} | Título visual / rótulo | Dinâmico | Caixa alta CSS | — | `src/pages/Agenda.tsx:227` |
| {DAY_LABELS[d]} {musclesForDay(d)} | Ação | Dinâmico | — | — | `src/pages/Training.tsx:226` |
| {DAY_LABELS[day] \|\| day} | Título | Dinâmico | Caixa alta CSS | — | `src/pages/TrainingDay.tsx:384` |
| {day.label} | Ação | Dinâmico | — | — | `src/components/missions/CreateMissionDialog.tsx:285` |
| {day.name} | aria-label | Dinâmico | — | — | `src/components/missions/CreateMissionDialog.tsx:285` |
| {dayData.day} | Ação | Dinâmico | — | — | `src/pages/BossDetail.tsx:324` |
| {dayData.day} {dateLabel} | Ação | Dinâmico | — | — | `src/pages/BossDetail.tsx:324` |
| {description}, {value === null ? 'sem registro' : litersLabel(value)} | aria-label | Dinâmico | — | — | `src/components/diet/WaterIntake.tsx:112` |
| {detailsItem.name} | Título | Dinâmico | Caixa alta CSS | — | `src/pages/Shop.tsx:437` |
| {DIFFICULTIES[id - 1]} | Ação | Dinâmico | — | — | `src/components/dashboard/DailyMissionFilters.tsx:80` |
| {difficulty?.label ?? '—'} | Ação | Dinâmico | — | — | `src/components/missions/MissionListRow.tsx:19` |
| {difficultyLabels[boss.difficulty]} | Ação | Dinâmico | — | — | `src/pages/Bosses.tsx:187` |
| {difficultyLabels[boss.difficulty]} Em Batalha | Ação | Sentence case | — | — | `src/pages/Bosses.tsx:187` |
| {displayName} | Título | Dinâmico | Caixa alta CSS | — | `src/pages/BossDetail.tsx:116`, `src/pages/BossDetail.tsx:456`, `src/pages/Bosses.tsx:246` |
| {e.title} | Título | Dinâmico | — | — | `src/pages/Journal.tsx:241` |
| {emoji} | Ação | Dinâmico | — | — | `src/components/skills/AddSkillDialog.tsx:108` |
| {error} | title | Dinâmico | — | — | `src/components/dashboard/CharacterCard.tsx:105` |
| {exercise.name} | Título | Dinâmico | Caixa alta CSS | — | `src/components/training/ExerciseCard.tsx:61`, `src/pages/TrainingDay.tsx:742` |
| {f.label} | Ação | Dinâmico | — | — | `src/components/missions/AreaMissionsView.tsx:221`, `src/pages/Achievements.tsx:108` |
| {feature.title} | Título | Dinâmico | Caixa alta CSS | — | `src/pages/Landing.tsx:162` |
| {format(d, 'd')} | Ação | Dinâmico | — | — | `src/pages/Agenda.tsx:246` |
| {format(d, 'dd')} {format(d, 'MMM', { locale: ptBR }).replace('.', '')} | Ação | Mista | — | — | `src/pages/Journal.tsx:223` |
| {format(d, "d 'de' MMMM 'de' yyyy", { locale: ptBR }) + (dayEvents.length === 0 ? ', sem compromissos' : `, ${dayEvents.length} ${dayEvents.length === 1 ? 'compromisso' : 'compromissos'}`)} | aria-label | Mista | — | — | `src/pages/Agenda.tsx:246` |
| {format(date, "dd 'de' MMMM", { locale: ptBR })} | Título | Mista | — | — | `src/pages/Agenda.tsx:294` |
| {format(date, "dd/MM/yyyy", { locale: ptBR })} | Ação | Mista | — | — | `src/components/inventory/AddTransactionDialog.tsx:217` |
| {format(form.deadline, 'dd/MM/yyyy')} | Ação | Dinâmico | — | — | `src/components/missions/CreateMissionDialog.tsx:305` |
| {format(parseISO(date), "dd/MM/yyyy", { locale: ptBR })} | Ação | Mista | — | — | `src/components/agenda/AddEventDialog.tsx:224` |
| {format(selectedDay, 'dd/MM')} | Ação | Dinâmico | — | — | `src/pages/Agenda.tsx:278` |
| {formatHistoryDate(selectedLog.date)} | title | Dinâmico | — | — | `src/pages/TrainingDay.tsx:672` |
| {formatShortHistoryDate(log.date)} | Título visual / rótulo | Dinâmico | Caixa alta CSS | — | `src/pages/TrainingDay.tsx:661` |
| {formatShortHistoryDate(log.date)} Concluído | Ação | Sentence case | Caixa alta em filho | — | `src/pages/TrainingDay.tsx:650` |
| {formatShortHistoryDate(log.date)} Encerrado | Ação | Sentence case | Caixa alta em filho | — | `src/pages/TrainingDay.tsx:650` |
| {formattedBirthDate \|\| &lt;span className="text-muted-foreground"&gt;dd/mm/aaaa&lt;/span&gt;} | Ação | Dinâmico | — | — | `src/components/training/TrainingPlanDialog.tsx:212`, `src/pages/settings/ProfileSettings.tsx:245` |
| {formattedBirthDate} | Ação | Dinâmico | — | — | `src/components/diet/DietPlanDialog.tsx:242` |
| {g.label} | Ação | Dinâmico | — | — | `src/components/diet/DietPlanDialog.tsx:321` |
| {i} | Ação | Dinâmico | — | — | `src/components/dashboard/EnergyCheckin.tsx:211` |
| {icon} | Ação | Dinâmico | — | — | `src/pages/Dashboard.tsx:504` |
| {item.label} | Ação | Dinâmico | — | — | `src/components/inventory/ResourceBag.tsx:106`, `src/components/layout/BottomNav.tsx:38`, `src/components/layout/Sidebar.tsx:58` |
| {item.name} | Título | Dinâmico | Caixa alta CSS | — | `src/pages/Shop.tsx:154` |
| {label} | Ação | Dinâmico | — | — | `src/components/dashboard/DailyMissionFilters.tsx:30`, `src/components/dashboard/EnergyHistoryCard.tsx:116`, `src/components/diet/WaterIntake.tsx:151`, `src/components/missions/MissionFilterBands.tsx:41`, `src/components/missions/MissionFilterBands.tsx:42`, `src/pages/Journal.tsx:99` |
| {label} | aria-label | Dinâmico | — | — | `src/components/dashboard/EnergyHistoryCard.tsx:83`, `src/components/missions/MissionFilterBands.tsx:26`, `src/components/missions/MissionFilterBands.tsx:34` |
| {label} | Título visual / rótulo | Dinâmico | Caixa alta CSS | — | `src/components/training/AddExerciseDialog.tsx:43`, `src/components/training/TrainingPlanDialog.tsx:72`, `src/pages/Ranking.tsx:290`, `src/pages/settings/StatisticsSettings.tsx:16`, `src/pages/TrainingDay.tsx:769` |
| {label}{used}{AREA_SHORT[id]} | Ação | Dinâmico | — | — | `src/components/missions/MissionFilterBands.tsx:34` |
| {label}{used}/{limit ?? '∞'}{item.short} | Ação | Dinâmico | — | — | `src/components/missions/MissionFilterBands.tsx:26` |
| {LOADING_MESSAGES[loadingMsgIdx]} | Título visual / rótulo | Dinâmico | Caixa alta CSS | — | `src/components/bosses/BossQuizDialog.tsx:394` |
| {m.name} | Título | Dinâmico | — | — | `src/components/missions/AreaMissionsView.tsx:283` |
| {m.name} | Ação | Dinâmico | — | — | `src/components/training/MuscleSelectorDialog.tsx:65` |
| {m.name} | aria-label | Dinâmico | — | — | `src/components/training/MuscleSelectorDialog.tsx:65` |
| {meal.name} | Título visual / rótulo | Dinâmico | Caixa alta CSS | — | `src/pages/Diet.tsx:400` |
| {meal.name} | Título | Dinâmico | Caixa alta CSS | — | `src/pages/MealDetail.tsx:76` |
| {mission.name} | Título | Dinâmico | — | — | `src/pages/MissionDetail.tsx:58` |
| {openArea.label.toUpperCase()} | Título visual / rótulo | Dinâmico | — | — | `src/pages/Skills.tsx:306` |
| {opt.label} | Ação | Dinâmico | — | — | `src/components/bosses/BossQuizDialog.tsx:513` |
| {option.label} | Ação | Dinâmico | — | — | `src/components/dashboard/DailyMissionFilters.tsx:26`, `src/components/inventory/AddTransactionDialog.tsx:171` |
| {p.label} | Ação | Dinâmico | Caixa alta CSS | — | `src/pages/Ranking.tsx:120` |
| {popup.name} | Título | Dinâmico | — | — | `src/components/achievements/GlobalAchievementPopup.tsx:159` |
| {rangeLabel} | Ação | Dinâmico | — | — | `src/components/inventory/ResourceBag.tsx:88` |
| {RARITY_META[filter].label} | Título | Dinâmico | Caixa alta CSS | — | `src/pages/Achievements.tsx:130` |
| {s.label} | Ação | Dinâmico | Caixa alta em filho | — | `src/pages/Inventory.tsx:135` |
| {s.label} | Título visual / rótulo | Dinâmico | Caixa alta CSS | — | `src/pages/Inventory.tsx:150` |
| {s} | Ação | Dinâmico | — | — | `src/components/diet/MealDialog.tsx:59` |
| {section.title} | Título | Dinâmico | Caixa alta CSS | — | `src/pages/Privacy.tsx:111` |
| {statusLabel} {difficulty?.label ?? '—'} | Ação | Dinâmico | — | — | `src/components/missions/MissionListRow.tsx:19` |
| {streakRewardState.total_fragments.toLocaleString('pt-BR')} | Título visual / rótulo | Dinâmico | — | — | `src/pages/Dashboard.tsx:137` |
| {theme.icon} {theme.name} | Ação | Dinâmico | — | — | `src/components/theme/ThemeSelector.tsx:11` |
| {theme.name} | Título visual / rótulo | Dinâmico | — | — | `src/components/theme/ThemeSelector.tsx:45` |
| {TIMES.find(item =&gt; item.id === id)?.label} | Ação | Dinâmico | — | — | `src/components/dashboard/DailyMissionFilters.tsx:79` |
| {title} | Título visual / rótulo | Dinâmico | Caixa alta CSS | — | `src/components/settings/SettingsCard.tsx:43` |
| {title} | Título | Dinâmico | Caixa alta em filho | — | `src/components/settings/SettingsHeader.tsx:25` |
| {title} | Título | Dinâmico | — | — | `src/components/ui/toaster.tsx:13` |
| {title} | Título | Dinâmico | Caixa alta CSS | — | `src/pages/Dashboard.tsx:509`, `src/pages/Landing.tsx:234`, `src/pages/settings/StatisticsSettings.tsx:25`, `src/pages/TrainingDay.tsx:715` |
| {titleLabel} | Título | Dinâmico | Caixa alta CSS | — | `src/components/inventory/AddTransactionDialog.tsx:148` |
| {totalDone}/{totalSets} | Ação | Dinâmico | — | — | `src/components/training/ExerciseCard.tsx:54` |
| {totalDone}/{totalSets} | Título visual / rótulo | Dinâmico | Caixa alta CSS | — | `src/components/training/ExerciseCard.tsx:73` |
| {toTitleCase(user.name \|\| 'Não informado')} | Título | Dinâmico | — | — | `src/pages/Training.tsx:143` |
| {trigger ?? ( &lt;Button className="rounded-full bg-gradient-to-r from-primary to-accent font-display uppercase tracking-wider"&gt; &lt;Plus className="mr-1 h-4 w-4" /&gt; Adicionar &lt;/Button&gt; )} | Ação | Dinâmico | — | — | `src/components/agenda/AddEventDialog.tsx:176` |
| {trigger} | Ação | Dinâmico | — | — | `src/components/dashboard/DailyMissionFilters.tsx:61`, `src/components/dashboard/DailyMissionFilters.tsx:65`, `src/components/missions/MissionLimitsInfo.tsx:17`, `src/components/missions/MissionLimitsInfo.tsx:20` |
| {user.name \|\| 'Guerreiro'} | Título | Dinâmico | — | — | `src/pages/settings/SettingsHub.tsx:60` |
| {user.name.toLowerCase().replace(/(^\|\s)\p{L}/gu, (c) =&gt; c.toUpperCase())} | Título | Mista | — | — | `src/pages/Dashboard.tsx:202` |
| {user.name} | Título | Dinâmico | — | — | `src/components/dashboard/CharacterCard.tsx:89` |
| {user.name} | Título visual / rótulo | Dinâmico | — | — | `src/pages/Bosses.tsx:93` |
| {user.title} | Título visual / rótulo | Dinâmico | Caixa alta CSS | — | `src/components/dashboard/CharacterCard.tsx:42` |
| {viewing.title} | Título | Dinâmico | — | — | `src/pages/Journal.tsx:312` |
| + | Ação | Sem letras | — | — | `src/components/diet/FoodDialog.tsx:74`, `src/pages/settings/ProfileSettings.tsx:292`, `src/pages/settings/ProfileSettings.tsx:326` |
| ✅ CONCLUIR | Ação | Caixa alta | — | — | `src/pages/Dashboard.tsx:426` |
| ✏️ Registro atualizado | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/inventory/AddTransactionDialog.tsx:118` |
| ✖ FALHEI | Ação | Caixa alta | — | — | `src/pages/Dashboard.tsx:440` |
| 🏆 VITÓRIA! | Título visual / rótulo | Caixa alta | — | — | `src/pages/BossDetail.tsx:436` |
| 💀 DERROTA | Título visual / rótulo | Caixa alta | — | — | `src/pages/BossDetail.tsx:436` |
| 🛡️ Você possui {streakState.streak_shields} escudo de constância no inventário | Título visual / rótulo | Sentence case | — | — | `src/pages/Shop.tsx:306` |
| 🛡️ Você possui {streakState.streak_shields} escudos de constância no inventário | Título visual / rótulo | Sentence case | — | — | `src/pages/Shop.tsx:306` |
| 1 a 6 meses | Fonte de título/rótulo parametrizado | Minúsculas | — | — | `src/components/bosses/BossQuizDialog.tsx:82` |
| 1. Dados que coletamos | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Privacy.tsx:7` |
| 1. Dados que coletamos | Título HTML | Sentence case | — | — | `public/privacy/index.html:159` |
| 2. Como usamos seus dados | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Privacy.tsx:16` |
| 2. Como usamos seus dados | Título HTML | Sentence case | — | — | `public/privacy/index.html:166` |
| 3. Integração com Google Agenda | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Privacy.tsx:24` |
| 3. Integração com Google Agenda | Título HTML | Sentence case | — | — | `public/privacy/index.html:172` |
| 30 dias | Fonte de título/rótulo parametrizado | Minúsculas | — | — | `src/components/dashboard/EnergyHistoryCard.tsx:18`, `src/components/diet/WaterIntake.tsx:13` |
| 4. Compartilhamento de dados | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Privacy.tsx:36` |
| 4. Compartilhamento de dados | Título HTML | Sentence case | — | — | `public/privacy/index.html:182` |
| 404 | Título | Sem letras | — | — | `src/pages/NotFound.tsx:14` |
| 5. Segurança e armazenamento | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Privacy.tsx:45` |
| 5. Segurança e armazenamento | Título HTML | Sentence case | — | — | `public/privacy/index.html:189` |
| 6 meses a 1 ano | Fonte de título/rótulo parametrizado | Minúsculas | — | — | `src/components/bosses/BossQuizDialog.tsx:83` |
| 6. Seus direitos | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Privacy.tsx:55` |
| 6. Seus direitos | Título HTML | Sentence case | — | — | `public/privacy/index.html:196` |
| 7 dias | Fonte de título/rótulo parametrizado | Minúsculas | — | — | `src/components/dashboard/EnergyHistoryCard.tsx:17`, `src/components/diet/WaterIntake.tsx:12` |
| Abandonar Batalha | Ação | Sentence case | Caixa alta CSS | — | `src/pages/BossDetail.tsx:237` |
| Abandonar Batalha? | Título | Sentence case | Caixa alta CSS | — | `src/pages/BossDetail.tsx:606` |
| Abrir loja | aria-label | Sentence case | — | — | `src/pages/Dashboard.tsx:145` |
| Ação Antes da Motivação | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/bossData.ts:170` |
| Ação diária | Título | Sentence case | — | — | `src/components/missions/MissionDailySteps.tsx:19` |
| Ação Imediata em 5s | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/bosses/BossQuizDialog.tsx:321` |
| Acessar Bestiário | Ação | Title Case | — | — | `src/pages/BossDetail.tsx:175` |
| Acesso protegido | title | Sentence case | — | — | `src/pages/Landing.tsx:179` |
| Acumulador | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:170` |
| Adicionar | Ação | Sentence case | Caixa alta CSS | — | `src/components/agenda/AddEventDialog.tsx:178` |
| Adicionar | Ação | Sentence case | — | — | `src/components/inventory/AddTransactionDialog.tsx:290`, `src/components/skills/AddSkillDialog.tsx:62`, `src/components/skills/AddSkillDialog.tsx:129` |
| Adicionar etapa | Ação | Sentence case | — | — | `src/components/missions/CreateMissionDialog.tsx:264` |
| Adicionar evento | aria-label | Sentence case | — | — | `src/pages/Agenda.tsx:311` |
| Adicionar novo exercício | Ação | Sentence case | Caixa alta CSS | — | `src/pages/TrainingDay.tsx:499` |
| Adicionar refeição | Ação | Sentence case | Caixa alta CSS | — | `src/pages/Diet.tsx:420` |
| Adicionar série | aria-label | Sentence case | — | — | `src/components/training/ExerciseCard.tsx:170` |
| Agenda | Título | Sentence case | Caixa alta CSS | — | `src/pages/Agenda.tsx:182` |
| Agenda | title | Sentence case | — | — | `src/pages/settings/StatisticsSettings.tsx:84` |
| Agenda | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Inventory.tsx:35`, `src/pages/Landing.tsx:40` |
| Ajuda | aria-label | Sentence case | — | — | `src/pages/Skills.tsx:179` |
| Além dos Limites | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:202` |
| Algumas vezes | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/bosses/BossQuizDialog.tsx:113` |
| Algumas vezes por semana | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/bosses/BossQuizDialog.tsx:92` |
| Alimentação | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/mockData.ts:31` |
| Alimentação Estratégica | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:114` |
| Altura | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Profile.tsx:69` |
| Ambiente Blindado | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/bossData.ts:31` |
| Ambiente Sem Distrações | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/bossData.ts:171` |
| Amuleto da Sabedoria | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/mockData.ts:71` |
| Aparência | Título | Sentence case | — | — | `src/components/theme/ThemeSelector.tsx:57` |
| Aparência | title | Sentence case | — | — | `src/pages/settings/AppearanceSettings.tsx:10`, `src/pages/settings/SettingsHub.tsx:91` |
| Aparência | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/mockData.ts:30` |
| Aplicar | Ação | Sentence case | Caixa alta CSS | — | `src/pages/Journal.tsx:397` |
| Aplicar | Ação | Sentence case | — | — | `src/pages/settings/GameplaySettings.tsx:102` |
| Aplicar período | Ação | Sentence case | — | — | `src/components/dashboard/EnergyHistoryCard.tsx:145` |
| Aprendiz do Conhecimento | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:146` |
| APRIMORE SUAS SKILLS | Título | Caixa alta | — | skills | `src/pages/Skills.tsx:205` |
| Arcano | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/contexts/ThemeContext.tsx:46` |
| Área {area.label} | Ação | Sentence case | — | — | `src/components/missions/MissionListRow.tsx:19` |
| Área Espiritual | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/components/missions/AreaMissionsView.tsx:57`, `src/components/onboarding/OnboardingWizard.tsx:63` |
| Área Financeira | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/components/missions/AreaMissionsView.tsx:59`, `src/components/onboarding/OnboardingWizard.tsx:65` |
| Área Física | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/components/missions/AreaMissionsView.tsx:55`, `src/components/onboarding/OnboardingWizard.tsx:61` |
| Área Mental | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/components/missions/AreaMissionsView.tsx:56`, `src/components/onboarding/OnboardingWizard.tsx:62` |
| Área Principal de Evolução | Título | Title Case | Caixa alta CSS | — | `src/pages/settings/GameplaySettings.tsx:69` |
| Área Profissional | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/components/missions/AreaMissionsView.tsx:58`, `src/components/onboarding/OnboardingWizard.tsx:64` |
| ÁREAS DE DESENVOLVIMENTO | Título | Caixa alta | — | — | `src/pages/Missions.tsx:179` |
| Arqueiro | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/settings/GameplaySettings.tsx:15` |
| Arquiteto do Patrimônio | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:211` |
| Arquiteto Mental | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:149` |
| Árvore de Habilidades | Título | Title Case | Caixa alta CSS | — | `src/pages/Dashboard.tsx:256` |
| ÁRVORE DE HABILIDADES | Título | Caixa alta | — | — | `src/pages/Skills.tsx:188` |
| Assassino | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/settings/GameplaySettings.tsx:13` |
| Assassino de Lendas | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:185` |
| Assinatura Inativa | Título | Title Case | Caixa alta CSS | — | `src/pages/InactiveSubscription.tsx:23` |
| Ataque Básico | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/components/bosses/BossQuizDialog.tsx:270`, `src/components/bosses/BossQuizDialog.tsx:271`, `src/components/bosses/BossQuizDialog.tsx:272`, `src/components/bosses/BossQuizDialog.tsx:273` |
| Ativa | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/pages/settings/AccountSettings.tsx:105` |
| ATIVA | Fonte de título/rótulo parametrizado | Caixa alta | — | — | `src/components/missions/AreaMissionsView.tsx:260` |
| Ativação / Renovação | Título visual / rótulo | Title Case | Caixa alta CSS | — | `src/pages/settings/AccountSettings.tsx:78` |
| Ativas | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/AreaMissionsView.tsx:143` |
| Atleta | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:109` |
| Atleta da Reconstrução | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:140` |
| Atrasado | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Agenda.tsx:73` |
| Atrasados {counts.overdue} | Ação | Sentence case | — | — | `src/pages/Agenda.tsx:192` |
| Atrasados × | Ação | Sentence case | — | — | `src/pages/Agenda.tsx:283` |
| Atrasados: {counts.overdue} {counts.overdue === 1 ? 'compromisso pendente' : 'compromissos pendentes'} de qualquer data | aria-label | Sentence case | — | — | `src/pages/Agenda.tsx:192` |
| Atualizar Plano de Dieta | Ação | Title Case | Caixa alta CSS | — | `src/pages/Diet.tsx:341` |
| Aumentar | aria-label | Sentence case | — | — | `src/components/diet/DietPlanDialog.tsx:94` |
| Aumentar {label} | aria-label | Sentence case | — | — | `src/components/training/AddExerciseDialog.tsx:69`, `src/components/training/TrainingPlanDialog.tsx:98` |
| Autocontrole | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/mockData.ts:50` |
| Automatizado | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:191` |
| AventureiroBravo | Fonte de título/rótulo parametrizado | PascalCase | — | — | `src/data/mockData.ts:83` |
| Azul | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/contexts/ThemeContext.tsx:27` |
| Batalhas em Andamento | title | Title Case | — | — | `src/pages/Dashboard.tsx:381` |
| Berserker | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/contexts/ThemeContext.tsx:37` |
| Bloqueado | Ação | Sentence case | Caixa alta CSS | — | `src/pages/Shop.tsx:179` |
| Bloqueadores | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Inventory.tsx:50` |
| Bolha Colossal | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/bossData.ts:95` |
| Brilhante | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/dashboard/StreakRewardScreen.tsx:25` |
| Buscador | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:153` |
| Caçador | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:95` |
| CaçadorDeSonhos | Fonte de título/rótulo parametrizado | PascalCase | — | — | `src/data/mockData.ts:78` |
| Cálice da Constância | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:133` |
| Calorias | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/MealDetail.tsx:56` |
| Campeão do Reino | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:128` |
| Cancelar | Ação | Sentence case | — | — | `src/components/inventory/AddTransactionDialog.tsx:261`, `src/components/inventory/AddTransactionDialog.tsx:304`, `src/components/journal/JournalEntryDialog.tsx:117`, `src/components/missions/AreaMissionsView.tsx:329`, `src/components/skills/AddSkillDialog.tsx:126`, `src/pages/BossDetail.tsx:629`, `src/pages/BossDetail.tsx:649`, `src/pages/Bosses.tsx:352`, `src/pages/Journal.tsx:359`, `src/pages/Training.tsx:269` |
| Cancelar | Ação | Sentence case | Caixa alta CSS | — | `src/pages/Shop.tsx:379` |
| Cancelar Geração | Ação | Title Case | — | — | `src/components/bosses/BossQuizDialog.tsx:399` |
| Carboidratos | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Diet.tsx:194`, `src/pages/MealDetail.tsx:57` |
| Carregando refeição... | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/pages/MealDetail.tsx:27` |
| Central de ajuda | title | Sentence case | — | — | `src/pages/settings/SupportSettings.tsx:17` |
| Chama Inicial | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:79` |
| CHECK-IN DIÁRIO | Título | Caixa alta | — | check-in | `src/components/dashboard/EnergyCheckin.tsx:199` |
| Chefões | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/layout/BottomNav.tsx:18`, `src/components/layout/Sidebar.tsx:20`, `src/pages/Landing.tsx:35` |
| CHEFÕES | Título | Caixa alta | Caixa alta CSS | — | `src/pages/Bosses.tsx:66` |
| Cinza | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/contexts/ThemeContext.tsx:63` |
| Clareza de Objetivos | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/bossData.ts:168` |
| Classe Principal | Título | Title Case | Caixa alta CSS | — | `src/pages/settings/GameplaySettings.tsx:48` |
| Classifique Suas Skills: | Título | Title Case | — | skills | `src/components/onboarding/OnboardingWizard.tsx:951` |
| Colecionador de Troféus | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:180` |
| Comandante | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:164` |
| Como funcionam as skills? | Título | Sentence case | — | skills | `src/pages/Skills.tsx:266` |
| Compromissos | Título | Sentence case | Caixa alta CSS | — | `src/pages/Agenda.tsx:275` |
| Compromissos | title | Sentence case | — | — | `src/pages/Dashboard.tsx:269` |
| Comum | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:243`, `src/pages/Achievements.tsx:16` |
| Comunicação | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/mockData.ts:39` |
| Comunidade | title | Sentence case | — | — | `src/pages/settings/SettingsHub.tsx:94` |
| CONCLUÍDA | Fonte de título/rótulo parametrizado | Caixa alta | — | — | `src/components/missions/AreaMissionsView.tsx:257` |
| Concluídas | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/AreaMissionsView.tsx:144` |
| Concluído | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Agenda.tsx:67` |
| Concluir | Ação | Sentence case | — | — | `src/components/dashboard/DailyMissionRow.tsx:67`, `src/components/ui/reorder-button.tsx:13` |
| Concluir {evt.name} | aria-label | Sentence case | — | — | `src/pages/Dashboard.tsx:308` |
| Concluir ação | Ação | Sentence case | — | — | `src/pages/BossDetail.tsx:371` |
| Concluir ação diária | Ação | Sentence case | — | — | `src/components/missions/MissionDailySteps.tsx:77` |
| Concluir ação diária: {mission.name} | aria-label | Sentence case | — | — | `src/components/dashboard/DailyMissionRow.tsx:67` |
| Conectando... | Ação | Sentence case | — | — | `src/pages/settings/IntegrationsSettings.tsx:61` |
| Conectar | Ação | Sentence case | — | — | `src/pages/settings/IntegrationsSettings.tsx:61` |
| Conexão | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/mockData.ts:51` |
| Configurações | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/layout/BottomNav.tsx:21`, `src/components/layout/Sidebar.tsx:23` |
| CONFIGURAÇÕES | Título | Caixa alta | — | — | `src/pages/settings/SettingsHub.tsx:32` |
| Configurar Plano Alimentar | Título | Title Case | Caixa alta CSS | — | `src/components/diet/DietPlanDialog.tsx:199` |
| Configurar Treino | Título | Title Case | Caixa alta CSS | — | `src/components/training/TrainingPlanDialog.tsx:196` |
| Confirmar | Ação | Sentence case | Caixa alta CSS | — | `src/pages/Shop.tsx:386` |
| CONFIRMAR | Ação | Caixa alta | — | — | `src/components/dashboard/EnergyCheckin.tsx:270` |
| CONFIRMAR PERSONAGEM | Ação | Caixa alta | — | — | `src/components/onboarding/OnboardingWizard.tsx:878` |
| Confirmar resgate | Título | Sentence case | Caixa alta CSS | — | `src/pages/Shop.tsx:365` |
| Conhecimento | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/mockData.ts:60` |
| Conquistador | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:102` |
| Conquistador Épico | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:182` |
| Conquistador Lendário | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:184` |
| Conquistas | Título | Sentence case | Caixa alta CSS | — | `src/pages/Achievements.tsx:59` |
| Conquistas | title | Sentence case | — | — | `src/pages/settings/StatisticsSettings.tsx:110` |
| Conquistas | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Inventory.tsx:36`, `src/pages/Landing.tsx:65` |
| Consciência Ativa | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/components/bosses/BossQuizDialog.tsx:320` |
| Constância Inabalável | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/components/bosses/BossQuizDialog.tsx:323` |
| Construtor | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:163` |
| Construtor de Patrimônio | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:173`, `src/data/achievementsData.ts:207` |
| Consumíveis | Título | Sentence case | Caixa alta CSS | — | `src/pages/Shop.tsx:260` |
| Conta | title | Sentence case | — | — | `src/pages/settings/AccountSettings.tsx:64`, `src/pages/settings/SettingsHub.tsx:96` |
| Contato | Título | Sentence case | Caixa alta CSS | — | `src/pages/Privacy.tsx:125`, `src/pages/Terms.tsx:64` |
| Contato | Título HTML | Sentence case | — | — | `public/privacy/index.html:203` |
| Continuar | Ação | Sentence case | Caixa alta CSS | — | `src/components/training/WorkoutResultDialog.tsx:150`, `src/pages/Dashboard.tsx:335` |
| CONTINUAR | Ação | Caixa alta | — | — | `src/components/dashboard/StreakRewardScreen.tsx:320`, `src/components/onboarding/OnboardingWizard.tsx:604`, `src/components/onboarding/OnboardingWizard.tsx:684`, `src/components/onboarding/OnboardingWizard.tsx:999` |
| Continuar Jornada | Ação | Title Case | — | — | `src/components/achievements/GlobalAchievementPopup.tsx:183` |
| Continuar Jornada | Ação | Title Case | Caixa alta CSS | — | `src/components/ui/LevelUpOverlay.tsx:192` |
| Continue sua jornada. | Título | Sentence case | — | continue | `src/pages/Landing.tsx:189` |
| Controle | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/mockData.ts:58` |
| Copo {slot + 1}, 500 ml | aria-label | Sentence case | — | — | `src/components/diet/WaterIntake.tsx:172` |
| Coqueteleira da Ascensão | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:132` |
| Coragem | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:198` |
| Corpo Desperto | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:137` |
| Corpo em Evolução | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:138` |
| Corpo em Movimento | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:108` |
| Corpo Lendário | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:142` |
| Corrente da Recompensa Rápida | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/bossData.ts:24` |
| Criar evento | Título | Sentence case | — | — | `src/components/agenda/AddEventDialog.tsx:193` |
| Criar evento | Ação | Sentence case | — | — | `src/components/agenda/AddEventDialog.tsx:286` |
| CRIAR MEU PERSONAGEM | Ação | Caixa alta | — | — | `src/components/onboarding/OnboardingWizard.tsx:838` |
| Criar missão | Título | Sentence case | — | — | `src/components/missions/CreateMissionDialog.tsx:209` |
| Criar Missão | Ação | Title Case | — | — | `src/components/missions/CreateMissionDialog.tsx:348` |
| Criar Nova Missão | Ação | Title Case | — | — | `src/components/missions/CreateMissionDialog.tsx:198` |
| CRIAR NOVA MISSÃO | Ação | Caixa alta | — | — | `src/components/missions/AreaMissionsView.tsx:193` |
| Criar Novo Boss | Título | Title Case | Caixa alta CSS | boss | `src/components/bosses/BossQuizDialog.tsx:412` |
| Criar Novo Boss | Ação | Title Case | Caixa alta CSS | boss | `src/pages/Bosses.tsx:126` |
| Criar primeiro registro | Ação | Sentence case | Caixa alta CSS | — | `src/pages/Journal.tsx:194` |
| Criar refeição | Ação | Sentence case | Caixa alta CSS | — | `src/components/diet/MealDialog.tsx:79` |
| CRIAR SENHA | Título | Caixa alta | Caixa alta CSS | — | `src/components/auth/SetPassword.tsx:85` |
| Cristal de Foco | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/mockData.ts:67` |
| Cronista | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:119` |
| Cumprido | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/MissionHistoryCalendar.tsx:13` |
| Curandeiro | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/onboarding/OnboardingWizard.tsx:53` |
| D | Fonte de título/rótulo parametrizado | Caixa alta | — | — | `src/components/training/TrainingPlanDialog.tsx:35` |
| Dados da Assinatura | Título | Title Case | Caixa alta CSS | — | `src/pages/settings/AccountSettings.tsx:67` |
| De 0 a 100, o quão boa está sua {SKILL_CARDS[skillIdx].title.toLowerCase()}? | Título | Sentence case | Caixa alta CSS | — | `src/components/onboarding/OnboardingWizard.tsx:967` |
| Definir nova senha | Título | Sentence case | — | — | `src/pages/ResetPassword.tsx:84` |
| Degradação Cognitiva | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/bossData.ts:26` |
| Desafiador | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:195` |
| Desafiador dos Gigantes | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:183` |
| Descer exercício {exercise.name} | aria-label | Sentence case | — | — | `src/components/training/ExerciseOrder.tsx:41` |
| Descer missão {mission.name} | aria-label | Sentence case | — | — | `src/components/dashboard/DailyMissionOrder.tsx:38` |
| Desconectando... | Ação | Sentence case | — | — | `src/pages/settings/IntegrationsSettings.tsx:50` |
| Desconectar | Ação | Sentence case | — | — | `src/pages/settings/IntegrationsSettings.tsx:50` |
| Descrição | Título | Sentence case | Caixa alta CSS | — | `src/pages/BossDetail.tsx:467` |
| Descrição obrigatória | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/inventory/AddTransactionDialog.tsx:94` |
| Despertar | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:76` |
| Despesas por categoria | Ação | Sentence case | — | — | `src/components/inventory/ExpenseBreakdown.tsx:41` |
| Destruidor | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:97` |
| Detalhes da missão | Título | Sentence case | — | — | `src/pages/MissionDetail.tsx:69` |
| Detalhes dos Atributos | Título | Title Case | — | — | `src/pages/Profile.tsx:136` |
| Dia {selectedDay} | Título | Sentence case | — | — | `src/pages/BossDetail.tsx:361` |
| Diário | title | Sentence case | — | — | `src/pages/settings/StatisticsSettings.tsx:90` |
| Diário de Bordo | Título | Title Case | Caixa alta CSS | — | `src/pages/Journal.tsx:135` |
| Diário de Bordo | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/pages/Inventory.tsx:39`, `src/pages/Landing.tsx:70` |
| Dias anteriores | Ação | Sentence case | — | — | `src/components/dashboard/EnergyHistoryCard.tsx:164` |
| Dias de Streak | Fonte de título/rótulo parametrizado | Title Case | — | streak | `src/pages/Profile.tsx:60` |
| Dias seguintes | Ação | Sentence case | — | — | `src/components/dashboard/EnergyHistoryCard.tsx:165` |
| Dieta | Título | Sentence case | Caixa alta CSS | — | `src/pages/Diet.tsx:218` |
| Dieta | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Inventory.tsx:38`, `src/pages/Landing.tsx:50` |
| Dieta do dia concluída! | Título | Sentence case | Caixa alta CSS | — | `src/components/training/WorkoutResultDialog.tsx:88` |
| Difícil | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/CreateMissionDialog.tsx:31`, `src/lib/missionDifficultyConfig.ts:5` |
| DIFÍCIL | Fonte de título/rótulo parametrizado | Caixa alta | — | — | `src/components/missions/AreaMissionsView.tsx:66`, `src/pages/Missions.tsx:37` |
| Diminuir | aria-label | Sentence case | — | — | `src/components/diet/DietPlanDialog.tsx:72` |
| Diminuir {label} | aria-label | Sentence case | — | — | `src/components/training/AddExerciseDialog.tsx:47`, `src/components/training/TrainingPlanDialog.tsx:76` |
| Disciplina | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/mockData.ts:36` |
| Discípulo | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:154` |
| Dívidas | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/mockData.ts:59` |
| Documentos Legais | title | Title Case | — | — | `src/pages/settings/SettingsHub.tsx:95` |
| DOCUMENTOS LEGAIS | Título | Caixa alta | — | — | `src/pages/settings/LegalSettings.tsx:25` |
| Dom | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/CreateMissionDialog.tsx:36`, `src/components/missions/MissionListRow.tsx:11`, `src/pages/MissionDetail.tsx:22` |
| Dominador | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:178` |
| Domingo | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/CreateMissionDialog.tsx:36` |
| Domínio da Repetição | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/bossData.ts:27` |
| Duração | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/components/training/WorkoutResultDialog.tsx:124` |
| Editar | Ação | Sentence case | Caixa alta CSS | — | `src/pages/Journal.tsx:332` |
| Editar | aria-label | Sentence case | — | — | `src/pages/MealDetail.tsx:83` |
| Editar {event.name} | aria-label | Sentence case | — | — | `src/pages/Agenda.tsx:378` |
| Editar {style.label.toLowerCase()}: {transaction.description} | aria-label | Sentence case | — | — | `src/components/inventory/TransactionTable.tsx:32` |
| Editar Alimento | Título | Title Case | Caixa alta CSS | — | `src/components/diet/FoodDialog.tsx:160` |
| Editar evento | Título | Sentence case | — | — | `src/components/agenda/AddEventDialog.tsx:193` |
| Editar missão | Título | Sentence case | — | — | `src/components/missions/CreateMissionDialog.tsx:209` |
| Editar missão: {m.name} | aria-label | Sentence case | — | — | `src/components/missions/AreaMissionsView.tsx:308` |
| Editar músculo trabalhado | Título | Sentence case | — | — | `src/components/training/MuscleSelectorDialog.tsx:48` |
| Editar músculos | aria-label | Sentence case | — | — | `src/pages/TrainingDay.tsx:401` |
| Editar Perfil | title | Title Case | — | — | `src/pages/settings/ProfileSettings.tsx:159` |
| EDITAR PERFIL | Ação | Caixa alta | — | — | `src/pages/settings/SettingsHub.tsx:80` |
| Editar período | Ação | Sentence case | — | — | `src/components/dashboard/EnergyHistoryCard.tsx:152` |
| Editar Plano de Treino | Ação | Title Case | Caixa alta CSS | — | `src/pages/Training.tsx:173` |
| Editar Refeição | Título | Title Case | Caixa alta CSS | — | `src/components/diet/MealDialog.tsx:41` |
| Editar registro | Título | Sentence case | Caixa alta CSS | — | `src/components/journal/JournalEntryDialog.tsx:53` |
| Elite | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:218` |
| Elite do Reino | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:126` |
| Em Batalha | Ação | Sentence case | — | — | `src/pages/Bosses.tsx:187` |
| Em Batalha ({Object.values(battles).filter(b =&gt; b.status === 'active').length}) | Ação | Sentence case | Caixa alta CSS | — | `src/pages/Bosses.tsx:145` |
| Em dia | Ação | Sentence case | — | — | `src/pages/Agenda.tsx:192` |
| Em Movimento | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:87` |
| Emblema do Iniciante | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/mockData.ts:66` |
| Encerrar Treino | Ação | Title Case | Caixa alta CSS | — | `src/pages/TrainingDay.tsx:460` |
| Energia | Título | Sentence case | — | — | `src/components/dashboard/EnergyHistoryCard.tsx:190` |
| Energia diária | Título | Sentence case | Caixa alta CSS | — | `src/pages/settings/GameplaySettings.tsx:90` |
| ENERGIA REGISTRADA | Título | Caixa alta | — | — | `src/components/dashboard/EnergyCheckin.tsx:309` |
| Entendi | Ação | Sentence case | Caixa alta CSS | — | `src/pages/Shop.tsx:353`, `src/pages/Shop.tsx:466` |
| Entrada | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/inventory/AddTransactionDialog.tsx:167`, `src/components/inventory/TransactionTable.tsx:12` |
| Entradas | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/pages/settings/FragmentsSettings.tsx:39` |
| Entradas | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/inventory/ResourceBag.tsx:21`, `src/components/inventory/ResourceBag.tsx:52` |
| Entrando... | Ação | Sentence case | — | — | `src/components/onboarding/OnboardingWizard.tsx:474` |
| Entrar | Ação | Sentence case | Caixa alta CSS | — | `src/pages/Privacy.tsx:76`, `src/pages/Terms.tsx:24` |
| Entrar | Ação HTML | Sentence case | — | — | `public/privacy/index.html:147`, `public/terms/index.html:121` |
| ENTRAR | Ação | Caixa alta | — | — | `src/components/onboarding/OnboardingWizard.tsx:368`, `src/components/onboarding/OnboardingWizard.tsx:474` |
| ENTRAR | Título | Caixa alta | Caixa alta CSS | — | `src/components/onboarding/OnboardingWizard.tsx:410` |
| Entrar em Batalha | Ação | Sentence case | Caixa alta CSS | — | `src/pages/BossDetail.tsx:229` |
| Enviando... | Ação | Sentence case | — | — | `src/pages/ForgotPassword.tsx:68` |
| Enviar feedback | title | Sentence case | — | feedback | `src/pages/settings/SupportSettings.tsx:18` |
| ENVIAR FOTO | Ação | Caixa alta | — | — | `src/components/onboarding/OnboardingWizard.tsx:812` |
| Enviar link de recuperação | Ação | Sentence case | — | link | `src/pages/ForgotPassword.tsx:68` |
| Épica | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/dashboard/StreakRewardScreen.tsx:21`, `src/data/achievementsData.ts:246`, `src/pages/Achievements.tsx:19` |
| Escolha sua classe: | Título | Sentence case | — | — | `src/components/onboarding/OnboardingWizard.tsx:670` |
| ESCOLHER UM CHEFÃO → | Ação | Caixa alta | — | — | `src/pages/Dashboard.tsx:395` |
| Espelho do Invejoso | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/bossData.ts:94` |
| Espiritual | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/bosses/BossQuizDialog.tsx:69`, `src/data/mockData.ts:21`, `src/pages/settings/GameplaySettings.tsx:24`, `src/pages/Skills.tsx:62` |
| ESPIRITUAL | Fonte de título/rótulo parametrizado | Caixa alta | — | — | `src/lib/areaConfig.ts:7` |
| Esqueci minha senha | Ação | Sentence case | — | — | `src/components/onboarding/OnboardingWizard.tsx:488` |
| Esqueci minha senha | Título | Sentence case | — | — | `src/pages/ForgotPassword.tsx:56` |
| Esta semana {counts.weekCount} | Ação | Sentence case | — | — | `src/pages/Agenda.tsx:189` |
| Esta semana: {counts.weekCount} {counts.weekCount === 1 ? 'compromisso não concluído' : 'compromissos não concluídos'} | aria-label | Sentence case | — | — | `src/pages/Agenda.tsx:189` |
| Estatísticas | title | Sentence case | — | — | `src/pages/settings/StatisticsSettings.tsx:65` |
| Estimar com IA | Ação | Sentence case | Caixa alta CSS | — | `src/components/diet/FoodDialog.tsx:186` |
| Estratégia | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/mockData.ts:43` |
| Estrategista | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:147` |
| Estrategista Financeiro | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:171`, `src/data/achievementsData.ts:209` |
| EstrategistaReal | Fonte de título/rótulo parametrizado | PascalCase | — | — | `src/data/mockData.ts:82` |
| Estudos / Mental | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/pages/settings/GameplaySettings.tsx:21` |
| Etapas de {mission.name}: {checkedCount} de {dailySteps.length} concluídas | aria-label | Sentence case | — | — | `src/components/dashboard/DailyMissionRow.tsx:32` |
| Etapas do dia | Título | Sentence case | — | — | `src/components/missions/MissionDailySteps.tsx:53` |
| Evolução | title | Sentence case | — | — | `src/pages/settings/StatisticsSettings.tsx:67` |
| Evoluir e Medir Progresso | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/bossData.ts:100` |
| Excluir | Ação | Sentence case | — | — | `src/components/inventory/AddTransactionDialog.tsx:278`, `src/components/missions/AreaMissionsView.tsx:330`, `src/pages/BossDetail.tsx:650`, `src/pages/Bosses.tsx:353`, `src/pages/Journal.tsx:323`, `src/pages/Journal.tsx:366`, `src/pages/Training.tsx:270` |
| Excluir {f.name} | aria-label | Sentence case | — | — | `src/pages/MealDetail.tsx:147` |
| Excluir alimento | Ação | Sentence case | — | — | `src/components/diet/FoodDialog.tsx:283` |
| Excluir chefão | aria-label | Sentence case | — | — | `src/pages/BossDetail.tsx:153`, `src/pages/Bosses.tsx:282` |
| Excluir Chefão | Título | Title Case | — | — | `src/pages/BossDetail.tsx:643`, `src/pages/Bosses.tsx:346` |
| Excluir evento | Ação | Sentence case | — | — | `src/components/agenda/AddEventDialog.tsx:295` |
| Excluir habilidade | title | Sentence case | — | — | `src/pages/Skills.tsx:118` |
| Excluir missão: {m.name} | aria-label | Sentence case | — | — | `src/components/missions/AreaMissionsView.tsx:316` |
| Excluir missão? | Título | Sentence case | — | — | `src/components/missions/AreaMissionsView.tsx:323` |
| Excluir plano | aria-label | Sentence case | — | — | `src/pages/Training.tsx:202` |
| Excluir plano de treino | Título | Sentence case | — | — | `src/pages/Training.tsx:263` |
| Excluir refeição | Ação | Sentence case | — | — | `src/pages/MealDetail.tsx:189` |
| Excluir registro? | Título | Sentence case | Caixa alta CSS | — | `src/pages/Journal.tsx:351` |
| Executor | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:88` |
| Exercícios | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/components/training/WorkoutResultDialog.tsx:107` |
| Exercícios | Título | Sentence case | Caixa alta CSS | — | `src/pages/TrainingDay.tsx:495` |
| Expandir gráfico financeiro | aria-label | Sentence case | — | — | `src/components/inventory/ExpenseBreakdown.tsx:32` |
| Expiração | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/pages/settings/AccountSettings.tsx:84` |
| Exterminador | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:98` |
| Extremamente | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/bosses/BossQuizDialog.tsx:104` |
| Fácil | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/CreateMissionDialog.tsx:29`, `src/lib/missionDifficultyConfig.ts:7` |
| FÁCIL | Fonte de título/rótulo parametrizado | Caixa alta | — | — | `src/components/missions/AreaMissionsView.tsx:64`, `src/pages/Missions.tsx:39` |
| Fadiga Ilusória | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/components/bosses/BossQuizDialog.tsx:315` |
| Falha Crítica | Título | Title Case | — | — | `src/components/ErrorBoundary.tsx:37` |
| Falhei hoje | Ação | Sentence case | — | — | `src/pages/BossDetail.tsx:390` |
| FAQ | title | Caixa alta | — | — | `src/pages/settings/SupportSettings.tsx:16` |
| Fechar | Ação | Sentence case | — | — | `src/components/missions/MissionSaveDialog.tsx:23`, `src/contexts/BossContext.tsx:706` |
| Fechar | aria-label | Sentence case | — | — | `src/components/training/WorkoutResultDialog.tsx:48`, `src/pages/Shop.tsx:331`, `src/pages/Shop.tsx:421` |
| Feitiço do Scroll Infinito | Fonte de título/rótulo parametrizado | Title Case | — | scroll | `src/data/bossData.ts:93` |
| FênixRenascida | Fonte de título/rótulo parametrizado | PascalCase | — | — | `src/data/mockData.ts:79` |
| Filósofo | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:121` |
| Filtrar | Ação | Sentence case | — | — | `src/components/dashboard/DailyMissionFilters.tsx:56` |
| Filtrar missões | Título | Sentence case | — | — | `src/components/dashboard/DailyMissionFilters.tsx:68` |
| Filtrar por raridade | Título | Sentence case | Caixa alta CSS | — | `src/pages/Achievements.tsx:100` |
| Filtrar({active}) | Ação | Sentence case | — | — | `src/components/dashboard/DailyMissionFilters.tsx:56` |
| Finanças | Título | Sentence case | Caixa alta CSS | — | `src/pages/Resources.tsx:30` |
| Finanças | title | Sentence case | — | — | `src/pages/settings/StatisticsSettings.tsx:103` |
| Finanças | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Inventory.tsx:34`, `src/pages/Landing.tsx:55` |
| Financeira | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Skills.tsx:82` |
| FINANCEIRA | Fonte de título/rótulo parametrizado | Caixa alta | — | — | `src/lib/areaConfig.ts:9` |
| Financeiro | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/bosses/BossQuizDialog.tsx:73`, `src/data/mockData.ts:23`, `src/pages/settings/GameplaySettings.tsx:22` |
| Física | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Skills.tsx:42` |
| FÍSICA | Fonte de título/rótulo parametrizado | Caixa alta | — | — | `src/lib/areaConfig.ts:5` |
| Físico | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/bosses/BossQuizDialog.tsx:72`, `src/data/mockData.ts:19` |
| Flexibilidade | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/mockData.ts:29` |
| Fluidez Total | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:194` |
| Foco | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/bosses/BossQuizDialog.tsx:276`, `src/components/bosses/BossQuizDialog.tsx:277`, `src/components/bosses/BossQuizDialog.tsx:278`, `src/components/bosses/BossQuizDialog.tsx:279` |
| Foco Canalizado | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/bossData.ts:30` |
| Fogo Crescente | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:80` |
| Força | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/mockData.ts:28` |
| FORJANDO... | Ação | Caixa alta | — | — | `src/components/onboarding/OnboardingWizard.tsx:838` |
| FRACASSADA | Fonte de título/rótulo parametrizado | Caixa alta | — | — | `src/components/missions/AreaMissionsView.tsx:259` |
| Fracassadas | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/AreaMissionsView.tsx:145` |
| Fracionamento de Metas | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/bossData.ts:169` |
| Fragmentos | title | Sentence case | — | — | `src/pages/settings/FragmentsSettings.tsx:22` |
| Fragmentos | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Inventory.tsx:51` |
| Fraquezas | Título | Sentence case | Caixa alta CSS | — | `src/pages/BossDetail.tsx:499` |
| Gameplay | title | Sentence case | — | gameplay | `src/pages/settings/GameplaySettings.tsx:45` |
| Ganhar massa | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/diet/DietPlanDialog.tsx:52` |
| Gastos | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/pages/settings/FragmentsSettings.tsx:46` |
| Geral | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Ranking.tsx:15` |
| GERAR NOVAMENTE | Ação | Caixa alta | — | — | `src/components/onboarding/OnboardingWizard.tsx:886` |
| Golpe da Tentação | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/components/bosses/BossQuizDialog.tsx:313` |
| Golpes | Título | Sentence case | Caixa alta CSS | — | `src/pages/BossDetail.tsx:275` |
| Google Agenda | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/pages/settings/IntegrationsSettings.tsx:36` |
| Google Agenda Conectado | Título visual / rótulo | Title Case | Caixa alta CSS | — | `src/pages/settings/IntegrationsSettings.tsx:36` |
| Gordura | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/MealDetail.tsx:59` |
| Gorduras | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Diet.tsx:196` |
| Gratidão | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/mockData.ts:53` |
| Guardião | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/settings/ProfileSettings.tsx:21` |
| Guardião da Fé | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:155` |
| Guardião das Memórias | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:122` |
| Guerreiro | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/onboarding/OnboardingWizard.tsx:55`, `src/data/achievementsData.ts:199`, `src/pages/settings/GameplaySettings.tsx:10`, `src/pages/settings/ProfileSettings.tsx:20` |
| Guerreiro Anônimo | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/mockData.ts:5` |
| Guerreiro Consistente | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:81` |
| Guerreiro de Aço | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:139` |
| Guerreiro Experiente | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:216` |
| GuerreiroImplacável | Fonte de título/rótulo parametrizado | PascalCase | — | — | `src/data/mockData.ts:76` |
| Habilidades | Título | Sentence case | Caixa alta CSS | — | `src/pages/BossDetail.tsx:483` |
| Habilidades Desbloqueadas | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/pages/Profile.tsx:59` |
| Hábito Formado | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:190` |
| Herói | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:103` |
| Historiador | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:120` |
| Histórico | Título | Sentence case | Caixa alta CSS | — | `src/pages/settings/FragmentsSettings.tsx:53` |
| Histórico da missão | Título | Sentence case | — | — | `src/components/missions/MissionHistoryCalendar.tsx:44` |
| Histórico de {dayLabel} | Título | Sentence case | Caixa alta CSS | — | `src/pages/TrainingDay.tsx:613` |
| Histórico de água | Título | Sentence case | — | — | `src/components/diet/WaterIntake.tsx:137` |
| Histórico de batalhas | aria-label | Sentence case | — | — | `src/pages/Bosses.tsx:77` |
| Histórico de Batalhas | Título | Title Case | Caixa alta CSS | — | `src/pages/Bosses.tsx:310` |
| Histórico de energia | Título | Sentence case | — | — | `src/components/dashboard/EnergyHistoryCard.tsx:200` |
| Histórico de ingestão de água | Título | Sentence case | — | — | `src/components/diet/WaterIntake.tsx:147` |
| Hoje | Ação | Sentence case | — | — | `src/pages/Agenda.tsx:278` |
| Hoje {counts.todayCount} | Ação | Sentence case | — | — | `src/pages/Agenda.tsx:186` |
| Hoje: {counts.todayCount} {counts.todayCount === 1 ? 'compromisso não concluído' : 'compromissos não concluídos'} | aria-label | Sentence case | — | — | `src/pages/Agenda.tsx:186` |
| Home | Fonte de título/rótulo parametrizado | Sentence case | — | home | `src/components/layout/BottomNav.tsx:15`, `src/components/layout/Sidebar.tsx:17` |
| Homem | Ação | Sentence case | Caixa alta CSS | — | `src/components/diet/DietPlanDialog.tsx:218` |
| Homem de Ação | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:162` |
| Horário | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/components/training/TrainingPlanDialog.tsx:280` |
| Horário do treino | aria-label | Sentence case | — | — | `src/components/training/TrainingPlanDialog.tsx:283` |
| Hunter Neon | Fonte de título/rótulo parametrizado | Title Case | — | hunter | `src/contexts/ThemeContext.tsx:28` |
| Idade | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Profile.tsx:67` |
| Imparável | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:91` |
| Imperador da Construção | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:166` |
| Imperador da Temporada | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:129` |
| Impossível Não Existe | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:203` |
| Inabalável | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:197` |
| Incansável | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:89` |
| Incomum | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:244`, `src/pages/Achievements.tsx:17` |
| Influência | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/mockData.ts:45` |
| Informações sobre limites de missões | aria-label | Sentence case | — | — | `src/components/missions/MissionLimitsInfo.tsx:15` |
| Informe um valor maior que zero | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/inventory/AddTransactionDialog.tsx:106` |
| Ingestão de Água | Título | Title Case | — | — | `src/components/diet/WaterIntake.tsx:166` |
| Inicial | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/dashboard/StreakRewardScreen.tsx:26` |
| Iniciar | Ação | Sentence case | Caixa alta CSS | — | `src/pages/Dashboard.tsx:335` |
| INICIAR MINHA JORNADA! | Ação | Caixa alta | — | — | `src/components/onboarding/OnboardingWizard.tsx:1199` |
| Iniciar Treino | Ação | Title Case | Caixa alta CSS | — | `src/pages/TrainingDay.tsx:460` |
| Insana | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/CreateMissionDialog.tsx:32`, `src/lib/missionDifficultyConfig.ts:4` |
| INSANA | Fonte de título/rótulo parametrizado | Caixa alta | — | — | `src/components/missions/AreaMissionsView.tsx:67`, `src/pages/Missions.tsx:36` |
| Instalar App | Ação | Title Case | Caixa alta CSS | — | `src/components/onboarding/OnboardingWizard.tsx:499` |
| Integrações | title | Sentence case | — | — | `src/pages/settings/IntegrationsSettings.tsx:21`, `src/pages/settings/SettingsHub.tsx:92` |
| Inteligência | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/mockData.ts:35` |
| Intenso | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/diet/DietPlanDialog.tsx:47` |
| Interações Reais | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/bossData.ts:33`, `src/data/bossData.ts:101` |
| Inventário | Título | Sentence case | Caixa alta CSS | — | `src/pages/Inventory.tsx:66` |
| Inventário | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/layout/BottomNav.tsx:19`, `src/components/layout/Sidebar.tsx:21`, `src/pages/Landing.tsx:60` |
| Investidor | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:172`, `src/data/achievementsData.ts:210` |
| Investimento | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/inventory/AddTransactionDialog.tsx:169`, `src/components/inventory/TransactionTable.tsx:14` |
| Investimentos | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/inventory/ResourceBag.tsx:22`, `src/components/inventory/ResourceBag.tsx:54`, `src/data/mockData.ts:57`, `src/pages/Inventory.tsx:52` |
| Ir para {c.name} | aria-label | Sentence case | — | — | `src/components/onboarding/OnboardingWizard.tsx:1343` |
| IR PARA A LOJA | Ação | Caixa alta | — | — | `src/pages/settings/FragmentsSettings.tsx:30` |
| Ladino | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/onboarding/OnboardingWizard.tsx:56`, `src/pages/settings/ProfileSettings.tsx:22` |
| Lançamentos | Título | Sentence case | Caixa alta CSS | — | `src/components/inventory/ResourceBag.tsx:101` |
| Laranja | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/contexts/ThemeContext.tsx:18` |
| Lenda | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:104` |
| Lenda da Arena | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:141` |
| Lenda Viva | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:83` |
| Lendária | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/dashboard/StreakRewardScreen.tsx:19`, `src/data/achievementsData.ts:247`, `src/pages/Achievements.tsx:20` |
| Leve | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/diet/DietPlanDialog.tsx:45` |
| Level Up! | Título visual / rótulo | Title Case | Caixa alta CSS | level up | `src/components/ui/LevelUpOverlay.tsx:130` |
| Liderança | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/mockData.ts:46` |
| Limitar Tempo de Tela | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/bossData.ts:99` |
| Limites por dificuldade | Título | Sentence case | — | — | `src/components/missions/MissionLimitsInfo.tsx:18`, `src/components/missions/MissionLimitsInfo.tsx:23` |
| Limpar | Ação | Sentence case | — | — | `src/components/dashboard/DailyMissionFilters.tsx:38`, `src/components/dashboard/DailyMissionFilters.tsx:82`, `src/components/missions/MissionFilterBands.tsx:43`, `src/components/training/MuscleSelectorDialog.tsx:127` |
| Limpar filtros | Ação | Sentence case | — | — | `src/pages/Dashboard.tsx:372` |
| Link inválido ou expirado | Título | Sentence case | — | link | `src/pages/ResetPassword.tsx:66` |
| LOJA | Ação | Caixa alta | — | — | `src/pages/Dashboard.tsx:145` |
| LOJA | Título | Caixa alta | Caixa alta CSS | — | `src/pages/Shop.tsx:215` |
| Loucura Controlada | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:201` |
| Lutar Novamente | Ação | Title Case | Caixa alta CSS | — | `src/pages/BossDetail.tsx:246` |
| Luz na Escuridão | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:157` |
| LVL {user.level} | Título visual / rótulo | Caixa alta | — | — | `src/components/dashboard/CharacterCard.tsx:78` |
| M. fácil | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/lib/missionDifficultyConfig.ts:8` |
| Magnata | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:212` |
| Mago | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/onboarding/OnboardingWizard.tsx:54`, `src/pages/settings/GameplaySettings.tsx:12`, `src/pages/settings/ProfileSettings.tsx:23` |
| Maior | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/dashboard/StreakRewardScreen.tsx:23` |
| Mais de 1 ano | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/bosses/BossQuizDialog.tsx:84` |
| Manhã | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/dashboard/DailyMissionFilters.tsx:12` |
| Manto do Reconstrutor | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:134` |
| Manutenção | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/diet/DietPlanDialog.tsx:53` |
| Máquina de Evolução | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:90` |
| Máquina de Guerra | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:110` |
| Marcar {event.name} como {event.completed ? 'pendente' : 'concluído'} | aria-label | Sentence case | — | — | `src/pages/Agenda.tsx:357` |
| Marcar série {i + 1} | aria-label | Sentence case | — | — | `src/components/training/ExerciseCard.tsx:129` |
| Matador de Deuses | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:186` |
| Matador de Monstros | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:96` |
| Maturidade | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/mockData.ts:52` |
| Média | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/CreateMissionDialog.tsx:30`, `src/lib/missionDifficultyConfig.ts:6` |
| MÉDIA | Fonte de título/rótulo parametrizado | Caixa alta | — | — | `src/components/missions/AreaMissionsView.tsx:65`, `src/pages/Missions.tsx:38` |
| Menos de 1 mês | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/bosses/BossQuizDialog.tsx:81` |
| Mental | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/bosses/BossQuizDialog.tsx:70`, `src/data/mockData.ts:20`, `src/pages/Skills.tsx:52` |
| MENTAL | Fonte de título/rótulo parametrizado | Caixa alta | — | — | `src/lib/areaConfig.ts:6` |
| Mente Desperta | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:145` |
| Mente Inabalável | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:150` |
| Mês | Ação | Sentence case | — | — | `src/pages/Agenda.tsx:280` |
| Mês anterior | aria-label | Sentence case | — | — | `src/components/missions/MissionHistoryCalendar.tsx:48`, `src/pages/Agenda.tsx:206` |
| Mês atual | Ação | Sentence case | — | — | `src/components/inventory/ResourceBag.tsx:85` |
| Mestre da Clareza | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:148` |
| Mestre da Nutrição | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:115` |
| MestreDasArtes | Fonte de título/rótulo parametrizado | PascalCase | — | — | `src/data/mockData.ts:75` |
| Minimal | Fonte de título/rótulo parametrizado | Sentence case | — | minimal | `src/contexts/ThemeContext.tsx:64` |
| Missão não encontrada | Título | Sentence case | — | — | `src/pages/MissionDetail.tsx:111` |
| Missões | title | Sentence case | — | — | `src/pages/settings/StatisticsSettings.tsx:77` |
| Missões | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/layout/BottomNav.tsx:17`, `src/components/layout/Sidebar.tsx:19`, `src/pages/Landing.tsx:25` |
| MISSÕES | Título | Caixa alta | — | — | `src/pages/Missions.tsx:109` |
| Missões Concluídas | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/pages/Profile.tsx:58` |
| Missões Diárias | title | Title Case | — | — | `src/pages/Dashboard.tsx:350` |
| Mítica | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/dashboard/StreakRewardScreen.tsx:17`, `src/data/achievementsData.ts:248`, `src/pages/Achievements.tsx:21` |
| Moderadamente | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/bosses/BossQuizDialog.tsx:102` |
| Moderado | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/diet/DietPlanDialog.tsx:46` |
| Monge | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/settings/GameplaySettings.tsx:11`, `src/pages/settings/ProfileSettings.tsx:24` |
| MongeIluminado | Fonte de título/rótulo parametrizado | PascalCase | — | — | `src/data/mockData.ts:80` |
| Morth'Zul - O Devorador de Vitalidade | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/bossData.ts:12` |
| Muitas vezes | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/bosses/BossQuizDialog.tsx:114` |
| Muito | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/bosses/BossQuizDialog.tsx:103` |
| Muito bem, guerreiro! | Título | Sentence case | Caixa alta CSS | — | `src/pages/Shop.tsx:344` |
| Muito fácil | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/CreateMissionDialog.tsx:28`, `src/lib/missionDifficultyConfig.ts:8` |
| MUITO FÁCIL | Fonte de título/rótulo parametrizado | Caixa alta | — | — | `src/components/missions/AreaMissionsView.tsx:63`, `src/pages/Missions.tsx:40` |
| Mulher | Ação | Sentence case | Caixa alta CSS | — | `src/components/diet/DietPlanDialog.tsx:218` |
| Muralha de Disciplina | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:82` |
| Músculos Trabalhados | Título | Title Case | Caixa alta CSS | — | `src/pages/TrainingDay.tsx:398` |
| Não conseguimos confirmar a ação | Título | Sentence case | — | — | `src/components/missions/MissionSaveDialog.tsx:15` |
| Não conseguimos confirmar o golpe | Título | Sentence case | — | — | `src/contexts/BossContext.tsx:698` |
| Não cumprido | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/MissionHistoryCalendar.tsx:14` |
| Não, preciso me preparar melhor | Ação | Sentence case | — | — | `src/pages/BossDetail.tsx:591` |
| Nargul - O Adormecido | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/bossData.ts:150` |
| Nascimento | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/components/training/TrainingPlanDialog.tsx:207` |
| Nature | Fonte de título/rótulo parametrizado | Sentence case | — | nature | `src/contexts/ThemeContext.tsx:55` |
| Natureza | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/mockData.ts:49` |
| Neblina Mental | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/components/bosses/BossQuizDialog.tsx:314` |
| Nenhum compromisso atrasado | aria-label | Sentence case | — | — | `src/pages/Agenda.tsx:192` |
| Nenhum exercício | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/pages/TrainingDay.tsx:520` |
| Nenhum plano ativo | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/pages/Diet.tsx:368`, `src/pages/Training.tsx:216` |
| Nenhum treino registrado | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/pages/TrainingDay.tsx:637` |
| Networking | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/mockData.ts:44` |
| Névoa do "Tanto Faz" | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/bossData.ts:162` |
| NÍVEL {user.level} | Título visual / rótulo | Caixa alta | — | — | `src/pages/settings/SettingsHub.tsx:66` |
| Noite | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/dashboard/DailyMissionFilters.tsx:13` |
| Nova Habilidade ({attributeLabels[attribute]}) | Título | Title Case | — | — | `src/components/skills/AddSkillDialog.tsx:74` |
| Nova Refeição | Título | Title Case | Caixa alta CSS | — | `src/components/diet/MealDialog.tsx:41` |
| NovatoPromissor | Fonte de título/rótulo parametrizado | PascalCase | — | — | `src/data/mockData.ts:84` |
| Novo Exercício | Título | Title Case | Caixa alta CSS | — | `src/components/training/AddExerciseDialog.tsx:108` |
| Novo lançamento | Ação | Sentence case | — | — | `src/components/inventory/ResourceBag.tsx:102` |
| Novo Plano de Dieta | Ação | Title Case | Caixa alta CSS | — | `src/pages/Diet.tsx:341` |
| Novo Plano de Treino | Ação | Title Case | Caixa alta CSS | — | `src/pages/Training.tsx:173` |
| Novo registro | Título | Sentence case | Caixa alta CSS | — | `src/components/journal/JournalEntryDialog.tsx:53` |
| Novo registro | Ação | Sentence case | — | — | `src/pages/Journal.tsx:181` |
| Nunca | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/bosses/BossQuizDialog.tsx:111` |
| O que você encontra dentro do Passe de Batalha. | Título | Sentence case | — | — | `src/pages/Landing.tsx:153` |
| Objetivo | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Diet.tsx:320` |
| Oculus Somnus - O Olho que Nunca Dorme | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/bossData.ts:81` |
| OFENSIVA QUEBRADA | Título | Caixa alta | — | — | `src/components/dashboard/StreakRewardScreen.tsx:83` |
| Ofuscação Espiritual | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/bossData.ts:25` |
| Ok, entendi | Ação | Sentence case | Caixa alta CSS | — | `src/components/training/WorkoutResultDialog.tsx:150` |
| Olá, meu nome é Hakim! | Título | Sentence case | — | — | `src/components/onboarding/OnboardingWizard.tsx:534` |
| Oops! Page not found | Título visual / rótulo | Sentence case | — | oops, page not found | `src/pages/NotFound.tsx:15` |
| Organização | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/mockData.ts:56` |
| Organizado | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:169` |
| Origem | Título | Sentence case | Caixa alta CSS | — | `src/pages/BossDetail.tsx:476` |
| Outra | Ação | Sentence case | — | — | `src/components/dashboard/DailyMissionFilters.tsx:34` |
| Outra | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/lib/areaConfig.ts:13` |
| OUTRA FOTO | Ação | Caixa alta | — | — | `src/components/onboarding/OnboardingWizard.tsx:895` |
| Padrão | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/contexts/ThemeContext.tsx:19` |
| Paladino | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/onboarding/OnboardingWizard.tsx:57`, `src/pages/settings/GameplaySettings.tsx:14`, `src/pages/settings/ProfileSettings.tsx:25` |
| Paralisia Emocional | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/bossData.ts:165` |
| Passe de Batalha | Título | Sentence case | — | — | `src/components/layout/Sidebar.tsx:48` |
| Passe de Batalha | Ação | Sentence case | Caixa alta em filho | — | `src/pages/Landing.tsx:96`, `src/pages/Privacy.tsx:70`, `src/pages/Terms.tsx:18` |
| Passe de Batalha | aria-label | Sentence case | — | — | `src/pages/Landing.tsx:96`, `src/pages/Privacy.tsx:70`, `src/pages/Terms.tsx:18` |
| Passe de Batalha | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/pages/Landing.tsx:102`, `src/pages/Privacy.tsx:72`, `src/pages/Terms.tsx:20` |
| Passe de Batalha | Título HTML | Sentence case | — | — | `index.html:8` |
| Passe de Batalha | Ação HTML | Sentence case | — | — | `public/privacy/index.html:146`, `public/terms/index.html:120` |
| Passos Pequenos | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:189` |
| Patrimônio em Crescimento | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:208` |
| Pendente | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Agenda.tsx:61` |
| Perder peso | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/diet/DietPlanDialog.tsx:51` |
| Perfil do Personagem | Título | Title Case | — | — | `src/pages/Profile.tsx:77` |
| Período personalizado | Título | Sentence case | Caixa alta CSS | — | `src/pages/Journal.tsx:384` |
| Persistente | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:196` |
| Personalizado | Ação | Sentence case | — | — | `src/components/inventory/ResourceBag.tsx:88` |
| Personalizado | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/dashboard/EnergyHistoryCard.tsx:19` |
| Peso | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Profile.tsx:68` |
| Peso atual | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Diet.tsx:321` |
| Planejamento Infinito | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/bossData.ts:163` |
| Plano Atual | Título | Title Case | Caixa alta CSS | — | `src/pages/Training.tsx:192` |
| Plano excluído | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Training.tsx:59` |
| Plano salvo! | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Training.tsx:51` |
| Poção de Energia | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/mockData.ts:69` |
| Pódio da Glória | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:127` |
| Política de privacidade | title | Sentence case | — | — | `src/pages/settings/SupportSettings.tsx:21` |
| Política de Privacidade | Ação | Title Case | — | — | `src/pages/Landing.tsx:209`, `src/pages/Terms.tsx:82` |
| Política de Privacidade | Título | Title Case | — | — | `src/pages/Privacy.tsx:95` |
| Política de Privacidade | title | Title Case | — | — | `src/pages/settings/LegalSettings.tsx:45` |
| Política de Privacidade | Título HTML | Title Case | — | — | `public/privacy/index.html:153` |
| Política de Privacidade | Ação HTML | Title Case | — | — | `public/terms/index.html:148` |
| Política de Privacidade - Passe de Batalha | Título HTML | Title Case | — | — | `public/privacy/index.html:6` |
| Por área · Em andamento | Título | Sentence case | Caixa alta CSS | — | `src/components/missions/MissionFilterBands.tsx:32` |
| Por dificuldade · Limite | Título | Sentence case | Caixa alta CSS | — | `src/components/missions/MissionFilterBands.tsx:19` |
| Pouco | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/bosses/BossQuizDialog.tsx:101` |
| Predador | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:179` |
| Preencha os dados ausentes do seu Perfil | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/components/diet/DietPlanDialog.tsx:208` |
| Prepare-se para a Batalha | Título | Sentence case | Caixa alta CSS | — | `src/pages/BossDetail.tsx:552` |
| Previsto | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/MissionHistoryCalendar.tsx:15` |
| Primeiras Palavras | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:118` |
| Primeiro Aporte | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:206` |
| Primeiro Passo | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:86` |
| Primeiro Plano | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:113` |
| Primeiro Sangue | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:94` |
| Primeiro Treino | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:107` |
| Primeiro Troféu | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:177` |
| Primeiros Passos | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:215` |
| Processando... | Ação | Sentence case | Caixa alta CSS | — | `src/pages/Shop.tsx:386` |
| Profissional | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/bosses/BossQuizDialog.tsx:71`, `src/data/mockData.ts:22`, `src/pages/Skills.tsx:72` |
| PROFISSIONAL | Fonte de título/rótulo parametrizado | Caixa alta | — | — | `src/lib/areaConfig.ts:8` |
| Progresso | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/components/training/WorkoutResultDialog.tsx:124` |
| Progresso | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Landing.tsx:75` |
| Progresso visível | title | Sentence case | — | — | `src/pages/Landing.tsx:174` |
| Propósito Forte | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/bossData.ts:32` |
| Proteína | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/MealDetail.tsx:58` |
| Proteínas | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Diet.tsx:195` |
| PRÓXIMA | Ação | Caixa alta | — | — | `src/components/onboarding/OnboardingWizard.tsx:999` |
| Próximo | Ação | Sentence case | Caixa alta CSS | — | `src/components/bosses/BossQuizDialog.tsx:452` |
| PRÓXIMO | Ação | Caixa alta | — | — | `src/components/onboarding/OnboardingWizard.tsx:553` |
| Próximo mês | aria-label | Sentence case | — | — | `src/components/missions/MissionHistoryCalendar.tsx:55`, `src/pages/Agenda.tsx:216` |
| Pular | Ação | Sentence case | — | — | `src/components/onboarding/OnboardingWizard.tsx:830` |
| Q | Fonte de título/rótulo parametrizado | Caixa alta | — | — | `src/components/training/TrainingPlanDialog.tsx:38`, `src/components/training/TrainingPlanDialog.tsx:39` |
| Qua | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/CreateMissionDialog.tsx:39`, `src/components/missions/MissionListRow.tsx:10`, `src/pages/MissionDetail.tsx:18` |
| QUADRO DE MISSÕES | Título | Caixa alta | — | — | `src/pages/Missions.tsx:131` |
| Quais dias da semana irá treinar? | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/components/training/TrainingPlanDialog.tsx:252` |
| Quarta-feira | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/CreateMissionDialog.tsx:39` |
| Quase todos os dias | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/bosses/BossQuizDialog.tsx:93` |
| Qui | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/CreateMissionDialog.tsx:40`, `src/components/missions/MissionListRow.tsx:11`, `src/pages/MissionDetail.tsx:19` |
| Quinta-feira | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/CreateMissionDialog.tsx:40` |
| Racionalização | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/bosses/BossQuizDialog.tsx:316` |
| Ranking | Fonte de título/rótulo parametrizado | Sentence case | — | ranking | `src/components/layout/BottomNav.tsx:20`, `src/components/layout/Sidebar.tsx:22` |
| RANKING | Título | Caixa alta | — | ranking | `src/pages/Ranking.tsx:63` |
| Ranking & Bosses | title | Title Case | — | ranking, bosses | `src/pages/settings/StatisticsSettings.tsx:117` |
| Ranking Global | Título | Title Case | Caixa alta CSS | ranking | `src/pages/Ranking.tsx:157` |
| Rara | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:245`, `src/pages/Achievements.tsx:18` |
| Raramente | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/bosses/BossQuizDialog.tsx:91` |
| Recarregar etapas de {mission.name} | aria-label | Sentence case | — | — | `src/components/dashboard/DailyMissionRow.tsx:62` |
| Receitas e despesas | Ação | Sentence case | — | — | `src/components/inventory/ExpenseBreakdown.tsx:40` |
| Recolher gráfico financeiro | aria-label | Sentence case | — | — | `src/components/inventory/ExpenseBreakdown.tsx:32` |
| RECOMEÇAR JORNADA | Ação | Caixa alta | — | — | `src/components/dashboard/StreakRewardScreen.tsx:102` |
| Recomendações | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/components/dashboard/EnergyCheckin.tsx:318` |
| Recompensas Exclusivas | Título visual / rótulo | Title Case | Caixa alta CSS | — | `src/pages/Shop.tsx:233` |
| Recompensas Físicas | Título | Title Case | Caixa alta CSS | — | `src/pages/Shop.tsx:247` |
| Recompensas Recebidas | Título | Title Case | Caixa alta CSS | — | `src/components/dashboard/StreakRewardScreen.tsx:246` |
| Recompensas Resgatadas ({redeemedPhysicalItems.length}) | Ação | Title Case | — | — | `src/pages/Shop.tsx:271` |
| Recompensas Resgatadas ({redeemedPhysicalItems.length}) | Título visual / rótulo | Title Case | Caixa alta CSS | — | `src/pages/Shop.tsx:278` |
| Reconstrutor Supremo | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:220` |
| Redefinir senha | Ação | Sentence case | — | — | `src/pages/ResetPassword.tsx:103` |
| Refeições | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/components/training/WorkoutResultDialog.tsx:107` |
| Referência | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:219` |
| Reforço Intermitente | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/bossData.ts:96` |
| Registrar ação de hoje | Ação | Sentence case | — | — | `src/components/missions/MissionDailySteps.tsx:77` |
| Registrar alimento | Ação | Sentence case | Caixa alta CSS | — | `src/pages/MealDetail.tsx:165` |
| Registrar Alimento | Título | Title Case | Caixa alta CSS | — | `src/components/diet/FoodDialog.tsx:160` |
| REGISTRAR CHECK-IN | Ação | Caixa alta | — | check-in | `src/components/dashboard/EnergyCheckin.tsx:341` |
| Registros Recentes | Título | Title Case | Caixa alta CSS | — | `src/pages/Journal.tsx:204` |
| Regras da Batalha | Título | Sentence case | Caixa alta CSS | — | `src/pages/BossDetail.tsx:535` |
| REGULARIZAR ASSINATURA | Ação | Caixa alta | — | — | `src/pages/InactiveSubscription.tsx:34` |
| Rei da Execução | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:165` |
| Rei do Ouro | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:174` |
| Remover | Ação | Sentence case | — | — | `src/pages/settings/ProfileSettings.tsx:181` |
| Remover etapa {index + 1} | aria-label | Sentence case | — | — | `src/components/missions/CreateMissionDialog.tsx:256` |
| Remover exercício | Ação | Sentence case | — | — | `src/components/training/ExerciseCard.tsx:179` |
| Remover filtro {AREAS.find(area =&gt; area.id === id)?.label} | aria-label | Sentence case | — | — | `src/components/dashboard/DailyMissionFilters.tsx:81` |
| Remover filtro {DIFFICULTIES[id - 1]} | aria-label | Sentence case | — | — | `src/components/dashboard/DailyMissionFilters.tsx:80` |
| Remover filtro {label} | aria-label | Sentence case | — | — | `src/components/missions/MissionFilterBands.tsx:41`, `src/components/missions/MissionFilterBands.tsx:42` |
| Remover filtro {TIMES.find(item =&gt; item.id === id)?.label} | aria-label | Sentence case | — | — | `src/components/dashboard/DailyMissionFilters.tsx:79` |
| Remover filtro de atrasados | aria-label | Sentence case | — | — | `src/pages/Agenda.tsx:283` |
| Remover série {i + 1} | aria-label | Sentence case | — | — | `src/components/training/ExerciseCard.tsx:157` |
| Reordenar | Ação | Sentence case | — | — | `src/components/ui/reorder-button.tsx:13` |
| Reportar bug | title | Sentence case | — | — | `src/pages/settings/SupportSettings.tsx:19` |
| Resgatar | Ação | Sentence case | Caixa alta CSS | — | `src/pages/Shop.tsx:179` |
| Resiliência | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/mockData.ts:38` |
| Resistência | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/mockData.ts:32` |
| Resumo | Título | Sentence case | Caixa alta CSS | — | `src/pages/Achievements.tsx:71` |
| Resumo | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/pages/Journal.tsx:154` |
| Return to Home | Ação | Title Case | — | return to home | `src/pages/NotFound.tsx:16` |
| Ritmo Constante | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:193` |
| Roxo | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/contexts/ThemeContext.tsx:45` |
| Rumo ao Destino | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:101` |
| S | Fonte de título/rótulo parametrizado | Caixa alta | — | — | `src/components/training/TrainingPlanDialog.tsx:36`, `src/components/training/TrainingPlanDialog.tsx:40`, `src/components/training/TrainingPlanDialog.tsx:41` |
| Sáb | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/CreateMissionDialog.tsx:42`, `src/components/missions/MissionListRow.tsx:11`, `src/pages/MissionDetail.tsx:21` |
| Sábado | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/CreateMissionDialog.tsx:42` |
| SábioAncião | Fonte de título/rótulo parametrizado | PascalCase | — | — | `src/data/mockData.ts:77` |
| Saída | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/inventory/AddTransactionDialog.tsx:168`, `src/components/inventory/TransactionTable.tsx:13` |
| Saídas | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/inventory/ResourceBag.tsx:22`, `src/components/inventory/ResourceBag.tsx:53` |
| Sair da conta | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/pages/settings/AccountSettings.tsx:114` |
| Saldo atual | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/pages/settings/FragmentsSettings.tsx:26` |
| Salvando golpe | Título | Sentence case | — | — | `src/contexts/BossContext.tsx:698` |
| Salvando missão | Título | Sentence case | — | — | `src/components/missions/MissionSaveDialog.tsx:15` |
| Salvando... | Ação | Sentence case | Caixa alta CSS | — | `src/components/diet/DietPlanDialog.tsx:339`, `src/components/training/TrainingPlanDialog.tsx:293` |
| Salvando... | Ação | Sentence case | — | — | `src/pages/BossDetail.tsx:371`, `src/pages/BossDetail.tsx:390`, `src/pages/ResetPassword.tsx:103`, `src/pages/settings/ProfileSettings.tsx:340` |
| Salvando… | Ação | Sentence case | — | — | `src/components/agenda/AddEventDialog.tsx:286`, `src/components/missions/CreateMissionDialog.tsx:348` |
| SALVANDO... | Ação | Caixa alta | — | — | `src/components/dashboard/EnergyCheckin.tsx:270`, `src/components/dashboard/EnergyCheckin.tsx:341`, `src/pages/Dashboard.tsx:426`, `src/pages/Dashboard.tsx:440` |
| Salvar | Ação | Sentence case | Caixa alta CSS | — | `src/components/diet/MealDialog.tsx:79`, `src/components/journal/JournalEntryDialog.tsx:124`, `src/components/training/MuscleSelectorDialog.tsx:136` |
| Salvar | Ação | Sentence case | — | — | `src/components/inventory/AddTransactionDialog.tsx:264` |
| Salvar alimento | Ação | Sentence case | Caixa alta CSS | — | `src/components/diet/FoodDialog.tsx:273` |
| Salvar alterações | Ação | Sentence case | — | — | `src/components/agenda/AddEventDialog.tsx:286`, `src/components/missions/CreateMissionDialog.tsx:348` |
| Salvar Alterações | Ação | Title Case | — | — | `src/pages/settings/ProfileSettings.tsx:340` |
| SALVAR E ENTRAR | Ação | Caixa alta | — | — | `src/components/auth/SetPassword.tsx:141` |
| Salvar Exercício | Ação | Title Case | Caixa alta CSS | — | `src/components/training/AddExerciseDialog.tsx:135` |
| Salvar Plano | Ação | Title Case | Caixa alta CSS | — | `src/components/diet/DietPlanDialog.tsx:339`, `src/components/training/TrainingPlanDialog.tsx:293` |
| Samurai | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/settings/GameplaySettings.tsx:16` |
| Santo Guerreiro | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:158` |
| Saúde / Físico | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/pages/settings/GameplaySettings.tsx:20` |
| Sedentário | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/diet/DietPlanDialog.tsx:44` |
| Seg | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/CreateMissionDialog.tsx:37`, `src/components/missions/MissionListRow.tsx:10`, `src/pages/MissionDetail.tsx:16` |
| Segunda-feira | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/CreateMissionDialog.tsx:37` |
| Selecionar | Ação | Sentence case | — | — | `src/components/missions/CreateMissionDialog.tsx:305` |
| Selecione | Ação | Sentence case | — | — | `src/components/agenda/AddEventDialog.tsx:224` |
| Selecione a categoria | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/inventory/AddTransactionDialog.tsx:98` |
| Selecione a data | Ação | Sentence case | — | — | `src/components/inventory/AddTransactionDialog.tsx:217` |
| Selecione a data | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/inventory/AddTransactionDialog.tsx:102` |
| Selecione sua data | Ação | Sentence case | — | — | `src/components/diet/DietPlanDialog.tsx:242` |
| Selo do Guerreiro | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/mockData.ts:70` |
| Sem ação prevista | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/MissionHistoryCalendar.tsx:16` |
| Sem horário | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/dashboard/DailyMissionFilters.tsx:13` |
| Sem Resistência | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:192` |
| Semana | Ação | Sentence case | — | — | `src/pages/Agenda.tsx:279` |
| Senhor dos Raros | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:181` |
| Série {set.index}: {set.reps} reps | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/pages/TrainingDay.tsx:747` |
| Série {set.index}: {set.reps} reps • {set.weight}kg | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/pages/TrainingDay.tsx:747` |
| Servo Fiel | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:156` |
| Sessões ativas | Título | Sentence case | Caixa alta CSS | — | `src/pages/settings/AccountSettings.tsx:97` |
| Sex | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/CreateMissionDialog.tsx:41`, `src/components/missions/MissionListRow.tsx:11`, `src/pages/MissionDetail.tsx:20` |
| Sexo | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Profile.tsx:66` |
| Sexta-feira | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/CreateMissionDialog.tsx:41` |
| Sim, abandonar batalha | Ação | Sentence case | Caixa alta CSS | — | `src/pages/BossDetail.tsx:623` |
| Sim, estou pronto! | Ação | Sentence case | Caixa alta CSS | — | `src/pages/BossDetail.tsx:585` |
| Skills | Fonte de título/rótulo parametrizado | Sentence case | — | skills | `src/components/layout/BottomNav.tsx:16`, `src/components/layout/Sidebar.tsx:18`, `src/pages/Landing.tsx:30` |
| SKILLS | Título | Caixa alta | — | skills | `src/pages/Skills.tsx:151` |
| Sociabilidade | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/mockData.ts:37` |
| Social | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/settings/GameplaySettings.tsx:25` |
| Solicitar novo link | Ação | Sentence case | — | link | `src/pages/ResetPassword.tsx:70` |
| STATS OVERVIEW | Título | Caixa alta | — | — | `src/components/dashboard/AttributeRadar.tsx:24` |
| SUA JORNADA COMEÇA AGORA! | Título | Caixa alta | — | — | `src/components/onboarding/OnboardingWizard.tsx:360` |
| Subir exercício {exercise.name} | aria-label | Sentence case | — | — | `src/components/training/ExerciseOrder.tsx:35` |
| Subir missão {mission.name} | aria-label | Sentence case | — | — | `src/components/dashboard/DailyMissionOrder.tsx:34` |
| Substituição Comportamental | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/components/bosses/BossQuizDialog.tsx:322` |
| Sugestões | title | Sentence case | — | — | `src/pages/settings/SupportSettings.tsx:20` |
| Suporte | title | Sentence case | — | — | `src/pages/settings/SettingsHub.tsx:93`, `src/pages/settings/SupportSettings.tsx:13` |
| suporte@gabrielconde.com.br | Ação | Minúsculas | — | — | `src/pages/Privacy.tsx:136`, `src/pages/Terms.tsx:72` |
| suporte@gabrielconde.com.br | Ação HTML | Minúsculas | — | — | `public/privacy/index.html:199`, `public/privacy/index.html:207`, `public/terms/index.html:141` |
| T | Fonte de título/rótulo parametrizado | Caixa alta | — | — | `src/components/training/TrainingPlanDialog.tsx:37` |
| Tarde | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/dashboard/DailyMissionFilters.tsx:12` |
| Técnica | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/mockData.ts:42` |
| Tentar de novo | Ação | Sentence case | — | — | `src/components/dashboard/DailyMissionRow.tsx:62` |
| Tentar novamente | Ação | Sentence case | — | — | `src/components/dashboard/CharacterCard.tsx:105`, `src/components/dashboard/DailyMissionOrder.tsx:111`, `src/components/dashboard/EnergyCheckin.tsx:339`, `src/components/dashboard/EnergyHistoryCard.tsx:39`, `src/components/diet/WaterIntake.tsx:46`, `src/components/missions/CreateMissionDialog.tsx:226`, `src/components/missions/MissionDailySteps.tsx:48`, `src/components/missions/MissionSaveDialog.tsx:24`, `src/contexts/BossContext.tsx:707`, `src/contexts/GameContext.tsx:482`, `src/pages/Dashboard.tsx:126`, `src/pages/Dashboard.tsx:280`, `src/pages/Dashboard.tsx:364`, `src/pages/Diet.tsx:230`, `src/pages/MissionDetail.tsx:50`, `src/pages/Missions.tsx:62`, `src/pages/Ranking.tsx:80`, `src/pages/Shop.tsx:202` |
| Tentar Novamente | Ação | Title Case | Caixa alta CSS | — | `src/pages/BossDetail.tsx:246` |
| TENTAR NOVAMENTE | Ação | Caixa alta | — | — | `src/components/ErrorBoundary.tsx:50` |
| Ter | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/CreateMissionDialog.tsx:38`, `src/components/missions/MissionListRow.tsx:10`, `src/pages/MissionDetail.tsx:17` |
| Terça-feira | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/CreateMissionDialog.tsx:38` |
| Termos de uso | title | Sentence case | — | — | `src/pages/settings/SupportSettings.tsx:22` |
| Termos de Uso | Ação | Title Case | — | — | `src/pages/Landing.tsx:212`, `src/pages/Privacy.tsx:146` |
| Termos de Uso | Título | Title Case | — | — | `src/pages/Terms.tsx:43` |
| Termos de Uso | title | Title Case | — | — | `src/pages/settings/LegalSettings.tsx:39` |
| Termos de Uso | Ação HTML | Title Case | — | — | `public/privacy/index.html:214` |
| Termos de Uso | Título HTML | Title Case | — | — | `public/terms/index.html:127` |
| Termos de Uso - Passe de Batalha | Título HTML | Title Case | — | — | `public/terms/index.html:6` |
| TitãDaVontade | Fonte de título/rótulo parametrizado | PascalCase | — | — | `src/data/mockData.ts:81` |
| Todas | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/missions/AreaMissionsView.tsx:142`, `src/pages/Achievements.tsx:15` |
| Todas as Conquistas | Título | Sentence case | Caixa alta CSS | — | `src/pages/Achievements.tsx:130` |
| Todo o período | Ação | Sentence case | — | — | `src/components/inventory/ResourceBag.tsx:84` |
| Todos | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/inventory/ResourceBag.tsx:21` |
| Todos ({bosses.length}) | Ação | Sentence case | Caixa alta CSS | — | `src/pages/Bosses.tsx:137` |
| Todos os dias | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/bosses/BossQuizDialog.tsx:94` |
| Tolerar o Tédio | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/bossData.ts:102` |
| Top 10 | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:125` |
| Toque da Distração | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/bossData.ts:164` |
| Trabalhador | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:161` |
| Trabalho | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/settings/GameplaySettings.tsx:23` |
| Transforme sua rotina em uma jornada de evolução. | Título | Sentence case | — | — | `src/pages/Landing.tsx:121` |
| Treino | Título | Sentence case | Caixa alta CSS | — | `src/pages/Training.tsx:106` |
| Treino | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Inventory.tsx:37` |
| Treino Concluído Hoje | Ação | Title Case | Caixa alta CSS | — | `src/pages/TrainingDay.tsx:460` |
| Treino Concluído! | Título | Title Case | Caixa alta CSS | — | `src/components/training/WorkoutResultDialog.tsx:88` |
| Treino de {selectedMuscles.map(m =&gt; m.name).join(', ')} | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/pages/TrainingDay.tsx:511` |
| Treino Encerrado | Título | Title Case | Caixa alta CSS | — | `src/components/training/WorkoutResultDialog.tsx:88` |
| Treinos | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Landing.tsx:45` |
| Treinos & Dieta | title | Title Case | — | — | `src/pages/settings/StatisticsSettings.tsx:96` |
| TROCAR FOTO | Ação | Caixa alta | — | — | `src/components/onboarding/OnboardingWizard.tsx:812` |
| Troféu Primeira Vitória | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/mockData.ts:68` |
| Uau... Seu personagem ficou insano! | Título | Sentence case | — | — | `src/components/onboarding/OnboardingWizard.tsx:745` |
| Último ano | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/diet/WaterIntake.tsx:14` |
| Últimos 30 dias | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Ranking.tsx:14` |
| Últimos 7 dias | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/pages/Ranking.tsx:13` |
| Uma vez | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/components/bosses/BossQuizDialog.tsx:112` |
| V 1.0 MVP | Título visual / rótulo | Caixa alta | — | — | `src/components/layout/Sidebar.tsx:88` |
| Vamos começar pelo básico. | Título | Sentence case | — | — | `src/components/onboarding/OnboardingWizard.tsx:570` |
| Vamos dar vida a sua nova versão: | Título | Sentence case | — | — | `src/components/onboarding/OnboardingWizard.tsx:767` |
| Ver {count} missão | Ação | Sentence case | — | — | `src/components/dashboard/DailyMissionFilters.tsx:39` |
| Ver {count} missões | Ação | Sentence case | — | — | `src/components/dashboard/DailyMissionFilters.tsx:39` |
| Ver Detalhes do Resgate | Ação | Title Case | Caixa alta CSS | — | `src/pages/Shop.tsx:163` |
| Ver funções | Ação | Sentence case | Caixa alta CSS | — | `src/pages/Landing.tsx:137` |
| Ver histórico de energia. Nível atual {level} de {maxLevel} | aria-label | Sentence case | — | — | `src/components/dashboard/EnergyHistoryCard.tsx:195` |
| Ver histórico de ingestão de água. Total de hoje: {total} | aria-label | Sentence case | — | — | `src/components/diet/WaterIntake.tsx:142` |
| Ver mais | Ação | Sentence case | — | — | `src/pages/Agenda.tsx:299` |
| Ver menos | Ação | Sentence case | — | — | `src/pages/Agenda.tsx:299`, `src/pages/Journal.tsx:208` |
| Ver missão: {m.name} | aria-label | Sentence case | — | — | `src/components/missions/AreaMissionsView.tsx:274` |
| Ver missão: {mission.name} | aria-label | Sentence case | — | — | `src/components/missions/MissionListRow.tsx:19` |
| Ver Skills | aria-label | Title Case | — | skills | `src/pages/Dashboard.tsx:257` |
| Ver todos | Ação | Sentence case | — | — | `src/pages/Journal.tsx:208` |
| Verde | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/contexts/ThemeContext.tsx:54` |
| Verificando... | Ação | Sentence case | — | — | `src/pages/settings/IntegrationsSettings.tsx:61` |
| Verifique seu e-mail | Título | Sentence case | — | e-mail | `src/pages/ForgotPassword.tsx:40` |
| Vermelho | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/contexts/ThemeContext.tsx:36` |
| Versão | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/pages/settings/SupportSettings.tsx:29` |
| Veterano | Fonte de título/rótulo parametrizado | Sentence case | — | — | `src/data/achievementsData.ts:217` |
| Veterano de Guerra | Fonte de título/rótulo parametrizado | Title Case | — | — | `src/data/achievementsData.ts:200` |
| Visão financeira | Título | Sentence case | Caixa alta CSS | — | `src/components/inventory/ExpenseBreakdown.tsx:31` |
| Você alcançou o Nível {level} | Título visual / rótulo | Sentence case | Caixa alta CSS | — | `src/components/ui/LevelUpOverlay.tsx:167` |
| Voltar | Ação | Sentence case | Caixa alta CSS | — | `src/components/bosses/BossQuizDialog.tsx:498`, `src/components/bosses/BossQuizDialog.tsx:526`, `src/components/onboarding/OnboardingWizard.tsx:615`, `src/components/onboarding/OnboardingWizard.tsx:695`, `src/components/onboarding/OnboardingWizard.tsx:849`, `src/components/onboarding/OnboardingWizard.tsx:1009`, `src/components/onboarding/OnboardingWizard.tsx:1206` |
| Voltar | aria-label | Sentence case | — | — | `src/components/missions/AreaMissionsView.tsx:152`, `src/components/onboarding/OnboardingWizard.tsx:388`, `src/pages/Achievements.tsx:46`, `src/pages/Agenda.tsx:178`, `src/pages/Diet.tsx:204`, `src/pages/Journal.tsx:122`, `src/pages/MealDetail.tsx:67`, `src/pages/Resources.tsx:16`, `src/pages/Shop.tsx:206`, `src/pages/Training.tsx:90`, `src/pages/TrainingDay.tsx:366` |
| Voltar | Ação | Sentence case | — | — | `src/components/settings/SettingsHeader.tsx:15`, `src/pages/BossDetail.tsx:104`, `src/pages/settings/LegalSettings.tsx:11` |
| Voltar para a página inicial | Ação | Sentence case | — | — | `src/pages/Privacy.tsx:85`, `src/pages/Terms.tsx:33` |
| Voltar para Dieta | Ação | Title Case | — | — | `src/pages/MealDetail.tsx:40` |
| Voltar para Missões | Ação | Title Case | — | — | `src/pages/MissionDetail.tsx:44` |
| Voltar para o login | Ação | Sentence case | — | login | `src/pages/ForgotPassword.tsx:45`, `src/pages/ForgotPassword.tsx:75` |
