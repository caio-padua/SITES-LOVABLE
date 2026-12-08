import { createFileRoute, Link, Outlet } from "@tanstack/react-router";
import { useLang } from "@/contexts/LanguageContext";
import { LangSwitcher } from "@/components/LangSwitcher";
import { EntryPlatformFooter } from "@/components/EntryPlatformFooter";
import { PaxmedStaticLogo } from "@/components/PaxmedStaticLogo";
import { EntryAccessButtons } from "@/components/EntryAccessButtons";
import atelierAsset from "@/assets/login-stamp-refined-desktop.png.asset.json";
import atelierMobileAsset from "@/assets/login-stamp-refined-mobile.png.asset.json";
const atelierUrl = atelierAsset.url;
const atelierMobileUrl = atelierMobileAsset.url;

export const Route = createFileRoute("/demonstracao")({
  head: () => ({
    meta: [
      { title: "PAXMED · Acesso Privado" },
      {
        name: "description",
        content:
          "Entrada privada do motor clínico PAXMED. Por convite e identificação.",
      },
      { property: "og:title", content: "PAXMED · Acesso Privado" },
      {
        property: "og:description",
        content: "Entrada privada do motor clínico PAXMED.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: DemonstracaoLayout,
});

function DemonstracaoLayout() {
  const { lang } = useLang();
  const backLabel = lang === "pt" ? "Voltar ao site" : "Back to the site";

  return (
    <main
      className="parxis-app parxis-login-page flex min-h-screen flex-col text-foreground relative"
      style={{
        ["--parxis-fixed-url" as string]: `url(${atelierUrl})`,
        ["--parxis-fixed-url-mobile" as string]: `url(${atelierMobileUrl})`,
        ["--parxis-atelier-url" as string]: `url(${atelierUrl})`,
      }}
    >
      <div className="parxis-fixed-bg" aria-hidden />
      <div className="parxis-fixed-veil" aria-hidden />

      <header className="paxmed-top-veil relative z-20 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 sm:px-6 md:px-10 py-5 sm:py-6">
        <Link to="/" className="flex min-w-0 items-center gap-2 sm:gap-3 group">
          <PaxmedStaticLogo />
        </Link>
        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="hidden md:inline-flex text-[11px] uppercase tracking-[0.32em] text-foreground/80 hover:text-[color:var(--gold)] transition-colors"
          >
            ← {backLabel}
          </Link>
          <LangSwitcher />
        </div>
      </header>

      <div className="relative z-10 px-4 sm:px-6 md:px-10 pb-5 flex justify-center"><EntryAccessButtons /></div>
      <Outlet />
      <EntryPlatformFooter />
    </main>
  );
}
