import { EntryBackdrop } from "@/components/EntryBackdrop";
import { EntryPlatformFooter } from "@/components/EntryPlatformFooter";
import { createFileRoute, Link } from "@tanstack/react-router";
import { LangSwitcher } from "@/components/LangSwitcher";
import { PaxmedStaticLogo } from "@/components/PaxmedStaticLogo";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import { MANAGER_CONTACT_PANEL, MANAGER_INVITE_PANEL } from "@/lib/manager-vitrine";

export const Route = createFileRoute("/admin")({
  head: () => ({
    meta: [
      { title: "PAXMED · Gestão no Manager" },
      { name: "description", content: "Acesso privado à gestão de contatos e convites PAXMED no Manager." },
      { property: "og:title", content: "PAXMED · Gestão no Manager" },
      { property: "og:description", content: "Gestão de contatos e convites com acesso autorizado pelo Manager." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminPage,
});

function AdminPage() {
  const { lang } = useLang();
  const pt = lang === "pt";
  return (
    <main className="parxis-app parxis-login-page relative min-h-screen flex flex-col text-foreground">
      <EntryBackdrop />
      <header className="paxmed-top-veil relative z-20 flex items-center justify-between gap-4 px-4 sm:px-6 md:px-10 py-5 sm:py-6">
        <Link to="/" aria-label="PAXMED"><PaxmedStaticLogo /></Link>
        <LangSwitcher />
      </header>
      <div className="relative z-10 flex flex-1 items-center justify-center px-4 py-10">
        <section className="paxmed-entry-column parxis-login-card rounded-lg p-6 sm:p-10">
          <div className="paxmed-login-brand-veil" aria-hidden />
          <PaxmedStaticLogo className="justify-center mb-6" />
          <h1 className="font-serif text-3xl text-center mb-8">{pt ? "Gestão Corporate" : "Corporate management"}</h1>
          <div className="flex flex-col gap-4">
            <Button asChild className="parxis-btn parxis-btn-primary w-full">
              <a href={MANAGER_CONTACT_PANEL}>{pt ? "Contatos recebidos" : "Received contacts"}</a>
            </Button>
            <Button asChild variant="outline" className="parxis-btn w-full">
              <a href={MANAGER_INVITE_PANEL}>{pt ? "Pedidos de convite" : "Invitation requests"}</a>
            </Button>
            <Button asChild variant="ghost">
              <Link to="/">{pt ? "Voltar ao site" : "Back to website"}</Link>
            </Button>
          </div>
        </section>
      </div>
      <EntryPlatformFooter />
    </main>
  );
}
