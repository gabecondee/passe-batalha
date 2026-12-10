# Supabase — operação local e baseline

## Estado atual

`baseline-candidate/20261203000415_initial_schema.sql` é uma **candidata não
executada nem validada**, fora de `migrations/`. Não aplicar em produção.
O identificador foi gerado por `supabase migration new initial_schema` da CLI
3.5.0 em projeto temporário; usa o relógio UTC da CLI, não uma data histórica.
Origem: catálogos de produção consultados exclusivamente pelo MCP
`supabase-auditoria`, papel `supabase_read_only_user`, leitura habilitada.
A captura ocorreu em 02/12/2026 no horário de São Paulo.

O SQL contém definições reais de 30 tabelas (259 colunas), view com seis colunas,
97 defaults, 72 constraints, 43 índices (os associados a constraints são criados
por elas), 11 funções, oito triggers, 85 políticas e configuração de dois buckets.
Inclui owners dos objetos públicos, grants explícitos, ACLs de schemas e default
privileges de public/storage. Valores de referência não foram exportados.

É uma reconstrução a partir de catálogos, **não um pg_dump**. A captura principal
foi uma consulta; ACLs complementares foram obtidas em outra consulta. Ainda é
necessário confrontar a candidata com exportação oficial consistente, validar
grantors, atributos de schemas/roles, dependências e diferenças da stack local.
O manifesto registra hash e verificações estáticas, não equivalência executada.

## Diretórios preservados

- `migrations/`: 14 arquivos históricos; não foram substituídos.
- `functions/`: Edge Functions existentes, sem alterações.
- `legacy/schemas/`: os 26 SQLs históricos antes localizados na raiz, com nomes
  e bytes preservados; não executar automaticamente.
- `diagnostics/`: consultas de diagnóstico e documentos de incidentes.
- `maintenance/`: reparos e recuperação que podem escrever dados, incluindo
  scripts com rollback de prévia; não executar em produção sem autorização.
- `.temp/`: metadados locais preservados, ignorados pelo Git.
- `baseline-candidate/`: preparação isolada; não participa da execução automática.

Não executar os SQLs históricos em lote. A separação estrutural foi autorizada
independentemente da validação; as 14 migrations ativas permanecem intactas.
Cópias brutas e metadados privados ficam em `recovery/` no diretório privado
externo indicado no [README do projeto](../README.md).

## Ferramentas

A CLI 3.5.0 foi obtida em cache npm isolado; package.json e lockfiles da aplicação
não foram alterados. Não executá-la na raiz neste workspace: a versão encontrou
erro ao interpretar o `.env` existente. O arquivo não foi alterado. Usar diretório
temporário independente e `--workdir` explícito, conforme a ajuda dessa versão.

Docker, psql e pg_dump 17 não foram encontrados. Para o proprietário preparar o
Windows, instalar Docker Desktop pelo instalador oficial ou, após autorizar os
serviços e requisitos de virtualização:

```powershell
winget install --exact --id Docker.DockerDesktop
```

Iniciar Docker Desktop manualmente e confirmar `docker version`. Nenhum serviço
ou recurso de virtualização foi instalado/habilitado por esta etapa. Clientes
PostgreSQL 17 podem ser usados em container isolado, sem instalação global:

```powershell
docker run --rm postgres:17 psql --version
docker run --rm postgres:17 pg_dump --version
```

Esses comandos apenas verificam ferramentas; não fornecem credenciais remotas.
Não copiar URL/chaves da aplicação de produção para a stack descartável.

## Validação a executar quando Docker estiver disponível

1. Criar uma pasta temporária nova, fora do projeto, sem `.env` ou vínculo remoto.
2. Com a CLI 3.5.0, conferir `init --help`, `start --help` e `migration up --help`.
3. Executar `supabase init --workdir <pasta-descartavel>`. Revisar o config.jsonc
   gerado: identidade local exclusiva, PostgreSQL 17, integrações externas
   desabilitadas e nenhuma credencial de produção. Não usar `init --force` aqui.
4. Iniciar `supabase start --workdir <pasta-descartavel>` **sem a candidata ainda**;
   confirmar host loopback/container, identidade, versão e credenciais locais.
5. Copiar somente a candidata para `supabase/migrations` dessa pasta temporária;
   executar `supabase migration up --workdir <pasta-descartavel>`, sem `--remote`.
6. Comparar definições completas, owners/ACLs, defaults, constraints/índices,
   funções, triggers, policies, buckets e Realtime com a captura revisada.
7. Executar usuários sintéticos e os cenários de domínio, RLS e Storage previstos
   na seção 21 do relatório; aplicar migration incremental de teste apenas local.

Esses passos ainda **não foram executados**. Não mascarar falhas com
IF NOT EXISTS nem corrigir contratos silenciosamente. As extensões pgcrypto e
uuid-ossp usam IF NOT EXISTS porque podem ser provisionadas pela plataforma;
suas versões/schema precisam ser conferidos. Não recriar internos Auth/Storage,
roles Supabase, Vault ou outras extensões provisionadas como tabelas da aplicação.

