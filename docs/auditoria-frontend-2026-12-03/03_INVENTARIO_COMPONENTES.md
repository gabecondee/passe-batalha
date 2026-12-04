# Inventário de componentes e interfaces secundárias

Data: 03/12/2026 · Escopo: diretório de trabalho atual, incluindo alterações locais preexistentes.

Evidências `arquivo:linha` referem-se à numeração observada nesta auditoria. **Análise estática não equivale a validação visual ou funcional em produção.** Metodologia, limitações e verificações: [resumo executivo](00_RESUMO_EXECUTIVO.md).

## Cobertura e categorias

Catálogo de 59 módulos visuais (40 de domínio/layout/controle e 19 em ui). Cada ficha lista consumidores diretos e páginas alcançáveis por imports; consumidor só de tipo pode aparecer e não prova renderização. Os componentes locais dentro de páginas estão no anexo final.

| Categoria | Implementação atual |
| --- | --- |
| Botões | ui/button; muitos button e motion.button independentes em páginas e formulários |
| Inputs / selects / checkboxes | ui/input, textarea, select, checkbox, slider, label e elementos nativos locais |
| Cards / badges / indicadores | fantasy-card CSS; CharacterCard, SettingsCard, HexagonRank, StepIndicator e componentes locais |
| Tabelas / listas | TransactionTable é lista de botões; ranking/listas de missões/alimentos/eventos em cada módulo |
| Formulários / modais | Diálogos de agenda, missão, skill, finanças, dieta, treino, diário, quiz e auth |
| Navegação / headers / footer | Sidebar, BottomNav, SettingsHeader/SettingsCard; headers locais; rodapés públicos e sidebar |
| Gráficos | AttributeRadar Recharts, SkillsRadar SVG, ExpenseBreakdown e PieChart inline em Diet |
| Avatar / imagens | RankingAvatar, imagens em Profile/CharacterCard e MuscleIcon |
| Alertas / feedback | ErrorBoundary, MissionSaveDialog, BossProvider, Toast Radix e Sonner |
| Paginação | Nenhuma primitiva de paginação compartilhada encontrada; Journal usa mostrar mais/menos |
| Dropdown / drawer / skeleton | Select/Popover/Calendar atendem seleção; não há módulo DropdownMenu, Drawer/Sheet ou Skeleton na árvore atual |

## C01 — GlobalAchievementPopup

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/achievements/GlobalAchievementPopup.tsx:1` |
| Categoria | Notificação global |
| Responsabilidade / comportamento | Consome conquista/fila; adia durante check-in/onboarding; dispensa com lock e marca user_achievements. |
| Variantes / observações | Raridade e prêmio; efeito decorativo e confirmação funcional. |
| Dependências externas | react; framer-motion; lucide-react |
| Dependências locais | src/hooks/useAchievementsData.ts; src/contexts/GameContext.tsx; src/contexts/AuthContext.tsx; src/hooks/useStreakReward.ts; src/lib/eventBus.ts; src/lib/missionRewards.ts; src/integrations/supabase/client.ts; src/data/achievementsData.ts; src/lib/utils.ts |
| Consumidores diretos | src/App.tsx |
| Páginas alcançáveis | Montagem global por App ou contexto; não implica página órfã |
| Estilização | Tailwind/CSS global + style inline; Framer Motion. |
| Temas | Parcial: cor literal/de paleta identificada; detalhes em 04/05/06. |
| Inconsistências / duplicação | Raridade e prêmio; efeito decorativo e confirmação funcional. |

### Contrato de propriedades

Sem interface Props nomeada. Assinatura: `src/components/achievements/GlobalAchievementPopup.tsx:18`. Props inline ou derivadas de React.ComponentProps/props da primitiva; não interpretar como ausência de propriedades.

## C02 — AddEventDialog

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/agenda/AddEventDialog.tsx:1` |
| Categoria | Formulário / modal de agenda |
| Responsabilidade / comportamento | Cria/edita/exclui evento com categoria, data, horário, recorrência e opção Google; nome obrigatório. |
| Variantes / observações | Controlado ou trigger; preserva handlers assíncronos e diferença de evento vinculado. |
| Dependências externas | react; lucide-react; date-fns; date-fns/locale; sonner |
| Dependências locais | src/components/ui/dialog.tsx; src/components/ui/button.tsx; src/components/ui/input.tsx; src/components/ui/label.tsx; src/components/ui/textarea.tsx; src/components/ui/select.tsx; src/components/ui/checkbox.tsx; src/components/ui/popover.tsx; src/components/ui/calendar.tsx; src/lib/utils.ts; src/types/agenda.ts; src/hooks/useAgenda.ts |
| Consumidores diretos | src/pages/Agenda.tsx |
| Páginas alcançáveis | src/pages/Agenda.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Parcial: cor literal/de paleta identificada; detalhes em 04/05/06. |
| Inconsistências / duplicação | Controlado ou trigger; preserva handlers assíncronos e diferença de evento vinculado. |

### Contrato de propriedades

`src/components/agenda/AddEventDialog.tsx:30`

```ts
interface AddEventDialogProps {
  onCreate: (data: AgendaEventInput) => void | Promise<void>;
  onUpdate?: (id: string, data: AgendaEventInput) => void | Promise<void>;
  onDelete?: (id: string) => void | Promise<void>;
  editing?: AgendaEvent | null;
  trigger?: React.ReactNode;
  defaultDate?: Date;
  googleConnected?: boolean;
  /** Controlled open state (optional). */
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}
```

## C03 — ProtectedRoute

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/auth/ProtectedRoute.tsx:1` |
| Categoria | Guarda com estado visual |
| Responsabilidade / comportamento | Aguarda auth/assinatura; sem usuário redireciona; inactive desloga; error permite acesso (fail-open). |
| Variantes / observações | Não constitui autorização de banco; loading tem cores fixas. |
| Dependências externas | react; react-router-dom; lucide-react |
| Dependências locais | src/contexts/AuthContext.tsx; src/integrations/supabase/client.ts; src/hooks/useSubscriptionStatus.ts |
| Consumidores diretos | src/App.tsx; src/pages/Index.tsx |
| Páginas alcançáveis | src/pages/Index.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Parcial: cor literal/de paleta identificada; detalhes em 04/05/06. |
| Inconsistências / duplicação | Não constitui autorização de banco; loading tem cores fixas. |

### Contrato de propriedades

Sem interface Props nomeada. Props inline ou derivadas de React.ComponentProps/props da primitiva; não interpretar como ausência de propriedades.

## C04 — SetPassword

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/auth/SetPassword.tsx:1` |
| Categoria | Formulário de senha inicial |
| Responsabilidade / comportamento | Senha/confirmar, visibilidade e mínimo; grava password_set no perfil após Auth. |
| Variantes / observações | Estado e estilos próprios. |
| Dependências externas | react; lucide-react; sonner; @/assets/logo.png; framer-motion |
| Dependências locais | src/integrations/supabase/client.ts; src/components/ui/button.tsx; src/components/ui/input.tsx |
| Consumidores diretos | src/pages/Index.tsx |
| Páginas alcançáveis | src/pages/Index.tsx |
| Estilização | Tailwind/CSS global + style inline; Framer Motion. |
| Temas | Parcial: cor literal/de paleta identificada; detalhes em 04/05/06. |
| Inconsistências / duplicação | Estado e estilos próprios. |

### Contrato de propriedades

`src/components/auth/SetPassword.tsx:10`

```ts
interface SetPasswordProps {
  onComplete: () => void;
}
```

## C05 — BossQuizDialog

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/bosses/BossQuizDialog.tsx:1` |
| Categoria | Wizard / modal de criação |
| Responsabilidade / comportamento | Problema, área e perguntas pontuadas; geração/cancelamento; valida resposta e cria chefão. |
| Variantes / observações | Fallbacks e geração remota: não confundir formulário com modal puramente decorativo. |
| Dependências externas | react; sonner; react-router-dom; lucide-react |
| Dependências locais | src/components/ui/dialog.tsx; src/components/ui/input.tsx; src/components/ui/button.tsx; src/lib/utils.ts; src/integrations/supabase/client.ts; src/contexts/BossContext.tsx; src/types/boss.ts; src/lib/bossValidation.ts; src/lib/bossImageStorage.ts |
| Consumidores diretos | src/pages/Bosses.tsx |
| Páginas alcançáveis | src/pages/Bosses.tsx |
| Estilização | Tailwind/CSS global + style inline;  |
| Temas | Parcial: cor literal/de paleta identificada; detalhes em 04/05/06. |
| Inconsistências / duplicação | Fallbacks e geração remota: não confundir formulário com modal puramente decorativo. |

### Contrato de propriedades

`src/components/bosses/BossQuizDialog.tsx:127`

```ts
interface Props {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}
```

## C06 — AttributeRadar

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/dashboard/AttributeRadar.tsx:1` |
| Categoria | Gráfico |
| Responsabilidade / comportamento | Recharts RadarChart de níveis por atributo, escala 0–20. |
| Variantes / observações | Cyan fixo em eixos/grade/área; semanticamente diferente de SkillsRadar. |
| Dependências externas | recharts |
| Dependências locais | src/types/game.ts |
| Consumidores diretos | src/pages/Profile.tsx |
| Páginas alcançáveis | src/pages/Profile.tsx |
| Estilização | Tailwind/CSS global + style inline;  |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | Cyan fixo em eixos/grade/área; semanticamente diferente de SkillsRadar. |

### Contrato de propriedades

`src/components/dashboard/AttributeRadar.tsx:11`

```ts
interface AttributeRadarProps {
  attributes: Attribute[];
}
```

## C07 — CharacterCard

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/dashboard/CharacterCard.tsx:1` |
| Categoria | Card / indicador |
| Responsabilidade / comportamento | Mostra usuário, rank por nível, XP e energia; saldo/escudos e estado da economia no card. |
| Variantes / observações | HexagonRank e tokens misturados a ornamentação. |
| Dependências externas | lucide-react |
| Dependências locais | src/types/game.ts; src/components/ui/HexagonRank.tsx; src/hooks/useStreakReward.ts |
| Consumidores diretos | src/pages/Profile.tsx |
| Páginas alcançáveis | src/pages/Profile.tsx |
| Estilização | Tailwind/CSS global + style inline;  |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | HexagonRank e tokens misturados a ornamentação. |

### Contrato de propriedades

`src/components/dashboard/CharacterCard.tsx:6`

```ts
interface CharacterCardProps {
  user: User;
}
```

## C08 — EnergyCheckin

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/dashboard/EnergyCheckin.tsx:1` |
| Categoria | Fluxo de check-in |
| Responsabilidade / comportamento | Selecionar energia, confirmar, processar streak/recompensa e comunicar abertura pelo eventBus. |
| Variantes / observações | Modal próprio; energia altera recomendação e cor, não é só decoração. |
| Dependências externas | react; framer-motion; lucide-react; sonner |
| Dependências locais | src/lib/eventBus.ts; src/lib/missionRewards.ts; src/lib/utils.ts; src/contexts/GameContext.tsx; src/hooks/useStreakReward.ts; src/components/dashboard/StreakRewardScreen.tsx |
| Consumidores diretos | src/pages/Dashboard.tsx |
| Páginas alcançáveis | src/pages/Dashboard.tsx; src/pages/Index.tsx |
| Estilização | Tailwind/CSS global + style inline; Framer Motion. |
| Temas | Parcial: cor literal/de paleta identificada; detalhes em 04/05/06. |
| Inconsistências / duplicação | Modal próprio; energia altera recomendação e cor, não é só decoração. |

### Contrato de propriedades

Sem interface Props nomeada. Assinatura: `src/components/dashboard/EnergyCheckin.tsx:87`. Props inline ou derivadas de React.ComponentProps/props da primitiva; não interpretar como ausência de propriedades.

## C09 — SkillsRadar

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/dashboard/SkillsRadar.tsx:1` |
| Categoria | Gráfico SVG |
| Responsabilidade / comportamento | Normaliza XP relativo por área entre 10% e 70% do raio; hover mostra dados. |
| Variantes / observações | Paleta hexadecimal própria; coordenadas e animação vinculadas ao dado. |
| Dependências externas | react; framer-motion; lucide-react |
| Dependências locais | src/types/game.ts; src/lib/utils.ts |
| Consumidores diretos | src/components/onboarding/OnboardingWizard.tsx; src/pages/Dashboard.tsx; src/pages/Skills.tsx |
| Páginas alcançáveis | src/pages/Index.tsx; src/pages/OnboardingPreview.tsx; src/pages/Dashboard.tsx; src/pages/Skills.tsx |
| Estilização | Tailwind/CSS global + style inline; Framer Motion. |
| Temas | Parcial: cor literal/de paleta identificada; detalhes em 04/05/06. |
| Inconsistências / duplicação | Paleta hexadecimal própria; coordenadas e animação vinculadas ao dado. |

### Contrato de propriedades

Sem interface Props nomeada. Assinatura: `src/components/dashboard/SkillsRadar.tsx:33`. Props inline ou derivadas de React.ComponentProps/props da primitiva; não interpretar como ausência de propriedades.

## C10 — StreakRewardScreen

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/dashboard/StreakRewardScreen.tsx:1` |
| Categoria | Overlay / recompensa |
| Responsabilidade / comportamento | Exibe resultado do streak, escudos, quebra, contagem e continuar. |
| Variantes / observações | Animação de contagem/chama; não alterar resultado de economia ao trocar visual. |
| Dependências externas | react; framer-motion; lucide-react |
| Dependências locais | src/lib/utils.ts; src/hooks/useStreakReward.ts |
| Consumidores diretos | src/components/dashboard/EnergyCheckin.tsx |
| Páginas alcançáveis | src/pages/Dashboard.tsx; src/pages/Index.tsx |
| Estilização | Tailwind/CSS global + style inline; Framer Motion. |
| Temas | Parcial: cor literal/de paleta identificada; detalhes em 04/05/06. |
| Inconsistências / duplicação | Animação de contagem/chama; não alterar resultado de economia ao trocar visual. |

