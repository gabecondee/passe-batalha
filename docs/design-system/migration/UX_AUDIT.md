# UX_AUDIT.md — Diagnóstico e propostas por módulo

> Origem: auditoria estática de 10/12/2026 (`docs/design-system/migration/audit/00–07`) + telas de Missões. Cada item cita o padrão de `UX.md §4`. **Nível A** executa-se na migração; **B** e **C** esperam aprovação (`UX.md §5`). "Toques" = contagem da auditoria de rotas, a partir do Início.

## 0. Leitura geral

| Sintoma | Número |
| --- | --- |
| Linhas de glow/sombra · gradiente · animação contínua · blur | 453 · 340 · 38 · 57 |
| Cores distintas por significado: marca/tema · contextual · neutros | 146 · 457 · 176 |
| Telas com `Card` local em vez de componente | 27 arquivos com composição local (não existe `Card` em `ui/`) |
| Telas sem estado de carregamento/erro identificado | Finanças, Diário, Treino, Skills, Conquistas, Estatísticas, Perfil, Chefões, Agenda (geral) |
| Arquivos > 300 linhas | 28 |
| Destinos no menu mobile | 7 (limite saudável: 5) |

Três causas explicam quase tudo: **(1)** não existem `Card`, `Badge`, `Progress`, `Skeleton`, `Drawer`; **(2)** a cor foi usada como decoração e como significado ao mesmo tempo; **(3)** a navegação foi desenhada por módulo, não por tarefa.

## 1. Módulo Missões (piloto)

**Hoje:** Missões → (Quadro de missões + Áreas) → Área → Missão → ação diária. Criar missão: 4 toques. Concluir ação diária: 4 + etapas.

| ID | Problema | Padrão | Nível |
| --- | --- | --- | --- |
| M1 | O "Quadro de missões" (limites por dificuldade + texto explicativo) ocupa o topo da tela de uso diário e é lido uma vez | P02 | B |
| M2 | "Áreas de desenvolvimento" é um hub: cinco linhas que só levam a outra tela; "Área Física" é a mesma lista filtrada | P01, P03 | B |
| M3 | Contadores (ativas/concluídas/fracassadas) e chips (Todas/Ativas/…) mostram o mesmo recorte | P04 | A |
| M4 | Card de missão repete o título como descrição ("MISSÃO COM AÇÕES / MISSÃO COM AÇÕES") | P05 | A |
| M5 | A ação do dia só existe no detalhe | P06 | B |
| M6 | Cinco cores de dificuldade + cinco de área + status competem no mesmo card; título em caixa alta com glow | P13, P14, P20 | A |
| M7 | Existem `MissionFilterBands` e `MissionListRow` sem uso aparente, e filtros em 3 implementações | P16 | A |
| M8 | Detalhe: progresso aparece no checklist e no calendário em recortes diferentes | P04 | B |

**Proposta (B):** uma única tela.

```
Missões                                   [+ Nova missão]
Vagas  Insana 1/1 · Difícil 2/2 · Média 3/4 · Fácil 0/6 · Muito fácil ∞   ⓘ
[Ativas 3] [Concluídas 0] [Fracassadas 0]          ← Tabs
(Todas) (Física 2) (Mental 2) (Espiritual 0) (Profissional 1) (Financeira 1)   ← FilterChips
┌──────────────────────────────────────────────────┐
│ [🏋 Física]  Treinar 4x na semana        +500 XP │
│ ●●●○○ Média · expira em 21 dias        [✓ Hoje]  │
└──────────────────────────────────────────────────┘
```

