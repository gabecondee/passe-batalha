# Auditoria Supabase — 02/12/2026

> Atualização: a seção 20 registra a coleta remota pelo MCP somente leitura,
> as divergências comprovadas e as limitações atuais. As seções anteriores são
> o diagnóstico preliminar preservado e não representam mais ausência de acesso.

**Estado: investigação local concluída; reconciliação remota pendente de acesso.**
Não foram consultados o schema real ou o histórico oficial. Nenhuma afirmação de aplicação, pendência ou equivalência remota é comprovada por este relatório. Não houve execução de SQL, modificação remota, reorganização ou renomeação de arquivos. Branch preservada: codex/higienizacao-estrutural.

## 1. Diagnóstico geral

O repositório não demonstra uma instalação reprodutível: estruturas fundamentais estão em SQLs avulsos, existem definições sobrepostas e identificadores repetidos. Datas e commits não comprovam execução. A auditoria anterior e docs/higienizacao-2026-12-02.md permanecem referências; a tipagem já apresenta 403 diagnósticos.

## 2. Ambientes identificados

supabase/config.toml identifica o projeto rxkppgpujtxluqyygbvk, consistente com os identificadores locais examinados na auditoria anterior. Essa vinculação não comprova qual ambiente está publicado. Há referências documentais a produção e desenvolvimento em docs/hostinger-spa-deploy.md e docs/image-optimization-rollout.md; não há inventário confirmado de homologação. A versão real do PostgreSQL não foi obtida. Nenhum valor de credencial foi reproduzido.

## 3. Ferramentas disponíveis

### Verificação na retomada da reconciliação remota

#### Atualização após conexão da integração Supabase

Verificação posterior: `codex mcp get supabase-auditoria` confirmou servidor
habilitado, transporte HTTP e URL restrita a `project_ref=rxkppgpujtxluqyygbvk`
com `read_only=true`, sem headers estáticos configurados. Essa é evidência da
configuração local solicitada. Contudo, o catálogo de ferramentas desta conversa
ainda expõe apenas a integração Supabase anterior; não há ferramentas identificadas
como pertencentes ao servidor `supabase-auditoria`. Não foi feita nova consulta
remota pela integração antiga. A validação da sessão SQL do novo servidor permanece
pendente até suas ferramentas estarem disponíveis nesta conversa ou em uma nova.

A integração ficou disponível e o proprietário confirmou que o banco é de
produção. A consulta de identidade retornou projeto `rxkppgpujtxluqyygbvk`, nome
`pase-batalha`, região `sa-east-1`, estado `ACTIVE_HEALTHY`, PostgreSQL engine 17
e versão de distribuição `17.6.1.155`. Uma única consulta SQL de configurações
retornou `server_version=17.6`, `current_user=postgres`,
`transaction_read_only=off` e `default_transaction_read_only=off`.

Esses resultados não comprovam uma conexão protegida por somente leitura. A
integração também expõe ferramentas de escrita; sua disponibilidade, isoladamente,
não demonstra quais operações seriam aceitas. Não foi tentada nenhuma escrita
para testar permissões. Conforme a condição de interrupção do proprietário,
a coleta remota foi interrompida antes de inventariar schema ou migrations.

Próxima ação necessária: disponibilizar conexão com modo somente leitura
verificável, preferencialmente com papel restrito, e repetir a checagem inicial.
Não basta o agente limitar voluntariamente suas consultas para afirmar que a
conexão está tecnicamente configurada como somente leitura. Não foram lidos
registros de aplicação nem executadas funções da aplicação. O inventário remoto,
o histórico e a estratégia definitiva continuam pendentes. Os parágrafos abaixo
registram a indisponibilidade anterior, já superada pela conexão da integração.

O proprietário informou ter configurado um MCP Supabase somente leitura e restrito
ao projeto. Na retomada, a descoberta das ferramentas expostas nesta sessão não
retornou ferramentas Supabase. Portanto, não foi possível confirmar a identidade
do projeto conectado, a configuração somente leitura ou a versão PostgreSQL.
O identificador no config.toml continua sendo apenas evidência local.

Conforme a condição de interrupção solicitada, nenhuma investigação remota foi
iniciada. Não foram consultados registros privados, catálogos ou histórico oficial.
As seções pendentes e a recomendação provisória permanecem sem confirmação remota.
Para prosseguir, é necessário que o servidor MCP disponibilize suas ferramentas
nesta sessão; não é necessário fornecer credenciais pelo chat. Esta verificação
não comprova erro na configuração do servidor, apenas sua indisponibilidade para
o agente nesta sessão.

Git, Node.js, npm e scripts locais estão disponíveis. Supabase CLI, Docker, psql e pg_dump não foram encontrados no PATH. Não existe conector SQL administrativo disponível. A credencial de Storage usada por procedimentos locais não equivale a acesso SQL somente leitura aos catálogos. Não foram executados comandos de sincronização, db pull, db push, reset ou migration repair.

Proposta para a próxima coleta: cliente PostgreSQL/pg_dump em instalação isolada, sem alterar package.json, ou acesso pelo SQL Editor administrado pelo proprietário. Antes de instalar, confirmar sistema, versão PostgreSQL e política de acesso. Docker com a stack local oficial será necessário para validar Auth/Storage; PGlite isolado não demonstra equivalência da plataforma.

## 4. Inventário remoto

Não obtido. Permanecem desconhecidos schemas, colunas/defaults, constraints, índices, sequences, views/materialized views, funções/RPCs, triggers, extensões, enums, RLS, grants, roles relevantes, publicações Realtime, buckets/políticas Storage, personalizações Auth, cron e webhooks. Não confundir ausência de evidência local com ausência no servidor.

Coleta futura deve distinguir objetos customizados de auth/storage/realtime e extensões provisionadas pela plataforma. Incluir funções/triggers customizados nesses schemas sem tentar recriar os internos. Definições de funções, defaults, comentários e jobs podem conter segredos: revisar e redigir antes de salvar qualquer exportação no repositório. Não coletar linhas de usuários, tokens, histórico de atividades ou arquivos do Storage.

## 5. Histórico oficial

supabase_migrations.schema_migrations não foi consultada. Todos os 14 arquivos locais têm status remoto **desconhecido**. Não existe evidência suficiente para classificar qualquer um como comprovadamente pendente ou aplicado. A consulta futura deve ser somente leitura e conferir primeiro a existência da relação e suas colunas; depois obter identificadores e nomes, revisando conteúdo sensível antes de exportar statements.

## 6. Comparação local/remoto

Indisponível até a coleta. Prefixos locais repetidos: 20260806 (4), 20261013 (2), 20261015 (3). A migration inicial tem identificador de fevereiro e entrada no Git em julho: nenhuma dessas datas comprova aplicação. A criação de cakto_subscriptions não foi encontrada nos SQLs locais; sua existência remota não foi confirmada.

## 7. Inventário e classificação dos SQLs

Total: **55 arquivos**, sendo 14 migrations, 26 SQLs de raiz e 15 em diagnostics, incluindo um reparo local não rastreado já preexistente. Classificação baseada no corpo local, sem execução. Objetos abaixo são um índice de leitura, não um parser SQL completo; SQL dinâmico, chamadas de funções e DO exigem revisão integral. A coluna de destrutividade detecta operações diretas selecionadas, não garante ausência de efeitos indiretos. Presença estrutural e registro oficial: **desconhecidos para todas as linhas**. Os caminhos propostos não foram criados.

| Nome atual / identificador no nome | Classificação local | Objetos detectados | Dependências explícitas | Operação destrutiva | Destino proposto |
| --- | --- | --- | --- | --- | --- |
| `supabase/legacy/schemas/achievements_fix.sql` | Schema/correção histórica; aplicação desconhecida | altera public.user_achievements | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/legacy/schemas/achievements_fix.sql` |
| `supabase/legacy/schemas/achievements_schema.sql` | Schema/correção histórica; aplicação desconhecida | table public.user_stats, table public.user_achievements, altera public.user_stats, altera public.user_achievements | auth.users | Não detectado pelo rastreio; não significa seguro | `supabase/legacy/schemas/achievements_schema.sql` |
| `supabase/legacy/schemas/agenda_categories_schema.sql` | Schema/correção histórica; aplicação desconhecida | table public.agenda_categories, altera public.agenda_categories | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/legacy/schemas/agenda_categories_schema.sql` |
| `supabase/legacy/schemas/agenda_schema.sql` | Schema/correção histórica; aplicação desconhecida | table public.agenda_events, altera public.agenda_events | auth.users | Não detectado pelo rastreio; não significa seguro | `supabase/legacy/schemas/agenda_schema.sql` |
| `supabase/legacy/schemas/bosses_schema.sql` | Schema/correção histórica; aplicação desconhecida | table public.custom_bosses, table public.boss_battles, altera public.custom_bosses, altera public.boss_battles | auth.users | Não detectado pelo rastreio; não significa seguro | `supabase/legacy/schemas/bosses_schema.sql` |
| `supabase/legacy/schemas/create_delete_account_rpc.sql` | Schema/correção histórica; aplicação desconhecida | function delete_user_account | Ver corpo e dependências abaixo | Sim; requer revisão | `supabase/legacy/schemas/create_delete_account_rpc.sql` |
| `supabase/legacy/schemas/delete_account_schema.sql` | Schema/correção histórica; aplicação desconhecida | function delete_user_account | Ver corpo e dependências abaixo | Sim; requer revisão | `supabase/legacy/schemas/delete_account_schema.sql` |
| `supabase/diagnostics/all_users_xp_reconciliation.sql` | Diagnóstico estático; revisar antes de executar |  | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/diagnostics/all_users_xp_reconciliation.sql` |
| `supabase/diagnostics/boss_report_20261015.sql` | Diagnóstico estático; revisar antes de executar |  | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/diagnostics/boss_report_20261015.sql` |
| `supabase/diagnostics/find_possible_xp_resets.sql` | Diagnóstico estático; revisar antes de executar |  | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/diagnostics/find_possible_xp_resets.sql` |
| `supabase/maintenance/lourenco_restore_battle_20261201.sql` | Recuperação/manutenção; não executar |  | Ver corpo e dependências abaixo | Sim; requer revisão | `supabase/maintenance/lourenco_restore_battle_20261201.sql` |
| `supabase/maintenance/martim_recovery_preview.sql` | Recuperação/manutenção; não executar |  | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/maintenance/martim_recovery_preview.sql` |
| `supabase/maintenance/martim_restore_10000.sql` | Recuperação/manutenção; não executar |  | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/maintenance/martim_restore_10000.sql` |
| `supabase/maintenance/martim_restore_10256.sql` | Recuperação/manutenção; não executar |  | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/maintenance/martim_restore_10256.sql` |
| `supabase/diagnostics/martim_xp_audit.sql` | Diagnóstico estático; revisar antes de executar |  | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/diagnostics/martim_xp_audit.sql` |
| `supabase/diagnostics/storage_egress_logs.sql` | Diagnóstico estático; revisar antes de executar |  | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/diagnostics/storage_egress_logs.sql` |
| `supabase/diagnostics/storage_image_baseline.sql` | Diagnóstico estático; revisar antes de executar |  | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/diagnostics/storage_image_baseline.sql` |
| `supabase/diagnostics/storage_image_migration_inventory.sql` | Diagnóstico estático; revisar antes de executar |  | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/diagnostics/storage_image_migration_inventory.sql` |
| `supabase/diagnostics/user_xp_audit.sql` | Diagnóstico estático; revisar antes de executar |  | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/diagnostics/user_xp_audit.sql` |
| `supabase/diagnostics/user_xp_ledger.sql` | Diagnóstico estático; revisar antes de executar |  | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/diagnostics/user_xp_ledger.sql` |
| `supabase/diagnostics/xp_before_after_readonly.sql` | Diagnóstico estático; revisar antes de executar |  | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/diagnostics/xp_before_after_readonly.sql` |
| `supabase/diagnostics/xp_installation_check.sql` | Diagnóstico estático; revisar antes de executar |  | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/diagnostics/xp_installation_check.sql` |
| `supabase/legacy/schemas/diet_schema.sql` | Schema/correção histórica; aplicação desconhecida | table public.diet_plans, table public.meals, table public.foods, altera public.diet_plans, altera public.meals, altera public.foods | auth.users, public.meals | Não detectado pelo rastreio; não significa seguro | `supabase/legacy/schemas/diet_schema.sql` |
| `supabase/legacy/schemas/economy_schema.sql` | Schema/correção histórica; aplicação desconhecida | table public.user_economy, function public.handle_new_user, altera public.user_economy | auth.users | Não detectado pelo rastreio; não significa seguro | `supabase/legacy/schemas/economy_schema.sql` |
| `supabase/legacy/schemas/finances_schema.sql` | Schema/correção histórica; aplicação desconhecida | table public.transactions, altera public.transactions | auth.users | Não detectado pelo rastreio; não significa seguro | `supabase/legacy/schemas/finances_schema.sql` |
| `supabase/legacy/schemas/fix_bosses.sql` | Schema/correção histórica; aplicação desconhecida | table public.custom_bosses, altera public.custom_bosses | auth.users | Sim; requer revisão | `supabase/legacy/schemas/fix_bosses.sql` |
| `supabase/legacy/schemas/fix_bosses_v2.sql` | Schema/correção histórica; aplicação desconhecida | table public.custom_bosses, altera public.custom_bosses | auth.users | Sim; requer revisão | `supabase/legacy/schemas/fix_bosses_v2.sql` |
| `supabase/legacy/schemas/fix_cascade_schema.sql` | Schema/correção histórica; aplicação desconhecida |  | auth.users | Não detectado pelo rastreio; não significa seguro | `supabase/legacy/schemas/fix_cascade_schema.sql` |
| `supabase/legacy/schemas/fix_onboarding_levels.sql` | Schema/correção histórica; aplicação desconhecida | altera public.profiles, altera public.missions | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/legacy/schemas/fix_onboarding_levels.sql` |
| `supabase/legacy/schemas/fix_profiles_rls.sql` | Schema/correção histórica; aplicação desconhecida | altera public.profiles | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/legacy/schemas/fix_profiles_rls.sql` |
| `supabase/legacy/schemas/journal_schema.sql` | Schema/correção histórica; aplicação desconhecida | table public.journal_entries, altera public.journal_entries | auth.users | Não detectado pelo rastreio; não significa seguro | `supabase/legacy/schemas/journal_schema.sql` |
| `supabase/legacy/schemas/master_fix.sql` | Schema/correção histórica; aplicação desconhecida | altera public.profiles, altera public.user_achievements | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/legacy/schemas/master_fix.sql` |
| `supabase/migrations/20260225122829_76db98de-dceb-4fe1-97c7-66c6e63a2fb9.sql` | Migration local; registro remoto desconhecido | table public.achievements, table public.user_achievements, table public.user_streaks, altera public.achievements, altera public.user_achievements, altera public.user_streaks | public.achievements | Não detectado pelo rastreio; não significa seguro | `supabase/migrations/20260225122829_76db98de-dceb-4fe1-97c7-66c6e63a2fb9.sql` |
| `supabase/migrations/20260806_agenda_categories_schema.sql` | Migration local; registro remoto desconhecido | table public.agenda_categories, altera public.agenda_categories | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/migrations/20260806_agenda_categories_schema.sql` |
| `supabase/migrations/20260806_profile_bio_fields.sql` | Migration local; registro remoto desconhecido | altera public.profiles | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/migrations/20260806_profile_bio_fields.sql` |
| `supabase/migrations/20260806_profile_gender_field.sql` | Migration local; registro remoto desconhecido | altera public.profiles | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/migrations/20260806_profile_gender_field.sql` |
| `supabase/migrations/20260806_user_day_muscles.sql` | Migration local; registro remoto desconhecido | table public.user_day_muscles, altera public.user_day_muscles | auth.users | Não detectado pelo rastreio; não significa seguro | `supabase/migrations/20260806_user_day_muscles.sql` |
| `supabase/migrations/20260808_shop_items.sql` | Migration local; registro remoto desconhecido | table public.shop_items, table public.user_redemptions, altera public.shop_items, altera public.user_redemptions | auth.users, public.shop_items | Não detectado pelo rastreio; não significa seguro | `supabase/migrations/20260808_shop_items.sql` |
| `supabase/migrations/20260810_bosses_redesign.sql` | Migration local; registro remoto desconhecido | table public.custom_bosses, altera public.custom_bosses | auth.users | Não detectado pelo rastreio; não significa seguro | `supabase/migrations/20260810_bosses_redesign.sql` |
| `supabase/migrations/20260818_add_password_set.sql` | Migration local; registro remoto desconhecido | altera public.profiles | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/migrations/20260818_add_password_set.sql` |
| `supabase/migrations/20260923_add_google_calendar_fields.sql` | Migration local; registro remoto desconhecido | altera public.agenda_events | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/migrations/20260923_add_google_calendar_fields.sql` |
| `supabase/migrations/20261013_google_calendar_connections.sql` | Migration local; registro remoto desconhecido | table public.google_calendar_connections, table public.google_calendar_oauth_states, altera public.google_calendar_connections, altera public.google_calendar_oauth_states | auth.users | Não detectado pelo rastreio; não significa seguro | `supabase/migrations/20261013_google_calendar_connections.sql` |
| `supabase/migrations/20261013_protect_recorded_boss_days.sql` | Migration local; registro remoto desconhecido | function public.protect_recorded_boss_days, trigger protect_recorded_boss_days | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/migrations/20261013_protect_recorded_boss_days.sql` |
| `supabase/migrations/20261015_allow_owner_boss_corrections.sql` | Migration local; registro remoto desconhecido | function public.protect_recorded_boss_days, trigger protect_recorded_boss_days | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/migrations/20261015_allow_owner_boss_corrections.sql` |
| `supabase/migrations/20261015_atomic_xp_ledger.sql` | Migration local; registro remoto desconhecido | table public.xp_events, table public.achievement_xp_rules, function public.record_xp_event, function public.protect_xp_balances, trigger protect_xp_balances, function public.credit_mission_xp, trigger credit_mission_xp, function public.credit_achievement_xp, trigger credit_achievement_xp, function public.credit_workout_xp, trigger credit_workout_xp, function public.settle_boss_xp, trigger settle_boss_xp, altera public.xp_events, altera public.achievement_xp_rules | auth.users | Não detectado pelo rastreio; não significa seguro | `supabase/migrations/20261015_atomic_xp_ledger.sql` |
| `supabase/migrations/20261015_xp_read_consistency.sql` | Migration local; registro remoto desconhecido | view public.global_ranking, function public.protect_completed_workout, trigger protect_completed_workout, function public.xp_control_status | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/migrations/20261015_xp_read_consistency.sql` |
| `supabase/legacy/schemas/missions_schema.sql` | Schema/correção histórica; aplicação desconhecida | table public.missions, altera public.missions | auth.users | Não detectado pelo rastreio; não significa seguro | `supabase/legacy/schemas/missions_schema.sql` |
| `supabase/legacy/schemas/onboarding_schema.sql` | Schema/correção histórica; aplicação desconhecida | table public.user_attributes, altera public.profiles, altera public.user_attributes | auth.users | Não detectado pelo rastreio; não significa seguro | `supabase/legacy/schemas/onboarding_schema.sql` |
| `supabase/legacy/schemas/progression_schema.sql` | Schema/correção histórica; aplicação desconhecida | altera public.profiles | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/legacy/schemas/progression_schema.sql` |
| `supabase/legacy/schemas/ranking_schema.sql` | Schema/correção histórica; aplicação desconhecida | view public.global_ranking | Ver corpo e dependências abaixo | Não detectado pelo rastreio; não significa seguro | `supabase/legacy/schemas/ranking_schema.sql` |
| `supabase/legacy/schemas/schema.sql` | Schema/correção histórica; aplicação desconhecida | table public.profiles, table public.user_economy, table public.user_attributes, table public.custom_bosses, table public.boss_battles, table public.shop_items, table public.user_redemptions, altera public.profiles, altera public.user_economy, altera public.user_attributes, altera public.custom_bosses, altera public.boss_battles, altera public.shop_items, altera public.user_redemptions | auth.users, public.shop_items | Não detectado pelo rastreio; não significa seguro | `supabase/legacy/schemas/schema.sql` |
| `supabase/legacy/schemas/skills_schema.sql` | Schema/correção histórica; aplicação desconhecida | table public.skills, altera public.skills | auth.users | Não detectado pelo rastreio; não significa seguro | `supabase/legacy/schemas/skills_schema.sql` |
| `supabase/legacy/schemas/stripe_schema.sql` | Schema/correção histórica; aplicação desconhecida | table public.subscriptions, altera public.subscriptions | auth.users | Não detectado pelo rastreio; não significa seguro | `supabase/legacy/schemas/stripe_schema.sql` |
| `supabase/legacy/schemas/training_schema.sql` | Schema/correção histórica; aplicação desconhecida | table public.training_plans, table public.exercises, table public.workout_logs, altera public.training_plans, altera public.exercises, altera public.workout_logs | auth.users | Não detectado pelo rastreio; não significa seguro | `supabase/legacy/schemas/training_schema.sql` |
| `supabase/legacy/schemas/user_schama.sql` | Schema/correção histórica; aplicação desconhecida | table public.profiles, function public.handle_new_user, trigger on_auth_user_created, altera public.profiles | auth.users | Não detectado pelo rastreio; não significa seguro | `supabase/legacy/schemas/user_schama.sql` |

