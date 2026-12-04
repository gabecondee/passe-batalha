# Mapeamento funcional e referência de regressão

Data: 03/12/2026 · Escopo: diretório de trabalho atual, incluindo alterações locais preexistentes.

Evidências `arquivo:linha` referem-se à numeração observada nesta auditoria. **Análise estática não equivale a validação visual ou funcional em produção.** Metodologia, limitações e verificações: [resumo executivo](00_RESUMO_EXECUTIVO.md).

## Referência de regressão funcional por página

As ações abaixo foram identificadas no código; execução com usuários, banco, OAuth, pagamentos, IA e uploads não foi realizada. Os contratos das props e consumidores estão no documento 03; o grafo no 01.

### Achievements

Filtrar raridade; ordenar desbloqueadas/progresso; consultar resumo e detalhe de desbloqueada; scroll arrastável.

Fontes de estado: { useDragScroll } — @/hooks/useDragScroll; { useAchievementsData, type AchievementStatus } — @/hooks/useAchievementsData.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onClick | `src/pages/Achievements.tsx:46` | onClick={() => navigate(-1)} |
| onClick | `src/pages/Achievements.tsx:108` | onClick={() => setFilter(f.id)} |
| onClick | `src/pages/Achievements.tsx:142` | onClick={() => a.unlocked && setDetail(a)} |
| onClose | `src/pages/Achievements.tsx:155` | onClose={() => setDetail(null)} |
| onClick | `src/pages/Achievements.tsx:193` | onClick={onClick} |
| onClick | `src/pages/Achievements.tsx:274` | onClick={onClose} |
| onClick | `src/pages/Achievements.tsx:279` | onClick={(e) => e.stopPropagation()} |
| onClick | `src/pages/Achievements.tsx:291` | onClick={onClose} |

Estados locais nomeados: filter, detail.

### Agenda

Navegar mês/dia; ordenar horários; contar status; CRUD e conclusão; recorrência; conectar/desconectar/sincronizar Google; navegar para treino vinculado.

Fontes de estado: { useAgenda } — @/hooks/useAgenda.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onClick | `src/pages/Agenda.tsx:168` | onClick={() => navigate(-1)} |
| onClick | `src/pages/Agenda.tsx:219` | onClick={() => syncGoogleEvents()} |
| onClick | `src/pages/Agenda.tsx:229` | onClick={() => disconnectGoogleCalendar()} |
| onClick | `src/pages/Agenda.tsx:242` | onClick={() => connectGoogleCalendar()} |
| onClick | `src/pages/Agenda.tsx:266` | onClick={() => setTodayOpen((v) => !v)} |
| onToggle | `src/pages/Agenda.tsx:304` | onToggle={() => toggleComplete(e.id)} |
| onEdit | `src/pages/Agenda.tsx:304` | onEdit={e.source === 'manual' ? () => openEdit(e) : undefined} |
| onClick | `src/pages/Agenda.tsx:327` | onClick={() => setMonthCursor(subMonths(monthCursor, 1))} |
| onClick | `src/pages/Agenda.tsx:337` | onClick={() => setMonthCursor(addMonths(monthCursor, 1))} |
| onClick | `src/pages/Agenda.tsx:367` | onClick={() => { setSelectedDay(d); setTodayOpen(true); }} |
| onClick | `src/pages/Agenda.tsx:408` | onClick={openCreate} |
| onCreate | `src/pages/Agenda.tsx:417` | onCreate={createEvent} |
| onUpdate | `src/pages/Agenda.tsx:417` | onUpdate={updateEvent} |
| onDelete | `src/pages/Agenda.tsx:417` | onDelete={deleteEvent} |
| onOpenChange | `src/pages/Agenda.tsx:417` | onOpenChange={(o) => { setDialogOpen(o); if (!o) setEditingEvent(null); }} |
| onClick | `src/pages/Agenda.tsx:483` | onClick={onToggle} |
| onClick | `src/pages/Agenda.tsx:510` | onClick={onEdit} |

Estados locais nomeados: monthCursor, selectedDay, dialogOpen, editingEvent, todayOpen.

### BossDetail

Resolver id; iniciar/reiniciar; bestiário; calendário e ação diária sim/não; abandonar e excluir com diálogos; consultar HP/XP/progresso.

Fontes de estado: {
  getBattleDayDateKey,
  getBattleDayForDate,
  getCalendarStartOffset,
  useBoss,
} — @/contexts/BossContext.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onClick | `src/pages/BossDetail.tsx:104` | onClick={() => navigate('/bosses')} |
| onError | `src/pages/BossDetail.tsx:137` | onError={(e) => { const fallback = localImageUrl('/images/bosses/boss-morthzul.jpg'); if (e.currentTarget.getAttribute('src') !== fallback) e.currentTarget.src = fallback; }} |
| onClick | `src/pages/BossDetail.tsx:153` | onClick={() => setConfirmDeleteOpen(true)} |
| onClick | `src/pages/BossDetail.tsx:175` | onClick={() => setBestiaryOpen(true)} |
| onClick | `src/pages/BossDetail.tsx:229` | onClick={() => setConfirmStartOpen(true)} |
| onClick | `src/pages/BossDetail.tsx:237` | onClick={() => setConfirmAbandonOpen(true)} |
| onClick | `src/pages/BossDetail.tsx:246` | onClick={() => setConfirmStartOpen(true)} |
| onClick | `src/pages/BossDetail.tsx:324` | onClick={() => isClickable && setSelectedDay(calendarDay)} |
| onOpenChange | `src/pages/BossDetail.tsx:358` | onOpenChange={(open) => !open && setSelectedDay(null)} |
| onClick | `src/pages/BossDetail.tsx:371` | onClick={async () => { setRecordingDay(selectedDay!); try { const saved = await recordDayAction(boss.id, selectedDay!, true); if (saved) setSelectedDay(null); } finally { setRecordingDay(null); } }} |
| onClick | `src/pages/BossDetail.tsx:390` | onClick={async () => { setRecordingDay(selectedDay!); try { const saved = await recordDayAction(boss.id, selectedDay!, false); if (saved) setSelectedDay(null); } finally { setRecordingDay(null); } }} |
| onOpenChange | `src/pages/BossDetail.tsx:453` | onOpenChange={setBestiaryOpen} |
| onOpenChange | `src/pages/BossDetail.tsx:549` | onOpenChange={setConfirmStartOpen} |
| onClick | `src/pages/BossDetail.tsx:585` | onClick={() => { setConfirmStartOpen(false); startBattle(boss.id); }} |
| onClick | `src/pages/BossDetail.tsx:591` | onClick={() => setConfirmStartOpen(false)} |
| onOpenChange | `src/pages/BossDetail.tsx:603` | onOpenChange={setConfirmAbandonOpen} |
| onClick | `src/pages/BossDetail.tsx:623` | onClick={() => { setConfirmAbandonOpen(false); abandonBattle(boss.id); }} |
| onClick | `src/pages/BossDetail.tsx:629` | onClick={() => setConfirmAbandonOpen(false)} |
| onOpenChange | `src/pages/BossDetail.tsx:640` | onOpenChange={setConfirmDeleteOpen} |
| onClick | `src/pages/BossDetail.tsx:650` | onClick={() => { setConfirmDeleteOpen(false); deleteBoss(boss.id); navigate('/bosses'); }} |

Estados locais nomeados: selectedDay, bestiaryOpen, confirmStartOpen, confirmAbandonOpen, confirmDeleteOpen, testUnlocked, recordingDay.

### Bosses

Filtrar todos/em batalha; bloquear por classe/condição; abrir detalhe; quiz de criação; histórico; confirmar exclusão.

Fontes de estado: { useGame } — @/contexts/GameContext; { useBoss } — @/contexts/BossContext.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onClick | `src/pages/Bosses.tsx:77` | onClick={() => setHistoryOpen(true)} |
| onClick | `src/pages/Bosses.tsx:126` | onClick={() => setQuizOpen(true)} |
| onClick | `src/pages/Bosses.tsx:137` | onClick={() => setFilter('all')} |
| onClick | `src/pages/Bosses.tsx:145` | onClick={() => setFilter('active')} |
| onClick | `src/pages/Bosses.tsx:187` | onClick={() => !isLocked && navigate(`/bosses/${boss.id}`)} |
| onError | `src/pages/Bosses.tsx:212` | onError={(e) => { const fallback = localImageUrl('/images/bosses/boss-morthzul.jpg'); if (e.currentTarget.getAttribute('src') !== fallback) e.currentTarget.src = fallback; }} |
| onClick | `src/pages/Bosses.tsx:282` | onClick={(e) => { e.stopPropagation(); setDeleteId(boss.id); }} |
| onKeyDown | `src/pages/Bosses.tsx:282` | onKeyDown={(e) => { if (e.key === 'Enter') { e.stopPropagation(); setDeleteId(boss.id); } }} |
| onOpenChange | `src/pages/Bosses.tsx:307` | onOpenChange={setHistoryOpen} |
| onOpenChange | `src/pages/Bosses.tsx:343` | onOpenChange={(open) => !open && setDeleteId(null)} |
| onClick | `src/pages/Bosses.tsx:353` | onClick={() => { if (deleteId) { deleteBoss(deleteId); setDeleteId(null); } }} |
| onOpenChange | `src/pages/Bosses.tsx:369` | onOpenChange={setQuizOpen} |

