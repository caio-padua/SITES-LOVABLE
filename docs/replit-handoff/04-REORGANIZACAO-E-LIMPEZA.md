# 04 · Reorganização e limpeza segura

Nenhuma exclusão foi feita. A ordem abaixo evita apagar telas antes que o substituto funcione.

## P0 · Corrigir antes de ligar usuários reais

### 1. Declarar uma origem de backend

**Encontrado:** a home grava em `leads` e também chama `/api/vitrine-contatos` (`src/routes/index.tsx:905-929`). Somente a falha da primeira gravação impede o sucesso; uma falha HTTP ou de rede do Railway pode passar despercebida.

**Ação:** escolher o Manager como origem; criar plano de reconciliação dos registros existentes; tratar os dois resultados durante a transição; retirar duplicidade só após conferir contagens e amostras.

### 2. Unificar recuperação profissional

**Encontrado:** login usa `/api/collaborator/login`, mas “Esqueci minha senha” usa outro serviço e aponta para `/reset-password`, rota ausente (`src/routes/login.tsx:400-409`).

**Ação:** implementar/recuperar o fluxo no Manager e testar o retorno completo antes de remover o legado.

### 3. Corrigir os portões de demonstração

**Encontrado no navegador:** hidratação divergente em `/demonstracao/clinica`, `/demonstracao/colaborador` e `/demonstracao/paciente`. O estado `granted` lê `localStorage` no inicializador e o HTML do servidor pode nascer diferente do cliente (`src/components/VitrineGate.tsx:27-42`).

**Ação:** iniciar servidor/cliente com o mesmo valor e ler a liberação após hidratação. Liberar conteúdo não pode ser tratado como autenticação.

### 4. Substituir escassez fictícia por dado real ou removê-la

**Encontrado:** o prazo é sempre calculado como “agora + 14 dias” a cada montagem (`src/routes/index.tsx:764-786`), e “12” é texto estático. Portanto, a contagem reinicia a cada visita.

**Ação:** buscar safra, vagas e encerramento reais do Manager ou retirar contador/afirmações. Não criar escassez artificial.

### 5. Reconciliar convites e administração

**Encontrado:** `/convite` usa o backend atual; não há migração versionada para `convite_solicitacoes` neste repositório. `/admin` permite criar conta e lê `leads` no backend atual.

**Ação:** exportar schema e dados somente por processo autorizado; criar equivalentes no Manager; validar papéis; depois trocar as funções. Não apagar a origem antes da reconciliação.

## P1 · Separar produção de demonstração

| Item | Decisão recomendada | Motivo |
|---|---|---|
| `/paciente-demo` | Manter apenas em ambiente interno/storybook | É laboratório de oito telas × cinco estados, não produto |
| `/paciente/*` | Conectar uma a uma no Manager ou isolar como protótipo | Hoje mostram sucesso sem autenticar/gravar |
| `/demonstracao/paciente` | Renomear como apresentação comercial ou arquivar após revisão | Não é o portal do paciente |
| `/demonstracao/colaborador` | Arquivar depois de confirmar que não há campanha usando o endereço | Não aparece no seletor e reutiliza o portão da clínica |
| `/demonstracao/clinica` | Manter somente se fizer parte do funil comercial | É formulário de lead + conteúdo estático |
| `/status`, `/login/diag`, `/releases`, `/admin` | Restringir a pessoas autorizadas | Exposição de diagnóstico, histórico ou dados |
| Botões “Reproduzir” da home | Ligar a mídia real ou remover o affordance | Os três botões não têm `onClick` nem elemento de vídeo |

Arquivar significa primeiro retirar de menus/campanhas, manter redirecionamento quando necessário e só então remover código. Verificar links externos antes de qualquer retirada.

## P1 · Acessibilidade, segurança e conteúdo

- Revisar avisos “Demonstração visual” à medida que cada ação real for ligada; não deixar sucesso fictício em produção.
- Não afirmar HIBP, OAuth 2.1, TLS 1.3, RLS, ISO, validade jurídica ou conformidade sem evidência do Manager e/ou documentação aplicável.
- Substituir CNPJ `00.000.000/0001-00` e demais registros provisórios antes de publicação comercial definitiva.
- Revisar depoimentos e promessas com o proprietário; não apresentar exemplos como fatos comprovados.
- Substituir o termo provisório de nascimento pelo texto jurídico final antes de permitir esse método real.

## P2 · Limpeza técnica depois da migração

- Remover `VITE_API_URL` somente após todas as chamadas usarem `VITE_API_BASE_URL` ou configuração equivalente do Manager.
- Renomear chaves legadas `parxis.*` com migração/limpeza segura do navegador, sem derrubar sessões inesperadamente.
- Alinhar `/api/public/health` ao backend escolhido; HTTP 200 de catálogo não prova CRUD.
- Atualizar testes que ainda esperavam abas antigas de login e repetir o inventário renderizado.
- Regenerar `src/content/releases.generated.json` com `bun run changelog` após os commits.

## Sequência sugerida de implementação

1. **Mapa e contratos:** Replit confirma endpoints existentes e entidades no Manager.
2. **Profissional:** login, recuperação, sessão, papeis e redirecionamento em uma única origem.
3. **Leads/convites:** modelo, migração autorizada, admin e testes de permissão.
4. **Paciente:** cadastro → OTP → senha → login → recuperação → método de acesso.
5. **Anamnese:** importar perguntas/respostas reais e rascunho; a capa atual não define o modelo.
6. **Limpeza:** desligar duplicidades e demonstrações somente após teste end-to-end e reconciliação.
7. **Verificação:** repetir as 19 rotas, fluxos com usuário de teste autorizado, mobile, PT/EN e changelog.
