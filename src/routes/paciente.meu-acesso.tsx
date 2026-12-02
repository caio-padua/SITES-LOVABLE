import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { MeuAcessoPaciente } from "@/components/paciente/MeuAcessoPaciente";
import type { EstadoVisual, MetodoAcesso } from "@/components/paciente/paciente.textos";

export const Route = createFileRoute("/paciente/meu-acesso")({
  head: () => ({ meta: [
    { title: "PAXCARE · Meu acesso" },
    { name: "description", content: "Preferências visuais de acesso do paciente por senha ou data de nascimento." },
    { property: "og:title", content: "PAXCARE · Meu acesso" },
    { property: "og:description", content: "Preferências visuais de acesso do paciente por senha ou data de nascimento." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: PacienteMeuAcessoPage,
});

function PacienteMeuAcessoPage() {
  const { lang } = useLang();
  const navigate = useNavigate();
  const [atual, setAtual] = useState<MetodoAcesso>("senha");
  const [selecionado, setSelecionado] = useState<MetodoAcesso>("senha");
  const [aceitoEm, setAceitoEm] = useState<string>();
  const [codigo, setCodigo] = useState("");
  const [estado, setEstado] = useState<EstadoVisual>("normal");

  return (
    <MeuAcessoPaciente
      idioma={lang}
      metodoAtual={atual}
      metodoSelecionado={selecionado}
      termoAceitoEm={aceitoEm}
      codigo={codigo}
      estado={estado}
      onMetodoChange={(metodo) => { setSelecionado(metodo); setEstado("normal"); }}
      onCodigoChange={(valor) => { setCodigo(valor); setEstado("normal"); }}
      onConfirm={() => {
        if (codigo.length !== 6) { setEstado("erro"); return; }
        setAtual(selecionado);
        if (selecionado === "nascimento") setAceitoEm(new Intl.DateTimeFormat(lang === "pt" ? "pt-BR" : "en-US", { dateStyle: "short", timeStyle: "short" }).format(new Date()));
        setCodigo("");
        setEstado("sucesso");
      }}
      onVoltar={() => navigate({ to: "/paciente/anamnese" })}
    />
  );
}
