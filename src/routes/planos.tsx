import { createFileRoute, Link } from "@tanstack/react-router";
import { EntryBackdrop } from "@/components/EntryBackdrop";
import { EntryPlatformFooter } from "@/components/EntryPlatformFooter";
import { GoldCorners } from "@/components/GoldCorners";
import { LangSwitcher } from "@/components/LangSwitcher";
import { PaxmedStaticLogo } from "@/components/PaxmedStaticLogo";
import { useLang, tr } from "@/contexts/LanguageContext";
import { content } from "@/content/parxis";

export const Route = createFileRoute("/planos")({
  head: () => ({
    meta: [
      { title: "PAXMED · Valores e Licenciamento" },
      {
        name: "description",
        content:
          "Como o valor do PAXMED é definido: licença fundador, licença PAXMED e licença sublicenciante, com condição comercial apresentada em caráter privado.",
      },
      { property: "og:title", content: "PAXMED · Valores e Licenciamento" },
      {
        property: "og:description",
        content:
          "Licença fundador, licença PAXMED e licença sublicenciante. O valor é definido com a clínica e apresentado em caráter privado.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: PlanosPage,
});

function PlanosPage() {
  const { lang } = useLang();
  const c = content.planos;

  return (
    <main className="parxis-app parxis-login-page relative flex min-h-screen flex-col text-foreground">
      <EntryBackdrop />
      <header className="paxmed-top-veil relative z-20 pt-12">
        <div className="mx-auto flex w-full max-w-[1040px] flex-wrap items-center justify-between gap-4 px-4 sm:px-6">
          <Link to="/" aria-label="PAXMED — início">
            <PaxmedStaticLogo />
          </Link>
          <div className="flex items-center gap-3 sm:gap-5">
            <LangSwitcher />
            <Link
              to="/"
              className="text-[11px] uppercase tracking-[0.32em] text-[color:var(--gold)] hover:underline"
            >
              ← {tr(c.backHome, lang)}
            </Link>
          </div>
        </div>
      </header>

      <div className="relative z-10 mx-auto w-full max-w-[1040px] flex-1 px-4 sm:px-6 pb-16">
        <p className="mt-8 text-[11px] uppercase tracking-[0.42em] text-[color:var(--gold)]">
          {tr(c.eyebrow, lang)}
        </p>
        <h1 className="mt-3 font-serif text-[34px] md:text-[48px] leading-tight">
          {tr(c.titlePre, lang)}
          <em className="parxis-gold-text not-italic">{tr(c.titleGold, lang)}</em>
          {tr(c.titlePost, lang)}
        </h1>
        <p className="mt-4 max-w-[720px] text-foreground/80 leading-relaxed">{tr(c.lead, lang)}</p>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {c.tiers.map((t) => (
            <section key={tr(t.title, lang)} className="parxis-login-card relative flex h-full flex-col rounded-xl p-6 sm:p-7">
              <GoldCorners inset={12} size={20} thickness={1.5} />
              <p className="text-[10px] uppercase tracking-[0.32em] text-[color:var(--gold)]">
                {tr(t.badge, lang)}
              </p>
              <h2 className="mt-3 font-serif text-[26px] leading-tight">{tr(t.title, lang)}</h2>
              <p className="mt-3 text-[14px] text-foreground/75 leading-relaxed">{tr(t.lead, lang)}</p>
              <ul className="mt-5 space-y-2 text-[14px] text-foreground/85 list-disc pl-5">
                {t.items.map((it) => (
                  <li key={tr(it, lang)}>{tr(it, lang)}</li>
                ))}
              </ul>
              <div className="mt-auto pt-8">
                <div className="border-t border-[color:var(--gold)]/20 pt-4">
                <p className="text-[10px] uppercase tracking-[0.32em] text-muted-foreground">
                  {tr(c.priceLabel, lang)}
                </p>
                <p className="mt-1 font-serif text-[22px] text-[color:var(--gold)]">
                  {tr(c.priceValue, lang)}
                </p>
                <p className="mt-1 text-[12px] text-foreground/60">{tr(c.priceNote, lang)}</p>
                </div>
              </div>
            </section>
          ))}
        </div>

        <section className="parxis-login-card rounded-xl p-6 sm:p-7 mt-6">
          <p className="text-[10px] uppercase tracking-[0.32em] text-[color:var(--gold)]">
            {tr(c.separateTitle, lang)}
          </p>
          <p className="mt-3 text-[14px] text-foreground/80 leading-relaxed max-w-[760px]">
            {tr(c.separateBody, lang)}
          </p>
        </section>

        <section className="parxis-login-card rounded-xl p-6 sm:p-8 mt-6 text-center">
          <p className="text-[10px] uppercase tracking-[0.32em] text-muted-foreground">
            {tr(c.closingLabel, lang)}
          </p>
          <p className="mt-3 font-serif text-[56px] leading-none text-[color:var(--gold)]">
            {tr(c.seats, lang)}
          </p>
          <p className="mt-2 text-[10px] uppercase tracking-[0.32em] text-muted-foreground">
            {tr(c.seatsLabel, lang)}
          </p>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
            <Link to="/convite" className="parxis-btn parxis-btn-primary">
              <span className="parxis-btn-inner">{tr(c.ctaPrimary, lang)}</span>
            </Link>
            <Link to="/" hash="contato" className="parxis-btn parxis-btn-ghost">
              <span className="parxis-btn-inner">{tr(c.ctaSecondary, lang)}</span>
            </Link>
          </div>
        </section>
      </div>

      <EntryPlatformFooter />
    </main>
  );
}
