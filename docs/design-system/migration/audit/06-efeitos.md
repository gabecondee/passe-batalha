# Efeitos e movimento

Leitura estática da árvore local. Contagens da interface excluem testes e dependências. As referências indicam arquivo e linha da ocorrência no código auditado. Cada registro é uma linha-fonte por categoria. O bloco de glow inclui sombras de caixa neutras ou indiretas quando o mesmo mecanismo é usado. Filtros de sombra estão na categoria Drop-shadow. Animações contínuas incluem repetição infinita CSS/Tailwind e Framer Motion quando o JSX está montado. Transições finitas e movimento de entrada/saída ficam fora da categoria contínua. A tabela inclui definição, uso direto ou consumo por classe CSS. Um mesmo trecho pode aparecer em mais de uma categoria. A busca cobre CSS próprio, SVG/HTML públicos, configuração e fonte TS/TSX. Os trechos mantêm nomes das expressões e dos utilitários no código.

| Categoria | Linhas registradas | Arquivos |
| --- | --- | --- |
| Glow / box-shadow | 453 | 79 |
| Animação contínua | 38 | 21 |
| Gradiente | 340 | 75 |
| Blur | 57 | 30 |
| Drop-shadow / filtro | 40 | 27 |
| Text-shadow | 17 | 9 |

## Glow / box-shadow

