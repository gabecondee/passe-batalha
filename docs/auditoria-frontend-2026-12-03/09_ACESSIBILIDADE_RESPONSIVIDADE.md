# Acessibilidade e responsividade

Data: 03/12/2026 · Escopo: diretório de trabalho atual, incluindo alterações locais preexistentes.

Evidências `arquivo:linha` referem-se à numeração observada nesta auditoria. **Análise estática não equivale a validação visual ou funcional em produção.** Metodologia, limitações e verificações: [resumo executivo](00_RESUMO_EXECUTIVO.md).

## Alcance

Análise de semântica, atributos, foco e regras CSS; sem auditoria WCAG completa, leitor de tela, axe, navegação real por teclado ou medição de pixels. O navegador interno falhou em acessar localhost (ERR_CONNECTION_TIMED_OUT), e a tentativa Windows falhou com unknown or expired node_repl continuation. Nenhuma tela, dispositivo ou tema foi visualmente validado; não foram obtidos screenshots persistentes. O servidor Vite iniciou localmente.

## Contraste calculado dos tokens

Cálculo sRGB/HSL: converter HSL em RGB, linearizar cada canal (<=0,04045: c/12,92; demais: ((c+0,055)/1,055)^2,4); luminância 0,2126R+0,7152G+0,0722B; razão (Lmaior+0,05)/(Lmenor+0,05). Avaliação de texto normal usa referência 4,5:1; texto grande pode ter critério diferente. São pares opacos dos tokens efetivos, **não contraste computado da página**, que pode incluir transparência/gradiente/imagem.

| Tema | foreground/background | muted-foreground/card | primary-foreground/primary | accent-foreground/accent |
| --- | --- | --- | --- | --- |
| hunter | 18.50 | 6.84 | 9.97 | 9.14 |
| azul | 18.33 | 6.24 | 3.36 | 10.40 |
| berserker | 18.07 | 5.04 | 4.28 | 3.35 |
| arcane | 18.13 | 5.02 | 4.54 | 3.32 |
| nature | 18.11 | 5.78 | 2.31 | 1.64 |
| minimal | 18.27 | 4.50 | 3.64 | 2.54 |

Pares abaixo de 4,5 são evidência de risco para texto normal quando esses tokens são usados juntos. Tamanhos/pesos reais e sobreposições precisam ser conferidos. A auditoria não declara conformidade de nenhum tema.

## Evidências favoráveis e lacunas

