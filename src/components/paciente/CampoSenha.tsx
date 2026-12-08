import { useId, useState } from "react";
import { Button } from "@/components/ui/button";
import { pacienteComumTextos, texto, type Idioma } from "./paciente.textos";

export function CampoSenha({ idioma, rotulo, valor, onChange, autoComplete = "current-password", desabilitado = false, ocultarRotulo = false }: {
  idioma: Idioma;
  rotulo: string;
  valor: string;
  onChange: (valor: string) => void;
  autoComplete?: string;
  desabilitado?: boolean;
  ocultarRotulo?: boolean;
}) {
  const id = useId();
  const [visivel, setVisivel] = useState(false);
  return (
    <label className="block" htmlFor={id}>
      <span className={ocultarRotulo ? "sr-only" : "pax-pac-label"}>{rotulo}</span>
      <div className="parxis-login-field pax-pac-input-wrap">
        <input id={id} type={visivel ? "text" : "password"} autoComplete={autoComplete} value={valor} onChange={(event) => onChange(event.target.value)} placeholder="••••••••••••" className="pax-pac-password-input" disabled={desabilitado} />
        <Button variant="ghost" type="button" className="pax-pac-input-action" onClick={() => setVisivel((atual) => !atual)} aria-label={visivel ? texto(pacienteComumTextos.hidePassword, idioma) : texto(pacienteComumTextos.showPassword, idioma)} disabled={desabilitado}>
          {visivel ? texto(pacienteComumTextos.hide, idioma) : texto(pacienteComumTextos.show, idioma)}
        </Button>
      </div>
    </label>
  );
}
