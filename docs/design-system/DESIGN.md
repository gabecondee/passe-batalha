# DESIGN.md — Direção visual e tokens

> Fonte única de verdade visual. Se algo aqui conflita com o código existente, **vale este documento** e o código é dívida (registre em `MIGRATION.md`).
> Valores marcados com ◆ são a proposta inicial e devem ser validados na página piloto (Missões). Ajustar um token aqui e em `src/styles/tokens.css` basta; nenhum componente muda.

## 1. Direção

**"Clean com calor de jogo."** Interface calma, superfícies sólidas, tipografia arredondada e amigável, uma cor de ação. O clima de jogo vem de **conteúdo e feedback** (barras de XP, níveis, ícones de área, celebrações curtas), nunca de brilho, borda luminosa ou saturação.

Referência de sensação: Duolingo (uma ação clara por tela, progresso sempre visível, formas arredondadas, celebração em marcos) com o recato de um app de produtividade moderno.

Regra de ouro: **gaste a ousadia num lugar só.** Os momentos de celebração (concluir missão, subir de nível, vencer chefão) são o "wow" do app. O resto é silêncio visual.

## 2. Temas

Somente **claro**, **escuro** e **automático** (segue o sistema). Padrão: automático.

- Implementação: `next-themes` com `attribute="class"` e `darkMode: ["class"]` no Tailwind.
- Remover: os 6 temas (`hunter`, `azul`, `berserker`, `arcane`, `nature`, `minimal`), `ThemeContext.tsx`, `ThemeSelector.tsx`, `data-theme`, a chave `app_theme` (migrar: se existir, ignorar).
- "Aparência" deixa de ser uma tela. Vira um controle de 3 opções dentro de Configurações.

## 3. Cor — um significado por cor

Há quatro famílias, e **nenhuma cor pode migrar de família.** Todo valor vive em `src/styles/tokens.css` como `H S% L%` (sem `hsl()`), consumido via `hsl(var(--token))` e mapeado em `tailwind.config.ts`.

| Família | Tokens | Usar para | Nunca usar para |
| --- | --- | --- | --- |
| **Neutros** | `background`, `foreground`, `card`, `muted`, `muted-foreground`, `border`, `input` | Superfícies, texto, divisores | Significado |
| **Marca e ação (ouro)** | `primary`, `primary-foreground`, `primary-text`, `ring` | Botão primário, link, foco, indicador de navegação ativa, barra de XP e de progresso, ícone de XP | Status, dificuldade, área |
| **Semânticas** | `success`, `warning`, `destructive` (+ `-foreground`, `-soft`) | Resultado de ação, validação, alerta, exclusão | Decoração, área, raridade |
| **Domínio** | `area-*`, `rarity-*` | Ícone/barra/ponto da área ou da raridade | Texto corrido, bordas de card, fundos grandes |

### Valores iniciais ◆ (HSL; contraste verificado)

| Token | Claro | Escuro |
| --- | --- | --- |
| `background` | `220 20% 98%` | `224 18% 8%` |
| `foreground` | `224 25% 12%` | `220 20% 94%` |
| `card` | `0 0% 100%` | `224 16% 11%` |
| `muted` | `220 16% 94%` | `224 14% 16%` |
| `muted-foreground` | `220 9% 40%` | `220 10% 64%` |
| `border` / `input` | `220 14% 88%` | `224 12% 20%` |
| `primary` (ouro) | `42 95% 52%` | `42 95% 56%` |
| `primary-foreground` (texto sobre o ouro) | `30 70% 14%` | `30 70% 14%` |
| `primary-text` (links e texto em ouro) | `38 92% 30%` | `42 95% 56%` |
| `ring` (foco) | `38 92% 30%` | `42 95% 56%` |
| `destructive` | `0 70% 46%` | `0 72% 62%` |
| `success` | `152 60% 30%` | `152 55% 50%` |
| `warning` (laranja, sempre com ícone) | `22 85% 40%` | `24 92% 60%` |

