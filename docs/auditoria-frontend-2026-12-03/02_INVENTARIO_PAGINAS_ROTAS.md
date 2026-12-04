# Inventário de páginas e rotas

Data: 03/12/2026 · Escopo: diretório de trabalho atual, incluindo alterações locais preexistentes.

Evidências `arquivo:linha` referem-se à numeração observada nesta auditoria. **Análise estática não equivale a validação visual ou funcional em produção.** Metodologia, limitações e verificações: [resumo executivo](00_RESUMO_EXECUTIVO.md).

## Mapa de rotas explícitas

| ID | Rota | Elemento | Guarda | Evidência |
| --- | --- | --- | --- | --- |
| R01 | / | ‹Landing /› | Sem ProtectedRoute | `src/App.tsx:62` |
| R02 | /privacy | ‹Privacy /› | Sem ProtectedRoute | `src/App.tsx:63` |
| R03 | /terms | ‹Terms /› | Sem ProtectedRoute | `src/App.tsx:64` |
| R04 | /login | ‹Index initialAuthView="login" /› | Sem ProtectedRoute | `src/App.tsx:65` |
| R05 | /app | ‹ProtectedRoute›‹Index /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:66` |
| R06 | /forgot-password | ‹ForgotPassword /› | Sem ProtectedRoute | `src/App.tsx:67` |
| R07 | /reset-password | ‹ResetPassword /› | Sem ProtectedRoute | `src/App.tsx:68` |
| R08 | /onboarding-preview | ‹OnboardingPreview /› | Sem ProtectedRoute | `src/App.tsx:69` |
| R09 | /assinatura-inativa | ‹InactiveSubscription /› | Sem ProtectedRoute | `src/App.tsx:70` |
| R10 | /skills | ‹ProtectedRoute›‹Skills /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:71` |
| R11 | /missions | ‹ProtectedRoute›‹Missions /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:72` |
| R12 | /inventory | ‹ProtectedRoute›‹Inventory /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:73` |
| R13 | /resources | ‹ProtectedRoute›‹Resources /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:74` |
| R14 | /diet | ‹ProtectedRoute›‹Diet /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:75` |
| R15 | /diet/meal/:id | ‹ProtectedRoute›‹MealDetail /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:76` |
| R16 | /ranking | ‹ProtectedRoute›‹Ranking /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:77` |
| R17 | /bosses | ‹ProtectedRoute›‹Bosses /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:78` |
| R18 | /bosses/:id | ‹ProtectedRoute›‹BossDetail /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:79` |
| R19 | /training | ‹ProtectedRoute›‹Training /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:80` |
| R20 | /training/:day | ‹ProtectedRoute›‹TrainingDay /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:81` |
| R21 | /shop | ‹ProtectedRoute›‹Shop /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:82` |
| R22 | /agenda | ‹ProtectedRoute›‹Agenda /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:83` |
| R23 | /profile | ‹ProtectedRoute›‹Profile /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:84` |
| R24 | /achievements | ‹ProtectedRoute›‹Achievements /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:85` |
| R25 | /journal | ‹ProtectedRoute›‹Journal /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:86` |
| R26 | /settings | ‹ProtectedRoute›‹SettingsHub /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:87` |
| R27 | /settings/profile | ‹ProtectedRoute›‹ProfileSettings /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:88` |
| R28 | /settings/gameplay | ‹ProtectedRoute›‹GameplaySettings /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:89` |
| R29 | /settings/appearance | ‹ProtectedRoute›‹AppearanceSettings /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:90` |
| R30 | /settings/integrations | ‹ProtectedRoute›‹IntegrationsSettings /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:91` |
| R31 | /settings/data | ‹Navigate to="/settings/account" replace /› | Redirecionamento; destino protegido | `src/App.tsx:92` |
| R32 | /settings/statistics | ‹ProtectedRoute›‹StatisticsSettings /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:93` |
| R33 | /settings/fragments | ‹ProtectedRoute›‹FragmentsSettings /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:94` |
| R34 | /settings/support | ‹ProtectedRoute›‹SupportSettings /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:95` |
| R35 | /settings/account | ‹ProtectedRoute›‹AccountSettings /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:96` |
| R36 | /settings/legal | ‹ProtectedRoute›‹LegalSettings /›‹/ProtectedRoute› | Auth + assinatura | `src/App.tsx:97` |
| R37 | * | ‹NotFound /› | Sem ProtectedRoute | `src/App.tsx:98` |

São 37 declarações, 27 protegidas explicitamente, 3 dinâmicas, 1 redirecionamento e 1 wildcard. Existem 36 arquivos de página de produção; Dashboard é alcançado indiretamente por Index. Não há rotas /admin nem guarda por papel administrativo em App. Isso não prova inexistência de autorização no backend.

## Fichas por página

### P01 — Achievements

| Campo | Descrição |
| --- | --- |
| Identificador | P01 |
| Nome | Achievements |
| Rota | /achievements |
| Arquivo | `src/pages/Achievements.tsx:1` |
| Finalidade | Catálogo de conquistas |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Filtrar raridade; ordenar desbloqueadas/progresso; consultar resumo e detalhe de desbloqueada; scroll arrastável. |
| Componentes | @/components/layout/MainLayout; @/components/layout/PageTransition |
| Estilização | src/index.css + Tailwind; inclui style inline; Framer Motion; sem CSS de página importado. |
| Temas | Parcial: herda tokens, mas há cores/paleta literais neste arquivo; dependências podem acrescentar exceções. |
| Responsividade | Classes md, sm no arquivo; detalhes de largura/overflow no documento 07. |
| Problemas | DetailDialog local em motion.div não oferece a mesma estrutura de foco/teclado de Radix; cores de raridade fora da paleta base. |
| Complexidade | Média — avaliação qualitativa da quantidade de estados, integrações e apresentação; 332 linhas. |
| Dependências de estado | { useDragScroll } — @/hooks/useDragScroll; { useAchievementsData, type AchievementStatus } — @/hooks/useAchievementsData |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P02 — Agenda

