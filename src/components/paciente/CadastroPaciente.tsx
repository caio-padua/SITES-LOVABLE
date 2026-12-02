import { useState } from "react";
import { EstadoPaciente, PacienteCartao } from "./PacienteBasicos";
import { CampoSenha } from "./CampoSenha";
import { SelecaoCanal, SelecaoMetodoAcesso } from "./SelecaoPaciente";
import { TermoOpcaoNascimento } from "./TermoOpcaoNascimento";
import { mascaraCpf, mascaraNascimento, mascaraTelefone } from "./paciente.utils";
import { formatName } from "@/lib/vitrine-gate";
import { formatIntlPhone } from "@/lib/vitrine-gate";
import { EntryPhoneMode } from "@/components/EntryPhoneMode";
import {
  cadastroPacienteTextos,
  pacienteComumTextos,
  texto,
  type CanalCodigo,
  type EstadoVisual,
  type Idioma,
  type MetodoAcesso,
} from "./paciente.textos";

export type DadosCadastroPaciente = {
  nome: string;
  cpf: string;
  nascimento: string;
  email: string;
  telefone: string;
  sexo: string;
  senha: string;
  confirmarSenha: string;
};

export const dadosCadastroVazios: DadosCadastroPaciente = {
  nome: "", cpf: "", nascimento: "", email: "", telefone: "", sexo: "", senha: "", confirmarSenha: "",
};

export type CadastroPacienteProps = {
  idioma: Idioma;
  dados: DadosCadastroPaciente;
  metodoAcesso: MetodoAcesso;
  canal: CanalCodigo;
  consentimento: boolean;
  estado?: EstadoVisual;
  onDadosChange: (campo: keyof DadosCadastroPaciente, valor: string) => void;
  onMetodoAcessoChange: (metodo: MetodoAcesso) => void;
  onCanalChange: (canal: CanalCodigo) => void;
  onConsentimentoChange: (aceito: boolean) => void;
  onSubmit: () => void;
  onExisting: () => void;
};

