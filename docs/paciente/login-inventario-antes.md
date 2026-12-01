# Inventário do login profissional — antes da separação do paciente

Data: 01/12/2026. Versão inicial: `de403ce` (`Usa símbolo completo do R no logotipo vivo do cabeçalho`). Fonte inspecionada: `src/routes/login.tsx` (951 linhas).

Este inventário é o contrato visual e funcional da reorganização. A única remoção de interface autorizada é o par de abas “Clínica / Colaborador” e “Cliente”, com o respectivo parâmetro de perfil. Nenhuma autenticação será criada ou alterada nas telas novas do paciente.

## 1. Estrutura, imagens e componentes

| Item | Situação anterior |
|---|---|
| Cena | Fundo atelier em duas artes: `login-stamp-refined-desktop.png` e `login-stamp-refined-mobile.png`, com carimbo “Dr. Pádua · CRM 000.000”; véus de leitura existentes. |
| Cabeçalho | `PaxmedStaticLogo` com símbolo completo e wordmark dourado; logotipo leva a `/`; link “Voltar ao site” / “Back to site”; `LangSwitcher` EN/PT. |
| Sessão existente | Botão “Encerrar sessão” / “Sign out” aparece apenas quando há token local; mostra o nome no título do botão. |
| Saúde do serviço | `ApiHealthBanner`, com verificação periódica do api-server. |
| Narrativa desktop | Painel “Acesso reservado · PAXMED”, título, texto de apoio e quatro linhas de confiança; oculto abaixo de `lg`. |
| Cartão principal | `parxis-login-card`, wordmark PAXMED renderizado, título “Entrar”, divisor dourado, campos e botão principal. |
| Cartões de segurança | `CertificationsPanel` com quatro cartões clicáveis, resumo no foco/toque, detalhe completo e botão Fechar. |
| Rodapé legal | “Sessão protegida · HIBP · TLS 1.3 · OAuth 2.1” / “Protected session · HIBP · TLS 1.3 · OAuth 2.1”. |
| Rodapé da plataforma | `EntryPlatformFooter`, arte `padcon-login-muted.png`, textos “Desenvolvido sob a Plataforma”, “PADCON® Platform” e “Advanced Systems Architecture”. |
| Google | Existe somente uma função SVG `GoogleIcon` sem uso. Não há botão Google visível nesta versão; portanto não será recriado. |
| Convite | Não há cartão ou botão de convite. A palavra aparece apenas na orientação do erro 401 sobre contas criadas por indicação. |

## 2. Textos visíveis PT / EN

| Chave | Português | Inglês |
|---|---|---|
| eyebrow | Acesso reservado | Reserved access |
| brand | PAXMED | PAXMED |
| headline | Entre no motor clínico. | Enter the clinical engine. |
| lead | Acesso privado para médicos, clínicas e colaboradores. Conexão criptografada, contas criadas pelo administrador e proteção contra tentativas repetidas. | Private access for physicians, clinics and collaborators. Encrypted connection, administrator-created accounts and protection against repeated attempts. |
| tabIn | Entrar | Sign in |
| email | E-mail ou CPF | Email or CPF |
| password | Senha | Password |
| submitIn | Acessar PAXMED | Enter PAXMED |
| forgot | Esqueci minha senha | I forgot my password |
| loading | Aguarde… | Please wait… |
| success | Sessão iniciada. Redirecionando para o motor clínico… | Session started. Redirecting to the clinical engine… |
| resetSent | Enviamos um link seguro para o email informado. | We sent a secure link to that email. |
| emailRequired | Informe o email para redefinir a senha. | Enter the email to reset the password. |
| footerLegal | Sessão protegida · HIBP · TLS 1.3 · OAuth 2.1 | Protected session · HIBP · TLS 1.3 · OAuth 2.1 |
| back | Voltar ao site | Back to site |
| logout | Encerrar sessão | Sign out |
| loggedOut | Sessão encerrada com segurança. | You have been signed out safely. |
| sessionExpired | Sua sessão expirou. Entre novamente para continuar. | Your session has expired. Please sign in again. |
| sessionExpiredReason | Por segurança, o acesso de colaborador vale por 12 horas — depois disso pedimos uma nova autenticação. | For your security, collaborator sessions last 12 hours — after that we require a fresh sign-in. |
| sessionExpiredAction | Ir para o login | Go to sign in |
| invalidCredentials | Credenciais não reconhecidas | Credentials not recognized |
| invalidCredentialsReason | O usuário ou a senha não conferem. Confira maiúsculas, minúsculas e o layout do teclado e tente novamente. Se o problema persistir, fale com o administrador do seu Círculo — as contas PAXMED são criadas por indicação. | The username or password does not match. Check letter case and keyboard layout, then try again. If it persists, contact your Circle administrator — PAXMED accounts are created by invitation. |
| invalidCredentialsRetry | Tentar novamente | Try again |
| invalidCredentialsContact | Falar com o administrador | Contact administrator |
| campo vazio | Informe o e-mail ou CPF. | Enter your email or CPF. |
| demonstração | Modo demonstração | Demo mode |
| demonstração detalhe | A conexão com o sistema ainda não foi configurada. Nenhum dado foi enviado. | The system connection is not configured yet. No data was sent. |
| demonstração no cartão | Modo demonstração — conexão com o sistema ainda não configurada. | Demo mode — system connection not configured. |
| placeholder profissional | voce@clinica.com.br | voce@clinica.com.br |
| placeholder senha | •••••••••••• | •••••••••••• |
| mostrar senha | Ver | Show |
| ocultar senha | Ocultar | Hide |
| confiança 1 | Contas criadas pelo administrador · sem cadastro público | Accounts created by the administrator · no public sign-up |
| confiança 2 | Senhas verificadas contra HIBP (bilhões de vazamentos) | Passwords screened against HIBP (billions of breaches) |
| confiança 3 | TLS 1.3 · sessões efêmeras · rotação automática | TLS 1.3 · ephemeral sessions · auto-rotation |
| confiança 4 | Conformidade LGPD · dados clínicos isolados por RLS | LGPD-compliant · clinical data isolated by row-level security |