| Campo | Descrição |
| --- | --- |
| Identificador | P02 |
| Nome | Agenda |
| Rota | /agenda |
| Arquivo | `src/pages/Agenda.tsx:1` |
| Finalidade | Calendário, eventos e integração Google |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Navegar mês/dia; ordenar horários; contar status; CRUD e conclusão; recorrência; conectar/desconectar/sincronizar Google; navegar para treino vinculado. |
| Componentes | @/components/layout/MainLayout; @/components/layout/PageTransition; @/components/agenda/AddEventDialog |
| Estilização | src/index.css + Tailwind; Framer Motion; sem CSS de página importado. |
| Temas | Parcial: herda tokens, mas há cores/paleta literais neste arquivo; dependências podem acrescentar exceções. |
| Responsividade | Classes md no arquivo; detalhes de largura/overflow no documento 07. |
| Problemas | Estado de treino/evento e OAuth atravessam hooks; calendário próprio além de DayPicker nos formulários. |
| Complexidade | Alta — avaliação qualitativa da quantidade de estados, integrações e apresentação; 523 linhas. |
| Dependências de estado | { useAgenda } — @/hooks/useAgenda |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P03 — BossDetail

| Campo | Descrição |
| --- | --- |
| Identificador | P03 |
| Nome | BossDetail |
| Rota | /bosses/:id |
| Arquivo | `src/pages/BossDetail.tsx:1` |
| Finalidade | Batalha dinâmica de chefão |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Resolver id; iniciar/reiniciar; bestiário; calendário e ação diária sim/não; abandonar e excluir com diálogos; consultar HP/XP/progresso. |
| Componentes | @/components/layout/MainLayout; @/components/layout/PageTransition; @/components/ui/button; @/components/ui/dialog; @/components/ui/alert-dialog |
| Estilização | src/index.css + Tailwind; inclui style inline; sem CSS de página importado. |
| Temas | Parcial: herda tokens, mas há cores/paleta literais neste arquivo; dependências podem acrescentar exceções. |
| Responsividade | Sem breakpoint explícito neste arquivo; pode depender do layout/filhos. |
| Problemas | Calendário, disponibilidade de dias e mutação assíncrona na mesma página; várias camadas modais; alto risco funcional. |
| Complexidade | Alta — avaliação qualitativa da quantidade de estados, integrações e apresentação; 668 linhas. |
| Dependências de estado | {   getBattleDayDateKey,   getBattleDayForDate,   getCalendarStartOffset,   useBoss, } — @/contexts/BossContext |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P04 — Bosses

| Campo | Descrição |
| --- | --- |
| Identificador | P04 |
| Nome | Bosses |
| Rota | /bosses |
| Arquivo | `src/pages/Bosses.tsx:1` |
| Finalidade | Catálogo, geração e histórico de chefões |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Filtrar todos/em batalha; bloquear por classe/condição; abrir detalhe; quiz de criação; histórico; confirmar exclusão. |
| Componentes | @/components/layout/MainLayout; @/components/layout/PageTransition; @/components/ui/button; @/components/ui/dialog; @/components/ui/alert-dialog; @/components/bosses/BossQuizDialog |
| Estilização | src/index.css + Tailwind; inclui style inline; sem CSS de página importado. |
| Temas | Parcial: herda tokens, mas há cores/paleta literais neste arquivo; dependências podem acrescentar exceções. |
| Responsividade | Sem breakpoint explícito neste arquivo; pode depender do layout/filhos. |
| Problemas | Cards e regras por classe/patamar acoplados; cores douradas fixas; remoção interna com propagação tratada. |
| Complexidade | Alta — avaliação qualitativa da quantidade de estados, integrações e apresentação; 376 linhas. |
| Dependências de estado | { useGame } — @/contexts/GameContext; { useBoss } — @/contexts/BossContext |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P05 — Dashboard

| Campo | Descrição |
| --- | --- |
| Identificador | P05 |
| Nome | Dashboard |
| Rota | /app, renderização indireta por Index |
| Arquivo | `src/pages/Dashboard.tsx:1` |
| Finalidade | Resumo operacional do personagem |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Check-in e energia; saldo/loja; expandir agenda, missões e chefões; concluir ações diárias; registrar golpe; radar; retry de erros. |
| Componentes | @/components/dashboard/EnergyCheckin; @/components/layout/MainLayout; @/components/ui/LevelUpOverlay; @/components/dashboard/SkillsRadar |
| Estilização | src/index.css + Tailwind; inclui style inline; Framer Motion; sem CSS de página importado. |
| Temas | Parcial: herda tokens, mas há cores/paleta literais neste arquivo; dependências podem acrescentar exceções. |
| Responsividade | Sem breakpoint explícito neste arquivo; pode depender do layout/filhos. |
| Problemas | Cores de domínio fixas; contém LevelUpOverlay com show=false além do overlay ativo do layout. |
| Complexidade | Alta — avaliação qualitativa da quantidade de estados, integrações e apresentação; 579 linhas. |
| Dependências de estado | { useGame } — @/contexts/GameContext; { useBoss } — @/contexts/BossContext; { useAgenda } — @/hooks/useAgenda; { useStreakReward } — @/hooks/useStreakReward |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P06 — Diet

| Campo | Descrição |
| --- | --- |
| Identificador | P06 |
| Nome | Diet |
| Rota | /diet |
| Arquivo | `src/pages/Diet.tsx:1` |
| Finalidade | Plano alimentar e refeições |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Carregar/criar plano; calcular calorias/macros com dados de perfil; criar refeição e abrir detalhe; visualizar totais e gráfico. |
| Componentes | @/components/layout/MainLayout; @/components/diet/DietPlanDialog; @/components/diet/MealDialog |
| Estilização | src/index.css + Tailwind; inclui style inline; Framer Motion; sem CSS de página importado. |
| Temas | Herda tokens do shell/primitivas; compatibilidade integral não verificada em renderização. |
| Responsividade | Classes md no arquivo; detalhes de largura/overflow no documento 07. |
| Problemas | Cálculo nutricional em página; cores de macros fixas e sombras; erro/persistência requerem validação autenticada. |
| Complexidade | Alta — avaliação qualitativa da quantidade de estados, integrações e apresentação; 448 linhas. |
| Dependências de estado | { useMeals, sumMeal } — @/hooks/useMeals; { useAuth } — @/contexts/AuthContext; { useGame } — @/contexts/GameContext |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P07 — ForgotPassword

