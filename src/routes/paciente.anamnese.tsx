import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { AnamnesePaciente } from "@/components/paciente/AnamnesePaciente";
import type { EstadoVisual } from "@/components/paciente/paciente.textos";

export const Route = createFileRoute("/paciente/anamnese")({
  head: () => ({ meta: [
    { title: "PAXCARE · Sua anamnese" },
    { name: "description", content: "Início visual da anamnese do paciente, com progresso e retomada de rascunho." },
    { property: "og:title", content: "PAXCARE · Sua anamnese" },
    { property: "og:description", content: "Início visual da anamnese do paciente, com progresso e retomada de rascunho." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: PacienteAnamnesePage,
});

function PacienteAnamnesePage() {
  const { lang } = useLang();
  const navigate = useNavigate();
  const [estado, setEstado] = useState<EstadoVisual>("normal");
  return (
    <AnamnesePaciente
      idioma={lang}
      nome="Cliente PAXCARE"
      minutos={12}
      progresso={0}
      rascunho={false}
      estado={estado}
      onPrimary={() => setEstado("sucesso")}
      onArea={() => navigate({ to: "/paciente/meu-acesso" })}
    />
  );
}
