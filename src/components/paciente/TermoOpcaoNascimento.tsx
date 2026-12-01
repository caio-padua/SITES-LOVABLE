import { useEffect, useState } from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { termoNascimentoTextos, texto, type Idioma } from "./paciente.textos";

export type TermoOpcaoNascimentoProps = {
  aberto: boolean;
  idioma: Idioma;
  textos?: typeof termoNascimentoTextos;
  textoTermo?: string;
  somenteLeitura?: boolean;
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
  onAceitar,
  onCancelar,
  onAbrirChange,
}: TermoOpcaoNascimentoProps) {
  const [aceito, setAceito] = useState(false);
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
              <p>{textoTermo ?? texto(textos.draft, idioma)}</p>
            </div>
          </Dialog.Description>
          <p className="pax-pac-modal-review">{texto(textos.review, idioma)}</p>
          {!somenteLeitura && (
            <>
              <label className="pax-pac-check">
                <input type="checkbox" checked={aceito} onChange={(event) => setAceito(event.target.checked)} />
                <span>{texto(textos.consent, idioma)}</span>
              </label>
              <div className="pax-pac-modal-actions">
                <button type="button" className="parxis-btn parxis-btn-primary pax-pac-primary" disabled={!aceito} onClick={() => { setAceito(false); onAceitar(); }}>
                  <span>{texto(textos.accept, idioma)}</span>
                </button>
                <button type="button" className="pax-pac-link" onClick={onCancelar}>{texto(textos.cancel, idioma)}</button>
              </div>
              <p className="pax-pac-modal-notice">{texto(textos.copyNotice, idioma)}</p>
            </>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