### Contrato de propriedades

`src/components/dashboard/StreakRewardScreen.tsx:7`

```ts
interface StreakRewardScreenProps {
  outcome: StreakOutcome;
  onContinue: () => void;
}
```

## C11 — DietPlanDialog

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/diet/DietPlanDialog.tsx:1` |
| Categoria | Formulário de plano |
| Responsabilidade / comportamento | Sexo, nascimento/idade, altura/peso, atividade e objetivo; pode completar perfil antes do callback. |
| Variantes / observações | Steppers locais; limites de peso diferem do treino. |
| Dependências externas | react; framer-motion; lucide-react; date-fns; date-fns/locale |
| Dependências locais | src/components/ui/dialog.tsx; src/components/ui/button.tsx; src/components/ui/calendar.tsx; src/components/ui/popover.tsx; src/contexts/GameContext.tsx; src/integrations/supabase/client.ts; src/integrations/supabase/types.ts; src/lib/utils.ts |
| Consumidores diretos | src/pages/Diet.tsx |
| Páginas alcançáveis | src/pages/Diet.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | Steppers locais; limites de peso diferem do treino. |

### Contrato de propriedades

`src/components/diet/DietPlanDialog.tsx:15`

```ts
export interface DietPlan {
  gender: 'homem' | 'mulher';
  age: number;
  height: number;
  weight: number;
  activity: 'sedentario' | 'leve' | 'moderado' | 'intenso';
  goal: 'perder' | 'ganhar' | 'manutencao';
}
```

`src/components/diet/DietPlanDialog.tsx:24`

```ts
interface Props {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  onGenerate: (plan: DietPlan) => void;
  initial?: Partial<DietPlan>;
}
```

## C12 — FoodDialog

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/diet/FoodDialog.tsx:1` |
| Categoria | Formulário nutricional |
| Responsabilidade / comportamento | Modo IA/manual; nome, quantidade e macros; estimar por estimate-nutrition; salvar/excluir. |
| Variantes / observações | CompactStepper local; estados de requisição e parsing não devem desaparecer. |
| Dependências externas | react; framer-motion; lucide-react; sonner |
| Dependências locais | src/components/ui/dialog.tsx; src/components/ui/button.tsx; src/components/ui/input.tsx; src/components/ui/label.tsx; src/integrations/supabase/client.ts |
| Consumidores diretos | src/hooks/useMeals.ts; src/pages/MealDetail.tsx |
| Páginas alcançáveis | src/pages/Diet.tsx; src/pages/MealDetail.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | CompactStepper local; estados de requisição e parsing não devem desaparecer. |

### Contrato de propriedades

`src/components/diet/FoodDialog.tsx:11`

```ts
export interface FoodEntry {
  id: string;
  time?: string;
  name: string;
  quantity: string;
  kcal: number;
  carbs: number;
  protein: number;
  fat: number;
}
```

`src/components/diet/FoodDialog.tsx:22`

```ts
interface Props {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  onSave: (food: Omit<FoodEntry, 'id'>) => void;
  initial?: FoodEntry;
  onDelete?: () => void;
}
```

## C13 — MealDialog

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/diet/MealDialog.tsx:1` |
| Categoria | Formulário de refeição |
| Responsabilidade / comportamento | Nome obrigatório e horário; criação/renomeação pelo callback. |
| Variantes / observações | UI compartilhada nas duas páginas de dieta. |
| Dependências externas | react; framer-motion; lucide-react |
| Dependências locais | src/components/ui/dialog.tsx; src/components/ui/button.tsx; src/components/ui/input.tsx; src/components/ui/label.tsx |
| Consumidores diretos | src/pages/Diet.tsx; src/pages/MealDetail.tsx |
| Páginas alcançáveis | src/pages/Diet.tsx; src/pages/MealDetail.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | UI compartilhada nas duas páginas de dieta. |

### Contrato de propriedades

`src/components/diet/MealDialog.tsx:9`

```ts
interface Props {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  onSave: (name: string, time: string) => void;
  initialName?: string;
  initialTime?: string;
}
```

## C14 — ErrorBoundary

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/ErrorBoundary.tsx:1` |
| Categoria | Erro global |
| Responsabilidade / comportamento | Captura exceções de descendentes e oferece retorno/reload. |
| Variantes / observações | Providers estão fora do boundary; exceções neles não são necessariamente capturadas. |
| Dependências externas | react; lucide-react |
| Dependências locais | src/components/ui/button.tsx |
| Consumidores diretos | src/App.tsx |
| Páginas alcançáveis | Montagem global por App ou contexto; não implica página órfã |
| Estilização | Tailwind/CSS global + style inline;  |
| Temas | Parcial: cor literal/de paleta identificada; detalhes em 04/05/06. |
| Inconsistências / duplicação | Providers estão fora do boundary; exceções neles não são necessariamente capturadas. |

### Contrato de propriedades

`src/components/ErrorBoundary.tsx:5`

```ts
interface Props {
  children?: ReactNode;
}
```

## C15 — AddTransactionDialog

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/inventory/AddTransactionDialog.tsx:1` |
| Categoria | Formulário financeiro |
| Responsabilidade / comportamento | Tipo, descrição, categoria, data e valor positivo; criar/editar e confirmar exclusão. |
| Variantes / observações | Tipos com categorias próprias; valor mínimo 0,01. |
| Dependências externas | react; lucide-react; date-fns; date-fns/locale |
| Dependências locais | src/types/finance.ts; src/components/ui/dialog.tsx; src/components/ui/button.tsx; src/components/ui/input.tsx; src/components/ui/label.tsx; src/components/ui/select.tsx; src/components/ui/popover.tsx; src/components/ui/calendar.tsx; src/hooks/use-toast.ts; src/lib/utils.ts |
| Consumidores diretos | src/components/inventory/ResourceBag.tsx |
| Páginas alcançáveis | src/pages/Resources.tsx |
| Estilização | Tailwind/CSS global + style inline;  |
| Temas | Parcial: cor literal/de paleta identificada; detalhes em 04/05/06. |
| Inconsistências / duplicação | Tipos com categorias próprias; valor mínimo 0,01. |

### Contrato de propriedades

`src/components/inventory/AddTransactionDialog.tsx:35`

```ts
interface AddTransactionDialogProps {
  type: TransactionType;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAdd?: (transaction: Omit<Transaction, 'id' | 'date'> & { date?: Date }) => void;
  initial?: Transaction;
  onUpdate?: (id: string, updates: Partial<Transaction>) => void;
  onDelete?: (id: string) => void;
}
```

## C16 — ExpenseBreakdown

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/inventory/ExpenseBreakdown.tsx:1` |
| Categoria | Gráfico / legenda |
| Responsabilidade / comportamento | Pie receitas/despesas ou categorias de despesa; filtro do período recebido; recolher no mobile. |
| Variantes / observações | Cores fixas com tooltip semântico e legenda textual; SVG aria-hidden. |
| Dependências externas | react; recharts; lucide-react |
| Dependências locais | src/types/finance.ts; src/lib/utils.ts |
| Consumidores diretos | src/components/inventory/ResourceBag.tsx |
| Páginas alcançáveis | src/pages/Resources.tsx |
| Estilização | Tailwind/CSS global + style inline;  |
| Temas | Parcial: cor literal/de paleta identificada; detalhes em 04/05/06. |
| Inconsistências / duplicação | Cores fixas com tooltip semântico e legenda textual; SVG aria-hidden. |

### Contrato de propriedades

Sem interface Props nomeada. Assinatura: `src/components/inventory/ExpenseBreakdown.tsx:10`. Props inline ou derivadas de React.ComponentProps/props da primitiva; não interpretar como ausência de propriedades.

## C17 — ResourceBag

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/inventory/ResourceBag.tsx:1` |
| Categoria | Painel financeiro |
| Responsabilidade / comportamento | Período total/mês/customizado, abas de tipo, categoria, resumo, CRUD e gráfico. |
| Variantes / observações | Resumo do período não deve mudar com filtro da lista; já coberto por teste específico. |
| Dependências externas | react; lucide-react; react-day-picker; date-fns |
| Dependências locais | src/hooks/useFinances.ts; src/components/inventory/TransactionTable.tsx; src/components/inventory/AddTransactionDialog.tsx; src/components/inventory/ExpenseBreakdown.tsx; src/components/ui/button.tsx; src/components/ui/tabs.tsx; src/components/ui/select.tsx; src/types/finance.ts; src/lib/utils.ts; src/components/ui/popover.tsx; src/components/ui/calendar.tsx; src/lib/financeDates.ts |
| Consumidores diretos | src/pages/Resources.tsx |
| Páginas alcançáveis | src/pages/Resources.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Parcial: cor literal/de paleta identificada; detalhes em 04/05/06. |
| Inconsistências / duplicação | Resumo do período não deve mudar com filtro da lista; já coberto por teste específico. |

### Contrato de propriedades

Sem interface Props nomeada. Assinatura: `src/components/inventory/ResourceBag.tsx:28`. Props inline ou derivadas de React.ComponentProps/props da primitiva; não interpretar como ausência de propriedades.

## C18 — TransactionTable

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/inventory/TransactionTable.tsx:1` |
| Categoria | Lista de lançamentos |
| Responsabilidade / comportamento | Linhas editáveis em botões com ícones/tipos; estado vazio. |
| Variantes / observações | Nome Table não implica elemento HTML table. |
| Dependências externas | lucide-react; date-fns |
| Dependências locais | src/types/finance.ts; src/lib/utils.ts |
| Consumidores diretos | src/components/inventory/ResourceBag.tsx |
| Páginas alcançáveis | src/pages/Resources.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Parcial: cor literal/de paleta identificada; detalhes em 04/05/06. |
| Inconsistências / duplicação | Nome Table não implica elemento HTML table. |

### Contrato de propriedades

`src/components/inventory/TransactionTable.tsx:6`

```ts
interface TransactionTableProps {
  transactions: Transaction[];
  onEdit: (transaction: Transaction) => void;
}
```

## C19 — JournalEntryDialog

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/journal/JournalEntryDialog.tsx:1` |
| Categoria | Formulário do diário |
| Responsabilidade / comportamento | Título e conteúdo obrigatórios; categoria/data e contador de palavras; salvar edição/criação. |
| Variantes / observações | Estado sincronizado ao abrir. |
| Dependências externas | react; date-fns; sonner |
| Dependências locais | src/components/ui/dialog.tsx; src/components/ui/button.tsx; src/components/ui/input.tsx; src/components/ui/textarea.tsx; src/components/ui/label.tsx; src/components/ui/select.tsx; src/hooks/useJournal.ts; src/lib/utils.ts |
| Consumidores diretos | src/pages/Journal.tsx |
| Páginas alcançáveis | src/pages/Journal.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | Estado sincronizado ao abrir. |

### Contrato de propriedades

`src/components/journal/JournalEntryDialog.tsx:19`

```ts
interface JournalEntryDialogProps {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  onSave: (data: { title: string; category: JournalCategory; content: string; date: string }) => void;
  entry?: JournalEntry | null;
}
```

## C20 — BottomNav

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/layout/BottomNav.tsx:1` |
| Categoria | Navegação mobile |
| Responsabilidade / comportamento | Sete links; módulo ativo por NAV_MODULE_PREFIXES; safe-area inferior. |
| Variantes / observações | Labels de 9px e drop-shadow; desaparece a partir de md. |
| Dependências externas | react-router-dom; lucide-react |
| Dependências locais | src/lib/utils.ts; src/lib/navModules.ts |
| Consumidores diretos | src/components/layout/MainLayout.tsx |
| Páginas alcançáveis | src/pages/Achievements.tsx; src/pages/Agenda.tsx; src/pages/BossDetail.tsx; src/pages/Bosses.tsx; src/pages/Dashboard.tsx; src/pages/Index.tsx; src/pages/Diet.tsx; src/pages/Inventory.tsx; src/pages/Journal.tsx; src/pages/MealDetail.tsx; src/pages/Missions.tsx; src/pages/Profile.tsx; src/pages/Ranking.tsx; src/pages/Resources.tsx; src/pages/settings/AccountSettings.tsx; src/pages/settings/AppearanceSettings.tsx; src/pages/settings/FragmentsSettings.tsx; src/pages/settings/GameplaySettings.tsx; src/pages/settings/IntegrationsSettings.tsx; src/pages/settings/LegalSettings.tsx; src/pages/settings/ProfileSettings.tsx; src/pages/settings/SettingsHub.tsx; src/pages/settings/StatisticsSettings.tsx; src/pages/settings/SupportSettings.tsx; src/pages/Shop.tsx; src/pages/Skills.tsx; src/pages/Training.tsx; src/pages/TrainingDay.tsx |
| Estilização | Tailwind/CSS global + style inline;  |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | Labels de 9px e drop-shadow; desaparece a partir de md. |

### Contrato de propriedades

Sem interface Props nomeada. Assinatura: `src/components/layout/BottomNav.tsx:24`. Props inline ou derivadas de React.ComponentProps/props da primitiva; não interpretar como ausência de propriedades.

