import { useState } from "react";
import { AvisoDemonstracao, EstadoPaciente, PacienteCartao } from "./PacienteBasicos";
import { CodigoAcesso } from "./CodigoAcesso";
import { SelecaoMetodoAcesso } from "./SelecaoPaciente";
import { TermoOpcaoNascimento } from "./TermoOpcaoNascimento";
import { meuAcessoPacienteTextos, pacienteComumTextos, texto, type EstadoVisual, type Idioma, type MetodoAcesso } from "./paciente.textos";

export function MeuAcessoPaciente({ idioma, metodoAtual, metodoSelecionado, termoAceitoEm, codigo, estado = "normal", onMetodoChange, onCodigoChange, onConfirm, onVoltar }: {
  idioma: Idioma;
  metodoAtual: MetodoAcesso;
  metodoSelecionado: MetodoAcesso;
  termoAceitoEm?: string;
  codigo: string;
  estado?: EstadoVisual;
  onMetodoChange: (metodo: MetodoAcesso) => void;
  onCodigoChange: (codigo: string) => void;
  onConfirm: () => void;
  onVoltar: () => void;
}) {
  const t = meuAcessoPacienteTextos;
  const [termoEscolhaAberto, setTermoEscolhaAberto] = useState(false);
  const [termoLeituraAberto, setTermoLeituraAberto] = useState(false);
  const desabilitado = estado === "carregando" || estado === "bloqueado";
  const houveEscolhaNova = metodoAtual !== metodoSelecionado;

  function escolher(metodo: MetodoAcesso) {
    if (metodo === "nascimento" && metodoSelecionado !== "nascimento") { setTermoEscolhaAberto(true); return; }
    onMetodoChange(metodo);
  }

  return (
    <PacienteCartao titulo={texto(t.title, idioma)} idioma={idioma} largo>
      <AvisoDemonstracao idioma={idioma} />
      <SelecaoMetodoAcesso
        idioma={idioma}
        valor={metodoSelecionado}
        onChange={escolher}
        desabilitado={desabilitado}
        rotulos={{ senha: t.password, nascimento: t.birth, seguro: { pt: "", en: "" }, pratico: t.birthWarning }}
      />

      {houveEscolhaNova && (
        <section aria-labelledby="pax-pac-confirmar-troca" className="mt-8">
          <h2 id="pax-pac-confirmar-troca" className="pax-pac-section-title">{texto(t.confirmTitle, idioma)}</h2>
          <form onSubmit={(event) => { event.preventDefault(); if (!desabilitado) onConfirm(); }} noValidate>
            <CodigoAcesso idioma={idioma} valor={codigo} onChange={onCodigoChange} desabilitado={desabilitado} />
            <button type="submit" className="parxis-btn parxis-btn-primary pax-pac-primary" disabled={desabilitado}>
              <span>{estado === "carregando" ? texto(pacienteComumTextos.loading, idioma) : texto(t.confirm, idioma)}</span>
            </button>
          </form>
        </section>
      )}
      <EstadoPaciente estado={estado} idioma={idioma} erro={texto(t.error, idioma)} sucesso={texto(t.success, idioma)} />

      <section className="pax-pac-term-fixed" aria-labelledby="pax-pac-termo-acesso">
        <h2 id="pax-pac-termo-acesso" className="pax-pac-section-title">{texto(t.termTitle, idioma)}</h2>
        <p className="pax-pac-term-line"><strong>{texto(t.current, idioma)}</strong> {metodoAtual === "senha" ? texto(t.password, idioma) : texto(t.birth, idioma)}</p>
        {metodoAtual === "nascimento" && termoAceitoEm && <p className="pax-pac-term-line">{texto(t.acceptedAt, idioma)} {termoAceitoEm}</p>}
        <button type="button" className="pax-pac-link mt-3" onClick={() => setTermoLeituraAberto(true)}>{texto(t.readTerm, idioma)}</button>
      </section>
      <div className="pax-pac-links"><button type="button" className="pax-pac-link" onClick={onVoltar}>{texto(t.back, idioma)}</button></div>

      <TermoOpcaoNascimento
        aberto={termoEscolhaAberto}
        idioma={idioma}
        onAbrirChange={setTermoEscolhaAberto}
        onAceitar={() => { onMetodoChange("nascimento"); setTermoEscolhaAberto(false); }}
        onCancelar={() => setTermoEscolhaAberto(false)}
      />
      <TermoOpcaoNascimento
        aberto={termoLeituraAberto}
        idioma={idioma}
        somenteLeitura
        onAbrirChange={setTermoLeituraAberto}
        onAceitar={() => setTermoLeituraAberto(false)}
        onCancelar={() => setTermoLeituraAberto(false)}
      />
    </PacienteCartao>
  );
}