Contrastes medidos: texto/superfície ≥ 15:1; `muted-foreground` ≥ 5,8:1; **texto escuro sobre o ouro ≥ 7,9:1** nos dois temas; `primary-text` ≥ 5,4:1 (claro) e 10:1 (escuro); semânticas ≥ 4,8:1 como texto. Qualquer ajuste de token precisa manter **4,5:1 para texto** e **3:1 para ícones e bordas de controle**.

**Cuidados do ouro como cor principal:** (1) o ouro puro sobre fundo claro tem só 1,8:1, então no tema claro ele serve como **preenchimento** (botão, barra), nunca como texto, borda ou anel de foco; para isso existem `primary-text` e `ring`, mais escuros. (2) Item de navegação ativo = fundo `primary/12%` + texto em `foreground` + barra ou ícone em ouro (texto `primary-text` sobre esse fundo não passa em 4,5:1). (3) Como ouro é marca, ação **e** progresso, o aviso (`warning`) migrou para **laranja** e aparece sempre com ícone de alerta. (4) Fragmentos e outras moedas se distinguem pelo **ícone**, não por uma segunda cor.

### Domínio: áreas ◆

Cinco cores, **dessaturadas**, definidas **uma vez** (hoje existem duas paletas conflitantes: `areaConfig.ts` e `index.css:42–46`; ambas morrem).

| Área | Claro | Escuro | Ícone |
| --- | --- | --- | --- |
| Física | `330 62% 48%` | `330 72% 66%` | halter |
| Mental | `270 55% 60%` | `270 65% 72%` | cérebro |
| Espiritual | `175 55% 40%` | `175 55% 50%` | brilho |
| Profissional | `212 70% 52%` | `212 75% 64%` | maleta |
| Financeira | `140 45% 40%` | `140 50% 52%` | moeda |

Regras: a cor da área aparece **apenas** em ícone, ponto, barra de progresso ou `AreaBadge`. O **texto** da área é sempre `foreground`. Cor nunca é o único sinal: sempre ícone + rótulo. Como alguns matizes se aproximam de semânticas (financeira ≈ sucesso), o formato diferencia: área é ícone em pastilha arredondada; semântica é banner, toast ou chip com ícone de status.

Única fonte: `src/lib/areaConfig.ts` exporta `{ id, label, icon, token }`; o token resolve para `--area-*`. Gráficos (radar) leem os mesmos tokens.

### Domínio: dificuldade

**Sem matiz.** Dificuldade é comunicada por **pips** (●●●○○ = 3 de 5) em `foreground`/`muted-foreground` + o rótulo em texto. Remove 5 cores, libera vermelho/verde/amarelo para as semânticas.

| Nível | Pips | Vagas (regra atual) |
| --- | --- | --- |
| Muito fácil | 1 | ilimitado |
| Fácil | 2 | 6 |
| Média | 3 | 4 |
| Difícil | 4 | 2 |
| Insana | 5 | 1 |

### Domínio: raridade e patente

`rarity-comum` (neutro), `rarity-rara`, `rarity-epica`, `rarity-lendaria` (= o ouro da marca), `rarity-mitica`. Aparecem somente em `RarityBadge` e na moldura da medalha. A patente (`HexagonRank`, 46 cores hoje) usa **no máximo 1 token por tier**, sem gradiente. Os valores seguem a mesma regra de dessaturação das áreas; defina-os na tarefa de tokens e documente aqui.

| Raridade | Claro | Escuro |
| --- | --- | --- |
| Comum | `muted-foreground` | `muted-foreground` |
| Rara | `210 48% 47%` | `210 54% 66%` |
| Épica | `268 47% 49%` | `268 53% 69%` |
| Lendária | `primary` | `primary` |
| Mítica | `315 43% 47%` | `315 50% 67%` |

## 4. Tipografia

