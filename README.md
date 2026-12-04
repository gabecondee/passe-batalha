# Passe de Batalha

Aplicação web que gamifica metas e hábitos nas áreas física, mental, espiritual,
profissional e financeira. Inclui missões, XP, habilidades, conquistas, batalhas
contra chefões, agenda, diário, treinos, alimentação, finanças, inventário, loja
e ranking. O frontend também funciona como PWA.

## Stack e arquitetura

React 18, TypeScript 5, React Router 6 e Vite 5 com React SWC. A interface usa
Tailwind CSS 3, shadcn/ui, Radix UI, Lucide, Framer Motion e Recharts. Há cache de
consultas com TanStack React Query e PWA com vite-plugin-pwa/Workbox. O backend
usa Supabase Auth, PostgreSQL/PostgREST, Storage e Edge Functions Deno.
Os testes usam Vitest, Testing Library e scripts PostgreSQL com PGlite.

O fluxo de entrada é `index.html` → `src/main.tsx` → `src/App.tsx`. As rotas são
declaradas em `App.tsx`; arquivos em `pages` não criam rotas automaticamente.
O ponto de entrada instala `safeDomMutations`, uma proteção por efeito lateral.

```text
src/
  assets/                 imagens importadas e metadados
  components/             interface compartilhada e componentes por módulo
  contexts/               autenticação, tema, progressão e batalhas
  data/                   catálogos e dados de apoio
  hooks/                  consultas, sincronização e operações dos módulos
  integrations/supabase/   cliente e tipos locais do banco
  lib/                    regras auxiliares, eventos, datas, imagens e treinos
  pages/                  telas e configurações
  services/               persistência e integrações específicas
  test/                   configuração compartilhada de testes
  types/                  contratos de domínio
public/                   URLs públicas, PWA e páginas legais
supabase/
  functions/              código das Edge Functions
  migrations/             histórico parcial de alterações do banco
  diagnostics/            consultas de diagnóstico e documentos históricos
  maintenance/            reparos e recuperação administrativa
  legacy/schemas/         26 SQLs históricos preservados
  baseline-candidate/     candidata fora do fluxo ativo, ainda não validada
scripts/
  diagnostics/            consultas e testes isolados
  maintenance/            otimização, backups e reparos (não executar em produção)
docs/                     procedimentos e relatórios históricos
```

Há acessos ao Supabase em hooks, contextos, páginas e serviços. A progressão
depende de funções e triggers do banco; caches e estados em `localStorage`
também fazem parte do comportamento existente. Não apagar dados locais como
forma de limpeza de código.

## Ambiente local

Requer Node.js e npm. A higienização de dezembro de 2026 foi verificada com
Node.js 24.21.0, npm 11.19.0 e instalação limpa via `npm ci`. O projeto não declara `engines`.

```sh
npm ci
npm run dev
```

O Vite usa a porta `8080`. Utilize um projeto Supabase de desenvolvimento com
schema compatível e uma conta de teste. Instalar as dependências não prepara o
banco, publica funções ou configura integrações.

O gerenciador oficial é **npm**, com `package-lock.json`. Os lockfiles Bun da
origem foram removidos após confirmar o fluxo npm e uma instalação limpa isolada.
Não adicionar lockfiles de outros gerenciadores. Regras para agentes: [AGENTS.md](AGENTS.md).

### Variáveis de ambiente

Copie `.env.example` para `.env.local` e preencha os valores de desenvolvimento.
O arquivo local é ignorado pelo Git; nunca versionar seus valores:

| Variável | Uso |
| --- | --- |
| `VITE_SUPABASE_URL` | URL do projeto Supabase usado pelo frontend |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Chave pública do mesmo projeto |

Variáveis `VITE_` são incorporadas ao frontend. Nunca use esse prefixo para
credenciais administrativas ou chaves privadas. Confirme o ambiente de destino
antes de gerar um build.

`VITE_SUPABASE_PROJECT_ID` e `VITE_GOOGLE_CALENDAR_CLIENT_ID` aparecem na
configuração local histórica, mas não têm consumo direto no frontend atual.
Alguns scripts antigos usam `VITE_SUPABASE_ANON_KEY`; confira cada script antes
de executá-lo, pois isso não substitui a variável exigida pelo cliente atual.

Os secrets do servidor ficam no ambiente das Edge Functions:

