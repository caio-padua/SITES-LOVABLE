export type Idioma = "pt" | "en";
export type TextoBilingue = { pt: string; en: string };
export type EstadoVisual = "normal" | "erro" | "carregando" | "sucesso" | "bloqueado";
export type MetodoAcesso = "senha" | "nascimento";
export type CanalCodigo = "email" | "whatsapp" | "telegram";

export const texto = (valor: TextoBilingue, idioma: Idioma) => valor[idioma];

export const segurancaTextos = {
  eyebrow: { pt: "Credenciais de segurança", en: "Security credentials" },
  title: { pt: "Certificação e proteção", en: "Certification & protection" },
  hint: { pt: "Toque em cada selo para entender o que ele representa.", en: "Tap each badge to see what it represents." },
  close: { pt: "Fechar", en: "Close" },
  keyboard: {
    pt: "Use Tab para navegar, ← → para percorrer os selos, Enter para abrir, Esc para fechar.",
    en: "Use Tab to navigate, ← → to move between badges, Enter to open, Esc to close.",
  },
  cartoes: [
    {
      id: "oauth",
      code: "OAuth 2.1",
      title: { pt: "OAuth 2.1 · Sign in with Google", en: "OAuth 2.1 · Sign in with Google" },
      summary: {
        pt: "Autenticação delegada de mais alto nível — sem senha em trânsito.",
        en: "Highest-assurance delegated authentication — no password in transit.",
      },
      detail: {
        pt: "O acesso pode ser feito pelo protocolo OAuth 2.1 com Sign in with Google, o padrão de mais alto nível disponível hoje. A PAXMED nunca recebe sua senha do Google — apenas um token efêmero, assinado, com escopo mínimo e rotação automática. PKCE obrigatório em todos os fluxos.",
        en: "Access is delegated via OAuth 2.1 with Sign in with Google — today's highest-assurance standard. PAXMED never receives your Google password, only a signed ephemeral token with minimum scope and automatic rotation. PKCE is enforced on every flow.",
      },
    },
    {
      id: "hibp",
      code: "HIBP",
      title: { pt: "HIBP · verificação de vazamentos", en: "HIBP · breach screening" },
      summary: {
        pt: "Senhas cruzadas contra bilhões de credenciais vazadas globalmente.",
        en: "Passwords cross-checked against billions of leaked credentials worldwide.",
      },
      detail: {
        pt: "Toda senha cadastrada é conferida contra o corpus HIBP (Have I Been Pwned) — um banco mundial de bilhões de credenciais expostas em vazamentos. Se sua senha aparecer em qualquer incidente conhecido, a PAXMED bloqueia o cadastro antes que o risco chegue à sua clínica. A verificação é feita com hashing parcial (k-anonymity): sua senha nunca sai do dispositivo em texto claro.",
        en: "Every submitted password is checked against the HIBP (Have I Been Pwned) corpus — a global database of billions of credentials exposed in breaches. If your password appears in any known incident, PAXMED blocks the registration before the risk touches your clinic. The check uses k-anonymity partial hashing: your password never leaves your device in clear text.",
      },
    },
    {
      id: "tls",
      code: "TLS 1.3",
      title: { pt: "TLS 1.3 · canal cifrado moderno", en: "TLS 1.3 · modern encrypted channel" },
      summary: {
        pt: "Toda a comunicação viaja em canal cifrado de última geração.",
        en: "All traffic travels in a modern end-to-end encrypted channel.",
      },
      detail: {
        pt: "Todo o tráfego entre o seu navegador e o motor clínico PAXMED viaja sobre TLS 1.3 — a geração mais atual do protocolo, com handshake reduzido, forward secrecy obrigatório e ciphers legados desativados. Isso impede que redes intermediárias, provedores ou terceiros consigam ler ou alterar as requisições em trânsito.",
        en: "All traffic between your browser and the PAXMED clinical engine flows over TLS 1.3 — the most current generation of the protocol, with reduced handshake, mandatory forward secrecy and legacy ciphers disabled. This prevents intermediary networks, providers or third parties from reading or tampering with requests in transit.",
      },
    },
    {
      id: "lgpd",
      code: "LGPD · RLS",
      title: { pt: "LGPD · isolamento por Row-Level Security", en: "LGPD · Row-Level Security isolation" },
      summary: {
        pt: "Dados clínicos isolados por linha — cada clínica só enxerga o que é seu.",
        en: "Clinical data isolated at the row level — each clinic sees only its own.",
      },
      detail: {
        pt: "A PAXMED opera em conformidade com a LGPD e usa Row-Level Security (RLS) no banco de dados: cada registro clínico carrega o vínculo da clínica proprietária, e o motor bloqueia no núcleo qualquer leitura fora desse escopo. Nenhum médico, operador ou administrador cruza dados de clínicas diferentes — o isolamento é técnico, não apenas contratual.",
        en: "PAXMED is LGPD-compliant and uses Row-Level Security (RLS) at the database layer: every clinical record carries its owning clinic, and the engine blocks any read outside that scope at the core. No physician, operator or administrator can cross data between clinics — the isolation is technical, not merely contractual.",
      },
    },
  ],
} as const;