## 8. Dependências e sobreposições

- profiles precisa existir antes de profile_bio_fields, profile_gender_field e add_password_set. Sua criação está em schema.sql e user_schama.sql, com contratos distintos.
- agenda_events deve preceder add_google_calendar_fields; agenda_schema.sql está fora das migrations.
- atomic_xp_ledger bloqueia e instala triggers em profiles, missions, user_achievements, workout_logs e boss_battles; depende também dos campos de XP e das regras de chefões. Não é script para reaplicação indiscriminada.
- xp_read_consistency exige explicitamente atomic_xp_ledger e protege treinos confirmados; a view global_ranking é adaptada apenas se já existir.
- allow_owner_boss_corrections substitui protect_recorded_boss_days e pode instalá-la sem a versão anterior. Aplicar a versão antiga depois regride a exceção administrativa. Ambas dependem de boss_battles.
- agenda_categories_schema.sql na raiz e sua migration são idênticos por hash na auditoria anterior. Duplicação não autoriza excluir histórico.
- custom_bosses tem definições em schema.sql, bosses_schema.sql, fix_bosses.sql, fix_bosses_v2.sql e bosses_redesign. Os dois fix contêm DROP TABLE.
- handle_new_user é redefinida em user_schama.sql e economy_schema.sql: a segunda acrescenta economia e altera os fallbacks do perfil. Identificar a versão remota e o trigger efetivamente associado.
- delete_user_account tem duas definições; create_delete_account_rpc.sql fixa search_path, delete_account_schema.sql não. Verificar função remota, grants e cascatas antes de recomendar qualquer versão.
- user_achievements tem variantes com FK/catálogo e campos adicionados por achievements_fix/master_fix; CREATE IF NOT EXISTS não concilia diferenças de estruturas já existentes.

## 9. Consumo da aplicação e divergências a verificar

- Autenticação: AuthContext, services/auth e onboarding usam Supabase Auth. Verificar trigger de criação de perfil e economia, redirects e configurações externas Auth.
- Contextos Game/Boss e hooks consomem profiles, user_attributes, skills, custom_bosses, boss_battles, user_stats e user_achievements.
- Agenda usa agenda_events, agenda_categories, treinos e Google Calendar. Persistência de treino usa training_plans, exercises, workout_logs e user_day_muscles.
- Finanças: transactions; alimentação: diet_plans, meals, foods; diário: journal_entries; loja: shop_items, user_redemptions; economia: user_economy; missões: missions.
- Leitura/insert/update/delete variam por módulo: ver hooks/useAgenda.ts, useFinances.ts, useMeals.ts, useJournal.ts, useShop.ts, services/missionPersistence.ts e lib/workoutStorage.ts. Não presumir que SELECT bem-sucedido comprova permissão de escrita.
- useXpBalance chama xp_control_status; AccountSettings contém chamada delete_user_account em callback atualmente sem uso. Conferir grants e RLS, sem executar essas RPCs para inventariar estrutura.
- useGlobalRanking consulta profiles e user_economy; a view global_ranking também atende código/diagnósticos legados. Sua falta de consumo direto não autoriza exclusão.
- cakto_subscriptions é consultada pelo fluxo ativo. stripe-webhook escreve subscriptions; Paywall está fora das rotas e chama create-checkout-session ausente localmente. Não remover Stripe ou unificar contratos sem identificar consumidores externos.
- Storage: avatars e boss-portraits; preservar URLs públicas antigas e originais. Estrutura dos buckets e políticas remotas não foi verificada.
- Edge Functions: generate-avatar, generate-boss, estimate-nutrition, google-calendar e stripe-webhook. Google usa tabelas privadas de conexão e estado OAuth; verificar ciphertext, isolamento por usuário, permissões e política de acesso sem exportar tokens.
- Nenhuma assinatura channel/postgres_changes foi identificada no rastreio local efetuado. Publicações, slots e consumidores externos Realtime permanecem desconhecidos.

## 10. Tipagem TypeScript

src/integrations/supabase/types.ts representa apenas parte das tabelas e RPCs usadas, inclusive não descreve integralmente notified e tabelas de vários módulos. Há 403 diagnósticos preexistentes; nem todos decorrem do schema. Gerar tipos somente após escolher um ambiente e confirmar sua correspondência com o código; não usar regeneração para mascarar schema ausente. Nenhuma correção foi feita.

## 11. Estratégias comparadas

| Critério | A: reconstruir histórico | B: baseline do estado real |
| --- | --- | --- |
| Benefício | Preserva correspondência quando há evidências completas | Evita inventar a cronologia manual |
| Limitação | Histórico incompleto pode ser irrecuperável | Exige inventário remoto completo e separação de dados de referência |
| Complexidade | Alta: recuperar SQLs ausentes e reconciliar dependências/IDs por ambiente | Alta na captura e validação; menor nas evoluções futuras |
| Risco | Reaplicar correções, recriar tabelas, regredir funções | Omitir grants, RLS, funções, jobs ou configuração externa |
| Ambientes existentes | Conferir cada identificador com histórico e efeitos reais | Não reaplicar baseline; plano específico de adoção por ambiente |
| Reprodução | Somente comprovada por execução integral isolada | Somente comprovada por criação isolada e comparação estrutural |
| Recuperação | Backup e reversão dos arquivos; restaurar ambiente descartável | Preservar exportação/histórico e testar restauração isolada |
| Manutenção | Boa se sequência recuperada sem suposições | Boa com ponto inicial verificado e migrations incrementais |

## 12. Recomendação provisória

Preferir **B**, condicionada ao inventário remoto e à demonstração isolada de equivalência. Preservar os SQLs anteriores como evidência e recuperar o histórico que for comprovável, sem criar timestamps históricos artificiais. Não implementar baseline nem decidir adoção em ambientes existentes antes de verificar schema e histórico. Se a coleta revelar histórico completo e coerente, reavaliar A. A recomendação não equivale a autorização de squash, repair ou alteração da tabela de controle.

## 13. Estrutura proposta

supabase/config.toml; README.md operacional curto; migrations/ para evolução executável; functions/ preservada; diagnostics/ para consultas de leitura; maintenance/ para reparos que podem escrever; legacy/ para SQLs históricos sem execução automática. Nenhum diretório foi reorganizado nesta fase.

## 14. Mapa de alterações propostas

Os destinos individuais constam no inventário. Nenhuma migration recebe novo nome nesta proposta inicial. SQLs de raiz são candidatos a legacy, somente depois de identificar quais devem compor a futura baseline. Consultas DO ou que criem objetos temporários exigem revisão antes de permanecer em diagnostics. Em movimentações futuras atualizar scripts/diagnostics/test-xp-ledger.mjs, scripts/diagnostics/test-boss-trigger.mjs, o teste local de recuperação, docs e procedimentos que leem caminhos SQL literalmente. Repetir busca por nome completo em scripts e documentos antes de cada movimentação.

Futuras migrations: YYYYMMDDHHMMSS_descricao_em_snake_case.sql, identificador único, criado pelo mecanismo oficial. Nomes existentes dependem de análise por ambiente, não de ordenação alfabética isolada.

## 15. Plano incremental

1. Obter acesso e identificar inequivocamente produção/desenvolvimento/homologação.
2. Coletar catálogos e histórico somente leitura; revisar informação sensível antes de versionar.
3. Completar inventário por objeto e por SQL, marcando registrado/aplicado manualmente/divergente/pendente apenas com evidência.
4. Submeter estratégia e mapa definitivo à aprovação.
5. Após aprovação, preparar baseline ou histórico em branch, com SQLs legados preservados.
6. Validar em stack descartável, revisar diff estrutural e obter aprovação específica para qualquer plano de adoção dos ambientes existentes.

## 16. Backup e recuperação

Planejar backup verificável de schema e dados por ambiente com ferramenta compatível; dados privados e arquivos Storage ficam em armazenamento privado, não no Git. Registrar identidade do projeto, versão, horário, checksum, escopo e resultado de restauração isolada. Incluir arquivos Storage, referências, secrets/configurações externas e políticas de retenção separadamente. Backups locais existentes não comprovam cobertura completa do banco. Uma exportação de schema não restaura dados, arquivos ou credenciais. Não houve backup remoto nesta etapa.

## 17. Plano de validação

Provisionar stack Supabase descartável na versão compatível, sem credenciais/URLs de produção. Conferir identidade antes de qualquer comando de escrita. Executar a sequência proposta do zero e uma migration incremental fictícia apenas nesse ambiente. Comparar catálogos normalizados de objetos customizados: colunas/defaults, PK/FK/constraints, índices/sequences, views, funções, triggers, extensões/enums, RLS, grants, buckets/políticas e personalizações. Testar acesso com anon e usuários sintéticos diferentes, além do papel administrativo. Conferir XP, idempotência, batalhas, agenda, permissões e isolamento; rodar testes existentes e complementar apenas lacunas relevantes. Identificar seeds de regras de XP/conquistas, chefões de sistema, loja e categorias separadamente dos dados privados. Validar também Auth, Storage e Realtime na plataforma; PGlite isolado não cobre esses serviços. Registrar diferenças esperadas dos internos Supabase sem tentar replicá-los como objetos customizados. O banco **não foi demonstrado reproduzível**.

## 18. Riscos e limitações

Acesso remoto ausente; ambientes e PostgreSQL não confirmados; análise textual não é parser SQL completo; funções e jobs podem esconder credenciais; grants/RLS reais podem divergir de arquivos; scripts em diagnostics podem escrever; data de commit não comprova execução. Não foram executados SQLs históricos ou testes de reparação nesta etapa. Frontend, funções, dados e histórico permaneceram intactos.

## 19. Informações necessárias para continuar

