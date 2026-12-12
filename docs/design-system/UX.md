# UX.md — Princípios, gabarito de tela e catálogo de padrões confusos

> Este documento serve a dois usos: (1) **guiar** a construção de telas; (2) permitir que o agente **identifique padrões confusos numa tela existente e proponha mudança**. Para (2), siga a seção "Como auditar uma tela".

## 1. Princípios

1. **Uma ação primária por tela**, sempre visível, nomeada pelo que faz.
2. **O operacional vem primeiro; a explicação fica fora do caminho.** Informação lida uma única vez (regras, limites, dicas) vai para onboarding, `ⓘ` ou ajuda, não ocupa o topo de uma tela de uso diário.
3. **Profundidade mínima.** Tarefa frequente: ≤ 2 toques a partir do Início. Ação diária (registrar, marcar, concluir): **1 toque, na própria lista**, sem abrir detalhe.
4. **Filtro, não página.** Se duas telas diferem só pelo recorte (ex.: "Área Física"), é um filtro (`?area=physical`) numa tela só.
5. **Uma informação, uma representação por tela.** Contador e filtro que mostram o mesmo número, título e descrição idênticos, resumo + lista repetindo dados: escolha um.
6. **Navegação diz o que há dentro.** Nome do menu = conteúdo. Sem agrupadores vagos; sem hub que só tem atalhos.
7. **Todo destino tem entrada.** Se existe rota para usuário, existe caminho visível até ela.
8. **Todo dado tem 3 estados:** carregando (skeleton), vazio (explica + convida), erro (diz o que houve + tentar de novo). Falha de leitura nunca parece "não há dados".
9. **Feedback imediato.** A ação responde em < 100ms (estado otimista ou spinner). Ganho de XP é visível. Celebração só em marcos.
10. **Cor tem um significado** e nunca é o único sinal. Dificuldade, status, área e marca não compartilham cor.
11. **Formulário curto.** Pedir o mínimo; valores padrão inteligentes; opcionais recolhidos; validação inline; bottom sheet no mobile.
12. **Linguagem do usuário**, em português, sentence case, verbo no infinitivo.

## 2. Gabarito de tela

```
┌────────────────────────────────────────────┐
│ PageHeader: [← voltar?] Título   [Ação 1ª] │
├────────────────────────────────────────────┤
│ (SiblingTabs, se a seção tem páginas irmãs)│
│ Resumo compacto (opcional, 1 linha/chips)  │
│ Filtros (Tabs de status · chips de recorte)│
├────────────────────────────────────────────┤
│ PageState → lista de Cards com ação direta │
└────────────────────────────────────────────┘
```

- Ação primária: no `PageHeader` (desktop) e botão fixo/flutuante (mobile).
- Voltar: só em telas **filhas** (detalhe, edição), sempre no mesmo lugar, sempre presente.
- Resumo: no máximo **uma linha** de `StatTile`s/chips. Se precisa de um bloco grande, é conteúdo de outra tela.
- Telas de detalhe: cabeçalho com identidade (ícone/título/status), **ação do dia em destaque**, depois histórico.

## 3. Navegação proposta (decisão D3 — requer aprovação)

Hoje: 7 destinos iguais em sidebar e barra inferior (Home, Skills, Missões, Chefões, Inventário, Ranking, Configurações). O "Inventário" é um hub que esconde Agenda, Dieta, Treino, Diário, Finanças e Conquistas (2 níveis); a Loja só abre por um CTA da Home; 5 telas de configuração não têm entrada.

Proposta, **5 destinos** (limite de uma barra inferior):

| Destino | Contém (URLs atuais) | Observação |
| --- | --- | --- |
| **Início** | `/app` | "Hoje": o que fazer agora |
| **Missões** | `/missions`, `/missions/:id` | Núcleo do uso diário |
| **Chefões** | `/bosses`, `/bosses/:id` | Campanhas |
| **Rotina** | `/agenda`, `/training`, `/diet`, `/resources`, `/journal` | A vida real. Ex-"Inventário" |
| **Personagem** | `/skills`, `/achievements`, `/ranking`, `/shop`, `/inventory`, `/profile` | O jogo sobre você |

Configurações: ícone de engrenagem/avatar no cabeçalho (mobile) e rodapé da sidebar (desktop). Em **Rotina** e **Personagem** não há tela-hub: aparece uma faixa de abas irmãs (`SiblingTabs`, rolável) no topo de cada página da seção; o destino abre a última aba visitada (padrão: Agenda / Habilidades). Desktop: a sidebar mostra os grupos expandidos, sem faixa de abas.

Alternativa conservadora: manter os 7 itens no desktop e, no mobile, agrupar em 5 com "Mais".

## 4. Catálogo de padrões confusos

Para cada ocorrência: ID, sintoma, teste, correção. Os exemplos vêm da auditoria deste projeto.