export const profissionalTextos = {
  eyebrow: { pt: "Acesso reservado", en: "Reserved access" },
  brand: { pt: "PAXMED", en: "PAXMED" },
  headline: { pt: "Entre no motor clínico.", en: "Enter the clinical engine." },
  lead: {
    pt: "Acesso privado para médicos, clínicas e colaboradores. Conexão criptografada, contas criadas pelo administrador e proteção contra tentativas repetidas.",
    en: "Private access for physicians, clinics and collaborators. Encrypted connection, administrator-created accounts and protection against repeated attempts.",
  },
  tabIn: { pt: "Entrar", en: "Sign in" },
  email: { pt: "E-mail ou CPF", en: "Email or CPF" },
  password: { pt: "Senha", en: "Password" },
  submitIn: { pt: "Acessar PAXMED", en: "Enter PAXMED" },
  forgot: { pt: "Esqueci minha senha", en: "I forgot my password" },
  loading: { pt: "Aguarde…", en: "Please wait…" },
  success: {
    pt: "Sessão iniciada. Redirecionando para o motor clínico…",
    en: "Session started. Redirecting to the clinical engine…",
  },
  resetSent: {
    pt: "Enviamos um link seguro para o email informado.",
    en: "We sent a secure link to that email.",
  },
  emailRequired: {
    pt: "Informe o email para redefinir a senha.",
    en: "Enter the email to reset the password.",
  },
  footerLegal: { pt: "Sessão protegida · HIBP · TLS 1.3 · OAuth 2.1", en: "Protected session · HIBP · TLS 1.3 · OAuth 2.1" },
  back: { pt: "Voltar ao site", en: "Back to site" },
  logout: { pt: "Encerrar sessão", en: "Sign out" },
  loggedOut: {
    pt: "Sessão encerrada com segurança.",
    en: "You have been signed out safely.",
  },
  sessionExpired: {
    pt: "Sua sessão expirou. Entre novamente para continuar.",
    en: "Your session has expired. Please sign in again.",
  },
  sessionExpiredReason: {
    pt: "Por segurança, o acesso de colaborador vale por 12 horas — depois disso pedimos uma nova autenticação.",
    en: "For your security, collaborator sessions last 12 hours — after that we require a fresh sign-in.",
  },
  sessionExpiredAction: {
    pt: "Ir para o login",
    en: "Go to sign in",
  },
  invalidCredentials: {
    pt: "Credenciais não reconhecidas",
    en: "Credentials not recognized",
  },
  invalidCredentialsReason: {
    pt: "O usuário ou a senha não conferem. Confira maiúsculas, minúsculas e o layout do teclado e tente novamente. Se o problema persistir, fale com o administrador do seu Círculo — as contas PAXMED são criadas por indicação.",
    en: "The username or password does not match. Check letter case and keyboard layout, then try again. If it persists, contact your Circle administrator — PAXMED accounts are created by invitation.",
  },
  invalidCredentialsRetry: {
    pt: "Tentar novamente",
    en: "Try again",
  },
  invalidCredentialsContact: {
    pt: "Falar com o administrador",
    en: "Contact administrator",
  },
  demo: {
    pt: "Modo demonstração — conexão com o sistema ainda não configurada.",
    en: "Demo mode — system connection not configured.",
  },
  trust: [
    { pt: "Contas criadas pelo administrador · sem cadastro público", en: "Accounts created by the administrator · no public sign-up" },
    { pt: "Senhas verificadas contra HIBP (bilhões de vazamentos)", en: "Passwords screened against HIBP (billions of breaches)" },
    { pt: "TLS 1.3 · sessões efêmeras · rotação automática", en: "TLS 1.3 · ephemeral sessions · auto-rotation" },
    { pt: "Conformidade LGPD · dados clínicos isolados por RLS", en: "LGPD-compliant · clinical data isolated by row-level security" },
  ],
  show: { pt: "Ver", en: "Show" },
  hide: { pt: "Ocultar", en: "Hide" },
  showAria: { pt: "Mostrar senha", en: "Show password" },
  hideAria: { pt: "Ocultar senha", en: "Hide password" },
} as const;

