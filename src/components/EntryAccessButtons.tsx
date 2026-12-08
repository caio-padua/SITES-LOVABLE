import { Link, useLocation } from "@tanstack/react-router";
import { Building2, UserRound, BriefcaseBusiness } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLang } from "@/contexts/LanguageContext";
import { managerEntryUrl, type EntryProfile } from "@/lib/entry-access";

const entries = [
  { profile: "clinica", pt: "Clínica", en: "Clinic", icon: Building2, to: "/login" },
  { profile: "cliente", pt: "Cliente", en: "Client", icon: UserRound, to: "/paciente" },
  { profile: "corporate", pt: "Corporate", en: "Corporate", icon: BriefcaseBusiness, to: "/demonstracao/colaborador" },
] as const;

export function EntryAccessButtons({ active, manager = false }: { active?: EntryProfile; manager?: boolean }) {
  const { lang } = useLang();
  const { pathname } = useLocation();
  const selected = active ?? (pathname === "/demonstracao/clinica" ? "clinica" : pathname === "/demonstracao/paciente" ? "cliente" : pathname === "/demonstracao/colaborador" ? "corporate" : undefined);
  return (
    <nav aria-label={lang === "pt" ? "Áreas de acesso" : "Access areas"} className="paxmed-access-buttons">
      {entries.map(({ profile, pt, en, icon: Icon, to }) => (
        <Button key={profile} asChild variant="ghost" className="paxmed-access-button" data-selected={selected === profile}>
          {manager ? (
            <a href={managerEntryUrl(profile)}><Icon aria-hidden /><span>{lang === "pt" ? pt : en}</span></a>
          ) : (
            <Link to={to} aria-current={selected === profile ? "page" : undefined}><Icon aria-hidden /><span>{lang === "pt" ? pt : en}</span></Link>
          )}
        </Button>
      ))}
    </nav>
  );
}