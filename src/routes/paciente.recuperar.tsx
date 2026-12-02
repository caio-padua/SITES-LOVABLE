import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { RecuperarPaciente } from "@/components/paciente/RecuperarPaciente";
import type { CanalCodigo, EstadoVisual } from "@/components/paciente/paciente.textos";

export const Route = createFileRoute("/paciente/recuperar")({
  head: () => ({ meta: [
    { title: "PAXCARE · Recuperar acesso do paciente" },
    { name: "description", content: "Recuperação visual de acesso do paciente por e-mail, WhatsApp ou Telegram." },
    { property: "og:title", content: "PAXCARE · Recuperar acesso do paciente" },
    { property: "og:description", content: "Recuperação visual de acesso do paciente por e-mail, WhatsApp ou Telegram." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: PacienteRecuperarPage,
});

function PacienteRecuperarPage() {
  const { lang } = useLang();
  const navigate = useNavigate();
  const [identificador, setIdentificador] = useState("");
  const [canal, setCanal] = useState<CanalCodigo>("email");
  const [estado, setEstado] = useState<EstadoVisual>("normal");
  return (
    <RecuperarPaciente
      idioma={lang}
      identificador={identificador}
      canal={canal}
      estado={estado}
      onIdentificadorChange={(valor) => { setIdentificador(valor); setEstado("normal"); }}
      onCanalChange={setCanal}
      onSubmit={() => setEstado(identificador.trim() ? "sucesso" : "erro")}
      onVoltar={() => navigate({ to: "/paciente" })}
    />
  );
}
