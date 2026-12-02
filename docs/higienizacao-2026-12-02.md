# Higienização estrutural — 02/12/2026

Escopo: lotes 1 a 4 da auditoria, aprovados pelo proprietário. Alterações locais
anteriores foram preservadas fora dos commits em cópia privada ignorada pelo Git,
com manifesto SHA-256 e patches. Branch: `codex/higienizacao-estrutural`;
referência inicial: `34a64e1`.

## Referência antes das alterações

| Verificação | Resultado |
| --- | --- |
| Build de produção | Passou; saída temporária |
| Vitest | 26 arquivos, 125 testes aprovados |
| ESLint | 63 erros, 27 avisos |
| TypeScript da aplicação | 403 diagnósticos |
| TypeScript da configuração Vite | Sem diagnósticos |
| Análise adicional de declarações não utilizadas | 73 diagnósticos |

O ESLint inicial inclui 19 erros e 8 avisos de `dev-dist`. O build alerta sobre
`@import` de fontes após diretivas Tailwind e chunks grandes. Esses problemas
já existiam. A análise adicional usa `noUnusedLocals` e `noUnusedParameters`
somente na verificação, sem alterar o tsconfig.

## Controle de escopo

`dev-dist` é saída gerada do desenvolvimento PWA; seus arquivos locais serão
preservados e retirados do versionamento. A configuração de ESLint também exclui
diretórios locais terminados em `.local`, usados para recuperação privada.

O README substitui o modelo Lovable. Quatro relatórios anteriores recebem avisos
históricos, mantendo seu conteúdo. Os SQLs, migrations, Edge Functions, assets,
dependências e scripts de recuperação permanecem fora das alterações.

As validações finais e as decisões sobre declarações serão registradas ao
concluir os lotes autorizados. A reconciliação do Supabase exige etapa própria.
