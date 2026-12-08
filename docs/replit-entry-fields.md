# Entradas PAXMED/PAXCARE — acabamento e preenchimento

## Reforma Clínica / Cliente / Corporate — 08/12/2026
- Mantidas as telas e URLs existentes. O antigo `/demonstracao/colaborador` agora apresenta Corporate e **não usa** a liberação local do cadastro de clínica. O botão leva ao login do Manager; somente o servidor pode reconhecer o proprietário e autorizar a visão geral. Não foi criada conta, papel ou permissão.
- A vitrine mantém seus destinos operacionais: Clínica → `https://paxmed.com.br/login`, Cliente → `https://paxmed.com.br/area`, Corporate → login do Manager enquanto o proprietário confirma o endereço específico.
- Nas entradas locais, o seletor reutiliza `/login`, `/paciente` e a antiga URL de colaborador, agora Corporate. As telas de paciente continuam sem rede.
- Login clínico exibe CPF, CNPJ ou e-mail; CPF e CNPJ têm máscaras progressivas, sem alterar senhas ou o endpoint existente `username`/`password`. O valor continua enviado no formato apresentado: confirmar normalização e suporte ao CNPJ no Manager antes de considerar autenticação verificada.
- Cadastro da vitrine clínica usa **um único documento**, CPF do responsável **ou** CNPJ da clínica, com verificação de dígitos. CPF envia `cpf` e omite `cnpj`; CNPJ envia `cnpj` e `cpf: ""`, mantendo o esquema atual do payload. O contrato anterior exigia ambos: o Manager precisa confirmar/adaptar a aceitação alternativa; não foi alterado nenhum servidor. Falha do serviço mantém o formulário, não libera acesso.
- A autorização administrativa real e o acesso clínico por documento ainda precisam de teste autenticado no Manager; conferência da apresentação não certifica esses fluxos.

## Implementado na prévia
- Molduras champanhe com degradê moderado e luz nos quatro lados, compartilhadas pelos painéis de entrada, inclusive o painel abaixo do login.
- Campos em vidro escuro com texto marfim claro, fonte Source Sans 3 e algarismos alinhados, sem números de alturas diferentes. Estilo do preenchimento automático acompanha o campo.
- CPF com pontos e hífen progressivos no login profissional, entrada/recuperação do paciente e cadastro. E-mails e usuários com letras são preservados; telefone e nascimento mantêm suas máscaras existentes.
- Enter passa ao próximo campo editável do mesmo formulário. No último, mantém o envio nativo. Tab/Shift+Tab seguem a ordem nativa, inclusive botões e consentimentos.
- Espaço passa adiante somente em CPF com 11 dígitos, data de nascimento completa ou campo numérico com tamanho declarado atingido. No último campo, apenas foca o botão de envio. Espaços em nomes, mensagens, e-mails e senhas (inclusive reveladas) não são interceptados. Textareas conservam Enter para quebra de linha; atalhos e composição de caracteres são preservados.
- Nenhum envio automático ao completar CPF; códigos mantêm o avanço entre dígitos já existente. Campos desabilitados, ocultos e somente leitura são ignorados pela navegação.
- Nome nas entradas da vitrine e cadastro do paciente em maiúsculas sem acentos (ex.: `Caio Pádua` → `CAIO PADUA`). Senhas, e-mails e identificadores de autenticação não sofrem alteração de caixa ou remoção de acentos, para preservar credenciais existentes.
- Telefone brasileiro com DDD entre parênteses: `(11) 94655-4000`; fixos: `(11) 3456-7890`. Brasil é o formato inicial. Brasil/internacional aparecem como quadradinhos de escolha exclusiva, com semântica acessível de radio, clique no texto e navegação nativa por setas. Selecionar o formato já ativo preserva o número; trocar formato limpa o número para evitar reinterpretar DDD como código de país.
- Internacional começa com `+` e conserva o código do país informado (ex.: `+351912345678`), limitado a 15 dígitos. Não força `+55`. No cadastro do paciente o valor continua recebido/devolvido por props, sem rede ou alteração do contrato de dados.
- Consentimentos das entradas têm fundo de vidro escuro mesmo desmarcados, com tonalidade champanhe discreta e visto ao marcar; o foco do teclado fica visível. Telefone e seletor possuem rótulos separados.

## Responsabilidade do Replit/Manager
1. A máscara é apresentação, não valida CPF nem comprova identidade. Validar esquema, limites e dígitos verificadores no servidor; normalizar CPF para 11 dígitos **no contrato de cada endpoint**, e rejeitar repetidos/inválidos. O pedido de login existente permanece com `username`/`password`; confirmar se o Manager aceita CPF pontuado antes de usá-lo em produção.
2. Preservar a senha exata (inclusive espaços). Não aplicar máscara, trim, conversão numérica ou alteração de caixa na senha. Aplicar a política vigente no servidor, incluindo mínimo de 8 caracteres para nova senha do paciente.
3. Validar e-mails, telefone e datas reais, inclusive limites/calendário, no cliente e no servidor. A vitrine envia o brasileiro como dígitos e o internacional com `+`. O cadastro visual devolve o valor formatado: o Manager deve normalizar conforme seu endpoint, assumindo `+55` somente para números brasileiros, nunca para internacionais. Verificar código de país e número real com biblioteca de telefonia; máscara e contagem de dígitos não comprovam WhatsApp ativo. Manter mensagens acessíveis em PT/EN, associadas aos campos, e foco no primeiro erro após tentativa de envio.
4. O paciente continua visual e sem rede; autenticação, recuperação, persistência do aceite/versionamento e regras de acesso serão do Manager. Não derivar permissões de escolha visual de perfil.
5. Verificar HTTPS/TLS, armazenamento/hash de senhas, expiração/revogação de sessão, rate limiting, controles de acesso e trilhas sem dados sensíveis antes de afirmar certificação ou proteção comprovada. Os selos existentes não constituem auditoria dessas garantias.

Nenhuma certificação foi emitida, integração nova criada ou publicação realizada nesta rodada.

## Verificações desta rodada
- Conclusão das seleções: 26 testes aprovados de máscaras, teclado, senha e saúde. As 15 entradas foram novamente conferidas em quatro larguras (60 visualizações), sem transbordamento nem erros de execução.
- `entry-phone-selection.spec.py`: quatro formulários (vitrines de paciente, clínica, colaborador e cadastro do paciente) conferidos em 896, 390 e 320 px; Brasil/internacional exclusivos, clique nos textos, setas do teclado, preservação do número ao escolher o formato ativo, troca de formato, nome normalizado, consentimento pelo texto/espaço e senha exata preservada. Nenhum formulário enviado ao Manager.
- 15 testes de máscaras e regras de teclado aprovados (`entry-input.test.ts` e `paciente-utils.test.ts`).
- 15 telas conferidas em 1366, 896, 390 e 320 px (60 visualizações): sem transbordamento ou erros de execução; molduras e campos compartilham os acabamentos.
- Preenchimento real na prévia: CPF digitado progressivamente, Enter/espaço levando à senha, espaços preservados com senha oculta/revelada, Tab nativo, cadastro/recuperação com CPF e avanço do paciente para a etapa seguinte.
- Não foi verificado login autenticado no Manager nem feita gravação externa; as mudanças são de apresentação e teclado.
- Ao executar também `entry-access.test.ts`, apareceram duas divergências **anteriores**: o teste espera perfil `colaborador`, mas o código atual usa `medico`/`cliente` e endereço `/area`. Esse contrato não foi alterado por este pedido e deve ser reconciliado separadamente com o Manager; não interpretar a aprovação dos testes de preenchimento como aprovação desses dois testes.