Estados locais nomeados: filter, quizOpen, historyOpen, deleteId.

### Dashboard

Check-in e energia; saldo/loja; expandir agenda, missões e chefões; concluir ações diárias; registrar golpe; radar; retry de erros.

Fontes de estado: { useGame } — @/contexts/GameContext; { useBoss } — @/contexts/BossContext; { useAgenda } — @/hooks/useAgenda; { useStreakReward } — @/hooks/useStreakReward.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onClick | `src/pages/Dashboard.tsx:113` | onClick={() => void refreshEconomy()} |
| onClick | `src/pages/Dashboard.tsx:132` | onClick={() => navigate('/shop')} |
| onClick | `src/pages/Dashboard.tsx:228` | onClick={() => setEnergyOpen((v) => !v)} |
| onClick | `src/pages/Dashboard.tsx:256` | onClick={(e) => { e.stopPropagation(); setEnergyOpen(false); }} |
| onClick | `src/pages/Dashboard.tsx:282` | onClick={() => navigate('/skills')} |
| onToggle | `src/pages/Dashboard.tsx:294` | onToggle={() => setAgendaOpen((v) => !v)} |
| onClick | `src/pages/Dashboard.tsx:318` | onClick={() => { if (evt.source === 'training' && evt.sourceId) { navigate(`/training/${evt.sourceId}`); } else if (evt.source === 'mission' && evt.sourceId) { completeMission(evt.sourceId); } else { toggleComplete(evt.id); } }} |
| onClick | `src/pages/Dashboard.tsx:330` | onClick={(e) => { e.stopPropagation(); toggleComplete(evt.id); }} |
| onClick | `src/pages/Dashboard.tsx:355` | onClick={() => navigate(`/training/${evt.sourceId}`)} |
| onToggle | `src/pages/Dashboard.tsx:370` | onToggle={() => setMissionsOpen((v) => !v)} |
| onClick | `src/pages/Dashboard.tsx:383` | onClick={() => void refreshMissions()} |
| onClick | `src/pages/Dashboard.tsx:391` | onClick={() => navigate('/missions')} |
| onClick | `src/pages/Dashboard.tsx:405` | onClick={() => completeDailyAction(m.id)} |
| onToggle | `src/pages/Dashboard.tsx:425` | onToggle={() => setBossOpen((v) => !v)} |
| onClick | `src/pages/Dashboard.tsx:439` | onClick={() => navigate('/bosses')} |
| onClick | `src/pages/Dashboard.tsx:470` | onClick={async () => { setRecordingBossAction(recordingKey); try { await recordDayAction(boss.id, Number(todayAction.day), true); } finally { setRecordingBossAction(null); } }} |
| onClick | `src/pages/Dashboard.tsx:484` | onClick={async () => { setRecordingBossAction(recordingKey); try { await recordDayAction(boss.id, Number(todayAction.day), false); } finally { setRecordingBossAction(null); } }} |
| onComplete | `src/pages/Dashboard.tsx:517` | onComplete={() => {}} |
| onClick | `src/pages/Dashboard.tsx:546` | onClick={onToggle} |

Estados locais nomeados: energyOpen, agendaOpen, missionsOpen, bossOpen, recordingBossAction.

### Diet

Carregar/criar plano; calcular calorias/macros com dados de perfil; criar refeição e abrir detalhe; visualizar totais e gráfico.

Fontes de estado: { useMeals, sumMeal } — @/hooks/useMeals; { useAuth } — @/contexts/AuthContext; { useGame } — @/contexts/GameContext.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onClick | `src/pages/Diet.tsx:214` | onClick={() => navigate('/inventory')} |
| onClick | `src/pages/Diet.tsx:350` | onClick={() => setPlanDialog(true)} |
| onClick | `src/pages/Diet.tsx:389` | onClick={() => navigate(`/diet/meal/${meal.id}`)} |
| onClick | `src/pages/Diet.tsx:425` | onClick={() => setMealDialog(true)} |
| onOpenChange | `src/pages/Diet.tsx:437` | onOpenChange={setPlanDialog} |
| onGenerate | `src/pages/Diet.tsx:437` | onGenerate={handleGenerate} |
| onOpenChange | `src/pages/Diet.tsx:444` | onOpenChange={setMealDialog} |
| onSave | `src/pages/Diet.tsx:444` | onSave={handleCreateMeal} |

Estados locais nomeados: plan, planDialog, mealDialog.

### ForgotPassword

Validar formulário de e-mail; solicitar resetPasswordForEmail; mostrar envio/carregamento/erro; voltar ao login.

Fontes de estado: estado local/props e navegação.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onSubmit | `src/pages/ForgotPassword.tsx:55` | onSubmit={handleSubmit} |
| onChange | `src/pages/ForgotPassword.tsx:60` | onChange={(e) => setEmail(e.target.value)} |

Estados locais nomeados: email, isLoading, sent.

### InactiveSubscription

Exibir conta inativa e botão externo de renovação.

Fontes de estado: estado local/props e navegação.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onClick | `src/pages/InactiveSubscription.tsx:34` | onClick={() => window.location.href = 'https://cakto.com.br'} |

Estados locais nomeados: nenhum extraído pela expressão simples.

### Index

Consultar profiles.onboarding_completed/password_set; mostrar loader, SetPassword, OnboardingWizard ou Dashboard; redirecionar /login para /app após conclusão.

Fontes de estado: { useAuth } — @/contexts/AuthContext; { useGame } — @/contexts/GameContext.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onComplete | `src/pages/Index.tsx:79` | onComplete={handlePasswordSet} |
| onComplete | `src/pages/Index.tsx:83` | onComplete={handleCompleteOnboarding} |

Estados locais nomeados: loading, hasCompletedOnboarding, hasPasswordSet.

### Inventory

Consultar fragmentos, recursos e itens; acessar recursos financeiros, dieta, treino, agenda, diário, conquistas e loja.

Fontes de estado: { useGame } — @/contexts/GameContext; { useFinances } — @/hooks/useFinances; { useStreakReward } — @/hooks/useStreakReward.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onClick | `src/pages/Inventory.tsx:135` | onClick={() => navigate(s.route)} |

Estados locais nomeados: nenhum extraído pela expressão simples.

### Journal

Filtrar 30 dias/outros períodos/customizado; ordenar por data; estatísticas; criar, visualizar, editar e confirmar exclusão; mostrar mais/menos.

Fontes de estado: {
  JOURNAL_CATEGORIES,
  JournalEntry,
  useJournal,
} — @/hooks/useJournal.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onClick | `src/pages/Journal.tsx:99` | onClick={() => { if (id === 'custom') setCustomOpen(true); setPeriod(id); }} |
| onClick | `src/pages/Journal.tsx:122` | onClick={() => navigate(-1)} |
| onClick | `src/pages/Journal.tsx:181` | onClick={() => setCreating(true)} |
| onClick | `src/pages/Journal.tsx:194` | onClick={() => setCreating(true)} |
| onClick | `src/pages/Journal.tsx:208` | onClick={() => setShowAll((v) => !v)} |
| onClick | `src/pages/Journal.tsx:223` | onClick={() => setViewing(e)} |
| onOpenChange | `src/pages/Journal.tsx:276` | onOpenChange={setCreating} |
| onSave | `src/pages/Journal.tsx:276` | onSave={(data) => createEntry(data)} |
| onOpenChange | `src/pages/Journal.tsx:281` | onOpenChange={(o) => !o && setEditing(null)} |
| onSave | `src/pages/Journal.tsx:281` | onSave={(data) => { if (editing) updateEntry(editing.id, data); setEditing(null); }} |
| onOpenChange | `src/pages/Journal.tsx:292` | onOpenChange={(o) => !o && setViewing(null)} |
| onClick | `src/pages/Journal.tsx:323` | onClick={() => { setDeleteTarget(viewing); }} |
| onClick | `src/pages/Journal.tsx:332` | onClick={() => { setEditing(viewing); setViewing(null); }} |
| onOpenChange | `src/pages/Journal.tsx:348` | onOpenChange={(o) => !o && setDeleteTarget(null)} |
| onClick | `src/pages/Journal.tsx:359` | onClick={() => setDeleteTarget(null)} |
| onClick | `src/pages/Journal.tsx:366` | onClick={() => { if (deleteTarget) deleteEntry(deleteTarget.id); setDeleteTarget(null); setViewing(null); }} |
| onOpenChange | `src/pages/Journal.tsx:381` | onOpenChange={setCustomOpen} |
| onChange | `src/pages/Journal.tsx:391` | onChange={(e) => setCustomStart(e.target.value)} |
| onChange | `src/pages/Journal.tsx:395` | onChange={(e) => setCustomEnd(e.target.value)} |
| onClick | `src/pages/Journal.tsx:397` | onClick={() => { setPeriod('custom'); setCustomOpen(false); }} |

Estados locais nomeados: period, customOpen, customStart, customEnd, creating, editing, viewing, deleteTarget, showAll.

### Landing

Ler proposta e módulos; navegar para login/app conforme sessão; links de compra e documentos legais.

Fontes de estado: { useAuth } — @/contexts/AuthContext.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |


Estados locais nomeados: nenhum extraído pela expressão simples.

### MealDetail