| Campo | Descrição |
| --- | --- |
| Identificador | P07 |
| Nome | ForgotPassword |
| Rota | /forgot-password |
| Arquivo | `src/pages/ForgotPassword.tsx:1` |
| Finalidade | Solicitação de recuperação de senha |
| Acesso | Público no roteador; componentes internos podem consultar sessão. |
| Layout | Tela própria, sem MainLayout |
| Funcionalidades | Validar formulário de e-mail; solicitar resetPasswordForEmail; mostrar envio/carregamento/erro; voltar ao login. |
| Componentes | Elementos HTML e componentes locais; ver anexo funcional. |
| Estilização | src/index.css + Tailwind; sem CSS de página importado. |
| Temas | Herda tokens do shell/primitivas; compatibilidade integral não verificada em renderização. |
| Responsividade | Sem breakpoint explícito neste arquivo; pode depender do layout/filhos. |
| Problemas | Formulário nativo com apresentação própria; não comprova entrega de e-mail. |
| Complexidade | Baixa — avaliação qualitativa da quantidade de estados, integrações e apresentação; 82 linhas. |
| Dependências de estado | Estado local/navegação e callbacks. |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P08 — InactiveSubscription

| Campo | Descrição |
| --- | --- |
| Identificador | P08 |
| Nome | InactiveSubscription |
| Rota | /assinatura-inativa |
| Arquivo | `src/pages/InactiveSubscription.tsx:1` |
| Finalidade | Bloqueio comercial por assinatura |
| Acesso | Público no roteador; componentes internos podem consultar sessão. |
| Layout | Tela própria, sem MainLayout |
| Funcionalidades | Exibir conta inativa e botão externo de renovação. |
| Componentes | @/components/ui/button |
| Estilização | src/index.css + Tailwind; inclui style inline; Framer Motion; sem CSS de página importado. |
| Temas | Parcial: herda tokens, mas há cores/paleta literais neste arquivo; dependências podem acrescentar exceções. |
| Responsividade | Classes sm no arquivo; detalhes de largura/overflow no documento 07. |
| Problemas | Fundo e tipografia próprios; link externo não é pagamento integrado validado. |
| Complexidade | Baixa — avaliação qualitativa da quantidade de estados, integrações e apresentação; 47 linhas. |
| Dependências de estado | Estado local/navegação e callbacks. |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P09 — Index

| Campo | Descrição |
| --- | --- |
| Identificador | P09 |
| Nome | Index |
| Rota | /login, /app |
| Arquivo | `src/pages/Index.tsx:1` |
| Finalidade | Controlador de autenticação, primeiro acesso e dashboard |
| Acesso | Público em /login; protegido em /app; conteúdo varia com sessão, senha e onboarding do perfil. |
| Layout | Condicional: tela inteira ou Dashboard → MainLayout |
| Funcionalidades | Consultar profiles.onboarding_completed/password_set; mostrar loader, SetPassword, OnboardingWizard ou Dashboard; redirecionar /login para /app após conclusão. |
| Componentes | @/components/onboarding/OnboardingWizard; @/components/auth/SetPassword; @/components/auth/ProtectedRoute |
| Estilização | src/index.css + Tailwind; sem CSS de página importado. |
| Temas | Parcial: herda tokens, mas há cores/paleta literais neste arquivo; dependências podem acrescentar exceções. |
| Responsividade | Sem breakpoint explícito neste arquivo; pode depender do layout/filhos. |
| Problemas | ProtectedRoute repetido em /app e no retorno do Index; efeitos de perfil condicionam a tela; não representa apenas login. |
| Complexidade | Alta — avaliação qualitativa da quantidade de estados, integrações e apresentação; 98 linhas. |
| Dependências de estado | { useAuth } — @/contexts/AuthContext; { useGame } — @/contexts/GameContext |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P10 — Inventory

| Campo | Descrição |
| --- | --- |
| Identificador | P10 |
| Nome | Inventory |
| Rota | /inventory |
| Arquivo | `src/pages/Inventory.tsx:1` |
| Finalidade | Hub de módulos e recursos |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Consultar fragmentos, recursos e itens; acessar recursos financeiros, dieta, treino, agenda, diário, conquistas e loja. |
| Componentes | @/components/layout/MainLayout; @/components/layout/PageTransition |
| Estilização | src/index.css + Tailwind; inclui style inline; Framer Motion; sem CSS de página importado. |
| Temas | Parcial: herda tokens, mas há cores/paleta literais neste arquivo; dependências podem acrescentar exceções. |
| Responsividade | Classes md no arquivo; detalhes de largura/overflow no documento 07. |
| Problemas | Não é a tela financeira em si; navegação secundária fica concentrada neste hub. |
| Complexidade | Média — avaliação qualitativa da quantidade de estados, integrações e apresentação; 162 linhas. |
| Dependências de estado | { useGame } — @/contexts/GameContext; { useFinances } — @/hooks/useFinances; { useStreakReward } — @/hooks/useStreakReward |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P11 — Journal

| Campo | Descrição |
| --- | --- |
| Identificador | P11 |
| Nome | Journal |
| Rota | /journal |
| Arquivo | `src/pages/Journal.tsx:1` |
| Finalidade | Diário e histórico |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Filtrar 30 dias/outros períodos/customizado; ordenar por data; estatísticas; criar, visualizar, editar e confirmar exclusão; mostrar mais/menos. |
| Componentes | @/components/layout/MainLayout; @/components/layout/PageTransition; @/components/ui/button; @/components/ui/dialog; @/components/ui/input; @/components/ui/label; @/components/journal/JournalEntryDialog |
| Estilização | src/index.css + Tailwind; Framer Motion; sem CSS de página importado. |
| Temas | Parcial: herda tokens, mas há cores/paleta literais neste arquivo; dependências podem acrescentar exceções. |
| Responsividade | Classes md no arquivo; detalhes de largura/overflow no documento 07. |
| Problemas | Vários diálogos; mostrar mais não é paginação de servidor; conteúdo/estado e apresentação reunidos. |
| Complexidade | Alta — avaliação qualitativa da quantidade de estados, integrações e apresentação; 437 linhas. |
| Dependências de estado | {   JOURNAL_CATEGORIES,   JournalEntry,   useJournal, } — @/hooks/useJournal |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P12 — Landing

