import { useEffect, useState } from "react";
import { AvisoDemonstracao, EstadoPaciente, PacienteCartao } from "./PacienteBasicos";
import { CodigoAcesso } from "./CodigoAcesso";
import { SelecaoCanal } from "./SelecaoPaciente";
import { confirmarPacienteTextos, pacienteComumTextos, texto, type CanalCodigo, type EstadoVisual, type Idioma } from "./paciente.textos";

export function ConfirmarPaciente({ idioma, codigo, canal, estado = "normal", onCodigoChange, onCanalChange, onConfirm, onResend }: {
  idioma: Idioma;
  codigo: string;
  canal: CanalCodigo;
  estado?: EstadoVisual;
  onCodigoChange: (codigo: string) => void;
  onCanalChange: (canal: CanalCodigo) => void;
  onConfirm: () => void;
  onResend: () => void;
}) {
  const t = confirmarPacienteTextos;
  const [segundos, setSegundos] = useState(60);
  const desabilitado = estado === "carregando" || estado === "bloqueado";
  useEffect(() => {
    if (segundos <= 0) return;
    const timer = window.setInterval(() => setSegundos((atual) => Math.max(0, atual - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [segundos > 0]);

  return (
    <PacienteCartao titulo={texto(t.title, idioma)} idioma={idioma}>
      <AvisoDemonstracao idioma={idioma} />
      <p className="pax-pac-lead">{texto(t.sent, idioma)} <strong>{texto(pacienteComumTextos.channels[canal], idioma)}</strong>.</p>
      <form aria-busy={estado === "carregando"} onSubmit={(event) => { event.preventDefault(); if (!desabilitado) onConfirm(); }} noValidate>
        <CodigoAcesso idioma={idioma} valor={codigo} onChange={onCodigoChange} desabilitado={desabilitado} />
        <button type="submit" className="parxis-btn parxis-btn-primary pax-pac-primary" disabled={desabilitado}>
          <span>{estado === "carregando" ? texto(pacienteComumTextos.loading, idioma) : texto(t.confirm, idioma)}</span>
        </button>
      </form>
      <EstadoPaciente estado={estado} idioma={idioma} erro={texto(t.error, idioma)} sucesso={texto(t.success, idioma)} bloqueado={texto(t.blocked, idioma)} />
      <p className="pax-pac-resend">
        <button type="button" className="pax-pac-link" disabled={segundos > 0 || desabilitado} onClick={() => { setSegundos(60); onResend(); }}>
          {segundos > 0 ? `${texto(t.resendIn, idioma)} ${segundos} ${texto(t.seconds, idioma)}` : texto(t.resend, idioma)}
        </button>
      </p>
      <section aria-labelledby="pax-pac-trocar-canal" className="mt-6">
        <h2 id="pax-pac-trocar-canal" className="pax-pac-section-title">{texto(t.changeChannel, idioma)}</h2>
        <SelecaoCanal idioma={idioma} valor={canal} onChange={onCanalChange} desabilitado={desabilitado} />
      </section>
    </PacienteCartao>
  );
}
