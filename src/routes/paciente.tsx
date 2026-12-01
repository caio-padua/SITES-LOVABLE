import { createFileRoute, Outlet } from "@tanstack/react-router";
import { useLang } from "@/contexts/LanguageContext";
import { LangSwitcher } from "@/components/LangSwitcher";
import { EntryPlatformFooter } from "@/components/EntryPlatformFooter";
import { PacienteShell } from "@/components/paciente/PacienteShell";

export const Route = createFileRoute("/paciente")({
  head: () => ({
    meta: [
      { title: "PAXMED · Portal do Paciente" },
      { name: "description", content: "Acesso visual do paciente à experiência PAXMED." },
      { property: "og:title", content: "PAXMED · Portal do Paciente" },
      { property: "og:description", content: "Acesso visual do paciente à experiência PAXMED." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: PacienteLayout,
});

function PacienteLayout() {
  const { lang } = useLang();
  return (
    <PacienteShell idioma={lang} seletorIdioma={<LangSwitcher />} rodape={<EntryPlatformFooter />}>
      <Outlet />
    </PacienteShell>
  );
}