| Arquivo e linha | Origem | Trecho |
| --- | --- | --- |
| `config/tailwind.config.ts:75` | Via classe rank-b | `"rank-b": "hsl(var(--rank-b))",` |
| `config/tailwind.config.ts:76` | Via classe rank-a | `"rank-a": "hsl(var(--rank-a))",` |
| `config/tailwind.config.ts:77` | Via classe rank-s | `"rank-s": "hsl(var(--rank-s))",` |
| `config/tailwind.config.ts:78` | Via classe rank-ss | `"rank-ss": "hsl(var(--rank-ss))",` |
| `config/tailwind.config.ts:79` | Via classe rank-sss | `"rank-sss": "hsl(var(--rank-sss))",` |
| `config/tailwind.config.ts:99` | Definição / CSS | `"0%, 100%": { boxShadow: "0 0 10px hsl(195 100% 50% / 0.3)" },` |
| `config/tailwind.config.ts:100` | Definição / CSS | `"50%": { boxShadow: "0 0 30px hsl(195 100% 50% / 0.7)" },` |
| `src/components/achievements/GlobalAchievementPopup.tsx:109` | Via classe fantasy-card | `'relative fantasy-card p-8 max-w-sm w-full text-center border-2',` |
| `src/components/auth/SetPassword.tsx:81` | Uso direto | `className="w-[90px] h-[90px] object-contain drop-shadow-[0_0_25px_rgba(245,158,11,0.7)] rounded-full"` |
| `src/components/auth/SetPassword.tsx:144` | Uso direto | `className="w-full h-14 mt-4 rounded-xl text-base tracking-[0.18em] font-bold text-[#1a1208] bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 shadow-[0_0_35px_rgba(245,158,11,0.55)] border border-amber-300/60 justify-center items-center gap-2"` |
| `src/components/bosses/BossQuizDialog.tsx:390` | Uso direto | `<Sparkles className="w-14 h-14 text-primary relative animate-pulse drop-shadow-[0_0_20px_hsl(var(--primary)/0.8)]" />` |
| `src/components/bosses/BossQuizDialog.tsx:519` | Uso direto | `'hover:border-primary/50 hover:bg-primary/10 hover:text-primary hover:shadow-[0_0_16px_hsl(var(--primary)/0.15)]'` |
| `src/components/dashboard/AttributeRadar.tsx:23` | Via classe fantasy-card | `<div className="fantasy-card p-6">` |
| `src/components/dashboard/CharacterCard.tsx:28` | Via classe character-frame | `<div className="character-frame relative overflow-hidden">` |
| `src/components/dashboard/CharacterCard.tsx:53` | Uso direto | `<div className="absolute top-0 left-1/2 w-1.5 h-1.5 rounded-full bg-primary/60 shadow-[0_0_6px_hsl(var(--primary))]" />` |
| `src/components/dashboard/CharacterCard.tsx:54` | Uso direto | `<div className="absolute bottom-0 left-1/2 w-1 h-1 rounded-full bg-accent/60 shadow-[0_0_6px_hsl(var(--accent))]" />` |
| `src/components/dashboard/CharacterCard.tsx:57` | Uso direto | `<div className="absolute top-1/2 right-0 w-1 h-1 rounded-full bg-primary/40 shadow-[0_0_4px_hsl(var(--primary))]" />` |
| `src/components/dashboard/CharacterCard.tsx:58` | Uso direto | `<div className="absolute top-1/2 left-0 w-1.5 h-1.5 rounded-full bg-accent/40 shadow-[0_0_4px_hsl(var(--accent))]" />` |
| `src/components/dashboard/CharacterCard.tsx:65` | Uso direto | `<div className="relative w-36 h-36 md:w-56 md:h-56 rounded-full border-2 border-primary/60 overflow-hidden shadow-[0_0_40px_hsl(var(--primary)/0.4),inset_0_0_20px_hsl(var(--primary)/0.1)]">` |
| `src/components/dashboard/CharacterCard.tsx:77` | Uso direto | `<div className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-5 py-1.5 rounded-full bg-background/90 border border-primary/50 shadow-[0_0_15px_hsl(var(--primary)/0.3)]">` |
| `src/components/dashboard/CharacterCard.tsx:83` | Via classe active | `<HexagonRank rank={rank} size="sm" active />` |
| `src/components/dashboard/CharacterCard.tsx:122` | Via classe progress-fill | `className="progress-fill"` |
| `src/components/dashboard/CharacterCard.tsx:145` | Uso direto | `boxShadow: '0 0 10px hsl(30 100% 50% / 0.5)',` |
| `src/components/dashboard/DailyMissionFilters.tsx:22` | Via classe active | `const chip = (active: boolean) => cn('min-h-11 rounded-full border px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',` |
| `src/components/dashboard/DailyMissionFilters.tsx:23` | Via classe active | `active ? 'border-cyan-400/60 bg-cyan-400/10 text-cyan-400' : 'border-border text-muted-foreground');` |
| `src/components/dashboard/DailyMissionFilters.tsx:55` | Via classe active | `const active = countMissionFilters(filters);` |
| `src/components/dashboard/DailyMissionFilters.tsx:56` | Via classe active | `const trigger = <Button type="button" variant="ghost" className="min-h-11 px-2 text-xs"><SlidersHorizontal aria-hidden="true" className="size-4" /> Filtrar{active > 0 && <span>({active})</span>}</Button>;` |
| `src/components/dashboard/DailyMissionFilters.tsx:72` | Via classe active | `<span title={active ? 'Limpe os filtros para reordenar' : undefined} aria-describedby={active ? 'mission-reorder-filter-hint' : undefined} tabIndex={active ? 0 : undefined} className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">` |
| `src/components/dashboard/DailyMissionFilters.tsx:73` | Via classe active | `<ReorderButton reordering={reordering} aria-describedby={active ? 'mission-reorder-filter-hint' : undefined}` |
| `src/components/dashboard/DailyMissionFilters.tsx:74` | Via classe active | `disabled={active > 0 \|\| (!orderReady && !reordering)} onClick={onReorder} />` |
| `src/components/dashboard/DailyMissionFilters.tsx:75` | Via classe active | `{active > 0 && <span id="mission-reorder-filter-hint" className="sr-only">Limpe os filtros para reordenar</span>}` |
| `src/components/dashboard/DailyMissionFilters.tsx:78` | Via classe active | `{active > 0 && <div className="flex flex-wrap items-center gap-1.5 pb-2">` |
| `src/components/dashboard/DailyMissionOrder.tsx:26` | Via classe active | `className="flex size-11 touch-none cursor-grab items-center justify-center rounded-md text-muted-foreground active:cursor-grabbing">` |
| `src/components/dashboard/EnergyCheckin.tsx:227` | Uso direto | `boxShadow: ˋ0 0 16px ${getEnergyColor(i)}80ˋ,` |
| `src/components/dashboard/SkillsRadar.tsx:136` | Via classe active | `const active = hovered === k;` |
| `src/components/dashboard/SkillsRadar.tsx:148` | Via classe active | `r={active ? 20 : 17}` |
| `src/components/dashboard/SkillsRadar.tsx:151` | Via classe active | `strokeWidth={active ? 2.2 : 1.8}` |
| `src/components/dashboard/SkillsRadar.tsx:152` | Via classe active | `style={{ filter: ˋdrop-shadow(0 0 ${active ? 12 : 8}px ${color}${active ? 'cc' : 'aa'})ˋ, transition: 'all 0.2s' }}` |
| `src/components/dashboard/SkillsRadar.tsx:209` | Uso direto | `boxShadow: ˋ0 0 12px ${COLORS[hovered]}55ˋ,` |
| `src/components/dashboard/StreakRewardScreen.tsx:138` | Uso direto | `boxShadow: ˋ0 0 6px ${tier.glow}ˋ,` |
| `src/components/dashboard/StreakRewardScreen.tsx:221` | Uso direto | `boxShadow: ˋ0 0 12px hsl(var(--primary) / 0.5)ˋ,` |
| `src/components/diet/DietPlanDialog.tsx:75` | Uso direto | `className="flex h-8 w-8 items-center justify-center rounded-full bg-background/60 text-primary transition-all hover:bg-primary/20 hover:shadow-[0_0_12px_hsl(var(--primary)/0.5)] active:scale-95 shrink-0"` |
| `src/components/diet/DietPlanDialog.tsx:97` | Uso direto | `className="flex h-8 w-8 items-center justify-center rounded-full bg-background/60 text-primary transition-all hover:bg-primary/20 hover:shadow-[0_0_12px_hsl(var(--primary)/0.5)] active:scale-95 shrink-0"` |
| `src/components/diet/DietPlanDialog.tsx:225` | Uso direto | `? 'border-primary bg-primary/15 text-primary shadow-[0_0_18px_hsl(var(--primary)/0.35)]'` |
| `src/components/diet/DietPlanDialog.tsx:306` | Uso direto | `? 'border-primary bg-primary/15 text-primary shadow-[0_0_14px_hsl(var(--primary)/0.3)]'` |
| `src/components/diet/DietPlanDialog.tsx:328` | Uso direto | `? 'border-primary bg-primary/15 text-primary shadow-[0_0_14px_hsl(var(--primary)/0.3)]'` |
| `src/components/diet/DietPlanDialog.tsx:342` | Uso direto | `className="w-full rounded-xl bg-gradient-to-r from-primary to-accent py-6 font-display text-base uppercase tracking-widest text-primary-foreground shadow-[0_0_24px_hsl(var(--primary)/0.5)]"` |
| `src/components/diet/FoodDialog.tsx:276` | Uso direto | `className="w-full rounded-xl bg-gradient-to-r from-primary to-accent py-5 font-display text-sm uppercase tracking-widest text-primary-foreground shadow-[0_0_20px_hsl(var(--primary)/0.4)] mt-2"` |
| `src/components/diet/MealDialog.tsx:82` | Uso direto | `className="w-full rounded-xl bg-gradient-to-r from-primary to-accent py-5 font-display text-sm uppercase tracking-widest text-primary-foreground shadow-[0_0_20px_hsl(var(--primary)/0.4)]"` |
| `src/components/diet/WaterIntake.tsx:87` | Via classe active | `const active = columns.find(column => column.key === selectedKey);` |
| `src/components/diet/WaterIntake.tsx:88` | Via classe active | `const highlighted = active?.key ?? (monthly ? day.day.slice(0, 7) : day.day);` |
| `src/components/diet/WaterIntake.tsx:114` | Via classe active | `aria-pressed={active?.key === key} onClick={() => setSelectedKey(key)}>{column}</button>` |
| `src/components/diet/WaterIntake.tsx:121` | Via classe active | `{active ? ˋ${active.description} · ${active.value === null ? 'Sem registro' : litersLabel(active.value)}ˋ` |
| `src/components/inventory/ResourceBag.tsx:56` | Via classe active | `const periodClass = (active: boolean) => cn('flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2.5 text-xs sm:text-sm transition-colors min-w-0', active ? 'border-primary/60 bg-primary/10 text-primary' : 'border-border/60 bg-card/40 text-muted-foreground hover:text-foreground');` |
| `src/components/layout/Sidebar.tsx:63` | Via classe nav-link | `"nav-link group",` |
| `src/components/layout/Sidebar.tsx:64` | Via classe active | `isActive && "active"` |
| `src/components/missions/AreaMissionsView.tsx:70` | Via classe active | `type FilterKey = 'all' \| 'active' \| 'completed' \| 'failed';` |
| `src/components/missions/AreaMissionsView.tsx:78` | Via classe active | `tone?: 'active' \| 'completed' \| 'failed';` |
| `src/components/missions/AreaMissionsView.tsx:131` | Via classe active | `const c = { active: 0, completed: 0, failed: 0 };` |
| `src/components/missions/AreaMissionsView.tsx:143` | Via classe active | `{ key: 'active', label: 'Ativas', icon: Zap },` |
| `src/components/missions/AreaMissionsView.tsx:182` | Via classe active | `<StatCol icon={Zap} label="Missões ativas" value={counts.active} color="text-orange-400" />` |
| `src/components/missions/AreaMissionsView.tsx:219` | Via classe active | `const active = filter === f.key;` |
| `src/components/missions/AreaMissionsView.tsx:226` | Via classe active | `active` |
| `src/components/missions/AreaMissionsView.tsx:227` | Uso direto | `? cn(cfg.color, cfg.ring, 'shadow-[0_0_18px_-6px_currentColor]')` |
| `src/components/missions/AreaMissionsView.tsx:230` | Via classe active | `style={active ? { background: ˋhsl(${cfg.hex} / 0.10)ˋ } : undefined}` |
| `src/components/missions/AreaMissionsView.tsx:306` | Via classe active | `{state === 'active' && (` |
| `src/components/missions/CreateMissionDialog.tsx:283` | Via classe active | `const active = form.weekDays.includes(day.value);` |
| `src/components/missions/CreateMissionDialog.tsx:285` | Via classe active | `<button key={day.value} type="button" aria-label={day.name} aria-pressed={active}` |
| `src/components/missions/CreateMissionDialog.tsx:293` | Via classe active | `active ? 'border-primary/50 bg-primary/10 text-primary' : 'border-border bg-background text-muted-foreground hover:text-foreground')}>` |
| `src/components/onboarding/OnboardingWizard.tsx:53` | Uso direto | `{ key: 'healer', name: 'Curandeiro', traits: ['Lealdade', 'Empatia', 'Responsabilidade'], img: curandeiroImg, glow: 'shadow-[0_0_45px_rgba(34,197,94,0.55)]' },` |
| `src/components/onboarding/OnboardingWizard.tsx:54` | Uso direto | `{ key: 'mage', name: 'Mago', traits: ['Criatividade', 'Conhecimento', 'Visão'], img: mageImg, glow: 'shadow-[0_0_45px_rgba(139,92,246,0.55)]' },` |
| `src/components/onboarding/OnboardingWizard.tsx:55` | Uso direto | `{ key: 'warrior', name: 'Guerreiro', traits: ['Disciplina', 'Coragem', 'Esforço'], img: warriorImg, glow: 'shadow-[0_0_45px_rgba(239,68,68,0.6)]' },` |
| `src/components/onboarding/OnboardingWizard.tsx:56` | Uso direto | `{ key: 'rogue', name: 'Ladino', traits: ['Astúcia', 'Liberdade', 'Adaptabilidade'], img: rogueImg, glow: 'shadow-[0_0_45px_rgba(168,85,247,0.55)]' },` |
| `src/components/onboarding/OnboardingWizard.tsx:57` | Uso direto | `{ key: 'paladin', name: 'Paladino', traits: ['Honra', 'Fé', 'Propósito'], img: paladinImg, glow: 'shadow-[0_0_45px_rgba(234,179,8,0.65)]' },` |
| `src/components/onboarding/OnboardingWizard.tsx:257` | Via classe active | `.eq('status', 'active')` |
| `src/components/onboarding/OnboardingWizard.tsx:345` | Uso direto | `className="w-[120px] h-[120px] object-contain drop-shadow-[0_0_25px_rgba(245,158,11,0.7)] rounded-full"` |
| `src/components/onboarding/OnboardingWizard.tsx:361` | Uso direto | `<span className="block text-amber-500 text-4xl sm:text-5xl drop-shadow-[0_0_18px_rgba(245,158,11,0.45)]">SUA JORNADA</span>` |
| `src/components/onboarding/OnboardingWizard.tsx:370` | Uso direto | `className="w-full h-14 rounded-xl text-base tracking-[0.18em] font-bold text-[#1a1208] bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 shadow-[0_0_35px_rgba(245,158,11,0.55)] border border-amber-300/60 justify-center items-center gap-2"` |
| `src/components/onboarding/OnboardingWizard.tsx:406` | Uso direto | `className="w-[90px] h-[90px] object-contain drop-shadow-[0_0_25px_rgba(245,158,11,0.7)] rounded-full"` |
| `src/components/onboarding/OnboardingWizard.tsx:477` | Uso direto | `className="w-full h-14 rounded-xl text-base tracking-[0.18em] font-bold text-[#1a1208] bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 shadow-[0_0_35px_rgba(245,158,11,0.55)] border border-amber-300/60 justify-center items-center gap-2 mt-2 disabled:opacity-70 disabled:cursor-not-allowed"` |
| `src/components/onboarding/OnboardingWizard.tsx:549` | Uso direto | `className="w-full max-w-[460px] h-auto max-h-[52vh] object-contain drop-shadow-[0_0_40px_rgba(59,130,246,0.35)]"` |
| `src/components/onboarding/OnboardingWizard.tsx:555` | Uso direto | `className="w-full max-w-sm h-14 rounded-xl text-base tracking-[0.18em] font-bold text-[#1a1208] bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 shadow-[0_0_35px_rgba(245,158,11,0.55)] border border-amber-300/60 justify-center items-center gap-2"` |
| `src/components/onboarding/OnboardingWizard.tsx:585` | Uso direto | `className="w-full max-w-[460px] h-auto max-h-[52vh] object-contain drop-shadow-[0_0_40px_rgba(59,130,246,0.35)]"` |
| `src/components/onboarding/OnboardingWizard.tsx:610` | Uso direto | `className="w-full h-16 rounded-xl text-base tracking-[0.2em] font-bold text-[#1a1208] bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 shadow-[0_0_30px_rgba(245,158,11,0.5)] border border-amber-300/60 disabled:opacity-50 disabled:shadow-none"` |
| `src/components/onboarding/OnboardingWizard.tsx:690` | Uso direto | `className="w-full max-w-sm h-14 rounded-xl text-base tracking-[0.2em] font-bold text-[#1a1208] bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 shadow-[0_0_35px_rgba(245,158,11,0.55)] border border-amber-300/60 disabled:opacity-40 disabled:shadow-none"` |
| `src/components/onboarding/OnboardingWizard.tsx:788` | Uso direto | `<div className="relative w-full rounded-3xl border border-amber-500/50 bg-black/40 backdrop-blur-sm p-8 shadow-[0_0_40px_rgba(245,158,11,0.18)] flex flex-col items-center">` |
| `src/components/onboarding/OnboardingWizard.tsx:844` | Uso direto | `className="w-full max-w-sm h-14 rounded-xl text-[15px] tracking-[0.18em] font-bold text-[#1a1208] bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 shadow-[0_0_35px_rgba(245,158,11,0.55)] border border-amber-300/60 disabled:opacity-50 disabled:shadow-none"` |
| `src/components/onboarding/OnboardingWizard.tsx:864` | Uso direto | `<div className="relative w-full aspect-square rounded-3xl overflow-hidden border border-amber-500/50 bg-black/40 shadow-[0_0_40px_rgba(245,158,11,0.18)]">` |
| `src/components/onboarding/OnboardingWizard.tsx:880` | Uso direto | `className="w-full max-w-sm h-14 rounded-xl text-[15px] tracking-[0.18em] font-bold text-[#1a1208] bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 shadow-[0_0_35px_rgba(245,158,11,0.55)] border border-amber-300/60"` |
| `src/components/onboarding/OnboardingWizard.tsx:963` | Uso direto | `className="relative rounded-2xl border border-amber-500/50 bg-black/40 backdrop-blur-sm p-6 shadow-[0_0_30px_rgba(245,158,11,0.18)]">` |
| `src/components/onboarding/OnboardingWizard.tsx:975` | Uso direto | `<span className="text-amber-400 text-6xl drop-shadow-[0_0_18px_rgba(245,158,11,0.5)]" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>` |
| `src/components/onboarding/OnboardingWizard.tsx:993` | Uso direto | `className={ˋh-2 rounded-full transition-all ${i === skillIdx ? 'w-6 bg-amber-400 shadow-[0_0_10px_rgba(245,158,11,0.7)]' : 'w-2 bg-amber-500/30'}ˋ} />` |
| `src/components/onboarding/OnboardingWizard.tsx:1004` | Uso direto | `className="w-full max-w-sm h-14 rounded-xl text-base tracking-[0.2em] font-bold text-[#1a1208] bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 shadow-[0_0_35px_rgba(245,158,11,0.55)] border border-amber-300/60"` |
| `src/components/onboarding/OnboardingWizard.tsx:1151` | Uso direto | `<div className="w-32 h-32 rounded-full overflow-hidden border-2 border-amber-400/80 shadow-[0_0_30px_rgba(245,158,11,0.5)]">` |
| `src/components/onboarding/OnboardingWizard.tsx:1176` | Uso direto | `<div className="mt-5 rounded-2xl border border-amber-500/40 bg-black/40 p-4 shadow-[0_0_30px_rgba(245,158,11,0.12)]">` |
| `src/components/onboarding/OnboardingWizard.tsx:1189` | Uso direto | `<div className="mt-3 rounded-2xl border border-amber-500/40 bg-black/40 p-5 shadow-[0_0_25px_rgba(245,158,11,0.1)]">` |
| `src/components/onboarding/OnboardingWizard.tsx:1200` | Uso direto | `className="w-full max-w-sm h-14 rounded-xl text-base tracking-[0.18em] font-bold text-[#1a1208] bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 shadow-[0_0_35px_rgba(245,158,11,0.6)] border border-amber-300/60"` |
| `src/components/onboarding/OnboardingWizard.tsx:1348` | Uso direto | `i === selected ? 'bg-amber-400 w-6 shadow-[0_0_10px_rgba(245,158,11,0.7)]' : 'bg-amber-500/30 w-2'` |
| `src/components/onboarding/StepIndicator.tsx:17` | Uso direto | `className="absolute left-3 top-1/2 -translate-y-1/2 h-px bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.65)]"` |
| `src/components/onboarding/StepIndicator.tsx:24` | Via classe active | `const active = step === current;` |
| `src/components/onboarding/StepIndicator.tsx:28` | Via classe active | `{active ? (` |
| `src/components/onboarding/StepIndicator.tsx:32` | Uso direto | `className="block w-3.5 h-3.5 rounded-full bg-amber-500 shadow-[0_0_14px_rgba(245,158,11,0.85)] ring-2 ring-amber-500/30"` |
| `src/components/settings/SettingsCard.tsx:27` | Via classe fantasy-card | `'fantasy-card w-full flex items-center gap-4 p-4 md:p-5 text-left transition-all duration-300 group',` |
| `src/components/settings/SettingsCard.tsx:28` | Uso direto | `'hover:shadow-[0_0_20px_hsl(var(--primary)/0.25)]',` |
| `src/components/settings/SettingsCard.tsx:29` | Uso direto | `danger && 'hover:shadow-[0_0_20px_hsl(var(--destructive)/0.35)]'` |
| `src/components/settings/SettingsCard.tsx:37` | Uso direto | `: 'bg-primary/10 border-primary/50 shadow-[0_0_12px_hsl(var(--primary)/0.25)]'` |
| `src/components/settings/SettingsHeader.tsx:24` | Uso direto | `<Icon className="w-8 h-8 md:w-10 md:h-10 text-primary drop-shadow-[0_0_10px_hsl(var(--primary)/0.6)]" />` |
| `src/components/theme/ThemeSelector.tsx:17` | Uso direto | `? 'border-primary bg-primary/10 shadow-[0_0_20px_hsl(var(--primary)/0.3)]'` |
| `src/components/theme/ThemeSelector.tsx:36` | Uso direto | `boxShadow: i === 0 ? ˋ0 0 12px ${color}ˋ : undefined,` |
| `src/components/theme/ThemeSelector.tsx:56` | Via classe fantasy-card | `<div className="fantasy-card p-6">` |
| `src/components/training/AddExerciseDialog.tsx:50` | Uso direto | `className="flex h-8 w-8 items-center justify-center rounded-full bg-background/60 text-primary transition-all hover:bg-primary/20 hover:shadow-[0_0_12px_hsl(var(--primary)/0.5)] active:scale-95 shrink-0"` |
| `src/components/training/AddExerciseDialog.tsx:72` | Uso direto | `className="flex h-8 w-8 items-center justify-center rounded-full bg-background/60 text-primary transition-all hover:bg-primary/20 hover:shadow-[0_0_12px_hsl(var(--primary)/0.5)] active:scale-95 shrink-0"` |
| `src/components/training/AddExerciseDialog.tsx:138` | Uso direto | `className="mt-2 h-12 w-full bg-gradient-to-r from-primary to-accent font-display uppercase tracking-widest text-primary-foreground shadow-[0_0_25px_hsl(var(--primary)/0.4)] hover:shadow-[0_0_35px_hsl(var(--primary)/0.7)] disabled:opacity-50"` |
| `src/components/training/ExerciseCard.tsx:50` | Uso direto | `? 'border-primary/60 shadow-[0_0_20px_hsl(var(--primary)/0.35)]'` |
| `src/components/training/ExerciseCard.tsx:137` | Uso direto | `? 'border-primary bg-primary text-primary-foreground shadow-[0_0_10px_hsl(var(--primary)/0.7)]'` |
| `src/components/training/ExerciseOrder.tsx:28` | Via classe active | `className="flex size-11 shrink-0 touch-none cursor-grab items-center justify-center text-muted-foreground active:cursor-grabbing">` |
| `src/components/training/MuscleIcon.tsx:41` | Via classe active | `active?: boolean;` |
| `src/components/training/MuscleIcon.tsx:50` | Via classe active | `export function MuscleIcon({ id, active = false, className }: MuscleIconProps) {` |
| `src/components/training/MuscleIcon.tsx:63` | Via classe active | `active` |
| `src/components/training/MuscleSelectorDialog.tsx:63` | Via classe active | `const active = local.includes(m.id);` |
| `src/components/training/MuscleSelectorDialog.tsx:73` | Via classe active | `active` |
| `src/components/training/MuscleSelectorDialog.tsx:74` | Uso direto | `? 'border-[hsl(140_90%_55%/0.7)] shadow-[0_0_22px_hsl(140_90%_55%/0.35)]'` |
| `src/components/training/MuscleSelectorDialog.tsx:77` | Via classe active | `aria-pressed={active}` |
| `src/components/training/MuscleSelectorDialog.tsx:84` | Via classe active | `active` |
| `src/components/training/MuscleSelectorDialog.tsx:89` | Via classe active | `{active && (` |
| `src/components/training/MuscleSelectorDialog.tsx:103` | Via classe active | `<MuscleIcon id={m.id} active={active} />` |
| `src/components/training/MuscleSelectorDialog.tsx:111` | Via classe active | `active ? 'text-foreground' : 'text-muted-foreground',` |
| `src/components/training/MuscleSelectorDialog.tsx:141` | Uso direto | `className="h-12 w-full rounded-full bg-gradient-to-r from-primary to-accent font-display uppercase tracking-widest text-primary-foreground shadow-[0_0_25px_hsl(var(--primary)/0.4)] hover:shadow-[0_0_35px_hsl(var(--primary)/0.7)]"` |
| `src/components/training/TrainingPlanDialog.tsx:79` | Uso direto | `className="flex h-8 w-8 items-center justify-center rounded-full bg-background/60 text-primary transition-all hover:bg-primary/20 hover:shadow-[0_0_12px_hsl(var(--primary)/0.5)] active:scale-95 shrink-0"` |
| `src/components/training/TrainingPlanDialog.tsx:101` | Uso direto | `className="flex h-8 w-8 items-center justify-center rounded-full bg-background/60 text-primary transition-all hover:bg-primary/20 hover:shadow-[0_0_12px_hsl(var(--primary)/0.5)] active:scale-95 shrink-0"` |
| `src/components/training/TrainingPlanDialog.tsx:257` | Via classe active | `const active = days.includes(d.key);` |
| `src/components/training/TrainingPlanDialog.tsx:266` | Via classe active | `active` |
| `src/components/training/TrainingPlanDialog.tsx:267` | Uso direto | `? 'bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-[0_0_15px_hsl(var(--primary)/0.7)]'` |
| `src/components/training/TrainingPlanDialog.tsx:271` | Via classe active | `aria-pressed={active}` |
| `src/components/training/TrainingPlanDialog.tsx:287` | Uso direto | `className="rounded-lg border border-border/40 bg-background/60 px-3 py-1.5 font-display text-base tabular-nums text-gradient-cyan outline-none focus:border-primary/60 focus:shadow-[0_0_12px_hsl(var(--primary)/0.4)]"` |
| `src/components/training/TrainingPlanDialog.tsx:296` | Uso direto | `className="mt-4 h-12 w-full bg-gradient-to-r from-primary to-accent font-display uppercase tracking-widest text-primary-foreground shadow-[0_0_25px_hsl(var(--primary)/0.4)] transition-all hover:shadow-[0_0_35px_hsl(var(--primary)/0.7)] disabled:opacity-50"` |
| `src/components/training/WorkoutResultDialog.tsx:45` | Uso direto | `boxShadow: ˋ0 0 40px ${color}55, inset 0 0 20px ${color}22ˋ,` |
| `src/components/training/WorkoutResultDialog.tsx:71` | Uso direto | `style={{ background: color, boxShadow: ˋ0 0 6px ${color}ˋ }}` |
| `src/components/training/WorkoutResultDialog.tsx:156` | Uso direto | `boxShadow: ˋ0 0 20px ${color}88ˋ,` |
| `src/components/ui/HexagonRank.tsx:8` | Via classe active | `active?: boolean;` |
| `src/components/ui/HexagonRank.tsx:41` | Uso direto | `glow: 'shadow-[0_0_15px_hsl(210_70%_50%/0.4)]',` |
| `src/components/ui/HexagonRank.tsx:47` | Uso direto | `glow: 'shadow-[0_0_15px_hsl(280_60%_55%/0.4)]',` |
| `src/components/ui/HexagonRank.tsx:53` | Uso direto | `glow: 'shadow-[0_0_20px_hsl(var(--primary)/0.5)]',` |
| `src/components/ui/HexagonRank.tsx:59` | Uso direto | `glow: 'shadow-[0_0_25px_hsl(330_80%_55%/0.5)]',` |
| `src/components/ui/HexagonRank.tsx:65` | Uso direto | `glow: 'shadow-[0_0_30px_hsl(0_80%_55%/0.6)] animate-pulse',` |
| `src/components/ui/HexagonRank.tsx:70` | Via classe active | `export function HexagonRank({ rank, size = 'md', active = false, className }: HexagonRankProps) {` |
| `src/components/ui/HexagonRank.tsx:81` | Via classe active | `active && style.glow,` |
| `src/components/ui/HexagonRank.tsx:82` | Via classe active | `!active && 'opacity-50 grayscale',` |
| `src/components/ui/HexagonRank.tsx:87` | Via classe active | `{active && (` |
| `src/components/ui/HexagonRank.tsx:113` | Via classe active | `active={i <= currentIndex}` |
| `src/components/ui/HexagonRank.tsx:124` | Via classe active | `active={i + 3 <= currentIndex}` |
| `src/components/ui/HexagonRank.tsx:135` | Via classe active | `active={i + 6 <= currentIndex}` |
| `src/components/ui/LevelUpOverlay.tsx:33` | Uso direto | `boxShadow: ˋ0 0 ${size * 2}px ${color}ˋ,` |
| `src/components/ui/LevelUpOverlay.tsx:195` | Uso direto | `className="mt-2 px-8 py-3 rounded-xl font-display tracking-widest uppercase text-sm text-primary-foreground bg-primary hover:bg-primary/90 transition shadow-[0_0_30px_hsl(var(--primary)/0.6)]"` |
| `src/components/ui/tabs.tsx:30` | Via classe active | `"inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",` |
| `src/contexts/AuthContext.tsx:17` | Via classe active | `let active = true;` |
| `src/contexts/AuthContext.tsx:22` | Via classe active | `if (!active) return;` |
| `src/contexts/AuthContext.tsx:33` | Via classe active | `if (active && request === version && !error) setUser(session?.user ?? null);` |
| `src/contexts/AuthContext.tsx:37` | Via classe active | `if (active && request === version) setIsLoading(false);` |
| `src/contexts/AuthContext.tsx:50` | Via classe active | `active = false;` |
| `src/contexts/BossContext.tsx:12` | Via classe active | `export type BattleStatus = 'idle' \| 'active' \| 'won' \| 'lost';` |
| `src/contexts/BossContext.tsx:176` | Via classe active | `if (currentStatus !== 'active') return currentStatus;` |
| `src/contexts/BossContext.tsx:183` | Via classe active | `return 'active';` |
| `src/contexts/BossContext.tsx:191` | Via classe active | `if (battle.status !== 'active') return { battle, changed: false };` |
| `src/contexts/BossContext.tsx:307` | Via classe active | `b.status === 'active'` |
| `src/contexts/BossContext.tsx:324` | Via classe active | `.eq('status', 'active')` |
| `src/contexts/BossContext.tsx:409` | Via classe active | `return Object.values(battles).some(b => b.status === 'active' && bosses.some(boss => boss.id === b.bossId));` |
| `src/contexts/BossContext.tsx:418` | Via classe active | `b => b.status === 'active' && bosses.some(boss => boss.id === b.bossId)` |
| `src/contexts/BossContext.tsx:428` | Via classe active | `status: 'active',` |
| `src/contexts/BossContext.tsx:443` | Via classe active | `status: 'active',` |
| `src/contexts/BossContext.tsx:501` | Via classe active | `if (!battle \|\| battle.status !== 'active') {` |
| `src/contexts/BossContext.tsx:525` | Via classe active | `let newStatus: BattleStatus = 'active';` |
| `src/contexts/BossContext.tsx:552` | Via classe active | `.eq('status', 'active')` |
| `src/contexts/BossContext.tsx:601` | Via classe active | `.filter(b => b.status === 'active')` |
| `src/contexts/BossContext.tsx:614` | Via classe active | `if (!battle \|\| battle.status !== 'active') return null;` |
| `src/contexts/BossContext.tsx:624` | Via classe active | `if (!user \|\| !battle?.id \|\| battle.status !== 'active') return;` |
| `src/contexts/BossContext.tsx:628` | Via classe active | `.eq('id', battle.id).eq('status', 'active').select('id').maybeSingle();` |
| `src/contexts/GameContext.tsx:153` | Via classe unlocked | `unlocked: true,` |
| `src/contexts/GameContext.tsx:370` | Via classe unlocked | `unlocked: true,` |
| `src/data/achievementsData.ts:243` | Uso direto | `comum: { label: 'Comum', stars: 1, colorHex: '#9ca3af', ringClass: 'ring-slate-400/50', bgClass: 'bg-slate-500/10', textClass: 'text-slate-300', glowClass: 'shadow-[0_0_18px_rgba(148,163,184,0.35)]' },` |
| `src/data/achievementsData.ts:244` | Uso direto | `incomum: { label: 'Incomum', stars: 2, colorHex: '#22c55e', ringClass: 'ring-emerald-400/60', bgClass: 'bg-emerald-500/10', textClass: 'text-emerald-300', glowClass: 'shadow-[0_0_20px_rgba(34,197,94,0.45)]' },` |
| `src/data/achievementsData.ts:245` | Uso direto | `rara: { label: 'Rara', stars: 3, colorHex: '#3b82f6', ringClass: 'ring-sky-400/60', bgClass: 'bg-sky-500/10', textClass: 'text-sky-300', glowClass: 'shadow-[0_0_22px_rgba(59,130,246,0.5)]' },` |
| `src/data/achievementsData.ts:246` | Uso direto | `epica: { label: 'Épica', stars: 4, colorHex: '#a855f7', ringClass: 'ring-purple-400/60', bgClass: 'bg-purple-500/10', textClass: 'text-purple-300', glowClass: 'shadow-[0_0_24px_rgba(168,85,247,0.55)]' },` |
| `src/data/achievementsData.ts:247` | Uso direto | `lendaria: { label: 'Lendária', stars: 5, colorHex: '#f59e0b', ringClass: 'ring-amber-400/70', bgClass: 'bg-amber-500/10', textClass: 'text-amber-300', glowClass: 'shadow-[0_0_28px_rgba(245,158,11,0.6)]' },` |
| `src/data/achievementsData.ts:248` | Uso direto | `mitica: { label: 'Mítica', stars: 6, colorHex: '#ef4444', ringClass: 'ring-red-400/80', bgClass: 'bg-red-500/10', textClass: 'text-red-300', glowClass: 'shadow-[0_0_32px_rgba(239,68,68,0.7)]' },` |
| `src/data/mockData.ts:28` | Via classe unlocked | `{ id: 'sp1', name: 'Força', attribute: 'physical', xp: 0, level: 0, maxLevel: 10, unlocked: true, description: 'Melhore sua capacidade física', icon: '🏋️' },` |
| `src/data/mockData.ts:29` | Via classe unlocked | `{ id: 'sp2', name: 'Flexibilidade', attribute: 'physical', xp: 0, level: 0, maxLevel: 10, unlocked: false, description: 'Aumente sua mobilidade', icon: '🤸' },` |
| `src/data/mockData.ts:30` | Via classe unlocked | `{ id: 'sp3', name: 'Aparência', attribute: 'physical', xp: 0, level: 0, maxLevel: 10, unlocked: true, description: 'Cuide da sua imagem pessoal', icon: '✨' },` |
| `src/data/mockData.ts:31` | Via classe unlocked | `{ id: 'sp4', name: 'Alimentação', attribute: 'physical', xp: 0, level: 0, maxLevel: 10, unlocked: true, description: 'Nutra seu corpo com qualidade', icon: '🥗' },` |
| `src/data/mockData.ts:32` | Via classe unlocked | `{ id: 'sp5', name: 'Resistência', attribute: 'physical', xp: 0, level: 0, maxLevel: 10, unlocked: true, description: 'Aumente sua energia diária', icon: '🏃' },` |
| `src/data/mockData.ts:35` | Via classe unlocked | `{ id: 'sm1', name: 'Inteligência', attribute: 'mental', xp: 0, level: 0, maxLevel: 10, unlocked: true, description: 'Expanda seu conhecimento', icon: '🧠' },` |
| `src/data/mockData.ts:36` | Via classe unlocked | `{ id: 'sm2', name: 'Disciplina', attribute: 'mental', xp: 0, level: 0, maxLevel: 10, unlocked: true, description: 'Desenvolva constância e foco', icon: '🎯' },` |
| `src/data/mockData.ts:37` | Via classe unlocked | `{ id: 'sm3', name: 'Sociabilidade', attribute: 'mental', xp: 0, level: 0, maxLevel: 10, unlocked: true, description: 'Melhore suas relações sociais', icon: '🤝' },` |
| `src/data/mockData.ts:38` | Via classe unlocked | `{ id: 'sm4', name: 'Resiliência', attribute: 'mental', xp: 0, level: 0, maxLevel: 10, unlocked: false, description: 'Fortaleça-se diante da adversidade', icon: '🛡️' },` |
| `src/data/mockData.ts:39` | Via classe unlocked | `{ id: 'sm5', name: 'Comunicação', attribute: 'mental', xp: 0, level: 0, maxLevel: 10, unlocked: true, description: 'Melhore sua expressão e oratória', icon: '🗣️' },` |
| `src/data/mockData.ts:42` | Via classe unlocked | `{ id: 'sr1', name: 'Técnica', attribute: 'professional', xp: 0, level: 0, maxLevel: 10, unlocked: true, description: 'Domine habilidades técnicas', icon: '💻' },` |
| `src/data/mockData.ts:43` | Via classe unlocked | `{ id: 'sr2', name: 'Estratégia', attribute: 'professional', xp: 0, level: 0, maxLevel: 10, unlocked: true, description: 'Pense de forma estratégica', icon: '♟️' },` |
| `src/data/mockData.ts:44` | Via classe unlocked | `{ id: 'sr3', name: 'Networking', attribute: 'professional', xp: 0, level: 0, maxLevel: 10, unlocked: true, description: 'Expanda sua rede de contatos', icon: '🌐' },` |
| `src/data/mockData.ts:45` | Via classe unlocked | `{ id: 'sr4', name: 'Influência', attribute: 'professional', xp: 0, level: 0, maxLevel: 10, unlocked: false, description: 'Aumente seu poder de persuasão', icon: '📢' },` |
| `src/data/mockData.ts:46` | Via classe unlocked | `{ id: 'sr5', name: 'Liderança', attribute: 'professional', xp: 0, level: 0, maxLevel: 10, unlocked: true, description: 'Aprimore suas habilidades de líder', icon: '👑' },` |
| `src/data/mockData.ts:49` | Via classe unlocked | `{ id: 'ss1', name: 'Natureza', attribute: 'spiritual', xp: 0, level: 0, maxLevel: 10, unlocked: true, description: 'Conecte-se com a natureza', icon: '🌿' },` |
| `src/data/mockData.ts:50` | Via classe unlocked | `{ id: 'ss2', name: 'Autocontrole', attribute: 'spiritual', xp: 0, level: 0, maxLevel: 10, unlocked: true, description: 'Domine seus impulsos', icon: '🧘' },` |
| `src/data/mockData.ts:51` | Via classe unlocked | `{ id: 'ss3', name: 'Conexão', attribute: 'spiritual', xp: 0, level: 0, maxLevel: 10, unlocked: false, description: 'Aprofunde sua conexão espiritual', icon: '🔮' },` |
| `src/data/mockData.ts:52` | Via classe unlocked | `{ id: 'ss4', name: 'Maturidade', attribute: 'spiritual', xp: 0, level: 0, maxLevel: 10, unlocked: true, description: 'Desenvolva sabedoria emocional', icon: '🌳' },` |
| `src/data/mockData.ts:53` | Via classe unlocked | `{ id: 'ss5', name: 'Gratidão', attribute: 'spiritual', xp: 0, level: 0, maxLevel: 10, unlocked: true, description: 'Pratique a gratidão diária', icon: '🙏' },` |
| `src/data/mockData.ts:56` | Via classe unlocked | `{ id: 'sf1', name: 'Organização', attribute: 'financial', xp: 0, level: 0, maxLevel: 10, unlocked: true, description: 'Organize suas finanças', icon: '📋' },` |
| `src/data/mockData.ts:57` | Via classe unlocked | `{ id: 'sf2', name: 'Investimentos', attribute: 'financial', xp: 0, level: 0, maxLevel: 10, unlocked: false, description: 'Aprenda a investir', icon: '📈' },` |
| `src/data/mockData.ts:58` | Via classe unlocked | `{ id: 'sf3', name: 'Controle', attribute: 'financial', xp: 0, level: 0, maxLevel: 10, unlocked: true, description: 'Controle seus gastos', icon: '📊' },` |
| `src/data/mockData.ts:59` | Via classe unlocked | `{ id: 'sf4', name: 'Dívidas', attribute: 'financial', xp: 0, level: 0, maxLevel: 10, unlocked: true, description: 'Gerencie e elimine dívidas', icon: '💳' },` |
| `src/data/mockData.ts:60` | Via classe unlocked | `{ id: 'sf5', name: 'Conhecimento', attribute: 'financial', xp: 0, level: 0, maxLevel: 10, unlocked: true, description: 'Educação financeira contínua', icon: '📚' },` |
| `src/hooks/useAchievementsData.ts:16` | Via classe unlocked | `unlocked: boolean;` |
| `src/hooks/useAchievementsData.ts:295` | Via classe unlocked | `const unlocked = current >= target \|\| alreadyUnlocked;` |
| `src/hooks/useAchievementsData.ts:299` | Via classe unlocked | `unlocked,` |
| `src/hooks/useAchievementsData.ts:314` | Via classe unlocked | `const unlockedItems = achievements.filter(a => a.unlocked);` |
| `src/hooks/useAchievementsData.ts:337` | Via classe unlocked | `emit({ type: 'achievement:unlocked', achievementId: a.id });` |
| `src/hooks/useAchievementsData.ts:410` | Via classe unlocked | `const unlocked = achievements.filter(a => a.unlocked).length;` |
| `src/hooks/useAchievementsData.ts:411` | Via classe unlocked | `const locked = total - unlocked;` |
| `src/hooks/useAchievementsData.ts:412` | Via classe unlocked | `const percent = total > 0 ? Math.round((unlocked / total) * 100) : 0;` |
| `src/hooks/useAchievementsData.ts:413` | Via classe unlocked | `return { total, unlocked, locked, percent };` |
| `src/hooks/useGlobalRanking.ts:30` | Via classe unlocked | `if (['profile:updated', 'xp:refresh', 'achievement:unlocked', 'workout:changed', 'boss:hit', 'fragments:changed'].includes(event.type)) {` |
| `src/hooks/useMeals.ts:34` | Via classe active | `let active = true;` |
| `src/hooks/useMeals.ts:51` | Via classe active | `if (!active) return;` |
| `src/hooks/useMeals.ts:71` | Via classe active | `if (active) console.error('Erro ao buscar refeições:', error);` |
| `src/hooks/useMeals.ts:73` | Via classe active | `if (active) setIsLoading(false);` |
| `src/hooks/useMeals.ts:78` | Via classe active | `return () => { active = false; };` |
| `src/hooks/useMissionPersistence.ts:30` | Via classe active | `const active = useRef<Attempt \| null>(null);` |
| `src/hooks/useMissionPersistence.ts:38` | Via classe active | `if (!userId \|\| active.current) return;` |
| `src/hooks/useMissionPersistence.ts:59` | Via classe active | `if (active.current !== attempt) return;` |
| `src/hooks/useMissionPersistence.ts:60` | Via classe active | `active.current = null;` |
| `src/hooks/useMissionPersistence.ts:69` | Via classe active | `if (running.current \|\| active.current !== attempt \|\| currentUser.current !== attempt.userId) return;` |
| `src/hooks/useMissionPersistence.ts:78` | Via classe active | `if (active.current !== attempt \|\| currentUser.current !== attempt.userId) return;` |
| `src/hooks/useMissionPersistence.ts:100` | Via classe active | `if (active.current !== attempt \|\| currentUser.current !== attempt.userId) return;` |
| `src/hooks/useMissionPersistence.ts:112` | Via classe active | `if (active.current === attempt) { running.current = false; setSaving(false); }` |
| `src/hooks/useMissionPersistence.ts:118` | Via classe active | `if (active.current) return Promise.resolve(false);` |
| `src/hooks/useMissionPersistence.ts:124` | Via classe active | `active.current = attempt;` |
| `src/hooks/useMissionPersistence.ts:130` | Via classe active | `if (!running.current && active.current) finish(active.current, false);` |
| `src/hooks/useMissionPersistence.ts:132` | Via classe active | `const retry = useCallback(() => { if (active.current) void trySave(active.current); }, [trySave]);` |
| `src/hooks/useMissionPersistence.ts:146` | Via classe active | `const attempt = active.current;` |
| `src/hooks/useMissionPersistence.ts:147` | Via classe active | `if (attempt) { active.current = null; running.current = false; attempt.resolve(false); }` |
| `src/hooks/useSubscriptionStatus.ts:4` | Via classe active | `export type SubscriptionStatus = 'checking' \| 'active' \| 'inactive' \| 'error';` |
| `src/hooks/useSubscriptionStatus.ts:32` | Via classe active | `.eq('status', 'active')` |
| `src/hooks/useSubscriptionStatus.ts:60` | Via classe active | `setStatus('active');` |
| `src/hooks/useXpBalance.ts:54` | Via classe unlocked | `if (['xp:refresh', 'achievement:unlocked', 'workout:changed', 'boss:hit'].includes(event.type)) void refresh();` |
| `src/index.css:71` | Variável CSS | `--glow-primary: 0 0 20px hsl(var(--primary) / 0.55), 0 0 40px hsl(var(--primary) / 0.25);` |
| `src/index.css:72` | Variável CSS | `--glow-intense: 0 0 30px hsl(var(--primary) / 0.8), 0 0 60px hsl(var(--primary) / 0.4), 0 0 100px hsl(var(--primary) / 0.2);` |
| `src/index.css:82` | Variável CSS | `--shadow-glow: 0 0 20px hsl(var(--primary) / 0.4);` |
| `src/index.css:83` | Variável CSS | `--shadow-card: 0 4px 20px hsl(0 0% 0% / 0.7), 0 0 40px hsl(var(--primary) / 0.08);` |
| `src/index.css:84` | Variável CSS | `--shadow-neon: 0 0 10px hsl(var(--primary) / 0.5), 0 0 30px hsl(var(--primary) / 0.25);` |
| `src/index.css:86` | Variável CSS | `--glow-enabled: 1;` |
| `src/index.css:110` | Variável CSS | `--glow-primary: 0 0 20px hsl(0 80% 55% / 0.6), 0 0 40px hsl(0 80% 55% / 0.3);` |
| `src/index.css:111` | Variável CSS | `--glow-intense: 0 0 30px hsl(0 80% 55% / 0.8), 0 0 60px hsl(0 80% 55% / 0.4), 0 0 100px hsl(0 80% 55% / 0.2);` |
| `src/index.css:115` | Variável CSS | `--shadow-glow: 0 0 20px hsl(0 80% 55% / 0.4);` |
| `src/index.css:116` | Variável CSS | `--shadow-card: 0 4px 20px hsl(0 0% 0% / 0.6), 0 0 40px hsl(0 80% 55% / 0.1);` |
| `src/index.css:117` | Variável CSS | `--shadow-neon: 0 0 10px hsl(0 80% 55% / 0.5), 0 0 30px hsl(0 80% 55% / 0.3);` |
| `src/index.css:141` | Variável CSS | `--glow-primary: 0 0 20px hsl(270 70% 60% / 0.6), 0 0 40px hsl(270 70% 60% / 0.3);` |
| `src/index.css:142` | Variável CSS | `--glow-intense: 0 0 30px hsl(270 70% 60% / 0.8), 0 0 60px hsl(270 70% 60% / 0.4), 0 0 100px hsl(270 70% 60% / 0.2);` |
| `src/index.css:146` | Variável CSS | `--shadow-glow: 0 0 20px hsl(270 70% 60% / 0.4);` |
| `src/index.css:147` | Variável CSS | `--shadow-card: 0 4px 20px hsl(0 0% 0% / 0.6), 0 0 40px hsl(270 70% 60% / 0.1);` |
| `src/index.css:148` | Variável CSS | `--shadow-neon: 0 0 10px hsl(270 70% 60% / 0.5), 0 0 30px hsl(270 70% 60% / 0.3);` |
| `src/index.css:172` | Variável CSS | `--glow-primary: 0 0 20px hsl(145 70% 45% / 0.6), 0 0 40px hsl(145 70% 45% / 0.3);` |
| `src/index.css:173` | Variável CSS | `--glow-intense: 0 0 30px hsl(145 70% 45% / 0.8), 0 0 60px hsl(145 70% 45% / 0.4), 0 0 100px hsl(145 70% 45% / 0.2);` |
| `src/index.css:177` | Variável CSS | `--shadow-glow: 0 0 20px hsl(145 70% 45% / 0.4);` |
| `src/index.css:178` | Variável CSS | `--shadow-card: 0 4px 20px hsl(0 0% 0% / 0.6), 0 0 40px hsl(145 70% 45% / 0.1);` |
| `src/index.css:179` | Variável CSS | `--shadow-neon: 0 0 10px hsl(145 70% 45% / 0.5), 0 0 30px hsl(145 70% 45% / 0.3);` |
| `src/index.css:203` | Variável CSS | `--glow-primary: none;` |
| `src/index.css:204` | Variável CSS | `--glow-intense: none;` |
| `src/index.css:208` | Variável CSS | `--shadow-glow: none;` |
| `src/index.css:209` | Variável CSS | `--shadow-card: 0 4px 20px hsl(0 0% 0% / 0.4);` |
| `src/index.css:210` | Variável CSS | `--shadow-neon: none;` |
| `src/index.css:211` | Variável CSS | `--glow-enabled: 0;` |
| `src/index.css:235` | Variável CSS | `--glow-primary: 0 0 20px hsl(210 100% 55% / 0.6), 0 0 40px hsl(210 100% 55% / 0.3);` |
| `src/index.css:236` | Variável CSS | `--glow-intense: 0 0 30px hsl(210 100% 55% / 0.8), 0 0 60px hsl(210 100% 55% / 0.4), 0 0 100px hsl(210 100% 55% / 0.2);` |
| `src/index.css:240` | Variável CSS | `--shadow-glow: 0 0 20px hsl(210 100% 55% / 0.4);` |
| `src/index.css:241` | Variável CSS | `--shadow-card: 0 4px 20px hsl(0 0% 0% / 0.6), 0 0 40px hsl(210 100% 55% / 0.1);` |
| `src/index.css:242` | Variável CSS | `--shadow-neon: 0 0 10px hsl(210 100% 55% / 0.5), 0 0 30px hsl(210 100% 55% / 0.3);` |
| `src/index.css:290` | Definição / CSS | `box-shadow: var(--shadow-card);` |
| `src/index.css:308` | Definição / CSS | `box-shadow: var(--shadow-card), var(--shadow-glow);` |
| `src/index.css:313` | Definição / CSS | `box-shadow: var(--glow-primary);` |
| `src/index.css:317` | Definição / CSS | `box-shadow: var(--glow-intense);` |
| `src/index.css:337` | Definição / CSS | `box-shadow: 0 0 15px hsl(var(--primary) / 0.6);` |
| `src/index.css:357` | Definição / CSS | `box-shadow: var(--shadow-neon);` |
| `src/index.css:385` | Definição / CSS | `box-shadow: 0 0 15px hsl(210 70% 50% / 0.4);` |
| `src/index.css:390` | Definição / CSS | `box-shadow: 0 0 15px hsl(280 60% 55% / 0.4);` |
| `src/index.css:395` | Definição / CSS | `box-shadow: 0 0 20px hsl(var(--primary) / 0.5);` |
| `src/index.css:400` | Definição / CSS | `box-shadow: 0 0 25px hsl(330 80% 55% / 0.5);` |
| `src/index.css:405` | Definição / CSS | `box-shadow: 0 0 30px hsl(0 80% 55% / 0.6);` |
| `src/index.css:410` | Definição / CSS | `0%, 100% { box-shadow: 0 0 30px hsl(0 80% 55% / 0.6); }` |
| `src/index.css:411` | Definição / CSS | `50% { box-shadow: 0 0 50px hsl(0 80% 55% / 0.9), 0 0 80px hsl(0 80% 55% / 0.5); }` |
| `src/index.css:441` | Definição / CSS | `box-shadow: inset 0 0 20px hsl(var(--primary) / 0.1);` |
| `src/index.css:451` | Definição / CSS | `box-shadow: var(--shadow-card), 0 0 30px hsl(var(--primary) / 0.3);` |
| `src/index.css:463` | Definição / CSS | `box-shadow: 0 0 20px hsl(var(--primary) / 0.4);` |
| `src/index.css:512` | Definição / CSS | `box-shadow: var(--shadow-neon), inset 0 0 60px hsl(var(--primary) / 0.05);` |
| `src/index.css:565` | Definição / CSS | `0%, 100% { box-shadow: 0 0 10px hsl(var(--primary) / 0.3); }` |
| `src/index.css:566` | Definição / CSS | `50% { box-shadow: 0 0 30px hsl(var(--primary) / 0.7), 0 0 60px hsl(var(--primary) / 0.3); }` |
| `src/lib/bossValidation.ts:24` | Via classe active | `if (value === 'idle' \|\| value === 'active' \|\| value === 'won' \|\| value === 'lost') return value;` |
| `src/lib/eventBus.ts:25` | Via classe unlocked | `\| { type: 'achievement:unlocked'; achievementId: string }` |
| `src/lib/missionStatus.ts:4` | Via classe active | `export type MissionViewState = 'active' \| 'completed' \| 'failed';` |
| `src/lib/missionStatus.ts:41` | Via classe active | `return 'active';` |
| `src/lib/missionStatus.ts:46` | Via classe active | `(mission.status === 'active' \|\| mission.status === 'in_progress') &&` |
| `src/lib/workoutStorage.ts:298` | Via classe active | `const active = data?.find((row) => isWorkoutLogDetails(row.details) && row.details.day === day);` |
| `src/lib/workoutStorage.ts:299` | Via classe active | `if (!active \|\| !isWorkoutLogDetails(active.details)) return null;` |
| `src/lib/workoutStorage.ts:302` | Via classe active | `id: active.id,` |
| `src/lib/workoutStorage.ts:303` | Via classe active | `status: active.status as WorkoutStatus,` |
| `src/lib/workoutStorage.ts:304` | Via classe active | `created_at: active.created_at,` |
| `src/lib/workoutStorage.ts:305` | Via classe active | `details: active.details,` |
| `src/pages/Achievements.tsx:35` | Via classe unlocked | `if (a.unlocked !== b.unlocked) return a.unlocked ? -1 : 1;` |
| `src/pages/Achievements.tsx:69` | Via classe fantasy-card | `<div className="fantasy-card border-l-4 border-l-amber-400 p-5">` |
| `src/pages/Achievements.tsx:78` | Via classe unlocked | `value={summary.unlocked.toString()}` |
| `src/pages/Achievements.tsx:81` | Uso direto | `glow="shadow-[0_0_18px_rgba(245,158,11,0.4)]"` |
| `src/pages/Achievements.tsx:116` | Uso direto | `: 'bg-amber-500/15 text-amber-300 border-amber-400/60 shadow-[0_0_18px_rgba(245,158,11,0.4)]'` |
| `src/pages/Achievements.tsx:136` | Via classe fantasy-card | `<div className="fantasy-card p-8 text-center text-sm text-muted-foreground">` |
| `src/pages/Achievements.tsx:145` | Via classe unlocked | `onClick={() => a.unlocked && setDetail(a)}` |
| `src/pages/Achievements.tsx:190` | Via classe unlocked | `const unlocked = achievement.unlocked;` |
| `src/pages/Achievements.tsx:196` | Via classe unlocked | `disabled={!unlocked}` |
| `src/pages/Achievements.tsx:199` | Via classe active | `unlocked && 'hover:scale-[1.03] active:scale-95 cursor-pointer',` |
| `src/pages/Achievements.tsx:200` | Via classe unlocked | `!unlocked && 'cursor-default',` |
| `src/pages/Achievements.tsx:207` | Via classe unlocked | `unlocked` |
| `src/pages/Achievements.tsx:211` | Via classe unlocked | `style={unlocked ? {` |
| `src/pages/Achievements.tsx:215` | Via classe unlocked | `{unlocked && (` |
| `src/pages/Achievements.tsx:225` | Uso direto | `boxShadow: ˋ0 0 4px ${meta.colorHex}ˋ,` |
| `src/pages/Achievements.tsx:232` | Via classe unlocked | `className={cn('w-7 h-7 sm:w-8 sm:h-8', unlocked ? '' : 'text-slate-500')}` |
| `src/pages/Achievements.tsx:233` | Via classe unlocked | `style={unlocked ? { color: meta.colorHex, filter: ˋdrop-shadow(0 0 6px ${meta.colorHex})ˋ } : undefined}` |
| `src/pages/Achievements.tsx:236` | Via classe unlocked | `{!unlocked && (` |
| `src/pages/Achievements.tsx:244` | Via classe unlocked | `unlocked ? 'text-foreground' : 'text-muted-foreground'` |
| `src/pages/Achievements.tsx:253` | Via classe unlocked | `style={{ color: meta.colorHex, fill: unlocked ? meta.colorHex : 'transparent' }}` |
| `src/pages/Achievements.tsx:286` | Via classe fantasy-card | `'relative fantasy-card p-7 max-w-sm w-full text-center border-2',` |
| `src/pages/Agenda.tsx:313` | Uso direto | `className="fixed bottom-24 right-4 md:bottom-8 md:right-8 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent shadow-[0_0_25px_hsl(var(--primary)/0.6)] hover:scale-110 transition-transform flex items-center justify-center text-primary-foreground"` |
| `src/pages/BossDetail.tsx:56` | Via classe active | `const isActive = battle.status === 'active';` |
| `src/pages/BossDetail.tsx:129` | Uso direto | `<Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_hsl(45_100%_60%/0.6)]" />` |
| `src/pages/BossDetail.tsx:134` | Uso direto | `"border-primary/50 shadow-[0_0_40px_hsl(var(--primary)/0.25)]"` |
| `src/pages/BossDetail.tsx:231` | Uso direto | `className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-bold tracking-wider uppercase text-sm gap-2 shadow-[0_0_20px_hsl(var(--primary)/0.3)]"` |
| `src/pages/BossDetail.tsx:331` | Uso direto | `? "bg-primary/15 border-primary/40 text-primary shadow-[0_0_8px_hsl(var(--primary)/0.2)]"` |
| `src/pages/BossDetail.tsx:335` | Uso direto | `? "bg-primary/10 border-primary text-primary shadow-[0_0_12px_hsl(var(--primary)/0.5)] cursor-pointer hover:bg-primary/20"` |
| `src/pages/BossDetail.tsx:587` | Uso direto | `className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-bold tracking-wider uppercase text-sm shadow-[0_0_20px_hsl(var(--primary)/0.3)]"` |
| `src/pages/Bosses.tsx:16` | Via classe active | `type FilterKind = 'all' \| 'active';` |
| `src/pages/Bosses.tsx:39` | Via classe active | `if (filter === 'active') return getBattle(b.id).status === 'active';` |
| `src/pages/Bosses.tsx:76` | Uso direto | `<div className="relative p-4 rounded-xl bg-card/60 border border-amber-400/30 animate-fade-in" style={{ boxShadow: '0 0 24px rgba(245,158,11,0.08)' }}>` |
| `src/pages/Bosses.tsx:85` | Uso direto | `<div className="w-24 h-24 rounded-xl overflow-hidden border-2 border-amber-400/60 shrink-0 bg-[#050b14] flex items-center justify-center shadow-[0_0_20px_rgba(245,158,11,0.25)]">` |
| `src/pages/Bosses.tsx:128` | Uso direto | `className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-bold tracking-wider uppercase text-sm gap-2 shadow-[0_0_20px_hsl(var(--primary)/0.3)]"` |
| `src/pages/Bosses.tsx:146` | Via classe active | `variant={filter === 'active' ? 'default' : 'ghost'}` |
| `src/pages/Bosses.tsx:148` | Via classe active | `onClick={() => setFilter('active')}` |
| `src/pages/Bosses.tsx:151` | Via classe active | `Em Batalha ({Object.values(battles).filter(b => b.status === 'active').length})` |
| `src/pages/Bosses.tsx:161` | Via classe active | `const inBattle = battle.status === 'active';` |
| `src/pages/Bosses.tsx:197` | Uso direto | `: 'border-border/50 hover:border-amber-400/40 hover:shadow-[0_0_20px_rgba(245,158,11,0.1)]',` |
| `src/pages/Dashboard.tsx:134` | Uso direto | `className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-border bg-card/60 backdrop-blur shadow-[0_0_15px_rgba(56,189,248,0.12)]"` |
| `src/pages/Dashboard.tsx:149` | Uso direto | `className="flex flex-col items-center justify-center w-14 h-14 rounded-xl border border-amber-400/60 bg-card/60 text-amber-400 hover:bg-amber-400/10 hover:scale-105 transition-all shadow-[0_0_18px_rgba(245,158,11,0.25)]"` |
| `src/pages/Dashboard.tsx:185` | Uso direto | `<div className="w-32 h-32 rounded-full overflow-hidden border-2 border-cyan-400/50 bg-card shadow-[0_0_25px_rgba(34,211,238,0.3)]">` |
| `src/pages/Dashboard.tsx:221` | Uso direto | `<div className="rounded-xl border border-cyan-400/40 bg-card/70 p-3 flex flex-col items-center justify-center text-center shadow-[0_0_18px_rgba(34,211,238,0.18)]">` |
| `src/pages/Dashboard.tsx:252` | Uso direto | `className="w-full mt-3 rounded-2xl border border-cyan-400/30 bg-card/70 p-4 text-left hover:border-cyan-400/60 transition shadow-[0_0_25px_rgba(34,211,238,0.08)]"` |
| `src/pages/Dashboard.tsx:417` | Uso direto | `<div className="h-full bg-rose-400" style={{ width: ˋ${progress}%ˋ, boxShadow: '0 0 8px hsl(0 70% 60% / 0.5)' }} />` |
| `src/pages/Diet.tsx:235` | Uso direto | `className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/70 p-5 shadow-[0_0_28px_hsl(var(--primary)/0.1)] backdrop-blur-xl md:p-8"` |
| `src/pages/Diet.tsx:296` | Uso direto | `boxShadow: ˋ0 0 12px ${m.color}55ˋ,` |
| `src/pages/Diet.tsx:345` | Uso direto | `className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-2xl border-2 border-primary bg-primary/5 py-4 font-display text-sm font-bold uppercase tracking-widest text-primary shadow-[0_0_20px_hsl(var(--primary)/0.25)] transition hover:bg-primary/10 hover:shadow-[0_0_30px_hsl(var(--primary)/0.45)]"` |
| `src/pages/Diet.tsx:393` | Uso direto | `className="flex w-full items-center gap-3 rounded-2xl border border-border/60 bg-background/40 p-3.5 text-left backdrop-blur transition hover:border-primary/50 hover:shadow-[0_0_18px_hsl(var(--primary)/0.25)]"` |
| `src/pages/InactiveSubscription.tsx:18` | Uso direto | `className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center text-red-500 mb-6 border border-red-500/30 shadow-[0_0_20px_rgba(239,68,68,0.3)]"` |
| `src/pages/InactiveSubscription.tsx:24` | Uso direto | `className="text-2xl sm:text-3xl font-bold text-red-500 mb-4 tracking-wider drop-shadow-[0_0_10px_rgba(239,68,68,0.4)] uppercase"` |
| `src/pages/InactiveSubscription.tsx:36` | Uso direto | `className="w-full h-14 rounded-xl text-sm sm:text-base tracking-[0.1em] font-bold text-white bg-gradient-to-b from-red-500 via-red-600 to-red-700 hover:from-red-400 hover:to-red-500 shadow-[0_0_20px_rgba(239,68,68,0.4)] border border-red-400/50 justify-center items-center transition-all"` |
| `src/pages/Inventory.tsx:34` | Uso direto | `{ id: 'finances', label: 'Finanças', icon: Banknote, route: '/resources', color: 'text-emerald-400', glow: 'hover:shadow-[0_0_20px_hsl(142_70%_45%/0.35)] hover:border-emerald-400/60' },` |
| `src/pages/Inventory.tsx:35` | Uso direto | `{ id: 'agenda', label: 'Agenda', icon: Calendar, route: '/agenda', color: 'text-sky-400', glow: 'hover:shadow-[0_0_20px_hsl(200_90%_55%/0.35)] hover:border-sky-400/60' },` |
| `src/pages/Inventory.tsx:36` | Uso direto | `{ id: 'achievements', label: 'Conquistas', icon: Medal, route: '/achievements', color: 'text-amber-400', glow: 'hover:shadow-[0_0_20px_hsl(45_90%_55%/0.35)] hover:border-amber-400/60' },` |
| `src/pages/Inventory.tsx:37` | Uso direto | `{ id: 'training', label: 'Treino', icon: Dumbbell, route: '/training', color: 'text-red-400', glow: 'hover:shadow-[0_0_20px_hsl(0_80%_60%/0.35)] hover:border-red-400/60' },` |
| `src/pages/Inventory.tsx:38` | Uso direto | `{ id: 'diet', label: 'Dieta', icon: Apple, route: '/diet', color: 'text-green-400', glow: 'hover:shadow-[0_0_20px_hsl(140_70%_50%/0.35)] hover:border-green-400/60' },` |
| `src/pages/Inventory.tsx:39` | Uso direto | `{ id: 'journal', label: 'Diário de Bordo', icon: BookOpen, route: '/journal', color: 'text-purple-400', glow: 'hover:shadow-[0_0_20px_hsl(280_80%_65%/0.35)] hover:border-purple-400/60' },` |
| `src/pages/Inventory.tsx:94` | Uso direto | `className="w-56 h-56 md:w-72 md:h-72 object-contain drop-shadow-[0_0_35px_hsl(280_90%_60%/0.55)]"` |
| `src/pages/Inventory.tsx:126` | Uso direto | `<div className="w-2 h-2 rotate-45 bg-primary/60 shadow-[0_0_10px_hsl(var(--primary)/0.6)]" />` |
| `src/pages/Inventory.tsx:142` | Via classe active | `'group rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm p-4 md:p-5 flex flex-col items-center justify-center gap-3 aspect-square transition-all active:scale-95',` |
| `src/pages/Journal.tsx:107` | Uso direto | `? 'border-primary/70 bg-primary/10 text-primary shadow-[0_0_20px_hsl(var(--primary)/0.2)]'` |
| `src/pages/Journal.tsx:183` | Uso direto | `className="w-full rounded-2xl border-2 border-primary/60 bg-primary/5 py-4 text-primary font-medium hover:bg-primary/10 hover:shadow-[0_0_25px_hsl(var(--primary)/0.25)] transition inline-flex items-center justify-center gap-2"` |
| `src/pages/Journal.tsx:229` | Uso direto | `className="group w-full text-left flex items-stretch gap-3 rounded-xl border border-border/60 bg-background/40 p-3 hover:border-primary/50 hover:shadow-[0_0_18px_hsl(var(--primary)/0.15)] transition"` |
| `src/pages/Landing.tsx:100` | Uso direto | `className="h-12 w-12 rounded-full object-contain drop-shadow-[0_0_18px_rgba(245,158,11,0.35)]"` |
| `src/pages/Landing.tsx:109` | Uso direto | `className="inline-flex items-center justify-center rounded-xl border border-amber-300/60 bg-amber-400 px-4 py-2.5 text-sm font-black uppercase tracking-[0.14em] text-[#1a1208] shadow-[0_0_24px_rgba(245,158,11,0.38)] transition hover:bg-amber-300"` |
| `src/pages/Landing.tsx:132` | Uso direto | `className="inline-flex h-14 items-center justify-center rounded-xl border border-amber-300/70 bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 px-9 text-base font-black uppercase tracking-[0.18em] text-[#1a1208] shadow-[0_0_36px_rgba(245,158,11,0.5)] transition hover:from-amber-200 hover:to-amber-400"` |
| `src/pages/Landing.tsx:197` | Uso direto | `className="mt-8 inline-flex h-14 w-full max-w-sm items-center justify-center rounded-xl border border-amber-300/70 bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 px-9 text-base font-black uppercase tracking-[0.18em] text-[#1a1208] shadow-[0_0_36px_rgba(245,158,11,0.46)] transition hover:from-amber-200 hover:to-amber-400"` |
| `src/pages/MealDetail.tsx:96` | Uso direto | `className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/25 via-accent/15 to-primary/10 shadow-[0_0_30px_hsl(var(--primary)/0.25)]"` |
| `src/pages/MealDetail.tsx:101` | Uso direto | `return <Icon className="h-20 w-20 text-primary/90 drop-shadow-[0_0_20px_hsl(var(--primary)/0.6)]" />;` |
| `src/pages/MealDetail.tsx:172` | Uso direto | `className="flex w-full items-center justify-center gap-2 rounded-2xl border border-primary/40 bg-gradient-to-r from-primary/15 to-accent/15 py-4 font-display text-sm uppercase tracking-widest text-primary shadow-[0_0_18px_hsl(var(--primary)/0.25)] transition hover:shadow-[0_0_28px_hsl(var(--primary)/0.4)]"` |
| `src/pages/MissionDetail.tsx:26` | Via classe active | `const STATUS_LABELS = { active: 'Ativa', completed: 'Concluída', failed: 'Fracassada' };` |
| `src/pages/Missions.tsx:36` | Uso direto | `{ level: 5, label: 'INSANA', description: 'Confrontam diretamente seus hábitos atuais', limit: 1, icon: Skull, color: 'text-red-500', glow: 'shadow-[0_0_24px_-6px_hsl(0_85%_55%/0.6)]', border: 'border-red-500/40' },` |
| `src/pages/Missions.tsx:37` | Uso direto | `{ level: 4, label: 'DIFÍCIL', description: 'Oferecem bastante resistência mental', limit: 2, icon: Mountain, color: 'text-orange-500', glow: 'shadow-[0_0_24px_-6px_hsl(25_95%_55%/0.55)]', border: 'border-orange-500/40' },` |
| `src/pages/Missions.tsx:38` | Uso direto | `{ level: 3, label: 'MÉDIA', description: 'Necessitam de mais esforço conscientemente', limit: 4, icon: Star, color: 'text-yellow-400', glow: 'shadow-[0_0_24px_-6px_hsl(48_95%_55%/0.55)]', border: 'border-yellow-400/40' },` |
| `src/pages/Missions.tsx:39` | Uso direto | `{ level: 2, label: 'FÁCIL', description: 'Exigem pouco esforço mental do jogador', limit: 6, icon: Leaf, color: 'text-emerald-400', glow: 'shadow-[0_0_24px_-6px_hsl(152_70%_45%/0.5)]', border: 'border-emerald-400/40' },` |
| `src/pages/Missions.tsx:40` | Uso direto | `{ level: 1, label: 'MUITO FÁCIL', description: 'Tarefas mais simples que são feitas sem nenhum esforço', limit: null, icon: Gem, color: 'text-cyan-400', glow: 'shadow-[0_0_24px_-6px_hsl(190_95%_55%/0.5)]', border: 'border-cyan-400/40' },` |
| `src/pages/Profile.tsx:17` | Via classe unlocked | `const unlockedSkills = skills.filter(s => s.unlocked).length;` |
| `src/pages/Profile.tsx:112` | Via classe fantasy-card | `<div key={index} className="fantasy-card p-4 text-center">` |
| `src/pages/Profile.tsx:123` | Via classe fantasy-card | `<div key={index} className="fantasy-card p-4 text-center">` |
| `src/pages/Profile.tsx:135` | Via classe fantasy-card | `<div className="fantasy-card p-6">` |
| `src/pages/Ranking.tsx:26` | Uso direto | `<div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-yellow-300/20 to-yellow-600/10 shadow-[0_0_12px_hsl(45_100%_55%/0.4)]">` |
| `src/pages/Ranking.tsx:27` | Uso direto | `<Crown className="h-6 w-6 text-yellow-400 drop-shadow-[0_0_6px_rgba(250,204,21,0.7)]" />` |
| `src/pages/Ranking.tsx:33` | Uso direto | `<Medal className="h-6 w-6 text-slate-300 drop-shadow-[0_0_6px_rgba(203,213,225,0.6)]" />` |
| `src/pages/Ranking.tsx:39` | Uso direto | `<Award className="h-6 w-6 text-amber-600 drop-shadow-[0_0_6px_rgba(217,119,6,0.6)]" />` |
| `src/pages/Ranking.tsx:118` | Via classe active | `const active = p.key === period;` |
| `src/pages/Ranking.tsx:126` | Via classe active | `active` |
| `src/pages/Ranking.tsx:131` | Via classe active | `{active && (` |
| `src/pages/Ranking.tsx:134` | Uso direto | `className="absolute inset-0 rounded-xl border border-primary/60 bg-primary/10 shadow-[0_0_15px_hsl(var(--primary)/0.35)]"` |
| `src/pages/Ranking.tsx:191` | Uso direto | `? 'border-primary/60 bg-primary/10 shadow-[0_0_18px_hsl(var(--primary)/0.3)]'` |
| `src/pages/Ranking.tsx:202` | Uso direto | `u.rank === 1 && 'border-yellow-400 shadow-[0_0_10px_rgba(250,204,21,0.5)]',` |
| `src/pages/Ranking.tsx:236` | Uso direto | `? 'border-primary/50 bg-primary/10 shadow-[0_0_10px_hsl(var(--primary)/0.3)]'` |
| `src/pages/Ranking.tsx:280` | Uso direto | `? 'border-primary/60 bg-primary/5 shadow-[0_0_18px_hsl(var(--primary)/0.25)]'` |
| `src/pages/Ranking.tsx:282` | Uso direto | `? 'border-sky-500/40 bg-sky-500/5 shadow-[0_0_15px_rgba(56,189,248,0.15)]'` |
| `src/pages/settings/AccountSettings.tsx:34` | Via classe active | `if (subStatus !== 'active' \|\| !user) return;` |
| `src/pages/settings/AccountSettings.tsx:36` | Via classe active | `let active = true;` |
| `src/pages/settings/AccountSettings.tsx:44` | Via classe active | `.eq('status', 'active')` |
| `src/pages/settings/AccountSettings.tsx:47` | Via classe active | `if (active && data) setSubData(data);` |
| `src/pages/settings/AccountSettings.tsx:49` | Via classe active | `if (active) console.error('Erro ao carregar dados da assinatura:', error);` |
| `src/pages/settings/AccountSettings.tsx:53` | Via classe active | `return () => { active = false; };` |
| `src/pages/settings/AccountSettings.tsx:66` | Via classe fantasy-card | `<div className="fantasy-card p-5">` |
| `src/pages/settings/AccountSettings.tsx:75` | Via classe active | `) : subStatus === 'active' && subData ? (` |
| `src/pages/settings/AccountSettings.tsx:96` | Via classe fantasy-card | `<div className="fantasy-card p-5">` |
| `src/pages/settings/AccountSettings.tsx:109` | Uso direto | `<button onClick={signOut} className="fantasy-card w-full p-4 flex items-center gap-4 hover:shadow-[0_0_15px_hsl(var(--primary)/0.25)] transition-shadow">` |
| `src/pages/settings/FragmentsSettings.tsx:24` | Via classe fantasy-card | `<div className="fantasy-card p-6 text-center relative overflow-hidden">` |
| `src/pages/settings/FragmentsSettings.tsx:27` | Uso direto | `<p className="font-display text-5xl text-primary drop-shadow-[0_0_20px_hsl(var(--primary)/0.5)] mt-2">` |
| `src/pages/settings/FragmentsSettings.tsx:36` | Via classe fantasy-card | `<div className="fantasy-card p-4">` |
| `src/pages/settings/FragmentsSettings.tsx:43` | Via classe fantasy-card | `<div className="fantasy-card p-4">` |
| `src/pages/settings/FragmentsSettings.tsx:52` | Via classe fantasy-card | `<div className="fantasy-card p-5">` |
| `src/pages/settings/GameplaySettings.tsx:47` | Via classe fantasy-card | `<section className="fantasy-card p-5 md:p-6 space-y-3">` |
| `src/pages/settings/GameplaySettings.tsx:57` | Uso direto | `? 'border-primary bg-primary/10 shadow-[0_0_15px_hsl(var(--primary)/0.35)]'` |
| `src/pages/settings/GameplaySettings.tsx:68` | Via classe fantasy-card | `<section className="fantasy-card p-5 md:p-6 space-y-3">` |
| `src/pages/settings/GameplaySettings.tsx:78` | Uso direto | `? 'border-primary bg-primary/10 shadow-[0_0_15px_hsl(var(--primary)/0.35)]'` |
| `src/pages/settings/GameplaySettings.tsx:89` | Via classe fantasy-card | `<section className="fantasy-card p-5 md:p-6 space-y-4">` |
| `src/pages/settings/IntegrationsSettings.tsx:30` | Via classe fantasy-card | `<div className="fantasy-card p-4 md:p-5 flex flex-col gap-3">` |
| `src/pages/settings/ProfileSettings.tsx:162` | Via classe fantasy-card | `<div className="fantasy-card p-6 flex flex-col items-center gap-4">` |
| `src/pages/settings/ProfileSettings.tsx:164` | Uso direto | `<img src={user.avatar} alt={user.name} className="w-28 h-28 rounded-full object-cover border-2 border-primary/60 shadow-[0_0_20px_hsl(var(--primary)/0.5)]" />` |
| `src/pages/settings/ProfileSettings.tsx:189` | Via classe fantasy-card | `<div className="fantasy-card p-5 md:p-6 space-y-4">` |
| `src/pages/settings/SettingsHub.tsx:50` | Via classe fantasy-card | `<div className="fantasy-card p-5 md:p-6">` |
| `src/pages/settings/SettingsHub.tsx:56` | Uso direto | `className="w-24 h-24 md:w-28 md:h-28 rounded-full object-cover border-2 border-primary/70 shadow-[0_0_20px_hsl(var(--primary)/0.5)]"` |
| `src/pages/settings/StatisticsSettings.tsx:24` | Via classe fantasy-card | `<div className="fantasy-card p-5 space-y-3">` |
| `src/pages/settings/StatisticsSettings.tsx:42` | Via classe active | `const activeMissions = missions.filter(m => m.status === 'active' \|\| m.status === 'in_progress').length;` |
| `src/pages/settings/StatisticsSettings.tsx:111` | Via classe unlocked | `<Stat label="Desbloqueadas" value={achSummary.unlocked} />` |
| `src/pages/settings/SupportSettings.tsx:25` | Via classe fantasy-card | `<div className="fantasy-card p-5 flex items-center justify-between">` |
| `src/pages/Shop.tsx:84` | Uso direto | `glow: redeemed ? 'hover:shadow-[0_0_20px_rgba(245,158,11,0.2)]' : 'hover:shadow-[0_0_24px_rgba(245,158,11,0.25)]',` |
| `src/pages/Shop.tsx:98` | Uso direto | `glow: 'hover:shadow-[0_0_24px_rgba(56,189,248,0.25)]',` |
| `src/pages/Shop.tsx:166` | Uso direto | `className="w-full flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-md border border-amber-500/50 bg-amber-500/15 hover:bg-amber-500/25 text-[10.5px] font-display tracking-[0.15em] uppercase text-amber-300 transition-all cursor-pointer shadow-[0_0_12px_rgba(245,158,11,0.2)]"` |
| `src/pages/Shop.tsx:328` | Uso direto | `successItem ? 'border-amber-500/60 shadow-[0_0_40px_rgba(245,158,11,0.35)]' : 'border-white/15'` |
| `src/pages/Shop.tsx:419` | Uso direto | `className="relative w-full max-w-sm rounded-2xl border border-amber-500/60 bg-[#0a0a0a] p-6 text-center shadow-[0_0_40px_rgba(245,158,11,0.35)]"` |
| `src/pages/Skills.tsx:104` | Uso direto | `boxShadow: ˋ0 0 10px ${color}40ˋ,` |
| `src/pages/Skills.tsx:176` | Uso direto | `boxShadow: '0 0 40px rgba(245,158,11,0.05) inset',` |
| `src/pages/Skills.tsx:227` | Uso direto | `boxShadow: ˋ0 0 12px ${a.ring}ˋ,` |
| `src/pages/Skills.tsx:300` | Uso direto | `boxShadow: ˋ0 0 10px ${openArea.ring}ˋ,` |
| `src/pages/Training.tsx:126` | Uso direto | `<div className="h-28 w-28 md:h-32 md:w-32 overflow-hidden rounded-2xl border-2 border-primary/70 bg-secondary/60 shadow-[0_0_25px_hsl(var(--primary)/0.5)]">` |
| `src/pages/Training.tsx:235` | Uso direto | `'group relative flex w-full items-center justify-between overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-r from-card to-secondary/30 p-4 text-left transition-all hover:border-primary/50 hover:shadow-[0_0_20px_hsl(var(--primary)/0.25)]',` |
| `src/pages/Training.tsx:238` | Uso direto | `<div className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-primary to-accent shadow-[0_0_10px_hsl(var(--primary)/0.6)]" />` |
| `src/pages/TrainingDay.tsx:419` | Uso direto | `className="flex flex-col items-center gap-1.5 rounded-2xl border border-[hsl(140_90%_55%/0.5)] bg-[hsl(140_90%_55%/0.05)] p-2 shadow-[0_0_10px_hsl(140_90%_55%/0.25)]"` |
| `src/pages/TrainingDay.tsx:422` | Via classe active | `<MuscleIcon id={m.id} active />` |
| `src/pages/TrainingDay.tsx:441` | Uso direto | `className="h-full bg-gradient-to-r from-primary to-accent shadow-[0_0_10px_hsl(var(--primary)/0.7)]"` |
| `src/pages/TrainingDay.tsx:501` | Uso direto | `className="h-12 w-full rounded-2xl border border-primary/40 bg-primary/10 font-display uppercase tracking-widest text-primary shadow-[0_0_15px_hsl(var(--primary)/0.25)] hover:bg-primary/20 hover:shadow-[0_0_25px_hsl(var(--primary)/0.5)]"` |
| `src/pages/TrainingDay.tsx:657` | Uso direto | `? 'border-primary/70 bg-primary/15 text-primary shadow-[0_0_14px_hsl(var(--primary)/0.25)]'` |
| `src/pages/TrainingDay.tsx:709` | Uso direto | `? 'border-amber-500/40 bg-amber-500/5 shadow-[0_0_22px_hsl(38_92%_50%/0.14)]'` |
| `src/pages/TrainingDay.tsx:710` | Uso direto | `: 'border-emerald-500/40 bg-emerald-500/5 shadow-[0_0_22px_hsl(142_76%_36%/0.16)]',` |
| `src/services/missionPersistence.ts:53` | Via classe active | `progress: Number(row.progress) \|\| 0, status: (row.status \|\| 'active') as MissionStatus,` |
| `src/services/missionPersistence.ts:93` | Via classe active | `if (state === 'active') return row;` |
| `src/services/missionPersistence.ts:143` | Via classe active | `status: 'active', progress: 0, completed_dates: [], created_at: createdAt,` |
| `src/types/game.ts:5` | Via classe active | `export type MissionStatus = 'active' \| 'in_progress' \| 'completed' \| 'failed';` |
| `src/types/game.ts:48` | Via classe unlocked | `unlocked: boolean;` |