- Confirmação dos projetos por ambiente e versão PostgreSQL.
- Canal administrativo seguro com leitura dos catálogos e schema_migrations, preferencialmente por role dedicada e sessão READ ONLY; sem poderes para executar reparos.
- Alternativamente, exportação estrutural e histórico fornecidos pelo administrador, sem dados privados e revisados para remover segredos em funções/jobs/defaults.
- Inventário sem valores secretos de configurações Auth/OAuth, Edge secrets, deploy, Storage, Realtime, cron e webhooks; dados de referência autorizados e evidências de SQLs manuais.

Não enviar senhas, tokens ou URLs com credenciais pelo chat. Configurar acesso fora do repositório ou fornecer arquivos estruturais sanitizados. Nenhuma instalação adicional foi executada.

Referência oficial para histórico e efeitos dos comandos: https://supabase.com/docs/guides/deployment/database-migrations . Comandos como db pull podem envolver atualização de histórico; não executá-los nesta fase. A reconciliação só poderá ser concluída após a coleta real.

## 20. Reconciliação remota efetivamente realizada — evidências atuais

Esta seção substitui as limitações de acesso das seções anteriores, preservadas como histórico da investigação. A coleta foi autorizada somente para metadados de produção. Usado exclusivamente o servidor **supabase-auditoria**, restrito a rxkppgpujtxluqyygbvk. URL retornada corresponde ao projeto; PostgreSQL **17.6**, papel **supabase_read_only_user**, transaction_read_only=on e default_transaction_read_only=on. Nenhuma escrita foi tentada, nenhuma RPC de negócio chamada e nenhum registro pessoal lido.

### Inventário observado

- **30 tabelas e 1 view em public; 265 colunas** inventariadas com tipos, nulabilidade e presença de default.
- Todas as 30 tabelas públicas têm RLS habilitado; FORCE ROW LEVEL SECURITY não está habilitado. A view global_ranking tem security_invoker=true.
- **11 funções públicas, 8 triggers customizados habilitados**, incluindo on_auth_user_created em auth.users.
- **72 constraints**, **43 índices públicos**, **85 políticas** em public/storage e **97 defaults** identificados por hash.
- Nenhuma sequence, materialized view ou enum público encontrado no recorte consultado.
- Schemas observados: auth, extensions, graphql, graphql_public, pgbouncer, public, realtime, storage, vault. Public contém os objetos de domínio. Auth, Storage, Realtime, extensões e demais schemas são gerenciados pela plataforma; customizações devem ser identificadas por dependência, não recriando seus internos.
- Extensões: plpgsql 1.0, pg_stat_statements 1.11, uuid-ossp 1.1, pgcrypto 1.3, supabase_vault 0.3.1.
- Publicação supabase_realtime existente, all_tables=false, sem tabelas retornadas em pg_publication_tables.
- Não foram encontradas cron.job, net.http_request_queue ou net._http_response. Isso não exclui agendamentos externos, webhooks de Edge Functions ou configurações fora do PostgreSQL.
- Storage: buckets avatars e boss-portraits, ambos públicos; file_size_limit e allowed_mime_types sem restrição específica no metadado retornado. Nenhum objeto de usuário foi listado.

### Histórico oficial

list_migrations retornou migrations=[]; pg_class/pg_namespace não encontrou supabase_migrations.schema_migrations e a consulta de colunas retornou vazio. Portanto, o histórico **não está disponível como tabela existente nesse projeto**, não apenas vazio de registros visíveis. Não é possível reconstruir a execução real dos 14 arquivos. Nenhuma migration pode ser rotulada comprovadamente pendente apenas por esse resultado. Objetos existentes demonstram estado, não autoria ou ordem de execução.

### Divergências confirmadas e correspondências

1. **cakto_products, cakto_subscriptions e cakto_webhook_events existem**, assim como subscriptions. As estruturas Cakto não têm definição nos 55 SQLs inventariados. Manter ambas integrações até identificar todos os consumidores externos; não migrar dados nem excluir Stripe nesta etapa.
2. **achievements e user_streaks não constam em public**, embora a primeira migration e os tipos locais os descrevam. Isso impede considerar a migration inicial uma representação atual; não prova que nunca foi executada.
3. user_achievements tem notified. Essa coluna existe em SQLs avulsos, mas falta na tipagem atual. Profiles, missões, exercícios e os demais módulos possuem evoluções além das definições iniciais: a tabela de colunas abaixo é a referência observada, não schema.sql isoladamente.
4. Corpos das seis funções de atomic_xp_ledger coincidem por MD5 após retirar espaços; protect_completed_workout e xp_control_status também coincidem com xp_read_consistency. Hash de corpo não valida assinatura, grants, triggers, catálogo de recompensas ou saldos; estes foram examinados separadamente quando possível, sem ler atividades.
5. protect_recorded_boss_days coincide com allow_owner_boss_corrections; difere da versão de 13/10. A versão antiga é substituída no estado atual da função, sem comprovar quando houve substituição.
6. handle_new_user e delete_user_account têm hashes de corpo distintos de todas as versões locais extraídas. Espaços foram normalizados, comentários não: diferença de hash exige revisão semântica, não comprova diferença de comportamento. Não exportei corpos potencialmente sensíveis.
7. handle_new_user é SECURITY DEFINER sem search_path fixado no metadado e tem EXECUTE efetivo para anon/authenticated. É função trigger; isso não significa que sua chamada como RPC seja válida. delete_user_account é SECURITY DEFINER, search_path=public, com EXECUTE para anon e authenticated; revisar corpo/autorização em etapa específica antes de qualquer mudança.
8. Funções internas de crédito/settlement e record_xp_event não têm EXECUTE para anon/authenticated. xp_control_status permite authenticated e nega anon. Os triggers de XP e proteção estão habilitados.
9. Grants de tabela são amplos inclusive para anon em diversos objetos; RLS continua sendo uma camada indispensável. Grants não comprovam acesso às linhas nem escrita em uma view. Não foram feitos testes de acesso com usuários reais ou operações de escrita. Policies abaixo devem ser verificadas com sessões sintéticas no ambiente descartável.
10. information_schema.table_privileges retornou zero linhas para o filtro de papéis; isso não significa ausência de grants: a consulta pg_catalog.has_table_privilege confirmou permissões efetivas. Foram usados ambos mecanismos e preservada essa limitação de visibilidade.

### Colunas reais e configuração RLS

D = possui default; NN = não nulo. Valores de default não foram exportados, somente sua presença e hashes. Sem os valores revisados, este inventário não é um dump restaurável.

| Objeto | Tipo / RLS | Colunas (tipo; NN; D) |
| --- | --- | --- |
| achievement_xp_rules | r; RLS=true; force=false | achievement_id: text; NN / area: text; NN / xp: integer; NN |
| agenda_categories | r; RLS=true; force=false | id: uuid; NN; D / key: text; NN / label: text; NN / icon: text; D / color: text; D / bg: text; D / created_at: timestamp with time zone; D |
| agenda_events | r; RLS=true; force=false | id: uuid; NN; D / user_id: uuid; NN / title: text; NN / category: text / event_date: date; NN / event_time: time without time zone / recurrence: text / description: text / status: text; D / source: text; D / created_at: timestamp with time zone; D / google_calendar_id: text / google_calendar_link: text |
| boss_battles | r; RLS=true; force=false | id: uuid; NN; D / user_id: uuid; NN / boss_id: text; NN / status: text; NN / started_at: timestamp with time zone / duration_days: integer / days_history: jsonb / created_at: timestamp with time zone; D |
| cakto_products | r; RLS=true; force=false | cakto_product_id: text; NN / plan: text; NN / name: text |
| cakto_subscriptions | r; RLS=true; force=false | id: uuid; NN; D / user_id: uuid / email: text; NN / cakto_customer_id: text / cakto_subscription_id: text / plan: text / status: text; NN; D / current_period_end: timestamp with time zone / created_at: timestamp with time zone; D / updated_at: timestamp with time zone; D |
| cakto_webhook_events | r; RLS=true; force=false | id: uuid; NN; D / cakto_event_id: text / event_type: text; NN / payload: jsonb; NN / processed: boolean; D / error: text / received_at: timestamp with time zone; D |
| custom_bosses | r; RLS=true; force=false | id: text; NN / user_id: uuid / name: text; NN / class: text / portrait: text / description: text / origin: text / vice: text / difficulty: text / xp_reward: integer / duration_days: integer / rules: jsonb / abilities: jsonb / weaknesses: jsonb / daily_tasks: jsonb / created_at: timestamp with time zone; D / is_system: boolean; D / attribute_area: text; D / penalty_xp: integer; D / max_fails: integer; D |
| diet_plans | r; RLS=true; force=false | id: uuid; NN; D / user_id: uuid; NN / gender: text / age: integer / height: integer / weight: numeric / activity: text / goal: text / kcal_target: integer / protein_target: integer / carbs_target: integer / fat_target: integer / created_at: timestamp with time zone; D |
| exercises | r; RLS=true; force=false | id: uuid; NN; D / user_id: uuid; NN / day_of_week: text / name: text; NN / sets: integer / reps: integer / weight_kg: numeric / created_at: timestamp with time zone; D / sets_details: jsonb |
| foods | r; RLS=true; force=false | id: uuid; NN; D / meal_id: uuid; NN / name: text / quantity: numeric / kcal: integer / carbs: numeric / protein: numeric / fat: numeric / created_at: timestamp with time zone; D / user_id: uuid; NN |
| global_ranking | v; RLS=false; force=false; security_invoker=true | id: uuid / name: text / avatar: text / created_at: timestamp with time zone / total_xp: integer / streak: integer |
| google_calendar_connections | r; RLS=true; force=false | user_id: uuid; NN / access_token: text; NN / refresh_token: text; NN / expires_at: timestamp with time zone; NN / needs_reconnect: boolean; NN; D / revision: uuid; NN; D |
| google_calendar_oauth_states | r; RLS=true; force=false | state_hash: text; NN / user_id: uuid; NN / return_origin: text; NN / expires_at: timestamp with time zone; NN |
| journal_entries | r; RLS=true; force=false | id: uuid; NN; D / user_id: uuid; NN / title: character varying(120); NN / category: text; NN / content: text; NN / entry_date: date / word_count: integer / reading_minutes: integer / created_at: timestamp with time zone; D |
| meals | r; RLS=true; force=false | id: uuid; NN; D / user_id: uuid; NN / name: text / meal_time: text / created_at: timestamp with time zone; D |
| missions | r; RLS=true; force=false | id: uuid; NN; D / user_id: uuid; NN / name: text; NN / description: text / type: text / attribute: text; NN / daily_action: text / week_days: jsonb / difficulty: integer; NN / xp_reward: integer / progress: numeric; D / status: text / last_daily_action_date: date / completed_dates: jsonb / deadline: timestamp with time zone / created_at: timestamp with time zone; D / notified: boolean; D |
| profiles | r; RLS=true; force=false | id: uuid; NN / name: text; NN / avatar: text; D / level: integer; NN; D / total_xp: integer; NN; D / xp_to_next_level: integer; NN; D / current_xp: integer; NN; D / energy: integer; NN; D / max_energy: integer; NN; D / rank: integer; NN; D / title: text; NN; D / created_at: timestamp with time zone; NN; D / updated_at: timestamp with time zone; NN; D / xp_physical: integer; D / xp_mental: integer; D / xp_spiritual: integer; D / xp_professional: integer; D / xp_financial: integer; D / onboarding_completed: boolean; D / class: text / main_area: text / avatar_url: text / last_seen_level: integer; D / birth_date: date / weight: numeric / height: numeric / gender: text / password_set: boolean; NN; D |
| shop_items | r; RLS=true; force=false | id: text; NN / name: text; NN / description: text / cost: integer; NN; D / category: text; NN / image_url: text; NN / shield_days: integer; D / accent: text; D / status: boolean; NN; D / created_at: timestamp with time zone; D |
| skills | r; RLS=true; force=false | id: uuid; NN; D / name: text; NN / description: text / icon: text; D / attribute: text; NN / is_default: boolean; D / user_id: uuid / created_at: timestamp with time zone; D |
| subscriptions | r; RLS=true; force=false | id: uuid; NN; D / user_id: uuid; NN / stripe_customer_id: text / stripe_subscription_id: text / status: text; NN / current_period_end: timestamp with time zone / created_at: timestamp with time zone; D |
| training_plans | r; RLS=true; force=false | id: uuid; NN; D / user_id: uuid; NN / age: integer / height: numeric / weight: numeric / days_of_week: jsonb / schedule_time: time without time zone / created_at: timestamp with time zone; D |
| transactions | r; RLS=true; force=false | id: uuid; NN; D / user_id: uuid; NN / description: text; NN / category: text; NN / type: text; NN / date: date; NN / amount: numeric; NN / created_at: timestamp with time zone; D |
| user_achievements | r; RLS=true; force=false | id: uuid; NN; D / user_id: uuid; NN / achievement_id: text; NN / unlocked_at: timestamp with time zone; D / notified: boolean; D |
| user_attributes | r; RLS=true; force=false | user_id: uuid; NN / initial_xp: jsonb / updated_at: timestamp with time zone; D |
| user_day_muscles | r; RLS=true; force=false | id: uuid; NN; D / user_id: uuid; NN / day_of_week: text; NN / muscles: jsonb; NN; D / created_at: timestamp with time zone; D |
| user_economy | r; RLS=true; force=false | user_id: uuid; NN / streak_days: integer; D / best_streak: integer; D / total_fragments: integer; D / streak_shields: integer; D / last_checkin_date: date |
| user_redemptions | r; RLS=true; force=false | id: uuid; NN; D / user_id: uuid; NN / item_id: text; NN / cost: integer; NN; D / created_at: timestamp with time zone; D |
| user_stats | r; RLS=true; force=false | user_id: uuid; NN / trainings_completed: integer; D / diet_plans_created: integer; D / journal_entries: integer; D / seasons_won: integer; D / updated_at: timestamp with time zone; D |
| workout_logs | r; RLS=true; force=false | id: uuid; NN; D / user_id: uuid; NN / date: date / status: text / created_at: timestamp with time zone; D / details: jsonb |
| xp_events | r; RLS=true; force=false | id: uuid; NN; D / user_id: uuid; NN / area: text; NN / source_type: text; NN / source_id: text; NN / requested_amount: bigint; NN / amount: bigint; NN / balance_after: bigint; NN / metadata: jsonb; NN; D / created_at: timestamp with time zone; NN; D |

### Reavaliação individual dos 55 SQLs

Registro oficial ausente para todos; nenhuma linha abaixo afirma aplicação histórica. Correspondência de objetos é parcial e não equivale a equivalência de DDL. O mapa de destinos original continua sendo uma proposta sem execução.

