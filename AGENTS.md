# Regras do projeto

- Gerenciador oficial: npm; manter somente package-lock.json e usar npm ci.
- Preservar alterações locais e arquivos privados. Nunca versionar .env, tokens,
  dumps brutos, backups, caches, node_modules ou saídas de build.
- Raiz: somente pontos de entrada, documentação principal e configurações exigidas
  pelas ferramentas. Não abandonar testes, patches ou arquivos experimentais nela.
- Usar config/ para configurações secundárias. Manter os pontos de descoberta
  do editor, Vite, shadcn/ui e hospedagem na raiz.
- dist/ é a saída descartável de publicação. O PWA de desenvolvimento usa
  node_modules/.cache/passe-batalha-pwa/. Usar o temporário do sistema
  para testes isolados e limpar ao encerrar. Guardar recuperação, credenciais
  administrativas e ferramentas privadas em diretório externo com acesso
  restrito, indicado por PASSE_BATALHA_PRIVATE_DIR ou pelo padrão do README.
- src/pages define telas; rotas são explícitas em src/App.tsx. Reutilizar os
  componentes atuais em src/components antes de criar novos. Não reconstruir a
  arquitetura nem alterar regras/visual como efeito colateral de manutenção.
  Exceção: tarefas explícitas de design system (seção abaixo), em que o catálogo
  de docs/design-system/COMPONENTS.md substitui os componentes legados duplicados.
- scripts/diagnostics: consultas e testes isolados. scripts/maintenance: backups,
  otimização e reparos. Rodar da raiz; resolver arquivos relativos ao módulo.
  Documentos operacionais ficam em docs, não misturados aos executores.
- Componentes/páginas usam PascalCase; hooks useNome; demais utilitários seguem
  os nomes existentes. Scripts novos usam nomes descritivos em kebab-case.
- src/assets contém recursos importados e originais de regeneração. public contém
  URLs públicas estáveis: não remover/renomear recursos referenciáveis pelo banco
  ou por clientes externos. Só deduplicar com hash e consumidor canônico conferidos.
- Supabase: históricos em legacy/schemas, consultas em diagnostics, reparos em
  maintenance. Não executar históricos automaticamente. As 14 migrations ativas
  e a candidata permanecem separadas até validação e aprovação da adoção.
- Criar migrations pelo comando oficial da CLI, com identificador único e nome
  snake_case; validar primeiro em stack descartável. Nunca atribuir datas antigas.
- Produção: somente leitura autorizada via supabase-auditoria. Não executar DDL,
  DML, RPCs com efeitos, migrations, db pull/push/reset, repair, deploy, push ou
  merge sem autorização específica. Não usar chaves reais no ambiente descartável.
- Após mudanças: build, Vitest, lint, TypeScript da aplicação/configuração, busca
  de referências e revisão Git. Mudanças SQL/caminhos também exigem testes
  PostgreSQL isolados. Comparar diagnósticos com o baseline, sem ocultar problemas.
- Build/testes não comprovam fluxos autenticados, pagamentos, OAuth ou aparência.
  Informar o que foi efetivamente validado. Registrar pendências no documento
  existente, sem multiplicar relatórios.
- Qualidade: executar npm run typecheck, npm run lint, npm test e npm run build;
  npm run validate reúne essas verificações e interrompe no primeiro erro.
  Não introduzir diagnósticos de compilação, lint ou declarações sem uso.
- Não mascarar erros com any, as any, ts-ignore/nocheck, casts sem validação,
  assertions de nulabilidade, regras desativadas, exclusões ou testes enfraquecidos.
  Preservar regras de negócio e adicionar regressões para correções relevantes.
- Tipos Supabase são gerados oficialmente pelo schema do projeto confirmado,
  usando somente leitura verificável. Não inventar tabelas/colunas no arquivo
  gerado; contratos de domínio e validações de JSON ficam separados.
- Encerrar tarefas removendo temporários descartáveis; preservar backups
  necessários em diretórios privados ignorados. Transferências externas exigem
  destino aprovado e comparação de integridade antes de remover originais.

