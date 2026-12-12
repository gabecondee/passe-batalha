# Rotas e profundidade

Origem da contagem: Home autenticada em `/app`, com onboarding concluído. Cada clique ou toque em controle conta uma vez, inclusive envio quando indicado. Digitação, espera, rolagem e redirecionamento automático ficam fora. Os pré-requisitos de dados são indicados quando mudam o caminho. O número vale para desktop e mobile no fluxo descrito. **—** indica fluxo sem caminho identificado a partir da Home. **↳** indica que o item pai fica ativo nas telas do layout sem link próprio no menu global.

Desktop usa barra lateral a partir de md e mobile usa barra inferior abaixo de md. Ambos têm sete destinos na mesma ordem. Evidências `src/components/layout/BottomNav.tsx:14`, `src/components/layout/BottomNav.tsx:28`, `src/components/layout/Sidebar.tsx:16`, `src/components/layout/Sidebar.tsx:37`, `src/lib/navModules.ts:4`.

| Rota | Componente e guarda | Desktop | Mobile | Cliques/toques | Caminho e evidência |
| --- | --- | --- | --- | --- | --- |
| `/` · `src/App.tsx:63` | `<Landing />` | — | — | — | CTA abre o login em 1 a partir da landing. `src/pages/Landing.tsx:87` |
| `/privacy` · `src/App.tsx:64` | `<Privacy />` | — | — | 3 | Configurações → Documentos Legais → Política de Privacidade (leitura). `src/pages/settings/LegalSettings.tsx:49` |
| `/terms` · `src/App.tsx:65` | `<Terms />` | — | — | 3 | Configurações → Documentos Legais → Termos de Uso (leitura). `src/pages/settings/LegalSettings.tsx:43` |
| `/login` · `src/App.tsx:66` | `<Index initialAuthView="login" />` | — | — | — | Entrar pela landing · formulário e alternativas no wizard. `src/pages/Landing.tsx:87` |
| `/app` · `src/App.tsx:67` | `<ProtectedRoute><Index /></ProtectedRoute>` | Home | Home | 0 / 2 | Resumo disponível de imediato · check-in abre automaticamente quando elegível, então escolher nível → confirmar energia. `src/pages/Dashboard.tsx:122`, `src/components/dashboard/EnergyCheckin.tsx:114`, `src/components/dashboard/EnergyCheckin.tsx:214`, `src/components/dashboard/EnergyCheckin.tsx:272` |
| `/forgot-password` · `src/App.tsx:68` | `<ForgotPassword />` | — | — | — | Login → esqueci a senha → enviar. `src/components/onboarding/OnboardingWizard.tsx:490` |
| `/reset-password` · `src/App.tsx:69` | `<ResetPassword />` | — | — | — | Abre pelo link recebido no e-mail. `src/pages/ForgotPassword.tsx:18` |
| `/onboarding-preview` · `src/App.tsx:70` | `<OnboardingPreview />` | — | — | — | Acesso por URL · a prévia monta o wizard. `src/pages/OnboardingPreview.tsx:5` |
| `/assinatura-inativa` · `src/App.tsx:71` | `<InactiveSubscription />` | — | — | — | Guarda redireciona quando assinatura está inativa · ação externa. `src/components/auth/ProtectedRoute.tsx:31` |
| `/skills` · `src/App.tsx:72` | `<ProtectedRoute><Skills /></ProtectedRoute>` | Skills | Skills | 4 | Skills → área → Adicionar → Adicionar no formulário. `src/pages/Skills.tsx:218`, `src/components/skills/AddSkillDialog.tsx:68` |
| `/missions` · `src/App.tsx:73` | `<ProtectedRoute><Missions /></ProtectedRoute>` | Missões | Missões | 4 | Missões → área → criar missão → salvar. `src/pages/Missions.tsx:179`, `src/components/missions/AreaMissionsView.tsx:188` |
| `/missions/:id` · `src/App.tsx:74` | `<ProtectedRoute><MissionDetail /></ProtectedRoute>` | ↳ Missões | ↳ Missões | 4 + etapas | Missões → área → abrir missão → concluir ação diária. Cada etapa obrigatória ainda pendente acrescenta um toque. `src/components/missions/AreaMissionsView.tsx:274`, `src/components/missions/MissionDailySteps.tsx:78` |
| `/inventory` · `src/App.tsx:75` | `<ProtectedRoute><Inventory /></ProtectedRoute>` | Inventário | Inventário | 1 / 2 | Inventário para consultar recursos em 1 · abrir atalho em 2. `src/pages/Inventory.tsx:100`, `src/pages/Inventory.tsx:140` |
| `/resources` · `src/App.tsx:76` | `<ProtectedRoute><Resources /></ProtectedRoute>` | ↳ Inventário | ↳ Inventário | 4 | Inventário → Finanças → novo lançamento → Adicionar. `src/pages/Inventory.tsx:34`, `src/components/inventory/ResourceBag.tsx:102`, `src/components/inventory/AddTransactionDialog.tsx:302` |
| `/diet` · `src/App.tsx:77` | `<ProtectedRoute><Diet /></ProtectedRoute>` | ↳ Inventário | ↳ Inventário | 3 | Inventário → Dieta → marcar refeição existente · criar refeição exige abrir e salvar formulário. `src/pages/Diet.tsx:398`, `src/pages/Diet.tsx:427` |
| `/diet/meal/:id` · `src/App.tsx:78` | `<ProtectedRoute><MealDetail /></ProtectedRoute>` | ↳ Inventário | ↳ Inventário | 5 / 3 | Inventário → Dieta → refeição → Registrar alimento → salvar · 3 via atalho da refeição na Home quando disponível. `src/pages/Diet.tsx:399`, `src/pages/Dashboard.tsx:298`, `src/pages/MealDetail.tsx:175` |
| `/ranking` · `src/App.tsx:79` | `<ProtectedRoute><Ranking /></ProtectedRoute>` | Ranking | Ranking | 1 | Ranking (leitura da classificação). `src/pages/Ranking.tsx:79` |
| `/bosses` · `src/App.tsx:80` | `<ProtectedRoute><Bosses /></ProtectedRoute>` | Chefões | Chefões | 2 | Chefões → abrir um chefão desbloqueado. `src/pages/Bosses.tsx:189` |
| `/bosses/:id` · `src/App.tsx:81` | `<ProtectedRoute><BossDetail /></ProtectedRoute>` | ↳ Chefões | ↳ Chefões | 3+ | Chefões → chefão → executar ação disponível · outro dia ou quiz acrescenta passos. `src/pages/Bosses.tsx:189`, `src/pages/BossDetail.tsx:387` |
| `/training` · `src/App.tsx:82` | `<ProtectedRoute><Training /></ProtectedRoute>` | ↳ Inventário | ↳ Inventário | 3 | Inventário → Treino → abrir dia da divisão. `src/pages/Training.tsx:229` |
| `/training/:day` · `src/App.tsx:83` | `<ProtectedRoute><TrainingDay /></ProtectedRoute>` | ↳ Inventário | ↳ Inventário | 4 / 2 | Inventário → Treino → dia → iniciar treino com exercícios cadastrados · 2 via atalho do dia na Home quando disponível. `src/pages/Dashboard.tsx:337`, `src/pages/TrainingDay.tsx:461` |
| `/shop` · `src/App.tsx:84` | `<ProtectedRoute><Shop /></ProtectedRoute>` | ↳ Inventário | ↳ Inventário | 3 | CTA de loja na Home → resgatar item → confirmar. `src/pages/Dashboard.tsx:148`, `src/pages/Shop.tsx:387` |
| `/agenda` · `src/App.tsx:85` | `<ProtectedRoute><Agenda /></ProtectedRoute>` | ↳ Inventário | ↳ Inventário | 4 | Inventário → Agenda → adicionar evento → enviar formulário. `src/pages/Agenda.tsx:314`, `src/components/agenda/AddEventDialog.tsx:291` |
| `/profile` · `src/App.tsx:86` | `<ProtectedRoute><Profile /></ProtectedRoute>` | ↳ Configurações | ↳ Configurações | — | Acesso por URL · leitura do perfil em rota própria. `src/pages/Profile.tsx:77`, `src/pages/settings/SettingsHub.tsx:81` |
| `/achievements` · `src/App.tsx:87` | `<ProtectedRoute><Achievements /></ProtectedRoute>` | ↳ Inventário | ↳ Inventário | 3 | Inventário → Conquistas → abrir detalhe de medalha desbloqueada. `src/pages/Achievements.tsx:181`, `src/pages/Achievements.tsx:261` |
| `/journal` · `src/App.tsx:88` | `<ProtectedRoute><Journal /></ProtectedRoute>` | ↳ Inventário | ↳ Inventário | 4 | Inventário → Diário de Bordo → novo registro → salvar. `src/pages/Journal.tsx:135`, `src/components/journal/JournalEntryDialog.tsx:124` |
| `/settings` · `src/App.tsx:89` | `<ProtectedRoute><SettingsHub /></ProtectedRoute>` | Configurações | Configurações | 2 | Configurações → abrir seção. `src/pages/settings/SettingsHub.tsx:81` |
| `/settings/profile` · `src/App.tsx:90` | `<ProtectedRoute><ProfileSettings /></ProtectedRoute>` | ↳ Configurações | ↳ Configurações | 3 | Configurações → Editar perfil → salvar. `src/pages/settings/SettingsHub.tsx:81`, `src/pages/settings/ProfileSettings.tsx:137` |
| `/settings/gameplay` · `src/App.tsx:91` | `<ProtectedRoute><GameplaySettings /></ProtectedRoute>` | ↳ Configurações | ↳ Configurações | — | Acesso por URL · alterar opções locais de jogo. `src/pages/settings/GameplaySettings.tsx:45` |
| `/settings/appearance` · `src/App.tsx:92` | `<ProtectedRoute><AppearanceSettings /></ProtectedRoute>` | ↳ Configurações | ↳ Configurações | 3 | Configurações → Aparência → escolher tema. `src/pages/settings/SettingsHub.tsx:91`, `src/components/theme/ThemeSelector.tsx:66` |
| `/settings/integrations` · `src/App.tsx:93` | `<ProtectedRoute><IntegrationsSettings /></ProtectedRoute>` | ↳ Configurações | ↳ Configurações | 3 até iniciar | Configurações → Integrações → conectar Google Agenda · OAuth acrescenta etapas. `src/pages/settings/SettingsHub.tsx:92`, `src/pages/settings/IntegrationsSettings.tsx:21` |
| `/settings/data` · `src/App.tsx:94` | `<Navigate to="/settings/account" replace />` | ↳ Configurações | ↳ Configurações | — | Alias por URL para Conta · Configurações → Conta é o caminho direto. `src/pages/settings/SettingsHub.tsx:96` |
| `/settings/statistics` · `src/App.tsx:95` | `<ProtectedRoute><StatisticsSettings /></ProtectedRoute>` | ↳ Configurações | ↳ Configurações | — | Acesso por URL · leitura das estatísticas. `src/pages/settings/StatisticsSettings.tsx:65` |
| `/settings/fragments` · `src/App.tsx:96` | `<ProtectedRoute><FragmentsSettings /></ProtectedRoute>` | ↳ Configurações | ↳ Configurações | — | Acesso por URL · saldo e histórico · CTA abre Loja. `src/pages/settings/FragmentsSettings.tsx:30` |
| `/settings/support` · `src/App.tsx:97` | `<ProtectedRoute><SupportSettings /></ProtectedRoute>` | ↳ Configurações | ↳ Configurações | — | Acesso por URL · Suporte no hub abre WhatsApp diretamente. `src/pages/settings/SettingsHub.tsx:93`, `src/pages/settings/SupportSettings.tsx:13` |
| `/settings/account` · `src/App.tsx:98` | `<ProtectedRoute><AccountSettings /></ProtectedRoute>` | ↳ Configurações | ↳ Configurações | 3 | Configurações → Conta → encerrar sessão · assinatura visível em 2. `src/pages/settings/SettingsHub.tsx:96`, `src/pages/settings/AccountSettings.tsx:109` |
| `/settings/legal` · `src/App.tsx:99` | `<ProtectedRoute><LegalSettings /></ProtectedRoute>` | ↳ Configurações | ↳ Configurações | 3 | Configurações → Documentos Legais → abrir documento. `src/pages/settings/SettingsHub.tsx:95`, `src/pages/settings/LegalSettings.tsx:43` |
| `*` · `src/App.tsx:100` | `<NotFound />` | — | — | — | Fallback para URL sem correspondência · link volta à landing. `src/pages/NotFound.tsx:14` |

## Variações de URL no mesmo componente

| URL / parâmetro | Componente e navegação | Profundidade e evidência |
| --- | --- | --- |
| `/missions?area=<área>` | Missions monta AreaMissionsView. Missões fica ativo nos dois menus. | 2 para abrir a área, 4 para criar uma missão. `src/pages/Missions.tsx:55`, `src/pages/Missions.tsx:85`, `src/pages/Missions.tsx:189` |
| `google_calendar` | Parâmetro de retorno da integração, consumido por useGoogleCalendar. | Retorno externo. `src/hooks/useGoogleCalendar.ts:100` |

## Documentos estáticos de mesmo endereço

| Endereço | Artefato público | Relação com o roteador |
| --- | --- | --- |
| `/privacy/` | `public/privacy/index.html` | HTML estático correspondente ao documento da rota /privacy. |
| `/terms/` | `public/terms/index.html` | HTML estático correspondente ao documento da rota /terms. |

A publicação pode resolver o arquivo estático ou o fallback da aplicação conforme a hospedagem. O repositório contém a regra geral de rewrite para index.html em `vercel.json:2`.