| Arquivo | Evidência no estado atual |
| --- | --- |
| supabase/legacy/schemas/achievements_fix.sql | Objetos encontrados: user_achievements. Histórico de execução indeterminável. |
| supabase/legacy/schemas/achievements_schema.sql | Objetos encontrados: user_stats, user_achievements. Histórico de execução indeterminável. |
| supabase/legacy/schemas/agenda_categories_schema.sql | Objetos encontrados: agenda_categories. Histórico de execução indeterminável. |
| supabase/legacy/schemas/agenda_schema.sql | Objetos encontrados: agenda_events. Histórico de execução indeterminável. |
| supabase/legacy/schemas/bosses_schema.sql | Objetos encontrados: custom_bosses, boss_battles. Histórico de execução indeterminável. |
| supabase/legacy/schemas/create_delete_account_rpc.sql | delete_user_account: corpo diferente/não encontrado. Objetos encontrados: delete_user_account. Histórico de execução indeterminável. |
| supabase/legacy/schemas/delete_account_schema.sql | delete_user_account: corpo diferente/não encontrado. Objetos encontrados: delete_user_account. Histórico de execução indeterminável. |
| supabase/diagnostics/all_users_xp_reconciliation.sql | Nenhum objeto nomeado pelo rastreio confirmado; consultas e reparos não se comprovam pelo catálogo. Histórico de execução indeterminável. |
| supabase/diagnostics/boss_report_20261015.sql | Nenhum objeto nomeado pelo rastreio confirmado; consultas e reparos não se comprovam pelo catálogo. Histórico de execução indeterminável. |
| supabase/diagnostics/find_possible_xp_resets.sql | Nenhum objeto nomeado pelo rastreio confirmado; consultas e reparos não se comprovam pelo catálogo. Histórico de execução indeterminável. |
| supabase/maintenance/lourenco_restore_battle_20261201.sql | Objetos encontrados: boss_battles. Histórico de execução indeterminável. |
| supabase/maintenance/martim_recovery_preview.sql | Nenhum objeto nomeado pelo rastreio confirmado; consultas e reparos não se comprovam pelo catálogo. Histórico de execução indeterminável. |
| supabase/maintenance/martim_restore_10000.sql | Nenhum objeto nomeado pelo rastreio confirmado; consultas e reparos não se comprovam pelo catálogo. Histórico de execução indeterminável. |
| supabase/maintenance/martim_restore_10256.sql | Nenhum objeto nomeado pelo rastreio confirmado; consultas e reparos não se comprovam pelo catálogo. Histórico de execução indeterminável. |
| supabase/diagnostics/martim_xp_audit.sql | Nenhum objeto nomeado pelo rastreio confirmado; consultas e reparos não se comprovam pelo catálogo. Histórico de execução indeterminável. |
| supabase/diagnostics/storage_egress_logs.sql | Nenhum objeto nomeado pelo rastreio confirmado; consultas e reparos não se comprovam pelo catálogo. Histórico de execução indeterminável. |
| supabase/diagnostics/storage_image_baseline.sql | Nenhum objeto nomeado pelo rastreio confirmado; consultas e reparos não se comprovam pelo catálogo. Histórico de execução indeterminável. |
| supabase/diagnostics/storage_image_migration_inventory.sql | Nenhum objeto nomeado pelo rastreio confirmado; consultas e reparos não se comprovam pelo catálogo. Histórico de execução indeterminável. |
| supabase/diagnostics/user_xp_audit.sql | Nenhum objeto nomeado pelo rastreio confirmado; consultas e reparos não se comprovam pelo catálogo. Histórico de execução indeterminável. |
| supabase/diagnostics/user_xp_ledger.sql | Nenhum objeto nomeado pelo rastreio confirmado; consultas e reparos não se comprovam pelo catálogo. Histórico de execução indeterminável. |
| supabase/diagnostics/xp_before_after_readonly.sql | Nenhum objeto nomeado pelo rastreio confirmado; consultas e reparos não se comprovam pelo catálogo. Histórico de execução indeterminável. |
| supabase/diagnostics/xp_installation_check.sql | Nenhum objeto nomeado pelo rastreio confirmado; consultas e reparos não se comprovam pelo catálogo. Histórico de execução indeterminável. |
| supabase/legacy/schemas/diet_schema.sql | Objetos encontrados: diet_plans, meals, foods. Histórico de execução indeterminável. |
| supabase/legacy/schemas/economy_schema.sql | handle_new_user: corpo diferente/não encontrado. Objetos encontrados: user_economy, handle_new_user. Histórico de execução indeterminável. |
| supabase/legacy/schemas/finances_schema.sql | Objetos encontrados: transactions. Histórico de execução indeterminável. |
| supabase/legacy/schemas/fix_bosses.sql | Objetos encontrados: custom_bosses. Histórico de execução indeterminável. |
| supabase/legacy/schemas/fix_bosses_v2.sql | Objetos encontrados: custom_bosses. Histórico de execução indeterminável. |
| supabase/legacy/schemas/fix_cascade_schema.sql | Nenhum objeto nomeado pelo rastreio confirmado; consultas e reparos não se comprovam pelo catálogo. Histórico de execução indeterminável. |
| supabase/legacy/schemas/fix_onboarding_levels.sql | Objetos encontrados: profiles, missions. Histórico de execução indeterminável. |
| supabase/legacy/schemas/fix_profiles_rls.sql | Objetos encontrados: profiles. Histórico de execução indeterminável. |
| supabase/legacy/schemas/journal_schema.sql | Objetos encontrados: journal_entries. Histórico de execução indeterminável. |
| supabase/legacy/schemas/master_fix.sql | Objetos encontrados: profiles, user_achievements. Histórico de execução indeterminável. |
| supabase/migrations/20260225122829_76db98de-dceb-4fe1-97c7-66c6e63a2fb9.sql | Objetos encontrados: user_achievements. Histórico de execução indeterminável. |
| supabase/migrations/20260806_agenda_categories_schema.sql | Objetos encontrados: agenda_categories. Histórico de execução indeterminável. |
| supabase/migrations/20260806_profile_bio_fields.sql | Objetos encontrados: profiles. Histórico de execução indeterminável. |
| supabase/migrations/20260806_profile_gender_field.sql | Objetos encontrados: profiles. Histórico de execução indeterminável. |
| supabase/migrations/20260806_user_day_muscles.sql | Objetos encontrados: user_day_muscles. Histórico de execução indeterminável. |
| supabase/migrations/20260808_shop_items.sql | Objetos encontrados: shop_items, user_redemptions. Histórico de execução indeterminável. |
| supabase/migrations/20260810_bosses_redesign.sql | Objetos encontrados: custom_bosses. Histórico de execução indeterminável. |
| supabase/migrations/20260818_add_password_set.sql | Objetos encontrados: profiles. Histórico de execução indeterminável. |
| supabase/migrations/20260923_add_google_calendar_fields.sql | Objetos encontrados: agenda_events. Histórico de execução indeterminável. |
| supabase/migrations/20261013_google_calendar_connections.sql | Objetos encontrados: google_calendar_connections, google_calendar_oauth_states. Histórico de execução indeterminável. |
| supabase/migrations/20261013_protect_recorded_boss_days.sql | protect_recorded_boss_days: corpo diferente/não encontrado. Objetos encontrados: protect_recorded_boss_days. Histórico de execução indeterminável. |
| supabase/migrations/20261015_allow_owner_boss_corrections.sql | protect_recorded_boss_days: corpo coincidente. Objetos encontrados: protect_recorded_boss_days. Histórico de execução indeterminável. |
| supabase/migrations/20261015_atomic_xp_ledger.sql | record_xp_event: corpo coincidente; protect_xp_balances: corpo coincidente; credit_mission_xp: corpo coincidente; credit_achievement_xp: corpo coincidente; credit_workout_xp: corpo coincidente; settle_boss_xp: corpo coincidente. Objetos encontrados: profiles, xp_events, achievement_xp_rules, record_xp_event, protect_xp_balances, credit_mission_xp, credit_achievement_xp, credit_workout_xp, settle_boss_xp. Histórico de execução indeterminável. |
| supabase/migrations/20261015_xp_read_consistency.sql | protect_completed_workout: corpo coincidente; xp_control_status: corpo coincidente. Objetos encontrados: global_ranking, protect_completed_workout, xp_control_status. Histórico de execução indeterminável. |
| supabase/legacy/schemas/missions_schema.sql | Objetos encontrados: missions. Histórico de execução indeterminável. |
| supabase/legacy/schemas/onboarding_schema.sql | Objetos encontrados: profiles, user_attributes. Histórico de execução indeterminável. |
| supabase/legacy/schemas/progression_schema.sql | Objetos encontrados: profiles. Histórico de execução indeterminável. |
| supabase/legacy/schemas/ranking_schema.sql | Objetos encontrados: global_ranking. Histórico de execução indeterminável. |
| supabase/legacy/schemas/schema.sql | Objetos encontrados: profiles, user_economy, user_attributes, custom_bosses, boss_battles, shop_items, user_redemptions. Histórico de execução indeterminável. |
| supabase/legacy/schemas/skills_schema.sql | Objetos encontrados: skills. Histórico de execução indeterminável. |
| supabase/legacy/schemas/stripe_schema.sql | Objetos encontrados: subscriptions. Histórico de execução indeterminável. |
| supabase/legacy/schemas/training_schema.sql | Objetos encontrados: training_plans, exercises, workout_logs. Histórico de execução indeterminável. |
| supabase/legacy/schemas/user_schama.sql | handle_new_user: corpo diferente/não encontrado. Objetos encontrados: profiles, handle_new_user. Histórico de execução indeterminável. |

### Estratégia recomendada após a coleta

**Baseline consolidada do estado real (B)** é a recomendação para o plano de implementação, pois o histórico oficial não existe no projeto e há módulos remotos sem representação local. Reconstruir A como sequência histórica exigiria inventar evidências. Preservar os 55 SQLs como referência, com a separação diagnostics/maintenance/legacy já proposta. Não renomear os 14 arquivos como se datas novas representassem execução comprovada.

A baseline precisa incluir as 30 tabelas públicas, view, constraints, índices, defaults reais, tipos necessários, funções, configuração de segurança, triggers (inclusive em auth.users), RLS/grants, buckets/políticas e extensões customizadas necessárias. Preservar os internos provisionados por Supabase. A definição exata dos corpos divergentes, defaults e dependências ainda precisa ser revisada antes de gerar SQL executável.

Dados de referência necessários: regras achievement_xp_rules, categorias da agenda, chefões de sistema e catálogo da loja; distinguir cuidadosamente definições públicas de registros personalizados. Não foram lidas linhas desses catálogos nesta etapa. Não incluir usuários, atividades, ledger, transações financeiras ou tokens no seed.

Em ambientes existentes, **não executar a baseline** sobre estruturas presentes. Antes de adotar, inventariar cada ambiente e submeter plano específico de registro do novo ponto inicial, com mecanismo oficial, backup restaurado e aprovação explícita para qualquer alteração de histórico. Nenhum repair ou adoção foi executado. O desenvolvimento futuro deve usar identificadores únicos gerados oficialmente e mudanças incrementais verificadas a partir da baseline.

A estrutura proposta e os destinos do inventário local continuam válidos como planejamento, mas os scripts originais só serão movidos após aprovação e atualização dos caminhos consumidos pelos testes/documentação. A primeira migration não deve ser reaplicada para preencher tabelas ausentes sem decidir se ainda integram o domínio atual.

### O que o MCP resolveu e o que permanece necessário

O MCP confirmou identidade/modo de leitura, relações/colunas, RLS, constraints, índices, funções/assinaturas/configuração/hashes, triggers, permissões efetivas, políticas, extensões, publicação, buckets e ausência da relação de histórico. As consultas usaram limites; quantidades ficaram abaixo dos limites estabelecidos.

Ainda necessários: exportação estrutural completa compatível com PostgreSQL 17 via pg_dump/CLI em modo comprovadamente de leitura (sem db pull que altere histórico), revisão privada dos corpos e defaults, owners/ACLs completos/default privileges, tipos compostos/domínios além do recorte de enums, definições completas da view, detalhes de dependências internas/customizadas e configurações externas Auth/OAuth/Edge Functions/webhooks. Não foram acessados secrets, logs de requisições, filas ou payloads. O deploy efetivo das Edge Functions não foi comparado ao código local nesta coleta.

Validar a baseline em stack Supabase descartável com Auth/Storage/Realtime, sessões sintéticas e todos os testes relevantes; comparar catálogos antes/depois, testar upgrade incremental e restauração do backup. Não foi executada essa validação: **reprodutibilidade e recuperação completa não estão demonstradas**. Schema não substitui backup de dados/arquivos/secrets. Ambientes adicionais seguem sem identificação confirmada.

### Evidências estruturais detalhadas (sem registros da aplicação)

Os blocos abaixo contêm apenas metadados revisados. Corpos de funções e valores de tokens não foram coletados. As expressões de políticas/constraints e nomes de objetos não são instruções de execução.

<details><summary>Funções</summary>

```json
{"schema":"public","name":"credit_achievement_xp","arguments":"","security_definer":true,"config":["search_path=\"\""],"body_hash":"85ee2eba898b772157c5ac0b687b7496","anon_execute":false,"authenticated_execute":false}
{"schema":"public","name":"credit_mission_xp","arguments":"","security_definer":true,"config":["search_path=\"\""],"body_hash":"865c15663f78b51bf1b617ae984d54e0","anon_execute":false,"authenticated_execute":false}
{"schema":"public","name":"credit_workout_xp","arguments":"","security_definer":true,"config":["search_path=\"\""],"body_hash":"d8f88ef8a19fd2ca570a482a96e77bf1","anon_execute":false,"authenticated_execute":false}
{"schema":"public","name":"delete_user_account","arguments":"","security_definer":true,"config":["search_path=public"],"body_hash":"f2aa838ef9e036ddc7c3dbc8c6f94042","anon_execute":true,"authenticated_execute":true}
{"schema":"public","name":"handle_new_user","arguments":"","security_definer":true,"config":null,"body_hash":"828c0125bbee843431466a47ee537247","anon_execute":true,"authenticated_execute":true}
{"schema":"public","name":"protect_completed_workout","arguments":"","security_definer":false,"config":["search_path=\"\""],"body_hash":"db741280535e379dd16263ad36fb37fc","anon_execute":true,"authenticated_execute":true}
{"schema":"public","name":"protect_recorded_boss_days","arguments":"","security_definer":false,"config":["search_path=pg_catalog, public"],"body_hash":"2e36d9cc66371dfd8e4bb3caecad0795","anon_execute":true,"authenticated_execute":true}
{"schema":"public","name":"protect_xp_balances","arguments":"","security_definer":false,"config":["search_path=\"\""],"body_hash":"b0487767462144fa6dac7b61e2cb32c6","anon_execute":true,"authenticated_execute":true}
{"schema":"public","name":"record_xp_event","arguments":"p_user uuid, p_area text, p_source text, p_id text, p_amount bigint, p_metadata jsonb","security_definer":true,"config":["search_path=\"\""],"body_hash":"5fd536102aced1a9356d975170af69ff","anon_execute":false,"authenticated_execute":false}
{"schema":"public","name":"settle_boss_xp","arguments":"","security_definer":true,"config":["search_path=\"\""],"body_hash":"f449590d8c5cdab51d84f41d081995dd","anon_execute":false,"authenticated_execute":false}
{"schema":"public","name":"xp_control_status","arguments":"","security_definer":false,"config":["search_path=\"\""],"body_hash":"16bdaf87188c360c68490d686f951f27","anon_execute":false,"authenticated_execute":true}
```

</details>

<details><summary>Triggers</summary>

```json
{"schema":"auth","table_name":"users","name":"on_auth_user_created","enabled":"O","function_name":"public.handle_new_user"}
{"schema":"public","table_name":"boss_battles","name":"protect_recorded_boss_days","enabled":"O","function_name":"public.protect_recorded_boss_days"}
{"schema":"public","table_name":"boss_battles","name":"settle_boss_xp","enabled":"O","function_name":"public.settle_boss_xp"}
{"schema":"public","table_name":"missions","name":"credit_mission_xp","enabled":"O","function_name":"public.credit_mission_xp"}
{"schema":"public","table_name":"profiles","name":"protect_xp_balances","enabled":"O","function_name":"public.protect_xp_balances"}
{"schema":"public","table_name":"user_achievements","name":"credit_achievement_xp","enabled":"O","function_name":"public.credit_achievement_xp"}
{"schema":"public","table_name":"workout_logs","name":"credit_workout_xp","enabled":"O","function_name":"public.credit_workout_xp"}
{"schema":"public","table_name":"workout_logs","name":"protect_completed_workout","enabled":"O","function_name":"public.protect_completed_workout"}
```