## C21 — MainLayout

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/layout/MainLayout.tsx:1` |
| Categoria | Shell interno |
| Responsabilidade / comportamento | Sidebar/BottomNav, main, animação por pathname e LevelUpOverlay ligado a GameContext. |
| Variantes / observações | 27 páginas importam o layout; ele não é um Route layout persistente com Outlet. |
| Dependências externas | react; react-router-dom; framer-motion |
| Dependências locais | src/components/layout/Sidebar.tsx; src/components/layout/BottomNav.tsx; src/components/ui/LevelUpOverlay.tsx; src/contexts/GameContext.tsx |
| Consumidores diretos | src/pages/Achievements.tsx; src/pages/Agenda.tsx; src/pages/BossDetail.tsx; src/pages/Bosses.tsx; src/pages/Dashboard.tsx; src/pages/Diet.tsx; src/pages/Inventory.tsx; src/pages/Journal.tsx; src/pages/MealDetail.tsx; src/pages/Missions.tsx; src/pages/Profile.tsx; src/pages/Ranking.tsx; src/pages/Resources.tsx; src/pages/settings/AccountSettings.tsx; src/pages/settings/AppearanceSettings.tsx; src/pages/settings/FragmentsSettings.tsx; src/pages/settings/GameplaySettings.tsx; src/pages/settings/IntegrationsSettings.tsx; src/pages/settings/LegalSettings.tsx; src/pages/settings/ProfileSettings.tsx; src/pages/settings/SettingsHub.tsx; src/pages/settings/StatisticsSettings.tsx; src/pages/settings/SupportSettings.tsx; src/pages/Shop.tsx; src/pages/Skills.tsx; src/pages/Training.tsx; src/pages/TrainingDay.tsx |
| Páginas alcançáveis | src/pages/Achievements.tsx; src/pages/Agenda.tsx; src/pages/BossDetail.tsx; src/pages/Bosses.tsx; src/pages/Dashboard.tsx; src/pages/Index.tsx; src/pages/Diet.tsx; src/pages/Inventory.tsx; src/pages/Journal.tsx; src/pages/MealDetail.tsx; src/pages/Missions.tsx; src/pages/Profile.tsx; src/pages/Ranking.tsx; src/pages/Resources.tsx; src/pages/settings/AccountSettings.tsx; src/pages/settings/AppearanceSettings.tsx; src/pages/settings/FragmentsSettings.tsx; src/pages/settings/GameplaySettings.tsx; src/pages/settings/IntegrationsSettings.tsx; src/pages/settings/LegalSettings.tsx; src/pages/settings/ProfileSettings.tsx; src/pages/settings/SettingsHub.tsx; src/pages/settings/StatisticsSettings.tsx; src/pages/settings/SupportSettings.tsx; src/pages/Shop.tsx; src/pages/Skills.tsx; src/pages/Training.tsx; src/pages/TrainingDay.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | 27 páginas importam o layout; ele não é um Route layout persistente com Outlet. |

### Contrato de propriedades

`src/components/layout/MainLayout.tsx:10`

```ts
interface MainLayoutProps {
  children: ReactNode;
}
```

## C22 — PageTransition

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/layout/PageTransition.tsx:1` |
| Categoria | Animação compartilhada |
| Responsabilidade / comportamento | Fade/deslocamento em 0,25s de children. |
| Variantes / observações | Sete consumidores já dentro de MainLayout animado; sobreposição de transições. |
| Dependências externas | framer-motion; react |
| Dependências locais | Nenhuma |
| Consumidores diretos | src/pages/Achievements.tsx; src/pages/Agenda.tsx; src/pages/BossDetail.tsx; src/pages/Bosses.tsx; src/pages/Inventory.tsx; src/pages/Journal.tsx; src/pages/Resources.tsx |
| Páginas alcançáveis | src/pages/Achievements.tsx; src/pages/Agenda.tsx; src/pages/BossDetail.tsx; src/pages/Bosses.tsx; src/pages/Inventory.tsx; src/pages/Journal.tsx; src/pages/Resources.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | Sete consumidores já dentro de MainLayout animado; sobreposição de transições. |

### Contrato de propriedades

Sem interface Props nomeada. Assinatura: `src/components/layout/PageTransition.tsx:10`. Props inline ou derivadas de React.ComponentProps/props da primitiva; não interpretar como ausência de propriedades.

## C23 — Sidebar

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/layout/Sidebar.tsx:1` |
| Categoria | Navegação desktop |
| Responsabilidade / comportamento | Sete links, marca e rodapé; módulo ativo por navModules. |
| Variantes / observações | hidden md:block; largura fixa 64; setter isOpen não abre drawer. |
| Dependências externas | react; react-router-dom; lucide-react; @/assets/logo.png |
| Dependências locais | src/lib/utils.ts; src/lib/navModules.ts |
| Consumidores diretos | src/components/layout/MainLayout.tsx |
| Páginas alcançáveis | src/pages/Achievements.tsx; src/pages/Agenda.tsx; src/pages/BossDetail.tsx; src/pages/Bosses.tsx; src/pages/Dashboard.tsx; src/pages/Index.tsx; src/pages/Diet.tsx; src/pages/Inventory.tsx; src/pages/Journal.tsx; src/pages/MealDetail.tsx; src/pages/Missions.tsx; src/pages/Profile.tsx; src/pages/Ranking.tsx; src/pages/Resources.tsx; src/pages/settings/AccountSettings.tsx; src/pages/settings/AppearanceSettings.tsx; src/pages/settings/FragmentsSettings.tsx; src/pages/settings/GameplaySettings.tsx; src/pages/settings/IntegrationsSettings.tsx; src/pages/settings/LegalSettings.tsx; src/pages/settings/ProfileSettings.tsx; src/pages/settings/SettingsHub.tsx; src/pages/settings/StatisticsSettings.tsx; src/pages/settings/SupportSettings.tsx; src/pages/Shop.tsx; src/pages/Skills.tsx; src/pages/Training.tsx; src/pages/TrainingDay.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | hidden md:block; largura fixa 64; setter isOpen não abre drawer. |

### Contrato de propriedades

Sem interface Props nomeada. Assinatura: `src/components/layout/Sidebar.tsx:26`. Props inline ou derivadas de React.ComponentProps/props da primitiva; não interpretar como ausência de propriedades.

## C24 — AreaMissionsView

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/missions/AreaMissionsView.tsx:1` |
| Categoria | Subinterface de missões |
| Responsabilidade / comportamento | Seleciona área, filtra status, cria, abre resumo e exclui; counts por estado. |
| Variantes / observações | Callbacks onStart/onComplete/onUpdateProgress existem na interface, mas não são desestruturados/usados na implementação atual. |
| Dependências externas | react; lucide-react; date-fns |
| Dependências locais | src/hooks/useDragScroll.ts; src/types/game.ts; src/components/missions/CreateMissionDialog.tsx; src/services/missionPersistence.ts; src/components/missions/MissionSummaryDialog.tsx; src/lib/utils.ts; src/lib/missionStatus.ts |
| Consumidores diretos | src/pages/Missions.tsx |
| Páginas alcançáveis | src/pages/Missions.tsx |
| Estilização | Tailwind/CSS global + style inline;  |
| Temas | Parcial: cor literal/de paleta identificada; detalhes em 04/05/06. |
| Inconsistências / duplicação | Callbacks onStart/onComplete/onUpdateProgress existem na interface, mas não são desestruturados/usados na implementação atual. |

### Contrato de propriedades

`src/components/missions/AreaMissionsView.tsx:32`

```ts
interface AreaMissionsViewProps {
  attribute: AttributeType;
  missions: Mission[];
  onBack: () => void;
  onCreate: (data: CreateMissionData) => void | Promise<boolean>;
  onStart: (id: string) => void;
  onComplete: (id: string) => void;
  onUpdateProgress: (id: string, progress: number) => void;
  onDelete: (id: string) => void;
}
```

## C25 — CreateMissionDialog

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/missions/CreateMissionDialog.tsx:1` |
| Categoria | Formulário complexo |
| Responsabilidade / comportamento | Objetivo, ação, dias, deadline e dificuldade; calcula prêmio/slots; bloqueia duplicação; fecha apenas se confirmação não for false. |
| Variantes / observações | Carrossel de dificuldade, limites e cor do domínio acoplados ao formulário. |
| Dependências externas | react; framer-motion; sonner; lucide-react; date-fns; date-fns/locale |
| Dependências locais | src/contexts/GameContext.tsx; src/types/game.ts; src/components/ui/dialog.tsx; src/components/ui/button.tsx; src/components/ui/input.tsx; src/components/ui/label.tsx; src/components/ui/textarea.tsx; src/components/ui/popover.tsx; src/components/ui/calendar.tsx; src/lib/utils.ts; src/hooks/useDragScroll.ts; src/lib/missionRewards.ts; src/services/missionPersistence.ts; src/lib/missionStatus.ts |
| Consumidores diretos | src/components/missions/AreaMissionsView.tsx |
| Páginas alcançáveis | src/pages/Missions.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Parcial: cor literal/de paleta identificada; detalhes em 04/05/06. |
| Inconsistências / duplicação | Carrossel de dificuldade, limites e cor do domínio acoplados ao formulário. |

### Contrato de propriedades

`src/components/missions/CreateMissionDialog.tsx:28`

```ts
interface CreateMissionDialogProps {
  onCreate: (data: CreateMissionData) => void | Promise<boolean>;
  defaultAttribute?: AttributeType;
  customTrigger?: React.ReactNode;
}
```

## C26 — MissionSaveDialog

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/missions/MissionSaveDialog.tsx:1` |
| Categoria | Confirmação / erro de persistência |
| Responsabilidade / comportamento | Dialog global de operação de missão: saving, retry, dismiss. |
| Variantes / observações | Impede considerar feedback visual como confirmação de gravação. |
| Dependências externas | lucide-react |
| Dependências locais | src/components/ui/button.tsx; src/components/ui/dialog.tsx; src/services/missionPersistence.ts |
| Consumidores diretos | src/contexts/GameContext.tsx |
| Páginas alcançáveis | src/pages/Dashboard.tsx; src/pages/Index.tsx; src/pages/Diet.tsx; src/pages/Achievements.tsx; src/pages/Agenda.tsx; src/pages/BossDetail.tsx; src/pages/Bosses.tsx; src/pages/Inventory.tsx; src/pages/Journal.tsx; src/pages/MealDetail.tsx; src/pages/Missions.tsx; src/pages/Profile.tsx; src/pages/Ranking.tsx; src/pages/Resources.tsx; src/pages/settings/AccountSettings.tsx; src/pages/settings/AppearanceSettings.tsx; src/pages/settings/FragmentsSettings.tsx; src/pages/settings/GameplaySettings.tsx; src/pages/settings/IntegrationsSettings.tsx; src/pages/settings/LegalSettings.tsx; src/pages/settings/ProfileSettings.tsx; src/pages/settings/SettingsHub.tsx; src/pages/settings/StatisticsSettings.tsx; src/pages/settings/SupportSettings.tsx; src/pages/Shop.tsx; src/pages/Skills.tsx; src/pages/Training.tsx; src/pages/TrainingDay.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | Impede considerar feedback visual como confirmação de gravação. |

### Contrato de propriedades

`src/components/missions/MissionSaveDialog.tsx:6`

```ts
interface Props {
  state: { saving: boolean; operation: MissionOperation | null; error: string | null; retry: () => void; dismiss: () => void };
}
```

## C27 — MissionSummaryDialog

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/missions/MissionSummaryDialog.tsx:1` |
| Categoria | Resumo de missão |
| Responsabilidade / comportamento | Mostra objetivo/ação/frequência/prazo/dificuldade e XP previsto. |
| Variantes / observações | Explicita que conclusão não duplica o XP das ações diárias. |
| Dependências externas | lucide-react; date-fns; date-fns/locale |
| Dependências locais | src/types/game.ts; src/components/ui/dialog.tsx; src/components/ui/label.tsx; src/lib/utils.ts |
| Consumidores diretos | src/components/missions/AreaMissionsView.tsx |
| Páginas alcançáveis | src/pages/Missions.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Parcial: cor literal/de paleta identificada; detalhes em 04/05/06. |
| Inconsistências / duplicação | Explicita que conclusão não duplica o XP das ações diárias. |

### Contrato de propriedades

`src/components/missions/MissionSummaryDialog.tsx:14`

```ts
interface Props {
  mission: Mission | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}
```

## C28 — OnboardingWizard

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/onboarding/OnboardingWizard.tsx:1` |
| Categoria | Wizard / autenticação / upload |
| Responsabilidade / comportamento | Start/login, encontro, nome, classe, personagem/avatar, habilidades, resumo; persistência de perfil/atributos; instalação PWA. |
| Variantes / observações | 1359 linhas; Embla e subcomponentes; maior concentração de estilos inline; alto acoplamento. |
| Dependências externas | react; react-router-dom; framer-motion; lucide-react; sonner; @/assets/hakim2.webp; @/assets/logo.png; @/assets/class-curandeiro.webp; @/assets/class-warrior-v2.webp; @/assets/class-mage-v2.webp; @/assets/class-rogue-v2.webp; @/assets/class-paladin-v2.webp; embla-carousel-react |
| Dependências locais | src/components/ui/button.tsx; src/components/ui/input.tsx; src/components/ui/slider.tsx; src/integrations/supabase/client.ts; src/services/auth.ts; src/lib/edgeFunctionError.ts; src/contexts/AuthContext.tsx; src/components/onboarding/StepIndicator.tsx; src/components/dashboard/SkillsRadar.tsx |
| Consumidores diretos | src/pages/Index.tsx; src/pages/OnboardingPreview.tsx |
| Páginas alcançáveis | src/pages/Index.tsx; src/pages/OnboardingPreview.tsx |
| Estilização | Tailwind/CSS global + style inline; Framer Motion. |
| Temas | Parcial: cor literal/de paleta identificada; detalhes em 04/05/06. |
| Inconsistências / duplicação | 1359 linhas; Embla e subcomponentes; maior concentração de estilos inline; alto acoplamento. |