## 3. Cartões “Credenciais de segurança” — conteúdo integral

Textos comuns: “Credenciais de segurança” / “Security credentials”; “Certificação e proteção” / “Certification & protection”; “Toque em cada selo para entender o que ele representa.” / “Tap each badge to see what it represents.”; “Fechar” / “Close”. Ajuda de teclado para leitor de tela: “Use Tab para navegar, ← → para percorrer os selos, Enter para abrir, Esc para fechar.” / “Use Tab to navigate, ← → to move between badges, Enter to open, Esc to close.”

### OAuth 2.1
- Título PT/EN: “OAuth 2.1 · Sign in with Google”.
- Resumo PT: “Autenticação delegada de mais alto nível — sem senha em trânsito.”
- Resumo EN: “Highest-assurance delegated authentication — no password in transit.”
- Detalhe PT: “O acesso pode ser feito pelo protocolo OAuth 2.1 com Sign in with Google, o padrão de mais alto nível disponível hoje. A PAXMED nunca recebe sua senha do Google — apenas um token efêmero, assinado, com escopo mínimo e rotação automática. PKCE obrigatório em todos os fluxos.”
- Detalhe EN: “Access is delegated via OAuth 2.1 with Sign in with Google — today's highest-assurance standard. PAXMED never receives your Google password, only a signed ephemeral token with minimum scope and automatic rotation. PKCE is enforced on every flow.”

### HIBP
- Título PT: “HIBP · verificação de vazamentos”. EN: “HIBP · breach screening”.
- Resumo PT: “Senhas cruzadas contra bilhões de credenciais vazadas globalmente.”
- Resumo EN: “Passwords cross-checked against billions of leaked credentials worldwide.”
- Detalhe PT: “Toda senha cadastrada é conferida contra o corpus HIBP (Have I Been Pwned) — um banco mundial de bilhões de credenciais expostas em vazamentos. Se sua senha aparecer em qualquer incidente conhecido, a PAXMED bloqueia o cadastro antes que o risco chegue à sua clínica. A verificação é feita com hashing parcial (k-anonymity): sua senha nunca sai do dispositivo em texto claro.”
- Detalhe EN: “Every submitted password is checked against the HIBP (Have I Been Pwned) corpus — a global database of billions of credentials exposed in breaches. If your password appears in any known incident, PAXMED blocks the registration before the risk touches your clinic. The check uses k-anonymity partial hashing: your password never leaves your device in clear text.”

### TLS 1.3
- Título PT: “TLS 1.3 · canal cifrado moderno”. EN: “TLS 1.3 · modern encrypted channel”.
- Resumo PT: “Toda a comunicação viaja em canal cifrado de última geração.”
- Resumo EN: “All traffic travels in a modern end-to-end encrypted channel.”
- Detalhe PT: “Todo o tráfego entre o seu navegador e o motor clínico PAXMED viaja sobre TLS 1.3 — a geração mais atual do protocolo, com handshake reduzido, forward secrecy obrigatório e ciphers legados desativados. Isso impede que redes intermediárias, provedores ou terceiros consigam ler ou alterar as requisições em trânsito.”
- Detalhe EN: “All traffic between your browser and the PAXMED clinical engine flows over TLS 1.3 — the most current generation of the protocol, with reduced handshake, mandatory forward secrecy and legacy ciphers disabled. This prevents intermediary networks, providers or third parties from reading or tampering with requests in transit.”

### LGPD · RLS
- Título PT: “LGPD · isolamento por Row-Level Security”. EN: “LGPD · Row-Level Security isolation”.
- Resumo PT: “Dados clínicos isolados por linha — cada clínica só enxerga o que é seu.”
- Resumo EN: “Clinical data isolated at the row level — each clinic sees only its own.”
- Detalhe PT: “A PAXMED opera em conformidade com a LGPD e usa Row-Level Security (RLS) no banco de dados: cada registro clínico carrega o vínculo da clínica proprietária, e o motor bloqueia no núcleo qualquer leitura fora desse escopo. Nenhum médico, operador ou administrador cruza dados de clínicas diferentes — o isolamento é técnico, não apenas contratual.”
- Detalhe EN: “PAXMED is LGPD-compliant and uses Row-Level Security (RLS) at the database layer: every clinical record carries its owning clinic, and the engine blocks any read outside that scope at the core. No physician, operator or administrator can cross data between clinics — the isolation is technical, not merely contractual.”

