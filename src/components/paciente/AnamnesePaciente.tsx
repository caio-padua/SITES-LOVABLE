import { AvisoPrivacidade, EstadoPaciente, PacienteCartao } from "./PacienteBasicos";
import { anamnesePacienteTextos, pacienteComumTextos, texto, type EstadoVisual, type Idioma } from "./paciente.textos";

export function AnamnesePaciente({ idioma, nome, minutos, progresso, rascunho, estado = "normal", onPrimary, onArea }: {
  idioma: Idioma;
  nome: string;
  minutos: number;
  progresso: number;
  rascunho: boolean;
  estado?: EstadoVisual;
  onPrimary: () => void;
  onArea: () => void;
}) {
  const t = anamnesePacienteTextos;
  const desabilitado = estado === "carregando" || estado === "bloqueado";
  const progressoSeguro = Math.min(100, Math.max(0, progresso));
  return (
    <PacienteCartao titulo={texto(t.title, idioma)} idioma={idioma} tituloDestaque subtitulo={idioma === "pt" ? "Questionário de saúde" : "Health questionnaire"}>
      <div className="pax-pac-anam-hello"><p className="pax-pac-lead">{texto(t.hello, idioma)} <strong>{nome}</strong></p>
      <p className="pax-pac-lead mt-1">{texto(t.summaryBefore, idioma)} {minutos} {texto(t.summaryAfter, idioma)}</p></div>
      <div className="pax-pac-anam-progress">
        <div className="pax-pac-progress-label"><span>{texto(t.progress, idioma)}</span><span className="pax-pac-progress-value">{progressoSeguro}%</span></div>
        <div className="pax-pac-progress" role="progressbar" aria-label={texto(t.progress, idioma)} aria-valuemin={0} aria-valuemax={100} aria-valuenow={progressoSeguro}>
          <span style={{ width: `${progressoSeguro}%` }} />
        </div>
        <ol className="pax-pac-steps">
          {t.steps.map((passo, i) => {
            const limite = ((i + 1) / t.steps.length) * 100;
            const inicio = (i / t.steps.length) * 100;
            const status = progressoSeguro >= limite ? "done" : progressoSeguro > inicio || (progressoSeguro === inicio && i > 0 && progressoSeguro > 0) ? "current" : "todo";
            return (
              <li key={passo.pt} className={`pax-pac-step pax-pac-step--${status}`}>
                <span className="pax-pac-step-dot" aria-hidden="true">{status === "done" ? "✓" : i + 1}</span>
                <span className="pax-pac-step-name">{texto(passo, idioma)}</span>
              </li>
            );
          })}
        </ol>
      </div>
      <button type="button" className="parxis-btn parxis-btn-primary pax-pac-primary mt-6" onClick={onPrimary} disabled={desabilitado}>
        <span>{estado === "carregando" ? texto(pacienteComumTextos.loading, idioma) : rascunho ? texto(t.continue, idioma) : texto(t.start, idioma)}</span>
      </button>
      <EstadoPaciente estado={estado} idioma={idioma} erro={texto(t.error, idioma)} sucesso={texto(t.success, idioma)} />
      <div className="pax-pac-links"><button type="button" className="pax-pac-link" onClick={onArea}>{texto(t.myArea, idioma)}</button></div>
      <AvisoPrivacidade>{texto(t.privacy, idioma)}</AvisoPrivacidade>
    </PacienteCartao>
  );
}
