# Missões: confirmação de gravação e status

## Problemas encontrados

- Iniciar, concluir e atualizar progresso alteravam apenas o estado local, sem persistir essas ações no Supabase.
- O encerramento automático também alterava apenas o estado local. A interface considerava toda missão vencida como fracassada, mesmo quando a regra de aproveitamento mínimo de 70% indicava conclusão.
- Dois contadores passavam `isMissionActive` diretamente para `filter`; o índice do array era recebido como o parâmetro de data, afetando a contagem de vagas.
- A ação diária gravava um histórico obtido anteriormente e não conferia a linha devolvida pelo banco. Uma sessão concorrente podia sobrescrever registros.

## Fluxo atual

`GameContext` delega as operações a `useMissionPersistence`, que apresenta `MissionSaveDialog` enquanto `missionPersistence` consulta e grava os dados.

1. O app consulta a missão atual do usuário antes de alterar seu estado.
2. A gravação usa os valores lidos como condição para evitar sobrescrever mudanças concorrentes. Havendo conflito, consulta novamente e tenta até três vezes.
3. Só atualiza a missão na tela e confirma sucesso depois de receber a linha salva. Nenhuma linha afetada não é tratada como sucesso.
4. Durante a gravação, cliques repetidos ficam bloqueados. Após 20 segundos sem confirmação, a solicitação é abortada e aparece a opção de tentar novamente.
5. A tentativa novamente consulta se a ação daquele dia já existe. A criação reutiliza o mesmo UUID durante a tentativa pendente, evitando criar outra missão após uma resposta perdida.
6. A lista é atualizada ao retornar ao app, recuperar a conexão e a cada minuto. Respostas antigas e de uma conta anterior são descartadas.

Abortar uma solicitação não prova que o servidor deixou de gravá-la. Por isso a mensagem informa falta de confirmação e a nova tentativa consulta o registro antes de escrever novamente.

## Regra de conclusão

Concluir a ação diária registra aquela data e recalcula o progresso da campanha. A missão permanece aberta até seu prazo, salvo conclusão manual pelas rotas que já a permitem. Ao encerrar o prazo, aproveitamento de pelo menos 70% das datas previstas resulta em `completed`; abaixo disso, em `failed`.

Datas duplicadas, fora do período ou fora da frequência não contam duas vezes nem elevam o aproveitamento. Valores legados no formato `YYYY-MM-DD` são interpretados como datas locais, sem deslocamento por conversão automática de UTC.

Missões concluídas, fracassadas ou vencidas não ocupam vagas ativas. Estados terminais já gravados não são reclassificados automaticamente: uma correção histórica depende de conferir o registro afetado.

## Compatibilidade e limites

Esta alteração usa a tabela `missions` e as permissões existentes. Não exige nova migration, não muda o relógio para o servidor e não altera o fuso adotado pelo app. Prazo e dia da ação continuam dependendo do relógio local, conforme a decisão anterior sobre horários.

O XP mantém o fluxo existente de atualização separada em `profiles`; não faz parte de uma transação com a missão. Uma resposta perdida depois da gravação da missão ou uma falha na atualização do perfil ainda pode exigir conferir o XP. A confirmação apresentada garante a leitura da missão salva, não a confirmação transacional do XP. Uma ação diária já registrada não concede XP novamente na tentativa de confirmação.

As condições de concorrência protegem as gravações deste fluxo. Não há trigger nova impedindo um cliente antigo ou outro escritor de sobrescrever a linha.

Os testes cobrem confirmação pendente, falha de rede, timeout, nova tentativa, resposta perdida, concorrência, troca de conta, liberação de vaga e aproveitamento no encerramento. Não executam alterações no banco de produção.

## Página da missão

A lista por área abre `/missions/:id`. A página usa a missão já carregada pelo
`GameContext` e o fluxo existente para concluir a ação diária com ou sem
checklist. O link de volta reabre a lista da área.

Os testes automatizados cobrem a navegação, a abertura direta, a conclusão e o
retorno à área com dados simulados. Fica pendente a conferência em uma sessão
autenticada no celular e no desktop.

O calendário da página usa as datas concluídas, a frequência e o prazo da
missão. Apenas dias programados que já passaram podem aparecer como não
cumpridos. A ação confirmada atualiza o dia no calendário. A navegação por mês
e a classificação dos dias são cobertas por testes com dados simulados.

Na Home, tocar em uma missão com etapas abre o checklist no próprio cartão.
A confirmação do último check registra a ação do dia. Se todas as etapas já
estiverem marcadas e a ação continuar pendente, **Registrar ação de hoje**
permite recuperar a conclusão. Missões sem etapas exibem **Concluir** no
cartão. A página de detalhes continua acessível no menu **Missões**.

A Home permite ordenar as missões pendentes arrastando a alça ou usando os
botões de subir e descer. A ordem fica salva no Supabase por conta e é
sincronizada entre dispositivos; missões ausentes no dia mantêm sua posição.
Gravações concorrentes usam a última ordem confirmada. A migration
`20261208221430_mission_daily_order.sql` precisa ser validada e adotada antes
do cliente correspondente; não foi aplicada em produção nesta tarefa.
O arraste por toque e a apresentação visual ainda precisam ser conferidos em
uma sessão autenticada no celular e no desktop.

Os filtros da Home combinam horário, dificuldade e área, sem alterar missões.
As seleções vivem somente durante a visita e são limpas na mudança de data
local. A ordenação é acessível no modo Reordenar e fica desativada enquanto
existirem filtros ativos. O contador mostra resultados e total quando filtrado.
Ficam pendentes a conferência visual e de teclado no navegador e o arraste por
toque em celular autenticado; testes simulados não comprovam esses fluxos.