| ID | Padrão | Teste ("é isto?") | Correção padrão | Exemplo no app |
| --- | --- | --- | --- | --- |
| P01 | **Hub de atalhos** | A tela só leva a outras telas e não tem ação própria? | Dissolver: promover os destinos à navegação ou usar abas irmãs | Inventário (6 atalhos); Missões → Áreas |
| P02 | **Bloco explicativo fixo no topo** | Um usuário recorrente precisa ler isto toda vez? | `ⓘ` + drawer, onboarding ou banner dispensável | "Quadro de missões" |
| P03 | **Página filha que é só um filtro** | A tela filha muda só o recorte da lista? | Filtro + parâmetro de URL | "Área Física" |
| P04 | **Contagem e filtro duplicados** | Dois controles mostram o mesmo número? | Manter o filtro com contagem no rótulo (`Ativas 2`) | Contadores + chips em Área |
| P05 | **Texto duplicado** | Título e descrição iguais ou redundantes? | Mostrar um; descrição só se acrescenta | Card de missão |
| P06 | **Ação principal escondida** | A ação do dia exige abrir o detalhe? | Ação direta no card/lista | Registrar ação diária |
| P07 | **Agrupador de nome vago** | O rótulo descreve o que há dentro? | Renomear/regrupar pelo conteúdo | "Inventário" |
| P08 | **Destino órfão** | Rota sem link visível? | Criar entrada ou remover rota | Loja, Estatísticas, Fragmentos, Jogabilidade |
| P09 | **Duas rotas, um conceito** | Duas URLs levam à mesma função? | Uma canônica + redirecionamento | `/profile` × `/settings/profile` |
| P10 | **Título repetido** | O mesmo título aparece em dois cabeçalhos? | Um cabeçalho | Aparência |
| P11 | **Modal artesanal** | Overlay feito com `div`? | `ResponsiveDialog` | Loja, Conquistas, popup de conquista |
| P12 | **Estado ausente** | Falta skeleton, vazio ou erro? Erro parece "vazio"? | `PageState` | Finanças, Diário, Dieta, Treino, Loja |
| P13 | **Cor com dois sentidos** | A mesma cor significa duas coisas? | Uma cor, um significado (ver `DESIGN.md §3`) | Verde = Fácil, Profissional, Conectado |
| P14 | **Efeito decorativo** | Glow, gradiente, loop, blur sem função? | Remover | 453 linhas de glow |
| P15 | **Idioma/capitalização misturados** | Inglês ou CAIXA ALTA no meio? | Glossário (`CONVENTIONS.md`) | "Home", "Skills", "Criar Missão" |
| P16 | **Controle reimplementado** | Há 2+ versões do mesmo controle? | Componente único | 4 steppers, 3 filtros, 27 cards |
| P17 | **Tela monolítica** | > 300 linhas ou mistura 3+ responsabilidades? | Extrair por seção | `TrainingDay`, `Dashboard` |
| P18 | **Menu mobile > 5** | A barra inferior tem mais de 5 itens? | Agrupar | 7 itens hoje |
| P19 | **Voltar inconsistente** | Tela filha sem voltar, ou voltar em lugar diferente? | `PageHeader backTo` | — |
| P20 | **Informação que compete** | Mais de uma coisa grita na mesma dobra? | Uma hierarquia: título → ação → conteúdo | Borda + título + contador coloridos |
| P21 | **Formulário pesado** | Mais de ~5 campos obrigatórios num modal? | Reduzir, recolher opcionais ou passos | `CreateMissionDialog`, `DietPlanDialog` |

## 5. Níveis de mudança (quem decide o quê)

| Nível | O que é | Regra para o agente |
| --- | --- | --- |
| **A. Visual** | Trocar componente, token, texto, espaçamento, estado vazio. Não muda fluxo | **Executar** |
| **B. Estrutura de tela** | Reordenar blocos, remover bloco duplicado, mover ação, transformar página filha em filtro | **Propor** (formato abaixo), aguardar "ok", então executar |
| **C. Navegação / arquitetura** | Menu, rotas, agrupamento, remoção de tela | **Somente com aprovação explícita** do dono do produto; nunca na mesma tarefa de migração visual |

## 6. Como auditar uma tela

Responda, com evidência de código, para a tela alvo:

1. Qual é a **ação primária**? Está visível sem rolar?
2. Quantos toques do **Início** até ela? Quantos da **ação diária**?
3. O que na tela é **leitura única** vs **operacional**? O que está acima da dobra?
4. Há **dado duplicado** (P04, P05, P10)?
5. A tela é um **hub** ou um **filtro disfarçado** (P01, P03)?
6. Existem os **3 estados** (P12)?
7. Quantas **cores com significado** aparecem? Alguma com duplo sentido (P13)?
8. Quais **controles locais** duplicam os do catálogo (P16)?
9. Textos: idioma, capitalização, verbo (P15)?
10. Mobile (375px): a ação primária está ao alcance do polegar?

Formato de cada proposta (nível B/C):

```
### [P0x] Título curto
- Onde: arquivo:linha (e tela)
- Problema: o que o usuário sente
- Evidência: o que o código mostra
- Proposta: o que muda (com wireframe ASCII se mudar a estrutura)
- Ganho: toques/ruído/consistência
- Custo e risco: P/M/G · o que pode quebrar (rotas, testes, dados)
- Nível: A | B | C
```

Nunca implemente nível B/C no mesmo passo em que o propõe.
