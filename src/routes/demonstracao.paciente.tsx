import { createFileRoute, Link } from "@tanstack/react-router";
import { useLang, tr } from "@/contexts/LanguageContext";
import { content } from "@/content/parxis";
import { VitrineGate } from "@/components/VitrineGate";
import { PaxcareEntryBrand } from "@/components/paciente/PaxcareEntryBrand";

export const Route = createFileRoute("/demonstracao/paciente")({
  head: () => ({
    meta: [
      { title: "PAXCARE · Acesso para Pacientes" },
      {
        name: "description",
        content:
          "Experiência privada do PAXCARE para pacientes. Seu cofre de saúde: prontuário e exames em um só lugar. Empresa B2C.",
      },
      { property: "og:title", content: "PAXCARE · Acesso para Pacientes" },
      {
        property: "og:description",
        content:
          "Experiência privada do PAXCARE para pacientes. Seu cofre de saúde: prontuário e exames em um só lugar. Empresa B2C.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: DemonstracaoPacientePage,
});

function DemonstracaoPacientePage() {
  const { lang } = useLang();
  const c = content.vitrine.content;
  const p = content.vitrine.content.patient;

  return (
    <section className="relative z-10 px-4 sm:px-6 md:px-10 lg:px-16 pb-20 pt-4 sm:pt-8">
      <VitrineGate tipo="paciente">
        <VitrineContent eyebrow={tr(c.eyebrow, lang)} title={lang === "pt" ? "Sua experiência PAXCARE" : "Your PAXCARE experience"}>
          <p className="text-base md:text-lg text-foreground/90 font-light leading-relaxed max-w-2xl mx-auto">
            {tr(p.body, lang)}
          </p>
          <div className="mt-10">
            <Link to="/" hash="contato" className="parxis-btn parxis-btn-primary group">
              <span className="parxis-btn-inner">
                {tr(p.cta, lang)}
                <span aria-hidden className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </span>
            </Link>
          </div>
        </VitrineContent>
      </VitrineGate>
    </section>
  );
}

function VitrineContent({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: React.ReactNode;
}) {
  const { lang } = useLang();
  return (
    <div className="parxis-login-card rounded-xl p-6 sm:p-10 md:p-14 relative w-full max-w-[760px] mx-auto text-center">
      <div className="paxmed-login-brand-veil" aria-hidden />
      <PaxcareEntryBrand idioma={lang} modeloAssinatura />
      <p className="text-[11px] uppercase tracking-[0.42em] text-[color:var(--gold)]">{eyebrow}</p>
      <h1 className="mt-4 font-serif text-[32px] md:text-[44px] leading-tight">{title}</h1>
      <div className="parxis-gold-rule w-20 mx-auto my-6" />
      {children}
    </div>
  );
}