### Contrato de propriedades

`src/components/onboarding/OnboardingWizard.tsx:43`

```ts
interface OnboardingWizardProps {
  onComplete: (data: { name: string; avatar: string | null; initialSkills?: Record<string, number>; class?: string }) => void;
  initialAuthView?: 'intro' | 'login';
}
```

`src/components/onboarding/OnboardingWizard.tsx:1079`

```ts
interface SummaryProps {
  variants: Variants;
  name: string;
  chosenClass: ClassKey | null;
  avatar: string | null;
  skillValues: Record<string, number>;
  onFinish: () => void;
  onBack?: () => void;
}
```

## C29 — StepIndicator

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/onboarding/StepIndicator.tsx:1` |
| Categoria | Indicador de progresso |
| Responsabilidade / comportamento | Etapa atual/total e segmentos com estado ativo. |
| Variantes / observações | Não contém navegação nem persistência. |
| Dependências externas | framer-motion |
| Dependências locais | Nenhuma |
| Consumidores diretos | src/components/onboarding/OnboardingWizard.tsx |
| Páginas alcançáveis | src/pages/Index.tsx; src/pages/OnboardingPreview.tsx |
| Estilização | Tailwind/CSS global + style inline; Framer Motion. |
| Temas | Parcial: cor literal/de paleta identificada; detalhes em 04/05/06. |
| Inconsistências / duplicação | Não contém navegação nem persistência. |

### Contrato de propriedades

`src/components/onboarding/StepIndicator.tsx:3`

```ts
interface StepIndicatorProps {
  current: number; // 1-based
  total: number;
}
```

## C30 — RankingAvatar

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/ranking/RankingAvatar.tsx:1` |
| Categoria | Avatar |
| Responsabilidade / comportamento | Imagem com fallback acessível quando ausente/falha. |
| Variantes / observações | Componente reaproveitável; há teste de fallback. |
| Dependências externas | react; lucide-react |
| Dependências locais | Nenhuma |
| Consumidores diretos | src/pages/Ranking.tsx |
| Páginas alcançáveis | src/pages/Ranking.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | Componente reaproveitável; há teste de fallback. |

### Contrato de propriedades

Sem interface Props nomeada. Assinatura: `src/components/ranking/RankingAvatar.tsx:4`. Props inline ou derivadas de React.ComponentProps/props da primitiva; não interpretar como ausência de propriedades.

## C31 — SettingsCard

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/settings/SettingsCard.tsx:1` |
| Categoria | Card navegável |
| Responsabilidade / comportamento | Ícone, título, descrição, destino/callback e danger; navega ou executa callback. |
| Variantes / observações | Botão compartilhado; variante danger e efeitos neon. |
| Dependências externas | lucide-react; framer-motion; react-router-dom |
| Dependências locais | src/lib/utils.ts |
| Consumidores diretos | src/pages/settings/LegalSettings.tsx; src/pages/settings/SettingsHub.tsx; src/pages/settings/SupportSettings.tsx |
| Páginas alcançáveis | src/pages/settings/LegalSettings.tsx; src/pages/settings/SettingsHub.tsx; src/pages/settings/SupportSettings.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | Botão compartilhado; variante danger e efeitos neon. |

### Contrato de propriedades

`src/components/settings/SettingsCard.tsx:6`

```ts
interface SettingsCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  to?: string;
  onClick?: () => void;
  danger?: boolean;
}
```

## C32 — SettingsHeader

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/settings/SettingsHeader.tsx:1` |
| Categoria | Header / voltar |
| Responsabilidade / comportamento | Ícone/título/subtítulo e backTo opcional. |
| Variantes / observações | Utilizado em oito subpáginas; outros headers continuam locais. |
| Dependências externas | lucide-react; react-router-dom |
| Dependências locais | Nenhuma |
| Consumidores diretos | src/pages/settings/AccountSettings.tsx; src/pages/settings/AppearanceSettings.tsx; src/pages/settings/FragmentsSettings.tsx; src/pages/settings/GameplaySettings.tsx; src/pages/settings/IntegrationsSettings.tsx; src/pages/settings/ProfileSettings.tsx; src/pages/settings/StatisticsSettings.tsx; src/pages/settings/SupportSettings.tsx |
| Páginas alcançáveis | src/pages/settings/AccountSettings.tsx; src/pages/settings/AppearanceSettings.tsx; src/pages/settings/FragmentsSettings.tsx; src/pages/settings/GameplaySettings.tsx; src/pages/settings/IntegrationsSettings.tsx; src/pages/settings/ProfileSettings.tsx; src/pages/settings/StatisticsSettings.tsx; src/pages/settings/SupportSettings.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | Utilizado em oito subpáginas; outros headers continuam locais. |

### Contrato de propriedades

`src/components/settings/SettingsHeader.tsx:4`

```ts
interface SettingsHeaderProps {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  backTo?: string;
}
```

## C33 — AddSkillDialog

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/skills/AddSkillDialog.tsx:1` |
| Categoria | Formulário de habilidade |
| Responsabilidade / comportamento | Nome, descrição opcional e ícone; atributo recebido; chama onAddSkill e reseta. |
| Variantes / observações | Nome obrigatório; sem mudança manual de XP neste formulário. |
| Dependências externas | react; lucide-react |
| Dependências locais | src/components/ui/dialog.tsx; src/components/ui/button.tsx; src/components/ui/input.tsx; src/components/ui/label.tsx; src/components/ui/textarea.tsx; src/types/game.ts; src/lib/utils.ts |
| Consumidores diretos | src/pages/Skills.tsx |
| Páginas alcançáveis | src/pages/Skills.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | Nome obrigatório; sem mudança manual de XP neste formulário. |

### Contrato de propriedades

`src/components/skills/AddSkillDialog.tsx:17`

```ts
interface AddSkillDialogProps {
  attribute: AttributeType;
  onAddSkill: (skill: {
    name: string;
    description: string;
    icon: string;
    attribute: AttributeType;
  }) => void;
}
```

## C34 — ThemeSelector

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/theme/ThemeSelector.tsx:1` |
| Categoria | Seletor de aparência |
| Responsabilidade / comportamento | Itera seis temas e chama setTheme; ThemeCard com prévia e check. |
| Variantes / observações | Cores de prévia duplicam CSS; escolha não expõe aria-pressed/radio. |
| Dependências externas | framer-motion; lucide-react |
| Dependências locais | src/contexts/ThemeContext.tsx |
| Consumidores diretos | src/pages/settings/AppearanceSettings.tsx |
| Páginas alcançáveis | src/pages/settings/AppearanceSettings.tsx |
| Estilização | Tailwind/CSS global + style inline; Framer Motion. |
| Temas | Parcial: cor literal/de paleta identificada; detalhes em 04/05/06. |
| Inconsistências / duplicação | Cores de prévia duplicam CSS; escolha não expõe aria-pressed/radio. |

### Contrato de propriedades

Sem interface Props nomeada. Assinatura: `src/components/theme/ThemeSelector.tsx:52`. Props inline ou derivadas de React.ComponentProps/props da primitiva; não interpretar como ausência de propriedades.

## C35 — AddExerciseDialog

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/training/AddExerciseDialog.tsx:1` |
| Categoria | Formulário de exercício |
| Responsabilidade / comportamento | Nome obrigatório, séries, reps e peso inicial; NumberStepper e onSave. |
| Variantes / observações | Séries 1–20, reps 1–100, peso 0–500 passo 2,5. |
| Dependências externas | react; lucide-react |
| Dependências locais | src/components/ui/dialog.tsx; src/components/ui/button.tsx; src/components/ui/input.tsx; src/components/ui/label.tsx |
| Consumidores diretos | src/pages/TrainingDay.tsx |
| Páginas alcançáveis | src/pages/TrainingDay.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | Séries 1–20, reps 1–100, peso 0–500 passo 2,5. |

### Contrato de propriedades

`src/components/training/AddExerciseDialog.tsx:8`

```ts
export interface ExerciseDraft {
  name: string;
  sets: number;
  reps: number;
  weight: number;
}
```

`src/components/training/AddExerciseDialog.tsx:15`

```ts
interface AddExerciseDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSave: (draft: ExerciseDraft) => void;
}
```

## C36 — ExerciseCard

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/training/ExerciseCard.tsx:1` |
| Categoria | Editor de exercício/séries |
| Responsabilidade / comportamento | Editar nome/reps/peso e conclusão; adicionar/remover séries e exercício; estado locked. |
| Variantes / observações | aria-pressed para séries; estilos por estado funcional. |
| Dependências externas | react; framer-motion; lucide-react |
| Dependências locais | src/lib/workoutStorage.ts; src/lib/utils.ts |
| Consumidores diretos | src/pages/TrainingDay.tsx |
| Páginas alcançáveis | src/pages/TrainingDay.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | aria-pressed para séries; estilos por estado funcional. |

### Contrato de propriedades

`src/components/training/ExerciseCard.tsx:7`

```ts
interface ExerciseCardProps {
  exercise: Exercise;
  onChange: (updated: Exercise) => void;
  onDelete: () => void;
  locked?: boolean;
}
```

## C37 — MuscleIcon

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/training/MuscleIcon.tsx:1` |
| Categoria | Ícone de domínio |
| Responsabilidade / comportamento | Mapeia MuscleId para arte ou ícone, ativo/inativo. |
| Variantes / observações | aria-hidden e estilos de ativo; preservar URLs públicas/importadas. |
| Dependências externas | @/assets/muscles/chest.webp; @/assets/muscles/back.webp; @/assets/muscles/shoulders.webp; @/assets/muscles/trapezius.webp; @/assets/muscles/biceps.webp; @/assets/muscles/triceps.webp; @/assets/muscles/forearms.webp; @/assets/muscles/abs.webp; @/assets/muscles/glutes.webp; @/assets/muscles/quads.webp; @/assets/muscles/hamstrings.webp; @/assets/muscles/adductors.webp; @/assets/muscles/abductors.webp; @/assets/muscles/calves.webp; @/assets/muscles/cardio.webp; @/assets/muscles/full_body.webp |
| Dependências locais | src/lib/workoutStorage.ts; src/lib/utils.ts |
| Consumidores diretos | src/components/training/MuscleSelectorDialog.tsx; src/pages/TrainingDay.tsx |
| Páginas alcançáveis | src/pages/TrainingDay.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | aria-hidden e estilos de ativo; preservar URLs públicas/importadas. |

### Contrato de propriedades

`src/components/training/MuscleIcon.tsx:39`

```ts
interface MuscleIconProps {
  id: MuscleId;
  active?: boolean;
  className?: string;
}
```

## C38 — MuscleSelectorDialog

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/training/MuscleSelectorDialog.tsx:1` |
| Categoria | Modal de seleção múltipla |
| Responsabilidade / comportamento | Copia seleção ao abrir, alterna músculos, limpa/salva; lista scrollável com rodapé. |
| Variantes / observações | Usa DialogPrimitive.Content próprio além do wrapper; tela inteira no mobile. |
| Dependências externas | react; framer-motion; lucide-react; @radix-ui/react-dialog |
| Dependências locais | src/components/ui/dialog.tsx; src/components/ui/button.tsx; src/lib/workoutStorage.ts; src/components/training/MuscleIcon.tsx; src/lib/utils.ts |
| Consumidores diretos | src/pages/TrainingDay.tsx |
| Páginas alcançáveis | src/pages/TrainingDay.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | Usa DialogPrimitive.Content próprio além do wrapper; tela inteira no mobile. |

### Contrato de propriedades

`src/components/training/MuscleSelectorDialog.tsx:11`

```ts
interface MuscleSelectorDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  selected: MuscleId[];
  onSave: (ids: MuscleId[]) => void;
}
```