## Text-shadow

| Arquivo e linha | Origem | Trecho |
| --- | --- | --- |
| `src/components/dashboard/CharacterCard.tsx:78` | Via classe glow-text-intense | `<span className="font-display text-lg text-primary glow-text-intense tracking-wider">LVL {user.level}</span>` |
| `src/components/dashboard/CharacterCard.tsx:89` | Via classe glow-text | `<h3 className="font-display text-2xl text-foreground tracking-wider glow-text">{user.name}</h3>` |
| `src/components/dashboard/CharacterCard.tsx:116` | Via classe xp-badge | `<span className="xp-badge text-xs">` |
| `src/components/dashboard/StreakRewardScreen.tsx:98` | Via classe glow-text | `<span className="font-display text-2xl text-primary glow-text">{streak}</span>` |
| `src/components/dashboard/StreakRewardScreen.tsx:179` | Via classe glow-text | `<p className="font-display text-6xl md:text-7xl text-primary glow-text leading-none">` |
| `src/components/dashboard/StreakRewardScreen.tsx:272` | Via classe glow-text | `<span className="font-display text-lg text-accent glow-text">` |
| `src/components/dashboard/StreakRewardScreen.tsx:360` | Via classe glow-text | `highlight ? 'text-accent glow-text' : 'text-primary'` |
| `src/components/missions/AreaMissionsView.tsx:171` | Uso direto | `style={{ textShadow: ˋ0 0 14px hsl(${cfg.hex} / 0.35)ˋ }}` |
| `src/components/onboarding/OnboardingWizard.tsx:1313` | Uso direto | `textShadow: isActive ? '0 0 18px rgba(245,158,11,0.55)' : 'none',` |
| `src/components/ui/LevelUpOverlay.tsx:150` | Uso direto | `textShadow:` |
| `src/index.css:321` | Definição / CSS | `text-shadow: 0 0 10px hsl(var(--primary) / 0.8), 0 0 20px hsl(var(--primary) / 0.5);` |
| `src/index.css:325` | Definição / CSS | `text-shadow: 0 0 10px hsl(var(--primary) / 1), 0 0 30px hsl(var(--primary) / 0.8), 0 0 50px hsl(var(--primary) / 0.5);` |
| `src/index.css:346` | Definição / CSS | `text-shadow: 0 0 10px hsl(var(--primary) / 0.5);` |
| `src/index.css:358` | Definição / CSS | `text-shadow: 0 0 10px hsl(var(--primary) / 0.8);` |
| `src/pages/Dashboard.tsx:224` | Uso direto | `<p className="font-display text-base text-cyan-400 leading-tight mt-0.5" style={{ textShadow: '0 0 12px rgba(34,211,238,0.6)' }}>` |
| `src/pages/settings/LegalSettings.tsx:27` | Uso direto | `style={{ textShadow: '0 0 10px hsl(var(--primary) / 0.4)' }}` |
| `src/pages/Skills.tsx:190` | Uso direto | `style={{ color: '#22d3ee', textShadow: '0 0 12px rgba(34,211,238,0.4)' }}` |

