import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { useLang } from "@/contexts/LanguageContext";
import { PaxmedStaticLogo } from "@/components/PaxmedStaticLogo";
import { CartoesSegurancaPaxmed } from "@/components/paciente/CartoesSegurancaPaxmed";
import { profissionalTextos, segurancaTextos, texto } from "@/components/paciente/paciente.textos";
import { managerEntryUrl } from "@/lib/entry-access";
import { formatEntryIdentifier } from "@/lib/entry-input";

export const Route = createFileRoute("/demonstracao/colaborador")({
  head: () => ({ meta: [
    { title: "PAXMED · Corporate" },
    { name: "description", content: "Entrada reservada à administração geral do PAXMED." },
    { property: "og:title", content: "PAXMED · Corporate" },
    { property: "og:description", content: "Entrada reservada à administração geral do PAXMED." },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] }),
  component: CorporateEntry,
});

function CorporateEntry() {
  const { lang } = useLang();
  const t = profissionalTextos;
  const [usuario, setUsuario] = useState("");
  const [senha, setSenha] = useState("");
  const [showPw, setShowPw] = useState(false);
  // Authentication belongs to Manager: credentials are never sent from this screen.
  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    window.location.assign(managerEntryUrl("corporate"));
  }
  return <section className="relative z-10 px-4 sm:px-6 md:px-10 pb-20 pt-2">
    <div className="paxmed-entry-column">
      <div className="parxis-login-card rounded-xl p-5 sm:p-8 md:p-10 relative">
        <div className="paxmed-login-brand-veil" aria-hidden />
        <PaxmedStaticLogo symbol={false} className="justify-center" />
        <h1 className="mt-3 font-serif text-[36px] md:text-[42px] text-center leading-tight">Corporate</h1>
        <p className="mt-2 text-center text-muted-foreground">{lang === "pt" ? "Administração geral do sistema PAXMED." : "PAXMED system-wide administration."}</p>
        <div className="parxis-gold-rule w-16 mx-auto my-5" />
        <form onSubmit={onSubmit} className="space-y-4" noValidate>
          <label className="block">
            <span className="block text-[11px] uppercase tracking-[0.32em] text-[color:var(--gold)] mb-2">{lang === "pt" ? "CPF ou e-mail" : "CPF or email"}</span>
            <div className="parxis-login-field">
              <input type="text" autoComplete="username" enterKeyHint="next" maxLength={254} value={usuario} onChange={(e) => setUsuario(formatEntryIdentifier(e.target.value))} placeholder={lang === "pt" ? "CPF ou e-mail" : "CPF or email"} />
            </div>
          </label>
          <label className="block">
            <span className="flex items-center justify-between mb-2">
              <span className="text-[11px] uppercase tracking-[0.32em] text-[color:var(--gold)]">{texto(t.password, lang)}</span>
              <a href={managerEntryUrl("corporate")} className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground hover:text-[color:var(--gold)] transition-colors">{texto(t.forgot, lang)}</a>
            </span>
            <div className="parxis-login-field relative">
              <input type={showPw ? "text" : "password"} autoComplete="current-password" value={senha} onChange={(e) => setSenha(e.target.value)} placeholder="••••••••••••" style={{ paddingRight: "4.5rem" }} />
              <button type="button" onClick={() => setShowPw((v) => !v)} aria-label={showPw ? texto(t.hideAria, lang) : texto(t.showAria, lang)} className="absolute right-4 top-1/2 -translate-y-1/2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground hover:text-[color:var(--gold)] transition-colors">
                {showPw ? texto(t.hide, lang) : texto(t.show, lang)}
              </button>
            </div>
          </label>
          <button type="submit" className="parxis-btn parxis-btn-primary w-full mt-2"><span>{lang === "pt" ? "Entrar como administrador" : "Administrator sign in"}</span></button>
        </form>
      </div>
      <CartoesSegurancaPaxmed idioma={lang} textos={segurancaTextos} />
      <p className="mt-6 text-center text-[11px] uppercase tracking-[0.36em] text-foreground/80">{texto(t.footerLegal, lang)}</p>
    </div>
  </section>;
}
