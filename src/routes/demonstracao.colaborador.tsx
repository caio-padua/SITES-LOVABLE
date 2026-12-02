import { createFileRoute } from "@tanstack/react-router";
import { VitrineGate } from "@/components/VitrineGate";
import { useLang } from "@/contexts/LanguageContext";

export const Route = createFileRoute("/demonstracao/colaborador")({
  head: () => ({ meta: [
    { title: "PAXMED · Acesso para Colaboradores" },
    { name: "description", content: "Entrada da equipe clínica no PAXMED." },
    { property: "og:title", content: "PAXMED · Acesso para Colaboradores" },
    { property: "og:description", content: "Acesso PAXMED para colaboradores de clínicas." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: CollaboratorDemo,
});

function CollaboratorDemo() {
  const { lang } = useLang();
  return <section className="relative z-10 px-4 sm:px-6 md:px-10 pb-20 pt-8">
    <VitrineGate tipo="clinica" heading={lang === "pt" ? "Sou colaborador" : "I am a collaborator"}>
      <div className="parxis-login-card max-w-[760px] mx-auto p-8 text-center">
        <h1 className="font-serif text-3xl">{lang === "pt" ? "Equipe clínica PAXMED" : "PAXMED clinical team"}</h1>
      </div>
    </VitrineGate>
  </section>;
}