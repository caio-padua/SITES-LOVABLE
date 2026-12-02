import { AvisoDemonstracao, EstadoPaciente, PacienteCartao, RegrasSenhaVisuais } from "./PacienteBasicos";
import { CampoSenha } from "./CampoSenha";
import { novaSenhaPacienteTextos, pacienteComumTextos, texto, type EstadoVisual, type Idioma } from "./paciente.textos";
import { verificarRegrasSenha } from "./paciente.utils";

export function NovaSenhaPaciente({ idioma, senha, confirmacao, estado = "normal", onSenhaChange, onConfirmacaoChange, onSubmit }: {
  idioma: Idioma;
  senha: string;
  confirmacao: string;
  estado?: EstadoVisual;
  onSenhaChange: (valor: string) => void;
  onConfirmacaoChange: (valor: string) => void;
  onSubmit: () => void;
}) {
  const t = novaSenhaPacienteTextos;
  const desabilitado = estado === "carregando" || estado === "bloqueado";
  const regras = verificarRegrasSenha(senha, confirmacao);
  return (
    <PacienteCartao titulo={texto(t.title, idioma)} idioma={idioma}>
      <AvisoDemonstracao idioma={idioma} />
      <p className="pax-pac-lead">{texto(t.lead, idioma)}</p>
      <form className="pax-pac-form mt-6" onSubmit={(event) => { event.preventDefault(); if (!desabilitado) onSubmit(); }} noValidate>
        <CampoSenha idioma={idioma} rotulo={texto(t.password, idioma)} valor={senha} onChange={onSenhaChange} autoComplete="new-password" desabilitado={desabilitado} />
        <CampoSenha idioma={idioma} rotulo={texto(t.confirm, idioma)} valor={confirmacao} onChange={onConfirmacaoChange} autoComplete="new-password" desabilitado={desabilitado} />
        <RegrasSenhaVisuais idioma={idioma} regras={regras} titulo={texto(t.rulesTitle, idioma)} itens={{ minimo: t.minimum, maiuscula: t.uppercase, especial: t.special, coincide: t.match }} />
        <button type="submit" className="parxis-btn parxis-btn-primary pax-pac-primary" disabled={desabilitado}>
          <span>{estado === "carregando" ? texto(pacienteComumTextos.loading, idioma) : texto(t.submit, idioma)}</span>
        </button>
      </form>
      <EstadoPaciente estado={estado} idioma={idioma} erro={texto(t.error, idioma)} sucesso={texto(t.success, idioma)} />
    </PacienteCartao>
  );
}
