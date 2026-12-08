import type { Idioma } from "./paciente.textos";

// Shared owner-approved display text; Manager may override it via textoTermo.
export const termoNascimentoVersao = "1.1";

export const termoNascimentoMinuta: Record<Idioma, string> = {
  pt: `TERMO DE LIVRE ESCOLHA DA MODALIDADE DE ACESSO — PAXCARE

1. Autonomia e liberdade de escolha
O PAXCARE é um aplicativo independente de cuidado pessoal, de uma empresa B2C dedicada a reunir exames e prontuário em um só lugar. Respeita a autonomia e a liberdade de escolha de seus usuários, disponibilizando duas modalidades de acesso à área pessoal: senha cadastrada ou acesso simplificado por data de nascimento, observadas as validações de segurança da plataforma. Este aceite trata somente da modalidade de acesso; não constitui consentimento para procedimentos médicos nem autorização geral para o tratamento de dados de saúde.

2. Segurança e proteção de dados
Independentemente da modalidade escolhida, o PAXCARE mantém seu compromisso com a segurança, a integridade, a privacidade e a confidencialidade dos dados pessoais e de saúde. A legislação exige medidas técnicas e administrativas adequadas aos riscos, incluindo proteção das informações durante sua transmissão e controles que restrinjam o acesso aos registros às pessoas autorizadas. Nenhuma modalidade de acesso elimina todos os riscos de segurança.

3. Ciência dos riscos e responsabilidade
O usuário declara estar ciente de que a utilização da data de nascimento oferece menor segurança de autenticação quando comparada à senha pessoal, uma vez que essa informação poderá ser conhecida por terceiros. Essa escolha aumenta o risco de acesso indevido às suas informações de saúde, como exames e prontuário.

A escolha dessa modalidade é livre, consciente e voluntária, não afastando as obrigações legais do PAXCARE relacionadas à proteção dos dados pessoais e de saúde. Recomendamos uma senha exclusiva. Não compartilhe códigos e encerre a sessão em aparelhos de outras pessoas.

4. Fundamentação jurídica
Este termo fundamenta-se na Lei Geral de Proteção de Dados — Lei Federal nº 13.709/2018, especialmente nos seguintes dispositivos:

• Art. 2º, II: autodeterminação informativa.
• Art. 6º: princípios do tratamento, incluindo transparência, segurança e prevenção.
• Arts. 7º e 8º: bases legais do tratamento de dados pessoais e requisitos do consentimento, quando aplicável.
• Art. 9º: direito à informação clara e acessível.
• Art. 11: bases legais e proteção dos dados pessoais sensíveis, incluindo informações de saúde.
• Arts. 17 e 18: titularidade dos dados, liberdade, privacidade e direitos do usuário.
• Arts. 46 e 49: medidas técnicas e administrativas destinadas à segurança das informações.

5. Direitos do usuário e revogação da escolha
O usuário poderá, a qualquer momento e sem custos, retornar à modalidade de acesso por senha, alterar sua preferência e exercer os direitos assegurados pela LGPD, inclusive solicitar confirmação do tratamento, acesso, correção, portabilidade e exclusão dos seus dados, quando legalmente cabível. A mudança da modalidade de acesso exige confirmação de identidade por um canal já validado. Este aceite não autoriza publicidade nem compartilhamento indiscriminado dos dados.

6. Registro eletrônico da manifestação de vontade
A escolha do usuário será registrada eletronicamente, incluindo a data, o horário, a confirmação da identidade e a versão deste termo. Uma cópia ficará disponível em sua área pessoal, em "Meu acesso", e será encaminhada ao e-mail cadastrado.

7. Declaração expressa de livre vontade
Declaro que li, compreendi e estou ciente das diferenças de segurança entre as modalidades de acesso disponibilizadas pelo PAXCARE.

Por minha livre e espontânea vontade, opto pelo acesso simplificado por data de nascimento, reconhecendo os riscos inerentes a essa escolha e sabendo que poderei retornar ao acesso por senha a qualquer momento.

Minha decisão não representa renúncia aos direitos assegurados pela legislação brasileira.

PAXCARE — Sua saúde, com você.
Termo de livre escolha da modalidade de acesso — Versão ${termoNascimentoVersao}.`,
  en: `TERMS OF FREE CHOICE OF ACCESS METHOD — PAXCARE

1. Autonomy and freedom of choice
PAXCARE is an independent personal-care app from a B2C company dedicated to bringing exams and medical records together in one place. It respects its users' autonomy and freedom of choice, offering two methods of access to their personal area: a registered password or simplified access using their date of birth, subject to the platform's security checks. This acceptance concerns only the access method; it is not consent to medical procedures or a general authorization to process health data.

2. Security and data protection
Regardless of the method chosen, PAXCARE maintains its commitment to the security, integrity, privacy and confidentiality of personal and health data. The law requires technical and administrative measures appropriate to the risks, including protection of information in transit and controls restricting access to records to authorized people. No access method eliminates all security risks.

3. Awareness of risks and responsibility
The user acknowledges that using a date of birth provides less authentication security than a personal password, because this information may be known to other people. This choice increases the risk of unauthorized access to health information, including exams and medical records.

This choice is free, informed and voluntary and does not remove PAXCARE's legal obligations to protect personal and health data. We recommend a unique password. Do not share codes, and sign out on other people's devices.

4. Legal basis
These terms are based on Brazil's General Data Protection Law — Federal Law No. 13,709/2018, particularly:

• Article 2, II: informational self-determination.
• Article 6: processing principles, including transparency, security and prevention.
• Articles 7 and 8: legal bases for personal data processing and consent requirements, where applicable.
• Article 9: the right to clear and accessible information.
• Article 11: legal bases and protection for sensitive personal data, including health information.
• Articles 17 and 18: data ownership, freedom, privacy and user rights.
• Articles 46 and 49: technical and administrative information-security measures.

5. User rights and withdrawal of the choice
Users may return to password access at any time and free of charge, change their preference and exercise their rights under the LGPD, including requesting confirmation of processing, access, correction, portability and deletion of their data where legally applicable. Changing the access method requires identity confirmation through an already validated channel. This acceptance does not authorize advertising or indiscriminate data sharing.

6. Electronic recording of the choice
The user's choice will be recorded electronically, including the date, time, identity confirmation and version of these terms. A copy will be available in the personal area under "My access" and sent to the registered email address.

7. Express declaration of free choice
I declare that I have read, understood and am aware of the security differences between the access methods offered by PAXCARE.

Of my own free will, I choose simplified access using my date of birth, acknowledge the risks of this choice and understand that I may return to password access at any time.

My decision does not waive any rights guaranteed by Brazilian law.

PAXCARE — Your health, with you.
Terms of free choice of access method — Version ${termoNascimentoVersao}.`,
};

export const termoNascimentoFontes = [
  { label: "LGPD · Lei nº 13.709/2018", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm" },
  { label: "ANPD · Guia de segurança da informação", url: "https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-sobre-seguranca-da-informacao-para-agentes-de-tratamento-de-pequeno-porte" },
  { label: "Lovable · Privacy", url: "https://lovable.dev/privacy" },
  { label: "Google · Privacy", url: "https://policies.google.com/privacy" },
] as const;