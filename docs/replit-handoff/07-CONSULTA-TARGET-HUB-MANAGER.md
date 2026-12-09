# PAXMED → Target Hub Manager: consulta completa sem substituição

Verificação em **06/12/2026**. Destino confirmado pelo Dr. Caio: **[caio-padua/Protocolo-Manager](https://github.com/caio-padua/Protocolo-Manager)**.

## 1. O que foi confirmado

- A conexão utilizada chama-se **caiolovable**. O repositório pertence à conta do Dr. Caio, não ao assistente.
- **[caio-padua/paxmed](https://github.com/caio-padua/paxmed) está público** e é a cópia de consulta deste projeto: 320 arquivos na raiz, ramificação única `main`, sem convite ao GitHub.
- A cópia anterior, em `caio-padua/caiolovable-sites`, foi renomeada pelo dono em 09/12/2026 para a subpasta `paxmed-antigo/`: continua íntegra com os mesmos 320 arquivos, mas não é mais atualizada.
- A comparação por conteúdo entre os **315 arquivos públicos** da pasta e os arquivos locais versionados, excluindo `.env`, encontrou apenas uma diferença: `roadmap.md`. Todos os arquivos de código, estilos, testes e guias existentes conferiam.
- Base local antes desta entrega: `6978773`. Base pública consultada: `7e24f41bdafbc580aea08f54f1ddb408ad0fc609`.
- Sincronização de 09/12/2026: a pasta `paxmed/` foi atualizada para `507b221d53d6efe93b491f3127a27c59bbc5d0e5` (commit `3a3711ddefb26f36023a6f27b67d91e8a14e70c9`), 320 arquivos, `.env` excluído. A assinatura da subpasta no GitHub coincide com a calculada a partir dos arquivos locais, o que comprova conteúdo idêntico.
- Cópia dedicada de 09/12/2026: criado **[caio-padua/paxmed](https://github.com/caio-padua/paxmed)**, repositório só deste projeto com os 320 arquivos na raiz, ramificação única `main`, commit `5a5bbfe1f9e00bc5c69d705c07e575996aa7eab8`, árvore `aab0c0a6fea111d1d8a10502c5755057e6024587`. A árvore remota foi comparada com as assinaturas locais arquivo por arquivo: 320 iguais, nenhuma ausente, nenhuma sobrando, nenhum conteúdo diferente, `.env` ausente. A visibilidade ficou **pública** por decisão do dono, como no repositório antigo: qualquer pessoa com o link consegue ler, por isso o `.env` fica de fora.
- Este guia e sua anotação de conclusão são posteriores à comparação: **não foram enviados à cópia pública**. O guia pode ser anexado no chat do Manager.
- Isso confirma uma cópia do código, **não sincronização automática**, nem igualdade entre o site publicado e a prévia.
- Não foi feita auditoria de segurança de todo o conteúdo ou histórico público; não se certifica ausência de informações sensíveis.

## 2. O que o Manager já tem

Leitura da árvore pública `fc48e64671826930b6965d99cbcb8f25e5058663`, do README, `replit.md`, dos mapas de arquitetura e da página Home da vitrine:

| Conteúdo existente | Caminho no Protocolo-Manager |
|---|---|
| Mapa PAXMED / PAXCARE / Lovable / Manager / Railway | `docs/arquitetura/MAPA-DO-ECOSSISTEMA.md` |
| Divisão de responsabilidades e preservação dos serviços legados | `docs/arquitetura/lovable-manager.md` |
| Vitrine PAXMED já portada | `artifacts/padcom/src/vitrines/paxmed/` |
| Home com marca viva, símbolo flutuante, seções e contato | `artifacts/padcom/src/vitrines/paxmed/pages/Home.tsx` |
| Convite | `artifacts/padcom/src/vitrines/paxmed/pages/Convite.tsx` |
| Estilos e efeitos | `artifacts/padcom/src/vitrines/paxmed/styles.css` e `components/paxter-fx/` |
| Vitrine PAXCARE separada | `artifacts/padcom/src/vitrines/paxcare/` |
| Seleção de vitrine por origem | `artifacts/padcom/src/lib/host-vitrine.ts` |
| Contatos, convites e leads | `artifacts/api-server/src/routes/vitrine-contatos.ts`, `vitrine-convites.ts`, `vitrine-leads.ts` |
| Inventário de botões | `docs/vitrines-botoes-inventario.md` |

A existência dos arquivos não comprova que estejam publicados, que todos os recursos funcionem ou que as versões estejam reconciliadas. Os documentos de arquitetura têm observações datadas de novembro; não usar aquelas datas como diagnóstico atual da publicação.

**Não copiar o projeto inteiro por cima do Manager.** Seu sistema já contém regras, integrações e adaptações próprias. Comparar as duas versões e produzir uma proposta aditiva antes de implementar.

## 3. Como consultar o PAXMED

Entrada pública: <https://github.com/caio-padua/paxmed>.

No GitHub: abrir o repositório → arquivo desejado, direto na raiz. Para baixar a cópia: **Code → Download ZIP**. A cópia antiga, em `caio-padua/caiolovable-sites`, está renomeada na subpasta `paxmed-antigo/` e não deve ser importada: servir-se apenas da cópia dedicada.

Para leitura direta por uma ferramenta, usar:

```text
https://raw.githubusercontent.com/caio-padua/paxmed/main/<caminho-do-arquivo>
```

Fixar a consulta a uma versão substituindo `main` pelo identificador da versão pública acima quando precisar de comparação reproduzível. Não importar segredos, sessões, dados privados ou configurações de ambiente. Esta consulta não transmite bancos de dados, usuários ou a conversa completa do Lovable.

## 4. Mapa do layout e dos comportamentos atuais

Todos os caminhos desta seção são relativos à raiz da cópia pública.

| Parte | Fonte a consultar | Preservar |
|---|---|---|
| Vitrine completa | `src/routes/index.tsx`, `src/content/parxis.ts`, `src/styles.css` | Seções, textos PT/EN, botões, fotos, contraste e destinos existentes |
| Cabeçalho vivo | `src/components/PaxmedLiveLogo.tsx`, `src/components/paxter-fx/` | Arte oficial, vidro, relevo/3D e efeitos sem interferir no símbolo grande |
| Símbolo grande | `ParxisMonogram` em `src/routes/index.tsx`; `symbolLevitate` e camadas associadas em `src/styles.css` | Levitação de 20 segundos, sombra sincronizada, camadas separadas de inclinação e flutuação, redução de movimento |
| Marcas estáticas nas entradas | `src/components/PaxmedStaticLogo.tsx` | PAXMED e subtítulo Clinical Intelligence System, centralizado e itálico |
| Cenário e véus | `src/components/EntryBackdrop.tsx`, `.paxmed-top-veil` e regras das entradas em `src/styles.css` | Tratamento superior separado do rodapé; não alterar a vitrine ao ajustar subtelas |
| Rodapé das entradas | `src/components/EntryPlatformFooter.tsx` | Faixa translúcida contínua, símbolos e nomes com proporção/baseline alinhados |
| Painéis e campos | `src/styles.css`, componentes de entrada e `src/lib/entry-input.ts` | Moldura champanhe, degradê interno contido, fonte Source Sans 3, números alinhados, autofill e foco visível |
| Telefone | `src/components/EntryPhoneMode.tsx` e `docs/replit-entry-fields.md` | Brasil/internacional exclusivos, sem reinterpretar um número ao trocar formato |
| Teclado e máscaras | `src/lib/entry-input.ts`, `tests/entry-input.test.ts`, `docs/replit-entry-fields.md` | CPF progressivo; Enter avança; Tab nativo; espaço só avança nos casos completos previstos, nunca alterando texto ou senha |
| Entrada profissional | `src/routes/login.tsx`, `src/components/paciente/LoginProfissional.tsx` | Campos, estados, consentimentos e contratos de login atuais até reconciliação |
| Convite e administração | `src/routes/convite.tsx`, `src/routes/admin.tsx` e arquivos importados | Solicitação/consulta, listagem e exportação; não retirar sem substituto validado |
| Paciente / PAXCARE | `src/components/paciente/`, `src/routes/paciente*.tsx` | Identidade PAXCARE interna, PAXMED no cabeçalho compartilhado, telas PT/EN e estados recebidos por propriedades |
| Termo de escolha de acesso | `src/components/paciente/termo-nascimento.ts` | Texto aprovado, versão, fontes e possibilidade de `textoTermo`; Manager persiste o aceite |
| Telas técnicas | `src/components/TechnicalShell.tsx`, `src/routes/status.tsx`, `src/routes/login_.diag.tsx`, `src/routes/releases.tsx` | Fundo claro, painéis em degradê discreto, tons pastel, etiquetas letra/cor, glossário e botões com relevo |
| Estado dos serviços | `src/lib/service-health.ts` e testes relacionados | HTTP acessível ou requisição rejeitada não significa serviço saudável |
| Idiomas e controles | `src/components/LangSwitcher.tsx`, contextos e componentes importados pelas telas | Padrão EN/PT e comportamento existentes |
| Arquitetura local | `AGENTS.md`, `src/routes/__root.tsx`, `src/router.tsx`, `package.json` | Consultar antes de adaptar imports; o PAXMED usa TanStack Start e o Manager possui sua própria estrutura |

As cores, sombras e degradês efetivos estão em `src/styles.css` e nos estilos dos motores de marca; transferir os tokens e camadas correspondentes, não recriar uma aproximação por nomes de cores. Imagens são parte essencial do resultado: examinar `src/assets/`, referências dos componentes e ponteiros de mídia. Um ponteiro de mídia do Lovable não é uma imagem portátil; sua cópia isolada não garante acesso no Manager.

Não acrescentar avisos visíveis de demonstração, simulação ou provisório. Não confundir máscara e aparência com validação de identidade ou segurança.

## 5. Documentação pública para aprofundar

Pasta: <https://github.com/caio-padua/paxmed/tree/main/docs/replit-handoff>.

- `MAPA-VISUAL.html` e `capturas/`: mapa fotografado, **datado de 01/12**, não retrato certificado das últimas alterações.
- `01-MAPA-DE-TELAS.md`: classificação e destinos das telas.
- `02-CAMPOS-E-DATA-BIND.md`: dados de cada campo e conexões.
- `03-CONTRATOS-BACKEND-REPLIT.md`: contratos existentes versus propostas.
- `04-REORGANIZACAO-E-LIMPEZA.md`: levantamento anterior de riscos; **não executar exclusões como parte deste pedido**.
- `manifesto-paxmed.json` e `inventario-renderizado.csv`: inventário estruturado da auditoria anterior.
- `docs/replit-entry-fields.md`: guia posterior de acabamento, telefone, máscaras, teclado e responsabilidades do Manager.
- `AGENTS.md`: decisões técnicas atuais.

**Os documentos de 01/12 são históricos.** Não aplicar automaticamente sugestões antigas que conflitem com a orientação atual de preservar tudo, com o código atual ou com o termo já aprovado. Contratos propostos não são contratos implementados.

## 6. Pedido pronto para o chat do Manager

> Dr. Manager, consulte https://github.com/caio-padua/paxmed e leia o guia anexado. Esse é o PAXMED do Lovable, com o layout que quero preservar. Primeiro leia também a sua própria vitrine em `artifacts/padcom/src/vitrines/paxmed/` e seus contratos reais. Não substitua o Manager por esse projeto e não retire nada do que já existe em nenhum dos dois. Não publique, não altere domínios, segredos, usuários ou dados nesta etapa. Quero que você escreva o que já possui, o que o PAXMED acrescenta ou aperfeiçoa, quais diferenças de layout e funcionamento existem e o que você precisa pedir ao Lovable. Entregue uma tabela: existente no Manager / existente no PAXMED / acréscimo proposto / risco / confirmação necessária. Preserve marcas, levitação, vidro, ouro, painéis, campos, idiomas, termo aprovado e todas as funções. Não crie uma autenticação ou origem de dados paralela. Depois da sua resposta, decidiremos quais acréscimos aplicar, sem perdas.

## 7. Limites desta entrega

Foi feita **consulta de código e documentação**, não teste do Manager em produção ou de dados privados. Não foram alterados o Manager, o PAXMED visual, repositórios remotos, configurações, DNS ou publicação. O outro agente ainda precisa receber este guia/pedido no chat dele; acesso público ao código não constitui uma mensagem enviada ou uma implementação automática.