| Campo | Descrição |
| --- | --- |
| Identificador | P12 |
| Nome | Landing |
| Rota | / |
| Arquivo | `src/pages/Landing.tsx:1` |
| Finalidade | Apresentação pública e entrada comercial |
| Acesso | Público no roteador; componentes internos podem consultar sessão. |
| Layout | Tela própria, sem MainLayout |
| Funcionalidades | Ler proposta e módulos; navegar para login/app conforme sessão; links de compra e documentos legais. |
| Componentes | Elementos HTML e componentes locais; ver anexo funcional. |
| Estilização | src/index.css + Tailwind; sem CSS de página importado. |
| Temas | Parcial: herda tokens, mas há cores/paleta literais neste arquivo; dependências podem acrescentar exceções. |
| Responsividade | Classes sm, lg, md no arquivo; detalhes de largura/overflow no documento 07. |
| Problemas | Paleta própria escura com cores literais e branco; não acompanha integralmente os temas. |
| Complexidade | Média — avaliação qualitativa da quantidade de estados, integrações e apresentação; 234 linhas. |
| Dependências de estado | { useAuth } — @/contexts/AuthContext |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P13 — MealDetail

| Campo | Descrição |
| --- | --- |
| Identificador | P13 |
| Nome | MealDetail |
| Rota | /diet/meal/:id |
| Arquivo | `src/pages/MealDetail.tsx:1` |
| Finalidade | Detalhe dinâmico de refeição |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Resolver id; loading/não encontrada; renomear; adicionar, editar e excluir alimentos; estimar macros por IA; excluir refeição. |
| Componentes | @/components/layout/MainLayout; @/components/ui/button; @/components/diet/MealDialog; @/components/diet/FoodDialog |
| Estilização | src/index.css + Tailwind; Framer Motion; sem CSS de página importado. |
| Temas | Herda tokens do shell/primitivas; compatibilidade integral não verificada em renderização. |
| Responsividade | Classes md no arquivo; detalhes de largura/overflow no documento 07. |
| Problemas | Clique em linha e botão interno de exclusão dependem de stopPropagation; exclusão da refeição seguida de navegação sem confirmação equivalente a outros módulos. |
| Complexidade | Média — avaliação qualitativa da quantidade de estados, integrações e apresentação; 230 linhas. |
| Dependências de estado | { useMeals, sumMeal } — @/hooks/useMeals |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P14 — Missions

| Campo | Descrição |
| --- | --- |
| Identificador | P14 |
| Nome | Missions |
| Rota | /missions |
| Arquivo | `src/pages/Missions.tsx:1` |
| Finalidade | Painel de missões e subinterface por área |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Selecionar área; contar missões por área/dificuldade; criar, filtrar, consultar resumo e excluir via AreaMissionsView; retry. |
| Componentes | @/components/layout/MainLayout; @/components/missions/AreaMissionsView |
| Estilização | src/index.css + Tailwind; inclui style inline; sem CSS de página importado. |
| Temas | Parcial: herda tokens, mas há cores/paleta literais neste arquivo; dependências podem acrescentar exceções. |
| Responsividade | Classes md, sm no arquivo; detalhes de largura/overflow no documento 07. |
| Problemas | Subpágina por estado React sem URL; regras de limites/XP junto à apresentação do formulário. |
| Complexidade | Alta — avaliação qualitativa da quantidade de estados, integrações e apresentação; 241 linhas. |
| Dependências de estado | { useGame } — @/contexts/GameContext |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P15 — NotFound

| Campo | Descrição |
| --- | --- |
| Identificador | P15 |
| Nome | NotFound |
| Rota | * |
| Arquivo | `src/pages/NotFound.tsx:1` |
| Finalidade | Erro de rota não encontrada |
| Acesso | Público no roteador; componentes internos podem consultar sessão. |
| Layout | Tela própria, sem MainLayout |
| Funcionalidades | Registrar caminho inválido no console e voltar ao início. |
| Componentes | Elementos HTML e componentes locais; ver anexo funcional. |
| Estilização | src/index.css + Tailwind; sem CSS de página importado. |
| Temas | Herda tokens do shell/primitivas; compatibilidade integral não verificada em renderização. |
| Responsividade | Sem breakpoint explícito neste arquivo; pode depender do layout/filhos. |
| Problemas | Texto em inglês; link nativo recarrega documento. |
| Complexidade | Baixa — avaliação qualitativa da quantidade de estados, integrações e apresentação; 25 linhas. |
| Dependências de estado | Estado local/navegação e callbacks. |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P16 — OnboardingPreview

| Campo | Descrição |
| --- | --- |
| Identificador | P16 |
| Nome | OnboardingPreview |
| Rota | /onboarding-preview |
| Arquivo | `src/pages/OnboardingPreview.tsx:1` |
| Finalidade | Entrada de prévia do onboarding |
| Acesso | Público no roteador; componentes internos podem consultar sessão. |
| Layout | Tela própria, sem MainLayout |
| Funcionalidades | Renderizar o wizard; callback mostra toast e recarrega. |
| Componentes | @/components/onboarding/OnboardingWizard |
| Estilização | src/index.css + Tailwind; sem CSS de página importado. |
| Temas | Herda tokens do shell/primitivas; compatibilidade integral não verificada em renderização. |
| Responsividade | Sem breakpoint explícito neste arquivo; pode depender do layout/filhos. |
| Problemas | Comentário diz dev-only e sem persistência, mas App não limita por ambiente; wizard compartilhado mantém auth, geração e gravações se houver sessão. |
| Complexidade | Alta — avaliação qualitativa da quantidade de estados, integrações e apresentação; 22 linhas. |
| Dependências de estado | Estado local/navegação e callbacks. |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P17 — Privacy

