# Auditoria dos temas existentes

Data: 03/12/2026 · Escopo: diretório de trabalho atual, incluindo alterações locais preexistentes.

Evidências `arquivo:linha` referem-se à numeração observada nesta auditoria. **Análise estática não equivale a validação visual ou funcional em produção.** Metodologia, limitações e verificações: [resumo executivo](00_RESUMO_EXECUTIVO.md).

## Seis temas atuais, todos escuros

| ID persistido | Nome / subtítulo | CSS | Primary | Accent | Background | Comportamento especial |
| --- | --- | --- | --- | --- | --- | --- |
| hunter | Laranja / Padrão | `src/index.css:9` | 38 95% 55% | 30 100% 60% | 0 0% 3% | Mantém glows/gradientes de tema. |
| azul | Azul / Hunter Neon | `src/index.css:217` | 210 100% 55% | 195 100% 60% | 220 25% 4% | Mantém glows/gradientes de tema. |
| berserker | Vermelho / Berserker | `src/index.css:92` | 0 80% 55% | 15 90% 55% | 0 15% 5% | Mantém glows/gradientes de tema. |
| arcane | Roxo / Arcano | `src/index.css:123` | 270 70% 60% | 285 80% 65% | 270 20% 5% | Mantém glows/gradientes de tema. |
| nature | Verde / Nature | `src/index.css:154` | 145 70% 45% | 160 80% 50% | 150 20% 4% | Mantém glows/gradientes de tema. |
| minimal | Cinza / Minimal | `src/index.css:185` | 220 15% 55% | 220 10% 65% | 220 10% 4% | Desliga variáveis de glow/shadow; esconde lightning-bg::before; não elimina todos os brilhos inline/classes. |

HSL sem wrapper representa o valor bruto da variável CSS, não uma cor nova proposta. Foreground e outras variáveis não redefinidas são herdadas do bloco :root/hunter.

## Seleção, inicialização e persistência

1. `src/contexts/ThemeContext.tsx:82` lê `app_theme` no inicializador de useState. Sem valor, o default é hunter. O cast TypeScript não valida strings em runtime.
2. `src/contexts/ThemeContext.tsx:87` aplica data-theme em html por useEffect, depois da renderização inicial. index.html não tem script antecipado de tema. Possível flash do default é hipótese; não foi observado.
3. setTheme atualiza estado e localStorage; ThemeSelector é o consumidor do contexto. Não há listener de storage ou matchMedia para seguir o SO; preferência é do navegador/origem, sem chave por usuário. Não há tratamento explícito de exceção de localStorage.
4. `.dark` e darkMode class coexistem com data-theme; não há Light Mode no union ThemeId nem no catálogo.
5. Sonner consulta next-themes e usa system se ausente. App fornece o ThemeProvider local e não o de next-themes; tokens podem ser herdados nas classes, mas o modo da biblioteca não está ligado ao catálogo.

## Paleta efetiva completa de variáveis

Cada célula aplica o override do tema sobre hunter/:root; a resolução de var() em gradientes é feita pelo navegador.

