import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { useLang, tr } from "@/contexts/LanguageContext";
import { LangSwitcher } from "@/components/LangSwitcher";
import { EntryPlatformFooter } from "@/components/EntryPlatformFooter";
import { PacienteShell } from "@/components/paciente/PacienteShell";
import { EntradaPaciente } from "@/components/paciente/EntradaPaciente";
import { CadastroPaciente, type DadosCadastroPaciente } from "@/components/paciente/CadastroPaciente";
import { ConfirmarPaciente } from "@/components/paciente/ConfirmarPaciente";
import { NovaSenhaPaciente } from "@/components/paciente/NovaSenhaPaciente";
import { RecuperarPaciente } from "@/components/paciente/RecuperarPaciente";
import { AnamnesePaciente } from "@/components/paciente/AnamnesePaciente";
import { MeuAcessoPaciente } from "@/components/paciente/MeuAcessoPaciente";
import { TermoOpcaoNascimento } from "@/components/paciente/TermoOpcaoNascimento";
import { PaxcareEntryBrand } from "@/components/paciente/PaxcareEntryBrand";
import {
  demonstracaoPacienteTextos,
  entradaPacienteTextos,
  anamnesePacienteTextos,
  pacienteComumTextos,
  profissionalTextos,
  segurancaTextos,
  texto,
  type CanalCodigo,
  type EstadoVisual,
  type MetodoAcesso,
} from "@/components/paciente/paciente.textos";

export const Route = createFileRoute("/paciente-demo")({
  head: () => ({ meta: [
    { title: "PAXCARE · Demonstração do portal do paciente" },
    { name: "description", content: "Revisão visual bilíngue de todas as telas e estados do portal do paciente PAXCARE." },
    { property: "og:title", content: "PAXCARE · Demonstração do portal do paciente" },
    { property: "og:description", content: "Revisão visual bilíngue de todas as telas e estados do portal do paciente PAXCARE." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "robots", content: "noindex, nofollow" },
  ] }),
  component: PacienteDemoPage,
});

type TelaDemo = keyof typeof demonstracaoPacienteTextos.screens;
const telas = Object.keys(demonstracaoPacienteTextos.screens) as TelaDemo[];
const estados: EstadoVisual[] = ["normal", "erro", "carregando", "sucesso", "bloqueado"];
const dadosExemplo: DadosCadastroPaciente = {
  nome: "Maria Exemplo",
  cpf: "123.456.789-01",
  nascimento: "31/12/1999",
  email: "maria@exemplo.com",
  telefone: "(11) 98765-4321",
  sexo: "feminino",
  senha: "Clinica#2026",
  confirmarSenha: "Clinica#2026",
};

