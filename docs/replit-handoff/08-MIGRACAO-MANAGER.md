# Migração para o Manager — 08/12/2026

## Implementado no PAXMED

- Contato da home envia exclusivamente `POST https://paxmed.com.br/api/vitrine-contatos`, com os campos existentes, `source: paxmed-homepage` e `consentimento: true` após aceite. HTTP 2xx e JSON `ok: true` determinam a confirmação; falha mantém o formulário preenchido. Sem gravação em `leads` ou fallback Railway.
- `/convite` envia exclusivamente `POST /api/vitrine-convites` no mesmo domínio. Manager gera o protocolo; a vitrine não o inventa. Consulta usa `POST /api/vitrine-convites/status` com protocolo e e-mail juntos. Falha de serviço não aparece como solicitação inexistente.
- `/admin` mantém a página de entrada, sem criar contas, autenticar ou listar dados locais. Os botões abrem `/vitrine-contatos` e `/convites-paxmed` no Manager. A autorização e as funções de gestão/exportação pertencem ao Manager.
- Excluídas as funções locais de persistência de convites. Tabelas e dados antigos não foram excluídos. Recuperação profissional em `/login` é fluxo distinto desta migração e continua pendente de reconciliação; não afirmar que toda dependência histórica de auth foi eliminada.

## Verificação

- Contratos consultados no GitHub `caio-padua/Protocolo-Manager`, arquivos `vitrine-contatos.ts` e `vitrine-convites.ts`; nenhuma alteração no outro projeto.
- 15 testes de integração lógica aprovados. Navegador verifica contato recusado/aceito, protocolo recebido e consulta, com escritas interceptadas. Nenhum registro de produção criado nos testes.
- Consulta real somente leitura, por identidade inexistente, retorna HTTP 200 e `found:false`. Preflights permitem tanto `https://paxmed.lovable.app` quanto a prévia atual. `http://localhost:8080` é rejeitado pelo Manager; a tela apresenta falha corretamente.
- Botão de contatos chega a `https://paxmed.com.br/login?returnTo=%2Fvitrine-contatos`. Isso confirma a entrada protegida, não uma sessão de administrador ou a listagem autenticada.
- Não foi confirmada entrega de novo registro com leitura autenticada no painel; é necessário teste autorizado no Manager. Nenhuma notificação por e-mail foi adicionada. O contrato de convite consultado afirma que aprovação não envia mensagem automaticamente.

## Registros históricos — ação necessária no Manager

Contagem somente leitura no armazenamento antigo: **2 `leads` e 2 `convite_solicitacoes`**. Não exportados para o repositório, anexos ou serviços externos, nem apagados.

O Manager deve disponibilizar uma importação autenticada e idempotente, depois receber a exportação por canal autorizado:

1. Mapear contatos para `vitrine_contatos`, preservar data original e verificar duplicidade por identidade/conteúdo. O antigo envio duplo pode já ter gerado cópia no Manager.
2. Mapear convites para `vitrine_convites`, preservando protocolo, status, datas e dados. Não usar o POST público: ele geraria outro protocolo e perderia o histórico.
3. Conferir os quatro registros individualmente no painel autenticado e documentar a reconciliação antes de qualquer remoção na origem.
4. Realizar um envio novo por cada formulário com conta/dados de teste autorizados, ler pelo painel e remover apenas esses registros de teste por identificador.

Esta entrega muda a origem dos novos fluxos; **não declara concluída a transferência dos quatro registros históricos**.