| Tema de análise | Evidências | Conclusão delimitada |
| --- | --- | --- |
| Teclado e foco nas primitivas | Button tem focus-visible:ring; input/textarea e wrappers Radix trazem estados de foco; Dialog/Select/Tabs delegam comportamento à biblioteca. | Base reutilizável, sem prova de foco correto nos fluxos compostos ou sobrescritos. |
| Modais independentes | Achievements DetailDialog, Shop e WorkoutResultDialog usam motion.div e backdrop; sem role=dialog/aria-modal nem gerenciamento de foco/Escape nesses componentes. | Lacuna estática confirmada nesses contratos; navegação assistiva real não testada. |
| Cards clicáveis | MealDetail:130 div com onClick; Shop:123 div onClick. Bosses:187 usa button nativo para navegar e disabled para bloqueio. | Nem todo clique de card possui equivalente nativo de teclado. Há correções locais de Enter/Espaço em AreaMissionsView e exclusão de boss. |
| Labels / nomes | Profile e ProfileSettings usam useId e file input; RankingAvatar tem fallback role=img/aria-label; ExerciseCard usa aria-pressed; seletor de músculos tem labels. | Cobertura parcial; botões X de detalhe de conquista e vários voltar/ícones locais precisam revisão específica. |
| Estado de seleção | ResourceBag e ExpenseBreakdown usam aria-pressed/aria-expanded; ThemeCard mostra check/borda sem aria-pressed/radiogroup. | Seleção do tema depende de apresentação sem estado programático equivalente no botão. |
| Idioma | index.html:2 define lang=en; conteúdo majoritário é pt-BR; NotFound e labels Close permanecem em inglês. | Idioma do documento é inconsistente com a interface principal; impacto em pronúncia e navegação assistiva. |
| Movimento | Framer Motion e loops CSS; nenhuma ocorrência de prefers-reduced-motion/useReducedMotion/MotionConfig reducedMotion encontrada. | Ausência de adaptação explícita encontrada; não garante efeito de toda dependência externa. |
| Semântica de dados | TransactionTable usa botões/lista; ExpenseBreakdown oculta gráfico de AT e oferece legenda textual com valores/percentuais. | Nome do arquivo não é semântica table; alternativa textual do financeiro é um ponto positivo. |
| Gráficos de atributos | SkillsRadar oferece hover; AttributeRadar usa eixos/cores/níveis; não há tabela alternativa compartilhada. | Valores e interação por teclado precisam verificação; cores não podem ser a única via de identificar séries. |
| Feedback assíncrono | role=alert/status em GameContext, missões, economia e ranking; loaders e toast em outros módulos. | Anúncio de status é inconsistente entre áreas; fechamento/erro de formulários precisa teste. |
| Legibilidade / alvo de toque | BottomNav text-[9px], sete colunas; vários rótulos 9–11px e tracking amplo; ícones internos h-3/w-3. | Tamanho do ícone não equivale ao alvo; medir área clicável real em mobile/zoom antes de afirmar violação. |
| Overflow / responsividade | overflow-x:hidden global; vh em diálogos; tabela financeira como lista; no-scrollbar; fixed bottom navigation. | Potencial de clipping e foco escondido; sem constatação visual nas resoluções. |

## Inventário de marcações acessíveis e teclado

Lista por arquivo com aria-*, role, tabIndex e onKeyDown no JSX obtidos via AST; sua presença não comprova que os valores/nomes sejam adequados.

