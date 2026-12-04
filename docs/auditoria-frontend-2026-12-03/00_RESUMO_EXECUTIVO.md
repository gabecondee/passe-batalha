# Resumo executivo da auditoria visual e frontend

Data: 03/12/2026 · Escopo: diretório de trabalho atual, incluindo alterações locais preexistentes.

Evidências `arquivo:linha` referem-se à numeração observada nesta auditoria. **Análise estática não equivale a validação visual ou funcional em produção.** Metodologia, limitações e verificações: [resumo executivo](00_RESUMO_EXECUTIVO.md).

## Conclusão

A aplicação tem arquitetura de estilização **parcialmente centralizada**: tokens globais e primitivas reutilizáveis convivem com paletas próprias, efeitos e regras visuais espalhadas. Há **seis temas escuros e nenhum Light Mode implementado**. Centralizar a identidade e reduzir a dois modos é tecnicamente viável, mas uma mudança global de cores não cobre toda a interface e pode interferir em fluxos com forte acoplamento entre estado e apresentação. Esta auditoria não escolhe nova paleta, biblioteca ou arquitetura e não implementa alterações.

## Principais números

| Métrica | Resultado | Método / limite |
| --- | --- | --- |
| Arquivos fonte no corpus | 151 | src .ts/.tsx/.css, sem testes/setup; diretório de trabalho |
| Arquivos de página | 36 | 36 módulos; Dashboard indireto em Index |
| Declarações de rota | 37 | src/App.tsx:62–98; 3 dinâmicas, 1 alias e 1 wildcard |
| Rotas explicitamente protegidas | 27 | Auth + assinatura; erro de consulta permite passagem |
| Módulos de componentes | 59 | 40 domínio/layout/controle + 19 ui; componentes locais também catalogados |
| Páginas com MainLayout | 27 | Imports diretos; não é layout de Route com Outlet |
| Providers locais | 4 | Auth, Theme, Game e Boss; além de Query/Tooltip externos |
| Temas | 6 | hunter, azul, berserker, arcane, nature, minimal; todos escuros |
| CSS em src | 1 | src/index.css; nenhum CSS Module encontrado |
| style={ | 190 | Matches lexicais em 31 arquivos, incluindo geometria/dados |
| Cores hex | 122 | Matches lexicais em 24 arquivos; não são 122 violações únicas |
| gradient / glow ou neon / blur | 209 / 138 / 59 | Matches textuais, não efeitos renderizados |
| Valores arbitrários candidatos | 727 | Expressão lexical; repetições e comentários incluídos |
| Achados documentados | 21 | 8 de severidade alta, 9 média e 4 baixa; nenhum crítico demonstrado |
| Testes existentes | 147 testes em 31 arquivos aprovados | Vitest local; não prova fluxos reais ou aparência |
| Screenshots / páginas visualmente validadas | 0 / 0 | Automação falhou; análise visual não realizada |

## Achados de maior impacto

- Tokens não governam todas as cores: radares, loja, onboarding, páginas públicas e feedback mantêm paletas próprias (DV-01).
- ThemeContext persiste IDs locais sem validação runtime; Sonner consulta uma segunda convenção de temas (DV-02/03).
- Modais customizados e cards clicáveis não têm contrato uniforme de acessibilidade; idioma do documento e pares de contraste exigem revisão (DV-04/05/06/18).
- A prévia descrita como dev-only/sem persistência não está isolada no roteador e reutiliza o wizard com efeitos (DV-08).
- Onboarding, treino, batalhas e economia têm elevado risco de regressão numa mudança de estrutura visual (DV-09/10).
- Controle de período do Ranking muda seleção/animação, sem mudar a consulta ou filtrar a lista (DV-15).
- Build informa ordem inválida de @import de fontes e bundle principal grande; lint tem falhas existentes (DV-14/16/19).

## Entregáveis e leitura

- [01_ARQUITETURA_FRONTEND.md](01_ARQUITETURA_FRONTEND.md)
- [02_INVENTARIO_PAGINAS_ROTAS.md](02_INVENTARIO_PAGINAS_ROTAS.md)
- [03_INVENTARIO_COMPONENTES.md](03_INVENTARIO_COMPONENTES.md)
- [04_ARQUITETURA_ESTILIZACAO.md](04_ARQUITETURA_ESTILIZACAO.md)
- [05_AUDITORIA_TEMAS.md](05_AUDITORIA_TEMAS.md)
- [06_IDENTIDADE_VISUAL.md](06_IDENTIDADE_VISUAL.md)
- [07_LAYOUTS_NAVEGACAO.md](07_LAYOUTS_NAVEGACAO.md)
- [08_MAPEAMENTO_FUNCIONAL.md](08_MAPEAMENTO_FUNCIONAL.md)
- [09_ACESSIBILIDADE_RESPONSIVIDADE.md](09_ACESSIBILIDADE_RESPONSIVIDADE.md)
- [10_DIVIDA_TECNICA_VISUAL.md](10_DIVIDA_TECNICA_VISUAL.md)
- [11_VIABILIDADE_REESTRUTURACAO.md](11_VIABILIDADE_REESTRUTURACAO.md)

## Metodologia e abrangência

Leitura de AGENTS.md, documentação operacional existente, package.json/lock, entradas/configurações, todas as páginas e módulos de componentes, CSS/temas, contextos/hooks/serviços e referências locais de banco. Grafo e inventários extraídos por AST TypeScript (imports, JSX, props nomeadas, handlers e atributos), complementados por leitura de implementação e buscas rg. Contagens lexicais reproduzíveis e limites no documento 06; inventário de imports não equivale a reachability runtime e inclui imports de tipo. Evidência, hipótese e não verificado estão separados nos diagnósticos.

Auditoria do estado atual com alterações locais preexistentes, sem checkout/revert/commit. Relatório de julho é histórico e foi tratado como tal. Não foram inspecionados ou reproduzidos conteúdos de .env ou credenciais, nem realizadas consultas no banco, DDL/DML/RPC, deploy, push ou merge. Skill Supabase aplicada apenas ao levantamento de contratos disponíveis no repositório; changelog consultado como exigido pela skill, sem mudança de SDK/CLI. As conclusões sobre a aplicação são fundamentadas no código local.

## Verificações executadas

### Build

`npm run build`: **aprovado**, exit 0. Vite 5.4.21, 3941 módulos. Avisos: @import de Google Fonts após outras regras; chunk JS 1807,54 kB (gzip 515,04 kB), CSS 147,51 kB (gzip 21,30 kB); PWA gerou service worker. Saídas ignoradas em dist não são código alterado e não serão versionadas.

### Vitest

`npm test`: **31 arquivos, 147 testes aprovados**, exit 0. Inclui auth/guarda, economia, XP, missões, batalhas, calendário, finanças, refeições, serviços e avatares. Stderr contém falhas simuladas de persistência e avisos de future flags do React Router; a suíte passou. Não foi criada dependência ou teste novo pela auditoria.

### Lint

`npm run lint`: **reprovado**, exit 1; 2 erros no-explicit-any (generate-boss:518 e stripe-webhook:100) e 11 warnings react-refresh/only-export-components em button, sonner e contextos. São baseline do diretório de trabalho, sem ocultação ou correção nesta auditoria.

### Typecheck oficial

`npm run typecheck`: **aprovado**, exit 0; executa tsc da aplicação com `--noUnusedLocals --noUnusedParameters` e tsc da configuração. O script foi adicionado ao repositório por mudanças externas durante a auditoria. As quatro verificações foram executadas separadamente, pois validate interromperia no erro já conhecido de lint.

### TypeScript da aplicação

`node_modules/.bin/tsc.cmd -p tsconfig.app.json --noEmit`: **aprovado**, exit 0. Configuração tem strict=false/noImplicitAny=false; aprovação não equivale a tipagem estrita.

### TypeScript da configuração

`node_modules/.bin/tsc.cmd -p tsconfig.node.json --noEmit`: **aprovado**, exit 0. O include atual abrange vite.config.ts; não comprova checagem estrita de toda configuração do repositório ou das Edge Functions.

### Referências, documentação e revisão Git

Buscas por rotas, imports, cores, temas, banco local e acessibilidade; validação de referências arquivo:linha e links dos documentos; comparação de hashes e Git no encerramento. Resultado final de integridade será registrado abaixo após a conferência. Sem mudanças SQL ou caminhos da aplicação, não houve teste PostgreSQL isolado.

### Inspeção local e screenshots

Vite iniciou em http://127.0.0.1:8080. Browser Use não acessou loopback (net::ERR_CONNECTION_TIMED_OUT); tentativa de selecionar Brave no Windows retornou unknown or expired node_repl continuation. Não houve login, clique em fluxos remotos nem submissão. **Nenhuma página/tema/resolução foi visualmente validada; nenhum screenshot foi obtido.** Não há evidência visual de contraste, overflow, fontes ou cache/PWA.

## Limitações e pendências

- Schema/banco remoto, permissões/RLS reais, usuários, dados, assinaturas e integrações externas não foram inspecionados. Ausência de coluna de tema é resultado local, não auditoria do banco.
- Auth, pagamentos, OAuth, uploads, geração de avatar/boss/nutrição e estados com dados reais não foram executados; somente código/testes existentes.
- Não foi instalado/atualizado pacote. Dependências existentes foram reutilizadas; npm ci não foi necessário e não foi executado por restrição expressa de não instalar.
- Não houve axe, leitor de tela, medição de pixels, teste de teclado/zoom, cobertura visual ou prova de que CSS candidato esteja morto.
- Contraste é cálculo dos tokens opacos; a página real usa gradientes/transparência/arte.
- Inventário se concentra no frontend; funções backend foram lidas por referência/diagnósticos, sem auditoria integral de segurança ou negócio.
- Pendências operacionais desta auditoria estão registradas em docs/higienizacao-2026-12-02.md, que já registra o baseline/manutenção atual; não criar relatórios paralelos adicionais.

## Integridade e evolução do baseline

O repositório recebeu mudanças externas durante a execução: o status inicial tinha dezenas de arquivos de aplicação modificados; na retomada o HEAD era e43d9be (gate de typecheck), após 3349eeb (resumo de atraso da agenda). Essas mudanças não foram feitas nem revertidas pela auditoria. A documentação foi gerada novamente a partir dos arquivos atuais. A primeira rodada passou em 145 testes/30 arquivos; a rodada final passou em 147 testes/31 arquivos; os dois erros e 11 warnings de lint permaneceram.

A lista de operações desta auditoria contém apenas leitura, verificações, dois executores temporários posteriormente removidos, os 12 documentos e uma anotação no documento operacional existente. Não houve edição em src, public, package/lock/configurações ou SQL. Na fase final foram comparados por SHA-256 413 arquivos preexistentes: a única diferença foi a anotação intencional em docs/higienizacao-2026-12-02.md. Nenhum arquivo de src, public, package/lock/configurações ou SQL mudou nessa comparação. Os 12 documentos novos são o restante da entrega. Os dois executores temporários foram removidos.

Revisão documental: 12 documentos; 1.702 referências arquivo:linha apontam para arquivos existentes e linhas válidas; 23 links relativos resolvem. Essa conferência verifica o endereço da evidência; não substitui a leitura técnica feita nas análises. git diff --check não apresentou erros (apenas avisos de normalização LF/CRLF). Status preservado: .gitignore e src/hooks/useSubscriptionStatus.ts já estavam alterados na retomada, e os arquivos privados de diagnóstico/reparo já existiam; não foram adicionados ao Git, removidos ou modificados por esta auditoria. A comparação de hashes cobre a fase final; não é uma comparação contínua com o primeiro HEAD, que recebeu alterações externas. Não há listener TCP na porta 8080 no encerramento.