</details>

<details><summary>Policies</summary>

```json
{"schemaname":"public","tablename":"agenda_categories","policyname":"Authenticated users can view agenda categories","permissive":"PERMISSIVE","roles":"{authenticated}","cmd":"SELECT","qual":"true","with_check":null}
{"schemaname":"public","tablename":"agenda_events","policyname":"Users can delete their own agenda events","permissive":"PERMISSIVE","roles":"{public}","cmd":"DELETE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"agenda_events","policyname":"Users can insert their own agenda events","permissive":"PERMISSIVE","roles":"{public}","cmd":"INSERT","qual":null,"with_check":"(auth.uid() = user_id)"}
{"schemaname":"public","tablename":"agenda_events","policyname":"Users can update their own agenda events","permissive":"PERMISSIVE","roles":"{public}","cmd":"UPDATE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"agenda_events","policyname":"Users can view their own agenda events","permissive":"PERMISSIVE","roles":"{public}","cmd":"SELECT","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"boss_battles","policyname":"Users can delete their own boss battles","permissive":"PERMISSIVE","roles":"{public}","cmd":"DELETE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"boss_battles","policyname":"Users can insert their own boss battles","permissive":"PERMISSIVE","roles":"{public}","cmd":"INSERT","qual":null,"with_check":"(auth.uid() = user_id)"}
{"schemaname":"public","tablename":"boss_battles","policyname":"Users can update their own boss battles","permissive":"PERMISSIVE","roles":"{public}","cmd":"UPDATE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"boss_battles","policyname":"Users can view their own boss battles","permissive":"PERMISSIVE","roles":"{public}","cmd":"SELECT","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"cakto_subscriptions","policyname":"usuário vê a própria assinatura","permissive":"PERMISSIVE","roles":"{public}","cmd":"SELECT","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"custom_bosses","policyname":"Users can delete own custom bosses","permissive":"PERMISSIVE","roles":"{authenticated}","cmd":"DELETE","qual":"((auth.uid() = user_id) AND ((is_system = false) OR (is_system IS NULL)))","with_check":null}
{"schemaname":"public","tablename":"custom_bosses","policyname":"Users can delete their own custom bosses","permissive":"PERMISSIVE","roles":"{public}","cmd":"DELETE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"custom_bosses","policyname":"Users can insert own custom bosses","permissive":"PERMISSIVE","roles":"{authenticated}","cmd":"INSERT","qual":null,"with_check":"((auth.uid() = user_id) AND ((is_system = false) OR (is_system IS NULL)))"}
{"schemaname":"public","tablename":"custom_bosses","policyname":"Users can insert their own custom bosses","permissive":"PERMISSIVE","roles":"{public}","cmd":"INSERT","qual":null,"with_check":"(auth.uid() = user_id)"}
{"schemaname":"public","tablename":"custom_bosses","policyname":"Users can update own custom bosses","permissive":"PERMISSIVE","roles":"{authenticated}","cmd":"UPDATE","qual":"((auth.uid() = user_id) AND ((is_system = false) OR (is_system IS NULL)))","with_check":"((auth.uid() = user_id) AND ((is_system = false) OR (is_system IS NULL)))"}
{"schemaname":"public","tablename":"custom_bosses","policyname":"Users can update their own custom bosses","permissive":"PERMISSIVE","roles":"{public}","cmd":"UPDATE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"custom_bosses","policyname":"Users can view system or own custom bosses","permissive":"PERMISSIVE","roles":"{authenticated}","cmd":"SELECT","qual":"((is_system = true) OR (user_id = auth.uid()))","with_check":null}
{"schemaname":"public","tablename":"custom_bosses","policyname":"Users can view their own custom bosses","permissive":"PERMISSIVE","roles":"{public}","cmd":"SELECT","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"diet_plans","policyname":"Users can delete their own diet plans","permissive":"PERMISSIVE","roles":"{public}","cmd":"DELETE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"diet_plans","policyname":"Users can insert their own diet plans","permissive":"PERMISSIVE","roles":"{public}","cmd":"INSERT","qual":null,"with_check":"(auth.uid() = user_id)"}
{"schemaname":"public","tablename":"diet_plans","policyname":"Users can update their own diet plans","permissive":"PERMISSIVE","roles":"{public}","cmd":"UPDATE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"diet_plans","policyname":"Users can view their own diet plans","permissive":"PERMISSIVE","roles":"{public}","cmd":"SELECT","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"exercises","policyname":"Users can delete their own exercises","permissive":"PERMISSIVE","roles":"{public}","cmd":"DELETE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"exercises","policyname":"Users can insert their own exercises","permissive":"PERMISSIVE","roles":"{public}","cmd":"INSERT","qual":null,"with_check":"(auth.uid() = user_id)"}
{"schemaname":"public","tablename":"exercises","policyname":"Users can update their own exercises","permissive":"PERMISSIVE","roles":"{public}","cmd":"UPDATE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"exercises","policyname":"Users can view their own exercises","permissive":"PERMISSIVE","roles":"{public}","cmd":"SELECT","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"foods","policyname":"Users can delete their own foods","permissive":"PERMISSIVE","roles":"{public}","cmd":"DELETE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"foods","policyname":"Users can insert their own foods","permissive":"PERMISSIVE","roles":"{public}","cmd":"INSERT","qual":null,"with_check":"(auth.uid() = user_id)"}
{"schemaname":"public","tablename":"foods","policyname":"Users can update their own foods","permissive":"PERMISSIVE","roles":"{public}","cmd":"UPDATE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"foods","policyname":"Users can view their own foods","permissive":"PERMISSIVE","roles":"{public}","cmd":"SELECT","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"journal_entries","policyname":"Users can delete their own journal entries","permissive":"PERMISSIVE","roles":"{public}","cmd":"DELETE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"journal_entries","policyname":"Users can insert their own journal entries","permissive":"PERMISSIVE","roles":"{public}","cmd":"INSERT","qual":null,"with_check":"(auth.uid() = user_id)"}
{"schemaname":"public","tablename":"journal_entries","policyname":"Users can update their own journal entries","permissive":"PERMISSIVE","roles":"{public}","cmd":"UPDATE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"journal_entries","policyname":"Users can view their own journal entries","permissive":"PERMISSIVE","roles":"{public}","cmd":"SELECT","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"meals","policyname":"Users can delete their own meals","permissive":"PERMISSIVE","roles":"{public}","cmd":"DELETE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"meals","policyname":"Users can insert their own meals","permissive":"PERMISSIVE","roles":"{public}","cmd":"INSERT","qual":null,"with_check":"(auth.uid() = user_id)"}
{"schemaname":"public","tablename":"meals","policyname":"Users can update their own meals","permissive":"PERMISSIVE","roles":"{public}","cmd":"UPDATE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"meals","policyname":"Users can view their own meals","permissive":"PERMISSIVE","roles":"{public}","cmd":"SELECT","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"missions","policyname":"Users can delete their own missions","permissive":"PERMISSIVE","roles":"{public}","cmd":"DELETE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"missions","policyname":"Users can insert their own missions","permissive":"PERMISSIVE","roles":"{public}","cmd":"INSERT","qual":null,"with_check":"(auth.uid() = user_id)"}
{"schemaname":"public","tablename":"missions","policyname":"Users can update their own missions","permissive":"PERMISSIVE","roles":"{public}","cmd":"UPDATE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"missions","policyname":"Users can view their own missions","permissive":"PERMISSIVE","roles":"{public}","cmd":"SELECT","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"profiles","policyname":"Users can insert own profile","permissive":"PERMISSIVE","roles":"{public}","cmd":"INSERT","qual":null,"with_check":"(auth.uid() = id)"}
{"schemaname":"public","tablename":"profiles","policyname":"Users can update own profile","permissive":"PERMISSIVE","roles":"{public}","cmd":"UPDATE","qual":"(auth.uid() = id)","with_check":"(auth.uid() = id)"}
{"schemaname":"public","tablename":"profiles","policyname":"Usuários autenticados podem ver perfis públicos","permissive":"PERMISSIVE","roles":"{public}","cmd":"SELECT","qual":"(auth.role() = 'authenticated'::text)","with_check":null}
{"schemaname":"public","tablename":"profiles","policyname":"Usuários podem atualizar seu próprio perfil","permissive":"PERMISSIVE","roles":"{public}","cmd":"UPDATE","qual":"(auth.uid() = id)","with_check":null}
{"schemaname":"public","tablename":"profiles","policyname":"Usuários podem inserir seu próprio perfil","permissive":"PERMISSIVE","roles":"{public}","cmd":"INSERT","qual":null,"with_check":"(auth.uid() = id)"}
{"schemaname":"public","tablename":"shop_items","policyname":"Authenticated users can view shop items","permissive":"PERMISSIVE","roles":"{authenticated}","cmd":"SELECT","qual":"true","with_check":null}
{"schemaname":"public","tablename":"skills","policyname":"Users can delete own custom skills","permissive":"PERMISSIVE","roles":"{public}","cmd":"DELETE","qual":"((auth.uid() = user_id) AND (is_default = false))","with_check":null}
{"schemaname":"public","tablename":"skills","policyname":"Users can insert own custom skills","permissive":"PERMISSIVE","roles":"{public}","cmd":"INSERT","qual":null,"with_check":"((auth.uid() = user_id) AND (is_default = false))"}
{"schemaname":"public","tablename":"skills","policyname":"Users can view default and own skills","permissive":"PERMISSIVE","roles":"{public}","cmd":"SELECT","qual":"((is_default = true) OR (auth.uid() = user_id))","with_check":null}
{"schemaname":"public","tablename":"subscriptions","policyname":"Users can view their own subscription","permissive":"PERMISSIVE","roles":"{public}","cmd":"SELECT","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"training_plans","policyname":"Users can delete their own training plans","permissive":"PERMISSIVE","roles":"{public}","cmd":"DELETE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"training_plans","policyname":"Users can insert their own training plans","permissive":"PERMISSIVE","roles":"{public}","cmd":"INSERT","qual":null,"with_check":"(auth.uid() = user_id)"}
{"schemaname":"public","tablename":"training_plans","policyname":"Users can update their own training plans","permissive":"PERMISSIVE","roles":"{public}","cmd":"UPDATE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"training_plans","policyname":"Users can view their own training plans","permissive":"PERMISSIVE","roles":"{public}","cmd":"SELECT","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"transactions","policyname":"Users can delete their own transactions","permissive":"PERMISSIVE","roles":"{public}","cmd":"DELETE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"transactions","policyname":"Users can insert their own transactions","permissive":"PERMISSIVE","roles":"{public}","cmd":"INSERT","qual":null,"with_check":"(auth.uid() = user_id)"}
{"schemaname":"public","tablename":"transactions","policyname":"Users can update their own transactions","permissive":"PERMISSIVE","roles":"{public}","cmd":"UPDATE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"transactions","policyname":"Users can view their own transactions","permissive":"PERMISSIVE","roles":"{public}","cmd":"SELECT","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"user_achievements","policyname":"Users can insert their own achievements","permissive":"PERMISSIVE","roles":"{public}","cmd":"INSERT","qual":null,"with_check":"(auth.uid() = user_id)"}
{"schemaname":"public","tablename":"user_achievements","policyname":"Users can update own achievements","permissive":"PERMISSIVE","roles":"{public}","cmd":"UPDATE","qual":"(auth.uid() = user_id)","with_check":"(auth.uid() = user_id)"}
{"schemaname":"public","tablename":"user_achievements","policyname":"Users can view their own achievements","permissive":"PERMISSIVE","roles":"{public}","cmd":"SELECT","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"user_attributes","policyname":"Users can insert their own attributes","permissive":"PERMISSIVE","roles":"{public}","cmd":"INSERT","qual":null,"with_check":"(auth.uid() = user_id)"}
{"schemaname":"public","tablename":"user_attributes","policyname":"Users can update their own attributes","permissive":"PERMISSIVE","roles":"{public}","cmd":"UPDATE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"user_attributes","policyname":"Users can view their own attributes","permissive":"PERMISSIVE","roles":"{public}","cmd":"SELECT","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"user_day_muscles","policyname":"Users can manage own day muscles","permissive":"PERMISSIVE","roles":"{public}","cmd":"ALL","qual":"(auth.uid() = user_id)","with_check":"(auth.uid() = user_id)"}
{"schemaname":"public","tablename":"user_economy","policyname":"Users can update their own economy","permissive":"PERMISSIVE","roles":"{public}","cmd":"UPDATE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"user_economy","policyname":"Usuários autenticados podem ver economia pública","permissive":"PERMISSIVE","roles":"{public}","cmd":"SELECT","qual":"(auth.role() = 'authenticated'::text)","with_check":null}
{"schemaname":"public","tablename":"user_redemptions","policyname":"Users can insert their own redemptions","permissive":"PERMISSIVE","roles":"{authenticated}","cmd":"INSERT","qual":null,"with_check":"(auth.uid() = user_id)"}
{"schemaname":"public","tablename":"user_redemptions","policyname":"Users can view their own redemptions","permissive":"PERMISSIVE","roles":"{authenticated}","cmd":"SELECT","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"user_stats","policyname":"Users can insert their own stats","permissive":"PERMISSIVE","roles":"{public}","cmd":"INSERT","qual":null,"with_check":"(auth.uid() = user_id)"}
{"schemaname":"public","tablename":"user_stats","policyname":"Users can update their own stats","permissive":"PERMISSIVE","roles":"{public}","cmd":"UPDATE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"user_stats","policyname":"Users can view their own stats","permissive":"PERMISSIVE","roles":"{public}","cmd":"SELECT","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"workout_logs","policyname":"Users can delete their own workout logs","permissive":"PERMISSIVE","roles":"{public}","cmd":"DELETE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"workout_logs","policyname":"Users can insert their own workout logs","permissive":"PERMISSIVE","roles":"{public}","cmd":"INSERT","qual":null,"with_check":"(auth.uid() = user_id)"}
{"schemaname":"public","tablename":"workout_logs","policyname":"Users can update their own workout logs","permissive":"PERMISSIVE","roles":"{public}","cmd":"UPDATE","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"workout_logs","policyname":"Users can view their own workout logs","permissive":"PERMISSIVE","roles":"{public}","cmd":"SELECT","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"public","tablename":"xp_events","policyname":"Users can read own XP ledger","permissive":"PERMISSIVE","roles":"{authenticated}","cmd":"SELECT","qual":"(auth.uid() = user_id)","with_check":null}
{"schemaname":"storage","tablename":"objects","policyname":"Authenticated Upload Boss Portraits","permissive":"PERMISSIVE","roles":"{authenticated}","cmd":"INSERT","qual":null,"with_check":"(bucket_id = 'boss-portraits'::text)"}
{"schemaname":"storage","tablename":"objects","policyname":"Avatar images are publicly accessible.","permissive":"PERMISSIVE","roles":"{public}","cmd":"SELECT","qual":"(bucket_id = 'avatars'::text)","with_check":null}
{"schemaname":"storage","tablename":"objects","policyname":"Public Access Boss Portraits","permissive":"PERMISSIVE","roles":"{public}","cmd":"SELECT","qual":"(bucket_id = 'boss-portraits'::text)","with_check":null}
{"schemaname":"storage","tablename":"objects","policyname":"Users can delete their own avatars.","permissive":"PERMISSIVE","roles":"{public}","cmd":"DELETE","qual":"((bucket_id = 'avatars'::text) AND (auth.role() = 'authenticated'::text))","with_check":null}
{"schemaname":"storage","tablename":"objects","policyname":"Users can update their own avatars.","permissive":"PERMISSIVE","roles":"{public}","cmd":"UPDATE","qual":"((bucket_id = 'avatars'::text) AND (auth.role() = 'authenticated'::text))","with_check":null}
{"schemaname":"storage","tablename":"objects","policyname":"Users can upload their own avatars.","permissive":"PERMISSIVE","roles":"{public}","cmd":"INSERT","qual":null,"with_check":"((bucket_id = 'avatars'::text) AND (auth.role() = 'authenticated'::text))"}
```

