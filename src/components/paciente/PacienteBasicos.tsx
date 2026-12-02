import type { ReactNode } from "react";
import { Check, ShieldCheck } from "lucide-react";
import { PaxcareEntryBrand } from "./PaxcareEntryBrand";
import { pacienteComumTextos, texto, type EstadoVisual, type Idioma, type TextoBilingue } from "./paciente.textos";

export function PacienteCartao({ titulo, idioma, children, largo = false, modeloAssinatura = false, tituloDestaque = false, subtitulo }: { subtitulo?: string; titulo: string; idioma: Idioma; children: ReactNode; largo?: boolean; modeloAssinatura?: boolean; tituloDestaque?: boolean }) {
  return (
    <section className="pax-pac-section">
      <div className={largo ? "pax-pac-container pax-pac-container--wide" : "pax-pac-container"}>
        <div className={tituloDestaque ? "parxis-login-card pax-pac-card pax-pac-card--ritmo rounded-xl" : "parxis-login-card pax-pac-card rounded-xl"}>
          <PaxcareEntryBrand idioma={idioma} modeloAssinatura={modeloAssinatura} />
          <h1 className={tituloDestaque ? "pax-pac-title pax-pac-title--destaque" : "pax-pac-title"}>{titulo}</h1>
          {subtitulo ? <p className="pax-pac-title-sub">{subtitulo}</p> : null}
          <div className={tituloDestaque ? "parxis-gold-rule pax-pac-rule-even w-16 mx-auto" : "parxis-gold-rule w-16 mx-auto my-5"} />
          {children}
        </div>
      </div>
    </section>
  );
}

export function EstadoPaciente({ estado, idioma, erro, sucesso, bloqueado }: {
  estado: EstadoVisual;
  idioma: Idioma;
  erro?: string;
  sucesso?: string;
  bloqueado?: string;
}) {
  if (estado === "normal" || estado === "carregando") return null;
  const mensagem = estado === "erro"
    ? erro
    : estado === "sucesso"
      ? sucesso ?? texto(pacienteComumTextos.success, idioma)
      : bloqueado ?? texto(pacienteComumTextos.blocked, idioma);
  if (!mensagem) return null;
  return <p className={`pax-pac-status pax-pac-status--${estado}`} role={estado === "erro" || estado === "bloqueado" ? "alert" : "status"}>{mensagem}</p>;
}

export function AvisoDemonstracao({ idioma }: { idioma: Idioma }) {
  return <p className="pax-pac-demo-note">{texto(pacienteComumTextos.demoNotice, idioma)}</p>;
}

export function RegrasSenhaVisuais({ idioma, regras, titulo, itens }: {
  idioma: Idioma;
  regras: Record<string, boolean>;
  titulo: string;
  itens: Record<string, TextoBilingue>;
}) {
  return (
    <div>
      <p className="pax-pac-label">{titulo}</p>
      <ul className="pax-pac-password-rules">
        {Object.entries(itens).map(([chave, rotulo]) => (
          <li key={chave} className="pax-pac-password-rule" data-valid={regras[chave] === true}>
            <Check size={15} aria-hidden="true" />
            <span>{texto(rotulo, idioma)}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function AvisoPrivacidade({ children }: { children: ReactNode }) {
  return <p className="pax-pac-privacy"><ShieldCheck size={18} aria-hidden="true" className="shrink-0 mt-0.5 text-[color:var(--gold)]" /><span>{children}</span></p>;
}