- `OPENAI_API_KEY`: geração de avatar, chefão e estimativa nutricional.
- `SUPABASE_URL`, `SUPABASE_ANON_KEY` e `SUPABASE_SERVICE_ROLE_KEY`: usados
  conforme a função; a chave administrativa nunca deve entrar no frontend.
- `GOOGLE_CALENDAR_CLIENT_ID`, `GOOGLE_CALENDAR_CLIENT_SECRET`,
  `GOOGLE_CALENDAR_ALLOWED_ORIGINS` e `GOOGLE_CALENDAR_TOKEN_KEY`: Google Agenda.
- `STRIPE_SECRET_KEY` e `STRIPE_WEBHOOK_SECRET`: webhook Stripe existente.

Scripts de imagens usam configuração privada separada com `SUPABASE_URL`,
`SUPABASE_SERVICE_ROLE_KEY` e, opcionalmente, `PYTHON_EXECUTABLE`. Consulte o
procedimento específico antes de executá-los.

## Comandos e validação

| Comando | Finalidade |
| --- | --- |
| `npm run dev` | Desenvolvimento com HMR e PWA local |
| `npm run build` | Build de produção em `dist` |
| `npm run build:dev` | Build no modo development |
| `npm run preview` | Servir o build localmente |
| `npm test` | Testes Vitest em `src` |
| `npm run test:watch` | Testes em modo observação |
| `npm run lint` | ESLint sem correções automáticas |
| `npm run typecheck` | Tipagem da aplicação, declarações sem uso e configuração Vite |
| `npm run validate` | Typecheck, lint, testes e build; interrompe no primeiro erro |

O build transpila TypeScript, mas não substitui a checagem de tipos. Existem
pendências de lint nas Edge Functions e de Fast Refresh; consulte o registro da higienização.

Os testes em `src` usam jsdom e simulações das integrações. Os scripts
`test-boss-trigger.mjs` e `test-xp-ledger.mjs` usam um módulo PGlite local,
recebido como argumento, e executam PostgreSQL em memória. Esse runtime não é
uma dependência declarada do projeto. O teste `google-calendar/index_test.ts`
exige Deno e não é executado pelo Vitest. Outros scripts de teste podem exigir
Python/Pillow ou ImageMagick; não presumir que `npm test` os inclui.

`dist/` é gerado pelo build de publicação. O PWA de desenvolvimento usa
`node_modules/.cache/passe-batalha-pwa/`. O preview e a publicação usam uma
saída de produção gerada previamente.

### Organização da raiz

| Local | Finalidade |
| --- | --- |
| `index.html`, `package.json`, `package-lock.json` | Entrada Vite, comandos e instalação reproduzível |
| `vite.config.ts`, `tsconfig.json`, `components.json` | Descoberta do Vite, projeto TypeScript dos editores e marcador do shadcn/ui |
| `config/` | ESLint, PostCSS, Tailwind, Vitest e projetos TypeScript da aplicação e ferramentas |
| `vercel.json`, `public/.htaccess` | Regras de hospedagem por plataforma |
| `src/`, `public/`, `supabase/`, `scripts/`, `docs/` | Código, recursos públicos, banco, executores e documentação |

No Windows, o diretório privado externo padrão é
`%LOCALAPPDATA%\PasseBatalha`; em outros sistemas é
`~/.local/share/PasseBatalha`. Use `PASSE_BATALHA_PRIVATE_DIR` para informar
outro diretório privado preparado com acesso restrito. `recovery/` guarda
snapshots e evidências; `storage/` guarda material de restauração do Storage;
`tools/` guarda ferramentas isoladas. A configuração administrativa fica em
`secrets/.env.storage-production` e é fornecida por caminho explícito aos scripts.
Diagnósticos limpam os próprios temporários. O otimizador local só grava
um relatório JSON quando recebe `--report` com um caminho explícito.

## Integrações e deploy

- **Supabase:** sessão, dados com RLS e Storage para avatares/retratos.
- **OpenAI:** funções `generate-avatar`, `generate-boss` e `estimate-nutrition`.
- **Google Calendar:** função `google-calendar`, OAuth e tokens no servidor.
- **Assinaturas:** o frontend ativo consulta `cakto_subscriptions`. Também há
  código histórico Stripe e uma página Paywall fora das rotas atuais que chama
  `create-checkout-session`, função ausente neste repositório. O ambiente remoto
  precisa ser reconciliado antes de remover ou alterar esses recursos.