Resolver id; loading/não encontrada; renomear; adicionar, editar e excluir alimentos; estimar macros por IA; excluir refeição.

Fontes de estado: { useMeals, sumMeal } — @/hooks/useMeals.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onClick | `src/pages/MealDetail.tsx:40` | onClick={() => navigate('/diet')} |
| onClick | `src/pages/MealDetail.tsx:67` | onClick={() => navigate('/diet')} |
| onClick | `src/pages/MealDetail.tsx:83` | onClick={() => setRenameOpen(true)} |
| onClick | `src/pages/MealDetail.tsx:129` | onClick={() => { setEditingFood(f); setFoodOpen(true); }} |
| onClick | `src/pages/MealDetail.tsx:147` | onClick={(e) => { e.stopPropagation(); deleteFood(meal.id, f.id); }} |
| onClick | `src/pages/MealDetail.tsx:165` | onClick={() => { setEditingFood(undefined); setFoodOpen(true); }} |
| onClick | `src/pages/MealDetail.tsx:179` | onClick={() => { deleteFood(meal.id, editingFood.id); setEditingFood(undefined); }} |
| onClick | `src/pages/MealDetail.tsx:189` | onClick={() => { deleteMeal(meal.id); navigate('/diet'); }} |
| onOpenChange | `src/pages/MealDetail.tsx:201` | onOpenChange={setRenameOpen} |
| onSave | `src/pages/MealDetail.tsx:201` | onSave={(name, time) => renameMeal(meal.id, name, time)} |
| onOpenChange | `src/pages/MealDetail.tsx:209` | onOpenChange={(o) => { setFoodOpen(o); if (!o) setEditingFood(undefined); }} |
| onSave | `src/pages/MealDetail.tsx:209` | onSave={handleSaveFood} |
| onDelete | `src/pages/MealDetail.tsx:209` | onDelete={ editingFood ? () => { deleteFood(meal.id, editingFood.id); setEditingFood(undefined); setFoodOpen(false); } : undefined } |

Estados locais nomeados: renameOpen, foodOpen, editingFood.

### Missions

Selecionar área; contar missões por área/dificuldade; criar, filtrar, consultar resumo e excluir via AreaMissionsView; retry.

Fontes de estado: { useGame } — @/contexts/GameContext.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onClick | `src/pages/Missions.tsx:75` | onClick={() => void refreshMissions()} |
| onBack | `src/pages/Missions.tsx:99` | onBack={() => setSelectedArea(null)} |
| onCreate | `src/pages/Missions.tsx:99` | onCreate={createMission} |
| onStart | `src/pages/Missions.tsx:99` | onStart={startMission} |
| onComplete | `src/pages/Missions.tsx:99` | onComplete={completeMission} |
| onUpdateProgress | `src/pages/Missions.tsx:99` | onUpdateProgress={updateProgress} |
| onDelete | `src/pages/Missions.tsx:99` | onDelete={deleteMission} |
| onClick | `src/pages/Missions.tsx:203` | onClick={() => setSelectedArea(area)} |

Estados locais nomeados: selectedArea.

### NotFound

Registrar caminho inválido no console e voltar ao início.

Fontes de estado: estado local/props e navegação.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |


Estados locais nomeados: nenhum extraído pela expressão simples.

### OnboardingPreview

Renderizar o wizard; callback mostra toast e recarrega.