| Campo | Descrição |
| --- | --- |
| Identificador | P17 |
| Nome | Privacy |
| Rota | /privacy |
| Arquivo | `src/pages/Privacy.tsx:1` |
| Finalidade | Política de privacidade pública |
| Acesso | Público no roteador; componentes internos podem consultar sessão. |
| Layout | Tela própria, sem MainLayout |
| Funcionalidades | Ler seções legais e retornar à página pública. |
| Componentes | Elementos HTML e componentes locais; ver anexo funcional. |
| Estilização | src/index.css + Tailwind; sem CSS de página importado. |
| Temas | Parcial: herda tokens, mas há cores/paleta literais neste arquivo; dependências podem acrescentar exceções. |
| Responsividade | Classes sm no arquivo; detalhes de largura/overflow no documento 07. |
| Problemas | Estrutura e paleta repetidas em Terms; texto legal não avaliado juridicamente. |
| Complexidade | Baixa — avaliação qualitativa da quantidade de estados, integrações e apresentação; 154 linhas. |
| Dependências de estado | Estado local/navegação e callbacks. |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P18 — Profile

| Campo | Descrição |
| --- | --- |
| Identificador | P18 |
| Nome | Profile |
| Rota | /profile |
| Arquivo | `src/pages/Profile.tsx:1` |
| Finalidade | Perfil e indicadores do personagem |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Ver CharacterCard, AttributeRadar, atributos e contadores; carregar foto e comprimir; atualizar avatar. |
| Componentes | @/components/layout/MainLayout; @/components/dashboard/CharacterCard; @/components/dashboard/AttributeRadar |
| Estilização | src/index.css + Tailwind; inclui style inline; sem CSS de página importado. |
| Temas | Parcial: herda tokens, mas há cores/paleta literais neste arquivo; dependências podem acrescentar exceções. |
| Responsividade | Classes md, sm no arquivo; detalhes de largura/overflow no documento 07. |
| Problemas | Sobreposição funcional com ProfileSettings; radar Recharts usa níveis e paleta cyan, diferente de SkillsRadar relativo a XP. |
| Complexidade | Média — avaliação qualitativa da quantidade de estados, integrações e apresentação; 173 linhas. |
| Dependências de estado | { useGame } — @/contexts/GameContext |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P19 — Ranking

| Campo | Descrição |
| --- | --- |
| Identificador | P19 |
| Nome | Ranking |
| Rota | /ranking |
| Arquivo | `src/pages/Ranking.tsx:1` |
| Finalidade | Ranking global |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Carregar ranking e posição; retry; apresentar pódio, usuário atual e lista; selecionar 7d/30d/geral. |
| Componentes | @/components/ranking/RankingAvatar; @/components/layout/MainLayout |
| Estilização | src/index.css + Tailwind; inclui style inline; Framer Motion; sem CSS de página importado. |
| Temas | Parcial: herda tokens, mas há cores/paleta literais neste arquivo; dependências podem acrescentar exceções. |
| Responsividade | Classes md no arquivo; detalhes de largura/overflow no documento 07. |
| Problemas | period muda seleção e chave de animação, mas não é passado a useGlobalRanking nem filtra fullRanking: não há ranking temporal distinto nesta tela. |
| Complexidade | Média — avaliação qualitativa da quantidade de estados, integrações e apresentação; 296 linhas. |
| Dependências de estado | { useGame } — @/contexts/GameContext; { useGlobalRanking } — @/hooks/useGlobalRanking |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P20 — ResetPassword

| Campo | Descrição |
| --- | --- |
| Identificador | P20 |
| Nome | ResetPassword |
| Rota | /reset-password |
| Arquivo | `src/pages/ResetPassword.tsx:1` |
| Finalidade | Definição de senha com sessão de recuperação |
| Acesso | Público no roteador; componentes internos podem consultar sessão. |
| Layout | Tela própria, sem MainLayout |
| Funcionalidades | Verificar sessão; comparar senha/confirmação e mínimo; atualizar senha; estados de link inválido e redirecionamento. |
| Componentes | Elementos HTML e componentes locais; ver anexo funcional. |
| Estilização | src/index.css + Tailwind; sem CSS de página importado. |
| Temas | Herda tokens do shell/primitivas; compatibilidade integral não verificada em renderização. |
| Responsividade | Sem breakpoint explícito neste arquivo; pode depender do layout/filhos. |
| Problemas | Fluxo depende de sessão e retorno do provedor; cores locais. |
| Complexidade | Média — avaliação qualitativa da quantidade de estados, integrações e apresentação; 114 linhas. |
| Dependências de estado | Estado local/navegação e callbacks. |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P21 — Resources

| Campo | Descrição |
| --- | --- |
| Identificador | P21 |
| Nome | Resources |
| Rota | /resources |
| Arquivo | `src/pages/Resources.tsx:1` |
| Finalidade | Recursos financeiros |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Abrir ResourceBag com período, categorias, abas e CRUD de lançamentos; gráfico e totais; retornar ao inventário. |
| Componentes | @/components/layout/MainLayout; @/components/layout/PageTransition; @/components/inventory/ResourceBag |
| Estilização | src/index.css + Tailwind; sem CSS de página importado. |
| Temas | Herda tokens do shell/primitivas; compatibilidade integral não verificada em renderização. |
| Responsividade | Classes md no arquivo; detalhes de largura/overflow no documento 07. |
| Problemas | Tabela visual de lançamentos usa lista de botões; cor de valores ligada ao tipo de transação. |
| Complexidade | Média — avaliação qualitativa da quantidade de estados, integrações e apresentação; 45 linhas. |
| Dependências de estado | Estado local/navegação e callbacks. |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P22 — AccountSettings

| Campo | Descrição |
| --- | --- |
| Identificador | P22 |
| Nome | AccountSettings |
| Rota | /settings/account |
| Arquivo | `src/pages/settings/AccountSettings.tsx:1` |
| Finalidade | Conta, assinatura e saída |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Consultar detalhes de assinatura; mostrar status/dispositivo; sair e redirecionar; tratar sessão ausente. |
| Componentes | @/components/layout/MainLayout; @/components/settings/SettingsHeader |
| Estilização | src/index.css + Tailwind; sem CSS de página importado. |
| Temas | Parcial: herda tokens, mas há cores/paleta literais neste arquivo; dependências podem acrescentar exceções. |
| Responsividade | Sem breakpoint explícito neste arquivo; pode depender do layout/filhos. |
| Problemas | Assinatura e datas são funcionais; /settings/data redireciona aqui, sem tela autônoma de exportação. |
| Complexidade | Média — avaliação qualitativa da quantidade de estados, integrações e apresentação; 122 linhas. |
| Dependências de estado | { useAuth } — @/contexts/AuthContext; { useSubscriptionStatus } — @/hooks/useSubscriptionStatus |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P23 — AppearanceSettings

