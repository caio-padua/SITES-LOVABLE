import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { ConfirmarPaciente } from "@/components/paciente/ConfirmarPaciente";
import type { CanalCodigo, EstadoVisual } from "@/components/paciente/paciente.textos";

export const Route = createFileRoute("/paciente/confirmar")({
  head: () => ({ meta: [
    { title: "PAXCARE · Confirme seu acesso" },
    { name: "description", content: "Confirmação visual de código de seis dígitos do paciente PAXCARE." },
    { property: "og:title", content: "PAXCARE · Confirme seu acesso" },
    { property: "og:description", content: "Confirmação visual de código de seis dígitos do paciente PAXCARE." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: PacienteConfirmarPage,
});

function PacienteConfirmarPage() {
  const { lang } = useLang();
  const [codigo, setCodigo] = useState("");
  const [canal, setCanal] = useState<CanalCodigo>("email");
  const [estado, setEstado] = useState<EstadoVisual>("normal");
  return (
    <ConfirmarPaciente
      idioma={lang}
      codigo={codigo}
      canal={canal}
      estado={estado}
      onCodigoChange={(valor) => { setCodigo(valor); setEstado("normal"); }}
      onCanalChange={setCanal}
      onConfirm={() => setEstado(codigo.length === 6 ? "sucesso" : "erro")}
      onResend={() => setEstado("normal")}
    />
  );
}
