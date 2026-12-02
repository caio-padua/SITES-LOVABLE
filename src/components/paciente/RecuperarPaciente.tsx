import { EstadoPaciente, PacienteCartao } from "./PacienteBasicos";
import { SelecaoCanal } from "./SelecaoPaciente";
import { formatEntryIdentifier } from "@/lib/entry-input";
import { pacienteComumTextos, recuperarPacienteTextos, texto, type CanalCodigo, type EstadoVisual, type Idioma } from "./paciente.textos";

export function RecuperarPaciente({ idioma, identificador, canal, estado = "normal", onIdentificadorChange, onCanalChange, onSubmit, onVoltar }: {
  idioma: Idioma;
  identificador: string;
  canal: CanalCodigo;
  estado?: EstadoVisual;
  onIdentificadorChange: (valor: string) => void;
  onCanalChange: (canal: CanalCodigo) => void;
  onSubmit: () => void;
  onVoltar: () => void;
}) {
  const t = recuperarPacienteTextos;
  const desabilitado = estado === "carregando" || estado === "bloqueado";
  return (
    <PacienteCartao titulo={texto(t.title, idioma)} idioma={idioma}>
      <form className="pax-pac-form" onSubmit={(event) => { event.preventDefault(); if (!desabilitado) onSubmit(); }} noValidate>
        <label className="block" htmlFor="pax-pac-recuperar-identificador">
          <span className="pax-pac-label">{texto(t.identifier, idioma)}</span>
          <div className="parxis-login-field pax-pac-input-wrap">
            <input id="pax-pac-recuperar-identificador" type="text" autoComplete="username" maxLength={254} value={identificador} onChange={(event) => onIdentificadorChange(formatEntryIdentifier(event.target.value))} disabled={desabilitado} />
          </div>
        </label>
        <section aria-labelledby="pax-pac-recuperar-canal">
          <h2 id="pax-pac-recuperar-canal" className="pax-pac-section-title">{texto(t.channel, idioma)}</h2>
          <SelecaoCanal idioma={idioma} valor={canal} onChange={onCanalChange} desabilitado={desabilitado} />
        </section>
        <button type="submit" className="parxis-btn parxis-btn-primary pax-pac-primary" disabled={desabilitado}>
          <span>{estado === "carregando" ? texto(pacienteComumTextos.loading, idioma) : texto(t.submit, idioma)}</span>
        </button>
      </form>
      <EstadoPaciente estado={estado} idioma={idioma} erro={texto(t.error, idioma)} sucesso={texto(t.sent, idioma)} />
      <div className="pax-pac-links"><button type="button" className="pax-pac-link" onClick={onVoltar}>{texto(t.back, idioma)}</button></div>
    </PacienteCartao>
  );
}