export const pacienteComumTextos = {
  back: { pt: "Voltar à página inicial", en: "Back to the home page" },
  loading: { pt: "Aguarde…", en: "Please wait…" },
  success: { pt: "Etapa concluída com sucesso.", en: "Step completed successfully." },
  error: { pt: "Não foi possível concluir esta ação na demonstração.", en: "This action could not be completed in the demonstration." },
  blocked: { pt: "Ação temporariamente bloqueada. Tente novamente mais tarde.", en: "Action temporarily blocked. Please try again later." },
  demoNotice: {
    pt: "Demonstração visual — nenhum dado é enviado ou armazenado.",
    en: "Visual demonstration — no data is sent or stored.",
  },
  optional: { pt: "opcional", en: "optional" },
  show: { pt: "Ver", en: "Show" },
  hide: { pt: "Ocultar", en: "Hide" },
  showPassword: { pt: "Mostrar senha", en: "Show password" },
  hidePassword: { pt: "Ocultar senha", en: "Hide password" },
  states: {
    normal: { pt: "Normal", en: "Normal" },
    erro: { pt: "Erro", en: "Error" },
    carregando: { pt: "Carregando", en: "Loading" },
    sucesso: { pt: "Sucesso", en: "Success" },
    bloqueado: { pt: "Bloqueado", en: "Blocked" },
  },
  channels: {
    email: { pt: "E-mail", en: "Email" },
    whatsapp: { pt: "WhatsApp", en: "WhatsApp" },
    telegram: { pt: "Telegram", en: "Telegram" },
  },
} as const;

export const entradaPacienteTextos = {
  title: { pt: "Portal do Paciente", en: "Patient Portal" },
  identifier: { pt: "CPF ou e-mail", en: "CPF or email" },
  identifierPlaceholder: { pt: "seu CPF ou e-mail", en: "your CPF or email" },
  continue: { pt: "Continuar", en: "Continue" },
  password: { pt: "Senha", en: "Password" },
  birthDate: { pt: "Data de nascimento", en: "Date of birth" },
  birthPlaceholder: { pt: "dd/mm/aaaa", en: "dd/mm/yyyy" },
  forgot: { pt: "Esqueci minha senha", en: "I forgot my password" },
  enter: { pt: "Entrar", en: "Sign in" },
  firstAccess: { pt: "Primeiro acesso? Criar meu cadastro", en: "First access? Create my registration" },
  back: { pt: "Voltar à página inicial", en: "Back to the home page" },
  error: { pt: "Dados não conferem.", en: "The provided details do not match." },
  welcome: { pt: "Olá,", en: "Hello," },
} as const;

export const cadastroPacienteTextos = {
  title: { pt: "Primeiro acesso", en: "First access" },
  fullName: { pt: "Nome completo", en: "Full name" },
  cpf: { pt: "CPF", en: "CPF" },
  birthDate: { pt: "Data de nascimento", en: "Date of birth" },
  email: { pt: "E-mail", en: "Email" },
  phone: { pt: "Telefone com DDD", en: "Phone with area code" },
  biologicalSex: { pt: "Sexo biológico", en: "Biological sex" },
  female: { pt: "Feminino", en: "Female" },
  male: { pt: "Masculino", en: "Male" },
  password: { pt: "Senha", en: "Password" },
  confirmPassword: { pt: "Confirmar senha", en: "Confirm password" },
  passwordRule: {
    pt: "Mínimo de 8 caracteres, com a primeira letra maiúscula e um caractere especial.",
    en: "Minimum number of characters, with the first letter capitalized and one special character.",
  },
  accessQuestion: { pt: "Como você prefere entrar na sua área?", en: "How would you prefer to enter your area?" },
  passwordOption: { pt: "Senha", en: "Password" },
  birthOption: { pt: "Data de nascimento", en: "Date of birth" },
  safer: { pt: "Mais seguro", en: "More secure" },
  practical: { pt: "Mais prático, menos seguro", en: "More practical, less secure" },
  channelQuestion: { pt: "Receber o código de confirmação por", en: "Receive the confirmation code by" },
  consent: {
    pt: "Li e aceito o tratamento dos meus dados conforme a Lei Geral de Proteção de Dados",
    en: "I have read and accept the processing of my data in accordance with the General Data Protection Law",
  },
  submit: { pt: "Enviar código", en: "Send code" },
  existing: { pt: "Já tenho cadastro", en: "I already have an account" },
  error: { pt: "Revise os campos e o aceite para continuar.", en: "Review the fields and consent to continue." },
  success: { pt: "Dados preenchidos. O envio será conectado no Manager.", en: "Details completed. Submission will be connected in Manager." },
} as const;