# Design system (refatoração visual em andamento)

O app está migrando para um design system único: clean, moderno, minimalista, com calor de jogo.
O código legado ainda tem cores literais, glow, gradientes e componentes duplicados; não os imite.
Tarefas de UI seguem esta seção **além** das regras acima (as regras acima prevalecem em caso de conflito).

## Leitura obrigatória antes de qualquer alteração de UI

Em docs/design-system/: DESIGN.md (direção visual, tokens, proibições), COMPONENTS.md (catálogo),
CONVENTIONS.md (nomes, textos, glossário), STRUCTURE.md (onde cada coisa vive), UX.md (princípios,
padrões confusos, níveis A/B/C). Em docs/design-system/migration/: MIGRATION.md (plano, status e
definição de "pronto") e UX_AUDIT.md (diagnóstico por módulo). Se a tarefa citar uma página já
migrada, leia o código dela e siga o mesmo padrão.

## Regras da refatoração visual

1. Só tokens e escala: nada de cor literal (#fff, rgb(), hsl() sem var), paleta Tailwind
   (bg-red-500), valor arbitrário (h-[37px]) ou sombra customizada.
2. Proibido: neon, glow, text-shadow, gradiente decorativo, blur decorativo, animação em loop,
   uppercase/tracking-wide.
3. Só componentes do catálogo (ui/, game/, layout/). Faltou um? Pare e pergunte antes de criar.
   Não escreva card, modal, botão, filtro ou stepper local.
4. Temas: somente claro, escuro e automático.
5. Uma cor, um significado (DESIGN.md §3). Área/raridade só em ícone, badge ou barra; dificuldade
   por pips, sem matiz.
6. Textos em português do Brasil, sentence case, botões com verbo no infinitivo, termos do glossário.
7. Lógica intocada: tarefa visual não altera hooks de dados, queries/mutations, contratos e tipos
   Supabase, contextos (GameContext, BossContext, AuthContext), serviços, regras de XP/economia.
8. Rotas estáveis: não renomear nem remover URLs; se necessário, deixar redirecionamento e avisar.
9. Toda tela com dados trata carregando, vazio e erro (PageState).
10. Acessibilidade: button/a para interativos, alvo >= 44px, foco visível, modais via
    ResponsiveDialog, prefers-reduced-motion respeitado.
11. Escopo: uma página/tarefa por vez. Remover apenas o que ficou sem uso por causa da mudança
    (confirmar com busca de referências).
12. Exceção à trava (comentário "design-ignore: motivo") só para recurso de marca ou ativo estático,
    com justificativa, e sempre listada no relatório. Não usar para esconder violação; o baseline
    de scripts/diagnostics/design-baseline.json só pode diminuir.

## Níveis de mudança (docs/design-system/UX.md §5)

- A (visual): executar.
- B (estrutura de tela): propor no formato do UX.md, aguardar "ok", depois executar.
- C (navegação, arquitetura, rotas): só com aprovação explícita, nunca junto de migração visual.
Padrão confuso fora do escopo: registrar como proposta no relatório, não corrigir por conta própria.

## Validação

npm run validate (typecheck, lint, test, build) e npm run check:design (o arquivo migrado deve
ter 0 violações). Conferir em 375, 768 e 1280px, nos temas claro e escuro. Como build e testes não
comprovam aparência, informar o que não foi verificado visualmente e sugerir as capturas a comparar.

## Relatório final

Resposta da tarefa (não criar arquivos de relatório; pendências vão em migration/MIGRATION.md):
arquivos alterados, componentes usados, removidos, itens da "definição de pronto" (ok/não),
desvios dos documentos, propostas B/C encontradas, exceções design-ignore usadas.

## Fora do escopo visual (abrir à parte, não corrigir junto)

Política de falha da assinatura em ProtectedRoute, /onboarding-preview público, tratamento de
falha de leitura de perfil/finanças/diário/refeições. Ver docs/design-system/migration/UX_AUDIT.md §8.