| Campo | Descrição |
| --- | --- |
| Identificador | P23 |
| Nome | AppearanceSettings |
| Rota | /settings/appearance |
| Arquivo | `src/pages/settings/AppearanceSettings.tsx:1` |
| Finalidade | Seleção de aparência |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Selecionar um dos seis temas no ThemeSelector. |
| Componentes | @/components/layout/MainLayout; @/components/settings/SettingsHeader; @/components/theme/ThemeSelector |
| Estilização | src/index.css + Tailwind; sem CSS de página importado. |
| Temas | Herda tokens do shell/primitivas; compatibilidade integral não verificada em renderização. |
| Responsividade | Sem breakpoint explícito neste arquivo; pode depender do layout/filhos. |
| Problemas | Persistência local, seis opções escuras; sem Light Mode. |
| Complexidade | Baixa — avaliação qualitativa da quantidade de estados, integrações e apresentação; 16 linhas. |
| Dependências de estado | Estado local/navegação e callbacks. |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P24 — FragmentsSettings

| Campo | Descrição |
| --- | --- |
| Identificador | P24 |
| Nome | FragmentsSettings |
| Rota | /settings/fragments |
| Arquivo | `src/pages/settings/FragmentsSettings.tsx:1` |
| Finalidade | Extrato de fragmentos |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Exibir saldo e histórico combinado/ordenado de ganhos/gastos; navegar para loja; aguardar economia pronta. |
| Componentes | @/components/layout/MainLayout; @/components/settings/SettingsHeader |
| Estilização | src/index.css + Tailwind; sem CSS de página importado. |
| Temas | Parcial: herda tokens, mas há cores/paleta literais neste arquivo; dependências podem acrescentar exceções. |
| Responsividade | Sem breakpoint explícito neste arquivo; pode depender do layout/filhos. |
| Problemas | Depende de economia; rota registrada sem cartão atual no hub. |
| Complexidade | Média — avaliação qualitativa da quantidade de estados, integrações e apresentação; 76 linhas. |
| Dependências de estado | { useStreakReward } — @/hooks/useStreakReward |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P25 — GameplaySettings

| Campo | Descrição |
| --- | --- |
| Identificador | P25 |
| Nome | GameplaySettings |
| Rota | /settings/gameplay |
| Arquivo | `src/pages/settings/GameplaySettings.tsx:1` |
| Finalidade | Preferências de gameplay |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Escolher classe e área principal em localStorage; ajustar energia pelo GameContext. |
| Componentes | @/components/layout/MainLayout; @/components/settings/SettingsHeader |
| Estilização | src/index.css + Tailwind; sem CSS de página importado. |
| Temas | Herda tokens do shell/primitivas; compatibilidade integral não verificada em renderização. |
| Responsividade | Classes md no arquivo; detalhes de largura/overflow no documento 07. |
| Problemas | Listas de classes/áreas próprias divergem das opções do onboarding; rota registrada, sem cartão no SettingsHub atual. |
| Complexidade | Média — avaliação qualitativa da quantidade de estados, integrações e apresentação; 110 linhas. |
| Dependências de estado | { useGame } — @/contexts/GameContext |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P26 — IntegrationsSettings

| Campo | Descrição |
| --- | --- |
| Identificador | P26 |
| Nome | IntegrationsSettings |
| Rota | /settings/integrations |
| Arquivo | `src/pages/settings/IntegrationsSettings.tsx:1` |
| Finalidade | Integração com calendário |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Ver estado da conexão; conectar/desconectar Google; ler orientação de sincronização e falhas. |
| Componentes | @/components/layout/MainLayout; @/components/settings/SettingsHeader; @/components/ui/button |
| Estilização | src/index.css + Tailwind; sem CSS de página importado. |
| Temas | Parcial: herda tokens, mas há cores/paleta literais neste arquivo; dependências podem acrescentar exceções. |
| Responsividade | Classes md no arquivo; detalhes de largura/overflow no documento 07. |
| Problemas | Depende do mesmo useAgenda da agenda; OAuth não executado nesta auditoria. |
| Complexidade | Média — avaliação qualitativa da quantidade de estados, integrações e apresentação; 126 linhas. |
| Dependências de estado | { useAgenda } — @/hooks/useAgenda |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P27 — LegalSettings

| Campo | Descrição |
| --- | --- |
| Identificador | P27 |
| Nome | LegalSettings |
| Rota | /settings/legal |
| Arquivo | `src/pages/settings/LegalSettings.tsx:1` |
| Finalidade | Hub jurídico interno |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Voltar a settings; navegar para documentos públicos de termos e privacidade. |
| Componentes | @/components/layout/MainLayout; @/components/settings/SettingsCard |
| Estilização | src/index.css + Tailwind; inclui style inline; sem CSS de página importado. |
| Temas | Herda tokens do shell/primitivas; compatibilidade integral não verificada em renderização. |
| Responsividade | Sem breakpoint explícito neste arquivo; pode depender do layout/filhos. |
| Problemas | Header implementado separadamente de SettingsHeader; telas públicas não usam MainLayout. |
| Complexidade | Baixa — avaliação qualitativa da quantidade de estados, integrações e apresentação; 56 linhas. |
| Dependências de estado | Estado local/navegação e callbacks. |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P28 — ProfileSettings