| Arquivo | Marcação / evidência |
| --- | --- |
| src/components/auth/SetPassword.tsx | tabIndex `src/components/auth/SetPassword.tsx:109`; tabIndex `src/components/auth/SetPassword.tsx:131` |
| src/components/bosses/BossQuizDialog.tsx | onKeyDown `src/components/bosses/BossQuizDialog.tsx:443` |
| src/components/dashboard/EnergyCheckin.tsx | role `src/components/dashboard/EnergyCheckin.tsx:323` |
| src/components/diet/DietPlanDialog.tsx | aria-label `src/components/diet/DietPlanDialog.tsx:72`; aria-label `src/components/diet/DietPlanDialog.tsx:94` |
| src/components/inventory/AddTransactionDialog.tsx | aria-pressed `src/components/inventory/AddTransactionDialog.tsx:171` |
| src/components/inventory/ExpenseBreakdown.tsx | aria-label `src/components/inventory/ExpenseBreakdown.tsx:32`; aria-expanded `src/components/inventory/ExpenseBreakdown.tsx:32`; aria-controls `src/components/inventory/ExpenseBreakdown.tsx:32`; role `src/components/inventory/ExpenseBreakdown.tsx:39`; aria-label `src/components/inventory/ExpenseBreakdown.tsx:39`; aria-pressed `src/components/inventory/ExpenseBreakdown.tsx:40`; aria-pressed `src/components/inventory/ExpenseBreakdown.tsx:41`; aria-hidden `src/components/inventory/ExpenseBreakdown.tsx:46`; aria-label `src/components/inventory/ExpenseBreakdown.tsx:58` |
| src/components/inventory/ResourceBag.tsx | aria-label `src/components/inventory/ResourceBag.tsx:60`; role `src/components/inventory/ResourceBag.tsx:83`; aria-label `src/components/inventory/ResourceBag.tsx:83`; aria-pressed `src/components/inventory/ResourceBag.tsx:84`; aria-pressed `src/components/inventory/ResourceBag.tsx:85`; aria-pressed `src/components/inventory/ResourceBag.tsx:88`; aria-label `src/components/inventory/ResourceBag.tsx:99`; aria-label `src/components/inventory/ResourceBag.tsx:105`; aria-label `src/components/inventory/ResourceBag.tsx:111` |
| src/components/inventory/TransactionTable.tsx | aria-label `src/components/inventory/TransactionTable.tsx:32` |
| src/components/missions/AreaMissionsView.tsx | aria-label `src/components/missions/AreaMissionsView.tsx:151`; role `src/components/missions/AreaMissionsView.tsx:266`; tabIndex `src/components/missions/AreaMissionsView.tsx:266`; onKeyDown `src/components/missions/AreaMissionsView.tsx:266`; aria-label `src/components/missions/AreaMissionsView.tsx:307` |
| src/components/missions/CreateMissionDialog.tsx | aria-hidden `src/components/missions/CreateMissionDialog.tsx:421` |
| src/components/missions/MissionSaveDialog.tsx | role `src/components/missions/MissionSaveDialog.tsx:20`; aria-hidden `src/components/missions/MissionSaveDialog.tsx:21` |
| src/components/onboarding/OnboardingWizard.tsx | aria-label `src/components/onboarding/OnboardingWizard.tsx:388`; onKeyDown `src/components/onboarding/OnboardingWizard.tsx:594`; aria-hidden `src/components/onboarding/OnboardingWizard.tsx:641`; aria-hidden `src/components/onboarding/OnboardingWizard.tsx:716`; aria-hidden `src/components/onboarding/OnboardingWizard.tsx:916`; aria-hidden `src/components/onboarding/OnboardingWizard.tsx:1106`; aria-label `src/components/onboarding/OnboardingWizard.tsx:1343` |
| src/components/ranking/RankingAvatar.tsx | role `src/components/ranking/RankingAvatar.tsx:10`; aria-label `src/components/ranking/RankingAvatar.tsx:10` |
| src/components/training/AddExerciseDialog.tsx | aria-label `src/components/training/AddExerciseDialog.tsx:47`; aria-label `src/components/training/AddExerciseDialog.tsx:69` |
| src/components/training/ExerciseCard.tsx | aria-label `src/components/training/ExerciseCard.tsx:129`; aria-pressed `src/components/training/ExerciseCard.tsx:129`; aria-label `src/components/training/ExerciseCard.tsx:157`; aria-label `src/components/training/ExerciseCard.tsx:170` |
| src/components/training/MuscleIcon.tsx | aria-hidden `src/components/training/MuscleIcon.tsx:52` |
| src/components/training/MuscleSelectorDialog.tsx | aria-label `src/components/training/MuscleSelectorDialog.tsx:51`; aria-pressed `src/components/training/MuscleSelectorDialog.tsx:65`; aria-label `src/components/training/MuscleSelectorDialog.tsx:65` |
| src/components/training/TrainingPlanDialog.tsx | aria-label `src/components/training/TrainingPlanDialog.tsx:76`; aria-label `src/components/training/TrainingPlanDialog.tsx:98`; aria-label `src/components/training/TrainingPlanDialog.tsx:259`; aria-pressed `src/components/training/TrainingPlanDialog.tsx:259`; aria-label `src/components/training/TrainingPlanDialog.tsx:283` |
| src/components/training/WorkoutResultDialog.tsx | aria-label `src/components/training/WorkoutResultDialog.tsx:46` |
| src/contexts/BossContext.tsx | role `src/contexts/BossContext.tsx:703`; aria-hidden `src/contexts/BossContext.tsx:704` |
| src/contexts/GameContext.tsx | role `src/contexts/GameContext.tsx:461`; role `src/contexts/GameContext.tsx:468` |
| src/pages/Achievements.tsx | aria-label `src/pages/Achievements.tsx:46`; aria-label `src/pages/Achievements.tsx:248` |
| src/pages/Agenda.tsx | aria-label `src/pages/Agenda.tsx:168`; aria-label `src/pages/Agenda.tsx:219`; aria-label `src/pages/Agenda.tsx:229`; role `src/pages/Agenda.tsx:257`; aria-expanded `src/pages/Agenda.tsx:266`; aria-label `src/pages/Agenda.tsx:327`; aria-label `src/pages/Agenda.tsx:337`; aria-label `src/pages/Agenda.tsx:408`; aria-label `src/pages/Agenda.tsx:483`; aria-label `src/pages/Agenda.tsx:510` |
| src/pages/BossDetail.tsx | aria-label `src/pages/BossDetail.tsx:153`; aria-hidden `src/pages/BossDetail.tsx:303` |
| src/pages/Bosses.tsx | aria-label `src/pages/Bosses.tsx:77`; role `src/pages/Bosses.tsx:282`; tabIndex `src/pages/Bosses.tsx:282`; onKeyDown `src/pages/Bosses.tsx:282`; aria-label `src/pages/Bosses.tsx:282` |
| src/pages/Dashboard.tsx | role `src/pages/Dashboard.tsx:112`; aria-label `src/pages/Dashboard.tsx:132`; aria-label `src/pages/Dashboard.tsx:282`; role `src/pages/Dashboard.tsx:382`; role `src/pages/Dashboard.tsx:385` |
| src/pages/Diet.tsx | aria-label `src/pages/Diet.tsx:214` |
| src/pages/Journal.tsx | aria-label `src/pages/Journal.tsx:122` |
| src/pages/Landing.tsx | aria-label `src/pages/Landing.tsx:91` |
| src/pages/MealDetail.tsx | aria-label `src/pages/MealDetail.tsx:67`; aria-label `src/pages/MealDetail.tsx:83`; aria-label `src/pages/MealDetail.tsx:147` |
| src/pages/Missions.tsx | role `src/pages/Missions.tsx:74`; role `src/pages/Missions.tsx:77` |
| src/pages/Privacy.tsx | aria-label `src/pages/Privacy.tsx:70` |
| src/pages/Profile.tsx | aria-disabled `src/pages/Profile.tsx:88` |
| src/pages/Ranking.tsx | role `src/pages/Ranking.tsx:79`; role `src/pages/Ranking.tsx:82` |
| src/pages/Resources.tsx | aria-label `src/pages/Resources.tsx:16` |
| src/pages/settings/ProfileSettings.tsx | aria-disabled `src/pages/settings/ProfileSettings.tsx:167` |
| src/pages/Shop.tsx | role `src/pages/Shop.tsx:202`; aria-label `src/pages/Shop.tsx:206`; aria-label `src/pages/Shop.tsx:331`; aria-label `src/pages/Shop.tsx:421` |
| src/pages/Skills.tsx | aria-label `src/pages/Skills.tsx:179` |
| src/pages/Terms.tsx | aria-label `src/pages/Terms.tsx:18` |
| src/pages/Training.tsx | aria-label `src/pages/Training.tsx:90`; aria-label `src/pages/Training.tsx:202` |
| src/pages/TrainingDay.tsx | aria-label `src/pages/TrainingDay.tsx:359`; aria-label `src/pages/TrainingDay.tsx:394`; aria-expanded `src/pages/TrainingDay.tsx:607` |

## Matriz de inspeção visual pendente

| Escopo | Viewports propostos para futura verificação | Estado |
| --- | --- | --- |
| Landing, legais, auth/recuperação/404 | 360×800, 768×1024, 1440×900; zoom 200% e reflow | Não executado |
| Dashboard/Skills/Missions/Inventário/Ranking | Mesmas larguras; seis temas atuais antes de alterar; dois futuros após implementação | Não executado |
| Bosses/BossDetail, Training/TrainingDay, Diet/MealDetail | Estados vazio, carregando, erro, ativo, concluído; modais abertos e teclado virtual | Não executado |
| Agenda/Google, loja/economia/conquistas | Dados sintéticos; falhas/retry; modal sobre barra/toast/overlay; reduzir movimento | Não executado |
| Settings e interfaces secundárias | Salvar/erro, upload, calendário, foco inicial/retorno, Escape, Tab/Shift+Tab | Não executado |