function PacienteDemoPage() {
  const { lang } = useLang();
  const [tela, setTela] = useState<TelaDemo>("entrada");
  const [estado, setEstado] = useState<EstadoVisual>("normal");
  const [etapaEntrada, setEtapaEntrada] = useState<1 | 2>(1);
  const [metodoEntrada, setMetodoEntrada] = useState<MetodoAcesso>("senha");
  const [rascunho, setRascunho] = useState(false);
  const [dados, setDados] = useState(dadosExemplo);
  const [metodoCadastro, setMetodoCadastro] = useState<MetodoAcesso>("senha");
  const [canal, setCanal] = useState<CanalCodigo>("email");
  const [consentimento, setConsentimento] = useState(true);
  const [codigo, setCodigo] = useState("123456");
  const [senha, setSenha] = useState("Clinica#2026");
  const [confirmacao, setConfirmacao] = useState("Clinica#2026");
  const [identificador, setIdentificador] = useState("maria@exemplo.com");
  const [metodoAtual, setMetodoAtual] = useState<MetodoAcesso>("senha");
  const [metodoSelecionado, setMetodoSelecionado] = useState<MetodoAcesso>("nascimento");
  const [termoAberto, setTermoAberto] = useState(false);

  useEffect(() => {
    if (tela === "termo") setTermoAberto(true);
  }, [tela, estado]);

  const t = demonstracaoPacienteTextos;
  const desabilitado = estado === "carregando" || estado === "bloqueado";

  function atualizarDados(campo: keyof DadosCadastroPaciente, valor: string) {
    setDados((atual) => ({ ...atual, [campo]: valor }));
  }

  function renderTela() {
    switch (tela) {
      case "entrada":
        return (
          <EntradaPaciente modeloAssinatura
            idioma={lang}
            etapa={etapaEntrada}
            identificador={identificador}
            nome="Maria Exemplo"
            metodoAcesso={metodoEntrada}
            credencial={metodoEntrada === "senha" ? "Clinica#2026" : "31/12/1999"}
            estado={estado}
            textosSeguranca={segurancaTextos}
            rodapeLegal={tr(profissionalTextos.footerLegal, lang)}
            onIdentificadorChange={setIdentificador}
            onCredencialChange={() => {}}
            onContinuar={() => setEtapaEntrada(2)}
            onEntrar={() => {}}
            onForgot={() => {}}
            onPrimeiroAcesso={() => setTela("cadastro")}
            onInicio={() => {}}
          />
        );
      case "cadastro":
        return (
          <CadastroPaciente
            idioma={lang}
            dados={dados}
            metodoAcesso={metodoCadastro}
            canal={canal}
            consentimento={consentimento}
            estado={estado}
            onDadosChange={atualizarDados}
            onMetodoAcessoChange={setMetodoCadastro}
            onCanalChange={setCanal}
            onConsentimentoChange={setConsentimento}
            onSubmit={() => {}}
            onExisting={() => setTela("entrada")}
          />
        );
      case "confirmar":
        return <ConfirmarPaciente idioma={lang} codigo={codigo} canal={canal} estado={estado} onCodigoChange={setCodigo} onCanalChange={setCanal} onConfirm={() => {}} onResend={() => {}} />;
      case "novaSenha":
        return <NovaSenhaPaciente idioma={lang} senha={senha} confirmacao={confirmacao} estado={estado} onSenhaChange={setSenha} onConfirmacaoChange={setConfirmacao} onSubmit={() => {}} />;
      case "recuperar":
        return <RecuperarPaciente idioma={lang} identificador={identificador} canal={canal} estado={estado} onIdentificadorChange={setIdentificador} onCanalChange={setCanal} onSubmit={() => {}} onVoltar={() => setTela("entrada")} />;
      case "anamnese":
        return <AnamnesePaciente idioma={lang} nome="Maria Exemplo" minutos={12} progresso={rascunho ? 38 : 0} rascunho={rascunho} estado={estado} onPrimary={() => {}} onArea={() => setTela("meuAcesso")} />;
      case "meuAcesso":
        return (
          <MeuAcessoPaciente
            idioma={lang}
            metodoAtual={estado === "sucesso" ? "nascimento" : metodoAtual}
            metodoSelecionado={metodoSelecionado}
            termoAceitoEm="01/12/2026 13:58"
            codigo={codigo}
            estado={estado}
            onMetodoChange={setMetodoSelecionado}
            onCodigoChange={setCodigo}
            onConfirm={() => setMetodoAtual(metodoSelecionado)}
            onVoltar={() => setTela("anamnese")}
          />
        );
      case "termo":
        return (
          <section className="pax-pac-section">
            <div className="pax-pac-container">
              <div className="parxis-login-card pax-pac-card rounded-xl text-center">
                <PaxcareEntryBrand idioma={lang} />
                <button type="button" className="parxis-btn parxis-btn-primary" onClick={() => setTermoAberto(true)} disabled={desabilitado}>
                  <span>{texto(t.openTerm, lang)}</span>
                </button>
              </div>
            </div>
            <TermoOpcaoNascimento aberto={termoAberto} idioma={lang} estado={estado} onAbrirChange={setTermoAberto} onAceitar={() => setTermoAberto(false)} onCancelar={() => setTermoAberto(false)} />
          </section>
        );
    }
  }

  return (
    <PacienteShell idioma={lang} seletorIdioma={<LangSwitcher />} rodape={<EntryPlatformFooter />}>
      <section className="pax-pac-section">
        <div className="pax-pac-container pax-pac-container--wide">
          <div className="parxis-login-card pax-pac-card rounded-xl">
            <PaxcareEntryBrand idioma={lang} />
            <p className="pax-pac-label text-center">{texto(t.eyebrow, lang)}</p>
            <h1 className="pax-pac-title">{texto(t.title, lang)}</h1>
            <p className="pax-pac-lead mt-4">{texto(t.lead, lang)}</p>
            <div className="pax-pac-demo-nav mt-6">
              <div className="pax-pac-demo-group">
                <span className="pax-pac-label">{texto(t.screen, lang)}</span>
                <div className="pax-pac-demo-buttons">
                  {telas.map((item) => <button key={item} type="button" className="pax-pac-demo-button" aria-pressed={tela === item} onClick={() => { setTela(item); if (item !== "termo") setTermoAberto(false); }}>{texto(t.screens[item], lang)}</button>)}
                </div>
              </div>
              <div className="pax-pac-demo-group">
                <span className="pax-pac-label">{texto(t.state, lang)}</span>
                <div className="pax-pac-demo-buttons">
                  {estados.map((item) => <button key={item} type="button" className="pax-pac-demo-button" aria-pressed={estado === item} onClick={() => setEstado(item)}>{texto(pacienteComumTextos.states[item], lang)}</button>)}
                </div>
              </div>
              {tela === "entrada" && (
                <div className="pax-pac-demo-buttons">
                  <button type="button" className="pax-pac-demo-button" aria-pressed={etapaEntrada === 1} onClick={() => setEtapaEntrada(1)}>1 · {texto(entradaPacienteTextos.continue, lang)}</button>
                  <button type="button" className="pax-pac-demo-button" aria-pressed={etapaEntrada === 2 && metodoEntrada === "senha"} onClick={() => { setEtapaEntrada(2); setMetodoEntrada("senha"); }}>2 · {texto(entradaPacienteTextos.password, lang)}</button>
                  <button type="button" className="pax-pac-demo-button" aria-pressed={etapaEntrada === 2 && metodoEntrada === "nascimento"} onClick={() => { setEtapaEntrada(2); setMetodoEntrada("nascimento"); }}>2 · {texto(entradaPacienteTextos.birthDate, lang)}</button>
                </div>
              )}
              {tela === "anamnese" && (
                <div className="pax-pac-demo-buttons">
                  <button type="button" className="pax-pac-demo-button" aria-pressed={!rascunho} onClick={() => setRascunho(false)}>{texto(anamnesePacienteTextos.start, lang)}</button>
                  <button type="button" className="pax-pac-demo-button" aria-pressed={rascunho} onClick={() => setRascunho(true)}>{texto(anamnesePacienteTextos.continue, lang)}</button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      <div className="pax-pac-demo-stage" key={`${tela}-${estado}`}>{renderTela()}</div>
    </PacienteShell>
  );
}