| Campo | Descrição |
| --- | --- |
| Identificador | P28 |
| Nome | ProfileSettings |
| Rota | /settings/profile |
| Arquivo | `src/pages/settings/ProfileSettings.tsx:1` |
| Finalidade | Edição de perfil |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Carregar/salvar nome, classe, nascimento, peso, altura e gênero; enviar/comprimir/remover foto; calendário e steppers; refreshProfile. |
| Componentes | @/components/layout/MainLayout; @/components/settings/SettingsHeader; @/components/ui/popover; @/components/ui/calendar; @/components/ui/button; @/components/ui/select |
| Estilização | src/index.css + Tailwind; sem CSS de página importado. |
| Temas | Herda tokens do shell/primitivas; compatibilidade integral não verificada em renderização. |
| Responsividade | Classes md, sm no arquivo; detalhes de largura/overflow no documento 07. |
| Problemas | Editores numéricos locais; regras e upload compartilham componente; duplicação parcial com Profile e diálogos de plano. |
| Complexidade | Alta — avaliação qualitativa da quantidade de estados, integrações e apresentação; 362 linhas. |
| Dependências de estado | { useGame } — @/contexts/GameContext |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P29 — SettingsHub

| Campo | Descrição |
| --- | --- |
| Identificador | P29 |
| Nome | SettingsHub |
| Rota | /settings |
| Arquivo | `src/pages/settings/SettingsHub.tsx:1` |
| Finalidade | Hub de configurações |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Abrir perfil, aparência, integrações, termos/conta; links externos de suporte/comunidade. |
| Componentes | @/components/layout/MainLayout; @/components/settings/SettingsCard |
| Estilização | src/index.css + Tailwind; inclui style inline; sem CSS de página importado. |
| Temas | Parcial: herda tokens, mas há cores/paleta literais neste arquivo; dependências podem acrescentar exceções. |
| Responsividade | Classes md no arquivo; detalhes de largura/overflow no documento 07. |
| Problemas | Menu não expõe todas as rotas de settings; título com gradiente fixo. |
| Complexidade | Baixa — avaliação qualitativa da quantidade de estados, integrações e apresentação; 102 linhas. |
| Dependências de estado | { useGame } — @/contexts/GameContext |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P30 — StatisticsSettings

| Campo | Descrição |
| --- | --- |
| Identificador | P30 |
| Nome | StatisticsSettings |
| Rota | /settings/statistics |
| Arquivo | `src/pages/settings/StatisticsSettings.tsx:1` |
| Finalidade | Estatísticas agregadas |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Ler missões, agenda, diário, finanças, conquistas, treino, dieta, chefões, fragmentos e ranking. |
| Componentes | @/components/layout/MainLayout; @/components/settings/SettingsHeader |
| Estilização | src/index.css + Tailwind; sem CSS de página importado. |
| Temas | Herda tokens do shell/primitivas; compatibilidade integral não verificada em renderização. |
| Responsividade | Classes md no arquivo; detalhes de largura/overflow no documento 07. |
| Problemas | Agrega múltiplas fontes; alguns contadores continuam em localStorage; rota sem cartão atual no hub. |
| Complexidade | Alta — avaliação qualitativa da quantidade de estados, integrações e apresentação; 127 linhas. |
| Dependências de estado | { useGame } — @/contexts/GameContext; { useAgenda } — @/hooks/useAgenda; { useJournal } — @/hooks/useJournal; { useFinances } — @/hooks/useFinances; { useAchievementsData } — @/hooks/useAchievementsData; { useBoss } — @/contexts/BossContext; { useStreakReward } — @/hooks/useStreakReward; { useGlobalRanking } — @/hooks/useGlobalRanking |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P31 — SupportSettings

| Campo | Descrição |
| --- | --- |
| Identificador | P31 |
| Nome | SupportSettings |
| Rota | /settings/support |
| Arquivo | `src/pages/settings/SupportSettings.tsx:1` |
| Finalidade | Central de ajuda |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Abrir FAQ, comunidade/central e compor e-mails de feedback, bug e sugestão; referências legais. |
| Componentes | @/components/layout/MainLayout; @/components/settings/SettingsHeader; @/components/settings/SettingsCard |
| Estilização | src/index.css + Tailwind; sem CSS de página importado. |
| Temas | Herda tokens do shell/primitivas; compatibilidade integral não verificada em renderização. |
| Responsividade | Sem breakpoint explícito neste arquivo; pode depender do layout/filhos. |
| Problemas | SettingsHub abre suporte externo diretamente; rota interna ainda existe e não é prova de tela morta. |
| Complexidade | Baixa — avaliação qualitativa da quantidade de estados, integrações e apresentação; 39 linhas. |
| Dependências de estado | Estado local/navegação e callbacks. |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P32 — Shop

| Campo | Descrição |
| --- | --- |
| Identificador | P32 |
| Nome | Shop |
| Rota | /shop |
| Arquivo | `src/pages/Shop.tsx:1` |
| Finalidade | Loja e resgates com fragmentos |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Carregar catálogo/resgates; bloquear por saldo/readiness; confirmar resgate; diferenciar consumíveis e físicos; mostrar sucesso/detalhes/resgatados. |
| Componentes | @/components/layout/MainLayout |
| Estilização | src/index.css + Tailwind; Framer Motion; sem CSS de página importado. |
| Temas | Parcial: herda tokens, mas há cores/paleta literais neste arquivo; dependências podem acrescentar exceções. |
| Responsividade | Sem breakpoint explícito neste arquivo; pode depender do layout/filhos. |
| Problemas | accent gold/blue do item governa classes; modais próprios e paleta escura fixa; preservar locks e atualização de saldo. |
| Complexidade | Alta — avaliação qualitativa da quantidade de estados, integrações e apresentação; 479 linhas. |
| Dependências de estado | { useStreakReward } — @/hooks/useStreakReward; { useShop, ShopItem } — @/hooks/useShop |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P33 — Skills