export function CadastroPaciente({
  idioma,
  dados,
  metodoAcesso,
  canal,
  consentimento,
  estado = "normal",
  onDadosChange,
  onMetodoAcessoChange,
  onCanalChange,
  onConsentimentoChange,
  onSubmit,
  onExisting,
}: CadastroPacienteProps) {
  const t = cadastroPacienteTextos;
  const [termoAberto, setTermoAberto] = useState(false);
  const desabilitado = estado === "carregando" || estado === "bloqueado";

  function escolherMetodo(metodo: MetodoAcesso) {
    if (metodo === "nascimento") { setTermoAberto(true); return; }
    onMetodoAcessoChange("senha");
  }

  return (
    <PacienteCartao titulo={texto(t.title, idioma)} idioma={idioma} largo>
      <form className="pax-pac-form" aria-busy={estado === "carregando"} onSubmit={(event) => { event.preventDefault(); if (!desabilitado) onSubmit(); }} noValidate>
        <div className="pax-pac-form pax-pac-form--two">
          <CampoTexto id="pax-pac-nome" rotulo={texto(t.fullName, idioma)} valor={dados.nome} onChange={(valor) => onDadosChange("nome", formatName(valor))} autoComplete="name" desabilitado={desabilitado} />
          <CampoTexto id="pax-pac-cpf" rotulo={texto(t.cpf, idioma)} valor={dados.cpf} onChange={(valor) => onDadosChange("cpf", mascaraCpf(valor))} inputMode="numeric" placeholder="000.000.000-00" desabilitado={desabilitado} />
          <CampoTexto id="pax-pac-nascimento" rotulo={texto(t.birthDate, idioma)} valor={dados.nascimento} onChange={(valor) => onDadosChange("nascimento", mascaraNascimento(valor))} inputMode="numeric" autoComplete="bday" placeholder={idioma === "pt" ? "dd/mm/aaaa" : "dd/mm/yyyy"} desabilitado={desabilitado} />
          <CampoTexto id="pax-pac-email" rotulo={texto(t.email, idioma)} valor={dados.email} onChange={(valor) => onDadosChange("email", valor)} type="email" autoComplete="email" placeholder="voce@email.com" desabilitado={desabilitado} />
          <div>
            <CampoTexto id="pax-pac-telefone" rotulo={texto(t.phone, idioma)} valor={dados.telefone} onChange={(valor) => onDadosChange("telefone", dados.telefone.startsWith("+") ? formatIntlPhone(valor) : mascaraTelefone(valor))} inputMode="tel" autoComplete="tel" placeholder={dados.telefone.startsWith("+") ? "+351 912345678" : "(00) 00000-0000"} desabilitado={desabilitado} />
            <EntryPhoneMode international={dados.telefone.startsWith("+")} language={idioma} disabled={desabilitado} onChange={(international) => {
              if (international === dados.telefone.startsWith("+")) return;
              onDadosChange("telefone", international ? "+" : "");
            }} />
          </div>
          <div>
            <span className="pax-pac-label">{texto(t.biologicalSex, idioma)}</span>
            <div className="pax-pac-options">
              <button type="button" className="pax-pac-option !min-h-[3.25rem]" aria-pressed={dados.sexo === "feminino"} onClick={() => onDadosChange("sexo", "feminino")} disabled={desabilitado}>{texto(t.female, idioma)}</button>
              <button type="button" className="pax-pac-option !min-h-[3.25rem]" aria-pressed={dados.sexo === "masculino"} onClick={() => onDadosChange("sexo", "masculino")} disabled={desabilitado}>{texto(t.male, idioma)}</button>
            </div>
          </div>
          <CampoSenha idioma={idioma} rotulo={texto(t.password, idioma)} valor={dados.senha} onChange={(valor) => onDadosChange("senha", valor)} autoComplete="new-password" desabilitado={desabilitado} />
          <CampoSenha idioma={idioma} rotulo={texto(t.confirmPassword, idioma)} valor={dados.confirmarSenha} onChange={(valor) => onDadosChange("confirmarSenha", valor)} autoComplete="new-password" desabilitado={desabilitado} />
        </div>
        <p className="pax-pac-option-description">{texto(t.passwordRule, idioma)}</p>

        <section aria-labelledby="pax-pac-metodo-cadastro">
          <h2 id="pax-pac-metodo-cadastro" className="pax-pac-section-title">{texto(t.accessQuestion, idioma)}</h2>
          <SelecaoMetodoAcesso idioma={idioma} valor={metodoAcesso} onChange={escolherMetodo} desabilitado={desabilitado} rotulos={{ senha: t.passwordOption, nascimento: t.birthOption, seguro: t.safer, pratico: t.practical }} />
        </section>

        <section aria-labelledby="pax-pac-canal-cadastro">
          <h2 id="pax-pac-canal-cadastro" className="pax-pac-section-title">{texto(t.channelQuestion, idioma)}</h2>
          <SelecaoCanal idioma={idioma} valor={canal} onChange={onCanalChange} desabilitado={desabilitado} />
        </section>

        <label className="pax-pac-check">
          <input type="checkbox" checked={consentimento} onChange={(event) => onConsentimentoChange(event.target.checked)} disabled={desabilitado} />
          <span>{texto(t.consent, idioma)}</span>
        </label>
        <button type="submit" className="parxis-btn parxis-btn-primary pax-pac-primary" disabled={desabilitado}>
          <span>{estado === "carregando" ? texto(pacienteComumTextos.loading, idioma) : texto(t.submit, idioma)}</span>
        </button>
      </form>
      <EstadoPaciente estado={estado} idioma={idioma} erro={texto(t.error, idioma)} sucesso={texto(t.success, idioma)} />
      <div className="pax-pac-links"><button type="button" className="pax-pac-link" onClick={onExisting}>{texto(t.existing, idioma)}</button></div>

      <TermoOpcaoNascimento
        aberto={termoAberto}
        idioma={idioma}
        onAbrirChange={setTermoAberto}
        onAceitar={() => { onMetodoAcessoChange("nascimento"); setTermoAberto(false); }}
        onCancelar={() => setTermoAberto(false)}
      />
    </PacienteCartao>
  );
}

function CampoTexto({ id, rotulo, valor, onChange, type = "text", inputMode, autoComplete, placeholder, desabilitado }: {
  id: string;
  rotulo: string;
  valor: string;
  onChange: (valor: string) => void;
  type?: string;
  inputMode?: "text" | "numeric" | "tel" | "email";
  autoComplete?: string;
  placeholder?: string;
  desabilitado?: boolean;
}) {
  return (
    <label className="block" htmlFor={id}>
      <span className="pax-pac-label">{rotulo}</span>
      <div className="parxis-login-field pax-pac-input-wrap">
        <input id={id} type={type} inputMode={inputMode} autoComplete={autoComplete} value={valor} onChange={(event) => onChange(event.target.value)} placeholder={placeholder} disabled={desabilitado} />
      </div>
    </label>
  );
}
