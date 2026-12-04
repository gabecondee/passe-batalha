# Diagnóstico da dívida técnica visual

Data: 03/12/2026 · Escopo: diretório de trabalho atual, incluindo alterações locais preexistentes.

Evidências `arquivo:linha` referem-se à numeração observada nesta auditoria. **Análise estática não equivale a validação visual ou funcional em produção.** Metodologia, limitações e verificações: [resumo executivo](00_RESUMO_EXECUTIVO.md).

## Critério

Crítica: risco demonstrado de perda ampla/indisponibilidade ou bloqueio grave. Alta: alcance estrutural, fluxo essencial ou lacuna acessível relevante. Média: inconsistência/manutenção significativa. Baixa: escopo localizado/legado. Nenhuma ocorrência foi classificada crítica sem evidência de impacto dessa escala. Risco de regressão avalia uma futura alteração, não afirma incidente atual.

| ID | Categoria | Severidade | Abrangência |
| --- | --- | --- | --- |
| DV-01 | Arquitetura de estilização / ausência de padronização | Alta | Páginas, gráficos e overlays |
| DV-02 | Gerenciamento de temas | Alta | Inicialização e usuário do navegador |
| DV-03 | Gerenciamento de temas / dependências | Média | Notificações globais |
| DV-04 | Acessibilidade | Alta | Conquistas, compra e resultado |
| DV-05 | Acessibilidade | Média | Toda aplicação |
| DV-06 | Acessibilidade / identidade visual | Alta | Controles de primary/accent |
| DV-07 | Acessibilidade | Média | Transições e celebrações |
| DV-08 | Código legado / fronteira de ambiente | Alta | Rota de preview e onboarding |
| DV-09 | Acoplamento interface/lógica / manutenibilidade | Alta | Login e onboarding |
| DV-10 | Acoplamento interface/lógica | Alta | Treino e campanhas |
| DV-11 | Duplicação de componentes | Média | Formulários numéricos |
| DV-12 | Código legado / duplicação | Baixa | Sete páginas e Dashboard |
| DV-13 | Responsividade / layouts | Média | Mobile e sobreposições |
| DV-14 | Manutenibilidade / fontes | Média | Tipografia global |
| DV-15 | Código legado / inconsistência funcional | Média | Ranking |
| DV-16 | Manutenibilidade / dependências | Média | Carga inicial de toda SPA |
| DV-17 | Inconsistência visual | Baixa | Instalação/chrome e seletor |
| DV-18 | Acessibilidade / componentes | Alta | Listas e cartões interativos |
| DV-19 | Manutenibilidade / baseline | Média | Verificação do repositório |
| DV-20 | Código legado / ausência de padronização | Baixa | Planejamento e testes |
| DV-21 | Manutenibilidade / CSS candidato | Baixa | Resultado de treino |

## DV-01 — Cores fora dos tokens impedem mudança global completa.

| Campo | Diagnóstico |
| --- | --- |
| Categoria | Arquitetura de estilização / ausência de padronização |
| Evidência | `src/components/dashboard/SkillsRadar.tsx:17`; `src/pages/Shop.tsx:79`; `src/components/dashboard/AttributeRadar.tsx:31` |
| Abrangência | Páginas, gráficos e overlays |
| Impacto | Inconsistência entre telas/temas; amplifica escopo do Light Mode |
| Severidade | Alta |
| Risco de regressão | Alto: preservar significado de status/área |
| Possível direção de tratamento | Inventariar papéis semânticos e separar decoração/cor de domínio antes de migrar. |
| Estado | Documentado; nenhuma correção executada. |

## DV-02 — Seis skins escuras, sem modo claro; localStorage cast sem validação/migração.

| Campo | Diagnóstico |
| --- | --- |
| Categoria | Gerenciamento de temas |
| Evidência | `src/contexts/ThemeContext.tsx:82`; `src/index.css:185` |
| Abrangência | Inicialização e usuário do navegador |
| Impacto | Valores antigos/inválidos, preferência sem escopo por conta |
| Severidade | Alta |
| Risco de regressão | Alto na conversão de IDs e carga inicial |
| Possível direção de tratamento | Definir contrato de IDs, fallback e compatibilidade dos valores persistidos. |
| Estado | Documentado; nenhuma correção executada. |

## DV-03 — Sonner usa next-themes sem provider correspondente.

