import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { NovaSenhaPaciente } from "@/components/paciente/NovaSenhaPaciente";
import { regrasSenhaValidas, verificarRegrasSenha } from "@/components/paciente/paciente.utils";
import type { EstadoVisual } from "@/components/paciente/paciente.textos";

export const Route = createFileRoute("/paciente/nova-senha")({
  head: () => ({ meta: [
    { title: "PAXCARE · Crie sua senha" },
    { name: "description", content: "Criação visual de nova senha do paciente com regras marcadas em tempo real." },
    { property: "og:title", content: "PAXCARE · Crie sua senha" },
    { property: "og:description", content: "Criação visual de nova senha do paciente com regras marcadas em tempo real." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: PacienteNovaSenhaPage,
});

function PacienteNovaSenhaPage() {
  const { lang } = useLang();
  const [senha, setSenha] = useState("");
  const [confirmacao, setConfirmacao] = useState("");
  const [estado, setEstado] = useState<EstadoVisual>("normal");
  return (
    <NovaSenhaPaciente
      idioma={lang}
      senha={senha}
      confirmacao={confirmacao}
      estado={estado}
      onSenhaChange={(valor) => { setSenha(valor); setEstado("normal"); }}
      onConfirmacaoChange={(valor) => { setConfirmacao(valor); setEstado("normal"); }}
      onSubmit={() => setEstado(regrasSenhaValidas(verificarRegrasSenha(senha, confirmacao)) ? "sucesso" : "erro")}
    />
  );
}
