# 03 · Contratos de backend para o Replit/Manager

## 1. O que existe no código hoje

| Contrato | Uso | Situação no repositório |
|---|---|---|
| `POST {VITE_API_BASE_URL}/api/collaborator/login` | Login profissional | Implementado no frontend; body `{ username, password }`; espera `{ token, professional }` |
| `GET {VITE_API_BASE_URL}/api/collaborator/me` | Revalidar sessão profissional | Bearer token; espera o profissional |
| `GET {VITE_API_BASE_URL}/api/health` | Banner e diagnóstico | Timeout de 5 s; `X-Request-Id`; houve bloqueio CORS na prévia local |
| `GET {VITE_API_BASE_URL}/api/brt` | Heartbeat na página de status | Somente HTTP não comprova login ou CRUD |
| `POST {VITE_API_BASE_URL}/api/vitrine-leads` | Lead dos portões | Contrato descrito em `src/lib/vitrine-gate.ts` |
| `POST {API_BASE}/api/vitrine-contatos` | Candidatura da home | Chamada existe; resposta é ignorada na decisão de sucesso |
| `POST solicitarConvite` | Convite | Server function que grava no backend atual do Lovable |
| `POST consultarConvite` | Status do convite | Server function que consulta o backend atual do Lovable |
| `GET /api/public/health` | Health deste site | Verifica variáveis, banco atual e favicon |

Snapshot anterior dos contratos profissionais: `docs/api-contract/openapi.yaml`. A origem final deve ser o repositório do Manager; divergências precisam ser reconciliadas, não adivinhadas.

## 2. Variáveis e destinos

- `VITE_API_BASE_URL`: variável principal esperada pelo frontend.
- `VITE_API_URL`: fallback legado aceito no login, banner e diagnósticos.
- App profissional após login: `https://workspacepadcom-production.up.railway.app`.
- Entradas públicas do Manager: `https://paxmed.com.br/login` e `/area`.
- O CORS precisa aceitar explicitamente a prévia e o domínio publicado, com métodos e headers necessários (`Content-Type`, `Accept`, `Authorization` quando aplicável e `X-Request-Id`). Não usar `*` com credenciais.

## 3. Contratos propostos — ainda não existem neste repositório

Os nomes abaixo são sugestões para o Replit alinhar com o Manager. Se o Manager já tiver equivalentes, usar os existentes e documentar o mapa.

### Paciente · identidade e acesso

| Sugestão | Dados de entrada | Resultado e cuidados |
|---|---|---|
| `POST /api/patient/auth/start` | `{ identifier }` | Iniciar fluxo sem revelar se CPF/e-mail existe; devolver desafio ou próxima etapa genérica |
| `POST /api/patient/auth/login` | `{ challengeId, method, credential }` | Senha/nascimento nunca em log; nascimento não deve substituir segundo fator em ação sensível |
| `POST /api/patient/register` | Dados de cadastro, método, canal e consentimento versionado | Validar CPF, nascimento ISO, e-mail, telefone e senha no servidor; retornar `challengeId` |
| `POST /api/patient/otp/verify` | `{ challengeId, code }` | Código de 6 dígitos, uso único, expiração e tentativas limitadas |
| `POST /api/patient/otp/resend` | `{ challengeId, channel }` | Invalidar código anterior, aplicar cooldown e limite por usuário/IP/dispositivo |
| `POST /api/patient/recovery/start` | `{ identifier, channel }` | Mensagem sempre neutra, sem confirmar existência de conta |
| `POST /api/patient/password/reset` | `{ resetToken, password, confirmation }` | Token de uso único e curto; mínimo 8, inicial maiúscula, especial e confirmação |
| `GET /api/patient/access-method` | Sessão autenticada | Método atual, versão/data do termo |
| `PUT /api/patient/access-method` | `{ method, challengeId, code, termVersion }` | OTP obrigatório, aceite e auditoria; não permitir troca apenas pelo navegador |

Nunca devolver ou registrar o código OTP, senha ou token de recuperação em logs. O backend deve aplicar as mesmas regras da UI e pode exigir política mais forte sem reduzir o mínimo confirmado.

### Paciente · anamnese

| Sugestão | Finalidade |
|---|---|
| `GET /api/patient/anamnesis` | Buscar definição vigente, respostas, progresso e versão |
| `PUT /api/patient/anamnesis/draft` | Salvar rascunho por versão e usuário autenticado |
| `POST /api/patient/anamnesis/submit` | Finalizar com validação e histórico |

A tela atual não contém perguntas. Não inventar colunas clínicas a partir da capa; importar o modelo real do Manager e preservar versionamento, privacidade e escopo da clínica/paciente.

### Convites e leads

| Sugestão | Finalidade |
|---|---|
| `POST /api/invites` | Criar solicitação e protocolo; consentimento versionado |
| `POST /api/invites/status` | Consultar por protocolo + e-mail, com rate limit |
| `GET /api/admin/invites` | Listar somente com papel admin |
| `PATCH /api/admin/invites/:id` | Alterar etapa com auditoria |
| `POST /api/vitrine-contatos` | Manter ou reconciliar o endpoint atual da home |
| `POST /api/vitrine-leads` | Manter ou reconciliar o endpoint atual dos portões |
| `GET /api/admin/leads` | Listar leads com paginação e filtro no servidor |
| `GET /api/admin/leads/export` | Exportar com autorização e auditoria, sem dados no cliente antes da hora |

Decidir se candidatura e lead de demonstração são entidades diferentes. Se forem, manter finalidade e consentimento separados; se forem a mesma, usar uma tabela com `source` e `tipo`, sem gravação dupla.

## 4. Sessão e segurança

- Preferir cookie `HttpOnly`, `Secure`, `SameSite` adequado quando a arquitetura permitir; o token profissional atual fica em `localStorage`.
- Se continuarem Bearer tokens, documentar expiração de 12h, renovação, revogação e proteção contra XSS; não expor segredos em variáveis `VITE_*`.
- Validar papel no servidor em cada operação administrativa. Seleção de perfil na interface nunca concede papel.
- Rate limit e bloqueio precisam existir no servidor; o lockout local é apenas auxiliar e pode ser apagado.
- Padronizar `{ error, code }` e ecoar `X-Request-Id`. Não incluir dados pessoais em mensagens de log.
- Registrar auditoria de login, recuperação, troca de método, aceite de termo, convite e exportação.
- Confirmar HTTPS/TLS real na hospedagem. Os cartões HIBP, OAuth 2.1 e RLS são afirmações de interface e não foram certificados nesta auditoria.
- O termo de acesso por nascimento precisa de texto final revisado por advogado, versão, data e cópia ao paciente.

## 5. Critério de conclusão de cada integração

1. Contrato confirmado no Manager.
2. Validação server-side e CORS testados na prévia e no domínio publicado.
3. Fluxo real criado, lido, atualizado e encerrado com usuário de teste autorizado.
4. Erros 400/401/403/409/429/500 e rede indisponível verificados.
5. Nenhum aviso de “demonstração” depois que a ação real estiver conectada.
6. Dados antigos reconciliados antes de desligar a origem anterior.