export const confirmarPacienteTextos = {
  title: { pt: "Confirme seu acesso", en: "Confirm your access" },
  sent: { pt: "Enviamos um código de 6 dígitos por", en: "We sent a 6-digit code by" },
  confirm: { pt: "Confirmar", en: "Confirm" },
  resend: { pt: "Reenviar código", en: "Resend code" },
  resendIn: { pt: "Reenviar código em", en: "Resend code in" },
  seconds: { pt: "segundos", en: "seconds" },
  changeChannel: { pt: "Trocar canal de envio", en: "Change delivery channel" },
  error: { pt: "Código inválido ou expirado", en: "Invalid or expired code" },
  success: { pt: "Código confirmado.", en: "Code confirmed." },
  blocked: { pt: "Confirmação temporariamente bloqueada.", en: "Confirmation temporarily blocked." },
  digitLabel: { pt: "Dígito", en: "Digit" },
} as const;

export const novaSenhaPacienteTextos = {
  title: { pt: "Crie sua senha", en: "Create your password" },
  lead: {
    pt: "Por segurança, troque a senha provisória antes de continuar.",
    en: "For your security, change the temporary password before continuing.",
  },
  password: { pt: "Nova senha", en: "New password" },
  confirm: { pt: "Confirmar nova senha", en: "Confirm new password" },
  submit: { pt: "Salvar senha", en: "Save password" },
  rulesTitle: { pt: "Regra da senha", en: "Password rule" },
  minimum: { pt: "Mínimo de 8 caracteres", en: "At least 8 characters" },
  uppercase: { pt: "Primeira letra maiúscula", en: "First letter capitalized" },
  special: { pt: "Um caractere especial", en: "One special character" },
  match: { pt: "As senhas coincidem", en: "Passwords match" },
  error: { pt: "A senha ainda não atende a todos os itens.", en: "The password does not meet all requirements yet." },
  success: { pt: "Senha válida nesta demonstração visual.", en: "Valid password in this visual demonstration." },
} as const;

export const recuperarPacienteTextos = {
  title: { pt: "Recuperar acesso", en: "Recover access" },
  identifier: { pt: "CPF ou e-mail", en: "CPF or email" },
  channel: { pt: "Escolha o canal do código", en: "Choose the code delivery channel" },
  submit: { pt: "Enviar código", en: "Send code" },
  sent: { pt: "Se houver um cadastro, enviaremos as instruções.", en: "If an account exists, we will send the instructions." },
  back: { pt: "Voltar", en: "Back" },
  error: { pt: "Informe o CPF ou e-mail para continuar.", en: "Enter your CPF or email to continue." },
} as const;