| Campo | Diagnóstico |
| --- | --- |
| Categoria | Gerenciamento de temas / dependências |
| Evidência | `src/components/ui/sonner.tsx:1`; `src/App.tsx:50` |
| Abrangência | Notificações globais |
| Impacto | Modo externo pode divergir do selecionado; aparência não validada |
| Severidade | Média |
| Risco de regressão | Médio: feedback de operações |
| Possível direção de tratamento | Alinhar a origem do modo do toaster na futura decisão de temas. |
| Estado | Documentado; nenhuma correção executada. |

## DV-04 — Overlays customizados não implementam o contrato acessível de Dialog.

| Campo | Diagnóstico |
| --- | --- |
| Categoria | Acessibilidade |
| Evidência | `src/pages/Achievements.tsx:261`; `src/pages/Shop.tsx:313`; `src/components/training/WorkoutResultDialog.tsx:23` |
| Abrangência | Conquistas, compra e resultado |
| Impacto | Foco, Escape, anúncio e bloqueio do fundo sem garantia |
| Severidade | Alta |
| Risco de regressão | Alto: confirmação/fechamento têm efeitos funcionais |
| Possível direção de tratamento | Adotar contrato de interação acessível mantendo callbacks e locks. |
| Estado | Documentado; nenhuma correção executada. |

## DV-05 — Documento lang=en para UI majoritariamente portuguesa.

| Campo | Diagnóstico |
| --- | --- |
| Categoria | Acessibilidade |
| Evidência | `index.html:2` |
| Abrangência | Toda aplicação |
| Impacto | Leitura/pronúncia assistiva incoerentes |
| Severidade | Média |
| Risco de regressão | Baixo |
| Possível direção de tratamento | Definir idioma real e revisar textos de fallback/primitivas. |
| Estado | Documentado; nenhuma correção executada. |

## DV-06 — Pares de tokens com contraste insuficiente para texto normal em alguns temas.

| Campo | Diagnóstico |
| --- | --- |
| Categoria | Acessibilidade / identidade visual |
| Evidência | `src/index.css:154`; cálculo no documento 09 |
| Abrangência | Controles de primary/accent |
| Impacto | Risco de legibilidade; renderização por verificar |
| Severidade | Alta |
| Risco de regressão | Médio |
| Possível direção de tratamento | Validar contraste efetivo em estados, transparências e tamanhos. |
| Estado | Documentado; nenhuma correção executada. |

## DV-07 — Ausência de tratamento explícito de movimento reduzido.

| Campo | Diagnóstico |
| --- | --- |
| Categoria | Acessibilidade |
| Evidência | `src/components/ui/LevelUpOverlay.tsx:1`; `src/components/dashboard/StreakRewardScreen.tsx:1`; src/index.css |
| Abrangência | Transições e celebrações |
| Impacto | Movimento/loops não adaptados à preferência do usuário |
| Severidade | Média |
| Risco de regressão | Médio: callbacks ligados ao fluxo |
| Possível direção de tratamento | Definir redução mantendo confirmação e conclusão do fluxo. |
| Estado | Documentado; nenhuma correção executada. |

## DV-08 — Prévia dev-only registrada publicamente e reutiliza wizard com efeitos.

| Campo | Diagnóstico |
| --- | --- |
| Categoria | Código legado / fronteira de ambiente |
| Evidência | `src/App.tsx:69`; `src/pages/OnboardingPreview.tsx:4`; `src/components/onboarding/OnboardingWizard.tsx:156` |
| Abrangência | Rota de preview e onboarding |
| Impacto | Comentário não corresponde ao isolamento; risco de gravar com sessão existente |
| Severidade | Alta |
| Risco de regressão | Alto: perfil/atributos/avatar |
| Possível direção de tratamento | Definir finalidade e isolamento da prévia; não exercitar com conta real. |
| Estado | Documentado; nenhuma correção executada. |

## DV-09 — Wizard concentra 1359 linhas, auth, assinatura, geração, upload e gravações.

| Campo | Diagnóstico |
| --- | --- |
| Categoria | Acoplamento interface/lógica / manutenibilidade |
| Evidência | `src/components/onboarding/OnboardingWizard.tsx:68` |
| Abrangência | Login e onboarding |
| Impacto | Mudança estrutural pode alterar estados e persistência |
| Severidade | Alta |
| Risco de regressão | Alto |
| Possível direção de tratamento | Estabelecer contratos/testes de comportamento antes de decompor apresentação. |
| Estado | Documentado; nenhuma correção executada. |