## Gradiente

| Arquivo e linha | Origem | Trecho |
| --- | --- | --- |
| `config/tailwind.config.ts:72` | Via classe rank-e | `"rank-e": "hsl(var(--rank-e))",` |
| `config/tailwind.config.ts:73` | Via classe rank-d | `"rank-d": "hsl(var(--rank-d))",` |
| `config/tailwind.config.ts:74` | Via classe rank-c | `"rank-c": "hsl(var(--rank-c))",` |
| `config/tailwind.config.ts:75` | Via classe rank-b | `"rank-b": "hsl(var(--rank-b))",` |
| `config/tailwind.config.ts:76` | Via classe rank-a | `"rank-a": "hsl(var(--rank-a))",` |
| `config/tailwind.config.ts:77` | Via classe rank-s | `"rank-s": "hsl(var(--rank-s))",` |
| `config/tailwind.config.ts:78` | Via classe rank-ss | `"rank-ss": "hsl(var(--rank-ss))",` |
| `config/tailwind.config.ts:79` | Via classe rank-sss | `"rank-sss": "hsl(var(--rank-sss))",` |
| `public/placeholder.svg:1` | Definição / CSS | `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1200" fill="none"><rect width="1200" height="1200" fill="#EAEAEA" rx="3"/><g opacity=".5"><g opacity=".5"><path fill="#FAFAFA" d="M600.709 736.5c-75.454 0-136.621-61.167-136.621-136.62 0-75.454 61.167-136.621 136.621-136.621 75.453 0 136.62 61.167 136.62 136.621 0 75.453-61.167 136.62-136.62 136.62Z"/><path stroke="#C9C9C9" stroke-width="2.418" d="M600.709 736.5c-75.454 0-136.621-61.167-136.621-136.62 0-75.454 61.167-136.621 136.621-136.621 75.453 0 136.62 61.167 136.62 136.621 0 75.453-61.167 136.62-136.62 136.62Z"/></g><p` |
| `public/privacy/index.html:25` | Definição / CSS | `background: radial-gradient(circle at 50% 0%, rgba(245, 158, 11, 0.14), transparent 34%), var(--bg);` |
| `src/components/achievements/GlobalAchievementPopup.tsx:109` | Via classe fantasy-card | `'relative fantasy-card p-8 max-w-sm w-full text-center border-2',` |
| `src/components/achievements/GlobalAchievementPopup.tsx:133` | Uso direto | `background: ˋradial-gradient(circle at 50% 30%, ${RARITY_META[popup.rarity].colorHex}44, ${RARITY_META[popup.rarity].colorHex}11 70%, transparent)ˋ,` |
| `src/components/agenda/AddEventDialog.tsx:178` | Uso direto | `<Button className="rounded-full bg-gradient-to-r from-primary to-accent font-display uppercase tracking-wider">` |
| `src/components/auth/SetPassword.tsx:144` | Uso direto | `className="w-full h-14 mt-4 rounded-xl text-base tracking-[0.18em] font-bold text-[#1a1208] bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 shadow-[0_0_35px_rgba(245,158,11,0.55)] border border-amber-300/60 justify-center items-center gap-2"` |
| `src/components/bosses/BossQuizDialog.tsx:424` | Uso direto | `className="h-full bg-gradient-to-r from-amber-400 to-primary transition-all duration-500"` |
| `src/components/dashboard/AttributeRadar.tsx:23` | Via classe fantasy-card | `<div className="fantasy-card p-6">` |
| `src/components/dashboard/AttributeRadar.tsx:25` | Via classe text-gradient-cyan | `<span className="text-gradient-cyan">STATS OVERVIEW</span>` |
| `src/components/dashboard/CharacterCard.tsx:28` | Via classe character-frame | `<div className="character-frame relative overflow-hidden">` |
| `src/components/dashboard/CharacterCard.tsx:30` | Uso direto | `<div className="absolute inset-0 bg-gradient-to-t from-background via-primary/5 to-transparent" />` |
| `src/components/dashboard/CharacterCard.tsx:31` | Uso direto | `<div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[200%] h-40 bg-gradient-to-t from-primary/20 via-primary/5 to-transparent blur-2xl" />` |
| `src/components/dashboard/CharacterCard.tsx:35` | Uso direto | `<div className="absolute left-1/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/20 to-transparent" />` |
| `src/components/dashboard/CharacterCard.tsx:36` | Uso direto | `<div className="absolute right-1/4 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-primary/20 to-transparent" />` |
| `src/components/dashboard/CharacterCard.tsx:73` | Uso direto | `<div className="absolute inset-0 bg-gradient-to-t from-primary/30 via-transparent to-transparent" />` |
| `src/components/dashboard/CharacterCard.tsx:83` | Via classe active | `<HexagonRank rank={rank} size="sm" active />` |
| `src/components/dashboard/CharacterCard.tsx:116` | Via classe xp-badge | `<span className="xp-badge text-xs">` |
| `src/components/dashboard/CharacterCard.tsx:122` | Via classe progress-fill | `className="progress-fill"` |
| `src/components/dashboard/CharacterCard.tsx:144` | Uso direto | `background: 'linear-gradient(90deg, hsl(30 100% 50%), hsl(45 100% 55%))',` |
| `src/components/dashboard/DailyMissionFilters.tsx:22` | Via classe active | `const chip = (active: boolean) => cn('min-h-11 rounded-full border px-3 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',` |
| `src/components/dashboard/DailyMissionFilters.tsx:23` | Via classe active | `active ? 'border-cyan-400/60 bg-cyan-400/10 text-cyan-400' : 'border-border text-muted-foreground');` |
| `src/components/dashboard/DailyMissionFilters.tsx:55` | Via classe active | `const active = countMissionFilters(filters);` |
| `src/components/dashboard/DailyMissionFilters.tsx:56` | Via classe active | `const trigger = <Button type="button" variant="ghost" className="min-h-11 px-2 text-xs"><SlidersHorizontal aria-hidden="true" className="size-4" /> Filtrar{active > 0 && <span>({active})</span>}</Button>;` |
| `src/components/dashboard/DailyMissionFilters.tsx:72` | Via classe active | `<span title={active ? 'Limpe os filtros para reordenar' : undefined} aria-describedby={active ? 'mission-reorder-filter-hint' : undefined} tabIndex={active ? 0 : undefined} className="rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring">` |
| `src/components/dashboard/DailyMissionFilters.tsx:73` | Via classe active | `<ReorderButton reordering={reordering} aria-describedby={active ? 'mission-reorder-filter-hint' : undefined}` |
| `src/components/dashboard/DailyMissionFilters.tsx:74` | Via classe active | `disabled={active > 0 \|\| (!orderReady && !reordering)} onClick={onReorder} />` |
| `src/components/dashboard/DailyMissionFilters.tsx:75` | Via classe active | `{active > 0 && <span id="mission-reorder-filter-hint" className="sr-only">Limpe os filtros para reordenar</span>}` |
| `src/components/dashboard/DailyMissionFilters.tsx:78` | Via classe active | `{active > 0 && <div className="flex flex-wrap items-center gap-1.5 pb-2">` |
| `src/components/dashboard/DailyMissionOrder.tsx:26` | Via classe active | `className="flex size-11 touch-none cursor-grab items-center justify-center rounded-md text-muted-foreground active:cursor-grabbing">` |
| `src/components/dashboard/EnergyCheckin.tsx:179` | Uso direto | `? ˋlinear-gradient(90deg, transparent, ${getEnergyColor(selected)}, transparent)ˋ` |
| `src/components/dashboard/EnergyCheckin.tsx:180` | Uso direto | `: 'linear-gradient(90deg, transparent, hsl(var(--primary)), transparent)',` |
| `src/components/dashboard/EnergyCheckin.tsx:244` | Uso direto | `? ˋlinear-gradient(90deg, hsl(0, 70%, 50%), hsl(40, 90%, 50%), hsl(140, 70%, 45%))ˋ` |
| `src/components/dashboard/SkillsRadar.tsx:136` | Via classe active | `const active = hovered === k;` |
| `src/components/dashboard/SkillsRadar.tsx:148` | Via classe active | `r={active ? 20 : 17}` |
| `src/components/dashboard/SkillsRadar.tsx:151` | Via classe active | `strokeWidth={active ? 2.2 : 1.8}` |
| `src/components/dashboard/SkillsRadar.tsx:152` | Via classe active | `style={{ filter: ˋdrop-shadow(0 0 ${active ? 12 : 8}px ${color}${active ? 'cc' : 'aa'})ˋ, transition: 'all 0.2s' }}` |
| `src/components/dashboard/StreakRewardScreen.tsx:122` | Uso direto | `background: ˋradial-gradient(circle at 50% 30%, ${tier.glow}30 0%, transparent 60%)ˋ,` |
| `src/components/diet/DietPlanDialog.tsx:75` | Via classe active | `className="flex h-8 w-8 items-center justify-center rounded-full bg-background/60 text-primary transition-all hover:bg-primary/20 hover:shadow-[0_0_12px_hsl(var(--primary)/0.5)] active:scale-95 shrink-0"` |
| `src/components/diet/DietPlanDialog.tsx:90` | Via classe text-gradient-cyan | `className="w-14 bg-transparent text-center font-display text-lg font-semibold tabular-nums text-gradient-cyan outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"` |
| `src/components/diet/DietPlanDialog.tsx:97` | Via classe active | `className="flex h-8 w-8 items-center justify-center rounded-full bg-background/60 text-primary transition-all hover:bg-primary/20 hover:shadow-[0_0_12px_hsl(var(--primary)/0.5)] active:scale-95 shrink-0"` |
| `src/components/diet/DietPlanDialog.tsx:199` | Via classe text-gradient-cyan | `<DialogTitle className="font-display text-xl uppercase tracking-widest text-gradient-cyan">` |
| `src/components/diet/DietPlanDialog.tsx:342` | Uso direto | `className="w-full rounded-xl bg-gradient-to-r from-primary to-accent py-6 font-display text-base uppercase tracking-widest text-primary-foreground shadow-[0_0_24px_hsl(var(--primary)/0.5)]"` |
| `src/components/diet/FoodDialog.tsx:160` | Via classe text-gradient-cyan | `<DialogTitle className="flex items-center gap-2 font-display text-lg uppercase tracking-widest text-gradient-cyan">` |
| `src/components/diet/FoodDialog.tsx:276` | Uso direto | `className="w-full rounded-xl bg-gradient-to-r from-primary to-accent py-5 font-display text-sm uppercase tracking-widest text-primary-foreground shadow-[0_0_20px_hsl(var(--primary)/0.4)] mt-2"` |
| `src/components/diet/MealDialog.tsx:41` | Via classe text-gradient-cyan | `<DialogTitle className="flex items-center gap-2 font-display text-lg uppercase tracking-widest text-gradient-cyan">` |
| `src/components/diet/MealDialog.tsx:82` | Uso direto | `className="w-full rounded-xl bg-gradient-to-r from-primary to-accent py-5 font-display text-sm uppercase tracking-widest text-primary-foreground shadow-[0_0_20px_hsl(var(--primary)/0.4)]"` |
| `src/components/diet/WaterIntake.tsx:87` | Via classe active | `const active = columns.find(column => column.key === selectedKey);` |
| `src/components/diet/WaterIntake.tsx:88` | Via classe active | `const highlighted = active?.key ?? (monthly ? day.day.slice(0, 7) : day.day);` |
| `src/components/diet/WaterIntake.tsx:114` | Via classe active | `aria-pressed={active?.key === key} onClick={() => setSelectedKey(key)}>{column}</button>` |
| `src/components/diet/WaterIntake.tsx:121` | Via classe active | `{active ? ˋ${active.description} · ${active.value === null ? 'Sem registro' : litersLabel(active.value)}ˋ` |
| `src/components/inventory/ResourceBag.tsx:56` | Via classe active | `const periodClass = (active: boolean) => cn('flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2.5 text-xs sm:text-sm transition-colors min-w-0', active ? 'border-primary/60 bg-primary/10 text-primary' : 'border-border/60 bg-card/40 text-muted-foreground hover:text-foreground');` |
| `src/components/inventory/ResourceBag.tsx:60` | Uso direto | `<section aria-label="Resumo financeiro" className={cn(panel, 'p-4 sm:p-6 bg-gradient-to-br from-primary/10 to-card/60')}>` |
| `src/components/journal/JournalEntryDialog.tsx:126` | Uso direto | `className="flex-1 rounded-full bg-gradient-to-r from-primary to-accent font-display uppercase tracking-wider"` |
| `src/components/layout/BottomNav.tsx:30` | Uso direto | `<div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent" />` |
| `src/components/layout/Sidebar.tsx:38` | Uso direto | `"bg-gradient-to-b from-card/95 to-background/95 backdrop-blur-md",` |
| `src/components/layout/Sidebar.tsx:63` | Via classe nav-link | `"nav-link group",` |
| `src/components/layout/Sidebar.tsx:64` | Via classe active | `isActive && "active"` |
| `src/components/layout/Sidebar.tsx:95` | Uso direto | `<div className="absolute right-0 top-0 w-px h-full bg-gradient-to-b from-transparent via-primary/30 to-transparent" />` |
| `src/components/missions/AreaMissionsView.tsx:70` | Via classe active | `type FilterKey = 'all' \| 'active' \| 'completed' \| 'failed';` |
| `src/components/missions/AreaMissionsView.tsx:78` | Via classe active | `tone?: 'active' \| 'completed' \| 'failed';` |
| `src/components/missions/AreaMissionsView.tsx:131` | Via classe active | `const c = { active: 0, completed: 0, failed: 0 };` |
| `src/components/missions/AreaMissionsView.tsx:143` | Via classe active | `{ key: 'active', label: 'Ativas', icon: Zap },` |
| `src/components/missions/AreaMissionsView.tsx:182` | Via classe active | `<StatCol icon={Zap} label="Missões ativas" value={counts.active} color="text-orange-400" />` |
| `src/components/missions/AreaMissionsView.tsx:219` | Via classe active | `const active = filter === f.key;` |
| `src/components/missions/AreaMissionsView.tsx:226` | Via classe active | `active` |
| `src/components/missions/AreaMissionsView.tsx:230` | Via classe active | `style={active ? { background: ˋhsl(${cfg.hex} / 0.10)ˋ } : undefined}` |
| `src/components/missions/AreaMissionsView.tsx:306` | Via classe active | `{state === 'active' && (` |
| `src/components/missions/CreateMissionDialog.tsx:283` | Via classe active | `const active = form.weekDays.includes(day.value);` |
| `src/components/missions/CreateMissionDialog.tsx:285` | Via classe active | `<button key={day.value} type="button" aria-label={day.name} aria-pressed={active}` |
| `src/components/missions/CreateMissionDialog.tsx:293` | Via classe active | `active ? 'border-primary/50 bg-primary/10 text-primary' : 'border-border bg-background text-muted-foreground hover:text-foreground')}>` |
| `src/components/onboarding/OnboardingWizard.tsx:257` | Via classe active | `.eq('status', 'active')` |
| `src/components/onboarding/OnboardingWizard.tsx:311` | Uso direto | `'radial-gradient(ellipse at 50% 30%, #0c1830 0%, #060b1a 55%, #02030a 100%)',` |
| `src/components/onboarding/OnboardingWizard.tsx:370` | Uso direto | `className="w-full h-14 rounded-xl text-base tracking-[0.18em] font-bold text-[#1a1208] bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 shadow-[0_0_35px_rgba(245,158,11,0.55)] border border-amber-300/60 justify-center items-center gap-2"` |
| `src/components/onboarding/OnboardingWizard.tsx:477` | Uso direto | `className="w-full h-14 rounded-xl text-base tracking-[0.18em] font-bold text-[#1a1208] bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 shadow-[0_0_35px_rgba(245,158,11,0.55)] border border-amber-300/60 justify-center items-center gap-2 mt-2 disabled:opacity-70 disabled:cursor-not-allowed"` |
| `src/components/onboarding/OnboardingWizard.tsx:555` | Uso direto | `className="w-full max-w-sm h-14 rounded-xl text-base tracking-[0.18em] font-bold text-[#1a1208] bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 shadow-[0_0_35px_rgba(245,158,11,0.55)] border border-amber-300/60 justify-center items-center gap-2"` |
| `src/components/onboarding/OnboardingWizard.tsx:610` | Uso direto | `className="w-full h-16 rounded-xl text-base tracking-[0.2em] font-bold text-[#1a1208] bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 shadow-[0_0_30px_rgba(245,158,11,0.5)] border border-amber-300/60 disabled:opacity-50 disabled:shadow-none"` |
| `src/components/onboarding/OnboardingWizard.tsx:648` | Uso direto | `'linear-gradient(to bottom, #000 55%, rgba(0,0,0,0.6) 78%, transparent 100%)',` |
| `src/components/onboarding/OnboardingWizard.tsx:650` | Uso direto | `'linear-gradient(to bottom, #000 55%, rgba(0,0,0,0.6) 78%, transparent 100%)',` |
| `src/components/onboarding/OnboardingWizard.tsx:690` | Uso direto | `className="w-full max-w-sm h-14 rounded-xl text-base tracking-[0.2em] font-bold text-[#1a1208] bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 shadow-[0_0_35px_rgba(245,158,11,0.55)] border border-amber-300/60 disabled:opacity-40 disabled:shadow-none"` |
| `src/components/onboarding/OnboardingWizard.tsx:724` | Uso direto | `'radial-gradient(ellipse 80% 75% at 70% 45%, #000 35%, rgba(0,0,0,0.55) 65%, transparent 88%)',` |
| `src/components/onboarding/OnboardingWizard.tsx:726` | Uso direto | `'radial-gradient(ellipse 80% 75% at 70% 45%, #000 35%, rgba(0,0,0,0.55) 65%, transparent 88%)',` |
| `src/components/onboarding/OnboardingWizard.tsx:844` | Uso direto | `className="w-full max-w-sm h-14 rounded-xl text-[15px] tracking-[0.18em] font-bold text-[#1a1208] bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 shadow-[0_0_35px_rgba(245,158,11,0.55)] border border-amber-300/60 disabled:opacity-50 disabled:shadow-none"` |
| `src/components/onboarding/OnboardingWizard.tsx:880` | Uso direto | `className="w-full max-w-sm h-14 rounded-xl text-[15px] tracking-[0.18em] font-bold text-[#1a1208] bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 shadow-[0_0_35px_rgba(245,158,11,0.55)] border border-amber-300/60"` |
| `src/components/onboarding/OnboardingWizard.tsx:924` | Uso direto | `'radial-gradient(ellipse 80% 75% at 30% 45%, #000 35%, rgba(0,0,0,0.55) 65%, transparent 88%)',` |
| `src/components/onboarding/OnboardingWizard.tsx:926` | Uso direto | `'radial-gradient(ellipse 80% 75% at 30% 45%, #000 35%, rgba(0,0,0,0.55) 65%, transparent 88%)',` |
| `src/components/onboarding/OnboardingWizard.tsx:1004` | Uso direto | `className="w-full max-w-sm h-14 rounded-xl text-base tracking-[0.2em] font-bold text-[#1a1208] bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 shadow-[0_0_35px_rgba(245,158,11,0.55)] border border-amber-300/60"` |
| `src/components/onboarding/OnboardingWizard.tsx:1115` | Uso direto | `'radial-gradient(ellipse 75% 75% at 60% 45%, #000 40%, rgba(0,0,0,0.55) 70%, transparent 92%)',` |
| `src/components/onboarding/OnboardingWizard.tsx:1117` | Uso direto | `'radial-gradient(ellipse 75% 75% at 60% 45%, #000 40%, rgba(0,0,0,0.55) 70%, transparent 92%)',` |
| `src/components/onboarding/OnboardingWizard.tsx:1200` | Uso direto | `className="w-full max-w-sm h-14 rounded-xl text-base tracking-[0.18em] font-bold text-[#1a1208] bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 hover:from-amber-200 hover:to-amber-400 shadow-[0_0_35px_rgba(245,158,11,0.6)] border border-amber-300/60"` |
| `src/components/onboarding/OnboardingWizard.tsx:1286` | Uso direto | `className={ˋrelative w-full rounded-2xl overflow-hidden text-left bg-gradient-to-b from-[#0a1428] via-[#0a0f1e] to-[#05080f] border ${` |
| `src/components/onboarding/OnboardingWizard.tsx:1302` | Uso direto | `<div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#05080f] via-[#05080f]/70 to-transparent" />` |
| `src/components/onboarding/StepIndicator.tsx:24` | Via classe active | `const active = step === current;` |
| `src/components/onboarding/StepIndicator.tsx:28` | Via classe active | `{active ? (` |
| `src/components/settings/SettingsCard.tsx:27` | Via classe fantasy-card | `'fantasy-card w-full flex items-center gap-4 p-4 md:p-5 text-left transition-all duration-300 group',` |
| `src/components/settings/SettingsHeader.tsx:26` | Via classe text-gradient-gold | `<span className="text-gradient-gold uppercase">{title}</span>` |
| `src/components/theme/ThemeSelector.tsx:56` | Via classe fantasy-card | `<div className="fantasy-card p-6">` |
| `src/components/training/AddExerciseDialog.tsx:50` | Via classe active | `className="flex h-8 w-8 items-center justify-center rounded-full bg-background/60 text-primary transition-all hover:bg-primary/20 hover:shadow-[0_0_12px_hsl(var(--primary)/0.5)] active:scale-95 shrink-0"` |
| `src/components/training/AddExerciseDialog.tsx:65` | Via classe text-gradient-cyan | `className="w-14 bg-transparent text-center font-display text-lg font-semibold tabular-nums text-gradient-cyan outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"` |
| `src/components/training/AddExerciseDialog.tsx:72` | Via classe active | `className="flex h-8 w-8 items-center justify-center rounded-full bg-background/60 text-primary transition-all hover:bg-primary/20 hover:shadow-[0_0_12px_hsl(var(--primary)/0.5)] active:scale-95 shrink-0"` |
| `src/components/training/AddExerciseDialog.tsx:106` | Uso direto | `<div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />` |
| `src/components/training/AddExerciseDialog.tsx:108` | Via classe text-gradient-cyan | `<DialogTitle className="flex items-center gap-2 font-display text-lg uppercase tracking-widest text-gradient-cyan">` |
| `src/components/training/AddExerciseDialog.tsx:138` | Uso direto | `className="mt-2 h-12 w-full bg-gradient-to-r from-primary to-accent font-display uppercase tracking-widest text-primary-foreground shadow-[0_0_25px_hsl(var(--primary)/0.4)] hover:shadow-[0_0_35px_hsl(var(--primary)/0.7)] disabled:opacity-50"` |
| `src/components/training/ExerciseCard.tsx:48` | Uso direto | `'overflow-hidden rounded-2xl border bg-gradient-to-br from-card to-secondary/30 transition-all',` |
| `src/components/training/ExerciseOrder.tsx:28` | Via classe active | `className="flex size-11 shrink-0 touch-none cursor-grab items-center justify-center text-muted-foreground active:cursor-grabbing">` |
| `src/components/training/MuscleIcon.tsx:41` | Via classe active | `active?: boolean;` |
| `src/components/training/MuscleIcon.tsx:50` | Via classe active | `export function MuscleIcon({ id, active = false, className }: MuscleIconProps) {` |
| `src/components/training/MuscleIcon.tsx:63` | Via classe active | `active` |
| `src/components/training/MuscleSelectorDialog.tsx:41` | Uso direto | `'bg-gradient-to-b from-background via-background to-[hsl(220_30%_3%)]',` |
| `src/components/training/MuscleSelectorDialog.tsx:63` | Via classe active | `const active = local.includes(m.id);` |
| `src/components/training/MuscleSelectorDialog.tsx:73` | Via classe active | `active` |
| `src/components/training/MuscleSelectorDialog.tsx:77` | Via classe active | `aria-pressed={active}` |
| `src/components/training/MuscleSelectorDialog.tsx:84` | Via classe active | `active` |
| `src/components/training/MuscleSelectorDialog.tsx:89` | Via classe active | `{active && (` |
| `src/components/training/MuscleSelectorDialog.tsx:103` | Via classe active | `<MuscleIcon id={m.id} active={active} />` |
| `src/components/training/MuscleSelectorDialog.tsx:111` | Via classe active | `active ? 'text-foreground' : 'text-muted-foreground',` |
| `src/components/training/MuscleSelectorDialog.tsx:141` | Uso direto | `className="h-12 w-full rounded-full bg-gradient-to-r from-primary to-accent font-display uppercase tracking-widest text-primary-foreground shadow-[0_0_25px_hsl(var(--primary)/0.4)] hover:shadow-[0_0_35px_hsl(var(--primary)/0.7)]"` |
| `src/components/training/TrainingPlanDialog.tsx:79` | Via classe active | `className="flex h-8 w-8 items-center justify-center rounded-full bg-background/60 text-primary transition-all hover:bg-primary/20 hover:shadow-[0_0_12px_hsl(var(--primary)/0.5)] active:scale-95 shrink-0"` |
| `src/components/training/TrainingPlanDialog.tsx:94` | Via classe text-gradient-cyan | `className="w-14 bg-transparent text-center font-display text-lg font-semibold tabular-nums text-gradient-cyan outline-none [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"` |
| `src/components/training/TrainingPlanDialog.tsx:101` | Via classe active | `className="flex h-8 w-8 items-center justify-center rounded-full bg-background/60 text-primary transition-all hover:bg-primary/20 hover:shadow-[0_0_12px_hsl(var(--primary)/0.5)] active:scale-95 shrink-0"` |
| `src/components/training/TrainingPlanDialog.tsx:193` | Uso direto | `<div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />` |
| `src/components/training/TrainingPlanDialog.tsx:198` | Via classe text-gradient-cyan | `<span className="text-gradient-cyan">Configurar Treino</span>` |
| `src/components/training/TrainingPlanDialog.tsx:257` | Via classe active | `const active = days.includes(d.key);` |
| `src/components/training/TrainingPlanDialog.tsx:266` | Via classe active | `active` |
| `src/components/training/TrainingPlanDialog.tsx:267` | Uso direto | `? 'bg-gradient-to-br from-primary to-accent text-primary-foreground shadow-[0_0_15px_hsl(var(--primary)/0.7)]'` |
| `src/components/training/TrainingPlanDialog.tsx:271` | Via classe active | `aria-pressed={active}` |
| `src/components/training/TrainingPlanDialog.tsx:287` | Via classe text-gradient-cyan | `className="rounded-lg border border-border/40 bg-background/60 px-3 py-1.5 font-display text-base tabular-nums text-gradient-cyan outline-none focus:border-primary/60 focus:shadow-[0_0_12px_hsl(var(--primary)/0.4)]"` |
| `src/components/training/TrainingPlanDialog.tsx:296` | Uso direto | `className="mt-4 h-12 w-full bg-gradient-to-r from-primary to-accent font-display uppercase tracking-widest text-primary-foreground shadow-[0_0_25px_hsl(var(--primary)/0.4)] transition-all hover:shadow-[0_0_35px_hsl(var(--primary)/0.7)] disabled:opacity-50"` |
| `src/components/ui/HexagonRank.tsx:8` | Via classe active | `active?: boolean;` |
| `src/components/ui/HexagonRank.tsx:21` | Uso direto | `bg: 'bg-gradient-to-b from-zinc-600/40 to-zinc-800/60',` |
| `src/components/ui/HexagonRank.tsx:27` | Uso direto | `bg: 'bg-gradient-to-b from-amber-700/40 to-amber-900/60',` |
| `src/components/ui/HexagonRank.tsx:33` | Uso direto | `bg: 'bg-gradient-to-b from-emerald-700/40 to-emerald-900/60',` |
| `src/components/ui/HexagonRank.tsx:39` | Uso direto | `bg: 'bg-gradient-to-b from-blue-600/40 to-blue-800/60',` |
| `src/components/ui/HexagonRank.tsx:45` | Uso direto | `bg: 'bg-gradient-to-b from-purple-600/40 to-purple-800/60',` |
| `src/components/ui/HexagonRank.tsx:51` | Uso direto | `bg: 'bg-gradient-to-b from-primary/40 to-primary/70',` |
| `src/components/ui/HexagonRank.tsx:57` | Uso direto | `bg: 'bg-gradient-to-b from-pink-500/40 to-pink-700/60',` |
| `src/components/ui/HexagonRank.tsx:63` | Uso direto | `bg: 'bg-gradient-to-b from-red-500/50 to-red-700/70',` |
| `src/components/ui/HexagonRank.tsx:70` | Via classe active | `export function HexagonRank({ rank, size = 'md', active = false, className }: HexagonRankProps) {` |
| `src/components/ui/HexagonRank.tsx:81` | Via classe active | `active && style.glow,` |
| `src/components/ui/HexagonRank.tsx:82` | Via classe active | `!active && 'opacity-50 grayscale',` |
| `src/components/ui/HexagonRank.tsx:87` | Via classe active | `{active && (` |
| `src/components/ui/HexagonRank.tsx:88` | Uso direto | `<div className="absolute inset-0 clip-hexagon bg-gradient-to-t from-transparent via-white/5 to-white/10 pointer-events-none" />` |
| `src/components/ui/HexagonRank.tsx:113` | Via classe active | `active={i <= currentIndex}` |
| `src/components/ui/HexagonRank.tsx:124` | Via classe active | `active={i + 3 <= currentIndex}` |
| `src/components/ui/HexagonRank.tsx:135` | Via classe active | `active={i + 6 <= currentIndex}` |
| `src/components/ui/LevelUpOverlay.tsx:95` | Uso direto | `background: 'radial-gradient(circle, hsl(var(--primary) / 0.5) 0%, hsl(var(--primary) / 0.1) 40%, transparent 70%)',` |
| `src/components/ui/LevelUpOverlay.tsx:226` | Uso direto | `background: 'linear-gradient(180deg, transparent, hsl(var(--primary) / 0.8), transparent)',` |
| `src/components/ui/tabs.tsx:30` | Via classe active | `"inline-flex items-center justify-center whitespace-nowrap rounded-sm px-3 py-1.5 text-sm font-medium ring-offset-background transition-all data-[state=active]:bg-background data-[state=active]:text-foreground data-[state=active]:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",` |
| `src/contexts/AuthContext.tsx:17` | Via classe active | `let active = true;` |
| `src/contexts/AuthContext.tsx:22` | Via classe active | `if (!active) return;` |
| `src/contexts/AuthContext.tsx:33` | Via classe active | `if (active && request === version && !error) setUser(session?.user ?? null);` |
| `src/contexts/AuthContext.tsx:37` | Via classe active | `if (active && request === version) setIsLoading(false);` |
| `src/contexts/AuthContext.tsx:50` | Via classe active | `active = false;` |
| `src/contexts/BossContext.tsx:12` | Via classe active | `export type BattleStatus = 'idle' \| 'active' \| 'won' \| 'lost';` |
| `src/contexts/BossContext.tsx:176` | Via classe active | `if (currentStatus !== 'active') return currentStatus;` |
| `src/contexts/BossContext.tsx:183` | Via classe active | `return 'active';` |
| `src/contexts/BossContext.tsx:191` | Via classe active | `if (battle.status !== 'active') return { battle, changed: false };` |
| `src/contexts/BossContext.tsx:307` | Via classe active | `b.status === 'active'` |
| `src/contexts/BossContext.tsx:324` | Via classe active | `.eq('status', 'active')` |
| `src/contexts/BossContext.tsx:409` | Via classe active | `return Object.values(battles).some(b => b.status === 'active' && bosses.some(boss => boss.id === b.bossId));` |
| `src/contexts/BossContext.tsx:418` | Via classe active | `b => b.status === 'active' && bosses.some(boss => boss.id === b.bossId)` |
| `src/contexts/BossContext.tsx:428` | Via classe active | `status: 'active',` |
| `src/contexts/BossContext.tsx:443` | Via classe active | `status: 'active',` |
| `src/contexts/BossContext.tsx:501` | Via classe active | `if (!battle \|\| battle.status !== 'active') {` |
| `src/contexts/BossContext.tsx:525` | Via classe active | `let newStatus: BattleStatus = 'active';` |
| `src/contexts/BossContext.tsx:552` | Via classe active | `.eq('status', 'active')` |
| `src/contexts/BossContext.tsx:601` | Via classe active | `.filter(b => b.status === 'active')` |
| `src/contexts/BossContext.tsx:614` | Via classe active | `if (!battle \|\| battle.status !== 'active') return null;` |
| `src/contexts/BossContext.tsx:624` | Via classe active | `if (!user \|\| !battle?.id \|\| battle.status !== 'active') return;` |
| `src/contexts/BossContext.tsx:628` | Via classe active | `.eq('id', battle.id).eq('status', 'active').select('id').maybeSingle();` |
| `src/hooks/useMeals.ts:34` | Via classe active | `let active = true;` |
| `src/hooks/useMeals.ts:51` | Via classe active | `if (!active) return;` |
| `src/hooks/useMeals.ts:71` | Via classe active | `if (active) console.error('Erro ao buscar refeições:', error);` |
| `src/hooks/useMeals.ts:73` | Via classe active | `if (active) setIsLoading(false);` |
| `src/hooks/useMeals.ts:78` | Via classe active | `return () => { active = false; };` |
| `src/hooks/useMissionPersistence.ts:30` | Via classe active | `const active = useRef<Attempt \| null>(null);` |
| `src/hooks/useMissionPersistence.ts:38` | Via classe active | `if (!userId \|\| active.current) return;` |
| `src/hooks/useMissionPersistence.ts:59` | Via classe active | `if (active.current !== attempt) return;` |
| `src/hooks/useMissionPersistence.ts:60` | Via classe active | `active.current = null;` |
| `src/hooks/useMissionPersistence.ts:69` | Via classe active | `if (running.current \|\| active.current !== attempt \|\| currentUser.current !== attempt.userId) return;` |
| `src/hooks/useMissionPersistence.ts:78` | Via classe active | `if (active.current !== attempt \|\| currentUser.current !== attempt.userId) return;` |
| `src/hooks/useMissionPersistence.ts:100` | Via classe active | `if (active.current !== attempt \|\| currentUser.current !== attempt.userId) return;` |
| `src/hooks/useMissionPersistence.ts:112` | Via classe active | `if (active.current === attempt) { running.current = false; setSaving(false); }` |
| `src/hooks/useMissionPersistence.ts:118` | Via classe active | `if (active.current) return Promise.resolve(false);` |
| `src/hooks/useMissionPersistence.ts:124` | Via classe active | `active.current = attempt;` |
| `src/hooks/useMissionPersistence.ts:130` | Via classe active | `if (!running.current && active.current) finish(active.current, false);` |
| `src/hooks/useMissionPersistence.ts:132` | Via classe active | `const retry = useCallback(() => { if (active.current) void trySave(active.current); }, [trySave]);` |
| `src/hooks/useMissionPersistence.ts:146` | Via classe active | `const attempt = active.current;` |
| `src/hooks/useMissionPersistence.ts:147` | Via classe active | `if (attempt) { active.current = null; running.current = false; attempt.resolve(false); }` |
| `src/hooks/useSubscriptionStatus.ts:4` | Via classe active | `export type SubscriptionStatus = 'checking' \| 'active' \| 'inactive' \| 'error';` |
| `src/hooks/useSubscriptionStatus.ts:32` | Via classe active | `.eq('status', 'active')` |
| `src/hooks/useSubscriptionStatus.ts:60` | Via classe active | `setStatus('active');` |
| `src/index.css:75` | Variável CSS | `--gradient-primary: linear-gradient(135deg, hsl(var(--accent)), hsl(var(--primary)), hsl(42 100% 65%));` |
| `src/index.css:76` | Variável CSS | `--gradient-dark: linear-gradient(180deg, hsl(0 0% 5%), hsl(0 0% 1%));` |
| `src/index.css:77` | Variável CSS | `--gradient-card: linear-gradient(145deg, hsl(0 0% 9%), hsl(0 0% 5%));` |
| `src/index.css:78` | Variável CSS | `--gradient-border: linear-gradient(135deg, hsl(var(--primary) / 0.5), hsl(var(--accent) / 0.3));` |
| `src/index.css:79` | Variável CSS | `--gradient-lightning: linear-gradient(180deg, hsl(var(--primary) / 0.1) 0%, transparent 50%);` |
| `src/index.css:112` | Variável CSS | `--gradient-primary: linear-gradient(135deg, hsl(0 80% 50%), hsl(15 90% 55%), hsl(0 80% 65%));` |
| `src/index.css:113` | Variável CSS | `--gradient-card: linear-gradient(145deg, hsl(0 20% 11%), hsl(0 25% 7%));` |
| `src/index.css:114` | Variável CSS | `--gradient-border: linear-gradient(135deg, hsl(0 80% 55% / 0.5), hsl(15 90% 55% / 0.3));` |
| `src/index.css:143` | Variável CSS | `--gradient-primary: linear-gradient(135deg, hsl(270 70% 55%), hsl(285 80% 65%), hsl(270 70% 70%));` |
| `src/index.css:144` | Variável CSS | `--gradient-card: linear-gradient(145deg, hsl(270 25% 11%), hsl(270 30% 7%));` |
| `src/index.css:145` | Variável CSS | `--gradient-border: linear-gradient(135deg, hsl(270 70% 60% / 0.5), hsl(285 80% 65% / 0.3));` |
| `src/index.css:174` | Variável CSS | `--gradient-primary: linear-gradient(135deg, hsl(145 70% 40%), hsl(160 80% 50%), hsl(145 70% 55%));` |
| `src/index.css:175` | Variável CSS | `--gradient-card: linear-gradient(145deg, hsl(150 25% 10%), hsl(150 30% 6%));` |
| `src/index.css:176` | Variável CSS | `--gradient-border: linear-gradient(135deg, hsl(145 70% 45% / 0.5), hsl(160 80% 50% / 0.3));` |
| `src/index.css:205` | Variável CSS | `--gradient-primary: linear-gradient(135deg, hsl(220 15% 50%), hsl(220 10% 60%), hsl(220 15% 55%));` |
| `src/index.css:206` | Variável CSS | `--gradient-card: linear-gradient(145deg, hsl(220 10% 10%), hsl(220 12% 7%));` |
| `src/index.css:207` | Variável CSS | `--gradient-border: linear-gradient(135deg, hsl(220 15% 55% / 0.3), hsl(220 10% 65% / 0.2));` |
| `src/index.css:237` | Variável CSS | `--gradient-primary: linear-gradient(135deg, hsl(210 100% 50%), hsl(195 100% 60%), hsl(210 100% 65%));` |
| `src/index.css:238` | Variável CSS | `--gradient-card: linear-gradient(145deg, hsl(220 25% 10%), hsl(220 30% 6%));` |
| `src/index.css:239` | Variável CSS | `--gradient-border: linear-gradient(135deg, hsl(210 100% 55% / 0.5), hsl(195 100% 60% / 0.3));` |
| `src/index.css:273` | Definição / CSS | `radial-gradient(ellipse at top center, hsl(var(--primary) / 0.10) 0%, transparent 55%),` |
| `src/index.css:274` | Definição / CSS | `radial-gradient(ellipse at bottom, hsl(var(--accent) / 0.06) 0%, transparent 55%);` |
| `src/index.css:289` | Definição / CSS | `background: var(--gradient-card);` |
| `src/index.css:299` | Definição / CSS | `background: linear-gradient(135deg, hsl(var(--primary) / 0.3), transparent, hsl(var(--accent) / 0.2)) border-box;` |
| `src/index.css:300` | Definição / CSS | `-webkit-mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);` |
| `src/index.css:301` | Definição / CSS | `mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);` |
| `src/index.css:336` | Definição / CSS | `background: var(--gradient-primary);` |
| `src/index.css:343` | Definição / CSS | `background: linear-gradient(135deg, hsl(var(--primary) / 0.2), hsl(var(--primary) / 0.1));` |
| `src/index.css:353` | Definição / CSS | `background: linear-gradient(180deg, hsl(220 25% 15%), hsl(220 30% 8%));` |
| `src/index.css:370` | Definição / CSS | `background: linear-gradient(180deg, hsl(0 0% 30%), hsl(0 0% 20%));` |
| `src/index.css:374` | Definição / CSS | `background: linear-gradient(180deg, hsl(35 40% 35%), hsl(35 40% 25%));` |
| `src/index.css:379` | Definição / CSS | `background: linear-gradient(180deg, hsl(140 40% 30%), hsl(140 40% 20%));` |
| `src/index.css:383` | Definição / CSS | `background: linear-gradient(180deg, hsl(210 60% 35%), hsl(210 60% 25%));` |
| `src/index.css:388` | Definição / CSS | `background: linear-gradient(180deg, hsl(280 50% 35%), hsl(280 50% 25%));` |
| `src/index.css:393` | Definição / CSS | `background: linear-gradient(180deg, hsl(var(--primary) / 0.6), hsl(var(--primary) / 0.4));` |
| `src/index.css:398` | Definição / CSS | `background: linear-gradient(180deg, hsl(330 70% 35%), hsl(330 70% 25%));` |
| `src/index.css:403` | Definição / CSS | `background: linear-gradient(180deg, hsl(0 70% 40%), hsl(0 70% 30%));` |
| `src/index.css:439` | Definição / CSS | `background: linear-gradient(90deg, hsl(var(--primary) / 0.15), transparent);` |
| `src/index.css:457` | Definição / CSS | `background: var(--gradient-card);` |
| `src/index.css:486` | Definição / CSS | `background: linear-gradient(180deg, hsl(var(--primary) / 0.3), transparent 30%, transparent 70%, hsl(var(--primary) / 0.2));` |
| `src/index.css:510` | Definição / CSS | `background: linear-gradient(180deg, hsl(var(--card)), hsl(var(--background)));` |
| `src/index.css:522` | Definição / CSS | `background: var(--gradient-border);` |
| `src/index.css:523` | Definição / CSS | `-webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);` |
| `src/index.css:524` | Definição / CSS | `mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);` |
| `src/index.css:546` | Definição / CSS | `background: var(--gradient-primary);` |
| `src/index.css:554` | Definição / CSS | `background: var(--gradient-primary);` |
| `src/index.css:590` | Definição / CSS | `background: linear-gradient(90deg, transparent, hsl(var(--primary) / 0.15), transparent);` |
| `src/lib/bossValidation.ts:24` | Via classe active | `if (value === 'idle' \|\| value === 'active' \|\| value === 'won' \|\| value === 'lost') return value;` |
| `src/lib/missionStatus.ts:4` | Via classe active | `export type MissionViewState = 'active' \| 'completed' \| 'failed';` |
| `src/lib/missionStatus.ts:41` | Via classe active | `return 'active';` |
| `src/lib/missionStatus.ts:46` | Via classe active | `(mission.status === 'active' \|\| mission.status === 'in_progress') &&` |
| `src/lib/workoutStorage.ts:298` | Via classe active | `const active = data?.find((row) => isWorkoutLogDetails(row.details) && row.details.day === day);` |
| `src/lib/workoutStorage.ts:299` | Via classe active | `if (!active \|\| !isWorkoutLogDetails(active.details)) return null;` |
| `src/lib/workoutStorage.ts:302` | Via classe active | `id: active.id,` |
| `src/lib/workoutStorage.ts:303` | Via classe active | `status: active.status as WorkoutStatus,` |
| `src/lib/workoutStorage.ts:304` | Via classe active | `created_at: active.created_at,` |
| `src/lib/workoutStorage.ts:305` | Via classe active | `details: active.details,` |
| `src/pages/Achievements.tsx:69` | Via classe fantasy-card | `<div className="fantasy-card border-l-4 border-l-amber-400 p-5">` |
| `src/pages/Achievements.tsx:136` | Via classe fantasy-card | `<div className="fantasy-card p-8 text-center text-sm text-muted-foreground">` |
| `src/pages/Achievements.tsx:199` | Via classe active | `unlocked && 'hover:scale-[1.03] active:scale-95 cursor-pointer',` |
| `src/pages/Achievements.tsx:212` | Uso direto | `background: ˋradial-gradient(circle at 50% 30%, ${meta.colorHex}33 0%, ${meta.colorHex}11 60%, transparent 100%)ˋ,` |
| `src/pages/Achievements.tsx:286` | Via classe fantasy-card | `'relative fantasy-card p-7 max-w-sm w-full text-center border-2',` |
| `src/pages/Achievements.tsx:306` | Uso direto | `background: ˋradial-gradient(circle at 50% 30%, ${meta.colorHex}44, ${meta.colorHex}11 70%, transparent)ˋ,` |
| `src/pages/Agenda.tsx:313` | Uso direto | `className="fixed bottom-24 right-4 md:bottom-8 md:right-8 z-40 w-14 h-14 rounded-full bg-gradient-to-br from-primary to-accent shadow-[0_0_25px_hsl(var(--primary)/0.6)] hover:scale-110 transition-transform flex items-center justify-center text-primary-foreground"` |
| `src/pages/BossDetail.tsx:56` | Via classe active | `const isActive = battle.status === 'active';` |
| `src/pages/BossDetail.tsx:116` | Uso direto | `<h1 className="font-display text-3xl tracking-[0.15em] uppercase bg-gradient-to-r from-amber-300 via-primary to-amber-500 bg-clip-text text-transparent">` |
| `src/pages/BossDetail.tsx:456` | Uso direto | `<DialogTitle className="font-display text-2xl tracking-wider uppercase bg-gradient-to-r from-amber-300 via-primary to-amber-500 bg-clip-text text-transparent text-center">` |
| `src/pages/Bosses.tsx:16` | Via classe active | `type FilterKind = 'all' \| 'active';` |
| `src/pages/Bosses.tsx:39` | Via classe active | `if (filter === 'active') return getBattle(b.id).status === 'active';` |
| `src/pages/Bosses.tsx:66` | Uso direto | `<h1 className="font-display text-3xl tracking-[0.25em] uppercase" style={{ background: 'linear-gradient(180deg, #fcd34d 0%, #f59e0b 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>` |
| `src/pages/Bosses.tsx:146` | Via classe active | `variant={filter === 'active' ? 'default' : 'ghost'}` |
| `src/pages/Bosses.tsx:148` | Via classe active | `onClick={() => setFilter('active')}` |
| `src/pages/Bosses.tsx:151` | Via classe active | `Em Batalha ({Object.values(battles).filter(b => b.status === 'active').length})` |
| `src/pages/Bosses.tsx:161` | Via classe active | `const inBattle = battle.status === 'active';` |
| `src/pages/Dashboard.tsx:168` | Uso direto | `background: 'radial-gradient(circle, hsl(195 100% 50% / 0.18) 0%, transparent 65%)',` |
| `src/pages/InactiveSubscription.tsx:36` | Uso direto | `className="w-full h-14 rounded-xl text-sm sm:text-base tracking-[0.1em] font-bold text-white bg-gradient-to-b from-red-500 via-red-600 to-red-700 hover:from-red-400 hover:to-red-500 shadow-[0_0_20px_rgba(239,68,68,0.4)] border border-red-400/50 justify-center items-center transition-all"` |
| `src/pages/Inventory.tsx:69` | Uso direto | `background: 'linear-gradient(180deg, #fcd34d 0%, #f59e0b 100%)',` |
| `src/pages/Inventory.tsx:125` | Uso direto | `<div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />` |
| `src/pages/Inventory.tsx:127` | Uso direto | `<div className="flex-1 h-px bg-gradient-to-r from-transparent via-border to-transparent" />` |
| `src/pages/Inventory.tsx:142` | Via classe active | `'group rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm p-4 md:p-5 flex flex-col items-center justify-center gap-3 aspect-square transition-all active:scale-95',` |
| `src/pages/Journal.tsx:153` | Uso direto | `<div className="absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-primary to-accent" />` |
| `src/pages/Journal.tsx:196` | Uso direto | `className="rounded-full bg-gradient-to-r from-primary to-accent font-display uppercase tracking-wider"` |
| `src/pages/Journal.tsx:333` | Uso direto | `className="flex-1 rounded-full bg-gradient-to-r from-primary to-accent font-display uppercase tracking-wider"` |
| `src/pages/Journal.tsx:398` | Uso direto | `className="w-full rounded-full bg-gradient-to-r from-primary to-accent font-display uppercase tracking-wider"` |
| `src/pages/Landing.tsx:93` | Uso direto | `<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(245,158,11,0.14),transparent_38%),linear-gradient(180deg,#050505_0%,#080808_100%)]" />` |
| `src/pages/Landing.tsx:132` | Uso direto | `className="inline-flex h-14 items-center justify-center rounded-xl border border-amber-300/70 bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 px-9 text-base font-black uppercase tracking-[0.18em] text-[#1a1208] shadow-[0_0_36px_rgba(245,158,11,0.5)] transition hover:from-amber-200 hover:to-amber-400"` |
| `src/pages/Landing.tsx:197` | Uso direto | `className="mt-8 inline-flex h-14 w-full max-w-sm items-center justify-center rounded-xl border border-amber-300/70 bg-gradient-to-b from-amber-300 via-amber-400 to-amber-500 px-9 text-base font-black uppercase tracking-[0.18em] text-[#1a1208] shadow-[0_0_36px_rgba(245,158,11,0.46)] transition hover:from-amber-200 hover:to-amber-400"` |
| `src/pages/MealDetail.tsx:96` | Uso direto | `className="relative flex h-44 w-full items-center justify-center overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary/25 via-accent/15 to-primary/10 shadow-[0_0_30px_hsl(var(--primary)/0.25)]"` |
| `src/pages/MealDetail.tsx:98` | Uso direto | `<div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_60%,hsl(var(--primary)/0.25),transparent_60%)]" />` |
| `src/pages/MealDetail.tsx:172` | Uso direto | `className="flex w-full items-center justify-center gap-2 rounded-2xl border border-primary/40 bg-gradient-to-r from-primary/15 to-accent/15 py-4 font-display text-sm uppercase tracking-widest text-primary shadow-[0_0_18px_hsl(var(--primary)/0.25)] transition hover:shadow-[0_0_28px_hsl(var(--primary)/0.4)]"` |
| `src/pages/MissionDetail.tsx:26` | Via classe active | `const STATUS_LABELS = { active: 'Ativa', completed: 'Concluída', failed: 'Fracassada' };` |
| `src/pages/Missions.tsx:112` | Uso direto | `background: 'linear-gradient(180deg, #fcd34d 0%, #f59e0b 100%)',` |
| `src/pages/Profile.tsx:78` | Via classe text-gradient-gold | `<span className="text-gradient-gold">Perfil do Personagem</span>` |
| `src/pages/Profile.tsx:112` | Via classe fantasy-card | `<div key={index} className="fantasy-card p-4 text-center">` |
| `src/pages/Profile.tsx:123` | Via classe fantasy-card | `<div key={index} className="fantasy-card p-4 text-center">` |
| `src/pages/Profile.tsx:135` | Via classe fantasy-card | `<div className="fantasy-card p-6">` |
| `src/pages/Ranking.tsx:26` | Uso direto | `<div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-yellow-300/20 to-yellow-600/10 shadow-[0_0_12px_hsl(45_100%_55%/0.4)]">` |
| `src/pages/Ranking.tsx:32` | Uso direto | `<div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-slate-200/20 to-slate-500/10">` |
| `src/pages/Ranking.tsx:38` | Uso direto | `<div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500/20 to-amber-800/10">` |
| `src/pages/Ranking.tsx:66` | Uso direto | `background: 'linear-gradient(180deg, #fcd34d 0%, #f59e0b 100%)',` |
| `src/pages/Ranking.tsx:118` | Via classe active | `const active = p.key === period;` |
| `src/pages/Ranking.tsx:126` | Via classe active | `active` |
| `src/pages/Ranking.tsx:131` | Via classe active | `{active && (` |
| `src/pages/settings/AccountSettings.tsx:34` | Via classe active | `if (subStatus !== 'active' \|\| !user) return;` |
| `src/pages/settings/AccountSettings.tsx:36` | Via classe active | `let active = true;` |
| `src/pages/settings/AccountSettings.tsx:44` | Via classe active | `.eq('status', 'active')` |
| `src/pages/settings/AccountSettings.tsx:47` | Via classe active | `if (active && data) setSubData(data);` |
| `src/pages/settings/AccountSettings.tsx:49` | Via classe active | `if (active) console.error('Erro ao carregar dados da assinatura:', error);` |
| `src/pages/settings/AccountSettings.tsx:53` | Via classe active | `return () => { active = false; };` |
| `src/pages/settings/AccountSettings.tsx:66` | Via classe fantasy-card | `<div className="fantasy-card p-5">` |
| `src/pages/settings/AccountSettings.tsx:75` | Via classe active | `) : subStatus === 'active' && subData ? (` |
| `src/pages/settings/AccountSettings.tsx:96` | Via classe fantasy-card | `<div className="fantasy-card p-5">` |
| `src/pages/settings/AccountSettings.tsx:109` | Via classe fantasy-card | `<button onClick={signOut} className="fantasy-card w-full p-4 flex items-center gap-4 hover:shadow-[0_0_15px_hsl(var(--primary)/0.25)] transition-shadow">` |
| `src/pages/settings/FragmentsSettings.tsx:24` | Via classe fantasy-card | `<div className="fantasy-card p-6 text-center relative overflow-hidden">` |
| `src/pages/settings/FragmentsSettings.tsx:36` | Via classe fantasy-card | `<div className="fantasy-card p-4">` |
| `src/pages/settings/FragmentsSettings.tsx:43` | Via classe fantasy-card | `<div className="fantasy-card p-4">` |
| `src/pages/settings/FragmentsSettings.tsx:52` | Via classe fantasy-card | `<div className="fantasy-card p-5">` |
| `src/pages/settings/GameplaySettings.tsx:47` | Via classe fantasy-card | `<section className="fantasy-card p-5 md:p-6 space-y-3">` |
| `src/pages/settings/GameplaySettings.tsx:68` | Via classe fantasy-card | `<section className="fantasy-card p-5 md:p-6 space-y-3">` |
| `src/pages/settings/GameplaySettings.tsx:89` | Via classe fantasy-card | `<section className="fantasy-card p-5 md:p-6 space-y-4">` |
| `src/pages/settings/IntegrationsSettings.tsx:30` | Via classe fantasy-card | `<div className="fantasy-card p-4 md:p-5 flex flex-col gap-3">` |
| `src/pages/settings/ProfileSettings.tsx:162` | Via classe fantasy-card | `<div className="fantasy-card p-6 flex flex-col items-center gap-4">` |
| `src/pages/settings/ProfileSettings.tsx:189` | Via classe fantasy-card | `<div className="fantasy-card p-5 md:p-6 space-y-4">` |
| `src/pages/settings/SettingsHub.tsx:35` | Uso direto | `background: 'linear-gradient(180deg, #fcd34d 0%, #f59e0b 100%)',` |
| `src/pages/settings/SettingsHub.tsx:50` | Via classe fantasy-card | `<div className="fantasy-card p-5 md:p-6">` |
| `src/pages/settings/StatisticsSettings.tsx:24` | Via classe fantasy-card | `<div className="fantasy-card p-5 space-y-3">` |
| `src/pages/settings/StatisticsSettings.tsx:42` | Via classe active | `const activeMissions = missions.filter(m => m.status === 'active' \|\| m.status === 'in_progress').length;` |
| `src/pages/settings/SupportSettings.tsx:25` | Via classe fantasy-card | `<div className="fantasy-card p-5 flex items-center justify-between">` |
| `src/pages/Shop.tsx:90` | Uso direto | `? 'border-amber-500/50 bg-gradient-to-br from-black to-amber-950/40'` |
| `src/pages/Shop.tsx:91` | Uso direto | `: 'border-amber-500/40 bg-gradient-to-br from-black to-amber-950/30',` |
| `src/pages/Shop.tsx:103` | Uso direto | `imgFrame: 'border-sky-500/40 bg-gradient-to-br from-black to-sky-950/40',` |
| `src/pages/Skills.tsx:154` | Uso direto | `background: 'linear-gradient(180deg, #fcd34d 0%, #f59e0b 100%)',` |
| `src/pages/Skills.tsx:175` | Uso direto | `'radial-gradient(120% 80% at 50% 0%, rgba(245,158,11,0.06) 0%, rgba(5,8,15,0.6) 60%, rgba(5,8,15,0.85) 100%)',` |
| `src/pages/Training.tsx:235` | Uso direto | `'group relative flex w-full items-center justify-between overflow-hidden rounded-2xl border border-primary/20 bg-gradient-to-r from-card to-secondary/30 p-4 text-left transition-all hover:border-primary/50 hover:shadow-[0_0_20px_hsl(var(--primary)/0.25)]',` |
| `src/pages/Training.tsx:238` | Uso direto | `<div className="pointer-events-none absolute inset-y-0 left-0 w-1 bg-gradient-to-b from-primary to-accent shadow-[0_0_10px_hsl(var(--primary)/0.6)]" />` |
| `src/pages/TrainingDay.tsx:422` | Via classe active | `<MuscleIcon id={m.id} active />` |
| `src/pages/TrainingDay.tsx:441` | Uso direto | `className="h-full bg-gradient-to-r from-primary to-accent shadow-[0_0_10px_hsl(var(--primary)/0.7)]"` |
| `src/services/missionPersistence.ts:53` | Via classe active | `progress: Number(row.progress) \|\| 0, status: (row.status \|\| 'active') as MissionStatus,` |
| `src/services/missionPersistence.ts:93` | Via classe active | `if (state === 'active') return row;` |
| `src/services/missionPersistence.ts:143` | Via classe active | `status: 'active', progress: 0, completed_dates: [], created_at: createdAt,` |
| `src/types/game.ts:5` | Via classe active | `export type MissionStatus = 'active' \| 'in_progress' \| 'completed' \| 'failed';` |

