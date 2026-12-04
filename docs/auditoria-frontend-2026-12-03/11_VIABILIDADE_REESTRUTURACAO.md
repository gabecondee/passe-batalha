# Viabilidade de reestruturação

Data: 03/12/2026 · Escopo: diretório de trabalho atual, incluindo alterações locais preexistentes.

Evidências `arquivo:linha` referem-se à numeração observada nesta auditoria. **Análise estática não equivale a validação visual ou funcional em produção.** Metodologia, limitações e verificações: [resumo executivo](00_RESUMO_EXECUTIVO.md).

## Respostas baseadas no código

| Pergunta | Resposta |
| --- | --- |
| 1. Centralizar identidade é viável? | Sim. Tokens semânticos, wrappers Radix, MainLayout e componentes de settings já oferecem pontos comuns. É uma conclusão técnica de viabilidade, não implementação definida. |
| 2. Obstáculos? | Cores próprias, duas convenções de tema, estilos inline/SVG, estados funcionais que escolhem classes, páginas públicas/auth separadas, metadados PWA e arte raster. |
| 3. Só Light/Dark é possível? | Sim, mas exige compatibilidade dos seis IDs persistidos, inicialização/fallback, alinhamento do Sonner e contraste dos dois modos em todas as exceções. Hoje não há modo claro implementado. |
| 4. Dependências a considerar? | Radix/shadcn local, Tailwind/CVA/cn, Framer Motion, Recharts/SVG, DayPicker, Embla, Sonner/use-toast; Auth/Game/Boss, eventBus, Supabase, IA, economia e Google Calendar. |
| 5. Maior potencial de reutilização? | Button/Input/Select/Label/Dialog/Popover/Tabs; SettingsHeader/Card; steppers com limites explícitos; shell e estados de erro/loading/empty; contratos de modal. |
| 6. Páginas mais complexas? | Onboarding/Index, TrainingDay, BossDetail/Bosses, Dashboard, Diet, Agenda, Shop, Journal e ProfileSettings; considerar também providers globais com UI. |
| 7. Migração incremental? | Sim: separar inventário/contratos, infraestrutura de tema, primitivas e shell, páginas menos acopladas, depois fluxos complexos. Cada etapa precisa manter compatibilidade funcional e baseline. |
| 8. Maior risco funcional? | Autenticação/onboarding/assinatura, XP/missões/chefões, check-in/fragmentos/resgates/conquistas, treino e agenda derivada, OAuth, uploads/IA, cálculo nutricional e operações de exclusão. |
| 9. Antes da reestruturação? | Obter ambiente isolado com dados sintéticos e contas de teste; capturar baseline visual; esclarecer preview, Ranking period e contratos de modal; registrar lint existente e problema de fontes; decidir alcance das cores de domínio. |
| 10. Decisões ainda abertas? | Semântica dos tokens, IDs/default/persistência e preferência de SO, política de movimento/efeitos, responsabilidades de shell, unificação de feedback, tipografia/arte, acessibilidade, testes visuais e limites entre domínio/apresentação. Nenhuma paleta/biblioteca definitiva escolhida. |

## Sequência possível para planejamento, sem arquitetura definitiva

1. Consolidar critérios de preservação por fluxo a partir do documento 08 e confirmar requisitos ambíguos, sem inventar regras (Ranking period e preview).
2. Estabelecer ambiente descartável sem chaves/dados de produção; obter screenshots dos seis temas e estados representativos, com origem de dados anotada.
3. Deliberar sobre os dois modos, persistência, fallback/migração, Sonner e semântica de cores funcionais. Separar decisões de paleta da decisão de centralização.
4. Inventariar tokens/componentes com exceções aprovadas; começar pelos consumidores de baixo acoplamento e manter interfaces/callbacks.
5. Validar primitivas/shell e páginas simples; só então avançar a onboarding, economia, campanhas, treino e integrações com cenários de erro/retry/concorrência.
6. Comparar comportamento, dados/XP/saldo, navegação, teclado e screenshots contra baseline, além de build/Vitest/lint/TypeScript. Aceitar diferenças só quando intencionais e aprovadas.

## Condições de aceitação a decidir

- Quais elementos de domínio permanecem coloridos independentemente de tema, com equivalente textual/ícone.
- Quais glows/celebrações fazem parte da experiência funcional e como respondem a movimento reduzido.
- Como mapear preferências antigas sem perder seleção em navegadores existentes e como iniciar sem flash.
- Que estados exigem screenshots por viewport, inclusive loading/erro/vazio/modal/upload.
- Como registrar baseline de lint e liberar mudança visual sem ocultar falhas existentes.
- Como manter assets públicos estáveis e evitar interferência do cache/atualização do service worker.

## Limites da conclusão

Viabilidade foi inferida da estrutura e das dependências atuais. Não há estimativa de prazo/custo sem baseline visual e acesso isolado aos fluxos. Não há necessidade demonstrada de reconstruir a arquitetura, trocar biblioteca, alterar regra ou migrar o banco só para a identidade. Nenhuma dessas intervenções está autorizada por esta auditoria.