</details>

<details><summary>Constraints</summary>

```json
{"table_name":"achievement_xp_rules","name":"achievement_xp_rules_pkey","type":"p","definition":"PRIMARY KEY (achievement_id)","validated":true}
{"table_name":"achievement_xp_rules","name":"achievement_xp_rules_xp_check","type":"c","definition":"CHECK ((xp >= 0))","validated":true}
{"table_name":"agenda_categories","name":"agenda_categories_key_key","type":"u","definition":"UNIQUE (key)","validated":true}
{"table_name":"agenda_categories","name":"agenda_categories_pkey","type":"p","definition":"PRIMARY KEY (id)","validated":true}
{"table_name":"agenda_events","name":"agenda_events_pkey","type":"p","definition":"PRIMARY KEY (id)","validated":true}
{"table_name":"agenda_events","name":"agenda_events_recurrence_check","type":"c","definition":"CHECK ((recurrence = ANY (ARRAY['none'::text, 'daily'::text, 'weekly'::text, 'monthly'::text])))","validated":true}
{"table_name":"agenda_events","name":"agenda_events_user_id_fkey","type":"f","definition":"FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE","validated":true}
{"table_name":"boss_battles","name":"boss_battles_pkey","type":"p","definition":"PRIMARY KEY (id)","validated":true}
{"table_name":"boss_battles","name":"boss_battles_user_id_fkey","type":"f","definition":"FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE","validated":true}
{"table_name":"cakto_products","name":"cakto_products_pkey","type":"p","definition":"PRIMARY KEY (cakto_product_id)","validated":true}
{"table_name":"cakto_products","name":"cakto_products_plan_check","type":"c","definition":"CHECK ((plan = ANY (ARRAY['monthly'::text, 'annual'::text])))","validated":true}
{"table_name":"cakto_subscriptions","name":"cakto_subscriptions_cakto_subscription_id_key","type":"u","definition":"UNIQUE (cakto_subscription_id)","validated":true}
{"table_name":"cakto_subscriptions","name":"cakto_subscriptions_pkey","type":"p","definition":"PRIMARY KEY (id)","validated":true}
{"table_name":"cakto_subscriptions","name":"cakto_subscriptions_plan_check","type":"c","definition":"CHECK ((plan = ANY (ARRAY['monthly'::text, 'annual'::text])))","validated":true}
{"table_name":"cakto_subscriptions","name":"cakto_subscriptions_status_check","type":"c","definition":"CHECK ((status = ANY (ARRAY['active'::text, 'past_due'::text, 'canceled'::text, 'paused'::text])))","validated":true}
{"table_name":"cakto_subscriptions","name":"cakto_subscriptions_user_id_fkey","type":"f","definition":"FOREIGN KEY (user_id) REFERENCES auth.users(id)","validated":true}
{"table_name":"cakto_webhook_events","name":"cakto_webhook_events_cakto_event_id_key","type":"u","definition":"UNIQUE (cakto_event_id)","validated":true}
{"table_name":"cakto_webhook_events","name":"cakto_webhook_events_pkey","type":"p","definition":"PRIMARY KEY (id)","validated":true}
{"table_name":"custom_bosses","name":"custom_bosses_pkey","type":"p","definition":"PRIMARY KEY (id)","validated":true}
{"table_name":"custom_bosses","name":"custom_bosses_user_id_fkey","type":"f","definition":"FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE","validated":true}
{"table_name":"diet_plans","name":"diet_plans_pkey","type":"p","definition":"PRIMARY KEY (id)","validated":true}
{"table_name":"diet_plans","name":"diet_plans_user_id_fkey","type":"f","definition":"FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE","validated":true}
{"table_name":"exercises","name":"exercises_pkey","type":"p","definition":"PRIMARY KEY (id)","validated":true}
{"table_name":"exercises","name":"exercises_user_id_fkey","type":"f","definition":"FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE","validated":true}
{"table_name":"foods","name":"foods_meal_id_fkey","type":"f","definition":"FOREIGN KEY (meal_id) REFERENCES meals(id) ON DELETE CASCADE","validated":true}
{"table_name":"foods","name":"foods_pkey","type":"p","definition":"PRIMARY KEY (id)","validated":true}
{"table_name":"foods","name":"foods_user_id_fkey","type":"f","definition":"FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE","validated":true}
{"table_name":"google_calendar_connections","name":"google_calendar_connections_pkey","type":"p","definition":"PRIMARY KEY (user_id)","validated":true}
{"table_name":"google_calendar_connections","name":"google_calendar_connections_user_id_fkey","type":"f","definition":"FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE","validated":true}
{"table_name":"google_calendar_oauth_states","name":"google_calendar_oauth_states_pkey","type":"p","definition":"PRIMARY KEY (state_hash)","validated":true}
{"table_name":"google_calendar_oauth_states","name":"google_calendar_oauth_states_user_id_fkey","type":"f","definition":"FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE","validated":true}
{"table_name":"google_calendar_oauth_states","name":"google_calendar_oauth_states_user_id_key","type":"u","definition":"UNIQUE (user_id)","validated":true}
{"table_name":"journal_entries","name":"journal_entries_pkey","type":"p","definition":"PRIMARY KEY (id)","validated":true}
{"table_name":"journal_entries","name":"journal_entries_user_id_fkey","type":"f","definition":"FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE","validated":true}
{"table_name":"meals","name":"meals_pkey","type":"p","definition":"PRIMARY KEY (id)","validated":true}
{"table_name":"meals","name":"meals_user_id_fkey","type":"f","definition":"FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE","validated":true}
{"table_name":"missions","name":"missions_pkey","type":"p","definition":"PRIMARY KEY (id)","validated":true}
{"table_name":"missions","name":"missions_user_id_fkey","type":"f","definition":"FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE","validated":true}
{"table_name":"profiles","name":"profiles_id_fkey","type":"f","definition":"FOREIGN KEY (id) REFERENCES auth.users(id) ON DELETE CASCADE","validated":true}
{"table_name":"profiles","name":"profiles_pkey","type":"p","definition":"PRIMARY KEY (id)","validated":true}
{"table_name":"shop_items","name":"shop_items_category_check","type":"c","definition":"CHECK ((category = ANY (ARRAY['physical'::text, 'consumable'::text])))","validated":true}
{"table_name":"shop_items","name":"shop_items_pkey","type":"p","definition":"PRIMARY KEY (id)","validated":true}
{"table_name":"skills","name":"skills_pkey","type":"p","definition":"PRIMARY KEY (id)","validated":true}
{"table_name":"skills","name":"skills_user_id_fkey","type":"f","definition":"FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE","validated":true}
{"table_name":"subscriptions","name":"subscriptions_pkey","type":"p","definition":"PRIMARY KEY (id)","validated":true}
{"table_name":"subscriptions","name":"subscriptions_user_id_fkey","type":"f","definition":"FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE","validated":true}
{"table_name":"training_plans","name":"training_plans_pkey","type":"p","definition":"PRIMARY KEY (id)","validated":true}
{"table_name":"training_plans","name":"training_plans_user_id_fkey","type":"f","definition":"FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE","validated":true}
{"table_name":"transactions","name":"transactions_pkey","type":"p","definition":"PRIMARY KEY (id)","validated":true}
{"table_name":"transactions","name":"transactions_type_check","type":"c","definition":"CHECK ((type = ANY (ARRAY['income'::text, 'expense'::text, 'investment'::text])))","validated":true}
{"table_name":"transactions","name":"transactions_user_id_fkey","type":"f","definition":"FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE","validated":true}
{"table_name":"user_achievements","name":"user_achievements_pkey","type":"p","definition":"PRIMARY KEY (id)","validated":true}
{"table_name":"user_achievements","name":"user_achievements_user_id_achievement_id_key","type":"u","definition":"UNIQUE (user_id, achievement_id)","validated":true}
{"table_name":"user_achievements","name":"user_achievements_user_id_fkey","type":"f","definition":"FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE","validated":true}
{"table_name":"user_attributes","name":"user_attributes_pkey","type":"p","definition":"PRIMARY KEY (user_id)","validated":true}
{"table_name":"user_attributes","name":"user_attributes_user_id_fkey","type":"f","definition":"FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE","validated":true}
{"table_name":"user_day_muscles","name":"user_day_muscles_pkey","type":"p","definition":"PRIMARY KEY (id)","validated":true}
{"table_name":"user_day_muscles","name":"user_day_muscles_user_day_key","type":"u","definition":"UNIQUE (user_id, day_of_week)","validated":true}
{"table_name":"user_day_muscles","name":"user_day_muscles_user_id_fkey","type":"f","definition":"FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE","validated":true}
{"table_name":"user_economy","name":"user_economy_pkey","type":"p","definition":"PRIMARY KEY (user_id)","validated":true}
{"table_name":"user_economy","name":"user_economy_user_id_fkey","type":"f","definition":"FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE","validated":true}
{"table_name":"user_redemptions","name":"user_redemptions_item_id_fkey","type":"f","definition":"FOREIGN KEY (item_id) REFERENCES shop_items(id) ON DELETE CASCADE","validated":true}
{"table_name":"user_redemptions","name":"user_redemptions_pkey","type":"p","definition":"PRIMARY KEY (id)","validated":true}
{"table_name":"user_redemptions","name":"user_redemptions_user_id_fkey","type":"f","definition":"FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE","validated":true}
{"table_name":"user_stats","name":"user_stats_pkey","type":"p","definition":"PRIMARY KEY (user_id)","validated":true}
{"table_name":"user_stats","name":"user_stats_user_id_fkey","type":"f","definition":"FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE","validated":true}
{"table_name":"workout_logs","name":"workout_logs_pkey","type":"p","definition":"PRIMARY KEY (id)","validated":true}
{"table_name":"workout_logs","name":"workout_logs_user_id_fkey","type":"f","definition":"FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE","validated":true}
{"table_name":"xp_events","name":"xp_events_area_check","type":"c","definition":"CHECK ((area = ANY (ARRAY['physical'::text, 'mental'::text, 'spiritual'::text, 'professional'::text, 'financial'::text])))","validated":true}
{"table_name":"xp_events","name":"xp_events_pkey","type":"p","definition":"PRIMARY KEY (id)","validated":true}
{"table_name":"xp_events","name":"xp_events_user_id_area_source_type_source_id_key","type":"u","definition":"UNIQUE (user_id, area, source_type, source_id)","validated":true}
{"table_name":"xp_events","name":"xp_events_user_id_fkey","type":"f","definition":"FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE","validated":true}
```

</details>

<details><summary>Índices</summary>

```json
{"tablename":"achievement_xp_rules","indexname":"achievement_xp_rules_pkey","indexdef":"CREATE UNIQUE INDEX achievement_xp_rules_pkey ON public.achievement_xp_rules USING btree (achievement_id)"}
{"tablename":"agenda_categories","indexname":"agenda_categories_key_key","indexdef":"CREATE UNIQUE INDEX agenda_categories_key_key ON public.agenda_categories USING btree (key)"}
{"tablename":"agenda_categories","indexname":"agenda_categories_pkey","indexdef":"CREATE UNIQUE INDEX agenda_categories_pkey ON public.agenda_categories USING btree (id)"}
{"tablename":"agenda_events","indexname":"agenda_events_pkey","indexdef":"CREATE UNIQUE INDEX agenda_events_pkey ON public.agenda_events USING btree (id)"}
{"tablename":"boss_battles","indexname":"boss_battles_pkey","indexdef":"CREATE UNIQUE INDEX boss_battles_pkey ON public.boss_battles USING btree (id)"}
{"tablename":"cakto_products","indexname":"cakto_products_pkey","indexdef":"CREATE UNIQUE INDEX cakto_products_pkey ON public.cakto_products USING btree (cakto_product_id)"}
{"tablename":"cakto_subscriptions","indexname":"cakto_subscriptions_cakto_subscription_id_key","indexdef":"CREATE UNIQUE INDEX cakto_subscriptions_cakto_subscription_id_key ON public.cakto_subscriptions USING btree (cakto_subscription_id)"}
{"tablename":"cakto_subscriptions","indexname":"cakto_subscriptions_email_idx","indexdef":"CREATE INDEX cakto_subscriptions_email_idx ON public.cakto_subscriptions USING btree (email)"}
{"tablename":"cakto_subscriptions","indexname":"cakto_subscriptions_pkey","indexdef":"CREATE UNIQUE INDEX cakto_subscriptions_pkey ON public.cakto_subscriptions USING btree (id)"}
{"tablename":"cakto_subscriptions","indexname":"cakto_subscriptions_status_idx","indexdef":"CREATE INDEX cakto_subscriptions_status_idx ON public.cakto_subscriptions USING btree (status)"}
{"tablename":"cakto_subscriptions","indexname":"cakto_subscriptions_user_id_idx","indexdef":"CREATE INDEX cakto_subscriptions_user_id_idx ON public.cakto_subscriptions USING btree (user_id)"}
{"tablename":"cakto_webhook_events","indexname":"cakto_webhook_events_cakto_event_id_key","indexdef":"CREATE UNIQUE INDEX cakto_webhook_events_cakto_event_id_key ON public.cakto_webhook_events USING btree (cakto_event_id)"}
{"tablename":"cakto_webhook_events","indexname":"cakto_webhook_events_event_type_idx","indexdef":"CREATE INDEX cakto_webhook_events_event_type_idx ON public.cakto_webhook_events USING btree (event_type)"}
{"tablename":"cakto_webhook_events","indexname":"cakto_webhook_events_pkey","indexdef":"CREATE UNIQUE INDEX cakto_webhook_events_pkey ON public.cakto_webhook_events USING btree (id)"}
{"tablename":"cakto_webhook_events","indexname":"cakto_webhook_events_processed_idx","indexdef":"CREATE INDEX cakto_webhook_events_processed_idx ON public.cakto_webhook_events USING btree (processed)"}
{"tablename":"custom_bosses","indexname":"custom_bosses_pkey","indexdef":"CREATE UNIQUE INDEX custom_bosses_pkey ON public.custom_bosses USING btree (id)"}
{"tablename":"diet_plans","indexname":"diet_plans_pkey","indexdef":"CREATE UNIQUE INDEX diet_plans_pkey ON public.diet_plans USING btree (id)"}
{"tablename":"exercises","indexname":"exercises_pkey","indexdef":"CREATE UNIQUE INDEX exercises_pkey ON public.exercises USING btree (id)"}
{"tablename":"foods","indexname":"foods_pkey","indexdef":"CREATE UNIQUE INDEX foods_pkey ON public.foods USING btree (id)"}
{"tablename":"google_calendar_connections","indexname":"google_calendar_connections_pkey","indexdef":"CREATE UNIQUE INDEX google_calendar_connections_pkey ON public.google_calendar_connections USING btree (user_id)"}
{"tablename":"google_calendar_oauth_states","indexname":"google_calendar_oauth_states_pkey","indexdef":"CREATE UNIQUE INDEX google_calendar_oauth_states_pkey ON public.google_calendar_oauth_states USING btree (state_hash)"}
{"tablename":"google_calendar_oauth_states","indexname":"google_calendar_oauth_states_user_id_key","indexdef":"CREATE UNIQUE INDEX google_calendar_oauth_states_user_id_key ON public.google_calendar_oauth_states USING btree (user_id)"}
{"tablename":"journal_entries","indexname":"journal_entries_pkey","indexdef":"CREATE UNIQUE INDEX journal_entries_pkey ON public.journal_entries USING btree (id)"}
{"tablename":"meals","indexname":"meals_pkey","indexdef":"CREATE UNIQUE INDEX meals_pkey ON public.meals USING btree (id)"}
{"tablename":"missions","indexname":"missions_pkey","indexdef":"CREATE UNIQUE INDEX missions_pkey ON public.missions USING btree (id)"}
{"tablename":"profiles","indexname":"profiles_pkey","indexdef":"CREATE UNIQUE INDEX profiles_pkey ON public.profiles USING btree (id)"}
{"tablename":"shop_items","indexname":"shop_items_pkey","indexdef":"CREATE UNIQUE INDEX shop_items_pkey ON public.shop_items USING btree (id)"}
{"tablename":"skills","indexname":"skills_pkey","indexdef":"CREATE UNIQUE INDEX skills_pkey ON public.skills USING btree (id)"}
{"tablename":"subscriptions","indexname":"subscriptions_pkey","indexdef":"CREATE UNIQUE INDEX subscriptions_pkey ON public.subscriptions USING btree (id)"}
{"tablename":"training_plans","indexname":"training_plans_pkey","indexdef":"CREATE UNIQUE INDEX training_plans_pkey ON public.training_plans USING btree (id)"}
{"tablename":"transactions","indexname":"transactions_pkey","indexdef":"CREATE UNIQUE INDEX transactions_pkey ON public.transactions USING btree (id)"}
{"tablename":"user_achievements","indexname":"user_achievements_pkey","indexdef":"CREATE UNIQUE INDEX user_achievements_pkey ON public.user_achievements USING btree (id)"}
{"tablename":"user_achievements","indexname":"user_achievements_user_id_achievement_id_key","indexdef":"CREATE UNIQUE INDEX user_achievements_user_id_achievement_id_key ON public.user_achievements USING btree (user_id, achievement_id)"}
{"tablename":"user_attributes","indexname":"user_attributes_pkey","indexdef":"CREATE UNIQUE INDEX user_attributes_pkey ON public.user_attributes USING btree (user_id)"}
{"tablename":"user_day_muscles","indexname":"user_day_muscles_pkey","indexdef":"CREATE UNIQUE INDEX user_day_muscles_pkey ON public.user_day_muscles USING btree (id)"}
{"tablename":"user_day_muscles","indexname":"user_day_muscles_user_day_key","indexdef":"CREATE UNIQUE INDEX user_day_muscles_user_day_key ON public.user_day_muscles USING btree (user_id, day_of_week)"}
{"tablename":"user_economy","indexname":"user_economy_pkey","indexdef":"CREATE UNIQUE INDEX user_economy_pkey ON public.user_economy USING btree (user_id)"}
{"tablename":"user_redemptions","indexname":"user_redemptions_pkey","indexdef":"CREATE UNIQUE INDEX user_redemptions_pkey ON public.user_redemptions USING btree (id)"}
{"tablename":"user_stats","indexname":"user_stats_pkey","indexdef":"CREATE UNIQUE INDEX user_stats_pkey ON public.user_stats USING btree (user_id)"}
{"tablename":"workout_logs","indexname":"workout_logs_pkey","indexdef":"CREATE UNIQUE INDEX workout_logs_pkey ON public.workout_logs USING btree (id)"}
{"tablename":"xp_events","indexname":"xp_events_pkey","indexdef":"CREATE UNIQUE INDEX xp_events_pkey ON public.xp_events USING btree (id)"}
{"tablename":"xp_events","indexname":"xp_events_user_date","indexdef":"CREATE INDEX xp_events_user_date ON public.xp_events USING btree (user_id, created_at, id)"}
{"tablename":"xp_events","indexname":"xp_events_user_id_area_source_type_source_id_key","indexdef":"CREATE UNIQUE INDEX xp_events_user_id_area_source_type_source_id_key ON public.xp_events USING btree (user_id, area, source_type, source_id)"}
```