- `/missions?area=physical` continua funcionando (a rota atual vira o estado do filtro).
- "Vagas" vira uma linha de chips; `ⓘ` abre `ResponsiveDialog` com a explicação ("Crie suas missões com sabedoria…"). Na primeira visita, banner dispensável.
- **Nova missão:** botão primário; abre `ResponsiveDialog`; a **área vem preenchida pelo filtro ativo**. Se a vaga da dificuldade acabou, o seletor mostra a opção desabilitada com o motivo ("Vagas Insana: 1/1").
- **Ação do dia no card:** missão sem etapas → botão "Hoje" (1 toque); com etapas → o card expande com o checklist, sem navegar.
- Toques para criar missão: 4 → **2** (botão → salvar). Ação diária: 4+ → **1** (ou 1 + etapas).
- Cores: ícone da área (token), dificuldade por pips; status por `Badge` semântico com ícone.

## 2. Início (Dashboard · 536 linhas)

**Hoje:** concentra identidade, energia, agenda, radar de habilidades, missões diárias com filtros e reordenação, nutrição, treino, loja e batalha. Check-in abre sozinho. Há erro tratado, mas vazio/carregando variam por bloco.

| ID | Problema | Padrão | Nível |
| --- | --- | --- | --- |
| D1 | Falta hierarquia: tudo tem peso parecido (8 composições de card locais) | P20 | B |
| D2 | O radar de habilidades é "identidade", não "hoje" | P02 | B |
| D3 | Loja só chega por CTA aqui | P08 | C |
| D4 | Compromisso de nutrição e controle de conclusão repetem a meta | P04 | A |

**Proposta (B):** Início = **"Hoje"**: (1) cartão compacto do personagem (`LevelBadge` + `XpBar` + `StreakCounter`); (2) check-in de energia como card pequeno (o modal automático continua, mas dispensável); (3) **lista única "Hoje"** com missões diárias, refeições, treino e eventos do dia, cada item com sua ação direta; (4) chefão ativo; radar e habilidades vão para Personagem.

## 3. Chefões e detalhe

`/bosses` (375 linhas) e `/bosses/:id` (667). Hoje: coleção + histórico, cards de chefão desbloqueado, ação diária no detalhe (3+ toques).
- **B1** Ação do dia direto no card do chefão ativo (como em missões) — P06, nível B.
- **B2** `BossHealthBar` único com número; sem glow vermelho no card inteiro — P14, A.
- **B3** Quiz de criação (541 linhas) é formulário pesado: manter por passos, uma pergunta por tela, `ResponsiveDialog` — P21, A/B.
- **B4** Sem estado de carregamento de campanha (P12) — A.

## 4. Personagem (Habilidades, Conquistas, Ranking, Loja, Inventário, Perfil)