| Variável | hunter | azul | berserker | arcane | nature | minimal |
| --- | --- | --- | --- | --- | --- | --- |
| --background | 0 0% 3% | 220 25% 4% | 0 15% 5% | 270 20% 5% | 150 20% 4% | 220 10% 4% |
| --foreground | 40 20% 96% | 40 20% 96% | 40 20% 96% | 40 20% 96% | 40 20% 96% | 40 20% 96% |
| --card | 0 0% 7% | 220 25% 8% | 0 20% 9% | 270 25% 9% | 150 25% 8% | 220 10% 8% |
| --card-foreground | 40 20% 96% | 40 20% 96% | 40 20% 96% | 40 20% 96% | 40 20% 96% | 40 20% 96% |
| --popover | 0 0% 5% | 220 25% 6% | 0 20% 7% | 270 25% 7% | 150 25% 6% | 220 10% 6% |
| --popover-foreground | 40 20% 96% | 40 20% 96% | 40 20% 96% | 40 20% 96% | 40 20% 96% | 40 20% 96% |
| --primary | 38 95% 55% | 210 100% 55% | 0 80% 55% | 270 70% 60% | 145 70% 45% | 220 15% 55% |
| --primary-foreground | 0 0% 5% | 0 0% 100% | 0 0% 100% | 0 0% 100% | 0 0% 100% | 0 0% 100% |
| --secondary | 0 0% 11% | 220 20% 12% | 0 20% 12% | 270 20% 12% | 150 20% 12% | 220 10% 12% |
| --secondary-foreground | 40 20% 96% | 210 10% 95% | 0 10% 95% | 270 10% 95% | 150 10% 95% | 220 5% 90% |
| --muted | 0 0% 13% | 220 15% 14% | 0 15% 15% | 270 15% 16% | 150 15% 14% | 220 8% 14% |
| --muted-foreground | 40 8% 60% | 220 10% 60% | 0 10% 55% | 270 10% 55% | 150 10% 55% | 220 5% 50% |
| --accent | 30 100% 60% | 195 100% 60% | 15 90% 55% | 285 80% 65% | 160 80% 50% | 220 10% 65% |
| --accent-foreground | 0 0% 5% | 0 0% 5% | 0 0% 100% | 0 0% 100% | 0 0% 100% | 0 0% 100% |
| --destructive | 0 75% 55% | 0 75% 55% | 0 75% 55% | 0 75% 55% | 0 75% 55% | 0 75% 55% |
| --destructive-foreground | 40 20% 96% | 40 20% 96% | 40 20% 96% | 40 20% 96% | 40 20% 96% | 40 20% 96% |
| --border | 38 30% 18% | 210 40% 20% | 0 40% 20% | 270 40% 22% | 150 40% 18% | 220 10% 18% |
| --input | 0 0% 11% | 220 20% 12% | 0 20% 12% | 270 20% 12% | 150 20% 12% | 220 10% 12% |
| --ring | 38 95% 55% | 210 100% 55% | 0 80% 55% | 270 70% 60% | 145 70% 45% | 220 15% 55% |
| --radius | 0.75rem | 0.75rem | 0.75rem | 0.75rem | 0.75rem | 0.75rem |
| --physical | 0 75% 55% | 0 75% 55% | 0 75% 55% | 0 75% 55% | 0 75% 55% | 0 75% 55% |
| --mental | 210 90% 60% | 210 90% 60% | 210 90% 60% | 210 90% 60% | 210 90% 60% | 210 90% 60% |
| --spiritual | 280 70% 60% | 280 70% 60% | 280 70% 60% | 280 70% 60% | 280 70% 60% | 280 70% 60% |
| --professional | 38 95% 55% | 38 95% 55% | 38 95% 55% | 38 95% 55% | 38 95% 55% | 38 95% 55% |
| --financial | 140 70% 45% | 140 70% 45% | 140 70% 45% | 140 70% 45% | 140 70% 45% | 140 70% 45% |
| --xp-glow | 38 95% 55% | 210 100% 55% | 0 80% 55% | 270 70% 60% | 145 70% 45% | 220 15% 55% |
| --level-glow | 42 100% 65% | 195 100% 65% | 0 80% 65% | 270 70% 70% | 145 70% 60% | 220 15% 65% |
| --energy | 30 100% 55% | 30 100% 55% | 30 100% 55% | 30 100% 55% | 30 100% 55% | 30 100% 55% |
| --rank-e | 0 0% 40% | 0 0% 40% | 0 0% 40% | 0 0% 40% | 0 0% 40% | 0 0% 40% |
| --rank-d | 35 50% 45% | 35 50% 45% | 35 50% 45% | 35 50% 45% | 35 50% 45% | 35 50% 45% |
| --rank-c | 140 50% 40% | 140 50% 40% | 140 50% 40% | 140 50% 40% | 140 50% 40% | 140 50% 40% |
| --rank-b | 210 70% 50% | 210 70% 50% | 210 70% 50% | 210 70% 50% | 210 70% 50% | 210 70% 50% |
| --rank-a | 280 60% 55% | 280 60% 55% | 280 60% 55% | 280 60% 55% | 280 60% 55% | 280 60% 55% |
| --rank-s | 38 95% 55% | 210 100% 55% | 0 80% 55% | 270 70% 60% | 145 70% 50% | 220 15% 55% |
| --rank-ss | 330 80% 55% | 330 80% 55% | 330 80% 55% | 330 80% 55% | 330 80% 55% | 330 80% 55% |
| --rank-sss | 0 80% 55% | 0 80% 55% | 0 80% 55% | 0 80% 55% | 0 80% 55% | 0 80% 55% |
| --common | 0 0% 60% | 0 0% 60% | 0 0% 60% | 0 0% 60% | 0 0% 60% | 0 0% 60% |
| --uncommon | 140 60% 50% | 140 60% 50% | 140 60% 50% | 140 60% 50% | 140 60% 50% | 140 60% 50% |
| --rare | 210 90% 60% | 210 90% 60% | 210 90% 60% | 210 90% 60% | 210 90% 60% | 210 90% 60% |
| --epic | 280 70% 60% | 280 70% 60% | 280 70% 60% | 280 70% 60% | 280 70% 60% | 280 70% 60% |
| --legendary | 38 95% 55% | 210 100% 55% | 0 80% 55% | 270 70% 60% | 145 70% 50% | 220 15% 55% |
| --glow-primary | 0 0 20px hsl(var(--primary) / 0.55), 0 0 40px hsl(var(--primary) / 0.25) | 0 0 20px hsl(210 100% 55% / 0.6), 0 0 40px hsl(210 100% 55% / 0.3) | 0 0 20px hsl(0 80% 55% / 0.6), 0 0 40px hsl(0 80% 55% / 0.3) | 0 0 20px hsl(270 70% 60% / 0.6), 0 0 40px hsl(270 70% 60% / 0.3) | 0 0 20px hsl(145 70% 45% / 0.6), 0 0 40px hsl(145 70% 45% / 0.3) | none |
| --glow-intense | 0 0 30px hsl(var(--primary) / 0.8), 0 0 60px hsl(var(--primary) / 0.4), 0 0 100px hsl(var(--primary) / 0.2) | 0 0 30px hsl(210 100% 55% / 0.8), 0 0 60px hsl(210 100% 55% / 0.4), 0 0 100px hsl(210 100% 55% / 0.2) | 0 0 30px hsl(0 80% 55% / 0.8), 0 0 60px hsl(0 80% 55% / 0.4), 0 0 100px hsl(0 80% 55% / 0.2) | 0 0 30px hsl(270 70% 60% / 0.8), 0 0 60px hsl(270 70% 60% / 0.4), 0 0 100px hsl(270 70% 60% / 0.2) | 0 0 30px hsl(145 70% 45% / 0.8), 0 0 60px hsl(145 70% 45% / 0.4), 0 0 100px hsl(145 70% 45% / 0.2) | none |
| --gradient-primary | linear-gradient(135deg, hsl(var(--accent)), hsl(var(--primary)), hsl(42 100% 65%)) | linear-gradient(135deg, hsl(210 100% 50%), hsl(195 100% 60%), hsl(210 100% 65%)) | linear-gradient(135deg, hsl(0 80% 50%), hsl(15 90% 55%), hsl(0 80% 65%)) | linear-gradient(135deg, hsl(270 70% 55%), hsl(285 80% 65%), hsl(270 70% 70%)) | linear-gradient(135deg, hsl(145 70% 40%), hsl(160 80% 50%), hsl(145 70% 55%)) | linear-gradient(135deg, hsl(220 15% 50%), hsl(220 10% 60%), hsl(220 15% 55%)) |
| --gradient-dark | linear-gradient(180deg, hsl(0 0% 5%), hsl(0 0% 1%)) | linear-gradient(180deg, hsl(0 0% 5%), hsl(0 0% 1%)) | linear-gradient(180deg, hsl(0 0% 5%), hsl(0 0% 1%)) | linear-gradient(180deg, hsl(0 0% 5%), hsl(0 0% 1%)) | linear-gradient(180deg, hsl(0 0% 5%), hsl(0 0% 1%)) | linear-gradient(180deg, hsl(0 0% 5%), hsl(0 0% 1%)) |
| --gradient-card | linear-gradient(145deg, hsl(0 0% 9%), hsl(0 0% 5%)) | linear-gradient(145deg, hsl(220 25% 10%), hsl(220 30% 6%)) | linear-gradient(145deg, hsl(0 20% 11%), hsl(0 25% 7%)) | linear-gradient(145deg, hsl(270 25% 11%), hsl(270 30% 7%)) | linear-gradient(145deg, hsl(150 25% 10%), hsl(150 30% 6%)) | linear-gradient(145deg, hsl(220 10% 10%), hsl(220 12% 7%)) |
| --gradient-border | linear-gradient(135deg, hsl(var(--primary) / 0.5), hsl(var(--accent) / 0.3)) | linear-gradient(135deg, hsl(210 100% 55% / 0.5), hsl(195 100% 60% / 0.3)) | linear-gradient(135deg, hsl(0 80% 55% / 0.5), hsl(15 90% 55% / 0.3)) | linear-gradient(135deg, hsl(270 70% 60% / 0.5), hsl(285 80% 65% / 0.3)) | linear-gradient(135deg, hsl(145 70% 45% / 0.5), hsl(160 80% 50% / 0.3)) | linear-gradient(135deg, hsl(220 15% 55% / 0.3), hsl(220 10% 65% / 0.2)) |
| --gradient-lightning | linear-gradient(180deg, hsl(var(--primary) / 0.1) 0%, transparent 50%) | linear-gradient(180deg, hsl(var(--primary) / 0.1) 0%, transparent 50%) | linear-gradient(180deg, hsl(var(--primary) / 0.1) 0%, transparent 50%) | linear-gradient(180deg, hsl(var(--primary) / 0.1) 0%, transparent 50%) | linear-gradient(180deg, hsl(var(--primary) / 0.1) 0%, transparent 50%) | linear-gradient(180deg, hsl(var(--primary) / 0.1) 0%, transparent 50%) |
| --shadow-glow | 0 0 20px hsl(var(--primary) / 0.4) | 0 0 20px hsl(210 100% 55% / 0.4) | 0 0 20px hsl(0 80% 55% / 0.4) | 0 0 20px hsl(270 70% 60% / 0.4) | 0 0 20px hsl(145 70% 45% / 0.4) | none |
| --shadow-card | 0 4px 20px hsl(0 0% 0% / 0.7), 0 0 40px hsl(var(--primary) / 0.08) | 0 4px 20px hsl(0 0% 0% / 0.6), 0 0 40px hsl(210 100% 55% / 0.1) | 0 4px 20px hsl(0 0% 0% / 0.6), 0 0 40px hsl(0 80% 55% / 0.1) | 0 4px 20px hsl(0 0% 0% / 0.6), 0 0 40px hsl(270 70% 60% / 0.1) | 0 4px 20px hsl(0 0% 0% / 0.6), 0 0 40px hsl(145 70% 45% / 0.1) | 0 4px 20px hsl(0 0% 0% / 0.4) |
| --shadow-neon | 0 0 10px hsl(var(--primary) / 0.5), 0 0 30px hsl(var(--primary) / 0.25) | 0 0 10px hsl(210 100% 55% / 0.5), 0 0 30px hsl(210 100% 55% / 0.3) | 0 0 10px hsl(0 80% 55% / 0.5), 0 0 30px hsl(0 80% 55% / 0.3) | 0 0 10px hsl(270 70% 60% / 0.5), 0 0 30px hsl(270 70% 60% / 0.3) | 0 0 10px hsl(145 70% 45% / 0.5), 0 0 30px hsl(145 70% 45% / 0.3) | none |
| --glow-enabled | 1 | 1 | 1 | 1 | 1 | 0 |

