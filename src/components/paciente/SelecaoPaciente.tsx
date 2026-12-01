import { CalendarDays, LockKeyhole, Mail, MessageCircle, Send } from "lucide-react";
import { pacienteComumTextos, texto, type CanalCodigo, type Idioma, type MetodoAcesso } from "./paciente.textos";

export function SelecaoCanal({ idioma, valor, onChange, desabilitado = false }: {
  idioma: Idioma;
  valor: CanalCodigo;
  onChange: (canal: CanalCodigo) => void;
  desabilitado?: boolean;
}) {
  const canais = [
    { id: "email" as const, Icon: Mail },
    { id: "whatsapp" as const, Icon: MessageCircle },
    { id: "telegram" as const, Icon: Send },
  ];
  return (
    <div className="pax-pac-options pax-pac-options--three">
      {canais.map(({ id, Icon }) => (
        <button key={id} type="button" className="pax-pac-option" aria-pressed={valor === id} onClick={() => onChange(id)} disabled={desabilitado}>
          <span className="pax-pac-option-title"><Icon size={18} aria-hidden="true" className="text-[color:var(--gold)]" />{texto(pacienteComumTextos.channels[id], idioma)}</span>
        </button>
      ))}
    </div>
  );
}

export function SelecaoMetodoAcesso({ idioma, valor, onChange, desabilitado = false, rotulos }: {
  idioma: Idioma;
  valor: MetodoAcesso;
  onChange: (metodo: MetodoAcesso) => void;
  desabilitado?: boolean;
  rotulos: {
    senha: { pt: string; en: string };
    nascimento: { pt: string; en: string };
    seguro: { pt: string; en: string };
    pratico: { pt: string; en: string };
  };
}) {
  return (
    <div className="pax-pac-options">
      <button type="button" className="pax-pac-option" aria-pressed={valor === "senha"} onClick={() => onChange("senha")} disabled={desabilitado}>
        <span className="pax-pac-option-title"><LockKeyhole size={18} aria-hidden="true" className="text-[color:var(--gold)]" />{texto(rotulos.senha, idioma)}</span>
        <span className="pax-pac-badge">{texto(rotulos.seguro, idioma)}</span>
      </button>
      <button type="button" className="pax-pac-option" aria-pressed={valor === "nascimento"} onClick={() => onChange("nascimento")} disabled={desabilitado}>
        <span className="pax-pac-option-title"><CalendarDays size={18} aria-hidden="true" className="text-[color:var(--gold)]" />{texto(rotulos.nascimento, idioma)}</span>
        <span className="pax-pac-badge">{texto(rotulos.pratico, idioma)}</span>
      </button>
    </div>
  );
}