## DV-10 — TrainingDay e BossDetail concentram execução, histórico, estados e mutações.

| Campo | Diagnóstico |
| --- | --- |
| Categoria | Acoplamento interface/lógica |
| Evidência | `src/pages/TrainingDay.tsx:37`; `src/pages/BossDetail.tsx:28` |
| Abrangência | Treino e campanhas |
| Impacto | Repetição/perda de ação, histórico ou recompensa ao remontar |
| Severidade | Alta |
| Risco de regressão | Alto |
| Possível direção de tratamento | Mapear máquina de estados e usar cenários de concorrência/retry na migração. |
| Estado | Documentado; nenhuma correção executada. |

## DV-11 — Steppers e dados de perfil repetidos, com limites diferentes.

| Campo | Diagnóstico |
| --- | --- |
| Categoria | Duplicação de componentes |
| Evidência | `src/components/diet/DietPlanDialog.tsx:56`; `src/components/training/TrainingPlanDialog.tsx:66`; `src/components/training/AddExerciseDialog.tsx:21` |
| Abrangência | Formulários numéricos |
| Impacto | Manutenção visual repetida; unificação apressada altera regras |
| Severidade | Média |
| Risco de regressão | Médio/alto |
| Possível direção de tratamento | Padronizar API visual com min/max/step explícitos por consumidor. |
| Estado | Documentado; nenhuma correção executada. |

## DV-12 — Transição de página extra e overlay de nível desativado no Dashboard.

| Campo | Diagnóstico |
| --- | --- |
| Categoria | Código legado / duplicação |
| Evidência | `src/components/layout/MainLayout.tsx:25`; `src/components/layout/PageTransition.tsx:10`; `src/pages/Dashboard.tsx:517` |
| Abrangência | Sete páginas e Dashboard |
| Impacto | Camadas redundantes e dificuldade para prever animações |
| Severidade | Baixa |
| Risco de regressão | Médio |
| Possível direção de tratamento | Confirmar intenção e remover redundância só em etapa autorizada. |
| Estado | Documentado; nenhuma correção executada. |

## DV-13 — Breakpoints/width/vh e z-index sem contrato único; barra e portais dividem z-50.

| Campo | Diagnóstico |
| --- | --- |
| Categoria | Responsividade / layouts |
| Evidência | `src/components/layout/BottomNav.tsx:29`; `src/components/ui/dialog.tsx:22`; `src/components/ui/LevelUpOverlay.tsx:72` |
| Abrangência | Mobile e sobreposições |
| Impacto | Risco de clipping, foco oculto e disputa entre overlays |
| Severidade | Média |
| Risco de regressão | Médio |
| Possível direção de tratamento | Testar viewport/zoom/safe-area e definir hierarquia de camadas. |
| Estado | Documentado; nenhuma correção executada. |

## DV-14 — @import Google Fonts após @tailwind gera aviso real no build.

| Campo | Diagnóstico |
| --- | --- |
| Categoria | Manutenibilidade / fontes |
| Evidência | `src/index.css:5` |
| Abrangência | Tipografia global |
| Impacto | Fontes solicitadas podem não compor o baseline esperado |
| Severidade | Média |
| Risco de regressão | Baixo |
| Possível direção de tratamento | Verificar rede/computed font antes de decidir carregamento. |
| Estado | Documentado; nenhuma correção executada. |

## DV-15 — Botões de período do Ranking não filtram os dados.

| Campo | Diagnóstico |
| --- | --- |
| Categoria | Código legado / inconsistência funcional |
| Evidência | `src/pages/Ranking.tsx:20`; `src/pages/Ranking.tsx:117`; `src/pages/Ranking.tsx:166` |
| Abrangência | Ranking |
| Impacto | Controle aparenta alterar período, mas lista permanece global |
| Severidade | Média |
| Risco de regressão | Médio: reestruturação não deve inventar regra temporal |
| Possível direção de tratamento | Decidir significado e obter requisito antes de implementar filtro. |
| Estado | Documentado; nenhuma correção executada. |

## DV-16 — Bundle principal grande e imports estáticos de todas as páginas.