## C39 — TrainingPlanDialog

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/training/TrainingPlanDialog.tsx:1` |
| Categoria | Formulário de treino |
| Responsabilidade / comportamento | Nascimento/idade, altura, peso, dias e horário; atualiza perfil faltante; callback onSave. |
| Variantes / observações | NumberStepper duplicado; peso até 200 enquanto dieta permite 250. |
| Dependências externas | react; framer-motion; lucide-react; date-fns; date-fns/locale |
| Dependências locais | src/components/ui/dialog.tsx; src/components/ui/button.tsx; src/components/ui/popover.tsx; src/components/ui/calendar.tsx; src/lib/utils.ts; src/contexts/GameContext.tsx; src/integrations/supabase/client.ts; src/lib/workoutStorage.ts; src/integrations/supabase/types.ts |
| Consumidores diretos | src/lib/workoutStorage.ts; src/pages/Training.tsx |
| Páginas alcançáveis | src/pages/TrainingDay.tsx; src/pages/Training.tsx; src/pages/Agenda.tsx; src/pages/Dashboard.tsx; src/pages/Index.tsx; src/pages/settings/IntegrationsSettings.tsx; src/pages/settings/StatisticsSettings.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | NumberStepper duplicado; peso até 200 enquanto dieta permite 250. |

### Contrato de propriedades

`src/components/training/TrainingPlanDialog.tsx:19`

```ts
export interface TrainingPlan {
  age: number;
  height: number;
  weight: number;
  days: WeekDayKey[];
  time?: string;
}
```

`src/components/training/TrainingPlanDialog.tsx:27`

```ts
interface TrainingPlanDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initial?: TrainingPlanData | null;
  onSave: (plan: TrainingPlan) => void;
}
```

`src/components/training/TrainingPlanDialog.tsx:56`

```ts
interface NumberStepperProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  unit?: string;
  onChange: (v: number) => void;
}
```

## C40 — WorkoutResultDialog

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/training/WorkoutResultDialog.tsx:1` |
| Categoria | Resultado de treino |
| Responsabilidade / comportamento | success/early-end, exercícios, duração e fechar; recompensa textual. |
| Variantes / observações | Overlay customizado; concatena sufixos hex a cor hsl, candidato a CSS inválido a confirmar no navegador. |
| Dependências externas | framer-motion; lucide-react |
| Dependências locais | Nenhuma |
| Consumidores diretos | src/pages/TrainingDay.tsx |
| Páginas alcançáveis | src/pages/TrainingDay.tsx |
| Estilização | Tailwind/CSS global + style inline; Framer Motion. |
| Temas | Parcial: cor literal/de paleta identificada; detalhes em 04/05/06. |
| Inconsistências / duplicação | Overlay customizado; concatena sufixos hex a cor hsl, candidato a CSS inválido a confirmar no navegador. |

### Contrato de propriedades

`src/components/training/WorkoutResultDialog.tsx:4`

```ts
interface WorkoutResultDialogProps {
  open: boolean;
  variant: 'success' | 'early-end';
  exercisesDone: number;
  exercisesTotal: number;
  durationMin: number;
  onClose: () => void;
}
```

## C41 — alert-dialog

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/ui/alert-dialog.tsx:1` |
| Categoria | Primitiva compartilhada |
| Responsabilidade / comportamento | AlertDialog Radix para confirmação com action/cancel; usado em exclusões de boss/plano. |
| Variantes / observações | AlertDialog Radix para confirmação com action/cancel; usado em exclusões de boss/plano. |
| Dependências externas | react; @radix-ui/react-alert-dialog |
| Dependências locais | src/lib/utils.ts; src/components/ui/button.tsx |
| Consumidores diretos | src/pages/BossDetail.tsx; src/pages/Bosses.tsx; src/pages/Training.tsx |
| Páginas alcançáveis | src/pages/BossDetail.tsx; src/pages/Bosses.tsx; src/pages/Training.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Parcial: cor literal/de paleta identificada; detalhes em 04/05/06. |
| Inconsistências / duplicação | As páginas podem sobrescrever className; compatibilidade acessível não comprovada só pelo wrapper. |

### Contrato de propriedades

Sem interface Props nomeada. Props inline ou derivadas de React.ComponentProps/props da primitiva; não interpretar como ausência de propriedades.

## C42 — button

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/ui/button.tsx:1` |
| Categoria | Primitiva compartilhada |
| Responsabilidade / comportamento | Botão com CVA; variantes default/destructive/outline/secondary/ghost/link, tamanhos default/sm/lg/icon e asChild. |
| Variantes / observações | Botão com CVA; variantes default/destructive/outline/secondary/ghost/link, tamanhos default/sm/lg/icon e asChild. |
| Dependências externas | react; @radix-ui/react-slot; class-variance-authority |
| Dependências locais | src/lib/utils.ts |
| Consumidores diretos | src/components/agenda/AddEventDialog.tsx; src/components/auth/SetPassword.tsx; src/components/bosses/BossQuizDialog.tsx; src/components/diet/DietPlanDialog.tsx; src/components/diet/FoodDialog.tsx; src/components/diet/MealDialog.tsx; src/components/ErrorBoundary.tsx; src/components/inventory/AddTransactionDialog.tsx; src/components/inventory/ResourceBag.tsx; src/components/journal/JournalEntryDialog.tsx; src/components/missions/CreateMissionDialog.tsx; src/components/missions/MissionSaveDialog.tsx; src/components/onboarding/OnboardingWizard.tsx; src/components/skills/AddSkillDialog.tsx; src/components/training/AddExerciseDialog.tsx; src/components/training/MuscleSelectorDialog.tsx; src/components/training/TrainingPlanDialog.tsx; src/components/ui/alert-dialog.tsx; src/components/ui/calendar.tsx; src/contexts/BossContext.tsx; src/pages/BossDetail.tsx; src/pages/Bosses.tsx; src/pages/InactiveSubscription.tsx; src/pages/Journal.tsx; src/pages/MealDetail.tsx; src/pages/settings/IntegrationsSettings.tsx; src/pages/settings/ProfileSettings.tsx; src/pages/Training.tsx; src/pages/TrainingDay.tsx |
| Páginas alcançáveis | src/pages/Agenda.tsx; src/pages/Index.tsx; src/pages/Bosses.tsx; src/pages/Diet.tsx; src/pages/MealDetail.tsx; src/pages/Resources.tsx; src/pages/Journal.tsx; src/pages/Missions.tsx; src/pages/Dashboard.tsx; src/pages/Achievements.tsx; src/pages/BossDetail.tsx; src/pages/Inventory.tsx; src/pages/Profile.tsx; src/pages/Ranking.tsx; src/pages/settings/AccountSettings.tsx; src/pages/settings/AppearanceSettings.tsx; src/pages/settings/FragmentsSettings.tsx; src/pages/settings/GameplaySettings.tsx; src/pages/settings/IntegrationsSettings.tsx; src/pages/settings/LegalSettings.tsx; src/pages/settings/ProfileSettings.tsx; src/pages/settings/SettingsHub.tsx; src/pages/settings/StatisticsSettings.tsx; src/pages/settings/SupportSettings.tsx; src/pages/Shop.tsx; src/pages/Skills.tsx; src/pages/Training.tsx; src/pages/TrainingDay.tsx; src/pages/OnboardingPreview.tsx; src/pages/InactiveSubscription.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | Há botões nativos independentes que não passam por esta API. |

### Contrato de propriedades

`src/components/ui/button.tsx:33`

```ts
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}
```

## C43 — calendar

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/ui/calendar.tsx:1` |
| Categoria | Primitiva compartilhada |
| Responsabilidade / comportamento | react-day-picker com navegação/selects e scroll; classNames locais e props de DayPicker. |
| Variantes / observações | react-day-picker com navegação/selects e scroll; classNames locais e props de DayPicker. |
| Dependências externas | react; lucide-react; react-day-picker; date-fns/locale |
| Dependências locais | src/lib/utils.ts; src/components/ui/button.tsx; src/components/ui/select.tsx; src/components/ui/scroll-area.tsx |
| Consumidores diretos | src/components/agenda/AddEventDialog.tsx; src/components/diet/DietPlanDialog.tsx; src/components/inventory/AddTransactionDialog.tsx; src/components/inventory/ResourceBag.tsx; src/components/missions/CreateMissionDialog.tsx; src/components/training/TrainingPlanDialog.tsx; src/pages/settings/ProfileSettings.tsx |
| Páginas alcançáveis | src/pages/Agenda.tsx; src/pages/Diet.tsx; src/pages/Resources.tsx; src/pages/Missions.tsx; src/pages/TrainingDay.tsx; src/pages/Dashboard.tsx; src/pages/Index.tsx; src/pages/settings/IntegrationsSettings.tsx; src/pages/settings/StatisticsSettings.tsx; src/pages/Training.tsx; src/pages/settings/ProfileSettings.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | As páginas podem sobrescrever className; compatibilidade acessível não comprovada só pelo wrapper. |

### Contrato de propriedades

`src/components/ui/calendar.tsx:11`

```ts
export type CalendarProps = React.ComponentProps<typeof DayPicker>;
```

## C44 — checkbox

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/ui/checkbox.tsx:1` |
| Categoria | Primitiva compartilhada |
| Responsabilidade / comportamento | Checkbox Radix; checked/indeterminate e indicador. |
| Variantes / observações | Checkbox Radix; checked/indeterminate e indicador. |
| Dependências externas | react; @radix-ui/react-checkbox; lucide-react |
| Dependências locais | src/lib/utils.ts |
| Consumidores diretos | src/components/agenda/AddEventDialog.tsx |
| Páginas alcançáveis | src/pages/Agenda.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | As páginas podem sobrescrever className; compatibilidade acessível não comprovada só pelo wrapper. |

### Contrato de propriedades

Sem interface Props nomeada. Props inline ou derivadas de React.ComponentProps/props da primitiva; não interpretar como ausência de propriedades.

## C45 — dialog

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/ui/dialog.tsx:1` |
| Categoria | Primitiva compartilhada |
| Responsabilidade / comportamento | Dialog Radix, overlay/portal/content/header/footer/title/description e close. |
| Variantes / observações | Dialog Radix, overlay/portal/content/header/footer/title/description e close. |
| Dependências externas | react; @radix-ui/react-dialog; lucide-react |
| Dependências locais | src/lib/utils.ts |
| Consumidores diretos | src/components/agenda/AddEventDialog.tsx; src/components/bosses/BossQuizDialog.tsx; src/components/diet/DietPlanDialog.tsx; src/components/diet/FoodDialog.tsx; src/components/diet/MealDialog.tsx; src/components/inventory/AddTransactionDialog.tsx; src/components/journal/JournalEntryDialog.tsx; src/components/missions/CreateMissionDialog.tsx; src/components/missions/MissionSaveDialog.tsx; src/components/missions/MissionSummaryDialog.tsx; src/components/skills/AddSkillDialog.tsx; src/components/training/AddExerciseDialog.tsx; src/components/training/MuscleSelectorDialog.tsx; src/components/training/TrainingPlanDialog.tsx; src/contexts/BossContext.tsx; src/pages/BossDetail.tsx; src/pages/Bosses.tsx; src/pages/Journal.tsx; src/pages/Skills.tsx |
| Páginas alcançáveis | src/pages/Agenda.tsx; src/pages/Bosses.tsx; src/pages/Diet.tsx; src/pages/MealDetail.tsx; src/pages/Resources.tsx; src/pages/Journal.tsx; src/pages/Missions.tsx; src/pages/Dashboard.tsx; src/pages/Index.tsx; src/pages/Achievements.tsx; src/pages/BossDetail.tsx; src/pages/Inventory.tsx; src/pages/Profile.tsx; src/pages/Ranking.tsx; src/pages/settings/AccountSettings.tsx; src/pages/settings/AppearanceSettings.tsx; src/pages/settings/FragmentsSettings.tsx; src/pages/settings/GameplaySettings.tsx; src/pages/settings/IntegrationsSettings.tsx; src/pages/settings/LegalSettings.tsx; src/pages/settings/ProfileSettings.tsx; src/pages/settings/SettingsHub.tsx; src/pages/settings/StatisticsSettings.tsx; src/pages/settings/SupportSettings.tsx; src/pages/Shop.tsx; src/pages/Skills.tsx; src/pages/Training.tsx; src/pages/TrainingDay.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Parcial: cor literal/de paleta identificada; detalhes em 04/05/06. |
| Inconsistências / duplicação | As páginas podem sobrescrever className; compatibilidade acessível não comprovada só pelo wrapper. |

### Contrato de propriedades

Sem interface Props nomeada. Props inline ou derivadas de React.ComponentProps/props da primitiva; não interpretar como ausência de propriedades.

## C46 — HexagonRank

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/ui/HexagonRank.tsx:1` |
| Categoria | Primitiva compartilhada |
| Responsabilidade / comportamento | Badge hexagonal E/D/C/B/A/S/SS/SSS; size sm/md/lg/xl e active; também exporta RankGrid. |
| Variantes / observações | Badge hexagonal E/D/C/B/A/S/SS/SSS; size sm/md/lg/xl e active; também exporta RankGrid. |
| Dependências externas | Sem import externo direto |
| Dependências locais | src/lib/utils.ts |
| Consumidores diretos | src/components/dashboard/CharacterCard.tsx |
| Páginas alcançáveis | src/pages/Profile.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Parcial: cor literal/de paleta identificada; detalhes em 04/05/06. |
| Inconsistências / duplicação | As páginas podem sobrescrever className; compatibilidade acessível não comprovada só pelo wrapper. |

### Contrato de propriedades

`src/components/ui/HexagonRank.tsx:5`

```ts
interface HexagonRankProps {
  rank: RankLevel;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  active?: boolean;
  className?: string;
}
```

`src/components/ui/HexagonRank.tsx:94`

```ts
interface RankGridProps {
  currentRank: RankLevel;
  className?: string;
}
```

