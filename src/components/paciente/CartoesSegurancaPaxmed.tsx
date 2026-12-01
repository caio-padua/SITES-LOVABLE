import { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { texto, type Idioma, type segurancaTextos } from "./paciente.textos";

type TextosSeguranca = typeof segurancaTextos;

export type CartoesSegurancaPaxmedProps = {
  idioma: Idioma;
  textos: TextosSeguranca;
};

export function CartoesSegurancaPaxmed({ idioma, textos }: CartoesSegurancaPaxmedProps) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [tipId, setTipId] = useState<string | null>(null);
  const chipRefs = useRef<Array<HTMLButtonElement | null>>([]);

  function focusChip(index: number) {
    const total = textos.cartoes.length;
    const next = ((index % total) + total) % total;
    chipRefs.current[next]?.focus();
  }

  function onChipKeyDown(event: React.KeyboardEvent<HTMLButtonElement>, index: number) {
    switch (event.key) {
      case "ArrowRight":
      case "ArrowDown":
        event.preventDefault();
        focusChip(index + 1);
        break;
      case "ArrowLeft":
      case "ArrowUp":
        event.preventDefault();
        focusChip(index - 1);
        break;
      case "Home":
        event.preventDefault();
        focusChip(0);
        break;
      case "End":
        event.preventDefault();
        focusChip(textos.cartoes.length - 1);
        break;
      case "Escape":
        if (openId) {
          event.preventDefault();
          setOpenId(null);
        }
        break;
    }
  }

  return (
    <div className="parxis-login-card parxis-cert-card pax-pac-security rounded-xl p-5 sm:p-7 md:p-8 mt-6 relative">
      <div className="text-center">
        <p className="text-[10px] uppercase tracking-[0.42em] text-[color:var(--gold)]">{texto(textos.eyebrow, idioma)}</p>
        <h3 className="mt-2 font-serif text-[20px] md:text-[22px] leading-tight">{texto(textos.title, idioma)}</h3>
        <div className="parxis-gold-rule w-12 mx-auto my-3" />
        <p className="text-[11px] text-muted-foreground/90 leading-relaxed">{texto(textos.hint, idioma)}</p>
        <p className="sr-only" aria-live="polite">{texto(textos.keyboard, idioma)}</p>
      </div>

      <ul className="mt-6 grid grid-cols-2 gap-4 sm:gap-5" role="group" aria-label={texto(textos.title, idioma)}>
        {textos.cartoes.map((cartao, index) => {
          const active = openId === cartao.id;
          const tipOpen = tipId === cartao.id;
          const descId = `pax-pac-${cartao.id}-tip-desc`;
          return (
            <li key={cartao.id} className="relative">
              <span id={descId} className="sr-only">{texto(cartao.summary, idioma)}</span>
              <button
                type="button"
                onClick={() => setOpenId(active ? null : cartao.id)}
                onKeyDown={(event) => onChipKeyDown(event, index)}
                onMouseEnter={() => setTipId(cartao.id)}
                onMouseLeave={() => setTipId((current) => current === cartao.id ? null : current)}
                onFocus={() => setTipId(cartao.id)}
                onBlur={() => setTipId((current) => current === cartao.id ? null : current)}
                ref={(element) => { chipRefs.current[index] = element; }}
                aria-expanded={active}
                aria-controls={`pax-pac-cert-panel-${cartao.id}`}
                aria-describedby={descId}
                aria-label={`${cartao.code} — ${texto(cartao.title, idioma)}`}
                className={cn("parxis-cert-chip w-full text-left", active && "parxis-cert-chip--active")}
              >
                <span className="parxis-cert-chip__code">{cartao.code}</span>
                <span className="parxis-cert-chip__label">{texto(cartao.title, idioma)}</span>
              </button>
              <span className={cn("parxis-cert-tip", tipOpen && "parxis-cert-tip--open")} aria-hidden="true">
                <span className="parxis-cert-tip__text">{texto(cartao.summary, idioma)}</span>
                <span className="parxis-cert-tip__arrow" aria-hidden="true" />
              </span>
            </li>
          );
        })}
      </ul>

      {openId && (() => {
        const cartao = textos.cartoes.find((item) => item.id === openId);
        if (!cartao) return null;
        return (
          <div id={`pax-pac-cert-panel-${cartao.id}`} role="region" aria-label={texto(cartao.title, idioma)} className="parxis-cert-detail mt-4 animate-fade-in">
            <div className="flex items-start justify-between gap-3 mb-2">
              <div>
                <p className="text-[10px] uppercase tracking-[0.36em] text-[color:var(--gold)]">{cartao.code}</p>
                <p className="font-serif text-[15px] leading-tight mt-1">{texto(cartao.title, idioma)}</p>
              </div>
              <button type="button" onClick={() => setOpenId(null)} className="text-[10px] uppercase tracking-[0.28em] text-muted-foreground hover:text-[color:var(--gold)] transition-colors shrink-0">
                {texto(textos.close, idioma)} ✕
              </button>
            </div>
            <p className="text-[13px] leading-relaxed text-foreground/90">{texto(cartao.detail, idioma)}</p>
          </div>
        );
      })()}
    </div>
  );
}