## Seeds e configurações externas

Não existe seed novo nesta etapa. Regras XP e catálogos locais são fontes a
comparar, não prova dos registros atuais de produção. Qualquer leitura remota
de catálogos exige aprovação de tabela, colunas e filtro; a lista proposta está
no relatório. Nunca exportar usuários, assinaturas, ledger ou payloads.
Definições dos buckets são configuração estrutural, não cópia dos arquivos.

Auth redirects, OAuth, secrets das Edge Functions, configurações Cakto/Stripe,
webhooks externos e arquivos do Storage não são restaurados pela baseline.
Nenhuma função externa deve ser publicada ou acionada no ambiente descartável.

## Evolução e adoção futura

### Histórico diário de energia

A migration [20261205191644_add_user_energy_checkins.sql](migrations/20261205191644_add_user_energy_checkins.sql)
cria o histórico e a função usada na confirmação do check-in. Aplicar o arquivo
uma vez no projeto principal antes de usar o novo fluxo conectado a ele. O
histórico começa vazio e passa a receber as novas confirmações.

O SQL foi validado em PostgreSQL 17.5 descartável com a definição de `profiles`,
as políticas de perfil e o trigger de XP da baseline. Foram verificados os
filtros por datas, o intervalo de notas de 0 a 10, a permissão por conta, a
repetição no mesmo dia, o ajuste manual, o rollback e a exclusão em cascata.
A confirmação autenticada pela Data API do projeto principal fica pendente
até a aplicação da migration. Após a aplicação, regenerar os tipos oficiais
do schema para incorporar o contrato incremental de energia.

### Horário opcional em missões

A migration [20261205195224_add_mission_daily_time.sql](migrations/20261205195224_add_mission_daily_time.sql)
adiciona `missions.daily_time`, um horário local opcional em horas e minutos.
Depois de aplicar o arquivo, abra **Missões**, escolha uma área e crie duas
missões, uma com horário e outra sem. Recarregue a página e abra o resumo de
cada missão para conferir o resultado.

O SQL foi validado em PostgreSQL 17.5 descartável com a estrutura de `missions`,
as políticas de acesso da baseline e o trigger de XP com destino sintético.
Foram conferidos os registros antigos, os limites do horário e o isolamento por
conta. A validação autenticada no banco principal e a regeneração dos tipos
oficiais ficam pendentes até a aplicação da migration.

### Etapas do dia em missões

A migration [20261206124515_add_mission_daily_steps.sql](migrations/20261206124515_add_mission_daily_steps.sql)
vem depois da migration de horário de missões. Ela cria as etapas e as marcações
por data, e salva a nova missão com as etapas em uma única transação.

Depois de aplicar, crie uma missão com etapas e abra o resumo em um dia previsto.
Marque uma etapa, recarregue e confira se o check persistiu. Em outro dia
previsto, confira que as etapas começam desmarcadas. Use **Concluir ação diária**
para confirmar a conclusão e conferir o XP. Missões sem etapas usam o fluxo
normal de criação e conclusão.

O PostgreSQL 17.5 descartável validou a criação atômica, a repetição de pedidos,
o isolamento por conta, a separação por data e o trigger de XP com destino
sintético. A validação autenticada e a regeneração dos tipos oficiais ficam
pendentes até a aplicação da migration no projeto principal.

### Edição das etapas do dia

A migration [20261207220410_version_mission_daily_steps.sql](migrations/20261207220410_version_mission_daily_steps.sql)
depende das migrations de horário e de etapas. As tabelas e as permissões do
checklist anterior permanecem disponíveis para clientes antigos. Uma tabela
adicional guarda as listas editadas e suas marcações por data. A nova lista
passa a valer no próximo dia programado dentro do prazo da missão. Os dias
anteriores continuam usando a lista que estava em vigor, com suas marcações.

Para validar no projeto principal, edite uma missão com duas etapas. Confira
renomear, remover e adicionar pelo lápis. Repita com uma etapa já marcada hoje
e confira a lista original no resumo de hoje e a nova lista no próximo dia
programado.
O teste no projeto principal é posterior à aplicação da migration.

### Baseline candidata

Novas migrations devem usar o identificador único gerado pela CLI e ser testadas
na stack descartável. Os schemas e reparos já foram separados preservando hashes.
Após equivalência e testes, avaliar a transferência das 14 migrations históricas
e atualizar seus consumidores; somente então promover a candidata.
Não executar `db push`, `db pull`, repair ou baseline em produção nesta etapa.

Adoção em produção exige aprovação específica: repetir captura para detectar
drift, backup completo com restauração demonstrada, equivalência confirmada e
registro do ponto inicial pelo mecanismo oficial **sem reaplicar o SQL**.
Verificar depois o histórico e impedir replay. Falhas de registro exigem um plano
de recuperação previamente revisado; não remover entradas/objetos automaticamente.

Resultados e pendências: [auditoria existente, seção 21](../docs/auditoria-supabase.md).
Ferramentas: https://supabase.com/docs/guides/local-development/cli/getting-started