</details>

<details><summary>Permissões efetivas</summary>

```json
{"table_name":"achievement_xp_rules","role":"anon","select_allowed":false,"insert_allowed":false,"update_allowed":false,"delete_allowed":false}
{"table_name":"achievement_xp_rules","role":"authenticated","select_allowed":false,"insert_allowed":false,"update_allowed":false,"delete_allowed":false}
{"table_name":"achievement_xp_rules","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"agenda_categories","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"agenda_categories","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"agenda_categories","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"agenda_events","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"agenda_events","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"agenda_events","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"boss_battles","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"boss_battles","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"boss_battles","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"cakto_products","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"cakto_products","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"cakto_products","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"cakto_subscriptions","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"cakto_subscriptions","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"cakto_subscriptions","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"cakto_webhook_events","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"cakto_webhook_events","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"cakto_webhook_events","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"custom_bosses","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"custom_bosses","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"custom_bosses","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"diet_plans","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"diet_plans","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"diet_plans","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"exercises","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"exercises","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"exercises","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"foods","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"foods","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"foods","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"global_ranking","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"global_ranking","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"global_ranking","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"google_calendar_connections","role":"anon","select_allowed":false,"insert_allowed":false,"update_allowed":false,"delete_allowed":false}
{"table_name":"google_calendar_connections","role":"authenticated","select_allowed":false,"insert_allowed":false,"update_allowed":false,"delete_allowed":false}
{"table_name":"google_calendar_connections","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"google_calendar_oauth_states","role":"anon","select_allowed":false,"insert_allowed":false,"update_allowed":false,"delete_allowed":false}
{"table_name":"google_calendar_oauth_states","role":"authenticated","select_allowed":false,"insert_allowed":false,"update_allowed":false,"delete_allowed":false}
{"table_name":"google_calendar_oauth_states","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"journal_entries","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"journal_entries","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"journal_entries","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"meals","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"meals","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"meals","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"missions","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"missions","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"missions","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"profiles","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"profiles","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"profiles","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"shop_items","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"shop_items","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"shop_items","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"skills","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"skills","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"skills","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"subscriptions","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"subscriptions","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"subscriptions","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"training_plans","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"training_plans","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"training_plans","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"transactions","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"transactions","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"transactions","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"user_achievements","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"user_achievements","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"user_achievements","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"user_attributes","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"user_attributes","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"user_attributes","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"user_day_muscles","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"user_day_muscles","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"user_day_muscles","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"user_economy","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"user_economy","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"user_economy","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"user_redemptions","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"user_redemptions","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"user_redemptions","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"user_stats","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"user_stats","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"user_stats","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"workout_logs","role":"anon","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"workout_logs","role":"authenticated","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"workout_logs","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
{"table_name":"xp_events","role":"anon","select_allowed":false,"insert_allowed":false,"update_allowed":false,"delete_allowed":false}
{"table_name":"xp_events","role":"authenticated","select_allowed":true,"insert_allowed":false,"update_allowed":false,"delete_allowed":false}
{"table_name":"xp_events","role":"service_role","select_allowed":true,"insert_allowed":true,"update_allowed":true,"delete_allowed":true}
```

</details>

<details><summary>Hashes de defaults</summary>

```json
{"table_name":"agenda_categories","column_name":"bg","default_hash":"03d391badf4c3f042e6147923a367426"}
{"table_name":"agenda_categories","column_name":"color","default_hash":"647eafbf621bb01d3cc5676603d3d131"}
{"table_name":"agenda_categories","column_name":"created_at","default_hash":"75230039beb12ce952f24927f2bfa2f2"}
{"table_name":"agenda_categories","column_name":"icon","default_hash":"32493cdd6acb799edcbd36fb2aac1f18"}
{"table_name":"agenda_categories","column_name":"id","default_hash":"f3b72bb359a50b640590970a2ab8e514"}
{"table_name":"agenda_events","column_name":"created_at","default_hash":"75230039beb12ce952f24927f2bfa2f2"}
{"table_name":"agenda_events","column_name":"id","default_hash":"f3b72bb359a50b640590970a2ab8e514"}
{"table_name":"agenda_events","column_name":"source","default_hash":"1c86fb6219cabad38570bf1d10fc4e27"}
{"table_name":"agenda_events","column_name":"status","default_hash":"3d0c12821e68f0fc31291c72ad568aa9"}
{"table_name":"boss_battles","column_name":"created_at","default_hash":"75230039beb12ce952f24927f2bfa2f2"}
{"table_name":"boss_battles","column_name":"id","default_hash":"f3b72bb359a50b640590970a2ab8e514"}
{"table_name":"cakto_subscriptions","column_name":"created_at","default_hash":"75230039beb12ce952f24927f2bfa2f2"}
{"table_name":"cakto_subscriptions","column_name":"id","default_hash":"f3b72bb359a50b640590970a2ab8e514"}
{"table_name":"cakto_subscriptions","column_name":"status","default_hash":"cfaf8d9e8ae4be644c6e743d4de4ac24"}
{"table_name":"cakto_subscriptions","column_name":"updated_at","default_hash":"75230039beb12ce952f24927f2bfa2f2"}
{"table_name":"cakto_webhook_events","column_name":"id","default_hash":"f3b72bb359a50b640590970a2ab8e514"}
{"table_name":"cakto_webhook_events","column_name":"processed","default_hash":"68934a3e9455fa72420237eb05902327"}
{"table_name":"cakto_webhook_events","column_name":"received_at","default_hash":"75230039beb12ce952f24927f2bfa2f2"}
{"table_name":"custom_bosses","column_name":"attribute_area","default_hash":"70081ecec8c64a876a6f39a09147335a"}
{"table_name":"custom_bosses","column_name":"created_at","default_hash":"75230039beb12ce952f24927f2bfa2f2"}
{"table_name":"custom_bosses","column_name":"is_system","default_hash":"68934a3e9455fa72420237eb05902327"}
{"table_name":"custom_bosses","column_name":"max_fails","default_hash":"eccbc87e4b5ce2fe28308fd9f2a7baf3"}
{"table_name":"custom_bosses","column_name":"penalty_xp","default_hash":"f899139df5e1059396431415e770c6dd"}
{"table_name":"diet_plans","column_name":"created_at","default_hash":"75230039beb12ce952f24927f2bfa2f2"}
{"table_name":"diet_plans","column_name":"id","default_hash":"f3b72bb359a50b640590970a2ab8e514"}
{"table_name":"exercises","column_name":"created_at","default_hash":"75230039beb12ce952f24927f2bfa2f2"}
{"table_name":"exercises","column_name":"id","default_hash":"f3b72bb359a50b640590970a2ab8e514"}
{"table_name":"foods","column_name":"created_at","default_hash":"75230039beb12ce952f24927f2bfa2f2"}
{"table_name":"foods","column_name":"id","default_hash":"f3b72bb359a50b640590970a2ab8e514"}
{"table_name":"google_calendar_connections","column_name":"needs_reconnect","default_hash":"68934a3e9455fa72420237eb05902327"}
{"table_name":"google_calendar_connections","column_name":"revision","default_hash":"f3b72bb359a50b640590970a2ab8e514"}
{"table_name":"journal_entries","column_name":"created_at","default_hash":"75230039beb12ce952f24927f2bfa2f2"}
{"table_name":"journal_entries","column_name":"id","default_hash":"f3b72bb359a50b640590970a2ab8e514"}
{"table_name":"meals","column_name":"created_at","default_hash":"75230039beb12ce952f24927f2bfa2f2"}
{"table_name":"meals","column_name":"id","default_hash":"f3b72bb359a50b640590970a2ab8e514"}
{"table_name":"missions","column_name":"created_at","default_hash":"75230039beb12ce952f24927f2bfa2f2"}
{"table_name":"missions","column_name":"id","default_hash":"f3b72bb359a50b640590970a2ab8e514"}
{"table_name":"missions","column_name":"notified","default_hash":"68934a3e9455fa72420237eb05902327"}
{"table_name":"missions","column_name":"progress","default_hash":"cfcd208495d565ef66e7dff9f98764da"}
{"table_name":"profiles","column_name":"avatar","default_hash":"f59d3327ee614de1a725970d408e571a"}
{"table_name":"profiles","column_name":"created_at","default_hash":"2d7c7bd3307f7b76d00e49a4dcd7f2d4"}
{"table_name":"profiles","column_name":"current_xp","default_hash":"cfcd208495d565ef66e7dff9f98764da"}
{"table_name":"profiles","column_name":"energy","default_hash":"f899139df5e1059396431415e770c6dd"}
{"table_name":"profiles","column_name":"last_seen_level","default_hash":"c4ca4238a0b923820dcc509a6f75849b"}
{"table_name":"profiles","column_name":"level","default_hash":"c4ca4238a0b923820dcc509a6f75849b"}
{"table_name":"profiles","column_name":"max_energy","default_hash":"f899139df5e1059396431415e770c6dd"}
{"table_name":"profiles","column_name":"onboarding_completed","default_hash":"68934a3e9455fa72420237eb05902327"}
{"table_name":"profiles","column_name":"password_set","default_hash":"68934a3e9455fa72420237eb05902327"}
{"table_name":"profiles","column_name":"rank","default_hash":"cfcd208495d565ef66e7dff9f98764da"}
{"table_name":"profiles","column_name":"title","default_hash":"e0d600cb69c3f9050f54001b852124a6"}
{"table_name":"profiles","column_name":"total_xp","default_hash":"cfcd208495d565ef66e7dff9f98764da"}
{"table_name":"profiles","column_name":"updated_at","default_hash":"2d7c7bd3307f7b76d00e49a4dcd7f2d4"}
{"table_name":"profiles","column_name":"xp_financial","default_hash":"cfcd208495d565ef66e7dff9f98764da"}
{"table_name":"profiles","column_name":"xp_mental","default_hash":"cfcd208495d565ef66e7dff9f98764da"}
{"table_name":"profiles","column_name":"xp_physical","default_hash":"cfcd208495d565ef66e7dff9f98764da"}
{"table_name":"profiles","column_name":"xp_professional","default_hash":"cfcd208495d565ef66e7dff9f98764da"}
{"table_name":"profiles","column_name":"xp_spiritual","default_hash":"cfcd208495d565ef66e7dff9f98764da"}
{"table_name":"profiles","column_name":"xp_to_next_level","default_hash":"f899139df5e1059396431415e770c6dd"}
{"table_name":"shop_items","column_name":"accent","default_hash":"a24c00ae77d509c54cfab2aebcdd0a92"}
{"table_name":"shop_items","column_name":"cost","default_hash":"cfcd208495d565ef66e7dff9f98764da"}
{"table_name":"shop_items","column_name":"created_at","default_hash":"75230039beb12ce952f24927f2bfa2f2"}
{"table_name":"shop_items","column_name":"shield_days","default_hash":"cfcd208495d565ef66e7dff9f98764da"}
{"table_name":"shop_items","column_name":"status","default_hash":"b326b5062b2f0e69046810717534cb09"}
{"table_name":"skills","column_name":"created_at","default_hash":"75230039beb12ce952f24927f2bfa2f2"}
{"table_name":"skills","column_name":"icon","default_hash":"3c6b6c3b16036be0ef6d366529ab46a0"}
{"table_name":"skills","column_name":"id","default_hash":"f3b72bb359a50b640590970a2ab8e514"}
{"table_name":"skills","column_name":"is_default","default_hash":"68934a3e9455fa72420237eb05902327"}
{"table_name":"subscriptions","column_name":"created_at","default_hash":"75230039beb12ce952f24927f2bfa2f2"}
{"table_name":"subscriptions","column_name":"id","default_hash":"f3b72bb359a50b640590970a2ab8e514"}
{"table_name":"training_plans","column_name":"created_at","default_hash":"75230039beb12ce952f24927f2bfa2f2"}
{"table_name":"training_plans","column_name":"id","default_hash":"f3b72bb359a50b640590970a2ab8e514"}
{"table_name":"transactions","column_name":"created_at","default_hash":"75230039beb12ce952f24927f2bfa2f2"}
{"table_name":"transactions","column_name":"id","default_hash":"f3b72bb359a50b640590970a2ab8e514"}
{"table_name":"user_achievements","column_name":"id","default_hash":"f3b72bb359a50b640590970a2ab8e514"}
{"table_name":"user_achievements","column_name":"notified","default_hash":"68934a3e9455fa72420237eb05902327"}
{"table_name":"user_achievements","column_name":"unlocked_at","default_hash":"75230039beb12ce952f24927f2bfa2f2"}
{"table_name":"user_attributes","column_name":"updated_at","default_hash":"75230039beb12ce952f24927f2bfa2f2"}
{"table_name":"user_day_muscles","column_name":"created_at","default_hash":"75230039beb12ce952f24927f2bfa2f2"}
{"table_name":"user_day_muscles","column_name":"id","default_hash":"f3b72bb359a50b640590970a2ab8e514"}
{"table_name":"user_day_muscles","column_name":"muscles","default_hash":"8b4b2df56ad0773943ef9179742da01b"}
{"table_name":"user_economy","column_name":"best_streak","default_hash":"cfcd208495d565ef66e7dff9f98764da"}
{"table_name":"user_economy","column_name":"streak_days","default_hash":"cfcd208495d565ef66e7dff9f98764da"}
{"table_name":"user_economy","column_name":"streak_shields","default_hash":"cfcd208495d565ef66e7dff9f98764da"}
{"table_name":"user_economy","column_name":"total_fragments","default_hash":"cfcd208495d565ef66e7dff9f98764da"}
{"table_name":"user_redemptions","column_name":"cost","default_hash":"cfcd208495d565ef66e7dff9f98764da"}
{"table_name":"user_redemptions","column_name":"created_at","default_hash":"75230039beb12ce952f24927f2bfa2f2"}
{"table_name":"user_redemptions","column_name":"id","default_hash":"f3b72bb359a50b640590970a2ab8e514"}
{"table_name":"user_stats","column_name":"diet_plans_created","default_hash":"cfcd208495d565ef66e7dff9f98764da"}
{"table_name":"user_stats","column_name":"journal_entries","default_hash":"cfcd208495d565ef66e7dff9f98764da"}
{"table_name":"user_stats","column_name":"seasons_won","default_hash":"cfcd208495d565ef66e7dff9f98764da"}
{"table_name":"user_stats","column_name":"trainings_completed","default_hash":"cfcd208495d565ef66e7dff9f98764da"}
{"table_name":"user_stats","column_name":"updated_at","default_hash":"75230039beb12ce952f24927f2bfa2f2"}
{"table_name":"workout_logs","column_name":"created_at","default_hash":"75230039beb12ce952f24927f2bfa2f2"}
{"table_name":"workout_logs","column_name":"id","default_hash":"f3b72bb359a50b640590970a2ab8e514"}
{"table_name":"xp_events","column_name":"created_at","default_hash":"75230039beb12ce952f24927f2bfa2f2"}
{"table_name":"xp_events","column_name":"id","default_hash":"f3b72bb359a50b640590970a2ab8e514"}
{"table_name":"xp_events","column_name":"metadata","default_hash":"f3db357cf4f4a03883484fa3281a056c"}
```

