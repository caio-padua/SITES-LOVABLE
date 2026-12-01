import { useRef } from "react";
import { apenasDigitos } from "./paciente.utils";
import { confirmarPacienteTextos, texto, type Idioma } from "./paciente.textos";

export function CodigoAcesso({ idioma, valor, onChange, desabilitado = false }: {
  idioma: Idioma;
  valor: string;
  onChange: (codigo: string) => void;
  desabilitado?: boolean;
}) {
  const refs = useRef<Array<HTMLInputElement | null>>([]);
  const digitos = Array.from({ length: 6 }, (_, index) => valor[index] ?? "");

  function atualizar(index: number, entrada: string) {
    const novos = apenasDigitos(entrada, 6);
    if (novos.length > 1) {
      const codigo = apenasDigitos(`${valor.slice(0, index)}${novos}`, 6);
      onChange(codigo);
      refs.current[Math.min(index + novos.length, 5)]?.focus();
      return;
    }
    const proximo = `${valor.slice(0, index)}${novos}${valor.slice(index + 1)}`.slice(0, 6);
    onChange(proximo);
    if (novos && index < 5) refs.current[index + 1]?.focus();
  }

  function colar(event: React.ClipboardEvent<HTMLInputElement>) {
    event.preventDefault();
    const codigo = apenasDigitos(event.clipboardData.getData("text"), 6);
    onChange(codigo);
    refs.current[Math.min(codigo.length, 5)]?.focus();
  }

  return (
    <div className="pax-pac-code" role="group" aria-label={texto(confirmarPacienteTextos.title, idioma)} onPaste={colar}>
      {digitos.map((digito, index) => (
        <input
          key={index}
          ref={(element) => { refs.current[index] = element; }}
          type="text"
          inputMode="numeric"
          autoComplete={index === 0 ? "one-time-code" : "off"}
          maxLength={6}
          value={digito}
          onChange={(event) => atualizar(index, event.target.value)}
          onKeyDown={(event) => {
            if (event.key === "Backspace" && !digito && index > 0) refs.current[index - 1]?.focus();
            if (event.key === "ArrowLeft" && index > 0) refs.current[index - 1]?.focus();
            if (event.key === "ArrowRight" && index < 5) refs.current[index + 1]?.focus();
          }}
          aria-label={`${texto(confirmarPacienteTextos.digitLabel, idioma)} ${index + 1}`}
          disabled={desabilitado}
        />
      ))}
    </div>
  );
}
