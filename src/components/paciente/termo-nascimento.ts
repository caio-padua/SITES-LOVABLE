import type { Idioma } from "./paciente.textos";

// Fallback term; the Manager may supply its approved version via textoTermo.
export const termoNascimentoMinuta: Record<Idioma, string> = {
  pt: `TERMO DE OPÇÃO DE ACESSO · PAXCARE

1. Objeto
Este termo trata da opção de entrar no aplicativo PAXCARE usando apenas a data de nascimento. O PAXCARE é um aplicativo independente de cuidado pessoal, sem vínculo com clínicas ou com o PAXMED. Este aceite não é consentimento para procedimento médico.

2. Riscos do acesso por data de nascimento
A data de nascimento pode ser conhecida por familiares ou terceiros e não tem a mesma proteção de uma senha. Essa opção aumenta o risco de acesso indevido às suas informações de saúde, como exames e prontuário. Recomendamos manter uma senha exclusiva.

3. Escolha livre
A opção é facultativa. Você pode cancelar e continuar com senha a qualquer momento, sem prejuízo. A mudança de método exige confirmação de identidade por um canal já validado. Não compartilhe códigos e encerre a sessão em aparelhos de outras pessoas.

4. Dados pessoais e de saúde
Seus dados de identificação são tratados apenas para manter sua conta. Dados de saúde são dados pessoais sensíveis e são tratados conforme o art. 11 da Lei Geral de Proteção de Dados (Lei nº 13.709/2018). A escolha do método de entrada não autoriza publicidade nem compartilhamento dos seus dados.

5. Seus direitos
Você pode solicitar confirmação do tratamento, acesso, correção e os demais direitos previstos no art. 18 da LGPD, além de revogar seu consentimento de forma gratuita. Dúvidas: contato@paxmed.com.br.

6. Registro da sua escolha
O PAXCARE registra a data, a versão deste termo e a confirmação da sua identidade. Você pode consultar este termo e alterar sua opção em "Meu acesso".

7. Declaração
Ao marcar a opção, declaro que li e compreendi os riscos e que posso voltar a usar senha quando quiser.`,
  en: `ACCESS OPTION TERM · PAXCARE

1. Purpose
This term covers the option of signing in to the PAXCARE app using only your date of birth. PAXCARE is an independent personal-care app, with no ties to clinics or to PAXMED. This acceptance is not consent to any medical procedure.

2. Risks of date-of-birth access
Your date of birth may be known to relatives or other people and is not as protected as a password. This option increases the risk of unauthorized access to your health information, such as exams and records. We recommend keeping a unique password.

3. Voluntary choice
This option is optional. You may cancel and continue with a password at any time, without loss. Changing your method requires identity confirmation through an already validated channel. Do not share codes, and sign out on other people's devices.

4. Personal and health data
Your identification data is processed only to maintain your account. Health data is sensitive personal data and is processed under Article 11 of Brazil's General Data Protection Law (Law 13,709/2018). Choosing a sign-in method does not authorize advertising or sharing of your data.

5. Your rights
You may request confirmation of processing, access, correction and the other rights under Article 18 of the LGPD, and withdraw consent free of charge. Questions: contact@paxmed.com.br.

6. Recording your choice
PAXCARE records the date, the version of this term and the confirmation of your identity. You can review this term and change your option in "My access".

7. Declaration
By checking the option, I declare that I have read and understood the risks and that I may return to using a password whenever I wish.`,
};

export const termoNascimentoFontes = [
  { label: "LGPD · Lei nº 13.709/2018", url: "https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm" },
  { label: "ANPD · Guia de segurança da informação", url: "https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/guia-orientativo-sobre-seguranca-da-informacao-para-agentes-de-tratamento-de-pequeno-porte" },
  { label: "Lovable · Privacy", url: "https://lovable.dev/privacy" },
  { label: "Google · Privacy", url: "https://policies.google.com/privacy" },
] as const;