import wordmark from "@/assets/paxcare-entry-wordmark.png.asset.json";
import type { Idioma } from "./paciente.textos";

export function PaxcareEntryBrand({ idioma }: { idioma: Idioma }) {
  return (
    <div className="pax-pac-care-brand" data-paxcare-entry-brand>
      <img src={wordmark.url} alt="PAXCARE" width={1680} height={243} className="pax-pac-care-wordmark" draggable={false} />
      <p className="pax-pac-care-tagline">{idioma === "pt" ? "Sua saúde, com você." : "Your health, with you."}</p>
      <p className="pax-pac-care-identity">{idioma === "pt" ? "Cuidado pessoal · B2C independente do PAXMED" : "Personal care · B2C independent of PAXMED"}</p>
    </div>
  );
}