| Campo | Diagnóstico |
| --- | --- |
| Categoria | Manutenibilidade / dependências |
| Evidência | `src/App.tsx:13`; build: index JS 1807,41 kB |
| Abrangência | Carga inicial de toda SPA |
| Impacto | Aviso >500 kB e custo de parse/download |
| Severidade | Média |
| Risco de regressão | Médio |
| Possível direção de tratamento | Avaliar fronteiras de carregamento após medir sem alterar fluxo/estados. |
| Estado | Documentado; nenhuma correção executada. |

## DV-17 — Cores do navegador/PWA e paletas de preview independentes do tema.

| Campo | Diagnóstico |
| --- | --- |
| Categoria | Inconsistência visual |
| Evidência | `vite.config.ts:67`; `index.html:6`; `src/contexts/ThemeContext.tsx:32` |
| Abrangência | Instalação/chrome e seletor |
| Impacto | Prévia azul não coincide com fundo CSS; chrome fixo |
| Severidade | Baixa |
| Risco de regressão | Baixo/médio: cache PWA |
| Possível direção de tratamento | Incluir manifesto/metatags/arte no alcance da futura identidade. |
| Estado | Documentado; nenhuma correção executada. |

## DV-18 — Cards com onClick em div sem equivalente de teclado uniforme.

| Campo | Diagnóstico |
| --- | --- |
| Categoria | Acessibilidade / componentes |
| Evidência | `src/pages/MealDetail.tsx:130`; `src/pages/Shop.tsx:123` |
| Abrangência | Listas e cartões interativos |
| Impacto | Acesso por teclado incompleto; evitar inferir pelos botões aninhados |
| Severidade | Alta |
| Risco de regressão | Médio: propagação e navegação |
| Possível direção de tratamento | Definir semântica de link/botão e preservar stopPropagation. |
| Estado | Documentado; nenhuma correção executada. |

## DV-19 — Lint não está limpo: dois any em Edge Functions e 11 warnings de exports/refresh.

| Campo | Diagnóstico |
| --- | --- |
| Categoria | Manutenibilidade / baseline |
| Evidência | supabase/functions/generate-boss/index.ts:518; supabase/functions/stripe-webhook/index.ts:100; saída npm run lint |
| Abrangência | Verificação do repositório |
| Impacto | Baseline impede declarar lint aprovado; não causado por documentos |
| Severidade | Média |
| Risco de regressão | Baixo para auditoria; manter visível |
| Possível direção de tratamento | Registrar baseline e tratar em trabalho autorizado separado. |
| Estado | Documentado; nenhuma correção executada. |

## DV-20 — Documentação histórica contém descrições superadas; comentários de preview também divergem da execução.

| Campo | Diagnóstico |
| --- | --- |
| Categoria | Código legado / ausência de padronização |
| Evidência | `docs/audit-report.md:3`; `src/pages/OnboardingPreview.tsx:4` |
| Abrangência | Planejamento e testes |
| Impacto | Usar histórico como especificação pode reintroduzir comportamento antigo |
| Severidade | Baixa |
| Risco de regressão | Médio |
| Possível direção de tratamento | Ancorar plano em evidências atuais e manter pendências em documento existente. |
| Estado | Documentado; nenhuma correção executada. |

## DV-21 — WorkoutResultDialog concatena 55/22/66 à string hsl para sombras/borda.

| Campo | Diagnóstico |
| --- | --- |
| Categoria | Manutenibilidade / CSS candidato |
| Evidência | `src/components/training/WorkoutResultDialog.tsx:21`; `src/components/training/WorkoutResultDialog.tsx:42` |
| Abrangência | Resultado de treino |
| Impacto | Construção suspeita de cor; aceitação/renderização não verificada |
| Severidade | Baixa |
| Risco de regressão | Baixo |
| Possível direção de tratamento | Verificar CSS computado; não apresentar efeito como visualmente confirmado. |
| Estado | Documentado; nenhuma correção executada. |

## Dependências possivelmente desnecessárias

next-themes só tem import direto em ui/sonner; é candidato a simplificação se o contrato do toaster for unificado. TooltipProvider existe globalmente, mas TooltipTrigger/Content não têm consumidores encontrados; não prova que o pacote inteiro é removível. Lovable-tagger só atua no modo development. Não foi realizada análise de bundle por export ou proposta de remoção; zero import em src para dependência de tooling não significa desuso. Bibliotecas de gráfico/animação têm consumidores ativos e não são classificadas desnecessárias por preferência estética.