Fontes de estado: estado local/props e navegação.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onComplete | `src/pages/OnboardingPreview.tsx:11` | onComplete={(data) => { toast.success(`Onboarding preview concluído: ${data.name \|\| 'sem nome'}`); // Reload to restart the flow from step 1 setTimeout(() => window.location.reload(), 800); }} |

Estados locais nomeados: nenhum extraído pela expressão simples.

### Privacy

Ler seções legais e retornar à página pública.

Fontes de estado: estado local/props e navegação.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |


Estados locais nomeados: nenhum extraído pela expressão simples.

### Profile

Ver CharacterCard, AttributeRadar, atributos e contadores; carregar foto e comprimir; atualizar avatar.

Fontes de estado: { useGame } — @/contexts/GameContext.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onChange | `src/pages/Profile.tsx:99` | onChange={handlePhotoUpload} |

Estados locais nomeados: compressing.

### Ranking

Carregar ranking e posição; retry; apresentar pódio, usuário atual e lista; selecionar 7d/30d/geral.

Fontes de estado: { useGame } — @/contexts/GameContext; { useGlobalRanking } — @/hooks/useGlobalRanking.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onClick | `src/pages/Ranking.tsx:80` | onClick={() => void refetch()} |
| onClick | `src/pages/Ranking.tsx:120` | onClick={() => setPeriod(p.key)} |

Estados locais nomeados: period.

### ResetPassword

Verificar sessão; comparar senha/confirmação e mínimo; atualizar senha; estados de link inválido e redirecionamento.

Fontes de estado: estado local/props e navegação.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onClick | `src/pages/ResetPassword.tsx:70` | onClick={() => navigate('/forgot-password')} |
| onSubmit | `src/pages/ResetPassword.tsx:83` | onSubmit={handleSubmit} |
| onChange | `src/pages/ResetPassword.tsx:85` | onChange={(e) => setPassword(e.target.value)} |
| onChange | `src/pages/ResetPassword.tsx:94` | onChange={(e) => setConfirmPassword(e.target.value)} |

Estados locais nomeados: password, confirmPassword, isLoading, isValidSession.

### Resources

Abrir ResourceBag com período, categorias, abas e CRUD de lançamentos; gráfico e totais; retornar ao inventário.

Fontes de estado: estado local/props e navegação.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onClick | `src/pages/Resources.tsx:16` | onClick={() => navigate('/inventory')} |

Estados locais nomeados: nenhum extraído pela expressão simples.

### AccountSettings

Consultar detalhes de assinatura; mostrar status/dispositivo; sair e redirecionar; tratar sessão ausente.

Fontes de estado: { useAuth } — @/contexts/AuthContext; { useSubscriptionStatus } — @/hooks/useSubscriptionStatus.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onClick | `src/pages/settings/AccountSettings.tsx:109` | onClick={signOut} |

Estados locais nomeados: subData.

### AppearanceSettings

Selecionar um dos seis temas no ThemeSelector.

Fontes de estado: estado local/props e navegação.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |


Estados locais nomeados: nenhum extraído pela expressão simples.

### FragmentsSettings

Exibir saldo e histórico combinado/ordenado de ganhos/gastos; navegar para loja; aguardar economia pronta.

Fontes de estado: { useStreakReward } — @/hooks/useStreakReward.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onClick | `src/pages/settings/FragmentsSettings.tsx:30` | onClick={() => navigate('/shop')} |

Estados locais nomeados: nenhum extraído pela expressão simples.

### GameplaySettings

Escolher classe e área principal em localStorage; ajustar energia pelo GameContext.

Fontes de estado: { useGame } — @/contexts/GameContext.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onClick | `src/pages/settings/GameplaySettings.tsx:51` | onClick={() => { setSelectedClass(c.id); toast.success(`Classe: ${c.label}`); }} |
| onClick | `src/pages/settings/GameplaySettings.tsx:72` | onClick={() => { setSelectedArea(a.id); toast.success(`Área: ${a.label}`); }} |
| onChange | `src/pages/settings/GameplaySettings.tsx:95` | onChange={e => setEnergyLocal(Number(e.target.value))} |
| onClick | `src/pages/settings/GameplaySettings.tsx:102` | onClick={applyEnergy} |

Estados locais nomeados: selectedClass, selectedArea, energy.

### IntegrationsSettings

Ver estado da conexão; conectar/desconectar Google; ler orientação de sincronização e falhas.

Fontes de estado: { useAgenda } — @/hooks/useAgenda.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onClick | `src/pages/settings/IntegrationsSettings.tsx:50` | onClick={disconnectGoogleCalendar} |
| onClick | `src/pages/settings/IntegrationsSettings.tsx:61` | onClick={connectGoogleCalendar} |

Estados locais nomeados: nenhum extraído pela expressão simples.

### LegalSettings

Voltar a settings; navegar para documentos públicos de termos e privacidade.

Fontes de estado: estado local/props e navegação.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onClick | `src/pages/settings/LegalSettings.tsx:11` | onClick={() => navigate('/settings')} |

Estados locais nomeados: nenhum extraído pela expressão simples.

### ProfileSettings

Carregar/salvar nome, classe, nascimento, peso, altura e gênero; enviar/comprimir/remover foto; calendário e steppers; refreshProfile.

Fontes de estado: { useGame } — @/contexts/GameContext.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onClick | `src/pages/settings/ProfileSettings.tsx:181` | onClick={removePhoto} |
| onChange | `src/pages/settings/ProfileSettings.tsx:185` | onChange={onFile} |
| onChange | `src/pages/settings/ProfileSettings.tsx:198` | onChange={(e) => setName(e.target.value)} |
| onValueChange | `src/pages/settings/ProfileSettings.tsx:210` | onValueChange={setKlass} |
| onValueChange | `src/pages/settings/ProfileSettings.tsx:226` | onValueChange={setGender} |
| onSelect | `src/pages/settings/ProfileSettings.tsx:258` | onSelect={(d) => d && setBirthDate(format(d, 'yyyy-MM-dd'))} |
| onClick | `src/pages/settings/ProfileSettings.tsx:274` | onClick={() => { const current = parseFloat(weight) \|\| 0; setWeight(Math.max(0, parseFloat((current - 0.5).toFixed(1))).toString()); }} |
| onChange | `src/pages/settings/ProfileSettings.tsx:284` | onChange={(e) => setWeight(e.target.value)} |
| onClick | `src/pages/settings/ProfileSettings.tsx:292` | onClick={() => { const current = parseFloat(weight) \|\| 0; setWeight(parseFloat((current + 0.5).toFixed(1)).toString()); }} |
| onClick | `src/pages/settings/ProfileSettings.tsx:308` | onClick={() => { const current = parseInt(height) \|\| 0; setHeight(Math.max(0, current - 1).toString()); }} |
| onChange | `src/pages/settings/ProfileSettings.tsx:318` | onChange={(e) => setHeight(e.target.value)} |
| onClick | `src/pages/settings/ProfileSettings.tsx:326` | onClick={() => { const current = parseInt(height) \|\| 0; setHeight((current + 1).toString()); }} |
| onClick | `src/pages/settings/ProfileSettings.tsx:340` | onClick={save} |

Estados locais nomeados: name, klass, birthDate, weight, height, gender, saving, compressing, loading.

### SettingsHub

Abrir perfil, aparência, integrações, termos/conta; links externos de suporte/comunidade.

Fontes de estado: { useGame } — @/contexts/GameContext.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onClick | `src/pages/settings/SettingsHub.tsx:80` | onClick={() => navigate('/settings/profile')} |
| onClick | `src/pages/settings/SettingsHub.tsx:93` | onClick={() => window.open('https://wa.me/43999817625', '_blank')} |
| onClick | `src/pages/settings/SettingsHub.tsx:94` | onClick={() => window.open('https://passedebatalha.circle.so/feed', '_blank')} |

Estados locais nomeados: nenhum extraído pela expressão simples.

### StatisticsSettings

Ler missões, agenda, diário, finanças, conquistas, treino, dieta, chefões, fragmentos e ranking.

Fontes de estado: { useGame } — @/contexts/GameContext; { useAgenda } — @/hooks/useAgenda; { useJournal } — @/hooks/useJournal; { useFinances } — @/hooks/useFinances; { useAchievementsData } — @/hooks/useAchievementsData; { useBoss } — @/contexts/BossContext; { useStreakReward } — @/hooks/useStreakReward; { useGlobalRanking } — @/hooks/useGlobalRanking.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |


Estados locais nomeados: nenhum extraído pela expressão simples.

### SupportSettings

Abrir FAQ, comunidade/central e compor e-mails de feedback, bug e sugestão; referências legais.

Fontes de estado: estado local/props e navegação.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onClick | `src/pages/settings/SupportSettings.tsx:16` | onClick={() => window.open('https://gabrielconde.com.br/passe-de-batalha', '_blank')} |
| onClick | `src/pages/settings/SupportSettings.tsx:17` | onClick={() => window.open('https://gabrielconde.com.br/passe-de-batalha', '_blank')} |
| onClick | `src/pages/settings/SupportSettings.tsx:18` | onClick={() => (window.location.href = mail('Feedback — Passe de Batalha'))} |
| onClick | `src/pages/settings/SupportSettings.tsx:19` | onClick={() => (window.location.href = mail('Bug report — Passe de Batalha'))} |
| onClick | `src/pages/settings/SupportSettings.tsx:20` | onClick={() => (window.location.href = mail('Sugestão — Passe de Batalha'))} |

Estados locais nomeados: nenhum extraído pela expressão simples.

### Shop

Carregar catálogo/resgates; bloquear por saldo/readiness; confirmar resgate; diferenciar consumíveis e físicos; mostrar sucesso/detalhes/resgatados.

Fontes de estado: { useStreakReward } — @/hooks/useStreakReward; { useShop, ShopItem } — @/hooks/useShop.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onClick | `src/pages/Shop.tsx:123` | onClick={() => redeemed && setDetailsItem(item)} |
| onClick | `src/pages/Shop.tsx:163` | onClick={() => setDetailsItem(item)} |
| onClick | `src/pages/Shop.tsx:179` | onClick={() => openConfirm(item)} |
| onClick | `src/pages/Shop.tsx:202` | onClick={() => void refreshEconomy()} |
| onClick | `src/pages/Shop.tsx:206` | onClick={() => navigate(-1)} |
| onClick | `src/pages/Shop.tsx:271` | onClick={() => setShowRedeemed((prev) => !prev)} |
| onClick | `src/pages/Shop.tsx:314` | onClick={closeDialog} |
| onClick | `src/pages/Shop.tsx:321` | onClick={(e) => e.stopPropagation()} |
| onClick | `src/pages/Shop.tsx:331` | onClick={closeDialog} |
| onClick | `src/pages/Shop.tsx:353` | onClick={closeDialog} |
| onClick | `src/pages/Shop.tsx:379` | onClick={closeDialog} |
| onClick | `src/pages/Shop.tsx:386` | onClick={confirmPurchase} |
| onClick | `src/pages/Shop.tsx:407` | onClick={() => setDetailsItem(null)} |
| onClick | `src/pages/Shop.tsx:414` | onClick={(e) => e.stopPropagation()} |
| onClick | `src/pages/Shop.tsx:421` | onClick={() => setDetailsItem(null)} |
| onClick | `src/pages/Shop.tsx:466` | onClick={() => setDetailsItem(null)} |

Estados locais nomeados: confirmItem, successItem, detailsItem, showRedeemed, isSubmitting.

### Skills

Ver radar e XP; abrir ajuda e área; adicionar habilidade com ícone; excluir habilidade; listar progresso.

Fontes de estado: { useGame } — @/contexts/GameContext.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onClick | `src/pages/Skills.tsx:118` | onClick={() => onDelete(skill.id)} |
| onClick | `src/pages/Skills.tsx:179` | onClick={() => setHelpOpen(true)} |
| onClick | `src/pages/Skills.tsx:216` | onClick={() => setOpenArea(a)} |
| onOpenChange | `src/pages/Skills.tsx:263` | onOpenChange={setHelpOpen} |
| onOpenChange | `src/pages/Skills.tsx:289` | onOpenChange={(o) => !o && setOpenArea(null)} |
| onDelete | `src/pages/Skills.tsx:325` | onDelete={deleteSkill} |
| onAddSkill | `src/pages/Skills.tsx:338` | onAddSkill={addSkill} |

Estados locais nomeados: helpOpen, openArea.

### Terms

Ler condições e navegar para início/privacidade.

Fontes de estado: estado local/props e navegação.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |


Estados locais nomeados: nenhum extraído pela expressão simples.

### Training

Configurar dados, dias e horário; salvar plano; consultar exercícios por dia; navegar para treino; confirmar exclusão do plano.

Fontes de estado: { useGame } — @/contexts/GameContext; { toast } — @/hooks/use-toast; { useTraining, MUSCLES } — @/lib/workoutStorage.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onClick | `src/pages/Training.tsx:90` | onClick={() => navigate('/inventory')} |
| onClick | `src/pages/Training.tsx:173` | onClick={() => setOpen(true)} |
| onClick | `src/pages/Training.tsx:202` | onClick={() => setConfirmDeleteOpen(true)} |
| onClick | `src/pages/Training.tsx:226` | onClick={() => navigate(`/training/${d}`)} |
| onOpenChange | `src/pages/Training.tsx:260` | onOpenChange={setConfirmDeleteOpen} |
| onClick | `src/pages/Training.tsx:270` | onClick={handleDeletePlan} |
| onOpenChange | `src/pages/Training.tsx:281` | onOpenChange={setOpen} |
| onSave | `src/pages/Training.tsx:281` | onSave={handleSave} |

Estados locais nomeados: open, confirmDeleteOpen.

### TrainingDay

Resolver day; selecionar músculos; CRUD de exercícios/séries/reps/peso; iniciar/parar; registrar duração, conclusão/encerramento antecipado; consultar histórico e resumo.

Fontes de estado: {
  useTraining,
  DayWorkout,
  Exercise,
  MuscleId,
  MUSCLES,
  WorkoutLogDetails,
  WorkoutHistoryLog,
  WorkoutStatus,
} — @/lib/workoutStorage.

| Interação declarada | Evidência | Expressão no JSX (não executada) |
| --- | --- | --- |
| onClick | `src/pages/TrainingDay.tsx:359` | onClick={() => navigate('/training')} |
| onClick | `src/pages/TrainingDay.tsx:394` | onClick={() => setMuscleOpen(true)} |
| onExpandedChange | `src/pages/TrainingDay.tsx:442` | onExpandedChange={setHistoryExpanded} |
| onSelect | `src/pages/TrainingDay.tsx:442` | onSelect={setSelectedHistoryId} |
| onClick | `src/pages/TrainingDay.tsx:453` | onClick={handleStartToggle} |
| onClick | `src/pages/TrainingDay.tsx:499` | onClick={() => setAddOpen(true)} |
| onChange | `src/pages/TrainingDay.tsx:532` | onChange={handleUpdateExercise} |
| onDelete | `src/pages/TrainingDay.tsx:532` | onDelete={() => handleDeleteExercise(ex.id)} |
| onOpenChange | `src/pages/TrainingDay.tsx:545` | onOpenChange={setMuscleOpen} |
| onSave | `src/pages/TrainingDay.tsx:545` | onSave={handleSaveMuscles} |
| onOpenChange | `src/pages/TrainingDay.tsx:551` | onOpenChange={setAddOpen} |
| onSave | `src/pages/TrainingDay.tsx:551` | onSave={handleAddExercise} |
| onClose | `src/pages/TrainingDay.tsx:552` | onClose={() => setResult(null)} |
| onClick | `src/pages/TrainingDay.tsx:607` | onClick={() => onExpandedChange(!expanded)} |
| onClick | `src/pages/TrainingDay.tsx:651` | onClick={() => onSelect(log.id)} |

Estados locais nomeados: workout, muscleOpen, addOpen, started, completedToday, historyLogs, selectedHistoryId, historyExpanded, activeWorkoutId, result.

## Interfaces secundárias: localização e mecanismo

| Interface | Implementações | Mecanismo / função |
| --- | --- | --- |
| Modais de domínio | Agenda/AddEventDialog; Skills/AddSkillDialog; Missions/Create/Summary/Save; diet/*Dialog; training/*Dialog; journal/JournalEntryDialog; inventory/AddTransactionDialog; BossQuizDialog | Radix Dialog na maioria; contratos por ficha 03. |
| Modais inline em páginas | BossDetail:358/453/549/603/640; Bosses:307/343; Journal:292/348/381; Skills:263/289 | Bestiário, dias, iniciar/abandonar/excluir, histórico, leitura/exclusão/período, ajuda/área. |
| Overlays independentes | Achievements DetailDialog:261; Shop:313 e :407; WorkoutResultDialog:13; EnergyCheckin; StreakRewardScreen; GlobalAchievementPopup; LevelUpOverlay | Motion e div com backdrop; interação e efeitos variam; não presumir contrato acessível de Dialog. |
| Confirmação de persistência global | GameContext + MissionSaveDialog; BossContext:688 | Saving/retry/dismiss; feedback está ligado ao resultado de gravação. |
| Popovers | Calendário em AddEventDialog, CreateMissionDialog, AddTransactionDialog, ProfileSettings, DietPlanDialog, TrainingPlanDialog e ResourceBag | Primitiva ui/popover; DayPicker e seleção de data/intervalo. |
| Menus de seleção | ui/select e Calendar; formulário financeiro e ProfileSettings | Seleções Radix; não há DropdownMenu compartilhado encontrado. |
| Abas e filtros | ResourceBag ui/tabs; filtros locais em Ranking, Journal, Achievements, AreaMissionsView, Bosses | Tabs Radix e botões independentes; alguns filtros são só apresentação (Ranking period). |
| Tooltips | ui/tooltip e TooltipProvider em App; Recharts Tooltip em ExpenseBreakdown; hover SVG em SkillsRadar | Provider global sem consumidor de TooltipTrigger/Content identificado; tooltip de gráfico é implementação independente. |
| Notificações | Toaster Radix + Sonner em App; use-toast; toast sonner importado diretamente por telas | Duas filas/sistemas coexistentes; tema do Sonner não usa contexto local. |
| Estados de loading | ProtectedRoute, Index, GameContext, ranking, missões, formulários de IA/upload/salvar | Spinners/texto/disabled próprios; não há Skeleton compartilhado. |
| Vazios e erros | TransactionTable; Journal; Meals/MealDetail; BossDetail sem boss; Ranking; Dashboard; ErrorBoundary; GameContext | Mensagens por módulo; retry não é universal em todos os hooks. |
| Drawers | Nenhum módulo Drawer/Sheet nem sidebar mobile expansível encontrado | MuscleSelector ocupa viewport no mobile, mas é DialogPrimitive; não catalogar como drawer implementado. |

## Formulários, validações e confirmação

| Fluxo | Regras / estados observados | Evidência |
| --- | --- | --- |
| Login / recuperação / senha | Campos obrigatórios; normalização de senha que se parece com CPF; erro traduzido; assinatura ativa; confirmação de senha/mínimo; sessão de recuperação. | OnboardingWizard:221/230; SetPassword:21; ForgotPassword:11; ResetPassword:28 |
| Nome / classe / avatar inicial | Nome >=2; classe selecionada; foto via FileReader; geração remota; gravações de profiles/user_attributes antes de concluir. | OnboardingWizard:123/129/156/600 |
| Perfil | Carrega dados; compressão de foto; upload/remoção; salvar e refreshProfile; calendário com date-fns. | Profile:19; ProfileSettings:28/43/125 |
| Missão | Objetivo e ação não vazios, dias, prazo, slots/limites, loading/error/pending; submitLock e confirmação de onCreate antes de fechar. | CreateMissionDialog:204/211; useMissionPersistence; services/missionPersistence |
| Agenda | Nome obrigatório; data/hora/categoria/recorrência; Google opcional; edit/delete e tratamento de fontes derivadas (treino). | AddEventDialog:103/139; useAgenda:237/291/335/375/399 |
| Financeiro | Descrição não vazia; tipo/categoria; data e valor mínimo positivo; confirmar exclusão; filtro não modifica resumo do período. | AddTransactionDialog:89/133/249; ResourceBag:36/47 |
| Dieta | Planos compartilham dados do perfil; nome de refeição obrigatório; macros numéricos; IA com descrição mínima e loading; modo manual. | DietPlanDialog:158; MealDialog:31; FoodDialog:109/151 |
| Treino | Dias/horário/dados de perfil; nome de exercício obrigatório; bounds de séries/reps/peso; locked; histórico e encerramento antecipado. | TrainingPlanDialog:159; AddExerciseDialog:97/129; ExerciseCard:14; TrainingDay:274 |
| Chefão | Perguntas e scores; geração com cancelamento/fallback; iniciar/abandonar/excluir; dia clicável condicionado; registro com lock, retry e confirmação. | BossQuizDialog:174/204; BossDetail:327/373; BossContext:555 |
| Diário | Título e conteúdo obrigatórios; categoria/data; criar/editar; confirmação de exclusão; período e mostrar mais. | JournalEntryDialog:41; Journal:55/348/381 |
| Loja | Economia pronta e sem erro; saldo; item físico já resgatado; submissão e resultado por categoria; confirmação de consumo/resgate. | Shop:39/44/75; useShop; services/economy |
| Habilidade | Nome obrigatório; descrição default e escolha de ícone; callback de atributo; excluir com handler da área. | AddSkillDialog:43; Skills:120/132 |
| Atalhos / teclado | Enter no problema do BossQuiz e no nome do onboarding; Enter/Espaço no card de missão e exclusão interna de boss; controles Radix delegam teclado. | BossQuizDialog:447; OnboardingWizard:600; AreaMissionsView:268; Bosses:283 |

## Chamadas de dados, eventos e persistência detectadas

Método: busca literal de from/rpc/functions.invoke/localStorage/sessionStorage/emit/listeners em src; enumera alvos literais, não realiza consultas. Chamadas com variáveis podem exigir seguir a implementação. Tipos gerados não comprovam schema remoto.

| Evidência | Operação textual | Tabela/RPC/função/chave/evento |
| --- | --- | --- |
| `src/components/achievements/GlobalAchievementPopup.tsx:77` | from | user_achievements |
| `src/components/auth/SetPassword.tsx:47` | from | profiles |
| `src/components/dashboard/EnergyCheckin.tsx:96` | emit | ui:checkin-toggled |
| `src/components/diet/DietPlanDialog.tsx:173` | from | profiles |
| `src/components/diet/FoodDialog.tsx:118` | invoke | estimate-nutrition |
| `src/components/onboarding/OnboardingWizard.tsx:134` | invoke | generate-avatar |
| `src/components/onboarding/OnboardingWizard.tsx:157` | setItem | user_class |
| `src/components/onboarding/OnboardingWizard.tsx:158` | setItem | initial_skills |
| `src/components/onboarding/OnboardingWizard.tsx:164` | from | profiles |
| `src/components/onboarding/OnboardingWizard.tsx:179` | from | user_attributes |
| `src/components/onboarding/OnboardingWizard.tsx:190` | from | profiles |
| `src/components/onboarding/OnboardingWizard.tsx:254` | from | cakto_subscriptions |
| `src/components/training/TrainingPlanDialog.tsx:173` | from | profiles |
| `src/contexts/BossContext.tsx:237` | from | custom_bosses |
| `src/contexts/BossContext.tsx:281` | from | boss_battles |
| `src/contexts/BossContext.tsx:316` | from | boss_battles |
| `src/contexts/BossContext.tsx:336` | emit | xp:refresh |
| `src/contexts/BossContext.tsx:377` | from | custom_bosses |
| `src/contexts/BossContext.tsx:440` | from | boss_battles |
| `src/contexts/BossContext.tsx:477` | from | boss_battles |
| `src/contexts/BossContext.tsx:543` | from | boss_battles |
| `src/contexts/BossContext.tsx:562` | emit | xp:refresh |
| `src/contexts/BossContext.tsx:579` | emit | boss:hit |
| `src/contexts/BossContext.tsx:626` | from | boss_battles |
| `src/contexts/BossContext.tsx:633` | emit | xp:refresh |
| `src/contexts/BossContext.tsx:663` | from | boss_battles |
| `src/contexts/BossContext.tsx:664` | from | custom_bosses |
| `src/contexts/GameContext.tsx:92` | from | profiles |
| `src/contexts/GameContext.tsx:117` | from | user_attributes |
| `src/contexts/GameContext.tsx:134` | from | skills |
| `src/contexts/GameContext.tsx:171` | getItem | initial_skills |
| `src/contexts/GameContext.tsx:197` | setItem | user_avatar |
| `src/contexts/GameContext.tsx:198` | removeItem | user_avatar |
| `src/contexts/GameContext.tsx:199` | emit | profile:updated |
| `src/contexts/GameContext.tsx:221` | setItem | user_avatar |
| `src/contexts/GameContext.tsx:225` | from | user_attributes |
| `src/contexts/GameContext.tsx:231` | from | profiles |
| `src/contexts/GameContext.tsx:274` | from | profiles |
| `src/contexts/GameContext.tsx:334` | from | profiles |
| `src/contexts/GameContext.tsx:361` | from | skills |
| `src/contexts/GameContext.tsx:388` | from | skills |
| `src/contexts/GameContext.tsx:405` | emit | xp:refresh |
| `src/contexts/GameContext.tsx:415` | from | profiles |
| `src/contexts/GameContext.tsx:428` | emit | profile:updated |
| `src/contexts/ThemeContext.tsx:82` | getItem | app_theme |
| `src/contexts/ThemeContext.tsx:96` | setItem | app_theme |
| `src/hooks/useAchievementsData.ts:84` | from | user_achievements |
| `src/hooks/useAchievementsData.ts:105` | from | user_stats |
| `src/hooks/useAchievementsData.ts:106` | from | user_achievements |
| `src/hooks/useAchievementsData.ts:151` | from | user_achievements |
| `src/hooks/useAchievementsData.ts:177` | from | user_stats |
| `src/hooks/useAchievementsData.ts:185` | from | user_stats |
| `src/hooks/useAchievementsData.ts:193` | from | user_stats |
| `src/hooks/useAchievementsData.ts:201` | from | user_stats |
| `src/hooks/useAchievementsData.ts:329` | from | user_achievements |
| `src/hooks/useAchievementsData.ts:337` | emit | achievement:unlocked |
| `src/hooks/useAgenda.ts:111` | from | agenda_categories |
| `src/hooks/useAgenda.ts:137` | from | agenda_events |
| `src/hooks/useAgenda.ts:167` | from | workout_logs |
| `src/hooks/useAgenda.ts:237` | from | agenda_events |
| `src/hooks/useAgenda.ts:311` | emit | workout:changed |
| `src/hooks/useAgenda.ts:312` | emit | workout:completed |
| `src/hooks/useAgenda.ts:335` | from | agenda_events |
| `src/hooks/useAgenda.ts:375` | from | agenda_events |
| `src/hooks/useAgenda.ts:399` | from | agenda_events |
| `src/hooks/useFinances.ts:22` | from | transactions |
| `src/hooks/useFinances.ts:79` | emit | finance:changed |
| `src/hooks/useFinances.ts:89` | from | transactions |
| `src/hooks/useFinances.ts:139` | from | transactions |
| `src/hooks/useFinances.ts:173` | from | transactions |
| `src/hooks/useGlobalRanking.ts:18` | from | profiles |
| `src/hooks/useGlobalRanking.ts:21` | from | user_economy |
| `src/hooks/useGoogleCalendar.ts:78` | removeItem | google_calendar_session_v1 |
| `src/hooks/useJournal.ts:124` | from | journal_entries |
| `src/hooks/useJournal.ts:172` | from | journal_entries |
| `src/hooks/useJournal.ts:196` | emit | journal:entry-added |
| `src/hooks/useJournal.ts:220` | from | journal_entries |
| `src/hooks/useJournal.ts:249` | from | journal_entries |
| `src/hooks/useJournal.ts:261` | emit | journal:entry-deleted |
| `src/hooks/useMeals.ts:45` | from | meals |
| `src/hooks/useMeals.ts:86` | from | meals |
| `src/hooks/useMeals.ts:109` | from | meals |
| `src/hooks/useMeals.ts:118` | from | meals |
| `src/hooks/useMeals.ts:129` | from | foods |
| `src/hooks/useMeals.ts:154` | emit | meal:logged |
| `src/hooks/useMeals.ts:162` | from | foods |
| `src/hooks/useMeals.ts:185` | from | foods |
| `src/hooks/useMissionPersistence.ts:88` | emit | mission:created |
| `src/hooks/useMissionPersistence.ts:89` | emit | mission:deleted |
| `src/hooks/useMissionPersistence.ts:91` | emit | mission:completed |
| `src/hooks/useShop.ts:38` | from | shop_items |
| `src/hooks/useShop.ts:60` | from | user_redemptions |
| `src/hooks/useShop.ts:133` | from | user_redemptions |
| `src/hooks/useStreakReward.ts:28` | emit | fragments:changed |
| `src/hooks/useSubscriptionStatus.ts:29` | from | cakto_subscriptions |
| `src/hooks/useXpBalance.ts:28` | from | profiles |
| `src/hooks/useXpBalance.ts:31` | rpc | xp_control_status |
| `src/lib/bossImageStorage.ts:43` | from | boss-portraits |
| `src/lib/bossImageStorage.ts:58` | from | boss-portraits |
| `src/lib/workoutStorage.ts:148` | from | training_plans |
| `src/lib/workoutStorage.ts:176` | from | exercises |
| `src/lib/workoutStorage.ts:192` | from | user_day_muscles |
| `src/lib/workoutStorage.ts:214` | from | training_plans |
| `src/lib/workoutStorage.ts:222` | from | training_plans |
| `src/lib/workoutStorage.ts:237` | from | training_plans |
| `src/lib/workoutStorage.ts:239` | from | exercises |
| `src/lib/workoutStorage.ts:241` | from | user_day_muscles |
| `src/lib/workoutStorage.ts:252` | from | exercises |
| `src/lib/workoutStorage.ts:271` | from | exercises |
| `src/lib/workoutStorage.ts:283` | from | exercises |
| `src/lib/workoutStorage.ts:291` | from | workout_logs |
| `src/lib/workoutStorage.ts:313` | from | workout_logs |
| `src/lib/workoutStorage.ts:340` | from | workout_logs |
| `src/lib/workoutStorage.ts:369` | from | workout_logs |
| `src/lib/workoutStorage.ts:372` | emit | workout:changed |
| `src/lib/workoutStorage.ts:377` | from | workout_logs |
| `src/lib/workoutStorage.ts:387` | emit | workout:changed |
| `src/lib/workoutStorage.ts:394` | from | workout_logs |
| `src/lib/workoutStorage.ts:398` | emit | workout:changed |
| `src/lib/workoutStorage.ts:412` | emit | workout:changed |
| `src/lib/workoutStorage.ts:415` | emit | workout:completed |
| `src/lib/workoutStorage.ts:423` | from | user_day_muscles |
| `src/pages/Bosses.tsx:32` | getItem | user_class |
| `src/pages/Diet.tsx:91` | from | diet_plans |
| `src/pages/Diet.tsx:128` | from | diet_plans |
| `src/pages/Diet.tsx:141` | emit | diet:plan-created |
| `src/pages/Index.tsx:37` | from | profiles |
| `src/pages/settings/AccountSettings.tsx:41` | from | cakto_subscriptions |
| `src/pages/settings/GameplaySettings.tsx:30` | getItem | user_class |
| `src/pages/settings/GameplaySettings.tsx:31` | getItem | user_main_area |
| `src/pages/settings/GameplaySettings.tsx:34` | setItem | user_class |
| `src/pages/settings/GameplaySettings.tsx:35` | setItem | user_main_area |
| `src/pages/settings/ProfileSettings.tsx:50` | from | profiles |
| `src/pages/settings/ProfileSettings.tsx:125` | from | profiles |
| `src/pages/settings/ProfileSettings.tsx:143` | setItem | user_name |
| `src/pages/settings/ProfileSettings.tsx:144` | setItem | user_class |
| `src/pages/settings/SettingsHub.tsx:20` | getItem | user_class |
| `src/pages/settings/StatisticsSettings.tsx:97` | getItem | trainings_completed |
| `src/pages/settings/StatisticsSettings.tsx:98` | getItem | training_days |
| `src/pages/settings/StatisticsSettings.tsx:99` | getItem | diet_days_followed |
| `src/pages/settings/StatisticsSettings.tsx:100` | getItem | diet_kcal_total |
| `src/services/economy.ts:9` | from | user_economy |
| `src/services/economy.ts:16` | from | user_economy |
| `src/services/economy.ts:19` | from | user_economy |
| `src/services/economy.ts:33` | from | user_economy |
| `src/services/googleCalendar.ts:26` | invoke | google-calendar |
| `src/services/missionPersistence.ts:42` | from | missions |
| `src/services/missionPersistence.ts:49` | from | missions |
| `src/services/missionPersistence.ts:77` | from | missions |
| `src/services/missionPersistence.ts:103` | from | missions |
| `src/services/missionPersistence.ts:123` | from | missions |
| `src/services/profileAvatar.ts:12` | from | avatars |
| `src/services/profileAvatar.ts:18` | from | avatars |
| `src/services/profileAvatar.ts:20` | from | profiles |
| `src/services/workoutCompletion.ts:9` | from | workout_logs |

## Contratos de interação dos componentes

Para cada componente com handlers locais, esta lista registra as entradas funcionais da UI. Sem handler local pode haver comportamento delegado ao Radix/HTML ou ao callback recebido; ver props no documento 03.

| Componente | Handlers e localização |
| --- | --- |
| src/components/achievements/GlobalAchievementPopup.tsx | onClick `src/components/achievements/GlobalAchievementPopup.tsx:96`; onClick `src/components/achievements/GlobalAchievementPopup.tsx:101`; onClick `src/components/achievements/GlobalAchievementPopup.tsx:114`; onClick `src/components/achievements/GlobalAchievementPopup.tsx:183` |
| src/components/agenda/AddEventDialog.tsx | onOpenChange `src/components/agenda/AddEventDialog.tsx:152`; onChange `src/components/agenda/AddEventDialog.tsx:171`; onValueChange `src/components/agenda/AddEventDialog.tsx:176`; onSelect `src/components/agenda/AddEventDialog.tsx:205`; onChange `src/components/agenda/AddEventDialog.tsx:219`; onValueChange `src/components/agenda/AddEventDialog.tsx:225`; onChange `src/components/agenda/AddEventDialog.tsx:238`; onCheckedChange `src/components/agenda/AddEventDialog.tsx:243`; onClick `src/components/agenda/AddEventDialog.tsx:251`; onClick `src/components/agenda/AddEventDialog.tsx:260` |
| src/components/auth/SetPassword.tsx | onSubmit `src/components/auth/SetPassword.tsx:96`; onChange `src/components/auth/SetPassword.tsx:101`; onClick `src/components/auth/SetPassword.tsx:109`; onChange `src/components/auth/SetPassword.tsx:123`; onClick `src/components/auth/SetPassword.tsx:131` |
| src/components/bosses/BossQuizDialog.tsx | onOpenChange `src/components/bosses/BossQuizDialog.tsx:384`; onClick `src/components/bosses/BossQuizDialog.tsx:399`; onChange `src/components/bosses/BossQuizDialog.tsx:443`; onKeyDown `src/components/bosses/BossQuizDialog.tsx:443`; onClick `src/components/bosses/BossQuizDialog.tsx:452`; onClick `src/components/bosses/BossQuizDialog.tsx:476`; onClick `src/components/bosses/BossQuizDialog.tsx:498`; onClick `src/components/bosses/BossQuizDialog.tsx:513`; onClick `src/components/bosses/BossQuizDialog.tsx:526` |
| src/components/dashboard/CharacterCard.tsx | onClick `src/components/dashboard/CharacterCard.tsx:105` |
| src/components/dashboard/EnergyCheckin.tsx | onClick `src/components/dashboard/EnergyCheckin.tsx:147`; onClick `src/components/dashboard/EnergyCheckin.tsx:197`; onClick `src/components/dashboard/EnergyCheckin.tsx:255`; onClick `src/components/dashboard/EnergyCheckin.tsx:324`; onClick `src/components/dashboard/EnergyCheckin.tsx:326`; onContinue `src/components/dashboard/EnergyCheckin.tsx:345` |
| src/components/dashboard/SkillsRadar.tsx | onMouseEnter `src/components/dashboard/SkillsRadar.tsx:138`; onMouseLeave `src/components/dashboard/SkillsRadar.tsx:138`; onTouchStart `src/components/dashboard/SkillsRadar.tsx:138` |
| src/components/dashboard/StreakRewardScreen.tsx | onClick `src/components/dashboard/StreakRewardScreen.tsx:102`; onClick `src/components/dashboard/StreakRewardScreen.tsx:320` |
| src/components/diet/DietPlanDialog.tsx | onClick `src/components/diet/DietPlanDialog.tsx:72`; onChange `src/components/diet/DietPlanDialog.tsx:81`; onClick `src/components/diet/DietPlanDialog.tsx:94`; onOpenChange `src/components/diet/DietPlanDialog.tsx:196`; onClick `src/components/diet/DietPlanDialog.tsx:218`; onSelect `src/components/diet/DietPlanDialog.tsx:254`; onChange `src/components/diet/DietPlanDialog.tsx:280`; onChange `src/components/diet/DietPlanDialog.tsx:288`; onClick `src/components/diet/DietPlanDialog.tsx:299`; onClick `src/components/diet/DietPlanDialog.tsx:321`; onClick `src/components/diet/DietPlanDialog.tsx:339` |
| src/components/diet/FoodDialog.tsx | onClick `src/components/diet/FoodDialog.tsx:56`; onChange `src/components/diet/FoodDialog.tsx:63`; onClick `src/components/diet/FoodDialog.tsx:74`; onOpenChange `src/components/diet/FoodDialog.tsx:157`; onChange `src/components/diet/FoodDialog.tsx:173`; onChange `src/components/diet/FoodDialog.tsx:180`; onClick `src/components/diet/FoodDialog.tsx:186`; onChange `src/components/diet/FoodDialog.tsx:213`; onChange `src/components/diet/FoodDialog.tsx:223`; onChange `src/components/diet/FoodDialog.tsx:234`; onChange `src/components/diet/FoodDialog.tsx:246`; onChange `src/components/diet/FoodDialog.tsx:254`; onChange `src/components/diet/FoodDialog.tsx:262`; onClick `src/components/diet/FoodDialog.tsx:273`; onClick `src/components/diet/FoodDialog.tsx:283` |
| src/components/diet/MealDialog.tsx | onOpenChange `src/components/diet/MealDialog.tsx:38`; onChange `src/components/diet/MealDialog.tsx:49`; onClick `src/components/diet/MealDialog.tsx:59`; onChange `src/components/diet/MealDialog.tsx:71`; onClick `src/components/diet/MealDialog.tsx:79` |
| src/components/ErrorBoundary.tsx | onClick `src/components/ErrorBoundary.tsx:50` |
| src/components/inventory/AddTransactionDialog.tsx | onOpenChange `src/components/inventory/AddTransactionDialog.tsx:145`; onSubmit `src/components/inventory/AddTransactionDialog.tsx:161`; onClick `src/components/inventory/AddTransactionDialog.tsx:171`; onChange `src/components/inventory/AddTransactionDialog.tsx:182`; onValueChange `src/components/inventory/AddTransactionDialog.tsx:199`; onOpenChange `src/components/inventory/AddTransactionDialog.tsx:215`; onSelect `src/components/inventory/AddTransactionDialog.tsx:230`; onChange `src/components/inventory/AddTransactionDialog.tsx:245`; onClick `src/components/inventory/AddTransactionDialog.tsx:261`; onClick `src/components/inventory/AddTransactionDialog.tsx:278`; onClick `src/components/inventory/AddTransactionDialog.tsx:304` |
| src/components/inventory/ExpenseBreakdown.tsx | onClick `src/components/inventory/ExpenseBreakdown.tsx:32`; onClick `src/components/inventory/ExpenseBreakdown.tsx:40`; onClick `src/components/inventory/ExpenseBreakdown.tsx:41` |
| src/components/inventory/ResourceBag.tsx | onClick `src/components/inventory/ResourceBag.tsx:84`; onClick `src/components/inventory/ResourceBag.tsx:85`; onOpenChange `src/components/inventory/ResourceBag.tsx:86`; onSelect `src/components/inventory/ResourceBag.tsx:93`; onClick `src/components/inventory/ResourceBag.tsx:102`; onValueChange `src/components/inventory/ResourceBag.tsx:104`; onValueChange `src/components/inventory/ResourceBag.tsx:110`; onEdit `src/components/inventory/ResourceBag.tsx:120`; onOpenChange `src/components/inventory/ResourceBag.tsx:128`; onAdd `src/components/inventory/ResourceBag.tsx:128`; onOpenChange `src/components/inventory/ResourceBag.tsx:129`; onUpdate `src/components/inventory/ResourceBag.tsx:129`; onDelete `src/components/inventory/ResourceBag.tsx:129` |
| src/components/inventory/TransactionTable.tsx | onClick `src/components/inventory/TransactionTable.tsx:32` |
| src/components/journal/JournalEntryDialog.tsx | onOpenChange `src/components/journal/JournalEntryDialog.tsx:50`; onChange `src/components/journal/JournalEntryDialog.tsx:60`; onValueChange `src/components/journal/JournalEntryDialog.tsx:71`; onChange `src/components/journal/JournalEntryDialog.tsx:98`; onChange `src/components/journal/JournalEntryDialog.tsx:113`; onClick `src/components/journal/JournalEntryDialog.tsx:117`; onClick `src/components/journal/JournalEntryDialog.tsx:124` |
| src/components/layout/MainLayout.tsx | onComplete `src/components/layout/MainLayout.tsx:35` |
| src/components/layout/Sidebar.tsx | onClick `src/components/layout/Sidebar.tsx:58` |
| src/components/missions/AreaMissionsView.tsx | onClick `src/components/missions/AreaMissionsView.tsx:151`; onCreate `src/components/missions/AreaMissionsView.tsx:188`; onClick `src/components/missions/AreaMissionsView.tsx:220`; onClick `src/components/missions/AreaMissionsView.tsx:266`; onKeyDown `src/components/missions/AreaMissionsView.tsx:266`; onClick `src/components/missions/AreaMissionsView.tsx:307`; onOpenChange `src/components/missions/AreaMissionsView.tsx:325` |
| src/components/missions/CreateMissionDialog.tsx | onOpenChange `src/components/missions/CreateMissionDialog.tsx:255`; onSubmit `src/components/missions/CreateMissionDialog.tsx:272`; onChange `src/components/missions/CreateMissionDialog.tsx:278`; onChange `src/components/missions/CreateMissionDialog.tsx:297`; onClick `src/components/missions/CreateMissionDialog.tsx:313`; onSelect `src/components/missions/CreateMissionDialog.tsx:354`; onClick `src/components/missions/CreateMissionDialog.tsx:389`; onClick `src/components/missions/CreateMissionDialog.tsx:392`; onClick `src/components/missions/CreateMissionDialog.tsx:406` |
| src/components/missions/MissionSaveDialog.tsx | onOpenChange `src/components/missions/MissionSaveDialog.tsx:10`; onEscapeKeyDown `src/components/missions/MissionSaveDialog.tsx:11`; onPointerDownOutside `src/components/missions/MissionSaveDialog.tsx:11`; onClick `src/components/missions/MissionSaveDialog.tsx:23`; onClick `src/components/missions/MissionSaveDialog.tsx:24` |
| src/components/missions/MissionSummaryDialog.tsx | onOpenChange `src/components/missions/MissionSummaryDialog.tsx:66` |
| src/components/onboarding/OnboardingWizard.tsx | onClick `src/components/onboarding/OnboardingWizard.tsx:368`; onClick `src/components/onboarding/OnboardingWizard.tsx:388`; onSubmit `src/components/onboarding/OnboardingWizard.tsx:422`; onChange `src/components/onboarding/OnboardingWizard.tsx:430`; onChange `src/components/onboarding/OnboardingWizard.tsx:444`; onClick `src/components/onboarding/OnboardingWizard.tsx:488`; onClick `src/components/onboarding/OnboardingWizard.tsx:499`; onClick `src/components/onboarding/OnboardingWizard.tsx:553`; onChange `src/components/onboarding/OnboardingWizard.tsx:594`; onKeyDown `src/components/onboarding/OnboardingWizard.tsx:594`; onClick `src/components/onboarding/OnboardingWizard.tsx:604`; onClick `src/components/onboarding/OnboardingWizard.tsx:615`; onSelect `src/components/onboarding/OnboardingWizard.tsx:678`; onClick `src/components/onboarding/OnboardingWizard.tsx:684`; onClick `src/components/onboarding/OnboardingWizard.tsx:695`; onChange `src/components/onboarding/OnboardingWizard.tsx:776`; onClick `src/components/onboarding/OnboardingWizard.tsx:812`; onClick `src/components/onboarding/OnboardingWizard.tsx:830`; onClick `src/components/onboarding/OnboardingWizard.tsx:838`; onClick `src/components/onboarding/OnboardingWizard.tsx:849`; onClick `src/components/onboarding/OnboardingWizard.tsx:878`; onClick `src/components/onboarding/OnboardingWizard.tsx:886`; onClick `src/components/onboarding/OnboardingWizard.tsx:895`; onValueChange `src/components/onboarding/OnboardingWizard.tsx:980`; onClick `src/components/onboarding/OnboardingWizard.tsx:992`; onClick `src/components/onboarding/OnboardingWizard.tsx:999`; onClick `src/components/onboarding/OnboardingWizard.tsx:1009`; onFinish `src/components/onboarding/OnboardingWizard.tsx:1023`; onBack `src/components/onboarding/OnboardingWizard.tsx:1023`; onClick `src/components/onboarding/OnboardingWizard.tsx:1199`; onClick `src/components/onboarding/OnboardingWizard.tsx:1206`; onClick `src/components/onboarding/OnboardingWizard.tsx:1277`; onClick `src/components/onboarding/OnboardingWizard.tsx:1343` |
| src/components/ranking/RankingAvatar.tsx | onError `src/components/ranking/RankingAvatar.tsx:7` |
| src/components/settings/SettingsCard.tsx | onClick `src/components/settings/SettingsCard.tsx:22` |
| src/components/settings/SettingsHeader.tsx | onClick `src/components/settings/SettingsHeader.tsx:15` |
| src/components/skills/AddSkillDialog.tsx | onOpenChange `src/components/skills/AddSkillDialog.tsx:61`; onSubmit `src/components/skills/AddSkillDialog.tsx:81`; onChange `src/components/skills/AddSkillDialog.tsx:84`; onChange `src/components/skills/AddSkillDialog.tsx:95`; onClick `src/components/skills/AddSkillDialog.tsx:108`; onClick `src/components/skills/AddSkillDialog.tsx:126` |
| src/components/theme/ThemeSelector.tsx | onClick `src/components/theme/ThemeSelector.tsx:11`; onSelect `src/components/theme/ThemeSelector.tsx:66` |
| src/components/training/AddExerciseDialog.tsx | onClick `src/components/training/AddExerciseDialog.tsx:47`; onChange `src/components/training/AddExerciseDialog.tsx:56`; onClick `src/components/training/AddExerciseDialog.tsx:69`; onOpenChange `src/components/training/AddExerciseDialog.tsx:104`; onChange `src/components/training/AddExerciseDialog.tsx:119`; onChange `src/components/training/AddExerciseDialog.tsx:129`; onChange `src/components/training/AddExerciseDialog.tsx:130`; onChange `src/components/training/AddExerciseDialog.tsx:131`; onClick `src/components/training/AddExerciseDialog.tsx:135` |
| src/components/training/ExerciseCard.tsx | onClick `src/components/training/ExerciseCard.tsx:54`; onChange `src/components/training/ExerciseCard.tsx:114`; onChange `src/components/training/ExerciseCard.tsx:121`; onClick `src/components/training/ExerciseCard.tsx:129`; onClick `src/components/training/ExerciseCard.tsx:157`; onClick `src/components/training/ExerciseCard.tsx:170`; onClick `src/components/training/ExerciseCard.tsx:179` |
| src/components/training/MuscleSelectorDialog.tsx | onOpenChange `src/components/training/MuscleSelectorDialog.tsx:35`; onClick `src/components/training/MuscleSelectorDialog.tsx:65`; onClick `src/components/training/MuscleSelectorDialog.tsx:127`; onClick `src/components/training/MuscleSelectorDialog.tsx:136` |
| src/components/training/TrainingPlanDialog.tsx | onClick `src/components/training/TrainingPlanDialog.tsx:76`; onChange `src/components/training/TrainingPlanDialog.tsx:85`; onClick `src/components/training/TrainingPlanDialog.tsx:98`; onOpenChange `src/components/training/TrainingPlanDialog.tsx:190`; onSelect `src/components/training/TrainingPlanDialog.tsx:225`; onChange `src/components/training/TrainingPlanDialog.tsx:241`; onChange `src/components/training/TrainingPlanDialog.tsx:246`; onClick `src/components/training/TrainingPlanDialog.tsx:259`; onChange `src/components/training/TrainingPlanDialog.tsx:283`; onClick `src/components/training/TrainingPlanDialog.tsx:293` |
| src/components/training/WorkoutResultDialog.tsx | onClick `src/components/training/WorkoutResultDialog.tsx:27`; onClick `src/components/training/WorkoutResultDialog.tsx:34`; onClick `src/components/training/WorkoutResultDialog.tsx:46`; onClick `src/components/training/WorkoutResultDialog.tsx:148` |
| src/components/ui/calendar.tsx | onValueChange `src/components/ui/calendar.tsx:63` |
| src/components/ui/LevelUpOverlay.tsx | onClick `src/components/ui/LevelUpOverlay.tsx:192` |

## Acoplamentos de maior risco

1. OnboardingWizard reúne autenticação, assinatura, foto/avatar remoto, passos e gravação inicial. A prévia usa o mesmo componente, sem modo read-only.
2. TrainingDay conecta timer, séries, histórico, gravação e recompensa. Ocultar/reordenar componentes pode desmontar estado ou repetir conclusão.
3. BossDetail/BossContext controlam dias, concorrência de golpe, campanha e XP. Preservar ação pendente, retry, identificação e confirmação do servidor.
4. Missões têm limite por dificuldade e XP por ação diária. Total previsto não deve ser creditado novamente na conclusão.
5. Loja/check-in/conquistas compartilham economia e eventos. Dismiss e animação não são autorização para creditar novamente.
6. Agenda combina dados próprios, missões, Google e treinos; status e sourceId alteram ação disponível.
7. Diet calcula targets na página e completa dados no diálogo. Centralização de formulário não deve alterar cálculo, unidades ou limites.

## Roteiro futuro de regressão (não executado)

Usar usuários sintéticos numa stack isolada: sem sessão, sessão restaurada, assinatura ativa/inativa/erro, onboarding pendente/senha pendente/concluído; IDs válidos/inválidos; CRUD com cancelamento/retry/falha; duplicação de cliques; XP/saldo antes e depois; data local e virada do dia; recorrência; treino completo/antecipado; upload válido/inválido; geração remota cancelada/erro/sucesso; navegação e back; filtros/ordenação preservando totais; modo claro/escuro e teclado/zoom após futura implementação. Não há execução de OAuth/pagamento real neste roteiro.
