import wordmark from "@/assets/paxcare-entry-wordmark.png.asset.json";
import type { Idioma } from "./paciente.textos";

export function PaxcareEntryBrand({ idioma, modeloAssinatura = false }: { idioma: Idioma; modeloAssinatura?: boolean }) {
  return (
    <div className={`pax-pac-care-brand${modeloAssinatura ? " pax-pac-care-brand--subscription" : ""}`} data-paxcare-entry-brand>
      <img src={wordmark.url} alt="PAXCARE" width={1680} height={243} className="pax-pac-care-wordmark" draggable={false} />
      <p className="pax-pac-care-tagline">{idioma === "pt" ? "Sua saúde, com você." : "Your health, with you."}</p>
      {modeloAssinatura ? (
        <p className="pax-pac-care-summary">
          <span className="pax-pac-care-kicker">{idioma === "pt" ? "Seu app único de cuidado pessoal." : "Your unique personal care app."}</span>
          {idioma === "pt"
            ? " Empresa B2C independente, sem vínculos com clínicas ou com o PAXMED — seus exames, inclusive os de outros médicos, e o seu prontuário reunidos em um só lugar."
            : " An independent B2C company, with no ties to clinics or to PAXMED — your test results, including those from other doctors, and your medical records, together in one place."}
        </p>
      ) : <p className="pax-pac-care-identity"><span className="pax-pac-care-identity-lead">{idioma === "pt" ? "Seu app de cuidado pessoal" : "Your personal care app"}</span><span>{idioma === "pt" ? "Empresa B2C · sem vínculo com clínicas ou com o PAXMED" : "B2C company · no ties to clinics or to PAXMED"}</span></p>}
    </div>
  );
}