- **S1** Habilidades: seletor de área + seção detalhada repetem a área (P04); seguir o padrão filtro de Missões — B.
- **S2** Conquistas: modal artesanal sem semântica de diálogo (achado #5) e `GlobalAchievementPopup` com overlay próprio — usar `ResponsiveDialog`/`Celebration` — P11, A. Raridade só em `RarityBadge`.
- **S3** Loja: dois modais artesanais; `isLoading` do catálogo existe e não é usado (achado #8) — P11/P12, A. Entrada na navegação (P08) — C.
- **S4** Inventário: hoje hub (P01) com seis atalhos para módulos da Rotina. Em Personagem passa a mostrar só **recursos** (fragmentos, bloqueadores, investimentos) — C. A animação infinita da mochila sai (P14).
- **S5** Ranking: bom candidato a migração rápida; destacar "você" na lista e fixar a posição pessoal no topo, sem repetir — P04, A.
- **S6** Perfil: `/profile` (leitura) e `/settings/profile` (edição) são o mesmo conceito (P09). Unificar em Personagem com ação "Editar perfil" — C. Radar e lista de atributos duplicam dado (P04): manter um por tela.

## 5. Rotina (Agenda, Treino, Dieta, Finanças, Diário)

Hoje todas ficam atrás de "Inventário" (3–5 toques até a ação). Em comum: sem estado de carregamento (Finanças, Diário, Treino), **falha de leitura parecida com vazio** (achado #4), formulários próprios e steppers duplicados.

- **R1** `SiblingTabs` entre as cinco páginas (C, ver `UX.md §3`).
- **R2** Estados via `PageState` em todas; `useFinances`, `useJournal` e `useMeals` precisam **expor erro** (mudança de hook mínima, em tarefa separada — ver §8).
- **R3** `NumberStepper` único (P16) — A.
- **R4** Treino: `TrainingDay` (777) separar em Configuração / Execução da sessão / Histórico — P17, A (sem tocar persistência).
- **R5** Dieta: resumo e blocos do plano repetem metas/progresso — escolher uma representação (P04), B.
- **R6** Agenda: contagens e lista dizem o mesmo (P04) — a contagem vira rótulo do filtro, A. Google: estado de conexão em um único lugar.
- **R7** Finanças: total, gráfico e tabela repetem saídas — manter gráfico + lista com totais no cabeçalho, B.
- **R8** Diário: dia aparece no calendário e no cabeçalho do grupo — manter o calendário como seletor e a lista sem repetir a data, B.

## 6. Configurações

- **C1** Aparência: título repetido (achado #15) e 6 temas. Vira um `SegmentedControl` (Claro/Escuro/Automático) dentro do hub — P10, A. `ThemeSelector`, `ThemeContext` e a tela saem.
- **C2** Telas sem entrada: Jogabilidade, Estatísticas, Fragmentos, Suporte e `/profile` (achado #6). Destino: Jogabilidade e Conta/Integrações/Suporte/Legal ficam no hub; **Estatísticas → Personagem**; **Fragmentos → Loja/Inventário** — P08, C.
- **C3** Alias `/settings/data` e `/profile`: manter como redirecionamento — P09.
- **C4** Hub com identidade + atalho de edição no mesmo cartão: separar "Perfil" de "Preferências" — A.

## 7. Auth, onboarding, landing, legais

`OnboardingWizard` (1356 linhas) mistura apresentação, autenticação, geração de avatar e gravação. Migrar **por último** e **por etapa**: extrair `onboarding/steps/*` primeiro (refatoração sem mudança visual, com testes), depois aplicar tokens. Landing e legais seguem o mesmo sistema. 404 e termos em português (P15).

## 8. Itens que **não** são design (tratar à parte)

A auditoria encontrou problemas de comportamento/segurança. **Não misture com a migração visual** (um PR por item):

| Achado | Resumo | Prioridade sugerida |
| --- | --- | --- |
| #1 | `ProtectedRoute` renderiza a interface no estado `error` da verificação de assinatura | **Alta** — definir política de falha e aplicar no servidor |
| #2 | `/onboarding-preview` pública usa o wizard de produção (login, avatar, gravação) | **Alta** — restringir a dev e usar dados simulados |
| #3 | Falha ao ler perfil manda conta existente ao onboarding | Alta |
| #4 | Finanças/Diário/Refeições tratam falha de leitura como "vazio" | Média (habilita `PageState` de erro) |
| #8 | Loja não usa o `isLoading` do catálogo | Média (entra na migração da Loja) |
| #9 | Arquivos/contextos gigantes | Média (parcialmente coberto pela migração) |
| #10 | Sem `prefers-reduced-motion` | Coberto por `DESIGN.md §7` |

## 9. Decisões que preciso de você

| # | Decisão | Recomendação |
| --- | --- | --- |
| D1 | Direção visual | "Clean com calor de jogo" (`DESIGN.md §1`) |
| D2 | Cor principal | **Decidido:** ouro é a cor principal (marca, ação, XP). `warning` vira laranja com ícone; Física vira rosa |
| D3 | Navegação em 5 destinos + abas irmãs | Aprovar (ou escolher a alternativa conservadora) |
| D4 | Manter cores por área | Sim, dessaturadas, só em ícone/barra |
| D5 | Dificuldade sem cor (pips) | Sim |
| D6 | Fonte | Nunito (auto-hospedada) |
| D7 | URLs | Manter todas; mudar só rótulos |
| D8 | Chefões separados de Missões | Manter separados |
