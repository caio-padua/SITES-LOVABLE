# 05 · Prompt pronto para o Replit

Leia o pacote `docs/replit-handoff/` no repositório PAXMED, começando por `LEIA-ME.md`, `MAPA-VISUAL.html`, `manifesto-paxmed.json` e `02-CAMPOS-E-DATA-BIND.md`.

Objetivo: reorganizar as entradas e conectar as telas ao backend do Replit/Manager, que será a origem do backend. Preserve a identidade visual, as rotas externas oficiais e os dados existentes. Não crie autenticação, banco ou origem de leads paralelos sem antes reconciliar o que já existe.

Trabalhe nesta ordem:

1. Inventarie os endpoints reais do Manager e compare com `03-CONTRATOS-BACKEND-REPLIT.md`. Os contratos marcados como propostos não estão confirmados.
2. Corrija os pontos P0 de `04-REORGANIZACAO-E-LIMPEZA.md`: dupla gravação da home, recuperação profissional dividida, hidratação dos portões, contador reiniciável e migração de convites/admin.
3. Ligue o portal visual do paciente por etapas: cadastro, OTP, nova senha, login, recuperação, anamnese e troca de método. A nova senha exige no mínimo 8 caracteres, primeira letra maiúscula, caractere especial e confirmação igual. Valide tudo no servidor.
4. Não invente perguntas de anamnese: a tela atual só tem capa e progresso. Use o modelo clínico real do Manager.
5. Não trate seleção de perfil ou `localStorage` como papel/autorização. Toda permissão administrativa deve ser verificada no servidor.
6. Não ative acesso por nascimento como fluxo final sem OTP, auditoria e o termo jurídico definitivo revisado por advogado.
7. Separe demonstrações e ferramentas internas da produção. Não exclua páginas, usuários ou registros antes de validar substitutos, redirecionamentos e reconciliação de dados.
8. Use `X-Request-Id`, rate limit server-side, mensagens anti-enumeração e CORS explícito para prévia e domínio publicado. Nunca registre senha, OTP ou token em logs.

Entregue por etapa: contrato confirmado, alterações arquivo por arquivo, testes de sucesso e erro, evidência de leitura dos dados persistidos, migrações executadas (se autorizadas) e pendências. Não publique nem altere DNS sem autorização expressa do proprietário.