**Ressalva de publicação:** os textos são preservados como exigido, mas HIBP, RLS e TLS 1.3 não foram certificados no Manager nesta tarefa. A nota interna do pacote informa que HIBP e RLS não foram encontrados pelo Dr. Replit e que TLS 1.3 depende da hospedagem. Isso não será apresentado como verificação concluída.

## 4. Ações e comportamento

- Logotipo e “Voltar ao site” navegam para `/`.
- EN/PT troca todos os textos existentes.
- Abas de perfil alteram `?perfil=medico|cliente` e o placeholder do identificador — **remoção autorizada nesta reorganização**.
- Campo usuário e senha controlados; mostrar/ocultar senha; envio por formulário.
- “Esqueci minha senha” exige e-mail válido e chama a recuperação atual; lógica preservada, sem equipará-la ao Manager.
- Botão principal mantém autenticação `POST /api/collaborator/login`, token e redirecionamento por papel; nenhuma alteração.
- Logout limpa a sessão atual, encerra sessão remanescente e mantém o retorno com aviso.
- Cartões de segurança: clique/Enter abre e fecha detalhe; foco e mouse mostram resumo; setas percorrem; Home/End; Esc fecha; botão Fechar.
- Ações dos avisos: tentar novamente limpa senha e foca usuário; falar com administrador leva a `/#contato`; aviso de sessão expirada leva ao campo de acesso.

## 5. Estados existentes

1. Normal, com campos vazios/preenchidos e senha visível/oculta.
2. Carregando: botão “Aguarde…” / “Please wait…” e envio bloqueado.
3. Modo demonstração quando a URL do api-server não está configurada; nenhuma chamada é feita.
4. Campo identificador vazio; e-mail inválido para recuperação.
5. Sucesso do login: sessão persistida e redirecionamento por papel.
6. Sessão local existente: botão de logout e validação `/api/collaborator/me`.
7. Sessão expirada: aviso de 12 segundos, motivo e ação para nova entrada.
8. Logout manual: aviso de sessão encerrada.
9. Erro 401: orientação completa, requestId curto, tentar novamente e contato.
10. Erro 400 e bloqueio local após tentativas; mensagens com tempo restante.
11. Demais erros HTTP, rede, resposta não JSON ou payload inesperado.
12. Recuperação de senha: sucesso ou erro do serviço atual.
13. Degradação do serviço: banner de saúde.
14. Cartão de certificação fechado/aberto, resumo por foco/mouse e navegação por teclado.

## 6. Metadados

Título “PAXMED · Acesso Clínico Reservado”; descrição e Open Graph de acesso privado; `og:type=website`; `twitter:card=summary_large_image`; `robots=noindex, nofollow`.

## 7. Antes × Depois

| Item | Situação |
|---|---|
| Fundo, véus e carimbo CRM 000.000 | Mantido; as mesmas artes são passadas ao componente neutro. |
| Logotipo estático e wordmark renderizado | Mantido; sem o motor do raio. |
| EN/PT e todos os textos | Mantido; centralizados em `paciente.textos.ts`. |
| Voltar ao site e logotipo para início | Mantido na rota, usando TanStack Router. |
| Banner de saúde | Mantido e passado por props. |
| Sessão existente e Encerrar sessão | Mantido, inclusive nome e comportamento. |
| Narrativa desktop e quatro linhas de confiança | Mantido integralmente. |
| Cartão Entrar, campos, mostrar/ocultar e Acessar PAXMED | Mantido; senha visível é estado interno neutro. |
| Esqueci minha senha | Mantido na rota original; nenhuma lógica alterada. |
| Autenticação, requestId, erros, sessão de 12 horas, lockout e redirecionamento | Mantido integralmente em `src/routes/login.tsx`. |
| Modo demonstração sem URL do api-server | Mantido. |
| Quatro cartões de segurança, resumos, detalhes e Fechar | Movidos para `CartoesSegurancaPaxmed.tsx`, sem encurtar textos; reutilizáveis pelo paciente. |
| Navegação dos cartões por teclado | Mantida: Tab, setas, Home/End, Enter e Esc. |
| Faixa “Sessão protegida…” | Mantida. |
| Rodapé PADCON | Mantido e passado por props. |
| Abas Clínica / Colaborador e Cliente | Removido, única exclusão de interface autorizada pelo item 11.3. |
| Parâmetro `?perfil=` | Removido por ser o suporte necessário das abas removidas. |
| Google visível | Não existia antes; não foi removido nem adicionado. O SVG morto foi eliminado na extração, sem efeito visual. |
| Cartão de convite | Não existia antes; nada foi removido. |
| Metadados do login | Mantidos. |

Verificação da etapa: prévia em 896×638 e 390×844; zero abas; PT/EN; abertura e fechamento do detalhe OAuth; quatro cartões presentes; sem overflow horizontal e sem erros de página.
