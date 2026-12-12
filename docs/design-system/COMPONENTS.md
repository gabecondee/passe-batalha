# COMPONENTS.md — Catálogo de componentes

> Regra: **uma versão de cada coisa.** Antes de criar um componente, procure aqui. Se não existir e a tarefa precisar dele, **pare e pergunte**. Componentes novos entram neste catálogo no mesmo PR.

## Onde cada coisa vive

| Pasta | Conteúdo | Regra |
| --- | --- | --- |
| `src/components/ui/` | Primitivas shadcn/Radix, sem conhecimento do jogo | Só variantes por token; sem texto de domínio |
| `src/components/game/` | Peças com identidade de jogo (XP, nível, área, chefão) | Usam só `ui/` + tokens |
| `src/components/layout/` | Casca do app, navegação, cabeçalho de página, estados | Uma por função |
| `src/components/<módulo>/` | Composições de um módulo (ex.: `missions/MissionCard`) | Compõem `ui/` e `game/`; sem estilo próprio de controle |

## Estado atual → destino (da auditoria)

`ui/` tem hoje: alert-dialog, button, calendar, checkbox, dialog, input, label, popover, scroll-area, select, slider, sonner, tabs, textarea, toast, toaster, tooltip + `HexagonRank`, `LevelUpOverlay`, `reorder-button` (estes três são de jogo).

| Ação | Item |
| --- | --- |
| **Criar** (não existem) | `card`, `badge`, `progress`, `skeleton`, `switch`, `separator`, `avatar`, `drawer`, `toggle-group`, `accordion` (se necessário) |
| **Mover** para `game/` | `HexagonRank`, `LevelUpOverlay`, `reorder-button` |
| **Unificar na limpeza final** | `toast` + `toaster` + `sonner` → **só Sonner**. A T3 usa Sonner no código novo e preserva os consumidores de Radix e `use-toast`. |
| **Substituir** | classe CSS `fantasy-card` (e as 27 composições de card locais) → `Card` |
| **Substituir** | 4 steppers numéricos (`DietPlanDialog`, `FoodDialog`, `AddExerciseDialog`, `TrainingPlanDialog`) → `NumberStepper` |
| **Substituir** | 3 implementações de filtro (`DailyMissionFilters`, `MissionFilterBands`, `AreaMissionsView`) → `FilterChips` / `SegmentedControl` |
| **Substituir** | modais feitos à mão (Shop ×2, Achievements, `GlobalAchievementPopup`, `WorkoutResultDialog`, `LevelUpOverlay`) → `ResponsiveDialog` / `Celebration` |
| **Verificar e remover se morto** | `MissionFilterBands`, `MissionListRow` (definidos sem uso JSX) |

## Primitivas (`ui/`)

### Button
Variantes: `default` (primária, preenchida), `secondary` (neutra), `outline`, `ghost`, `destructive`. Tamanhos: `sm` 36 · `md` 44 (padrão) · `lg` 52 · `icon` 44×44. Largura total no mobile quando é a ação principal da tela (`w-full md:w-auto`).
- **Uma** `default` por tela/seção. Ações secundárias nunca competem com ela.
- Estado `loading` (spinner + desabilitado, texto preservado). Sem emoji, sem seta no texto.
- Botão só-ícone: `size="icon"` + `aria-label`.
- Proibido: `<button>` nativo estilizado, `motion.button` com classes próprias, botão com gradiente/glow.

### Input, Textarea, Select, Checkbox, Switch, Slider
Altura 44, `rounded-lg`, borda `input`, foco `ring`. Sempre dentro de `FormField`. Proibido `<input>`/`<select>` nativo estilizado à mão.

### FormField
`label` (acima, `text-sm font-semibold`) + controle + `hint` (opcional, `muted-foreground`) + `error` (texto `destructive` com ícone, não só borda vermelha). Para opções booleanas independentes, `inline` alinha o rótulo e o controle na mesma linha. Se o projeto já usa `react-hook-form` + `zod`, use o `Form` do shadcn por baixo; **verifique antes** o que os formulários atuais usam e padronize no que for maioria. Use a função filha de `FormField` para repassar os atributos de rotulagem, ajuda e erro ao controle. Marque campos opcionais com “(opcional)”.

### Card
`Card`, `CardHeader`, `CardTitle`, `CardContent`, `CardFooter`. `bg-card border border-border rounded-2xl`, padding `p-4 md:p-5`. Variante `interactive` com `asChild` para um `<a>`/`<button>` semântico, com `hover:bg-muted/60` e foco visível. Sem borda colorida, sem sombra.

### Badge
Variantes: `neutral`, `success`, `warning`, `destructive`, `primary`. Sempre com ícone ou texto curto; `rounded-full`, `text-xs`. Para área/raridade/dificuldade use os componentes de `game/`, não `Badge` colorido à mão.

### Progress
Barra de 8px (`h-2`), trilha `muted`, preenchimento `primary` (ouro; vale também para XP). Com `aria-valuenow`. Animação de preenchimento 400ms.

