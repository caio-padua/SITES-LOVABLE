# 02 · Campos e data bind

“Saída atual” é o que o código faz hoje. “Alvo Replit” é proposta de integração, não endpoint já existente.

## A. Home `/` · candidatura

Fonte: `src/routes/index.tsx`, componente `CTA`.

| Campo | Nome/estado | Validação no navegador | Saída atual |
|---|---|---|---|
| Nome completo | `nome` via `FormData` | Obrigatório; 2–120 caracteres | Objeto `payload` |
| E-mail profissional | `email` | Obrigatório; formato simples de e-mail | Objeto `payload` |
| Telefone/WhatsApp | `telefone` | Opcional; vazio vira `null` | Objeto `payload` |
| Nome da clínica | `clinica` | Obrigatório; mínimo 2 | Objeto `payload` |
| Especialidade | `especialidade` | Obrigatório; seleção traduzida | Objeto `payload` |
| Protocolos/mês | `volume_protocolos` | Opcional; `1 a 10`, `11 a 30`, `31 a 80`, `81 a 200`, `Mais de 200`; vazio vira `null` | Objeto `payload` |
| Necessidade/indicação | `necessidade` | Obrigatório; mínimo 5; máximo HTML 2000 | Objeto `payload` |
| Consentimento LGPD | estado `consent` | Precisa estar marcado | Não é enviado como versão/data no payload |
| Origem | constante | Automático | `source: "paxmed-homepage"` somente no envio Railway |

**Saída atual:** em paralelo, `supabase.from("leads").insert(payload)` e `POST {API_BASE}/api/vitrine-contatos`. O fallback de `API_BASE` é `https://workspaceapi-server-production-f5ec.up.railway.app`. Apenas o erro da primeira gravação impede o toast de sucesso; o resultado do `fetch` é ignorado.

**Alvo Replit:** um endpoint e uma origem de verdade; registrar consentimento com versão/data; devolver identificador e `X-Request-Id`; sucesso somente após confirmação durável.

## B. Login profissional `/login`

| Campo | Estado React | Envio/validação | Saída atual |
|---|---|---|---|
| E-mail ou CPF | `email` | Para login: apenas não vazio; enviado como `username` | `POST /api/collaborator/login` |
| Senha | `password` | Sem regra local no login | Mesmo POST, campo `password` |
| Correlation ID | `requestId` | UUID local; servidor pode ecoar | Header `X-Request-Id`; 8 caracteres no toast |
| Sessão | `token`, `professional` | JWT com `exp`; sessão esperada de 12h | `localStorage`: `paxmed.auth.token`, `paxmed.auth.professional` |
| Recuperação | `email` | Aqui sim exige formato de e-mail | `resetPasswordForEmail`, retorno para `/reset-password` |

Resposta de login esperada: `{ token, professional: { id, name, role, category?, isPrimaryDoctor? } }`. `GET /api/collaborator/me` usa `Authorization: Bearer`.

Redirecionamento atual para `https://workspacepadcom-production.up.railway.app`: recepção → `/recepcao`; gerente/admin → `/gerencia`; financeiro → `/financeiro`; enfermagem → `/enfermagem`; médico/doutor/doctor → `/clinico`; demais → `/`.

Lockout local: cinco falhas em cinco minutos → bloqueio de 15 minutos, por usuário, em `paxmed.login.lockout`. É só proteção do navegador; o Manager precisa aplicar limite no servidor.

**Pendência verificada:** `/reset-password` não existe nas rotas deste repositório. Unificar recuperação no Manager antes de divulgar o fluxo.

## C. Convite `/convite`

### Solicitação

| Campo | Nome | Regra Zod |
|---|---|---|
| Nome completo | `nome` | 3–120 |
| E-mail | `email` | E-mail; máximo 255; salvo em minúsculas |
| CRM | `crm` | Somente 3–8 dígitos |
| UF | `uf` | Duas letras; salva em maiúsculas |
| Especialidade | `especialidade` | 2–120 |
| Clínica | `clinica` | Opcional; máximo 160; vazio vira `null` |
| Cidade | `cidade` | 2–120 |
| Mensagem | `mensagem` | Opcional; máximo 1000; vazio vira `null` |
| Consentimento | estado `consent` | Obrigatório na UI; não faz parte do schema gravado |

Saída atual: `solicitarConvite` grava `protocolo`, campos acima e timestamps na tabela `convite_solicitacoes`. Protocolo: `PXM-XXXX-XXXX`, sem caracteres ambíguos.

### Consulta

| Campo | Nome | Saída |
|---|---|---|
| Protocolo | `q.protocolo` | Consulta por protocolo em maiúsculas |
| E-mail | `q.email` | Consulta por e-mail em minúsculas |

Retorno: `found`, `status`, `criadoEm`, `atualizadoEm`. Etapas previstas: `recebida`, `em_analise`, `aprovada`, `lista_espera`, `recusada`.

**Pendência:** não há migração de `convite_solicitacoes` versionada em `supabase/migrations/` neste repositório. Confirmar o schema real antes de migrar; não presumir que a tabela exista ou esteja vazia.

## D. Portões das demonstrações

Componente: `VitrineGate`; tipos `paciente` e `clinica` (colaborador reutiliza `clinica`).

