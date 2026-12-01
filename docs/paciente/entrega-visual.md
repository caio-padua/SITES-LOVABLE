# Entrega visual do portal do paciente

Data: 01/12/2026. Base: commit `1c7b065` da reorganização profissional.

## Escopo entregue

| Tela | Rota | Componente |
|---|---|---|
| Entrada | `/paciente` | `EntradaPaciente.tsx` |
| Primeiro acesso | `/paciente/cadastro` | `CadastroPaciente.tsx` |
| Confirmar código | `/paciente/confirmar` | `ConfirmarPaciente.tsx` |
| Nova senha | `/paciente/nova-senha` | `NovaSenhaPaciente.tsx` |
| Recuperar acesso | `/paciente/recuperar` | `RecuperarPaciente.tsx` |
| Início da anamnese | `/paciente/anamnese` | `AnamnesePaciente.tsx` |
| Meu acesso | `/paciente/meu-acesso` | `MeuAcessoPaciente.tsx` |
| Termo reutilizável | Usado no cadastro e em Meu acesso | `TermoOpcaoNascimento.tsx` |
| Revisão geral | `/paciente-demo` | Seletor de tela e estado |

A demonstração oferece os estados normal, erro, carregando, sucesso e bloqueado para todas as oito telas. Entrada também oferece etapa 1, etapa 2 com senha e etapa 2 com nascimento. Anamnese oferece primeira vez e rascunho.

## O que foi preservado

- Autenticação profissional, recuperação atual, token, requestId, lockout, avisos, banner e redirecionamento ficam em `src/routes/login.tsx`.
- Vitrine, seus botões e o link PADCON não foram alterados.
- Logotipo estático completo, wordmark renderizado, cena com CRM 000.000 e rodapé PADCON são compartilhados.
- Os quatro cartões de segurança mantêm integralmente os textos PT/EN, resumos, detalhes, Fechar, ajuda e faixa de rodapé.
- O login perdeu somente as abas de perfil e seu parâmetro, conforme o item 11.3 do pacote.

## Limites explícitos

- Não há autenticação, banco, envio de e-mail, armazenamento ou chamadas de rede nas telas do paciente.
- Dados e nomes são fictícios; o aviso de demonstração deixa isso visível.
- O texto jurídico continua “Texto jurídico será inserido aqui”, acompanhado de aviso de revisão; o rascunho jurídico não foi publicado como termo final.
- A regra de senha exige no mínimo 8 caracteres, confirmada pelo proprietário em 01/12/2026. A primeira letra maiúscula, caractere especial e confirmação são verificados visualmente.
- Todo backend dos fluxos do paciente será implementado no Replit/Manager; esta entrega continua somente visual e não cria backend paralelo no Lovable.
- As afirmações HIBP, TLS 1.3 e RLS foram preservadas no desenho, mas não foram certificadas no Manager. A nota do pacote informa que HIBP/RLS não foram encontrados pelo Dr. Replit e TLS depende da hospedagem.
- A demonstração não prova segurança, conformidade, entrega de código ou funcionamento do Manager.

## Arquivos comuns

- `src/components/paciente/paciente.textos.ts`: todos os pares PT/EN.
- `src/components/paciente/paciente.css`: classes com prefixo `pax-pac-`.
- `src/components/paciente/PacienteShell.tsx`: cenário, cabeçalho e rodapé por props.
- `src/components/paciente/PacienteBasicos.tsx`: cartão, estados, regras e privacidade.
- `src/components/paciente/CampoSenha.tsx`: senha com mostrar/ocultar.
- `src/components/paciente/CodigoAcesso.tsx`: seis dígitos, colagem e teclado.
- `src/components/paciente/SelecaoPaciente.tsx`: canais e métodos.
- `src/components/paciente/CartoesSegurancaPaxmed.tsx`: cartões compartilhados.
- `src/components/paciente/LoginProfissional.tsx`: tela profissional neutra.
- `src/components/paciente/paciente.utils.ts`: máscaras e regras visuais.

## Verificação

- `bun test tests/paciente-utils.test.ts`: 8 testes aprovados.
- `python3 tests/paciente-portal.spec.py`: sete rotas, oito telas × cinco estados, PT/EN, termo, código, celular, zero erros de página e zero XHR/fetch.
- `node tests/login-forgot-and-cleanup.spec.mjs`: 10 verificações aprovadas após apontar o navegador disponível com `PARXIS_CHROMIUM`.
- `node tests/login-auth.spec.mjs`: 13 verificações de autenticação profissional aprovadas.
- `python3 tests/vitrine-access-links.spec.py`: quatro acessos atuais verificados em três larguras.
- Compilação do preview: OK.

Nada foi publicado e nenhum dado foi migrado.
