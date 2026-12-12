# PROMPTS.md — Prompts prontos para o agente

> Um chat por tarefa. Cole o prompt, troque o que está entre `[colchetes]`. Todos assumem que `AGENTS.md` está na raiz e os documentos em `docs/design-system/` (os de `migration/` são o plano temporário).

## 0. Instalar os documentos (uma vez)

```
Confirme que existem, sem alterar o conteúdo:
- AGENTS.md na raiz
- docs/design-system/: README, DESIGN, COMPONENTS, CONVENTIONS, STRUCTURE, UX
- docs/design-system/migration/: MIGRATION, UX_AUDIT, PROMPTS (e audit/ com os relatórios 00–07)
- scripts/diagnostics/check-design.mjs

Depois: adicione "check:design": "node scripts/diagnostics/check-design.mjs" aos scripts do package.json,
rode `npm run check:design -- --update-baseline` e me mostre o resultado de
`npm run check:design -- --report`. Não altere mais nada.
```

## 1. Tarefa de fundação (T1–T6)

```
Execute a tarefa [T1 Tokens e tema] de docs/design-system/migration/MIGRATION.md.

Leia antes: AGENTS.md e, em docs/design-system/: DESIGN.md, COMPONENTS.md, CONVENTIONS.md, STRUCTURE.md, UX.md.

Regras:
- Faça somente esta tarefa e atenda ao "critério de aceite" da tabela.
- Não altere lógica de negócio, contextos de dados nem serviços.
- Antes de editar, liste os arquivos que pretende criar/alterar/remover e espere meu "ok".
- Ao terminar, rode tsc, lint, test, build e check:design e relate o resultado.
- Relate qualquer ponto em que o código real divergiu dos documentos (nomes, caminhos, versões).
```

## 2. Revisão de UX de uma tela (propor, não implementar)

```
Faça uma revisão de UX da tela [Missões / src/pages/Missions.tsx + components/missions/*]
SOMENTE LEITURA, seguindo docs/design-system/UX.md §6 (Como auditar uma tela) e o catálogo de padrões §4.

Para cada problema, use o formato de proposta do UX.md (Onde, Problema, Evidência, Proposta, Ganho,
Custo e risco, Nível A/B/C). Compare com docs/design-system/migration/UX_AUDIT.md: confirme, corrija ou complemente o que
já foi diagnosticado para este módulo. Inclua wireframe ASCII nas propostas que mudam a estrutura.

Não altere nenhum arquivo. Termine com a lista priorizada (impacto × custo) e as perguntas
que preciso responder antes de implementar.
```

## 3. Página piloto

```
Migre [Missões] para o design system, implementando o que está aprovado em docs/design-system/migration/UX_AUDIT.md §1
(itens: [M1–M8]; nível B aprovado).

Leia antes: AGENTS.md e, em docs/design-system/: DESIGN.md, COMPONENTS.md, CONVENTIONS.md, STRUCTURE.md, UX.md.

Regras:
- Use somente componentes de ui/, game/ e layout/. Se faltar um, pare e me diga.
- Nenhuma cor, sombra ou tamanho literal. Só tokens.
- Mantenha as URLs (/missions, /missions/:id, /missions?area=...).
- Não altere hooks de dados, missionPersistence, regras de XP ou contratos do Supabase.
- Remova componentes/estilos que ficarem sem uso (confirme com busca antes de apagar).
- Tratar loading, vazio e erro com PageState.

Valide em 375, 768 e 1280px, claro e escuro. Rode tsc, lint, test, build e check:design
(o arquivo migrado deve ter 0 violações; atualize o baseline apenas para refletir a queda).

Ao final entregue: arquivos alterados, componentes usados, removidos, desvios dos documentos,
e uma lista de capturas que devo tirar para comparar (tela, largura, tema).
```

## 4. Migrar uma página (depois do piloto)

```
Migre a página [Habilidades] (src/pages/Skills.tsx) para o design system.

Leia antes: AGENTS.md e, em docs/design-system/: DESIGN, COMPONENTS, CONVENTIONS, STRUCTURE, UX, e em migration/ o item
correspondente de UX_AUDIT.md.
Referência viva: a página [Missões], já migrada. Copie os padrões dela (cabeçalho, filtros, cards, estados).

Escopo:
- Nível A: faça.
- Nível B ou C identificado: NÃO faça. Liste como proposta no formato do UX.md e siga com o resto.
- Se um componente do catálogo não cobrir o caso, pare e pergunte.
- Se o arquivo passar de 300 linhas, extraia blocos para components/skills/ (sem mudar comportamento).

Critério de pronto: lista "Definição de pronto" de docs/design-system/migration/MIGRATION.md, item a item, marcada ✔/✘
com evidência. Atualize a linha da página na tabela de status.
```

## 5. Revisão de um PR / diff (agente revisor)

```
Revise o diff da branch [nome] em relação a main como revisor de design system.
Verifique, e liste com arquivo:linha, qualquer:
1. cor/tamanho/sombra literal, gradiente, glow, blur, loop, caixa alta;
2. componente local que duplica um do catálogo (COMPONENTS.md);
3. texto fora do glossário ou da capitalização (CONVENTIONS.md);
4. página sem loading/vazio/erro;
5. alteração em lógica de negócio, hooks de dados, contextos ou serviços (não deveria haver);
6. rota alterada, removida ou sem entrada na navegação;
7. teste removido ou enfraquecido.
Classifique cada item em bloqueante / ajuste / sugestão. Não altere arquivos.
```

## 6. Quebrar um arquivo gigante (sem mudar visual)

```
Refatore [src/pages/TrainingDay.tsx] SEM mudar comportamento nem aparência:
extraia seções em components/training/ (configuração, execução da sessão, histórico),
mantendo hooks, estado e persistência exatamente como estão (o estado continua na página; os
blocos recebem props). Rode os testes antes e depois. Um commit só com a extração.
Depois disso, e só depois, será feita a migração visual em outra tarefa.
```

## 7. Fechamento

```
Faça a limpeza final (Fase 5 de docs/design-system/migration/MIGRATION.md): remova legacy.css, fantasy-card, ThemeContext,
ThemeSelector, toasts duplicados e código morto confirmado por busca; zere o baseline;
adicione as regras ESLint listadas; rode tudo. Liste o que removeu e qualquer resíduo que
`npm run check:design` ainda encontrar.
```