## C47 — input

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/ui/input.tsx:1` |
| Categoria | Primitiva compartilhada |
| Responsabilidade / comportamento | Input nativo forwardRef com classe semântica e suporte às props HTML. |
| Variantes / observações | Input nativo forwardRef com classe semântica e suporte às props HTML. |
| Dependências externas | react |
| Dependências locais | src/lib/utils.ts |
| Consumidores diretos | src/components/agenda/AddEventDialog.tsx; src/components/auth/SetPassword.tsx; src/components/bosses/BossQuizDialog.tsx; src/components/diet/FoodDialog.tsx; src/components/diet/MealDialog.tsx; src/components/inventory/AddTransactionDialog.tsx; src/components/journal/JournalEntryDialog.tsx; src/components/missions/CreateMissionDialog.tsx; src/components/onboarding/OnboardingWizard.tsx; src/components/skills/AddSkillDialog.tsx; src/components/training/AddExerciseDialog.tsx; src/pages/Journal.tsx |
| Páginas alcançáveis | src/pages/Agenda.tsx; src/pages/Index.tsx; src/pages/Bosses.tsx; src/pages/Diet.tsx; src/pages/MealDetail.tsx; src/pages/Resources.tsx; src/pages/Journal.tsx; src/pages/Missions.tsx; src/pages/OnboardingPreview.tsx; src/pages/Skills.tsx; src/pages/TrainingDay.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | As páginas podem sobrescrever className; compatibilidade acessível não comprovada só pelo wrapper. |

### Contrato de propriedades

Sem interface Props nomeada. Props inline ou derivadas de React.ComponentProps/props da primitiva; não interpretar como ausência de propriedades.

## C48 — label

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/ui/label.tsx:1` |
| Categoria | Primitiva compartilhada |
| Responsabilidade / comportamento | Label Radix; associa campo por htmlFor. |
| Variantes / observações | Label Radix; associa campo por htmlFor. |
| Dependências externas | react; @radix-ui/react-label; class-variance-authority |
| Dependências locais | src/lib/utils.ts |
| Consumidores diretos | src/components/agenda/AddEventDialog.tsx; src/components/diet/FoodDialog.tsx; src/components/diet/MealDialog.tsx; src/components/inventory/AddTransactionDialog.tsx; src/components/journal/JournalEntryDialog.tsx; src/components/missions/CreateMissionDialog.tsx; src/components/missions/MissionSummaryDialog.tsx; src/components/skills/AddSkillDialog.tsx; src/components/training/AddExerciseDialog.tsx; src/pages/Journal.tsx |
| Páginas alcançáveis | src/pages/Agenda.tsx; src/pages/Diet.tsx; src/pages/MealDetail.tsx; src/pages/Resources.tsx; src/pages/Journal.tsx; src/pages/Missions.tsx; src/pages/Skills.tsx; src/pages/TrainingDay.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | As páginas podem sobrescrever className; compatibilidade acessível não comprovada só pelo wrapper. |

### Contrato de propriedades

Sem interface Props nomeada. Props inline ou derivadas de React.ComponentProps/props da primitiva; não interpretar como ausência de propriedades.

## C49 — LevelUpOverlay

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/ui/LevelUpOverlay.tsx:1` |
| Categoria | Primitiva compartilhada |
| Responsabilidade / comportamento | Overlay global de nível; partículas, anéis e callback onComplete; show controla visibilidade. |
| Variantes / observações | Overlay global de nível; partículas, anéis e callback onComplete; show controla visibilidade. |
| Dependências externas | react; framer-motion; lucide-react; @/assets/hakim-mascot.webp |
| Dependências locais | Nenhuma |
| Consumidores diretos | src/components/layout/MainLayout.tsx; src/pages/Dashboard.tsx |
| Páginas alcançáveis | src/pages/Achievements.tsx; src/pages/Agenda.tsx; src/pages/BossDetail.tsx; src/pages/Bosses.tsx; src/pages/Dashboard.tsx; src/pages/Index.tsx; src/pages/Diet.tsx; src/pages/Inventory.tsx; src/pages/Journal.tsx; src/pages/MealDetail.tsx; src/pages/Missions.tsx; src/pages/Profile.tsx; src/pages/Ranking.tsx; src/pages/Resources.tsx; src/pages/settings/AccountSettings.tsx; src/pages/settings/AppearanceSettings.tsx; src/pages/settings/FragmentsSettings.tsx; src/pages/settings/GameplaySettings.tsx; src/pages/settings/IntegrationsSettings.tsx; src/pages/settings/LegalSettings.tsx; src/pages/settings/ProfileSettings.tsx; src/pages/settings/SettingsHub.tsx; src/pages/settings/StatisticsSettings.tsx; src/pages/settings/SupportSettings.tsx; src/pages/Shop.tsx; src/pages/Skills.tsx; src/pages/Training.tsx; src/pages/TrainingDay.tsx |
| Estilização | Tailwind/CSS global + style inline; Framer Motion. |
| Temas | Parcial: cor literal/de paleta identificada; detalhes em 04/05/06. |
| Inconsistências / duplicação | As páginas podem sobrescrever className; compatibilidade acessível não comprovada só pelo wrapper. |

### Contrato de propriedades

`src/components/ui/LevelUpOverlay.tsx:6`

```ts
interface LevelUpOverlayProps {
  level: number;
  show: boolean;
  onComplete: () => void;
}
```

## C50 — popover

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/ui/popover.tsx:1` |
| Categoria | Primitiva compartilhada |
| Responsabilidade / comportamento | Popover Radix, portal e posicionamento; calendários e intervalos. |
| Variantes / observações | Popover Radix, portal e posicionamento; calendários e intervalos. |
| Dependências externas | react; @radix-ui/react-popover |
| Dependências locais | src/lib/utils.ts |
| Consumidores diretos | src/components/agenda/AddEventDialog.tsx; src/components/diet/DietPlanDialog.tsx; src/components/inventory/AddTransactionDialog.tsx; src/components/inventory/ResourceBag.tsx; src/components/missions/CreateMissionDialog.tsx; src/components/training/TrainingPlanDialog.tsx; src/pages/settings/ProfileSettings.tsx |
| Páginas alcançáveis | src/pages/Agenda.tsx; src/pages/Diet.tsx; src/pages/Resources.tsx; src/pages/Missions.tsx; src/pages/TrainingDay.tsx; src/pages/Dashboard.tsx; src/pages/Index.tsx; src/pages/settings/IntegrationsSettings.tsx; src/pages/settings/StatisticsSettings.tsx; src/pages/Training.tsx; src/pages/settings/ProfileSettings.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | As páginas podem sobrescrever className; compatibilidade acessível não comprovada só pelo wrapper. |

### Contrato de propriedades

Sem interface Props nomeada. Props inline ou derivadas de React.ComponentProps/props da primitiva; não interpretar como ausência de propriedades.

## C51 — scroll-area

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/ui/scroll-area.tsx:1` |
| Categoria | Primitiva compartilhada |
| Responsabilidade / comportamento | ScrollArea Radix com viewport e scrollbar. |
| Variantes / observações | ScrollArea Radix com viewport e scrollbar. |
| Dependências externas | react; @radix-ui/react-scroll-area |
| Dependências locais | src/lib/utils.ts |
| Consumidores diretos | src/components/ui/calendar.tsx |
| Páginas alcançáveis | src/pages/Agenda.tsx; src/pages/Diet.tsx; src/pages/Resources.tsx; src/pages/Missions.tsx; src/pages/TrainingDay.tsx; src/pages/Dashboard.tsx; src/pages/Index.tsx; src/pages/settings/IntegrationsSettings.tsx; src/pages/settings/StatisticsSettings.tsx; src/pages/Training.tsx; src/pages/settings/ProfileSettings.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | As páginas podem sobrescrever className; compatibilidade acessível não comprovada só pelo wrapper. |

### Contrato de propriedades

Sem interface Props nomeada. Props inline ou derivadas de React.ComponentProps/props da primitiva; não interpretar como ausência de propriedades.

## C52 — select

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/ui/select.tsx:1` |
| Categoria | Primitiva compartilhada |
| Responsabilidade / comportamento | Select Radix com trigger, viewport/portal, opções e indicadores; navegação por teclado delegada à primitiva. |
| Variantes / observações | Select Radix com trigger, viewport/portal, opções e indicadores; navegação por teclado delegada à primitiva. |
| Dependências externas | react; @radix-ui/react-select; lucide-react |
| Dependências locais | src/lib/utils.ts |
| Consumidores diretos | src/components/agenda/AddEventDialog.tsx; src/components/inventory/AddTransactionDialog.tsx; src/components/inventory/ResourceBag.tsx; src/components/journal/JournalEntryDialog.tsx; src/components/ui/calendar.tsx; src/pages/settings/ProfileSettings.tsx |
| Páginas alcançáveis | src/pages/Agenda.tsx; src/pages/Resources.tsx; src/pages/Journal.tsx; src/pages/Diet.tsx; src/pages/Missions.tsx; src/pages/TrainingDay.tsx; src/pages/Dashboard.tsx; src/pages/Index.tsx; src/pages/settings/IntegrationsSettings.tsx; src/pages/settings/StatisticsSettings.tsx; src/pages/Training.tsx; src/pages/settings/ProfileSettings.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | As páginas podem sobrescrever className; compatibilidade acessível não comprovada só pelo wrapper. |

### Contrato de propriedades

Sem interface Props nomeada. Props inline ou derivadas de React.ComponentProps/props da primitiva; não interpretar como ausência de propriedades.

## C53 — slider

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/ui/slider.tsx:1` |
| Categoria | Primitiva compartilhada |
| Responsabilidade / comportamento | Slider Radix; value/min/max/step; usado no onboarding. |
| Variantes / observações | Slider Radix; value/min/max/step; usado no onboarding. |
| Dependências externas | react; @radix-ui/react-slider |
| Dependências locais | src/lib/utils.ts |
| Consumidores diretos | src/components/onboarding/OnboardingWizard.tsx |
| Páginas alcançáveis | src/pages/Index.tsx; src/pages/OnboardingPreview.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | As páginas podem sobrescrever className; compatibilidade acessível não comprovada só pelo wrapper. |

### Contrato de propriedades

Sem interface Props nomeada. Props inline ou derivadas de React.ComponentProps/props da primitiva; não interpretar como ausência de propriedades.

## C54 — sonner

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/ui/sonner.tsx:1` |
| Categoria | Primitiva compartilhada |
| Responsabilidade / comportamento | Sonner top-center; usa useTheme de next-themes sem esse provider na árvore atual. |
| Variantes / observações | Sonner top-center; usa useTheme de next-themes sem esse provider na árvore atual. |
| Dependências externas | next-themes; sonner |
| Dependências locais | Nenhuma |
| Consumidores diretos | src/App.tsx |
| Páginas alcançáveis | Montagem global por App ou contexto; não implica página órfã |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | As páginas podem sobrescrever className; compatibilidade acessível não comprovada só pelo wrapper. |

### Contrato de propriedades

`src/components/ui/sonner.tsx:4`

```ts
type ToasterProps = React.ComponentProps<typeof Sonner>;
```

## C55 — tabs

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/ui/tabs.tsx:1` |
| Categoria | Primitiva compartilhada |
| Responsabilidade / comportamento | Tabs Radix; list/trigger/content; usado em ResourceBag. |
| Variantes / observações | Tabs Radix; list/trigger/content; usado em ResourceBag. |
| Dependências externas | react; @radix-ui/react-tabs |
| Dependências locais | src/lib/utils.ts |
| Consumidores diretos | src/components/inventory/ResourceBag.tsx |
| Páginas alcançáveis | src/pages/Resources.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | As páginas podem sobrescrever className; compatibilidade acessível não comprovada só pelo wrapper. |

### Contrato de propriedades

Sem interface Props nomeada. Props inline ou derivadas de React.ComponentProps/props da primitiva; não interpretar como ausência de propriedades.

## C56 — textarea

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/ui/textarea.tsx:1` |
| Categoria | Primitiva compartilhada |
| Responsabilidade / comportamento | Textarea nativa forwardRef; estados disabled/foco; estilo compartilhado. |
| Variantes / observações | Textarea nativa forwardRef; estados disabled/foco; estilo compartilhado. |
| Dependências externas | react |
| Dependências locais | src/lib/utils.ts |
| Consumidores diretos | src/components/agenda/AddEventDialog.tsx; src/components/journal/JournalEntryDialog.tsx; src/components/missions/CreateMissionDialog.tsx; src/components/skills/AddSkillDialog.tsx |
| Páginas alcançáveis | src/pages/Agenda.tsx; src/pages/Journal.tsx; src/pages/Missions.tsx; src/pages/Skills.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | As páginas podem sobrescrever className; compatibilidade acessível não comprovada só pelo wrapper. |

### Contrato de propriedades

`src/components/ui/textarea.tsx:5`

```ts
export type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement>;
```

## C57 — toast

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/ui/toast.tsx:1` |
| Categoria | Primitiva compartilhada |
| Responsabilidade / comportamento | Toast Radix; variantes default/destructive, ação/fechamento/viewport. |
| Variantes / observações | Toast Radix; variantes default/destructive, ação/fechamento/viewport. |
| Dependências externas | react; @radix-ui/react-toast; class-variance-authority; lucide-react |
| Dependências locais | src/lib/utils.ts |
| Consumidores diretos | src/components/ui/toaster.tsx; src/hooks/use-toast.ts |
| Páginas alcançáveis | src/pages/Resources.tsx; src/pages/Achievements.tsx; src/pages/settings/StatisticsSettings.tsx; src/pages/Inventory.tsx; src/pages/Agenda.tsx; src/pages/Dashboard.tsx; src/pages/Index.tsx; src/pages/settings/IntegrationsSettings.tsx; src/pages/Training.tsx |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Parcial: cor literal/de paleta identificada; detalhes em 04/05/06. |
| Inconsistências / duplicação | As páginas podem sobrescrever className; compatibilidade acessível não comprovada só pelo wrapper. |

### Contrato de propriedades

`src/components/ui/toast.tsx:97`

```ts
type ToastProps = React.ComponentPropsWithoutRef<typeof Toast>;
```

## C58 — toaster

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/ui/toaster.tsx:1` |
| Categoria | Primitiva compartilhada |
| Responsabilidade / comportamento | Renderiza coleção de use-toast em primitivas Radix. |
| Variantes / observações | Renderiza coleção de use-toast em primitivas Radix. |
| Dependências externas | Sem import externo direto |
| Dependências locais | src/hooks/use-toast.ts; src/components/ui/toast.tsx |
| Consumidores diretos | src/App.tsx |
| Páginas alcançáveis | Montagem global por App ou contexto; não implica página órfã |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | As páginas podem sobrescrever className; compatibilidade acessível não comprovada só pelo wrapper. |

