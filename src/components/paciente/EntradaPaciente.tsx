import { EstadoPaciente, PacienteCartao } from "./PacienteBasicos";
import { CampoSenha } from "./CampoSenha";
import { CartoesSegurancaPaxmed } from "./CartoesSegurancaPaxmed";
import { mascaraNascimento } from "./paciente.utils";
import { formatEntryIdentifier } from "@/lib/entry-input";
import {
  entradaPacienteTextos,
  pacienteComumTextos,
  texto,
  type EstadoVisual,
  type Idioma,
  type MetodoAcesso,
  type segurancaTextos,
} from "./paciente.textos";

export type EntradaPacienteProps = {
  modeloAssinatura?: boolean;
  idioma: Idioma;
  etapa: 1 | 2;
  identificador: string;
  nome: string;
  metodoAcesso: MetodoAcesso;
  credencial: string;
  estado?: EstadoVisual;
  textosSeguranca: typeof segurancaTextos;
  rodapeLegal: string;
  onIdentificadorChange: (valor: string) => void;
  onCredencialChange: (valor: string) => void;
  onContinuar: () => void;
  onEntrar: () => void;
  onForgot: () => void;
  onPrimeiroAcesso: () => void;
  onInicio: () => void;
};

export function EntradaPaciente({
  modeloAssinatura = false,
  idioma,
  etapa,
  identificador,
  nome,
  metodoAcesso,
  credencial,
  estado = "normal",
  textosSeguranca,
  rodapeLegal,
  onIdentificadorChange,
  onCredencialChange,
  onContinuar,
  onEntrar,
  onForgot,
  onPrimeiroAcesso,
  onInicio,
}: EntradaPacienteProps) {
  const t = entradaPacienteTextos;
  const desabilitado = estado === "carregando" || estado === "bloqueado";

  return (
    <div className="paxmed-entry-column">
      <PacienteCartao entrada titulo={texto(t.title, idioma)} idioma={idioma} modeloAssinatura={modeloAssinatura}>
        {etapa === 2 && <p className="pax-pac-lead">{texto(t.welcome, idioma)} <strong>{nome}</strong></p>}
        <form
          className="pax-pac-form mt-6"
          aria-busy={estado === "carregando"}
          onSubmit={(event) => { event.preventDefault(); if (!desabilitado) (etapa === 1 ? onContinuar : onEntrar)(); }}
          noValidate
        >
          {etapa === 1 ? (
            <label className="block" htmlFor="pax-pac-identificador">
              <span className="pax-pac-label">{texto(t.identifier, idioma)}</span>
              <div className="parxis-login-field pax-pac-input-wrap">
                <input id="pax-pac-identificador" type="text" autoComplete="username" maxLength={254} value={identificador} onChange={(event) => onIdentificadorChange(formatEntryIdentifier(event.target.value))} placeholder={texto(t.identifierPlaceholder, idioma)} disabled={desabilitado} required />
              </div>
            </label>
          ) : (
            <div>
              <div className="flex items-center justify-between gap-3 mb-2">
                <span className="pax-pac-label !mb-0">{metodoAcesso === "senha" ? texto(t.password, idioma) : texto(t.birthDate, idioma)}</span>
                {metodoAcesso === "senha" && <button type="button" className="pax-pac-link !min-h-0" onClick={onForgot} disabled={desabilitado}>{texto(t.forgot, idioma)}</button>}
              </div>
              {metodoAcesso === "senha" ? (
                <CampoSenha idioma={idioma} rotulo={texto(t.password, idioma)} ocultarRotulo valor={credencial} onChange={onCredencialChange} desabilitado={desabilitado} />
              ) : (
                <label className="block" htmlFor="pax-pac-credencial">
                  <span className="sr-only">{texto(t.birthDate, idioma)}</span>
                  <div className="parxis-login-field pax-pac-input-wrap">
                    <input id="pax-pac-credencial" type="text" inputMode="numeric" autoComplete="bday" value={credencial} onChange={(event) => onCredencialChange(mascaraNascimento(event.target.value))} placeholder={texto(t.birthPlaceholder, idioma)} disabled={desabilitado} required />
                  </div>
                </label>
              )}
            </div>
          )}
          <button type="submit" className="parxis-btn parxis-btn-primary pax-pac-primary" disabled={desabilitado}>
            <span>{estado === "carregando" ? texto(pacienteComumTextos.loading, idioma) : etapa === 1 ? texto(t.continue, idioma) : texto(t.enter, idioma)}</span>
          </button>
        </form>
        <EstadoPaciente estado={estado} idioma={idioma} erro={texto(t.error, idioma)} sucesso={texto(pacienteComumTextos.demoNotice, idioma)} />
      </PacienteCartao>
      <div className="pax-pac-container -mt-8 pb-16">
        <div className="pax-pac-links mb-6">
          <button type="button" className="pax-pac-link" onClick={onPrimeiroAcesso}>{texto(t.firstAccess, idioma)}</button>
          <button type="button" className="pax-pac-link" onClick={onInicio}>{texto(t.back, idioma)}</button>
        </div>
        <p className="pax-pac-entry-summary">
          <strong>{idioma === "pt" ? "Seu cofre de saúde." : "Your health vault."}</strong>{" "}
          {idioma === "pt" ? "Seu prontuário e seus exames, reunidos em um só lugar. Você decide o que compartilhar e com quem." : "Your medical records and your tests, together in one place. You decide what to share and with whom."}
        </p>
        <CartoesSegurancaPaxmed idioma={idioma} textos={textosSeguranca} />
        <p className="mt-6 text-center text-[11px] uppercase tracking-[0.36em] text-foreground/80">{rodapeLegal}</p>
      </div>
    </div>
  );
}
