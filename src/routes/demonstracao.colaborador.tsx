import { createFileRoute } from "@tanstack/react-router";
import { useLang } from "@/contexts/LanguageContext";
import { PaxmedStaticLogo } from "@/components/PaxmedStaticLogo";
import { Button } from "@/components/ui/button";
import { managerEntryUrl } from "@/lib/entry-access";
import { ShieldCheck, ArrowUpRight } from "lucide-react";

export const Route = createFileRoute("/demonstracao/colaborador")({
  head: () => ({ meta: [
    { title: "PAXMED · Corporate" },
    { name: "description", content: "Entrada reservada à administração geral do PAXMED." },
    { property: "og:title", content: "PAXMED · Corporate" },
    { property: "og:description", content: "Entrada reservada à administração geral do PAXMED." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: CollaboratorDemo,
});

function CollaboratorDemo() {
  const { lang } = useLang();
  return <section className="relative z-10 px-4 sm:px-6 md:px-10 pb-20 pt-8">
      <div className="parxis-login-card max-w-[460px] mx-auto p-6 sm:p-10 text-center">
        <PaxmedStaticLogo symbol={false} className="justify-center mb-6" />
        <ShieldCheck aria-hidden className="mx-auto mb-4 text-primary" />
        <h1 className="font-serif text-3xl">Corporate</h1>
        <p className="mt-4 text-muted-foreground">{lang === "pt" ? "Administração geral do sistema PAXMED." : "PAXMED system-wide administration."}</p>
        <div className="parxis-gold-rule w-16 mx-auto my-6" />
        <Button asChild className="parxis-btn parxis-btn-primary w-full !tracking-normal !whitespace-normal !text-xs !px-3 text-center">
          <a href={managerEntryUrl("corporate")}>{lang === "pt" ? "Entrar como administrador" : "Administrator sign in"}<ArrowUpRight aria-hidden /></a>
        </Button>
      </div>
  </section>;
}