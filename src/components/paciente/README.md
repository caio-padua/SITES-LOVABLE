# Componentes visuais do paciente

Estes componentes são independentes do roteador e do backend. Recebem textos, dados e ações por props. As rotas em `src/routes/paciente*` apenas fornecem estado local fictício para revisão visual.

## Integração posterior no Manager

- Ligar ações `onSubmit`, `onEntrar`, `onConfirm`, `onResend` e equivalentes aos fluxos reais do Manager.
- Substituir os avisos de demonstração somente quando a operação real estiver conectada.
- Manter `paciente.textos.ts` como fonte dos pares PT/EN ou fornecer estrutura equivalente pelas props.
- Manter as classes `pax-pac-` e importar `paciente.css` sem misturar autenticação nos componentes.
- O termo exibido por `TermoOpcaoNascimento` é deliberadamente provisório. O texto final deve vir do Manager após revisão jurídica.
- Seleção de método visual não concede papel, sessão ou permissão.

## Acessibilidade

- Controles têm nomes acessíveis, foco visível e áreas de toque ampliadas.
- O código de seis dígitos aceita digitação, colagem, avanço automático, Backspace e setas.
- Os cartões de segurança aceitam Tab, setas, Home/End, Enter e Esc.
- O modal usa Radix Dialog para foco contido, título, descrição e Escape.
- O layout foi revisado em desktop e 390 px, sem overflow horizontal.
