import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { pacienteComumTextos, termoNascimentoTextos, texto, type EstadoVisual, type Idioma } from "./paciente.textos";
import { EstadoPaciente } from "./PacienteBasicos";
import { termoNascimentoFontes, termoNascimentoMinuta } from "./termo-nascimento";

export type TermoOpcaoNascimentoProps = {
  aberto: boolean;
  idioma: Idioma;
  textos?: typeof termoNascimentoTextos;
  textoTermo?: string;
  somenteLeitura?: boolean;
  estado?: EstadoVisual;
  onAceitar: () => void;
  onCancelar: () => void;
  onAbrirChange?: (aberto: boolean) => void;
};

export function TermoOpcaoNascimento({
  aberto,
  idioma,
  textos = termoNascimentoTextos,
  textoTermo,
  somenteLeitura = false,
  estado = "normal",
  onAceitar,
  onCancelar,
  onAbrirChange,
}: TermoOpcaoNascimentoProps) {
  const [aceito, setAceito] = useState(false);
  const desabilitado = estado === "carregando" || estado === "bloqueado";
  useEffect(() => { if (!aberto) setAceito(false); }, [aberto]);

  return (
    <Dialog.Root open={aberto} onOpenChange={(valor) => { onAbrirChange?.(valor); if (!valor) onCancelar(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="pax-pac-modal-overlay" />
        <Dialog.Content className="pax-pac-modal" onEscapeKeyDown={(event) => { event.preventDefault(); onCancelar(); }}>
          <Dialog.Close asChild>
            <button type="button" className="pax-pac-modal-close" aria-label={texto(textos.close, idioma)} onClick={onCancelar}><X size={20} aria-hidden="true" /></button>
          </Dialog.Close>
          <Dialog.Title className="pax-pac-modal-title">{texto(textos.title, idioma)}</Dialog.Title>
          <div className="parxis-gold-rule w-16" />
          <Dialog.Description asChild>
            <div className="pax-pac-modal-body">
              <p>{textoTermo ?? termoNascimentoMinuta[idioma]}</p>
              {!textoTermo && (
                <nav aria-label={idioma === "pt" ? "Fontes da minuta" : "Draft sources"} className="pax-pac-term-sources">
                  {termoNascimentoFontes.map((fonte) => (
                    <a key={fonte.url} href={fonte.url} target="_blank" rel="noopener noreferrer">{fonte.label}</a>
                  ))}
                </nav>
              )}
            </div>
          </Dialog.Description>
          <p className="pax-pac-modal-review">{texto(textos.review, idioma)}</p>
          <EstadoPaciente estado={estado} idioma={idioma} erro={texto(pacienteComumTextos.error, idioma)} />
          {!somenteLeitura && (
            <>
              <label className="pax-pac-check">
                <input type="checkbox" checked={aceito} onChange={(event) => setAceito(event.target.checked)} disabled={desabilitado} />
                <span>{texto(textos.consent, idioma)}</span>
              </label>
              <div className="pax-pac-modal-actions">
                <button type="button" className="parxis-btn parxis-btn-primary pax-pac-primary" disabled={!aceito || desabilitado} onClick={() => { setAceito(false); onAceitar(); }}>
                  <span>{estado === "carregando" ? texto(pacienteComumTextos.loading, idioma) : texto(textos.accept, idioma)}</span>
                </button>
                <button type="button" className="pax-pac-link" onClick={onCancelar} disabled={desabilitado}>{texto(textos.cancel, idioma)}</button>
              </div>
              <p className="pax-pac-modal-notice">{texto(textos.copyNotice, idioma)}</p>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