- Família única: **Nunito** (variável, auto-hospedada via `@fontsource-variable/nunito` para funcionar offline no PWA). Pesos: 400, 600, 700, 800.
- Números (XP, nível, valores): `tabular-nums`. Valide se Nunito entrega figuras tabulares; se não, use uma segunda fonte **apenas para números**.
- **Proibido:** `uppercase`, `tracking-wide*`, títulos em caixa alta. Tudo em *sentence case*.
- Mobile: campos de entrada com no mínimo 16px (evita zoom no iOS).

| Papel | Classe | Tamanho / peso |
| --- | --- | --- |
| Título de página | `text-2xl font-extrabold` | 24 / 800 |
| Título de seção | `text-lg font-bold` | 18 / 700 |
| Título de card | `text-base font-bold` | 16 / 700 |
| Corpo | `text-base` | 16 / 400 |
| Secundário | `text-sm text-muted-foreground` | 14 / 400 |
| Legenda, rótulo de badge | `text-xs font-semibold` | 12 / 600 |
| Número de destaque (XP, nível) | `text-3xl font-extrabold tabular-nums` | 30 / 800 |

Nenhum outro tamanho. Linhas de texto corrido ≤ 70 caracteres (`max-w-prose`).

## 5. Espaço, raio, altura, sombra

- **Espaço:** escala de 4px. Só use `1, 2, 3, 4, 6, 8, 12` (4–48px). Entre blocos de uma página: `gap-6`. Dentro de um card: `p-4` (mobile) / `p-5` (md+). Margens laterais da página: `px-4` (mobile), `px-6` (md+).
- **Raio:** `--radius: 0.75rem`. Controles (botão, input, select) `rounded-lg` (12). Cards, sheets `rounded-2xl` (16). Badges, chips, avatares `rounded-full`. Nenhum outro valor.
- **Altura de controles:** `sm` 36px (somente desktop, tabelas e barras densas), `md` **44px (padrão)**, `lg` 52px (CTA principal em mobile). Alvo de toque mínimo: 44×44px.
- **Elevação:** bordas de 1px em vez de sombra. Cards: `border border-border bg-card`, sem sombra. Apenas elementos flutuantes (popover, dialog, drawer, toast) usam `shadow-overlay` (uma sombra neutra única). **Nenhuma sombra colorida.**

## 6. O que é proibido (a trava de CI verifica)

| Proibido | Por quê |
| --- | --- |
| Cor literal (`#fff`, `rgb()`, `hsl()` sem `var`) e paleta Tailwind (`bg-red-500`) | Só tokens |
| Valores arbitrários (`h-[37px]`, `shadow-[...]`) | Só a escala |
| Glow, `text-shadow`, `drop-shadow` colorido | Visual neon |
| Gradientes decorativos (340 linhas hoje) | Visual vibe code. Exceção documentada: nenhuma por padrão |
| `backdrop-blur`, `blur-*` decorativos | Idem |
| `animate-pulse/ping/bounce` e loops (`repeat: Infinity`) | Distrai e ignora `prefers-reduced-motion`. Exceção: spinner de carregamento e skeleton |
| `uppercase`, `tracking-wide*` | Sentence case |
| Bordas coloridas em card para "dar destaque" | Destaque vem de hierarquia, não de cor |
| Classe `fantasy-card`, `data-theme`, `ThemeSelector` | Legado |

Dívida atual medida na auditoria (para acompanhar a queda): glow/sombra 453 linhas em 79 arquivos · gradiente 340 em 75 · animação contínua 38 em 21 · blur 57 em 30 · drop-shadow 40 em 27 · text-shadow 17 em 9 · 146 cores de "marca/tema" em 78 arquivos.

## 7. Movimento

Movimento responde a uma ação do usuário ou celebra um marco; nunca decora.

- Duração: 150ms (hover, press), 250ms (abrir/fechar), 400–600ms (celebração). Easing `ease-out`.
- Feedback padrão: `active:scale-[0.98]` não é permitido (valor arbitrário); use a classe utilitária `press` definida em `index.css`.
- **Celebração** (um componente `Celebration`): ganho de XP (número sobe + barra preenche, ≤ 600ms), conclusão de missão (check animado), level-up (único momento de tela cheia), vitória sobre chefão. Sem confete permanente, sem loops.
- Todo movimento respeita `prefers-reduced-motion`: no CSS (`@media (prefers-reduced-motion: reduce)`) e no Framer Motion (`MotionConfig reducedMotion="user"` na raiz). Com movimento reduzido, o **estado** continua comunicado (a barra preenche sem animar).