## Animação contínua

| Arquivo e linha | Origem | Trecho |
| --- | --- | --- |
| `config/tailwind.config.ts:79` | Via classe rank-sss | `"rank-sss": "hsl(var(--rank-sss))",` |
| `config/tailwind.config.ts:114` | Definição / CSS | `"pulse-glow": "pulse-glow 2s ease-in-out infinite",` |
| `config/tailwind.config.ts:115` | Definição / CSS | `"float": "float 3s ease-in-out infinite",` |
| `config/tailwind.config.ts:116` | Definição / CSS | `"electric-pulse": "electric-pulse 1s ease-in-out infinite",` |
| `src/components/auth/ProtectedRoute.tsx:16` | Uso direto | `<Loader2 className="w-8 h-8 text-amber-500 animate-spin" />` |
| `src/components/auth/SetPassword.tsx:147` | Uso direto | `{loading ? <Loader2 className="w-6 h-6 animate-spin" /> : 'SALVAR E ENTRAR'}` |
| `src/components/bosses/BossQuizDialog.tsx:389` | Uso direto | `<div className="absolute inset-0 rounded-full bg-primary/20 blur-2xl animate-pulse" />` |
| `src/components/bosses/BossQuizDialog.tsx:390` | Uso direto | `<Sparkles className="w-14 h-14 text-primary relative animate-pulse drop-shadow-[0_0_20px_hsl(var(--primary)/0.8)]" />` |
| `src/components/bosses/BossQuizDialog.tsx:392` | Uso direto | `<Loader2 className="w-6 h-6 text-primary animate-spin" />` |
| `src/components/dashboard/CharacterCard.tsx:48` | Uso direto | `<div className="absolute -inset-6 rounded-full border border-primary/10 animate-pulse-glow" />` |
| `src/components/dashboard/CharacterCard.tsx:52` | Uso direto | `<div className="absolute -inset-8 animate-spin" style={{ animationDuration: '20s' }}>` |
| `src/components/dashboard/CharacterCard.tsx:56` | Uso direto | `<div className="absolute -inset-12 animate-spin" style={{ animationDuration: '30s', animationDirection: 'reverse' }}>` |
| `src/components/dashboard/StreakRewardScreen.tsx:149` | Uso direto | `repeat: Infinity,` |
| `src/components/diet/FoodDialog.tsx:195` | Uso direto | `<Loader2 className="mr-1.5 h-3.5 w-3.5 animate-spin" />` |
| `src/components/missions/MissionSaveDialog.tsx:21` | Uso direto | `<Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" /> Confirmando…` |
| `src/components/onboarding/OnboardingWizard.tsx:481` | Uso direto | `<><Loader2 className="w-5 h-5 animate-spin" />Entrando...</>` |
| `src/components/onboarding/OnboardingWizard.tsx:795` | Uso direto | `<Loader2 className="w-14 h-14 text-amber-400 animate-spin" />` |
| `src/components/onboarding/OnboardingWizard.tsx:847` | Uso direto | `{generating ? <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> FORJANDO...</> : <>CRIAR MEU PERSONAGEM <ChevronRight className="w-5 h-5 ml-2" /></>}` |
| `src/components/training/WorkoutResultDialog.tsx:69` | Uso direto | `transition={{ duration: 1.4, delay: 0.1 + i * 0.03, repeat: Infinity, repeatDelay: 1.2 }}` |
| `src/components/ui/HexagonRank.tsx:65` | Uso direto | `glow: 'shadow-[0_0_30px_hsl(0_80%_55%/0.6)] animate-pulse',` |
| `src/contexts/BossContext.tsx:704` | Uso direto | `<Loader2 className="h-6 w-6 animate-spin" aria-hidden="true" /> Confirmando…` |
| `src/index.css:406` | Definição / CSS | `animation: pulse-sss 2s ease-in-out infinite;` |
| `src/index.css:487` | Definição / CSS | `animation: lightning-flicker 4s ease-in-out infinite;` |
| `src/index.css:561` | Definição / CSS | `animation: pulseGlow 2s ease-in-out infinite;` |
| `src/index.css:570` | Definição / CSS | `animation: float 3s ease-in-out infinite;` |
| `src/index.css:591` | Definição / CSS | `animation: shine 3s infinite;` |
| `src/index.css:600` | Definição / CSS | `animation: electric 0.5s ease-in-out infinite alternate;` |
| `src/pages/Index.tsx:72` | Uso direto | `<Loader2 className="h-10 w-10 animate-spin text-amber-500" />` |
| `src/pages/Inventory.tsx:93` | Uso direto | `transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}` |
| `src/pages/Landing.tsx:84` | Uso direto | `return <div role="status" aria-label="Verificando sessão" className="min-h-screen flex items-center justify-center bg-[#0c1830]"><Loader2 className="w-8 h-8 text-amber-500 animate-spin" /></div>;` |
| `src/pages/MealDetail.tsx:27` | Uso direto | `<p className="text-sm text-muted-foreground uppercase tracking-widest font-display animate-pulse">` |
| `src/pages/Profile.tsx:96` | Uso direto | `{compressing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Camera className="w-4 h-4" />}` |
| `src/pages/settings/AccountSettings.tsx:72` | Uso direto | `<p className="text-sm text-muted-foreground animate-pulse">Verificando assinatura...</p>` |
| `src/pages/settings/IntegrationsSettings.tsx:57` | Uso direto | `{googleDisconnecting && <RefreshCw className="w-3.5 h-3.5 mr-1.5 animate-spin" />}` |
| `src/pages/settings/IntegrationsSettings.tsx:69` | Uso direto | `<RefreshCw className="w-3.5 h-3.5 mr-1.5 animate-spin" />` |
| `src/pages/settings/ProfileSettings.tsx:176` | Uso direto | `<><Loader2 className="w-4 h-4 animate-spin" /> Comprimindo...</>` |
| `src/pages/settings/ProfileSettings.tsx:192` | Uso direto | `<Loader2 className="w-6 h-6 animate-spin text-primary mr-2" /> Carregando perfil do banco...` |
| `src/pages/settings/ProfileSettings.tsx:347` | Uso direto | `<Loader2 className="w-4 h-4 animate-spin" /> Salvando...` |

