import wordmark from "@/assets/paxcare-entry-wordmark.png.asset.json";
import type { Idioma } from "./paciente.textos";

export function PaxcareEntryBrand({ idioma, modeloAssinatura = false }: { idioma: Idioma; modeloAssinatura?: boolean }) {
  return (
    <div className={`pax-pac-care-brand${modeloAssinatura ? " pax-pac-care-brand--subscription" : ""}`} data-paxcare-entry-brand>
      <img src={wordmark.url} alt="PAXCARE" width={1680} height={243} className="pax-pac-care-wordmark" draggable={false} />
      <p className="pax-pac-care-tagline">{idioma === "pt" ? "Sua saúde, com você." : "Your health, with you."}</p>
      {modeloAssinatura ? (
        <>
          <p className="pax-pac-care-app">{idioma === "pt" ? "Seu app de cuidado pessoal" : "Your personal care app"}</p>
          <p className="pax-pac-care-description">{idioma === "pt" ? "Seus exames e seu prontuário reunidos, com informações dos médicos que cuidam de você." : "Your test results and medical records together, with information from the doctors who care for you."}</p>
          <p className="pax-pac-care-subscription">{idioma === "pt" ? "Assinatura mensal · independente da sua clínica e do PAXMED" : "Monthly subscription · independent of your clinic and PAXMED"}</p>
        </>
      ) : <p className="pax-pac-care-identity">{idioma === "pt" ? "Cuidado pessoal · B2C independente do PAXMED" : "Personal care · B2C independent of PAXMED"}</p>}
    </div>
  );
}