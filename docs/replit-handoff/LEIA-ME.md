# PAXMED → Replit · pacote limpo de reorganização

Data da auditoria: **01/12/2026**. Base de código auditada: **commit `a3ea526`**. O pacote acrescenta documentação e atualiza o changelog; não altera o funcionamento das telas.

## Comece aqui

1. Abra **`MAPA-VISUAL.html`** no navegador. Ele funciona sem internet e mostra as 19 telas fotografadas.
2. Leia **`01-MAPA-DE-TELAS.md`** para saber o que é real, demonstração ou ferramenta interna.
3. Use **`02-CAMPOS-E-DATA-BIND.md`** para ligar cada campo ao backend.
4. Use **`03-CONTRATOS-BACKEND-REPLIT.md`** para separar endpoints existentes de propostas.
5. Execute **`04-REORGANIZACAO-E-LIMPEZA.md`** por prioridade, sem apagar dados ou páginas antes de validar os substitutos.
6. O arquivo **`05-PROMPT-PARA-O-REPLIT.md`** resume a tarefa em formato pronto para copiar.

## O que “data bind” significa aqui

É o caminho do dado: **o que a pessoa digita → nome usado no React → validação → local onde é guardado ou endpoint para onde é enviado**. Nos documentos, “atual” descreve o código existente; “alvo” é o que o Replit/Manager deve implementar ou confirmar.

## Resumo honesto do estado atual

- **19 telas renderizadas e fotografadas**, além de uma rota técnica de health.
- **248 controles visíveis inventariados** em 22 cenários, incluindo etapas e conteúdos liberados das demonstrações.
- O login profissional já usa o api-server no Railway para autenticar, mas a recuperação de senha ainda usa outro serviço.
- As sete telas `/paciente...` são **somente visuais**: usam estado local, não autenticam e não gravam dados.
- O formulário principal grava em dois destinos; o resultado do envio ao Railway não decide o sucesso mostrado ao usuário.
- Convites e painel administrativo ainda dependem do backend atual do Lovable e devem ser migrados para o Replit/Manager de forma planejada.
- Nenhum formulário foi enviado, nenhum cadastro foi criado, nenhum dado foi migrado e nenhuma página foi excluída nesta auditoria.

## Arquivos

| Arquivo | Finalidade |
|---|---|
| `MAPA-VISUAL.html` | Mapa ilustrado e navegável, para abrir offline |
| `01-MAPA-DE-TELAS.md` | Inventário e classificação das rotas |
| `02-CAMPOS-E-DATA-BIND.md` | Campos, validações, estado e integrações |
| `03-CONTRATOS-BACKEND-REPLIT.md` | Contratos atuais e propostas de backend |
| `04-REORGANIZACAO-E-LIMPEZA.md` | Prioridades, riscos e ordem segura de limpeza |
| `05-PROMPT-PARA-O-REPLIT.md` | Briefing pronto para o agente |
| `06-VERIFICACAO.md` | Como o pacote foi testado e seus limites |
| `inventario-renderizado.csv` | 248 controles capturados no navegador |
| `manifesto-paxmed.json` | Inventário estruturado para leitura por IA |
| `HISTORICO-DE-VERSOES.json` | Changelog gerado a partir do Git |
| `capturas/` | Imagens das telas e cenários |
| `dados/` | Resultados brutos de navegação e erros observados |

## Regra principal para o Replit

**O Replit/Manager será a origem do backend.** Não criar uma segunda autenticação, um segundo cadastro de pacientes ou uma segunda origem de leads. Primeiro reconciliar contratos e dados; só depois substituir e retirar integrações antigas. O texto jurídico do acesso por nascimento continua provisório e precisa de revisão jurídica.
