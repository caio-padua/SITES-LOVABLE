import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useLang, tr } from "@/contexts/LanguageContext";
import { EntradaPaciente } from "@/components/paciente/EntradaPaciente";
import { profissionalTextos, segurancaTextos, type EstadoVisual } from "@/components/paciente/paciente.textos";

export const Route = createFileRoute("/paciente/")({
  head: () => ({
    meta: [
      { title: "PAXCARE · Portal do Paciente" },
      { name: "description", content: "Entrada visual do paciente com CPF ou e-mail, senha ou data de nascimento." },
      { property: "og:title", content: "PAXCARE · Portal do Paciente" },
      { property: "og:description", content: "Entrada visual do paciente com CPF ou e-mail, senha ou data de nascimento." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: PacienteEntradaPage,
});

function PacienteEntradaPage() {
  const { lang } = useLang();
  const navigate = useNavigate();
  const [etapa, setEtapa] = useState<1 | 2>(1);
  const [identificador, setIdentificador] = useState("");
  const [credencial, setCredencial] = useState("");
  const [estado, setEstado] = useState<EstadoVisual>("normal");

  return (
    <EntradaPaciente
      modeloAssinatura
      idioma={lang}
      etapa={etapa}
      identificador={identificador}
      nome="Cliente PAXCARE"
      metodoAcesso="senha"
      credencial={credencial}
      estado={estado}
      textosSeguranca={segurancaTextos}
      rodapeLegal={tr(profissionalTextos.footerLegal, lang)}
      onIdentificadorChange={(valor) => { setIdentificador(valor); setEstado("normal"); }}
      onCredencialChange={(valor) => { setCredencial(valor); setEstado("normal"); }}
      onContinuar={() => {
        if (!identificador.trim()) { setEstado("erro"); return; }
        setEstado("normal");
        setEtapa(2);
      }}
      onEntrar={() => setEstado(credencial ? "sucesso" : "erro")}
      onForgot={() => navigate({ to: "/paciente/recuperar" })}
      onPrimeiroAcesso={() => navigate({ to: "/paciente/cadastro" })}
      onInicio={() => navigate({ to: "/" })}
    />
  );
}
