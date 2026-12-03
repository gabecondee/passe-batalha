# Regras do projeto

- Gerenciador oficial: npm; manter somente package-lock.json e usar npm ci.
- Preservar alterações locais e arquivos privados. Nunca versionar .env, tokens,
  dumps brutos, backups, caches, node_modules ou saídas de build.
- Raiz: somente pontos de entrada, documentação principal e configurações exigidas
  pelas ferramentas. Não abandonar testes, patches ou arquivos experimentais nela.
- Manter configurações na localização convencional da ferramenta. Só introduzir
  config/ quando houver ganho operacional sem flags extras nos fluxos existentes.
- dist/ e dev-dist/ são saídas descartáveis. Usar o temporário do sistema
  para testes isolados e .tmp/ para ferramentas locais ou saídas regeneráveis.
  Guardar evidências e snapshots em .hygiene-recovery.local/ e material de
  restauração do Storage em .storage-image-optimization/, ambos privados.
- src/pages define telas; rotas são explícitas em src/App.tsx. Reutilizar os
  componentes atuais em src/components antes de criar novos. Não reconstruir a
  arquitetura nem alterar regras/visual como efeito colateral de manutenção.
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