### Tabs / ToggleGroup / SegmentedControl
- `Tabs`: troca de **visões** de uma página (ex.: Ativas | Concluídas | Fracassadas).
- `SegmentedControl` (sobre ToggleGroup): 2–4 opções mutuamente exclusivas curtas (ex.: Claro | Escuro | Automático).
- `FilterChips`: filtro multi-valor ou de muitas opções (área). Chip selecionado = `primary` suave; sem borda neon.

### Dialog, AlertDialog, Drawer, Popover, Tooltip
- **`ResponsiveDialog`** (em `layout/`): `Dialog` ≥ md, `Drawer` (bottom sheet) < md. **Todo formulário e todo detalhe modal usa este.** Título obrigatório (acessível), ação primária no rodapé fixo, `Esc`/arrastar para fechar. Quando vários controles abrem o mesmo diálogo controlado, informe `onCloseAutoFocus` para devolver o foco ao controle que o abriu.
- `AlertDialog`: só para confirmação destrutiva ("Excluir missão?"), com o verbo na ação ("Excluir"), nunca "OK/Sim".
- Proibido criar overlay/backdrop manual.

### Skeleton, Toast (Sonner), Separator, Avatar
Skeleton replica o formato do conteúdo. Toast: confirmação curta de ação (≤ 2 linhas), nunca para erro bloqueante (use `ErrorState`). Mesmo verbo na ação e no toast: "Salvar missão" → "Missão salva".

## Peças de jogo (`game/`)

| Componente | Função | Notas |
| --- | --- | --- |
| `XpBar` | Barra de XP com nível atual→próximo | `primary` (ouro); mostra "340 / 500 XP" em `tabular-nums` |
| `LevelBadge` | Nível do personagem | Número em destaque, sem moldura luminosa |
| `StreakCounter` | Sequência de dias | Ícone + número |
| `AreaBadge` / `AreaIcon` | Área da vida | Ícone em pastilha com `--area-*`, **rótulo em foreground** |
| `DifficultyPips` | Dificuldade | ●●●○○ + rótulo; sem matiz |
| `RarityBadge` | Raridade de conquista/item | Único lugar com `rarity-*` |
| `RankBadge` | Patente (ex-`HexagonRank`) | 1 token por tier, sem gradiente |
| `RewardChip` | "+500 XP", "+20 fragmentos" | `primary` suave (`primary/12%`) + ícone; moedas distinguem-se pelo ícone |
| `BossHealthBar` | Vida do chefão | `destructive` só aqui, + valor numérico |
| `Celebration` | Ganho de XP, conclusão, level-up, vitória | Único componente de celebração; respeita reduced-motion |
| `StatTile` | Número + rótulo (ex.: "Ativas 2") | `compact` para resumos em uma linha. Aceita valor indisponível com rótulo acessível. |

## Layout (`layout/`)

| Componente | Função |
| --- | --- |
| `AppShell` | Sidebar (md+) / BottomNav (< md), área de conteúdo, `safe-area` |
| `Sidebar`, `BottomNav` | Lêem a **mesma** definição de navegação (`lib/navModules.ts`). Mobile ≤ 5 destinos |
| `PageHeader` | `title`, `description?`, `backTo?`, `actions?`. Um por página. Não repita o título no corpo |
| `PageSection` | Título de seção + conteúdo + ação opcional |
| `PageState` | Recebe `state` explícito (`loading`, `error`, `empty`, `content`). Em `error`, aceita conteúdo existente junto do aviso de falha de atualização. |
| `EmptyState` | Ilustração/ícone + frase útil + **uma** ação ("Criar a primeira missão") |
| `ErrorState` | O que falhou + como resolver + "Tentar novamente". Sem pedido de desculpas |
| `ResponsiveDialog` | Ver acima |
| `NumberStepper` | −, valor, +; `value` e `onChange` controlados pela página, com `min`, `max`, `step`, `unit` e `label`. O modo `editable` usa campo opcional e preserva o valor digitado como texto, inclusive vazio. `inputStep` permite que a precisão da digitação seja diferente do incremento dos botões. |

## Padrões de composição

**Card de lista com ação** (missão, refeição, evento): `Card interactive` → linha 1: título + `RewardChip`; linha 2: metadados (`AreaIcon`, `DifficultyPips`, prazo) em `text-sm muted`; ação direta à direita (checkbox/botão "Registrar hoje"). Toda a linha é clicável para o detalhe, **exceto** o controle de ação.

**Formulário:** `ResponsiveDialog` → `FormField`s → rodapé `[Cancelar (ghost)] [Salvar (default)]`. Campos opcionais em seção recolhida. Valores padrão inteligentes (ex.: área pré-selecionada pelo filtro ativo).

**Página de lista:** `PageHeader(actions=Botão primário)` → `Tabs`/`FilterChips` → `PageState` → lista de `Card`s.
