# 06 · Verificação do pacote

## Escopo executado

- 19 rotas de interface abertas na prévia local; todas responderam HTTP 200.
- 22 cenários capturados: estado inicial de cada rota, formulário da home, etapa 2 do paciente e conteúdo liberado dos três portões.
- 248 controles renderizados exportados em `inventario-renderizado.csv`.
- Capturas visuais revisadas em folhas de contato; não foram encontradas imagens quebradas ou páginas vazias nas rotas inventariadas.
- Nenhum formulário foi enviado e nenhuma gravação foi realizada.
- O changelog foi regenerado pelo script do projeto a partir do Git: 79 agrupamentos de versões.

## Problemas observados na navegação

- `/login` e `/login/diag`: o navegador bloqueou a chamada ao health do Railway por CORS na prévia local.
- `/demonstracao/clinica`, `/demonstracao/colaborador` e `/demonstracao/paciente`: erro de hidratação causado pela diferença entre HTML do servidor e liberação lida no navegador.
- Esses resultados estão em `dados/erros-renderizacao.json`; as chamadas fetch/XHR capturadas estão em `dados/rede-observada.json`.

## Limites

- Não foram usados usuários, senhas ou tokens reais.
- O painel admin foi conferido somente na tela de entrada, sem acessar leads.
- Os destinos externos do Manager não foram autenticados nesta rodada.
- Não se confirmou a existência física da tabela `convite_solicitacoes`; apenas se constatou que sua migração não está versionada neste repositório.
- Não se testou entrega de e-mail, WhatsApp ou Telegram.
- Não se validaram HIBP, OAuth, TLS, RLS, conformidade jurídica, validade de assinaturas ou segurança do Manager.
- As capturas mostram o estado visual inicial, não todos os 40 estados da demonstração; `/paciente-demo` permite revisar oito telas × cinco estados.

## Mapa visual e compilação

- `MAPA-VISUAL.html`: 19 cartões, 24 imagens, nenhuma imagem quebrada, nenhum link local ausente e nenhum erro de JavaScript.
- Filtro de telas testado; leitura em 390 px sem overflow horizontal.
- Build da prévia conferido em `/tmp/observability/build-errors.log`: **build OK** às 17:36:45 UTC de 01/12/2026.
- Manifesto JSON e histórico JSON lidos com sucesso; CSV contém 248 registros.
- Nenhuma publicação foi solicitada ou realizada.
