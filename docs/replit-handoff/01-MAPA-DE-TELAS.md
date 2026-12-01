# 01 · Mapa de telas e entradas

## Legenda

- **REAL**: existe chamada de rede ou gravação atual; isso não significa que o fluxo inteiro esteja correto.
- **VISUAL**: somente aparência e estado local; não autentica nem grava.
- **DEMO**: conteúdo de apresentação, não área operacional.
- **INTERNO**: diagnóstico ou administração; não deve virar página pública sem proteção.
- **EXTERNO**: destino fora deste repositório, no Manager ou na PADCON.

## Rotas deste repositório

| Rota | Classe | O que existe hoje | Data bind atual | Recomendação para o Replit |
|---|---|---|---|---|
| `/` | Pública · REAL | Vitrine, acessos, PADCON e formulário de candidatura | Grava em `leads` e chama `POST /api/vitrine-contatos`; dois destinos | Manter a vitrine; escolher o Manager como origem única e tratar falha dos envios |
| `/login` | Entrada · REAL | Login de médico/clínica/colaborador | `POST /api/collaborator/login`, `GET /api/collaborator/me`; recuperação ainda fora do api-server | Manter UI; unificar login, recuperação e sessão no Replit/Manager |
| `/convite` | Entrada · REAL | Solicitação e consulta de convite | Duas server functions; tabela `convite_solicitacoes` | Manter UI; migrar gravação, consulta e gestão de etapas ao Manager |
| `/admin` | INTERNO · REAL | Login/cadastro e listagem/exportação de leads | Autenticação e leitura no backend atual do Lovable | Substituir por administração do Manager; exigir papel admin no servidor |
| `/demonstracao/` | DEMO | Seletor Cliente ou Clínica/Colaborador | Nenhum | Manter como apresentação ou arquivar após decidir a jornada comercial |
| `/demonstracao/clinica` | DEMO · REAL | Portão com nome, CPF, CNPJ, telefone e consentimento; conteúdo estático | `POST /api/vitrine-leads`; liberação local no navegador | Não tratar como login; corrigir hidratação e ligar ao funil do Manager |
| `/demonstracao/colaborador` | DEMO · REAL | Mesmo portão da clínica com outro título; conteúdo quase vazio | Compartilha liberação local da clínica | Candidata a arquivar por duplicação; hoje não há link para ela no seletor |
| `/demonstracao/paciente` | DEMO · REAL | Portão com nome, CPF, telefone e consentimento; conteúdo estático | `POST /api/vitrine-leads`; liberação local | Não confundir com `/paciente`; renomear para apresentação ou arquivar |
| `/paciente/` | VISUAL | Entrada em duas etapas: identificador e senha/nascimento | Apenas `useState`; sucesso fictício | Conectar à autenticação real do Manager ou manter como protótipo interno |
| `/paciente/cadastro` | VISUAL | Primeiro acesso completo e escolha de canal/método | Apenas `useState`; não envia código | Ligar ao cadastro e ao envio real de OTP; validar tudo no servidor |
| `/paciente/confirmar` | VISUAL | Código de seis dígitos, canal e reenvio | Apenas tamanho do código e contador local | Ligar a desafio real, expiração, tentativas e reenvio no Manager |
| `/paciente/nova-senha` | VISUAL | Nova senha e confirmação com regras | Validação local; nenhuma senha é salva | Ligar a token de recuperação de uso único; mínimo de 8 caracteres confirmado |
| `/paciente/recuperar` | VISUAL | CPF/e-mail e canal de recuperação | Apenas `useState` | Ligar à recuperação do Manager com resposta anti-enumeração |
| `/paciente/anamnese` | VISUAL | Capa, progresso e rascunho; **não contém perguntas** | Nome, minutos, progresso e rascunho são props fictícias | Buscar anamnese real; definir perguntas e respostas no Manager antes de criar tabela |
| `/paciente/meu-acesso` | VISUAL | Preferência senha/nascimento, termo e código | Estado local; data de aceite fictícia | Exigir autenticação, OTP, versão do termo e auditoria no Manager |
| `/paciente-demo` | INTERNO · VISUAL | Oito telas × cinco estados, PT/EN e dados fictícios | Nenhum | Mover para ambiente interno/storybook; não usar como fluxo de produção |
| `/status` | INTERNO · REAL | Auto-teste, atualização manual/automática | Home, login, favicon, health local e `/api/brt` | Proteger; alinhar health à origem Replit e não certificar CRUD por HTTP 200 |
| `/releases` | INTERNO | Histórico manual e automático | Lê JSON gerado do Git | Manter interno; regenerar após commits |
| `/login/diag` | INTERNO · REAL | Configuração, health, token local, lockout e flags | `GET /api/health`; leitura do navegador | Proteger e evitar exposição de detalhes em produção |
| `/api/public/health` | API | Health técnico sem tela | Consulta variáveis, banco atual e favicon | Substituir a verificação do banco pela origem de dados escolhida no Manager |

## Entradas externas ligadas à vitrine

| Rótulo atual | Destino | Observação |
|---|---|---|
| Clínica / Colaborador | `https://paxmed.com.br/login` | Entrada profissional oficial no Manager |
| Cliente | `https://paxmed.com.br/area` | Entrada de cliente oficial no Manager |
| Conheça a PADCON Platform® | `https://padcon.replit.app/` | Nova aba; manter |
| Logo PAXMED | `#top` | Navegação interna |
| Conhecer Planos / Solicitar Demonstração | `#contato` | Formulário da própria home |

## Relação que precisa ficar clara

`/demonstracao/paciente` é uma **apresentação comercial protegida por um formulário de lead**. `/paciente/` é um **protótipo de portal**. `https://paxmed.com.br/area` é a **entrada externa oficial**. São três coisas diferentes e não devem compartilhar autenticação por acidente.
