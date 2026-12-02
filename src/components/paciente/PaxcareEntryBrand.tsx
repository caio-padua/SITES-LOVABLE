import wordmark from "@/assets/paxcare-entry-wordmark.png.asset.json";
import type { Idioma } from "./paciente.textos";

export function PaxcareEntryBrand({ idioma, modeloAssinatura = false }: { idioma: Idioma; modeloAssinatura?: boolean }) {
  return (
    <div className={`pax-pac-care-brand${modeloAssinatura ? " pax-pac-care-brand--subscription" : ""}`} data-paxcare-entry-brand>
      <img src={wordmark.url} alt="PAXCARE" width={1680} height={243} className="pax-pac-care-wordmark" draggable={false} />
      <p className="pax-pac-care-tagline">{idioma === "pt" ? "Sua saúde, com você." : "Your health, with you."}</p>
      {modeloAssinatura ? (
        <p className="pax-pac-care-summary">
          {idioma === "pt"
            ? "O seu aplicativo é independente da sua clínica e do PAXMED: um app pessoal B2C que reúne seus exames, inclusive os de outros médicos, e o seu prontuário em um só lugar."
            : "Your app is independent of your clinic and PAXMED: a personal B2C app that brings together your test results, including those from other doctors, and your medical records in one place."}
        </p>
      ) : <p className="pax-pac-care-identity">{idioma === "pt" ? "Cuidado pessoal · B2C independente do PAXMED" : "Personal care · B2C independent of PAXMED"}</p>}
    </div>
  );
}
