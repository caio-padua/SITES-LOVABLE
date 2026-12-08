/**
 * Toda a copy do site PAXMED, em PT e EN.
 * A versão PT é a versão canônica (assinada pelo Dr. Padcon).
 * A versão EN é uma tradução fiel, preservando a atmosfera de maison clínica.
 */

type B = { en: string; pt: string };

export const content = {
  nav: {
    brand: { en: "PAXMED", pt: "PAXMED" },
    tagline: { en: "A PADCOM company", pt: "Uma empresa PADCOM" },
    links: {
      manifesto: { en: "Manifesto", pt: "Manifesto" },
      features: { en: "Features", pt: "Recursos" },
      technology: { en: "Intelligence", pt: "Inteligência" },
      circle: { en: "The Circle", pt: "O Círculo" },
      ecosystem: { en: "Ecosystem", pt: "Ecossistema" },
      plans: { en: "Values", pt: "Valores" },
    } as Record<string, B>,
    cta: { en: "Plans / Request a presentation", pt: "Conhecer Planos / Solicitar Apresentação" },
    doctor: { en: "Clinic / Collaborator", pt: "Clínica / Colaborador" },
    collaborator: { en: "Client", pt: "Cliente" },
    a11y: {
      motionOn: { en: "Animations on — click to reduce", pt: "Animações ativas — clique para reduzir" },
      motionOff: { en: "Reduced motion — click to activate", pt: "Animações reduzidas — clique para ativar" },
      contrastOn: { en: "Light scenery — click for normal", pt: "Cenário claro — clique para normal" },
      contrastOff: { en: "Normal scenery — click to brighten", pt: "Cenário normal — clique para clarear" },
    },
  },

  hero: {
    eyebrow: {
      en: "PAXMED · A PADCOM company",
      pt: "PAXMED · Uma empresa PADCOM",
    },
    titlePre: { en: "The clinical system that works", pt: "O sistema clínico que trabalha" },
    titleGold: { en: "while you care", pt: "enquanto você cuida" },
    titlePost: { en: ".", pt: "." },
    lead: {
      en: "Beyond patient records: intelligent anamnesis, formula suggestions, laboratory comparisons and protocols in one integrated experience. Clinical intelligence for high-precision and integrative medicine, with every clinical decision subject to physician validation.",
      pt: "Muito além do cadastro: anamnese inteligente, sugestões de fórmulas, comparação de exames e protocolos em uma experiência integrada. Inteligência clínica para a medicina de alta precisão e integrativa, com cada conduta sob validação médica.",
    },
    ctaPrimary: { en: "Plans / Request a presentation", pt: "Conhecer Planos / Solicitar Apresentação" },
    ctaSecondary: { en: "About licensing", pt: "Sobre o licenciamento" },
    stats: [
      { k: { en: "100%", pt: "100%" }, v: { en: "digital & signed", pt: "digital e assinado" } },
      { k: { en: "12", pt: "12" }, v: { en: "licensees per cohort", pt: "licenciados por safra" } },
      { k: { en: "1", pt: "1" }, v: { en: "physician decides", pt: "só médico decide" } },
    ] as { k: B; v: B }[],
  },

  manifesto: {
    eyebrow: { en: "Manifesto · From PADCOM", pt: "Manifesto · Da PADCOM" },
    titlePre: { en: "From a physician’s experience to ", pt: "Da experiência de um médico à " },
    titleGold: { en: "clinical intelligence", pt: "inteligência clínica" },
    titlePost: { en: " that accompanies care.", pt: " que acompanha o cuidado." },
    body: {
      en: "PAXMED was born within PADCOM through many years of medical work, study and engineering. Clinical experience becomes a comprehensive architecture: from intelligent anamnesis and formula suggestions to comparative laboratory results, protocols and continuity of care. Beyond recording information, it organises reasoning and simplifies high-precision and integrative medicine. Intelligence resides in the system’s own clinical rules; the decision remains with the physician.",
      pt: "O PAXMED nasce na PADCOM da união de muitos anos de trabalho médico, estudo e engenharia. A experiência do consultório se transforma em uma arquitetura abrangente: da anamnese inteligente à sugestão de fórmulas, dos exames comparativos aos protocolos e à continuidade do cuidado. Mais do que registrar informações, organiza o raciocínio e simplifica a rotina da medicina de alta precisão e integrativa. A inteligência está nas regras clínicas do próprio sistema; a decisão permanece com o médico.",
    },
  },

  features: {
    eyebrow: { en: "Features · Chapitre I", pt: "Recursos · Chapitre I" },
    titlePre: { en: "A system to operate. An engine to think. A platform to ", pt: "Um sistema para operar. Um motor para pensar. Uma plataforma para " },
    titleGold: { en: "grow", pt: "crescer" },
    titlePost: { en: ".", pt: "." },
    items: [
      {
        n: "01",
        title: { en: "Intelligent anamnesis and integrated care", pt: "Anamnese inteligente e cuidado integrado" },
        body: {
          en: "Anamnesis brings together complaints, history and clinical information to suggest formulas and care pathways. Clinical reasoning is embedded in the system’s own rules, rather than relying on generative AI. The physician reviews, adjusts and validates every suggestion, with prescriptions, laboratory results and protocols in one experience.",
          pt: "A anamnese reúne queixas, histórico e informações clínicas para sugerir fórmulas e caminhos de cuidado. O cérebro clínico está contido no sistema, em regras próprias — não depende de IA generativa para esse raciocínio. O médico avalia, ajusta e valida cada sugestão, com prescrição, exames e protocolos na mesma experiência.",
        },
      },
      {
        n: "02",
        title: { en: "Guided protocol launcher", pt: "Lançador guiado de protocolos" },
        body: {
          en: "You define substances, frequencies and dates. In a single command the protocol is created, sessions are validated and the nursing audit form is generated — ready for a sanitary inspection at any moment.",
          pt: "Você define substâncias, frequências e datas. Em um único comando, o protocolo é criado, as sessões validadas e o formulário de auditoria da enfermagem é gerado — pronto para uma fiscalização sanitária a qualquer momento.",
        },
      },
      {
        n: "03",
        title: { en: "Documents with national legal validity", pt: "Documento com validade jurídica nacional" },
        body: {
          en: "Every application generates an official clinical document digitally signed under the Brazilian legal standard — equivalent to a notarised signature, without paper. Archived, delivered by email and available in the patient's app.",
          pt: "Cada aplicação gera um documento clínico oficial assinado digitalmente no padrão jurídico brasileiro — equivalente ao reconhecimento de firma em cartório, sem papel. Arquivado, entregue por e-mail e disponível no app do cliente.",
        },
      },
      {
        n: "04",
        title: { en: "From laboratory report to clinical comparison", pt: "Do laudo à comparação clínica" },
        body: {
          en: "Patients upload reports through the portal, WhatsApp or Telegram. PAXMED renames files, extracts analytes and brings results together in a longitudinal comparison table. Each analyte is classified using physician- or clinic-defined ranges, or configured references for high-precision integrative medicine. Interpretation and clinical decisions always remain with the physician.",
          pt: "O paciente envia seus laudos pelo portal, WhatsApp ou Telegram. O PAXMED renomeia os arquivos, extrai os analitos e reúne os resultados em uma tabela comparativa ao longo do tempo. Cada analito é classificado em faixas pré-definidas pelo médico ou pela clínica, ou em referências configuradas de medicina integrativa de alta precisão. A interpretação e a conduta são sempre médicas.",
        },
      },
      {
        n: "05",
        title: { en: "Chronobiological messaging", pt: "Mensageria cronobiológica" },
        body: {
          en: "The system knows the biologically correct moment of each medication and sends the reminder at the right time. Patient adherence rises, secretarial rework falls, clinical outcomes appear.",
          pt: "O sistema conhece o momento biologicamente correto de cada medicamento e envia o lembrete na hora certa. Adesão do cliente sobe, retrabalho da secretária cai, resultado clínico aparece.",
        },
      },
      {
        n: "06",
        title: { en: "Quote console with three scenarios", pt: "Console de orçamento com três cenários" },
        body: {
          en: "Cash, deposit-and-instalments, and full instalments — fees already calculated, volume-discount ladder. The secretary presents. The patient chooses. You close without middleman spreadsheets.",
          pt: "À vista, entrada com parcelas e parcelado — taxas já calculadas, escada de desconto por volume. A secretária apresenta. O cliente escolhe. Você fecha sem intermediar planilhas.",
        },
      },
    ] as { n: string; title: B; body: B }[],
  },

  technology: {
    eyebrow: { en: "Intelligence · Chapitre II", pt: "Inteligência · Chapitre II" },
    titlePre: { en: "The ", pt: "O motor " },
    titleGold: { en: "PAXMED", pt: "PAXMED" },
    titlePost: { en: " engine — working while you consult.", pt: " — que trabalha enquanto você atende." },
    items: [
      {
        term: { en: "Systems-based clinical questionnaire", pt: "Questionário clínico por sistemas" },
        desc: { en: "intelligent anamnesis that organises history, complaints and clinical context, preparing formula and laboratory suggestions for physician review.", pt: "anamnese inteligente que organiza histórico, queixas e contexto clínico, preparando sugestões de fórmulas e exames para avaliação médica." },
      },
      {
        term: { en: "Clinical rules engine", pt: "Motor de regras clínicas" },
        desc: { en: "reasoning embedded in the system, without relying on generative AI for formula suggestions. Structured clinical rules; validation and final decisions belong to the physician.", pt: "raciocínio contido no próprio sistema, sem depender de IA generativa para sugerir fórmulas. Regras clínicas estruturadas; validação e decisão final do médico." },
      },
      {
        term: { en: "Clinical pathways by complaint", pt: "Caminhos clínicos por queixa" },
        desc: { en: "based on anamnesis, the system suggests formulas, laboratory tests and care options. The physician considers the context, adjusts and validates the decision.", pt: "a partir da anamnese, o sistema sugere fórmulas, exames e possibilidades de cuidado. O médico considera o contexto, ajusta e valida a conduta." },
      },
      {
        term: { en: "Integrative reference ranges", pt: "Faixas de referência integrativas" },
        desc: { en: "analytes classified in physician- or clinic-defined ranges, including configured references for high-precision and integrative medicine.", pt: "analitos classificados em faixas pré-definidas pelo médico ou pela clínica, incluindo referências configuradas de medicina de alta precisão e integrativa." },
      },
      {
        term: { en: "Chronobiological posology", pt: "Posologia cronobiológica" },
        desc: { en: "the engine knows the right moment for each medication in the day — the usage scheme and reminders come ready.", pt: "o motor conhece o momento certo de cada medicamento no dia — o esquema de uso e os lembretes saem prontos." },
      },
      {
        term: { en: "Longitudinal clinical evolution", pt: "Evolução clínica longitudinal" },
        desc: { en: "reports submitted through the portal, WhatsApp or Telegram are renamed and organised in a comparison table, making trends clearer for physician assessment.", pt: "laudos enviados pelo portal, WhatsApp ou Telegram são renomeados e organizados em tabela comparativa, tornando a evolução dos resultados mais nítida para a avaliação médica." },
      },
      {
        term: { en: "Full isolation between clinics", pt: "Isolamento total entre clínicas" },
        desc: { en: "each licensee operates in its own vault. No competitor sees, crosses or touches your data.", pt: "cada licenciado opera em cofre próprio. Nenhum concorrente enxerga, cruza ou toca seus dados." },
      },
      {
        term: { en: "Signature with national legal validity", pt: "Assinatura com validade jurídica nacional" },
        desc: { en: "clinical documents at the Brazilian recognition standard — equivalent to a notarised signature, without paper.", pt: "documentos clínicos com o padrão brasileiro de reconhecimento — equivalente a firma em cartório, sem papel." },
      },
    ] as { term: B; desc: B }[],
  },

  circle: {
    eyebrow: { en: "The Circle · Chapitre III", pt: "O Círculo · Chapitre III" },
    titlePre: { en: "Three steps, ", pt: "Três degraus, uma " },
    titleGold: { en: "one maison", pt: "só maison" },
    titlePost: { en: " — and a limited number of seats.", pt: " — e um número limitado de assentos." },
    lead: {
      en: "PAXMED is not sold in bulk. It is granted, under license, to a small cohort of physicians at a time. You do not choose to enter — you are invited. And once admitted, you acquire the rare right to decide who else will have access.",
      pt: "O PAXMED não é vendido em massa. É concedido, por licença, a uma pequena safra de médicos por vez. Você não escolhe entrar — é convidado. E, uma vez admitido, adquire o direito raro de decidir quem mais terá acesso.",
    },
    steps: [
      {
        title: { en: "I · The Referred", pt: "I · O Indicado" },
        lead: { en: "The door opens through someone already inside the Circle.", pt: "A porta se abre por quem já pertence ao Círculo." },
        body: {
          en: "PAXMED is not sold. It is granted. Receiving a letter of referral means that a licensed physician recognised in your clinic the same standard the maison demands: discretion, clinical excellence and the will to operate as a house, not as a consulting room. From there, your candidacy enters PAXMED's private review. No queue. No sales team. Only a careful decision.",
          pt: "O PAXMED não é vendido. É concedido. Receber uma carta de indicação significa que um médico licenciado reconheceu em sua clínica o mesmo padrão que a maison exige: discrição, excelência clínica e vontade de operar como uma casa, não como um consultório. A partir daí, sua candidatura entra para análise privada da PAXMED. Sem fila. Sem comercial. Apenas uma decisão cuidadosa.",
        },
      },
      {
        title: { en: "II · The Licensee", pt: "II · O Licenciado" },
        lead: { en: "Admitted, you receive a protected territory.", pt: "Admitido, você recebe um território protegido." },
        body: {
          en: "Each licensee occupies an exclusive micro-region: your patients, your protocols, your brand on every digitally-signed document. Access is lifetime, following every evolution of the PAXMED engine, with no upgrade fees. The system learns from your practice, but your data remains inaccessible to any other clinic — including those inside the Circle itself.",
          pt: "Cada licenciado ocupa uma micro-região exclusiva: seus clientes, seus protocolos, sua marca em cada documento assinado digitalmente. O acesso é vitalício às evoluções do motor PAXMED, sem taxas de upgrade. O sistema aprende com sua prática, mas seus dados permanecem inacessíveis a qualquer outra clínica — inclusive às do próprio Círculo.",
        },
      },
      {
        title: { en: "III · The Sub-licensor", pt: "III · O Sublicenciante" },
        lead: { en: "Admission unlocks a rare privilege: the right to refer.", pt: "A admissão abre um privilégio raro: o poder de indicar." },
        body: {
          en: "A PAXMED licensee may sub-license other clinics, provided each is approved by PAXMED. Every new referral you sponsor expands the network and generates a recurring participation over that clinic's license. Your clinical reputation ceases to be reputation alone: it becomes patrimony, income and legacy within the maison.",
          pt: "Um licenciado PAXMED pode sublicenciar outras clínicas, desde que aprovadas pela PAXMED. Cada nova indicação que você patrocina amplia a rede e gera uma participação recorrente sobre a licença daquela clínica. Sua reputação clínica deixa de ser apenas reputação: torna-se patrimônio, rendimento e legado dentro da maison.",
        },
      },
    ] as { title: B; lead: B; body: B }[],
    smallByChoice: {
      title: { en: "The Circle is small by choice — not by limitation.", pt: "O Círculo é pequeno por escolha — não por limitação." },
      body: {
        en: "We cap each cohort at twelve licensees so that every admission receives the engineering, support and curation attention the standard demands. Scarcity is not marketing. It is the only way to preserve what makes PAXMED valuable: being rare.",
        pt: "Limitamos cada safra a doze licenciados para que cada admissão receba a atenção da engenharia, do suporte e da curadoria que o padrão exige. A escassez não é marketing. É a única forma de manter o que torna o PAXMED valioso: ser raro.",
      },
      count: { en: "12", pt: "12" },
      unit: { en: "licensees per cohort", pt: "licenciados por safra" },
    },
  },

  testimonial: {
    quote: {
      en: "I was referred. I received access on a Wednesday. On Friday, I delivered the first legally-valid signed document to my patient. He looked at me differently. PAXMED is not software — it is what separates a clinic from a clinic-maison.",
      pt: "Fui indicado. Recebi o acesso em uma quarta-feira. Na sexta, entreguei o primeiro documento assinado com validade jurídica ao meu cliente. Ele me olhou de forma diferente. O PAXMED não é software — é o que separa uma clínica de uma maison clínica.",
    },
    name: { en: "Dr. Ricardo Almeida Ferreira", pt: "Dr. Ricardo Almeida Ferreira" },
    role: { en: "PAXMED Licensee · Integrative Medicine · Anti-Aging", pt: "Licenciado PAXMED · Medicina Integrativa · Anti-Aging" },
  },

  videos: {
    eyebrow: { en: "Voices of the Circle · Physicians and Clinics", pt: "Vozes do Círculo · Médicos e Clínicas" },
    titlePre: { en: "Hear from those who already ", pt: "Ouça de quem já " },
    titleGold: { en: "operate as a maison", pt: "opera como maison" },
    titlePost: { en: ".", pt: "." },
    items: [
      {
        id: "01",
        title: { en: "Testimony 01", pt: "Depoimento 01" },
        role: { en: "Physician", pt: "Médico(a)" },
        quote: {
          en: "From the first protocol to automated billing — in one week my clinic began operating like a maison.",
          pt: "Do primeiro protocolo à cobrança automática — em uma semana minha clínica passou a operar como uma maison.",
        },
      },
      {
        id: "02",
        title: { en: "Testimony 02", pt: "Depoimento 02" },
        role: { en: "Clinic Management", pt: "Gestão de Clínica" },
        quote: {
          en: "I never imagined a system the team would adopt with pleasure. Today no one opens another screen.",
          pt: "Nunca imaginei um sistema que a equipe adotasse por prazer. Hoje ninguém abre outra tela.",
        },
      },
      {
        id: "03",
        title: { en: "Testimony 03", pt: "Depoimento 03" },
        role: { en: "Healthcare Operations", pt: "Operação em Saúde" },
        quote: {
          en: "With every visit, the house's clinical database grows stronger. PAXMED turned data into patrimony.",
          pt: "A cada consulta, o banco clínico da casa fica mais forte. O PAXMED transformou dados em patrimônio.",
        },
      },
    ] as { id: string; title: B; role: B; quote: B }[],
    dotAria: { en: "Go to testimony", pt: "Ir para depoimento" },
    playAria: { en: "Play", pt: "Reproduzir" },
  },

  ecosystem: {
    eyebrow: { en: "Ecosystem · PADCOM", pt: "Ecossistema · PADCOM" },
    titlePre: { en: "These products are part of a ", pt: "Estes produtos fazem parte de um " },
    titleGold: { en: "larger ecosystem", pt: "ecossistema maior" },
    titlePost: { en: ".", pt: "." },
    body: {
      en: "PADCON Platform® is the corporate architecture that sustains PAXMED and PAXMED — unified identity, role-based security, permanent audit trails. Four sectors. Eighteen systems in development. Three in real production. One foundation.",
      pt: "A PADCON Platform® é a arquitetura corporativa que sustenta a PAXMED e o PAXMED — identidade unificada, segurança por cargo, trilhas de auditoria permanentes. Quatro setores. Dezoito sistemas em desenvolvimento. Três em produção real. Uma fundação só.",
    },
    cta: { en: "Meet PADCON Platform®", pt: "Conheça a PADCON Platform®" },
  },

  scarcity: {
    eyebrow: { en: "Current cohort · Doors closing soon", pt: "Safra atual · Portas fechadas em breve" },
    seats: { en: "12", pt: "12" },
    seatsLabel: { en: "licensees per cohort", pt: "licenciados por safra" },
    closingLabel: { en: "Candidacy closing", pt: "Fechamento da candidatura" },
    calculating: { en: "Calculating deadline…", pt: "Calculando prazo…" },
    slotLabels: {
      days: { en: "days", pt: "dias" },
      hours: { en: "hours", pt: "horas" },
      minutes: { en: "min", pt: "min" },
      seconds: { en: "sec", pt: "seg" },
    },
    body: {
      en: "Candidacies received after closing are considered only for the next cohort. Scarcity is not a sales strategy — it is the only way to preserve the experience and integrity of the Circle.",
      pt: "As candidaturas recebidas após o fechamento são avaliadas apenas para a próxima safra. A escassez não é estratégia de vendas — é a única maneira de preservar a experiência e a integridade do Círculo.",
    },
    cta: { en: "Request a presentation", pt: "Solicitar apresentação" },
  },

  cta: {
    eyebrow: { en: "Presentation Request", pt: "Solicitação de Apresentação" },
    titlePre: { en: "A conversation ", pt: "Uma conversa " },
    titleGold: { en: "behind closed doors", pt: "à porta fechada" },
    titlePost: { en: ".", pt: "." },
    lead: {
      en: "We admit up to twelve licensees per cohort. If you were referred — or believe your clinic's standard justifies a referral — send your request. PAXMED reviews each candidacy personally.",
      pt: "Recebemos até doze licenciados por safra. Médicos e clínicas interessados são bem-vindos: envie sua solicitação. A PAXMED analisa cada candidatura pessoalmente.",
    },
    submitted: {
      title: { en: "Your candidacy has been received.", pt: "Sua candidatura foi recebida." },
      body: {
        en: "A representative of PAXMED will contact you within 48 hours, privately, only if your candidacy advances to the next stage. Silence, if it occurs, is also a respectful answer.",
        pt: "Um responsável da PAXMED entrará em contato em até 48 horas, em caráter privado, apenas se sua candidatura avançar para a próxima etapa. O silêncio, se ocorrer, também é uma resposta respeitosa.",
      },
    },
    fields: {
      name: { en: "Full name", pt: "Nome completo" },
      namePh: { en: "Dr. First Last", pt: "Dr(a). Nome Sobrenome" },
      email: { en: "Professional email", pt: "Email profissional" },
      emailPh: { en: "you@clinic.com", pt: "voce@clinica.com.br" },
      phone: { en: "Phone / WhatsApp", pt: "Telefone / WhatsApp" },
      phonePh: { en: "+1 555 000-0000", pt: "(11) 90000-0000" },
      clinic: { en: "Clinic name", pt: "Nome da clínica" },
      clinicPh: { en: "Maison Integrative Clinic", pt: "Maison Clínica Integrativa" },
      specialty: { en: "Specialty", pt: "Especialidade" },
      volume: { en: "Injectable protocols / month", pt: "Protocolos injetáveis / mês" },
      referrer: { en: "Who referred you · and why", pt: "Quem o indicou · e por quê" },
      referrerPh: {
        en: "If referred, state the physician's name. If not, describe why your clinic fits the Circle standard — protocols, monthly volume, what sets it apart.",
        pt: "Conte-nos sobre sua clínica: protocolos realizados, volume mensal e o que deseja alcançar com o PAXMED.",
      },
      selectPh: { en: "Select…", pt: "Selecione…" },
      selectOptional: { en: "Select (optional)…", pt: "Selecione (opcional)…" },
    },
    specialties: [
      { en: "Integrative Medicine", pt: "Medicina Integrativa" },
      { en: "Aesthetics / Injectables", pt: "Estética / Injetáveis" },
      { en: "Longevity / Anti-Aging", pt: "Longevidade / Anti-Aging" },
      { en: "Orthomolecular", pt: "Ortomolecular" },
      { en: "Endocrinology", pt: "Endocrinologia" },
      { en: "Nutrology", pt: "Nutrologia" },
      { en: "Integrative Gynaecology", pt: "Ginecologia Integrativa" },
      { en: "Other", pt: "Outra" },
    ] as B[],
    volumes: [
      { en: "1 to 10", pt: "1 a 10" },
      { en: "11 to 30", pt: "11 a 30" },
      { en: "31 to 80", pt: "31 a 80" },
      { en: "81 to 200", pt: "81 a 200" },
      { en: "More than 200", pt: "Mais de 200" },
    ] as B[],
    confidential: { en: "Confidential review · Professional secrecy guaranteed", pt: "Análise confidencial · Sigilo profissional garantido" },
    submit: { en: "Send candidacy", pt: "Enviar candidatura" },
    sending: { en: "Sending…", pt: "Enviando…" },
    afterHint: { en: "Reply within 48 hours · Selected candidacies only", pt: "Resposta em até 48 horas · Apenas às candidaturas selecionadas" },
    terms: {
      title: { en: "Eligibility terms and consent", pt: "Termos de elegibilidade e consentimento" },
      items: [
        {
          en: "I declare that I am the physician technically responsible for a clinic in operation, with active CPF/CNPJ and professional registration.",
          pt: "Declaro ser médico responsável técnico por uma clínica em atividade, com CPF/CNPJ e registro profissional ativos.",
        },
        {
          en: "I confirm that this candidacy is reviewed privately and that access to PAXMED depends on a referral approved by PAXMED.",
          pt: "Confirmo que a candidatura é analisada de forma privada e que a implantação do PAXMED depende da aprovação da equipe PAXMED.",
        },
        {
          en: "I understand that the number of licensees is limited to 12 per cohort and that receiving no reply also means the Circle's standard has been preserved.",
          pt: "Entendo que o número de licenciados é limitado a 12 por safra e que o não recebimento de resposta também significa manutenção do padrão do Círculo.",
        },
      ] as B[],
      consent: {
        en: "I have read and agree to the use of the data above for eligibility review, contact regarding my candidacy and, if approved, activation of the PAXMED license, in accordance with LGPD. My data is treated in confidence, is not commercialised and may be requested for deletion at any time via ",
        pt: "Li e concordo com o uso dos dados acima para análise de elegibilidade, contato sobre minha candidatura e, se aprovado, ativação da licença PAXMED, conforme a LGPD. Seus dados são tratados em sigilo, não são comercializados e podem ser solicitados para exclusão a qualquer momento pelo email ",
      },
      email: { en: "contact@paxmed.com.br", pt: "contato@paxmed.com.br" },
    },
    toasts: {
      nameShort: { en: "Please provide your full name.", pt: "Informe seu nome completo." },
      email: { en: "Please provide a valid email.", pt: "Informe um email válido." },
      clinic: { en: "Please provide the clinic name.", pt: "Informe o nome da clínica." },
      specialty: { en: "Please select or enter the specialty.", pt: "Selecione ou informe a especialidade." },
      referrer: { en: "Please describe your protocol needs or who referred you.", pt: "Descreva sua necessidade em protocolos." },
      consent: { en: "You must accept the eligibility and LGPD consent terms.", pt: "É necessário aceitar os termos de elegibilidade e consentimento LGPD." },
      error: { en: "We couldn't submit right now. Please try again shortly.", pt: "Não foi possível enviar agora. Tente novamente em instantes." },
      success: { en: "Request received. We'll reply within 48 hours.", pt: "Solicitação recebida. Retornaremos em até 48 horas." },
    },
  },

  vitrine: {
    gate: {
      eyebrow: { en: "Private access", pt: "Acesso privado" },
      titlePre: { en: "The PAXMED experience is ", pt: "A experiência PAXMED é " },
      titleGold: { en: "by invitation", pt: "por convite" },
      titlePost: { en: ".", pt: "." },
      lead: {
        en: "To access PAXMED, identify yourself. The door opens once and stays open on this browser.",
        pt: "Para acessar o PAXMED, identifique-se. A porta abre uma vez e permanece aberta neste navegador.",
      },
      chooseTitle: { en: "Choose your entrance", pt: "Escolha sua entrada" },
      patientCard: { en: "Client", pt: "Cliente" },
      clinicCard: { en: "Clinic / Collaborator", pt: "Clínica / Colaborador" },
      collaboratorCard: { en: "I am a collaborator", pt: "Sou colaborador" },
      collaboratorLead: { en: "Access the clinical team experience.", pt: "Conheça a experiência da equipe da clínica." },
      patientLead: { en: "See how your clinical journey becomes simpler, safer and more elegant.", pt: "Veja como sua jornada clínica fica mais simples, segura e elegante." },
      clinicLead: { en: "See how the clinical engine operates prescriptions, protocols and documents.", pt: "Veja como o motor clínico opera prescrições, protocolos e documentos." },
      back: { en: "Back to the site", pt: "Voltar ao site" },
    },
    form: {
      nameLabel: { en: "Full name", pt: "Nome completo" },
      namePh: { en: "Your full name", pt: "Seu nome completo" },
      cpfLabel: { en: "CPF", pt: "CPF" },
      cpfPh: { en: "000.000.000-00", pt: "000.000.000-00" },
      cnpjLabel: { en: "CNPJ", pt: "CNPJ" },
      cnpjPh: { en: "00.000.000/0000-00", pt: "00.000.000/0000-00" },
      phoneLabel: { en: "Phone / WhatsApp", pt: "Telefone / WhatsApp" },
      phonePh: { en: "(00) 00000-0000", pt: "(00) 00000-0000" },
      submit: { en: "Open the door", pt: "Abrir a porta" },
      submitting: { en: "Opening…", pt: "Abrindo…" },
      patientTitle: { en: "Patient entrance", pt: "Entrada de paciente" },
      clinicTitle: { en: "Clinic entrance", pt: "Entrada de clínica" },
      consent: {
        en: "I agree to be contacted about PAXMED and to the processing of my data under LGPD.",
        pt: "Concordo em ser contactado sobre o PAXMED e no tratamento dos meus dados conforme a LGPD.",
      },
      toasts: {
        nameShort: { en: "Please provide your full name.", pt: "Informe o nome completo." },
        cpfInvalid: { en: "Invalid CPF. Check the 11 digits.", pt: "CPF inválido. Confira os 11 dígitos." },
        cnpjInvalid: { en: "Invalid CNPJ. Check the 14 digits.", pt: "CNPJ inválido. Confira os 14 dígitos." },
        phoneInvalid: { en: "Invalid phone. Use area code + number.", pt: "Telefone inválido. Use DDD + número." },
        consentRequired: { en: "You must accept the consent term to proceed.", pt: "É necessário aceitar o termo de consentimento para prosseguir." },
        configError: { en: "Access is currently unavailable. Please try again later.", pt: "O acesso está indisponível no momento. Tente novamente em breve." },
        rateLimited: { en: "Too many attempts. Please wait 1 minute.", pt: "Muitas tentativas. Aguarde 1 minuto." },
        botDetected: {
          en: "Please take a moment and try again.",
          pt: "Aguarde um instante e tente novamente.",
        },
      },
    },
    already: {
      title: { en: "You are already registered", pt: "Você já se registrou" },
      lead: {
        en: "This browser has already been granted access. Continue to your access or reset to try again on another device.",
        pt: "Este navegador já teve acesso liberado. Continue para seu acesso ou limpe para tentar novamente em outro dispositivo.",
      },
      reset: { en: "Reset access on this device", pt: "Limpar acesso neste dispositivo" },
    },
    content: {
      eyebrow: { en: "Welcome to your private access", pt: "Bem-vindo ao seu acesso privado" },
      title: { en: "The Circle is open for you", pt: "O Círculo está aberto para você" },
      patient: {
        body: {
          en: "From the moment you schedule your appointment, PAXMED prepares your clinical pathway. Your doctor receives an integrated cockpit, your documents are signed with legal validity and your reminders arrive at the biologically correct time.",
          pt: "Desde o momento em que você agenda sua consulta, o PAXMED prepara seu caminho clínico. Seu médico recebe um cockpit integrado, seus documentos são assinados com validade jurídica e seus lembretes chegam no momento biologicamente correto.",
        },
        cta: { en: "Schedule a private presentation", pt: "Agendar uma apresentação privada" },
      },
      clinic: {
        body: {
          en: "PAXMED turns your clinic into a maison: unified prescription, guided protocols, legally valid documents, laboratory evolution and a billing console with three scenarios. Everything in one screen, one decision at a time.",
          pt: "O PAXMED transforma sua clínica em uma maison: prescrição unificada, protocolos guiados, documentos com validade jurídica, evolução laboratorial e console de orçamento com três cenários. Tudo em uma tela, uma decisão de cada vez.",
        },
        cta: { en: "Request a presentation", pt: "Solicitar apresentação" },
      },
    },
  },

  planos: {
    eyebrow: { en: "Values & Licensing · Chapitre IV", pt: "Valores & Licenciamento · Chapitre IV" },
    titlePre: { en: "The value of ", pt: "O valor de " },
    titleGold: { en: "operating as a maison", pt: "operar como maison" },
    titlePost: { en: ".", pt: "." },
    lead: {
      en: "PAXMED is granted by license, never sold in bulk. The value is defined with the clinic — protocol volume, the number of physicians and the reach of the license — and presented privately, before any charge.",
      pt: "O PAXMED é concedido por licença, nunca vendido em massa. O valor é definido com a clínica — volume de protocolos, número de médicos e o alcance da licença — e apresentado em caráter privado, antes de qualquer cobrança.",
    },
    priceLabel: { en: "Value", pt: "Valor" },
    priceValue: { en: "On request", pt: "Sob consulta" },
    priceNote: {
      en: "presented privately, per clinic",
      pt: "apresentado em caráter privado, por clínica",
    },
    tiers: [
      {
        badge: { en: "Cohort 01 · 12 seats", pt: "Safra 01 · 12 assentos" },
        title: { en: "Founder License", pt: "Licença Fundador" },
        lead: {
          en: "For the physicians who enter the first cohort and set the house's standard.",
          pt: "Para os médicos que entram na primeira safra e definem o padrão da casa.",
        },
        items: [
          {
            en: "Founder commercial condition, informed before any charge.",
            pt: "Condição comercial de fundador, informada antes de qualquer cobrança.",
          },
          {
            en: "Lifetime access to every evolution of the PAXMED engine, with no upgrade fees.",
            pt: "Acesso vitalício a cada evolução do motor PAXMED, sem taxas de upgrade.",
          },
          {
            en: "Exclusive micro-region: your patients, your protocols, your brand on every signed document.",
            pt: "Micro-região exclusiva: seus pacientes, seus protocolos, sua marca em cada documento assinado.",
          },
          {
            en: "Assisted implantation with the engineering team.",
            pt: "Implantação assistida com a equipe de engenharia.",
          },
        ] as B[],
      },
      {
        badge: { en: "By referral", pt: "Por indicação" },
        title: { en: "PAXMED License", pt: "Licença PAXMED" },
        lead: {
          en: "The full clinical engine, operating inside your own vault.",
          pt: "O motor clínico completo, operando dentro do seu próprio cofre.",
        },
        items: [
          {
            en: "Systems-based clinical questionnaire and clinical pathways by complaint.",
            pt: "Questionário clínico por sistemas e caminhos clínicos por queixa.",
          },
          {
            en: "Laboratory reports compared over time, in physician-configured reference ranges.",
            pt: "Laudos laboratoriais comparados ao longo do tempo, em faixas de referência configuradas pelo médico.",
          },
          {
            en: "Clinical documents with national legal validity.",
            pt: "Documentos clínicos com validade jurídica nacional.",
          },
          {
            en: "Total isolation between clinics — no competitor sees, crosses or touches your data.",
            pt: "Isolamento total entre clínicas — nenhum concorrente enxerga, cruza ou toca seus dados.",
          },
        ] as B[],
      },
      {
        badge: { en: "After admission", pt: "Após a admissão" },
        title: { en: "Sub-licensor License", pt: "Licença Sublicenciante" },
        lead: {
          en: "The rare privilege of deciding who else may enter — and earning from it.",
          pt: "O privilégio raro de decidir quem mais entra — e de receber por isso.",
        },
        items: [
          {
            en: "The right to refer other clinics, each approved personally by PAXMED.",
            pt: "Direito de indicar outras clínicas, cada uma aprovada pessoalmente pela PAXMED.",
          },
          {
            en: "Recurring participation over the license of every clinic you sponsor.",
            pt: "Participação recorrente sobre a licença de cada clínica que você patrocina.",
          },
          {
            en: "Your clinical reputation becomes patrimony, income and legacy inside the maison.",
            pt: "Sua reputação clínica se torna patrimônio, rendimento e legado dentro da maison.",
          },
        ] as B[],
      },
    ] as { badge: B; title: B; lead: B; items: B[] }[],
    separateTitle: { en: "Sold separately", pt: "À parte" },
    separateBody: {
      en: "PAXCARE is a personal B2C app, contracted directly by the patient: your tests and your medical records in one place, with you deciding what to share and with whom.",
      pt: "O PAXCARE é um app pessoal B2C, contratado diretamente pelo paciente: seus exames e o seu prontuário em um só lugar, com você decidindo o que compartilhar e com quem.",
    },
    seats: { en: "12", pt: "12" },
    seatsLabel: { en: "licensees per cohort", pt: "licenciados por safra" },
    closingLabel: { en: "Current cohort · doors closing soon", pt: "Safra atual · portas fechadas em breve" },
    ctaPrimary: { en: "Request an invitation", pt: "Solicitar convite" },
    ctaSecondary: { en: "Speak with PAXMED", pt: "Falar com a PAXMED" },
    backHome: { en: "Back to the beginning", pt: "Voltar ao início" },
  },

  footer: {
    tagline: {
      en: "A PAXMED product — a PADCOM company. Granted by referral, kept by standard.",
      pt: "Um produto PAXMED — uma empresa PADCOM. Exclusividade e alta precisão para a medicina integrativa.",
    },
    domain: { en: "paxmed.com.br", pt: "paxmed.com.br" },
    email: { en: "contact@paxmed.com.br", pt: "contato@paxmed.com.br" },
    established: { en: "Établi 2026", pt: "Établi 2026" },
    place: { en: "São Paulo · Brazil", pt: "São Paulo · Brasil" },
    rights: { en: "© 2026 PAXMED · All rights reserved", pt: "© 2026 PAXMED · Todos os direitos reservados" },
    signature: { en: "Made with precision", pt: "Feito com precisão" },
    columns: {
      house: {
        title: { en: "The House", pt: "A Casa" },
        lines: [
          { en: "PAXMED · Clinical Intelligence", pt: "PAXMED · Inteligência Clínica" },
          { en: "High-precision medicine", pt: "Medicina de alta precisão" },
          { en: "Integrative clinical perspective", pt: "Olhar clínico integrativo" },
          { en: "São Paulo · Brazil · 2026", pt: "São Paulo · Brasil · 2026" },
        ],
      },
      contact: {
        title: { en: "Private Office", pt: "Escritório Privado" },
        lines: [
          { en: "paxmed.com.br", pt: "paxmed.com.br" },
          { en: "contact@paxmed.com.br", pt: "contato@paxmed.com.br" },
          { en: "Av. Brigadeiro Faria Lima, 3477", pt: "Av. Brigadeiro Faria Lima, 3477" },
          { en: "Itaim Bibi · São Paulo · SP", pt: "Itaim Bibi · São Paulo · SP" },
        ],
      },
      standards: {
        title: { en: "Principles", pt: "Padrões" },
        lines: [
          { en: "Physician-validated decisions", pt: "Condutas sob validação médica" },
          { en: "Configurable clinical references", pt: "Referências clínicas configuráveis" },
          { en: "Privacy as a principle", pt: "Privacidade como princípio" },
          { en: "Precision throughout care", pt: "Precisão em cada etapa do cuidado" },
        ],
      },
      register: {
        title: { en: "The Experience", pt: "A Experiência" },
        lines: [
          { en: "Intelligent anamnesis", pt: "Anamnese inteligente" },
          { en: "Comparative laboratory results", pt: "Exames em perspectiva comparativa" },
          { en: "Integrated clinical protocols", pt: "Protocolos clínicos integrados" },
          { en: "Licensing with personal attention", pt: "Licenciamento com atenção individual" },
        ],
      },
    },
  },
} as const;

export type Bilingual = { en: string; pt: string };