### Contrato de propriedades

Sem interface Props nomeada. Props inline ou derivadas de React.ComponentProps/props da primitiva; não interpretar como ausência de propriedades.

## C59 — tooltip

| Campo | Descrição |
| --- | --- |
| Localização | `src/components/ui/tooltip.tsx:1` |
| Categoria | Primitiva compartilhada |
| Responsabilidade / comportamento | Tooltip Radix; Provider global. Nenhum consumidor de TooltipTrigger/TooltipContent encontrado fora do módulo. |
| Variantes / observações | Tooltip Radix; Provider global. Nenhum consumidor de TooltipTrigger/TooltipContent encontrado fora do módulo. |
| Dependências externas | react; @radix-ui/react-tooltip |
| Dependências locais | src/lib/utils.ts |
| Consumidores diretos | src/App.tsx |
| Páginas alcançáveis | Montagem global por App ou contexto; não implica página órfã |
| Estilização | Tailwind/CSS global e classes da primitiva. |
| Temas | Tokens herdados; comportamento renderizado nos seis temas não verificado. |
| Inconsistências / duplicação | As páginas podem sobrescrever className; compatibilidade acessível não comprovada só pelo wrapper. |

### Contrato de propriedades

Sem interface Props nomeada. Props inline ou derivadas de React.ComponentProps/props da primitiva; não interpretar como ausência de propriedades.

## Componentes locais em páginas e subcomponentes de domínio

| Arquivo | Funções com nome (inclui helpers; verificar JSX) | Evidências |
| --- | --- | --- |
| src/components/bosses/BossQuizDialog.tsx | isRecord, generatedBoss, BossQuizDialog | `src/components/bosses/BossQuizDialog.tsx:28`; `src/components/bosses/BossQuizDialog.tsx:32`; `src/components/bosses/BossQuizDialog.tsx:132` |
| src/components/dashboard/CharacterCard.tsx | getLevelRank, CharacterCard | `src/components/dashboard/CharacterCard.tsx:10`; `src/components/dashboard/CharacterCard.tsx:21` |
| src/components/dashboard/EnergyCheckin.tsx | getEnergyInfo, getEnergyColor, EnergyCheckin | `src/components/dashboard/EnergyCheckin.tsx:66`; `src/components/dashboard/EnergyCheckin.tsx:76`; `src/components/dashboard/EnergyCheckin.tsx:87` |
| src/components/dashboard/StreakRewardScreen.tsx | flameTier, Counter, StreakRewardScreen, RewardRow | `src/components/dashboard/StreakRewardScreen.tsx:15`; `src/components/dashboard/StreakRewardScreen.tsx:29`; `src/components/dashboard/StreakRewardScreen.tsx:50`; `src/components/dashboard/StreakRewardScreen.tsx:333` |
| src/components/diet/DietPlanDialog.tsx | calculateAgeFromBirthDate, NumberStepper, DietPlanDialog | `src/components/diet/DietPlanDialog.tsx:31`; `src/components/diet/DietPlanDialog.tsx:56`; `src/components/diet/DietPlanDialog.tsx:107` |
| src/components/diet/FoodDialog.tsx | CompactStepper, FoodDialog | `src/components/diet/FoodDialog.tsx:32`; `src/components/diet/FoodDialog.tsx:86` |
| src/components/missions/AreaMissionsView.tsx | Hexagon, deadlineLabel, AreaMissionsView, StatCol | `src/components/missions/AreaMissionsView.tsx:69`; `src/components/missions/AreaMissionsView.tsx:94`; `src/components/missions/AreaMissionsView.tsx:109`; `src/components/missions/AreaMissionsView.tsx:334` |
| src/components/missions/CreateMissionDialog.tsx | CreateMissionDialog, SummaryRow | `src/components/missions/CreateMissionDialog.tsx:144`; `src/components/missions/CreateMissionDialog.tsx:512` |
| src/components/onboarding/OnboardingWizard.tsx | isInstallPrompt, OnboardingWizard, normalizePasswordIfLooksLikeCpf, GeneratingPhrase, SummaryScreen, ClassCarousel | `src/components/onboarding/OnboardingWizard.tsx:23`; `src/components/onboarding/OnboardingWizard.tsx:68`; `src/components/onboarding/OnboardingWizard.tsx:221`; `src/components/onboarding/OnboardingWizard.tsx:1039`; `src/components/onboarding/OnboardingWizard.tsx:1089`; `src/components/onboarding/OnboardingWizard.tsx:1232` |
| src/components/theme/ThemeSelector.tsx | ThemeCard, ThemeSelector | `src/components/theme/ThemeSelector.tsx:5`; `src/components/theme/ThemeSelector.tsx:52` |
| src/components/training/AddExerciseDialog.tsx | NumberStepper, AddExerciseDialog | `src/components/training/AddExerciseDialog.tsx:21`; `src/components/training/AddExerciseDialog.tsx:82` |
| src/components/training/TrainingPlanDialog.tsx | calculateAgeFromBirthDate, NumberStepper, TrainingPlanDialog | `src/components/training/TrainingPlanDialog.tsx:44`; `src/components/training/TrainingPlanDialog.tsx:66`; `src/components/training/TrainingPlanDialog.tsx:111` |
| src/components/ui/HexagonRank.tsx | HexagonRank, RankGrid | `src/components/ui/HexagonRank.tsx:70`; `src/components/ui/HexagonRank.tsx:101` |
| src/pages/Achievements.tsx | Achievements, SummaryStat, AchievementBadge, DetailDialog | `src/pages/Achievements.tsx:24`; `src/pages/Achievements.tsx:162`; `src/pages/Achievements.tsx:181`; `src/pages/Achievements.tsx:261` |
| src/pages/Agenda.tsx | statusOf, Agenda, SummaryCard, TodayRow | `src/pages/Agenda.tsx:45`; `src/pages/Agenda.tsx:78`; `src/pages/Agenda.tsx:435`; `src/pages/Agenda.tsx:465` |
| src/pages/Dashboard.tsx | getEnergyInfo, getEnergyGradient, getEnergySolid, Dashboard, CollapsibleCard | `src/pages/Dashboard.tsx:49`; `src/pages/Dashboard.tsx:53`; `src/pages/Dashboard.tsx:58`; `src/pages/Dashboard.tsx:64`; `src/pages/Dashboard.tsx:537` |
| src/pages/Diet.tsx | computeTargets, Diet | `src/pages/Diet.tsx:36`; `src/pages/Diet.tsx:78` |
| src/pages/Journal.tsx | Journal, StatBlock | `src/pages/Journal.tsx:40`; `src/pages/Journal.tsx:414` |
| src/pages/Landing.tsx | Landing, InfoCard | `src/pages/Landing.tsx:80`; `src/pages/Landing.tsx:217` |
| src/pages/Missions.tsx | Hexagon, Missions | `src/pages/Missions.tsx:57`; `src/pages/Missions.tsx:68` |
| src/pages/Profile.tsx | Profile, calculateAge | `src/pages/Profile.tsx:11`; `src/pages/Profile.tsx:43` |
| src/pages/Ranking.tsx | Ranking, SummaryCard | `src/pages/Ranking.tsx:18`; `src/pages/Ranking.tsx:270` |
| src/pages/settings/AccountSettings.tsx | AccountSettings, fetchSubDetails | `src/pages/settings/AccountSettings.tsx:12`; `src/pages/settings/AccountSettings.tsx:38` |
| src/pages/settings/ProfileSettings.tsx | ProfileSettings, loadProfileFromDB | `src/pages/settings/ProfileSettings.tsx:28`; `src/pages/settings/ProfileSettings.tsx:44` |
| src/pages/settings/StatisticsSettings.tsx | Stat, Section, StatisticsSettings | `src/pages/settings/StatisticsSettings.tsx:13`; `src/pages/settings/StatisticsSettings.tsx:22`; `src/pages/settings/StatisticsSettings.tsx:31` |
| src/pages/Skills.tsx | ReadOnlySkillRow, Skills | `src/pages/Skills.tsx:93`; `src/pages/Skills.tsx:131` |
| src/pages/Training.tsx | Training, ProfileRow | `src/pages/Training.tsx:28`; `src/pages/Training.tsx:286` |
| src/pages/TrainingDay.tsx | TrainingDay, formatHistoryDate, formatShortHistoryDate, WorkoutHistorySection, CompletedWorkoutSummary, SummaryStat | `src/pages/TrainingDay.tsx:37`; `src/pages/TrainingDay.tsx:564`; `src/pages/TrainingDay.tsx:574`; `src/pages/TrainingDay.tsx:584`; `src/pages/TrainingDay.tsx:686`; `src/pages/TrainingDay.tsx:764` |

## Oportunidades de padronização, sem refatoração

- NumberStepper existe em DietPlanDialog, TrainingPlanDialog e AddExerciseDialog; CompactStepper em FoodDialog e controles locais em ProfileSettings. Consolidar aparência só depois de preservar limites e callbacks distintos.
- Cards de domínio misturam fantasy-card, borda/blur independentes e elementos locais; SettingsCard é candidato a reutilização onde a semântica for navegação.
- Headers com voltar/ícone/título repetem SettingsHeader fora de settings; não trocar navegação -1 por destino fixo sem decisão funcional.
- Os dois radares medem coisas diferentes (nível absoluto versus XP relativo). Podem compartilhar tokens/legenda, mas não devem ser fundidos alterando a escala.
- Detalhes de conquista se parecem com popup global, mas o popup marca confirmação no banco. Similaridade visual não autoriza unificar efeitos.
- Sobreposições de compra, resultado e conquistas podem adotar um contrato comum de modal no futuro, preservando locks, dismiss, foco e sequência de recompensas.
- Não há módulo de componente sem importador estático no conjunto de 59; isso não garante uso de cada export. RankGrid, por exemplo, precisa de análise de símbolo antes de ser classificado como removível.


## Assinaturas adicionais e props herdadas

Extraídas do AST TypeScript: incluem subcomponentes locais, props inline e tipos derivados de primitivas/HTML, complementando as interfaces nomeadas acima. Props herdadas são contratos do pacote instalado e continuam aceitando os spreads `...props`; este inventário não propõe substituir seus tipos.