| Campo | Descrição |
| --- | --- |
| Identificador | P33 |
| Nome | Skills |
| Rota | /skills |
| Arquivo | `src/pages/Skills.tsx:1` |
| Finalidade | Áreas e habilidades |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Ver radar e XP; abrir ajuda e área; adicionar habilidade com ícone; excluir habilidade; listar progresso. |
| Componentes | @/components/layout/MainLayout; @/components/dashboard/SkillsRadar; @/components/skills/AddSkillDialog; @/components/ui/dialog |
| Estilização | src/index.css + Tailwind; inclui style inline; Framer Motion; sem CSS de página importado. |
| Temas | Parcial: herda tokens, mas há cores/paleta literais neste arquivo; dependências podem acrescentar exceções. |
| Responsividade | Classes md, sm no arquivo; detalhes de largura/overflow no documento 07. |
| Problemas | Paletas por área e cores próprias diferem dos tokens de atributo; exclusão pode ocorrer diretamente pelo callback. |
| Complexidade | Média — avaliação qualitativa da quantidade de estados, integrações e apresentação; 347 linhas. |
| Dependências de estado | { useGame } — @/contexts/GameContext |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P34 — Terms

| Campo | Descrição |
| --- | --- |
| Identificador | P34 |
| Nome | Terms |
| Rota | /terms |
| Arquivo | `src/pages/Terms.tsx:1` |
| Finalidade | Termos públicos |
| Acesso | Público no roteador; componentes internos podem consultar sessão. |
| Layout | Tela própria, sem MainLayout |
| Funcionalidades | Ler condições e navegar para início/privacidade. |
| Componentes | Elementos HTML e componentes locais; ver anexo funcional. |
| Estilização | src/index.css + Tailwind; sem CSS de página importado. |
| Temas | Parcial: herda tokens, mas há cores/paleta literais neste arquivo; dependências podem acrescentar exceções. |
| Responsividade | Classes sm no arquivo; detalhes de largura/overflow no documento 07. |
| Problemas | Paleta fixa escura; identidade separada das telas internas. |
| Complexidade | Baixa — avaliação qualitativa da quantidade de estados, integrações e apresentação; 90 linhas. |
| Dependências de estado | Estado local/navegação e callbacks. |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P35 — Training

| Campo | Descrição |
| --- | --- |
| Identificador | P35 |
| Nome | Training |
| Rota | /training |
| Arquivo | `src/pages/Training.tsx:1` |
| Finalidade | Plano de treino |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Configurar dados, dias e horário; salvar plano; consultar exercícios por dia; navegar para treino; confirmar exclusão do plano. |
| Componentes | @/components/layout/MainLayout; @/components/ui/button; @/components/training/TrainingPlanDialog; @/components/ui/alert-dialog |
| Estilização | src/index.css + Tailwind; Framer Motion; sem CSS de página importado. |
| Temas | Parcial: herda tokens, mas há cores/paleta literais neste arquivo; dependências podem acrescentar exceções. |
| Responsividade | Classes md no arquivo; detalhes de largura/overflow no documento 07. |
| Problemas | Dados de perfil também editáveis no diálogo; exclusão alcança entidades relacionadas no hook. |
| Complexidade | Média — avaliação qualitativa da quantidade de estados, integrações e apresentação; 297 linhas. |
| Dependências de estado | { useGame } — @/contexts/GameContext; { toast } — @/hooks/use-toast; { useTraining, MUSCLES } — @/lib/workoutStorage |
| Validação visual | Não realizada; código analisado, sem screenshot. |
### P36 — TrainingDay

| Campo | Descrição |
| --- | --- |
| Identificador | P36 |
| Nome | TrainingDay |
| Rota | /training/:day |
| Arquivo | `src/pages/TrainingDay.tsx:1` |
| Finalidade | Execução e histórico do treino diário |
| Acesso | Autenticação e verificação de assinatura via ProtectedRoute; em erro de verificação permite passagem. |
| Layout | MainLayout |
| Funcionalidades | Resolver day; selecionar músculos; CRUD de exercícios/séries/reps/peso; iniciar/parar; registrar duração, conclusão/encerramento antecipado; consultar histórico e resumo. |
| Componentes | @/components/layout/MainLayout; @/components/ui/button; @/components/training/MuscleSelectorDialog; @/components/training/AddExerciseDialog; @/components/training/ExerciseCard; @/components/training/MuscleIcon; @/components/training/WorkoutResultDialog |
| Estilização | src/index.css + Tailwind; Framer Motion; sem CSS de página importado. |
| Temas | Parcial: herda tokens, mas há cores/paleta literais neste arquivo; dependências podem acrescentar exceções. |
| Responsividade | Classes md, sm no arquivo; detalhes de largura/overflow no documento 07. |
| Problemas | 779 linhas com estado, temporização, persistência e apresentação; resultado customizado não usa o Dialog compartilhado. |
| Complexidade | Alta — avaliação qualitativa da quantidade de estados, integrações e apresentação; 779 linhas. |
| Dependências de estado | {   useTraining,   DayWorkout,   Exercise,   MuscleId,   MUSCLES,   WorkoutLogDetails,   WorkoutHistoryLog,   WorkoutStatus, } — @/lib/workoutStorage |
| Validação visual | Não realizada; código analisado, sem screenshot. |

## Órfãs, duplicações e acessibilidade por URL

- **Evidência:** todos os 36 arquivos de páginas têm caminho de consumo em App/Index. Dashboard não é órfão: `Index.tsx:4` importa e renderiza o componente. Não foi encontrada duplicação literal de path em App.
- **Evidência:** `/settings/data` é um alias que redireciona com replace; não é página independente. `/profile` e `/settings/profile` têm sobreposição de edição de foto, mas telas e responsabilidades diferentes.
- **Evidência:** GameplaySettings, StatisticsSettings, FragmentsSettings e SupportSettings têm rota registrada, porém não possuem cartão correspondente no SettingsHub atual (`src/pages/settings/SettingsHub.tsx:87`). Ausência no hub não prova inacessibilidade: URLs diretas continuam resolvendo.
- **Evidência:** `/onboarding-preview` é público sem condicional de ambiente em `src/App.tsx:69`. A descrição dev-only/sem persistência é comentário, não isolamento: o wizard contém gravações autenticadas.
- **Hipótese a verificar:** alcançabilidade de módulos para assinatura inativa, IDs removidos e parâmetros inválidos em execução. A existência da rota não comprova acesso real, dados ou autorização.
- **Evidência:** subinterfaces de missões por área, classes/etapas do onboarding, bestiário, histórico de treino e detalhes da loja usam estado, sem URL própria. Não sobrevivem necessariamente a reload/back do navegador.
