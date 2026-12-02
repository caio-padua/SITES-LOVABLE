import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { CadastroPaciente, dadosCadastroVazios, type DadosCadastroPaciente } from "@/components/paciente/CadastroPaciente";
import type { CanalCodigo, EstadoVisual, MetodoAcesso } from "@/components/paciente/paciente.textos";

export const Route = createFileRoute("/paciente/cadastro")({
  head: () => ({ meta: [
    { title: "PAXCARE · Primeiro acesso do paciente" },
    { name: "description", content: "Cadastro visual de primeiro acesso do paciente PAXCARE." },
    { property: "og:title", content: "PAXCARE · Primeiro acesso do paciente" },
    { property: "og:description", content: "Cadastro visual de primeiro acesso do paciente PAXCARE." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: PacienteCadastroPage,
});

function PacienteCadastroPage() {
  const { lang } = useLang();
  const navigate = useNavigate();
  const [dados, setDados] = useState<DadosCadastroPaciente>(dadosCadastroVazios);
  const [metodo, setMetodo] = useState<MetodoAcesso>("senha");
  const [canal, setCanal] = useState<CanalCodigo>("email");
  const [consentimento, setConsentimento] = useState(false);
  const [estado, setEstado] = useState<EstadoVisual>("normal");

  function atualizar(campo: keyof DadosCadastroPaciente, valor: string) {
    setDados((atual) => ({ ...atual, [campo]: valor }));
    setEstado("normal");
  }

  return (
    <CadastroPaciente
      idioma={lang}
      dados={dados}
      metodoAcesso={metodo}
      canal={canal}
      consentimento={consentimento}
      estado={estado}
      onDadosChange={atualizar}
      onMetodoAcessoChange={setMetodo}
      onCanalChange={setCanal}
      onConsentimentoChange={setConsentimento}
      onSubmit={() => {
        const completo = Object.values(dados).every((valor) => valor.trim()) && consentimento;
        setEstado(completo ? "sucesso" : "erro");
      }}
      onExisting={() => navigate({ to: "/paciente" })}
    />
  );
}