| Símbolo visual | Localização | Assinatura / tipo recebido |
| --- | --- | --- |
| GlobalAchievementPopup | `src/components/achievements/GlobalAchievementPopup.tsx:18` | Sem propriedades |
| AddEventDialog | `src/components/agenda/AddEventDialog.tsx:43` | {   onCreate,   onUpdate,   onDelete,   editing,   trigger,   defaultDate,   googleConnected = false,   open: controlledOpen,   onOpenChange, }: AddEventDialogProps |
| ProtectedRoute | `src/components/auth/ProtectedRoute.tsx:8` | { children }: { children: React.ReactNode } |
| SetPassword | `src/components/auth/SetPassword.tsx:14` | { onComplete }: SetPasswordProps |
| BossQuizDialog | `src/components/bosses/BossQuizDialog.tsx:132` | { open, onOpenChange }: Props |
| AttributeRadar | `src/components/dashboard/AttributeRadar.tsx:15` | { attributes }: AttributeRadarProps |
| CharacterCard | `src/components/dashboard/CharacterCard.tsx:21` | { user }: CharacterCardProps |
| EnergyCheckin | `src/components/dashboard/EnergyCheckin.tsx:87` | Sem propriedades |
| SkillsRadar | `src/components/dashboard/SkillsRadar.tsx:33` | { attributes }: { attributes: Attribute[] } |
| Counter | `src/components/dashboard/StreakRewardScreen.tsx:29` | { from, to, duration = 1.1 }: { from: number; to: number; duration?: number } |
| StreakRewardScreen | `src/components/dashboard/StreakRewardScreen.tsx:50` | { outcome, onContinue }: StreakRewardScreenProps |
| RewardRow | `src/components/dashboard/StreakRewardScreen.tsx:333` | {   label,   amount,   delay,   highlight, }: {   label: string;   amount: number;   delay: number;   highlight?: boolean; } |
| NumberStepper | `src/components/diet/DietPlanDialog.tsx:56` | {   value,   onChange,   min,   max,   suffix, }: {   value: number;   onChange: (v: number) => void;   min: number;   max: number;   suffix?: string; } |
| DietPlanDialog | `src/components/diet/DietPlanDialog.tsx:107` | { open, onOpenChange, onGenerate, initial }: Props |
| CompactStepper | `src/components/diet/FoodDialog.tsx:32` | {   label,   value,   min = 0,   max = 5000,   step = 1,   onChange, }: {   label: string;   value: number;   min?: number;   max?: number;   step?: number;   onChange: (v: number) => void; } |
| FoodDialog | `src/components/diet/FoodDialog.tsx:86` | { open, onOpenChange, onSave, initial, onDelete }: Props |
| MealDialog | `src/components/diet/MealDialog.tsx:19` | { open, onOpenChange, onSave, initialName, initialTime }: Props |
| AddTransactionDialog | `src/components/inventory/AddTransactionDialog.tsx:47` | {   type: defaultType,   open,   onOpenChange,   onAdd,   initial,   onUpdate,   onDelete, }: AddTransactionDialogProps |
| ExpenseBreakdown | `src/components/inventory/ExpenseBreakdown.tsx:10` | { transactions, periodLabel }: { transactions: Transaction[]; periodLabel: string } |
| ResourceBag | `src/components/inventory/ResourceBag.tsx:28` | Sem propriedades |
| TransactionTable | `src/components/inventory/TransactionTable.tsx:18` | { transactions, onEdit }: TransactionTableProps |
| JournalEntryDialog | `src/components/journal/JournalEntryDialog.tsx:26` | { open, onOpenChange, onSave, entry }: JournalEntryDialogProps |
| BottomNav | `src/components/layout/BottomNav.tsx:24` | Sem propriedades |
| MainLayout | `src/components/layout/MainLayout.tsx:14` | { children }: MainLayoutProps |
| PageTransition | `src/components/layout/PageTransition.tsx:10` | { children }: { children: ReactNode } |
| Sidebar | `src/components/layout/Sidebar.tsx:26` | Sem propriedades |
| Hexagon | `src/components/missions/AreaMissionsView.tsx:69` | {   children,   className, }: {   children: React.ReactNode;   className?: string;   tone?: 'active' \| 'completed' \| 'failed';   difficultyColor?: string; } |
| AreaMissionsView | `src/components/missions/AreaMissionsView.tsx:109` | {   attribute,   missions,   onBack,   onCreate,   onDelete, }: AreaMissionsViewProps |
| StatCol | `src/components/missions/AreaMissionsView.tsx:334` | { icon: Icon, label, value, color }: { icon: typeof Zap; label: string; value: number; color: string } |
| CreateMissionDialog | `src/components/missions/CreateMissionDialog.tsx:144` | { onCreate, defaultAttribute, customTrigger }: CreateMissionDialogProps |
| SummaryRow | `src/components/missions/CreateMissionDialog.tsx:512` | { label, value, highlight }: { label: string; value: string; highlight?: boolean } |
| MissionSaveDialog | `src/components/missions/MissionSaveDialog.tsx:9` | { state }: Props |
| MissionSummaryDialog | `src/components/missions/MissionSummaryDialog.tsx:49` | { mission, open, onOpenChange }: Props |
| OnboardingWizard | `src/components/onboarding/OnboardingWizard.tsx:68` | { onComplete, initialAuthView = 'intro' }: OnboardingWizardProps |
| GeneratingPhrase | `src/components/onboarding/OnboardingWizard.tsx:1039` | Sem propriedades |
| SummaryScreen | `src/components/onboarding/OnboardingWizard.tsx:1089` | { variants, name, chosenClass, avatar, skillValues, onFinish, onBack }: SummaryProps |
| ClassCarousel | `src/components/onboarding/OnboardingWizard.tsx:1232` | {   onSelect, }: {   chosenClass: ClassKey \| null;   onSelect: (k: ClassKey) => void; } |
| StepIndicator | `src/components/onboarding/StepIndicator.tsx:8` | { current, total }: StepIndicatorProps |
| RankingAvatar | `src/components/ranking/RankingAvatar.tsx:4` | { src, name }: { src?: string \| null; name: string } |
| SettingsCard | `src/components/settings/SettingsCard.tsx:15` | { icon: Icon, title, description, to, onClick, danger }: SettingsCardProps |
| SettingsHeader | `src/components/settings/SettingsHeader.tsx:11` | { icon: Icon, title, subtitle, backTo }: SettingsHeaderProps |
| AddSkillDialog | `src/components/skills/AddSkillDialog.tsx:37` | { attribute, onAddSkill }: AddSkillDialogProps |
| ThemeCard | `src/components/theme/ThemeSelector.tsx:5` | { theme, isActive, onSelect }: {    theme: ThemeDefinition;    isActive: boolean;    onSelect: () => void; } |
| ThemeSelector | `src/components/theme/ThemeSelector.tsx:52` | Sem propriedades |
| NumberStepper | `src/components/training/AddExerciseDialog.tsx:21` | {   label,   value,   min,   max,   step = 1,   unit,   onChange, }: {   label: string;   value: number;   min: number;   max: number;   step?: number;   unit?: string;   onChange: (v: number) => void; } |
| AddExerciseDialog | `src/components/training/AddExerciseDialog.tsx:82` | { open, onOpenChange, onSave }: AddExerciseDialogProps |
| ExerciseCard | `src/components/training/ExerciseCard.tsx:14` | { exercise, onChange, onDelete, locked = false }: ExerciseCardProps |
| MuscleIcon | `src/components/training/MuscleIcon.tsx:50` | { id, active = false, className }: MuscleIconProps |
| MuscleSelectorDialog | `src/components/training/MuscleSelectorDialog.tsx:18` | {   open,   onOpenChange,   selected,   onSave, }: MuscleSelectorDialogProps |
| NumberStepper | `src/components/training/TrainingPlanDialog.tsx:66` | { label, value, min, max, step = 1, unit, onChange }: NumberStepperProps |
| TrainingPlanDialog | `src/components/training/TrainingPlanDialog.tsx:111` | { open, onOpenChange, initial, onSave }: TrainingPlanDialogProps |
| WorkoutResultDialog | `src/components/training/WorkoutResultDialog.tsx:13` | {   open,   variant,   exercisesDone,   exercisesTotal,   durationMin,   onClose, }: WorkoutResultDialogProps |
| AlertDialogOverlay | `src/components/ui/alert-dialog.tsx:13` | forwardRef<React.ElementRef<typeof AlertDialogPrimitive.Overlay>, React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Overlay>> |
| AlertDialogContent | `src/components/ui/alert-dialog.tsx:28` | forwardRef<React.ElementRef<typeof AlertDialogPrimitive.Content>, React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Content>> |
| AlertDialogHeader | `src/components/ui/alert-dialog.tsx:46` | { className, ...props }: React.HTMLAttributes<HTMLDivElement> |
| AlertDialogFooter | `src/components/ui/alert-dialog.tsx:51` | { className, ...props }: React.HTMLAttributes<HTMLDivElement> |
| AlertDialogTitle | `src/components/ui/alert-dialog.tsx:56` | forwardRef<React.ElementRef<typeof AlertDialogPrimitive.Title>, React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Title>> |
| AlertDialogDescription | `src/components/ui/alert-dialog.tsx:64` | forwardRef<React.ElementRef<typeof AlertDialogPrimitive.Description>, React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Description>> |
| AlertDialogAction | `src/components/ui/alert-dialog.tsx:72` | forwardRef<React.ElementRef<typeof AlertDialogPrimitive.Action>, React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Action>> |
| AlertDialogCancel | `src/components/ui/alert-dialog.tsx:80` | forwardRef<React.ElementRef<typeof AlertDialogPrimitive.Cancel>, React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Cancel>> |
| Button | `src/components/ui/button.tsx:39` | forwardRef<HTMLButtonElement, ButtonProps> |
| Calendar | `src/components/ui/calendar.tsx:13` | { className, classNames, showOutsideDays = true, ...props }: CalendarProps |
| Checkbox | `src/components/ui/checkbox.tsx:7` | forwardRef<React.ElementRef<typeof CheckboxPrimitive.Root>, React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>> |
| DialogOverlay | `src/components/ui/dialog.tsx:15` | forwardRef<React.ElementRef<typeof DialogPrimitive.Overlay>, React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>> |
| DialogContent | `src/components/ui/dialog.tsx:30` | forwardRef<React.ElementRef<typeof DialogPrimitive.Content>, React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>> |
| DialogHeader | `src/components/ui/dialog.tsx:54` | { className, ...props }: React.HTMLAttributes<HTMLDivElement> |
| DialogFooter | `src/components/ui/dialog.tsx:59` | { className, ...props }: React.HTMLAttributes<HTMLDivElement> |
| DialogTitle | `src/components/ui/dialog.tsx:64` | forwardRef<React.ElementRef<typeof DialogPrimitive.Title>, React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>> |
| DialogDescription | `src/components/ui/dialog.tsx:76` | forwardRef<React.ElementRef<typeof DialogPrimitive.Description>, React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>> |
| HexagonRank | `src/components/ui/HexagonRank.tsx:70` | { rank, size = 'md', active = false, className }: HexagonRankProps |
| RankGrid | `src/components/ui/HexagonRank.tsx:101` | { currentRank, className }: RankGridProps |
| Input | `src/components/ui/input.tsx:5` | forwardRef<HTMLInputElement, React.ComponentProps<"input">> |
| Label | `src/components/ui/label.tsx:9` | forwardRef<React.ElementRef<typeof LabelPrimitive.Root>, React.ComponentPropsWithoutRef<typeof LabelPrimitive.Root> & VariantProps<typeof labelVariants>> |
| Particle | `src/components/ui/LevelUpOverlay.tsx:12` | { index }: { index: number } |
| RingPulse | `src/components/ui/LevelUpOverlay.tsx:53` | { delay, scale }: { delay: number; scale: number } |
| LevelUpOverlay | `src/components/ui/LevelUpOverlay.tsx:70` | { level, show, onComplete }: LevelUpOverlayProps |
| PopoverContent | `src/components/ui/popover.tsx:10` | forwardRef<React.ElementRef<typeof PopoverPrimitive.Content>, React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>> |
| ScrollArea | `src/components/ui/scroll-area.tsx:6` | forwardRef<React.ElementRef<typeof ScrollAreaPrimitive.Root>, React.ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.Root>> |
| ScrollBar | `src/components/ui/scroll-area.tsx:18` | forwardRef<React.ElementRef<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>, React.ComponentPropsWithoutRef<typeof ScrollAreaPrimitive.ScrollAreaScrollbar>> |
| SelectTrigger | `src/components/ui/select.tsx:13` | forwardRef<React.ElementRef<typeof SelectPrimitive.Trigger>, React.ComponentPropsWithoutRef<typeof SelectPrimitive.Trigger>> |
| SelectScrollUpButton | `src/components/ui/select.tsx:33` | forwardRef<React.ElementRef<typeof SelectPrimitive.ScrollUpButton>, React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollUpButton>> |
| SelectScrollDownButton | `src/components/ui/select.tsx:47` | forwardRef<React.ElementRef<typeof SelectPrimitive.ScrollDownButton>, React.ComponentPropsWithoutRef<typeof SelectPrimitive.ScrollDownButton>> |
| SelectContent | `src/components/ui/select.tsx:61` | forwardRef<React.ElementRef<typeof SelectPrimitive.Content>, React.ComponentPropsWithoutRef<typeof SelectPrimitive.Content>> |
| SelectLabel | `src/components/ui/select.tsx:93` | forwardRef<React.ElementRef<typeof SelectPrimitive.Label>, React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>> |
| SelectItem | `src/components/ui/select.tsx:101` | forwardRef<React.ElementRef<typeof SelectPrimitive.Item>, React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item>> |
| SelectSeparator | `src/components/ui/select.tsx:124` | forwardRef<React.ElementRef<typeof SelectPrimitive.Separator>, React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>> |
| Slider | `src/components/ui/slider.tsx:6` | forwardRef<React.ElementRef<typeof SliderPrimitive.Root>, React.ComponentPropsWithoutRef<typeof SliderPrimitive.Root>> |
| Toaster | `src/components/ui/sonner.tsx:6` | { ...props }: ToasterProps |
| TabsList | `src/components/ui/tabs.tsx:8` | forwardRef<React.ElementRef<typeof TabsPrimitive.List>, React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>> |
| TabsTrigger | `src/components/ui/tabs.tsx:23` | forwardRef<React.ElementRef<typeof TabsPrimitive.Trigger>, React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>> |
| TabsContent | `src/components/ui/tabs.tsx:38` | forwardRef<React.ElementRef<typeof TabsPrimitive.Content>, React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>> |
| Textarea | `src/components/ui/textarea.tsx:7` | forwardRef<HTMLTextAreaElement, TextareaProps> |
| ToastViewport | `src/components/ui/toast.tsx:10` | forwardRef<React.ElementRef<typeof ToastPrimitives.Viewport>, React.ComponentPropsWithoutRef<typeof ToastPrimitives.Viewport>> |
| Toast | `src/components/ui/toast.tsx:40` | forwardRef<React.ElementRef<typeof ToastPrimitives.Root>, React.ComponentPropsWithoutRef<typeof ToastPrimitives.Root> & VariantProps<typeof toastVariants>> |
| ToastAction | `src/components/ui/toast.tsx:48` | forwardRef<React.ElementRef<typeof ToastPrimitives.Action>, React.ComponentPropsWithoutRef<typeof ToastPrimitives.Action>> |
| ToastClose | `src/components/ui/toast.tsx:63` | forwardRef<React.ElementRef<typeof ToastPrimitives.Close>, React.ComponentPropsWithoutRef<typeof ToastPrimitives.Close>> |
| ToastTitle | `src/components/ui/toast.tsx:81` | forwardRef<React.ElementRef<typeof ToastPrimitives.Title>, React.ComponentPropsWithoutRef<typeof ToastPrimitives.Title>> |
| ToastDescription | `src/components/ui/toast.tsx:89` | forwardRef<React.ElementRef<typeof ToastPrimitives.Description>, React.ComponentPropsWithoutRef<typeof ToastPrimitives.Description>> |
| Toaster | `src/components/ui/toaster.tsx:4` | Sem propriedades |
| TooltipContent | `src/components/ui/tooltip.tsx:12` | forwardRef<React.ElementRef<typeof TooltipPrimitive.Content>, React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>> |