## Blur

| Arquivo e linha | Origem | Trecho |
| --- | --- | --- |
| `src/components/achievements/GlobalAchievementPopup.tsx:97` | Uso direto | `className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"` |
| `src/components/bosses/BossQuizDialog.tsx:389` | Uso direto | `<div className="absolute inset-0 rounded-full bg-primary/20 blur-2xl animate-pulse" />` |
| `src/components/dashboard/CharacterCard.tsx:31` | Uso direto | `<div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[200%] h-40 bg-gradient-to-t from-primary/20 via-primary/5 to-transparent blur-2xl" />` |
| `src/components/dashboard/CharacterCard.tsx:62` | Uso direto | `<div className="absolute inset-0 bg-primary/30 blur-3xl rounded-full scale-125" />` |
| `src/components/dashboard/EnergyCheckin.tsx:162` | Uso direto | `className="absolute inset-0 bg-black/70 backdrop-blur-sm"` |
| `src/components/diet/DietPlanDialog.tsx:70` | Uso direto | `<div className="flex items-center justify-between rounded-2xl border border-border/40 bg-secondary/40 p-3 backdrop-blur-sm">` |
| `src/components/diet/DietPlanDialog.tsx:197` | Uso direto | `<DialogContent className="max-h-[90vh] max-w-md overflow-y-auto border-primary/30 bg-background/80 backdrop-blur-2xl">` |
| `src/components/diet/FoodDialog.tsx:158` | Uso direto | `<DialogContent className="max-h-[90vh] max-w-md overflow-y-auto border-primary/30 bg-background/85 backdrop-blur-2xl">` |
| `src/components/diet/MealDialog.tsx:39` | Uso direto | `<DialogContent className="max-w-md border-primary/30 bg-background/85 backdrop-blur-2xl">` |
| `src/components/ErrorBoundary.tsx:32` | Uso direto | `<div className="max-w-md w-full bg-slate-900/80 border border-red-500/30 p-8 rounded-2xl shadow-2xl flex flex-col items-center text-center backdrop-blur-sm">` |
| `src/components/inventory/ExpenseBreakdown.tsx:28` | Uso direto | `<section className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm p-4 sm:p-5">` |
| `src/components/inventory/ResourceBag.tsx:26` | Uso direto | `const panel = 'rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm';` |
| `src/components/layout/BottomNav.tsx:33` | Uso direto | `<div className="bg-card/95 backdrop-blur-xl border-t border-primary/15 px-0.5 pb-[env(safe-area-inset-bottom)]">` |
| `src/components/layout/Sidebar.tsx:38` | Uso direto | `"bg-gradient-to-b from-card/95 to-background/95 backdrop-blur-md",` |
| `src/components/missions/AreaMissionsView.tsx:155` | Uso direto | `className="shrink-0 w-10 h-10 rounded-xl border border-border/60 bg-card/60 backdrop-blur flex items-center justify-center hover:border-primary/50 transition-colors"` |
| `src/components/missions/AreaMissionsView.tsx:180` | Uso direto | `<section className="rounded-2xl border border-border/60 bg-card/40 backdrop-blur p-4">` |
| `src/components/missions/AreaMissionsView.tsx:270` | Uso direto | `'relative group rounded-2xl border bg-card/50 backdrop-blur p-3 md:p-4 flex items-start gap-3',` |
| `src/components/onboarding/OnboardingWizard.tsx:316` | Uso direto | `<div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-blue-500/10 blur-[140px]" />` |
| `src/components/onboarding/OnboardingWizard.tsx:317` | Uso direto | `<div className="absolute top-10 left-1/2 -translate-x-1/2 w-[80px] h-[80px] rounded-full bg-amber-400/10 blur-[60px]" />` |
| `src/components/onboarding/OnboardingWizard.tsx:788` | Uso direto | `<div className="relative w-full rounded-3xl border border-amber-500/50 bg-black/40 backdrop-blur-sm p-8 shadow-[0_0_40px_rgba(245,158,11,0.18)] flex flex-col items-center">` |
| `src/components/onboarding/OnboardingWizard.tsx:963` | Uso direto | `className="relative rounded-2xl border border-amber-500/50 bg-black/40 backdrop-blur-sm p-6 shadow-[0_0_30px_rgba(245,158,11,0.18)]">` |
| `src/components/training/AddExerciseDialog.tsx:42` | Uso direto | `<div className="flex items-center justify-between rounded-2xl border border-border/40 bg-secondary/40 p-3 backdrop-blur-sm">` |
| `src/components/training/AddExerciseDialog.tsx:105` | Uso direto | `<DialogContent className="max-w-md overflow-hidden border-primary/30 bg-card/90 backdrop-blur-xl">` |
| `src/components/training/MuscleSelectorDialog.tsx:37` | Uso direto | `<DialogOverlay className="bg-background/85 backdrop-blur-sm" />` |
| `src/components/training/MuscleSelectorDialog.tsx:123` | Uso direto | `<div className="absolute inset-x-0 bottom-0 z-10 border-t border-border/40 bg-background/95 px-4 pb-6 pt-4 backdrop-blur-md">` |
| `src/components/training/TrainingPlanDialog.tsx:71` | Uso direto | `<div className="flex items-center justify-between rounded-2xl border border-border/40 bg-secondary/40 p-3 backdrop-blur-sm">` |
| `src/components/training/TrainingPlanDialog.tsx:191` | Uso direto | `<DialogContent className="max-w-md overflow-hidden border-primary/30 bg-card/90 backdrop-blur-xl">` |
| `src/components/training/TrainingPlanDialog.tsx:206` | Uso direto | `<div className="flex items-center justify-between rounded-2xl border border-border/40 bg-secondary/40 p-3 backdrop-blur-sm">` |
| `src/components/training/TrainingPlanDialog.tsx:279` | Uso direto | `<div className="mt-3 flex items-center justify-between rounded-2xl border border-border/40 bg-secondary/40 p-3 backdrop-blur-sm">` |
| `src/components/ui/LevelUpOverlay.tsx:85` | Uso direto | `className="absolute inset-0 bg-background/80 backdrop-blur-sm"` |
| `src/components/ui/LevelUpOverlay.tsx:124` | Uso direto | `className="flex items-center gap-2 px-6 py-2 rounded-full border border-primary/50 bg-primary/10 backdrop-blur-md"` |
| `src/components/ui/LevelUpOverlay.tsx:143` | Uso direto | `className="absolute inset-0 blur-2xl rounded-full scale-150"` |
| `src/components/ui/LevelUpOverlay.tsx:175` | Uso direto | `className="mt-4 flex items-start gap-3 max-w-sm p-4 rounded-2xl border border-primary/30 bg-card/80 backdrop-blur-md"` |
| `src/pages/Achievements.tsx:275` | Uso direto | `className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"` |
| `src/pages/Agenda.tsx:203` | Uso direto | `className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm px-2 py-2"` |
| `src/pages/Agenda.tsx:274` | Uso direto | `<section className="rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm p-4 space-y-4">` |
| `src/pages/BossDetail.tsx:156` | Uso direto | `className="absolute top-2 right-2 z-10 w-9 h-9 rounded-lg border border-red-500/40 bg-black/60 backdrop-blur-sm text-red-400 hover:bg-red-500/20 flex items-center justify-center transition-colors"` |
| `src/pages/Bosses.tsx:194` | Uso direto | `'p-3 rounded-xl border transition-all duration-200 bg-card/60 backdrop-blur-sm',` |
| `src/pages/Dashboard.tsx:134` | Uso direto | `className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-border bg-card/60 backdrop-blur shadow-[0_0_15px_rgba(56,189,248,0.12)]"` |
| `src/pages/Dashboard.tsx:169` | Uso direto | `filter: 'blur(22px)',` |
| `src/pages/Diet.tsx:206` | Uso direto | `className="w-11 h-11 rounded-xl border border-border/60 bg-card/60 flex items-center justify-center text-foreground backdrop-blur transition hover:border-primary/50"` |
| `src/pages/Diet.tsx:235` | Uso direto | `className="relative overflow-hidden rounded-3xl border border-border/60 bg-card/70 p-5 shadow-[0_0_28px_hsl(var(--primary)/0.1)] backdrop-blur-xl md:p-8"` |
| `src/pages/Diet.tsx:237` | Uso direto | `<div className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />` |
| `src/pages/Diet.tsx:289` | Uso direto | `className="flex items-center justify-between rounded-2xl border border-border/60 bg-background/40 px-4 py-3.5 backdrop-blur"` |
| `src/pages/Diet.tsx:325` | Uso direto | `className="flex items-center gap-3 rounded-2xl border border-border/60 bg-background/40 px-4 py-3.5 backdrop-blur"` |
| `src/pages/Diet.tsx:359` | Uso direto | `className="rounded-3xl border border-border/60 bg-card/70 p-5 backdrop-blur-xl md:p-7"` |
| `src/pages/Diet.tsx:393` | Uso direto | `className="flex w-full items-center gap-3 rounded-2xl border border-border/60 bg-background/40 p-3.5 text-left backdrop-blur transition hover:border-primary/50 hover:shadow-[0_0_18px_hsl(var(--primary)/0.25)]"` |
| `src/pages/Inventory.tsx:109` | Uso direto | `'rounded-2xl border bg-card/60 backdrop-blur-sm p-4 flex flex-col items-center text-center gap-2',` |
| `src/pages/Inventory.tsx:142` | Uso direto | `'group rounded-2xl border border-border/60 bg-card/60 backdrop-blur-sm p-4 md:p-5 flex flex-col items-center justify-center gap-3 aspect-square transition-all active:scale-95',` |
| `src/pages/MealDetail.tsx:106` | Uso direto | `<div className="overflow-hidden rounded-2xl border border-border/50 bg-card/60 backdrop-blur">` |
| `src/pages/MealDetail.tsx:124` | Uso direto | `<ul className="divide-y divide-border/50 overflow-hidden rounded-2xl border border-border/50 bg-card/40 backdrop-blur">` |
| `src/pages/Missions.tsx:127` | Uso direto | `<section className="rounded-2xl border border-border/60 bg-card/40 backdrop-blur p-5 md:p-6 space-y-4">` |
| `src/pages/Missions.tsx:176` | Uso direto | `<section className="rounded-2xl border border-border/60 bg-card/40 backdrop-blur p-5 md:p-6 space-y-4">` |
| `src/pages/Profile.tsx:92` | Uso direto | `'absolute bottom-2 right-2 z-20 flex cursor-pointer items-center gap-1.5 rounded-lg border border-primary/40 bg-primary/20 px-3 py-1.5 font-display text-xs text-primary backdrop-blur-sm transition-colors hover:bg-primary/30 md:bottom-4 md:right-4 md:gap-2 md:px-4 md:py-2 md:text-sm',` |
| `src/pages/Resources.tsx:18` | Uso direto | `className="w-11 h-11 rounded-xl border border-border/50 bg-card/60 backdrop-blur-sm flex items-center justify-center hover:bg-card/80 transition-colors"` |
| `src/pages/Shop.tsx:318` | Uso direto | `className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"` |
| `src/pages/Shop.tsx:411` | Uso direto | `className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4"` |