| Campo | Paciente | Clínica/colaborador | Regra e saída |
|---|---:|---:|---|
| Nome | Sim | Sim | 3–120; `nome` |
| CPF | Sim | Sim | Dígitos verificadores; enviado com 11 dígitos |
| CNPJ | Não | Sim | Dígitos verificadores; enviado com 14 dígitos |
| Telefone | Sim | Sim | 10 ou 11 dígitos |
| Consentimento | Sim | Sim | Obrigatório; não há versão/data no payload |
| `website` | Oculto | Oculto | Honeypot; não entra no payload |
| Tempo de preenchimento | Automático | Automático | Menos de 2,5 s é tratado como bot |
| UTMs | Automático | Automático | `utm_source`, `utm_medium`, `utm_campaign`, `utm_content`, `utm_term` |

Payload: `{ tipo, nome, cpf, telefone, cnpj?, source: "paxmed-vitrine", utm? }` para `POST {VITE_API_BASE_URL}/api/vitrine-leads`. Se a variável estiver vazia, não chama rede e informa falta de configuração. HTTP 429 recebe tratamento específico.

Após sucesso: `localStorage["parxis.vitrine.acesso.paciente|clinica"]="ok"`. Isso libera conteúdo somente naquele navegador; **não é sessão nem autorização**.

## E. Admin `/admin`

| Campo/controle | Nome/estado | Saída atual |
|---|---|---|
| E-mail | `email` | Login ou criação de conta no backend atual |
| Senha | `password` | Mínimo HTML de 8 no formulário |
| Modo | `mode: "in" | "up"` | Permite “Primeiro acesso · criar conta” |
| Busca | `q` | Filtra nome, e-mail, clínica, especialidade e necessidade no navegador |
| Leads | `leads` | Leitura de `leads`, ordenada por `created_at` descendente |
| Exportação | dados filtrados | CSV local `parxis-leads-AAAA-MM-DD.csv` |

**Alvo Replit:** remover autoadministração; criar contas somente pelo administrador; papel validado no servidor em toda consulta/exportação; trilha de auditoria.

## F. Portal visual do paciente

### Entrada `/paciente/`

| Campo | Estado | Regra atual | Persistência |
|---|---|---|---|
| CPF ou e-mail | `identificador` | Etapa 1 exige apenas não vazio | Nenhuma |
| Senha | `credencial` quando `metodoAcesso="senha"` | Sucesso fictício se não vazia | Nenhuma |
| Nascimento | `credencial` quando método for nascimento | Máscara `dd/mm/aaaa`; entrada real fixa método `senha` | Nenhuma |

### Primeiro acesso `/paciente/cadastro`

| Campo | Propriedade | Regra visual atual |
|---|---|---|
| Nome completo | `dados.nome` | Apenas preenchido |
| CPF | `dados.cpf` | Máscara de 11 dígitos; não valida dígitos verificadores |
| Nascimento | `dados.nascimento` | Máscara de 8 dígitos |
| E-mail | `dados.email` | Tipo HTML e-mail; submit visual só verifica preenchimento |
| Telefone | `dados.telefone` | Máscara até 11 dígitos |
| Sexo biológico | `dados.sexo` | `feminino` ou `masculino` |
| Senha | `dados.senha` | O submit visual não aplica as regras de senha |
| Confirmar senha | `dados.confirmarSenha` | O submit visual não compara |
| Método | `metodoAcesso` | `senha` ou `nascimento`; nascimento abre termo |
| Canal | `canal` | `email`, `whatsapp` ou `telegram` |
| LGPD | `consentimento` | Obrigatório para sucesso fictício |

O submit apenas verifica se todos os oito valores de `dados` estão preenchidos e se há consentimento. Não chama `/paciente/confirmar` automaticamente.

### Confirmar `/paciente/confirmar`

`codigo`: seis campos numéricos, aceita colagem, Backspace e setas. Sucesso fictício quando `codigo.length === 6`. `canal`: e-mail/WhatsApp/Telegram. Reenvio reinicia 60 segundos, mas não envia nada.

### Nova senha `/paciente/nova-senha`

`senha` e `confirmacao`. Regras reais no navegador: **mínimo 8 caracteres**, primeira letra maiúscula (inclusive acentuada), ao menos um caractere especial e confirmação igual. Não salva.

### Recuperar `/paciente/recuperar`

`identificador` não vazio e `canal`. Mostra mensagem neutra de instruções, mas não envia código.

### Anamnese `/paciente/anamnese`

Props: `nome="Cliente PAXMED"`, `minutos=12`, `progresso=0`, `rascunho=false`. O botão só muda o estado visual para sucesso. Não há perguntas, respostas nem rascunho persistido; o schema deve vir do Manager.

### Meu acesso `/paciente/meu-acesso`

`atual`, `selecionado`, `aceitoEm`, `codigo`, `estado`. Ao mudar de método, pede código; seis dígitos produzem sucesso fictício. Ao escolher nascimento, grava data local formatada no estado. O termo é provisório e não gera aceite jurídico real.

## G. Diagnósticos

- `/login/diag`: campo opcional `username` para consultar lockout; executa `GET /api/health`, lê token/flags localmente.
- `/status`: `autoRefresh` booleano e `intervalSec` de 10, 30, 60 ou 300 segundos; chama health local e `/api/brt`.
- Não enviar credenciais reais para páginas de demonstração ou diagnóstico.
