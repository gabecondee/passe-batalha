# CONVENTIONS.md — Nomenclatura, textos e código

## Arquivos e símbolos

| O quê | Padrão | Exemplo |
| --- | --- | --- |
| Componente React (arquivo e símbolo) | PascalCase | `MissionCard.tsx` |
| **Exceção:** primitivas shadcn em `ui/` | kebab-case (padrão do gerador) | `button.tsx`, `alert-dialog.tsx` |
| Hook | `useCamelCase` | `useMissions.ts` |
| Função, variável, prop | camelCase | `dailySteps` |
| Constante global | `UPPER_SNAKE` | `MAX_ACTIVE_MISSIONS` |
| Tipo/Interface | PascalCase, sem prefixo `I` | `Mission` |
| Pasta | kebab-case ou nome do módulo existente | `components/missions/` |
| Teste | `Nome.test.tsx` ao lado do arquivo | |
| Token CSS | `--kebab-case` | `--area-fisica` |

Um componente por arquivo (subcomponentes privados pequenos podem ficar junto). Arquivo > 300 linhas é sinal de quebra: extraia por seção/responsabilidade **ao migrar** (hoje 28 arquivos).

## Textos da interface

- **Idioma:** português do Brasil. Sem mistura.
- **Capitalização:** *sentence case* em tudo: botões, títulos, abas, rótulos. Só a primeira letra e nomes próprios em maiúscula. **Nunca** caixa alta por CSS (`uppercase`).
- **Botões:** verbo no infinitivo + objeto: "Criar missão", "Salvar alterações", "Registrar hoje". Sem "OK", "Sim", "Enviar", "Submit". Cancelar = "Cancelar".
- **Mesmo verbo, mesma ação, o fluxo todo:** botão "Excluir missão" → confirmação "Excluir" → toast "Missão excluída".
- **Títulos:** substantivo curto ("Missões", "Nova missão"). Sem ponto final.
- **Vazio:** diga o que falta e convide: "Você ainda não tem missões nesta área. Crie a primeira."
- **Erro:** diga o que houve e o que fazer: "Não foi possível carregar suas missões. Tentar novamente". Sem "Ops!", sem desculpas, sem jargão técnico.
- **Placeholder** não substitui rótulo.
- **Números e datas:** `pt-BR` (`Intl`), `1.250 XP`, `10 de dez.`. Moeda `R$ 1.250,00`.

### Glossário do produto (use sempre estes termos)

| Em vez de | Use | Observação |
| --- | --- | --- |
| Home | **Início** | menu |
| Skills / skill | **Habilidades / habilidade** | Landing, página, diálogo |
| Boss | **Chefão** | `BossDetail` e rotas internas de código podem manter `boss` |
| Gameplay | **Jogabilidade** | |
| Quiz | **Questionário** | o app já usa "questionário" na criação de chefão |
| Skin, Hunter Neon, Nature, Minimal | — | somem com os 6 temas |
| Inventário (como hub de módulos) | **nome do grupo real** | ver `UX.md`: hoje abriga Agenda, Dieta, Treino, Diário, Finanças |
| Check-in | **Check-in de energia** | termo aceito |
| Ranking | **Ranking** | termo aceito |
| Fragmentos, XP, Nível | manter | moedas/atributos do jogo |
| 404 em inglês | "Página não encontrada" + "Voltar ao início" | |

Decisões de vocabulário novas entram nesta tabela.

## Estilo (Tailwind)

- Classes ordenadas: layout → espaçamento → tipografia → cor → estado. Usar `cn()` de `lib/utils`.
- Variantes de componente com `cva`. Condicionais por **props**, não por strings de classe montadas.
- **Zero** valores arbitrários e cores literais (ver `DESIGN.md §6`). Se faltar um valor na escala, discuta a escala, não contorne.
- Responsivo **mobile-first**: base = mobile, `md:` = desktop com sidebar.
- Sem `style={{ }}` inline para visual (permitido para valores dinâmicos de dados, como largura de barra).
- Sem `!important`.

## Código de UI vs. lógica

- Migração visual **não altera** hooks de dados, queries, contratos Supabase, regras de XP, serviços.
- Dados e permissões: componente de página busca via hook existente; componentes de apresentação recebem props.
- Todo componente que carrega dados trata **loading, erro e vazio** (use `PageState`).
- Imports: `@/` para `src`. Sem import relativo que suba mais de um nível.
- Acessibilidade: elementos interativos são `button`/`a`; `onClick` em `div` é proibido.

## Commits

Um commit por tarefa visual: `refactor(ui): migra Missões para o design system`. Mudança de comportamento em commit separado (`fix:`/`feat:`).