## Drop-shadow / filtro

| Arquivo e linha | Origem | Trecho |
| --- | --- | --- |
| `src/components/achievements/GlobalAchievementPopup.tsx:140` | Uso direto | `filter: ˋdrop-shadow(0 0 10px ${RARITY_META[popup.rarity].colorHex})ˋ,` |
| `src/components/auth/SetPassword.tsx:81` | Uso direto | `className="w-[90px] h-[90px] object-contain drop-shadow-[0_0_25px_rgba(245,158,11,0.7)] rounded-full"` |
| `src/components/bosses/BossQuizDialog.tsx:390` | Uso direto | `<Sparkles className="w-14 h-14 text-primary relative animate-pulse drop-shadow-[0_0_20px_hsl(var(--primary)/0.8)]" />` |
| `src/components/dashboard/AttributeRadar.tsx:52` | Uso direto | `filter: 'drop-shadow(0 0 8px hsl(195 100% 50% / 0.5))',` |
| `src/components/dashboard/SkillsRadar.tsx:116` | Uso direto | `style={{ filter: 'drop-shadow(0 0 8px rgba(34,211,238,0.7))' }}` |
| `src/components/dashboard/SkillsRadar.tsx:128` | Uso direto | `style={{ filter: 'drop-shadow(0 0 6px rgba(34,211,238,0.9))' }}` |
| `src/components/dashboard/SkillsRadar.tsx:152` | Uso direto | `style={{ filter: ˋdrop-shadow(0 0 ${active ? 12 : 8}px ${color}${active ? 'cc' : 'aa'})ˋ, transition: 'all 0.2s' }}` |
| `src/components/dashboard/SkillsRadar.tsx:179` | Uso direto | `style={{ filter: ˋdrop-shadow(0 0 6px ${color}80)ˋ }}` |
| `src/components/dashboard/StreakRewardScreen.tsx:161` | Uso direto | `filter: ˋdrop-shadow(0 0 20px ${tier.glow}) drop-shadow(0 0 40px ${tier.glow}80)ˋ,` |
| `src/components/layout/BottomNav.tsx:47` | Uso direto | `)} style={isActive ? { filter: 'drop-shadow(0 0 6px hsl(var(--primary) / 0.9)) drop-shadow(0 0 12px hsl(var(--primary) / 0.6))' } : undefined} />` |
| `src/components/missions/AreaMissionsView.tsx:167` | Uso direto | `style={{ filter: ˋdrop-shadow(0 0 10px hsl(${cfg.hex} / 0.55))ˋ }}` |
| `src/components/onboarding/OnboardingWizard.tsx:345` | Uso direto | `className="w-[120px] h-[120px] object-contain drop-shadow-[0_0_25px_rgba(245,158,11,0.7)] rounded-full"` |
| `src/components/onboarding/OnboardingWizard.tsx:361` | Uso direto | `<span className="block text-amber-500 text-4xl sm:text-5xl drop-shadow-[0_0_18px_rgba(245,158,11,0.45)]">SUA JORNADA</span>` |
| `src/components/onboarding/OnboardingWizard.tsx:406` | Uso direto | `className="w-[90px] h-[90px] object-contain drop-shadow-[0_0_25px_rgba(245,158,11,0.7)] rounded-full"` |
| `src/components/onboarding/OnboardingWizard.tsx:549` | Uso direto | `className="w-full max-w-[460px] h-auto max-h-[52vh] object-contain drop-shadow-[0_0_40px_rgba(59,130,246,0.35)]"` |
| `src/components/onboarding/OnboardingWizard.tsx:585` | Uso direto | `className="w-full max-w-[460px] h-auto max-h-[52vh] object-contain drop-shadow-[0_0_40px_rgba(59,130,246,0.35)]"` |
| `src/components/onboarding/OnboardingWizard.tsx:975` | Uso direto | `<span className="text-amber-400 text-6xl drop-shadow-[0_0_18px_rgba(245,158,11,0.5)]" style={{ fontFamily: 'Inter, sans-serif', fontWeight: 300 }}>` |
| `src/components/settings/SettingsHeader.tsx:24` | Uso direto | `<Icon className="w-8 h-8 md:w-10 md:h-10 text-primary drop-shadow-[0_0_10px_hsl(var(--primary)/0.6)]" />` |
| `src/components/training/MuscleIcon.tsx:64` | Uso direto | `? 'opacity-100 [filter:drop-shadow(0_0_8px_hsl(140_90%_55%/0.5))]'` |
| `src/components/training/WorkoutResultDialog.tsx:78` | Uso direto | `style={{ color, filter: ˋdrop-shadow(0 0 12px ${color})ˋ }}` |
| `src/index.css:537` | Definição / CSS | `filter: drop-shadow(0 0 6px hsl(var(--primary) / 0.8));` |
| `src/pages/Achievements.tsx:233` | Uso direto | `style={unlocked ? { color: meta.colorHex, filter: ˋdrop-shadow(0 0 6px ${meta.colorHex})ˋ } : undefined}` |
| `src/pages/Achievements.tsx:309` | Uso direto | `<Icon className="w-9 h-9" style={{ color: meta.colorHex, filter: ˋdrop-shadow(0 0 10px ${meta.colorHex})ˋ }} />` |
| `src/pages/BossDetail.tsx:129` | Uso direto | `<Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400 drop-shadow-[0_0_8px_hsl(45_100%_60%/0.6)]" />` |
| `src/pages/Bosses.tsx:65` | Uso direto | `<Skull className="w-6 h-6" style={{ color: '#f59e0b', filter: 'drop-shadow(0 0 10px rgba(245,158,11,0.55))' }} />` |
| `src/pages/Dashboard.tsx:181` | Uso direto | `style={{ filter: 'drop-shadow(0 0 8px rgba(34,211,238,0.75))' }}` |
| `src/pages/InactiveSubscription.tsx:24` | Uso direto | `className="text-2xl sm:text-3xl font-bold text-red-500 mb-4 tracking-wider drop-shadow-[0_0_10px_rgba(239,68,68,0.4)] uppercase"` |
| `src/pages/Inventory.tsx:64` | Uso direto | `style={{ color: '#f59e0b', filter: 'drop-shadow(0 0 10px rgba(245,158,11,0.55))' }}` |
| `src/pages/Inventory.tsx:94` | Uso direto | `className="w-56 h-56 md:w-72 md:h-72 object-contain drop-shadow-[0_0_35px_hsl(280_90%_60%/0.55)]"` |
| `src/pages/Landing.tsx:100` | Uso direto | `className="h-12 w-12 rounded-full object-contain drop-shadow-[0_0_18px_rgba(245,158,11,0.35)]"` |
| `src/pages/MealDetail.tsx:101` | Uso direto | `return <Icon className="h-20 w-20 text-primary/90 drop-shadow-[0_0_20px_hsl(var(--primary)/0.6)]" />;` |
| `src/pages/Missions.tsx:107` | Uso direto | `style={{ color: '#f59e0b', filter: 'drop-shadow(0 0 10px rgba(245,158,11,0.55))' }}` |
| `src/pages/Ranking.tsx:27` | Uso direto | `<Crown className="h-6 w-6 text-yellow-400 drop-shadow-[0_0_6px_rgba(250,204,21,0.7)]" />` |
| `src/pages/Ranking.tsx:33` | Uso direto | `<Medal className="h-6 w-6 text-slate-300 drop-shadow-[0_0_6px_rgba(203,213,225,0.6)]" />` |
| `src/pages/Ranking.tsx:39` | Uso direto | `<Award className="h-6 w-6 text-amber-600 drop-shadow-[0_0_6px_rgba(217,119,6,0.6)]" />` |
| `src/pages/Ranking.tsx:61` | Uso direto | `style={{ color: '#f59e0b', filter: 'drop-shadow(0 0 10px rgba(245,158,11,0.55))' }}` |
| `src/pages/settings/FragmentsSettings.tsx:27` | Uso direto | `<p className="font-display text-5xl text-primary drop-shadow-[0_0_20px_hsl(var(--primary)/0.5)] mt-2">` |
| `src/pages/settings/LegalSettings.tsx:23` | Uso direto | `style={{ filter: 'drop-shadow(0 0 8px hsl(var(--primary) / 0.55))' }}` |
| `src/pages/settings/SettingsHub.tsx:30` | Uso direto | `style={{ color: '#f59e0b', filter: 'drop-shadow(0 0 10px rgba(245,158,11,0.55))' }}` |
| `src/pages/Skills.tsx:149` | Uso direto | `style={{ color: '#f59e0b', filter: 'drop-shadow(0 0 10px rgba(245,158,11,0.55))' }}` |
