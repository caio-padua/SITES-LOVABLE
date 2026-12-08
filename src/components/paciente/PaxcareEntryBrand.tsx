import wordmark from "@/assets/paxcare-entry-wordmark.png.asset.json";
import type { Idioma } from "./paciente.textos";

export function PaxcareEntryBrand({ idioma, modeloAssinatura = false, compacto = false }: { idioma: Idioma; modeloAssinatura?: boolean; compacto?: boolean }) {
  if (compacto) return (
    <div className="pax-pac-care-brand pax-pac-care-brand--compact" data-paxcare-entry-brand>
      <span className="paxmed-static-logo-copy paxmed-static-logo-copy-panel">
        <img src={wordmark.url} alt="PAXCARE" width={1680} height={243} className="pax-pac-care-wordmark" draggable={false} />
        <span className="paxmed-live-logo-subtitle paxmed-static-logo-subtitle">{idioma === "pt" ? "Sua saúde, com você." : "Your health, with you."}</span>
      </span>
    </div>
  );
  return (
    <div className={`pax-pac-care-brand${modeloAssinatura ? " pax-pac-care-brand--subscription" : ""}`} data-paxcare-entry-brand>
      <img src={wordmark.url} alt="PAXCARE" width={1680} height={243} className="pax-pac-care-wordmark" draggable={false} />
      <p className="pax-pac-care-tagline">{idioma === "pt" ? "Sua saúde, com você." : "Your health, with you."}</p>
      {modeloAssinatura ? (
        <p className="pax-pac-care-summary">
          <span className="pax-pac-care-kicker">{idioma === "pt" ? "Seu cofre de saúde." : "Your health vault."}</span>
          {idioma === "pt"
            ? " Seu prontuário e seus exames, reunidos em um só lugar. Você decide o que compartilhar e com quem."
            : " Your medical records and your tests, together in one place. You decide what to share and with whom."}
        </p>
      ) : <p className="pax-pac-care-identity"><span className="pax-pac-care-identity-lead">{idioma === "pt" ? "Seu cofre de saúde" : "Your health vault"}</span><span>{idioma === "pt" ? "Seu prontuário e seus exames em um só lugar. Você decide o que compartilhar e com quem" : "Your records and your tests in one place. You decide what to share and with whom"}</span></p>}
    </div>
  );
}