</details>


## 21. Etapa 3 — baseline candidata e validação bloqueada

### Implementação realizada

Produção foi reconfirmada como projeto rxkppgpujtxluqyygbvk, PostgreSQL 17.6,
papel supabase_read_only_user, transaction_read_only=on e
 default_transaction_read_only=on. Somente o MCP supabase-auditoria foi utilizado.
Não houve SQL de escrita remoto nem chamada de RPC de negócio.

Foi obtida uma captura estrutural principal em uma única consulta de catálogos,
com complemento de ACLs em consulta separada. A captura bruta ficou em
`.hygiene-recovery.local/baseline-structural-raw.json` e o complemento em
`baseline-acl-raw.json`, ambos privados/ignorados. Não são exportação pg_dump e
não foram adicionados ao Git. Não houve exportação de registros de usuários.

Criada `supabase/baseline-candidate/20261203000415_initial_schema.sql`, fora do
fluxo ativo. Identificador gerado oficialmente por CLI 3.5.0, em projeto
inicializado em pasta temporária independente. A data do identificador é UTC da
CLI; a captura ocorreu em 02/12 no horário de São Paulo. A candidata não foi
executada e não deve ser interpretada como baseline validada.

Seu manifesto registra SHA-256 e verificações estáticas: 30 tabelas, 259 colunas
das tabelas mais seis da view (265 no inventário anterior), 97 defaults efetivos,
72 constraints, 43 índices incluindo os associados a constraints, 11 funções,
oito triggers, 85 políticas e dois buckets. Owners públicos, grants, ACLs de
schemas e default privileges relevantes public/storage foram incorporados.
Definições de funções, constraints e defaults foram comparadas textualmente com
a captura sem diferenças detectadas. Isso não valida execução, dependências,
ordem completa ou equivalência de permissões; grantors e diferenças da plataforma
ainda precisam ser confrontados em ambiente real descartável.

Não foram recriados achievements/user_streaks, alterados contratos Cakto/Stripe,
movidos históricos, criados usuários ou inseridos seeds. Nenhum frontend ou Edge
Function foi modificado. O arquivo supabase/config.toml original permanece intacto.

### Ferramentas e obstáculos concretos

- CLI 3.5.0 disponibilizada em `.npm-cache`, isolada das dependências da aplicação;
  package.json e lockfiles preservados. Ajuda de init, migration new, start,
  migration up e db dump conferida. Somente init/migration new foram executados,
  ambos em pasta temporária sem vínculo com produção.
- A tentativa na raiz falhou no parser do .env; não alterei esse arquivo. A CLI
  passou em diretório temporário externo com --workdir explícito. Uma execução
  também exigiu liberação do sandbox para metadados locais da CLI; não implicou
  autorização de escrita em produção.
- Docker/Docker Desktop, psql e pg_dump 17 não foram encontrados no PATH nem nos
  caminhos usuais examinados. Não foram instalados serviços ou virtualização.
- Sem Docker não foi iniciada stack Supabase. Sem cliente/credencial SQL direta
  não foi produzido pg_dump oficial. O login MCP não fornece automaticamente
  senha de PostgreSQL. Não solicitar credenciais pelo chat.
- O proprietário pode instalar e iniciar Docker Desktop; procedimento e comando
  winget estão em supabase/README.md. Clientes PG17 podem rodar em container.
  Após isso, retomar a stack descartável com credenciais exclusivamente locais.

### Revisão das funções críticas — sem correções silenciosas

| Função | Evidência e conclusão limitada |
| --- | --- |
| handle_new_user | SECURITY DEFINER; insere perfil com nome de metadata ou prefixo do email e cria economia. Não usa metadata como decisão de autorização. Sem search_path explícito: risco de endurecimento a revisar (MÉDIO), preservado na candidata. Usa tabelas qualificadas. |
| delete_user_account | SECURITY DEFINER, search_path=public; corpo limita DELETE de auth.users a id=auth.uid(). EXECUTE para anon está presente, mas auth.uid() nulo não seleciona contas. Revisão de menor privilégio recomendada (MÉDIO); não é prova de exclusão arbitrária. Não foi executada em produção. |
| record_xp_event | Bloqueia o perfil com FOR UPDATE, limita área, aplica piso zero e usa chave idempotente com ON CONFLICT DO NOTHING. Não confere auth.uid() internamente: depende dos chamadores privilegiados e dos grants revogados a anon/authenticated. Preservar essa cadeia inteira. |
| protect_xp_balances | SECURITY INVOKER; impede saldos iniciais não zero e mudanças diretas pelos papéis anon/authenticated. A distinção entre papel atual de trigger definer e usuário da aplicação é essencial. |
| credit_mission_xp | SECURITY DEFINER; impede troca do proprietário em update, calcula recompensa pela dificuldade e usa data distinta como fonte idempotente. Depende de RLS de missions; avaliar manipulação de fontes com usuários sintéticos. |
| credit_achievement_xp | SECURITY DEFINER, catálogo de regras no servidor e ledger idempotente; não pode ser validada funcionalmente sem os dados de referência revisados. |
| credit_workout_xp | SECURITY DEFINER; gravação e recompensa dependem da transição de treino e do ledger; testes existentes passaram em fixture isolada. |
| settle_boss_xp | SECURITY DEFINER; fixa identidade, bloqueia perfil, evita settlement repetido e busca boss do proprietário ou de sistema. Regras e divisão de XP preservadas. |
| protect_recorded_boss_days | SECURITY INVOKER; versão vigente permite exceção administrativa por papel e protege dias confirmados. Testes existentes verificam que JWT forjado não concede exceção. |
| protect_completed_workout | SECURITY INVOKER; protege identidade e treino confirmado contra reabertura por clientes. |
| xp_control_status | SECURITY INVOKER; leitura de presença/ativação dos triggers com sessão autenticada; grants anon negado/authenticated permitido. Não foi chamada no remoto. |

As seis funções do ledger e as duas funções de xp_read_consistency têm corpos
coincidentes com os SQLs locais da seção 20. Os corpos remotos de criação/exclusão
de conta diferiam por comentários/fallbacks e agora foram obtidos integralmente.
Não foram encontrados padrões de chaves privadas, credenciais ou URLs com senha
na revisão automatizada da candidata; isso não equivale a varredura universal de
segredos. Não foi comprovada vulnerabilidade crítica nesta revisão limitada.

As tabelas Cakto e Google Calendar foram preservadas com policies e grants reais.
Nenhuma consulta leu assinaturas, payloads, access_token ou refresh_token. A
validação efetiva de isolamento, inclusive papéis privilegiados e ausência de
policies permissivas inesperadas, continua dependente dos testes na stack local.

### Seeds: escopo proposto para aprovação específica

Não foi lida nenhuma linha de catálogo remoto e não foi criado seed. As fontes
locais de categorias, chefões, loja, skills e achievement_xp_rules devem ser
comparadas com o catálogo atual antes de uso. Para eventual leitura de referência,
a lista exata proposta é:

| Tabela | Colunas | Filtro |
| --- | --- | --- |
| achievement_xp_rules | achievement_id, area, xp | Todos os registros do catálogo |
| agenda_categories | id, key, label, icon, color, bg | Todos os registros do catálogo |
| custom_bosses | id, name, class, portrait, description, origin, vice, difficulty, xp_reward, duration_days, rules, abilities, weaknesses, daily_tasks, is_system, attribute_area, penalty_xp, max_fails | is_system=true AND user_id IS NULL |
| shop_items | id, name, description, cost, category, image_url, shield_days, accent, status | Todos os registros do catálogo |
| skills | id, name, description, icon, attribute, is_default | is_default=true AND user_id IS NULL |
| cakto_products | cakto_product_id, plan, name | Todos os registros de configuração de produtos |

Produtos Cakto são configuração de ambiente e não devem ser ativados em testes
como produtos reais. Registros privados e dados operacionais não integram essa
aprovação proposta. A tabela acima não autoriza a consulta por si só.

### Resultados efetivamente executados

- Vitest: 25 arquivos, 124 testes aprovados.
- PostgreSQL PGlite: 11 testes de golpes, 32 de XP e sete de recuperação aprovados,
  apenas fixtures em memória; sem conexão remota. Não são execução da candidata.
- Conferência estática de definições/defaults/constraints da candidata: sem
  diferenças textuais para a captura principal; manifesto com hash disponível.
- Baseline na stack Supabase vazia: NÃO EXECUTADA.
- Criação/exclusão de usuários sintéticos, RLS/Auth/Storage ponta a ponta,
  equivalência estrutural local/remoto e migration incremental: NÃO EXECUTADAS.
- A captura em catálogos não substitui pg_dump; a candidata não está validada.

### Próxima execução e adoção futura

Disponibilizar Docker Desktop em funcionamento, revisar um projeto local
independente com PostgreSQL 17 e sem configurações externas, aplicar a candidata
apenas depois de confirmar identidade local. Comparar definições, não contagens;
validar owners/grantors/ACLs, schemas/roles da plataforma, extensions, Auth,
Storage, Realtime e dados de referência. Rodar todos os cenários sintéticos do
pedido e uma migration incremental isolada. Falhas devem ser registradas antes
de corrigir o SQL; não usar IF NOT EXISTS para escondê-las.

Só depois dessa validação reorganizar os históricos com hashes e atualizar seus
consumidores. Nenhuma movimentação ocorreu. Em produção, adoção continua bloqueada:
exige exportação atual para drift, backup completo com restauração demonstrada,
comparação da baseline validada e aprovação específica para registrar o ponto
inicial pelo mecanismo oficial sem executar o DDL novamente. Confirmar o novo
histórico e impedir replay. Rollback de histórico requer plano revisado, nunca
remoção automática de entradas ou objetos. Nenhuma dessas operações foi feita.

## 22. Organização física dos SQLs — execução autorizada independente do Docker

Movidos 26 SQLs da raiz para legacy/schemas, sem alterar nomes ou conteúdo.
Movidos três reparos versionados de diagnostics para maintenance:
martim_recovery_preview.sql, martim_restore_10000.sql e martim_restore_10256.sql.
O reparo local não rastreado lourenco_restore_battle_20261201.sql também foi
preservado em maintenance, sem inclusão no commit. Seu teste local recebeu apenas
atualização de caminho, também fora do commit, com cópia anterior privada.

Total físico: 30 arquivos; 29 movimentos de arquivos versionados e um local.
Atualizados os caminhos em test-xp-ledger.mjs, no teste local de recuperação e no
inventário deste relatório. README principal e README Supabase refletem a nova
estrutura. Os caminhos do inventário anterior agora apontam aos destinos atuais;
a origem histórica dos 26 arquivos é a raiz supabase e a dos quatro reparos é
supabase/diagnostics. Mapa individual e hashes antes/depois ficam preservados no
manifesto privado .hygiene-recovery.local/supabase-organization/manifest.json.

.temp recebeu regra de ignore e seu linked-project.json foi retirado apenas do
índice, preservando os bytes locais. Não houve remoção física de SQLs, backups ou
metadados. Nenhum outro resíduo teve comprovação suficiente para exclusão.
As 14 migrations, candidata, frontend e Edge Functions não foram alterados.

Docker continua necessário somente para executar/validar a baseline na stack
Supabase vazia, testar Auth/Storage/RLS ponta a ponta, comparar ambientes e provar
upgrade incremental. A organização física não depende dessas atividades e foi
executada sem qualquer conexão ou escrita em produção.

Validação desta reorganização: SHA-256 idêntico para os 30 SQLs movimentados;
nenhuma referência antiga encontrada nos arquivos relevantes não históricos;
nenhum SQL restante na raiz. Arquivos de migrations, baseline-candidate e Edge
Functions conferidos por hash sem alterações. Linked-project local preservado.
Passaram 124 testes Vitest (25 arquivos), 11 testes PostgreSQL de golpes, 32 de
XP e sete de recuperação, todos isolados de produção. Build passou em diretório
privado separado, com os avisos preexistentes de fontes e tamanho de bundle.
Não foi acessado o banco remoto nesta reorganização. Não houve remoção física
de arquivos nem criação de novo relatório. Arquivos locais não rastreados foram
preservados fora do commit.