## Onde os temas aparecem

| Camada | Resultado estático / evidência |
| --- | --- |
| Tipos / constantes | ThemeId union de seis valores e THEMES em src/contexts/ThemeContext.tsx:3 e :15; ThemeDefinition tem primaryHsl/accentHsl/previewColors. |
| UI | ThemeSelector e AppearanceSettings; SettingsHub navega para /settings/appearance. |
| CSS | Seis selectors data-theme e exceção minimal; .dark parcial. |
| Persistência local | Chave app_theme; sem escopo por usuário nem sincronização entre abas. |
| Banco e schemas locais | Busca por theme/appearance/app_theme/ThemeId em supabase e tipos gerados não encontrou coluna/enum/contrato de tema. Há metadados JSON de XP, o que não evidencia persistência de tema. Não implica que o banco remoto seja igual ao repositório. |
| APIs / serviços | Nenhuma chamada de API para salvar app_theme encontrada em src/services, integrações ou hooks. |
| Testes | Não há arquivo ThemeContext.test ou ThemeSelector.test nem teste temático identificado pela busca; testes atuais não demonstram os seis temas. |
| Documentação | docs/audit-report.md relata identidade preto+dourado em contexto histórico; não é contrato atual. README não substitui catálogo real. |
| PWA / navegador | vite.config.ts e index.html têm theme/background color #0f172a, sem ligação com escolha de tema. |
| Assets | Imagens raster e marcas não mudam automaticamente com CSS; public tem URLs estáveis, não autorizar renomeação. |

## Impacto da futura redução para Light/Dark

É viável tecnicamente, mas não apenas deletando quatro opções. Precisará tratar os seis IDs já salvos e valores inválidos; definir default, eventual preferência do sistema e ordem de aplicação inicial; alinhar modo do Sonner; separar cor de domínio (raridade, atributo, status, produto) da aparência; adaptar fundos escuros literais, gráficos, sobreposições e assets; revisar foco/contraste nos dois modos e chrome PWA. Nenhuma migração de banco para tema foi demonstrada necessária pelo código disponível. Estado remoto e preferências fora do repositório permanecem não verificados.

A exceção minimal só desliga efeitos que leem suas variáveis e o raio específico: glow-text, sombras arbitrárias, SVG e Framer Motion podem continuar. --glow-enabled é uma declaração; pesquisar seus consumidores antes de tratá-la como controle universal de animações. Nenhum tema foi removido ou selecionado pela auditoria.