O deploy estático conhecido para Apache/LiteSpeed publica o conteúdo de `dist`,
incluindo o arquivo oculto `.htaccess`, para permitir abrir diretamente as rotas
React. `vercel.json` contém regras alternativas para a Vercel; não é aplicado
pelo Apache. Verifique rotas em janela privada, sem service worker antigo.

O build deve receber as variáveis do ambiente correto. Frontend e Edge Functions
têm publicações separadas. Não executar SQLs nem publicar funções como efeito
colateral de limpeza local. Não há pipeline CI/CD versionado identificado.

Procedimentos específicos:

- [Deploy estático e recarregamento das rotas](docs/hostinger-spa-deploy.md).
- [Configuração da integração Google Agenda](docs/google-calendar-setup.md).
- [Otimização e backup de imagens](docs/optimize-supabase-images.md).
- [Publicação da otimização](docs/image-optimization-rollout.md).

## Supabase: organização e limites conhecidos

Existem 14 migrations, 26 SQLs históricos em `supabase/legacy/schemas` e scripts de
diagnóstico/reparo. Esse conjunto ainda não é uma sequência única e comprovada
de instalação do banco. Há prefixos de migrations repetidos, definições
sobrepostas e tabelas necessárias criadas fora de `migrations`.

Não executar todos os SQLs em ordem alfabética. Há scripts históricos com
`DROP TABLE` em `legacy/schemas` e reparos de escrita em `maintenance`. A ordem real
dos SQLs aplicados manualmente e o histórico de cada ambiente ainda precisam
ser confrontados com `supabase_migrations.schema_migrations` e o catálogo real.
Migrations e SQLs foram preservados nesta higienização.

## Problemas conhecidos e documentação histórica

- Os tipos em `src/integrations/supabase/types.ts` foram gerados oficialmente do
  schema público de `rxkppgpujtxluqyygbvk` em 03/12/2026, via MCP confirmado como
  `supabase_read_only_user`, com transações somente leitura. Gerar novamente
  pelo mecanismo oficial após alterações de schema; não editar contratos fictícios.
- Permanecem dois erros de lint nas Edge Functions e avisos de Fast Refresh em
  módulos que exportam componentes junto com hooks/utilitários. O comando completo
  continua sinalizando essas pendências; nenhuma regra foi desativada nesta etapa.
  Duas supressões antigas de hooks ainda exigem revisão dos fluxos de conquistas
  e conclusão automática de treino. Resultados e limites estão no
  [registro da higienização](docs/higienizacao-2026-12-02.md).
- O build ainda alerta sobre o tamanho do chunk principal. Medir a carga inicial
  e o efeito no PWA antes de dividir o código por rota.
- A tipografia publicada usa as pilhas de fontes do CSS e do Tailwind, com as
  fontes de fallback do sistema. O import antigo do Google Fonts era descartado
  pelo build. Reintroduzi-lo carrega fontes diferentes e altera a aparência.
- Os módulos abandonados confirmados foram removidos. Restam declarações locais
  em revisão e originais necessários à regeneração em `src/assets`; o original
  sem consumidor identificado fica em `src/assets/originals`. Ausência de import
  isoladamente não autoriza exclusão. URLs de `public` foram preservadas.
- `/onboarding-preview` está ativa, apesar do comentário “Dev-only”.
- Pagamentos, OAuth real, geração paga e fluxos autenticados exigem validação
  própria em ambiente seguro; testes locais não comprovam o deploy remoto.

[Auditoria de julho](docs/audit-report.md),
[auditoria inicial dos golpes](docs/auditoria-golpes-boss.md),
[investigação de outubro](docs/investigacao-boss-20261015.md) e
[medição de egress](docs/egress-audit-2026-10-17.md) são registros históricos,
não descrições completas do estado atual. `docs/features-pendentes.md` e
`docs/legacy-lovable-plan.md` são anotações de planejamento, não requisitos confirmados.

Os demais documentos descrevem intervenções ou procedimentos específicos;
suas instruções SQL não autorizam reaplicação. Consulte o
[registro da higienização](docs/higienizacao-2026-12-02.md) para o escopo,
as validações e as pendências desta etapa.