## 8. Ícones e imagens

- **Um conjunto:** `lucide-react`. Tamanhos: 16 (inline), 20 (controles), 24 (navegação). `stroke-width` padrão. Ícone de ação sempre com `aria-label` se não houver texto.
- Ilustrações de chefões, classes e mascote (`assets/*.webp`) são o principal veículo de personalidade: use-as em estados vazios, chefões, onboarding e celebrações, sem moldura luminosa.

## 9. Layout

- **Mobile (< md):** cabeçalho compacto, conteúdo em coluna única, **barra inferior com no máximo 5 destinos** (64px + `safe-area-inset-bottom`). Ação primária da página como botão fixo no rodapé ou botão flutuante, nunca escondida.
- **Desktop (≥ md):** sidebar fixa de 256px (grupos recolhíveis), conteúdo centralizado. Larguras: listas e formulários `max-w-3xl`; painéis (Home, Finanças, Agenda) `max-w-5xl`. Usar a largura extra para **colunas úteis** (lista + detalhe), não para esticar cards.
- Formulários: **Drawer** (bottom sheet) no mobile, **Dialog** no desktop, via `ResponsiveDialog` (ver `COMPONENTS.md`).
- Toda página usa `PageHeader` e o mesmo espaçamento. Ver `UX.md` para o gabarito.

## 10. Acessibilidade (piso mínimo)

Foco visível (`ring-2 ring-ring ring-offset-2`), contraste conforme §3, alvo de toque ≥ 44px, modais com foco preso/restaurado e `Esc`, `prefers-reduced-motion` respeitado, cor nunca como único sinal, `aria-label` em todo botão só-ícone.

## 11. Configuração técnica

`tailwind.config.ts` (hoje em `config/tailwind.config.ts`, confirme o caminho no build):

```ts
darkMode: ["class"],
theme: { extend: {
  colors: {
    background: "hsl(var(--background))", foreground: "hsl(var(--foreground))",
    card: { DEFAULT: "hsl(var(--card))", foreground: "hsl(var(--card-foreground))" },
    muted: { DEFAULT: "hsl(var(--muted))", foreground: "hsl(var(--muted-foreground))" },
    border: "hsl(var(--border))", input: "hsl(var(--input))", ring: "hsl(var(--ring))",
    primary: { DEFAULT: "hsl(var(--primary))", foreground: "hsl(var(--primary-foreground))", text: "hsl(var(--primary-text))" },
    destructive: { DEFAULT: "hsl(var(--destructive))", foreground: "hsl(var(--destructive-foreground))" },
    success: { DEFAULT: "hsl(var(--success))", foreground: "hsl(var(--success-foreground))" },
    warning: { DEFAULT: "hsl(var(--warning))", foreground: "hsl(var(--warning-foreground))" },
    area: { fisica: "hsl(var(--area-fisica))", mental: "hsl(var(--area-mental))", espiritual: "hsl(var(--area-espiritual))", profissional: "hsl(var(--area-profissional))", financeira: "hsl(var(--area-financeira))" },
  },
  borderRadius: { md: "0.5rem", lg: "0.75rem" }, // xl=12, 2xl=16 (padrão Tailwind)
  boxShadow: { overlay: "0 8px 24px hsl(var(--foreground) / 0.12)" },
  fontFamily: { sans: ['"Nunito Variable"', "system-ui", "sans-serif"] },
}}
```

Arquivos: `src/styles/tokens.css` (só variáveis, `:root` e `.dark`) · `src/index.css` (importa tokens, `@tailwind`, base, utilitário `press` e regras de `reduced-motion`; meta ≤ 120 linhas, hoje 616).