export const anamnesePacienteTextos = {
  title: { pt: "Sua anamnese", en: "Your health questionnaire" },
  hello: { pt: "Olá,", en: "Hello," },
  summaryBefore: { pt: "Responder leva cerca de", en: "Answering takes about" },
  summaryAfter: { pt: "minutos. Você pode parar e continuar depois.", en: "minutes. You can stop and continue later." },
  start: { pt: "Começar anamnese", en: "Start questionnaire" },
  continue: { pt: "Continuar de onde parou", en: "Continue where you left off" },
  myArea: { pt: "Ir para minha área", en: "Go to my area" },
  privacy: {
    pt: "Suas respostas são dados de saúde e serão tratadas com sigilo, conforme a LGPD (Lei nº 13.709/2018).",
    en: "Your answers are health data and will be handled confidentially, in accordance with Brazil's LGPD (Law No. 13,709/2018).",
  },
  progress: { pt: "Progresso da anamnese", en: "Questionnaire progress" },
  steps: [
    { pt: "Dados pessoais", en: "Personal details" },
    { pt: "Histórico", en: "History" },
    { pt: "Hábitos", en: "Habits" },
    { pt: "Medicamentos", en: "Medications" },
    { pt: "Objetivos", en: "Goals" },
  ],
  error: { pt: "Não foi possível abrir a anamnese nesta demonstração.", en: "The questionnaire could not be opened in this demonstration." },
  success: { pt: "Anamnese pronta para continuar.", en: "Questionnaire ready to continue." },
} as const;

export const meuAcessoPacienteTextos = {
  title: { pt: "Meu acesso", en: "My access" },
  password: { pt: "Entrar com senha", en: "Sign in with password" },
  birth: { pt: "Entrar com data de nascimento", en: "Sign in with date of birth" },
  birthWarning: { pt: "Mais prático, porém menos seguro.", en: "More practical, but less secure." },
  confirmTitle: {
    pt: "Confirme com o código enviado por e-mail, WhatsApp ou Telegram",
    en: "Confirm with the code sent by email, WhatsApp or Telegram",
  },
  confirm: { pt: "Confirmar troca", en: "Confirm change" },
  termTitle: { pt: "Termo de opção de acesso", en: "Access option term" },
  readTerm: { pt: "Ler o termo completo", en: "Read the full term" },
  current: { pt: "Opção atual:", en: "Current option:" },
  acceptedAt: { pt: "Termo aceito em", en: "Term accepted on" },
  back: { pt: "Voltar à minha área", en: "Back to my area" },
  error: { pt: "Código inválido ou expirado", en: "Invalid or expired code" },
  success: { pt: "Troca confirmada nesta demonstração visual.", en: "Change confirmed in this visual demonstration." },
  readOnly: { pt: "Leitura do termo, sem alterar sua opção atual.", en: "Read the term without changing your current option." },
} as const;

export const termoNascimentoTextos = {
  title: { pt: "Entrar apenas com a data de nascimento", en: "Sign in using only your date of birth" },
  draft: { pt: "Minuta de opção de acesso para revisão jurídica", en: "Draft access option term for legal review" },
  review: {
    pt: "Texto provisório para revisão jurídica. Não constitui o termo final.",
    en: "Provisional text for legal review. This is not the final term.",
  },
  consent: { pt: "Li e concordo com este termo", en: "I have read and agree to this term" },
  accept: { pt: "Aceitar e ativar", en: "Accept and activate" },
  cancel: { pt: "Cancelar, continuar com senha", en: "Cancel, continue with password" },
  copyNotice: { pt: "Nesta demonstração, o aceite não é registrado e nenhuma cópia é enviada por e-mail.", en: "In this demonstration, acceptance is not recorded and no copy is emailed." },
  close: { pt: "Fechar", en: "Close" },
} as const;

export const demonstracaoPacienteTextos = {
  eyebrow: { pt: "Revisão visual", en: "Visual review" },
  title: { pt: "Demonstração do portal do paciente", en: "Patient portal demonstration" },
  lead: {
    pt: "Escolha uma tela e um estado. Todos os dados são fictícios; nenhuma ação faz chamadas de rede.",
    en: "Choose a screen and a state. All data is fictional; no action makes network calls.",
  },
  screen: { pt: "Tela", en: "Screen" },
  state: { pt: "Estado", en: "State" },
  openTerm: { pt: "Abrir pop-up do termo", en: "Open term pop-up" },
  screens: {
    entrada: { pt: "Entrada", en: "Sign in" },
    cadastro: { pt: "Primeiro acesso", en: "First access" },
    confirmar: { pt: "Confirmar código", en: "Confirm code" },
    novaSenha: { pt: "Nova senha", en: "New password" },
    recuperar: { pt: "Recuperar acesso", en: "Recover access" },
    anamnese: { pt: "Início da anamnese", en: "Questionnaire start" },
    meuAcesso: { pt: "Meu acesso", en: "My access" },
    termo: { pt: "Pop-up do termo", en: "Term pop-up" },
  },
} as const;
