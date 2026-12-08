import { useState, type FormEvent, type ReactNode } from "react";
import { PaxmedStaticLogo } from "@/components/PaxmedStaticLogo";
import { formatClinicIdentifier } from "@/lib/entry-input";
import { EntryAccessButtons } from "@/components/EntryAccessButtons";
import { CartoesSegurancaPaxmed } from "./CartoesSegurancaPaxmed";
import { texto, type Idioma, type profissionalTextos, type segurancaTextos } from "./paciente.textos";

export type LoginProfissionalProps = {
  idioma: Idioma;
  textos: typeof profissionalTextos;
  textosSeguranca: typeof segurancaTextos;
  fundoDesktopUrl: string;
  fundoMobileUrl: string;
  email: string;
  senha: string;
  carregando: boolean;
  apiConfigurada: boolean;
  sessao?: { nome?: string } | null;
  logo: ReactNode;
  voltar: ReactNode;
  seletorIdioma: ReactNode;
  banner?: ReactNode;
  rodape?: ReactNode;
  onEmailChange: (valor: string) => void;
  onSenhaChange: (valor: string) => void;
  onSubmit: (event: FormEvent<HTMLFormElement>) => void;
  onForgot: () => void;
  onLogout: () => void;
};

export function LoginProfissional({
  idioma,
  textos,
  textosSeguranca,
  fundoDesktopUrl,
  fundoMobileUrl,
  email,
  senha,
  carregando,
  apiConfigurada,
  sessao,
  logo,
  voltar,
  seletorIdioma,
  banner,
  rodape,
  onEmailChange,
  onSenhaChange,
  onSubmit,
  onForgot,
  onLogout,
}: LoginProfissionalProps) {
  const [showPw, setShowPw] = useState(false);

  return (
    <main
      className="parxis-app parxis-login-page min-h-screen text-foreground relative"
      style={{
        ["--parxis-fixed-url" as string]: `url(${fundoDesktopUrl})`,
        ["--parxis-fixed-url-mobile" as string]: `url(${fundoMobileUrl})`,
        ["--parxis-atelier-url" as string]: `url(${fundoDesktopUrl})`,
      }}
    >
      <div className="parxis-fixed-bg" aria-hidden />
      <div className="parxis-fixed-veil" aria-hidden />
      {banner}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden
        style={{
          background: "radial-gradient(120% 90% at 50% 0%, rgba(0,0,0,0.10) 0%, transparent 55%), radial-gradient(120% 90% at 50% 100%, rgba(0,0,0,0.18) 0%, transparent 60%), linear-gradient(180deg, rgba(0,0,0,0.06), rgba(0,0,0,0.14))",
        }}
      />

      <header className="paxmed-top-veil relative z-20 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 sm:px-6 md:px-10 py-5 sm:py-6">
        {logo}
        <div className="flex items-center gap-3">
          {sessao && (
            <button
              type="button"
              onClick={onLogout}
              className="inline-flex items-center gap-2 rounded-md border border-[rgba(242,184,23,0.28)] bg-black/25 px-3 py-1.5 text-[10px] uppercase tracking-[0.32em] text-foreground/85 hover:text-[color:var(--gold)] hover:border-[color:var(--gold)] transition-colors"
              aria-label={texto(textos.logout, idioma)}
              title={sessao.nome}
            >
              <svg aria-hidden viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                <path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3" />
                <path d="M10 17l-5-5 5-5" />
                <path d="M15 12H5" />
              </svg>
              {texto(textos.logout, idioma)}
            </button>
          )}
          {voltar}
          {seletorIdioma}
        </div>
      </header>

      <section className="relative z-10 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center px-4 sm:px-6 md:px-10 lg:px-16 pb-16 sm:pb-20 pt-2 lg:pt-6">
        <div className="hidden lg:block">
          <div className="max-w-xl rounded-2xl p-8 lg:p-10" style={{ background: "rgba(5, 3, 3, 0.28)" }}>
            <p className="text-[12px] uppercase tracking-[0.42em] text-[color:var(--gold)] mb-5">
              {texto(textos.eyebrow, idioma)} · {texto(textos.brand, idioma)}
            </p>
            <h1
              className="font-serif text-[44px] xl:text-[54px] leading-[1.05] mb-5"
              style={{
                background: "linear-gradient(180deg, #FBEBAA 0%, #C9B070 55%, #8A6A20 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              {texto(textos.headline, idioma)}
            </h1>
            <div className="parxis-gold-rule w-24 mb-5" />
            <p className="text-[17px] text-foreground/95 font-light leading-relaxed">{texto(textos.lead, idioma)}</p>
            <ul className="mt-10 space-y-4 text-[15px] text-foreground/90">
              {textos.trust.map((item) => <TrustRow key={item.pt} label={texto(item, idioma)} />)}
            </ul>
          </div>
        </div>

        <div className="relative w-full max-w-[460px] mx-auto lg:ml-auto">
          <div className="mb-5 flex justify-center"><EntryAccessButtons active="clinica" /></div>
          <div className="parxis-login-card rounded-xl p-5 sm:p-8 md:p-10 relative">
            <div className="paxmed-login-brand-veil" aria-hidden />
            <PaxmedStaticLogo symbol={false} className="justify-center" />
            <h2 className="mt-3 font-serif text-[36px] md:text-[42px] text-center leading-tight">{texto(textos.tabIn, idioma)}</h2>
            <div className="parxis-gold-rule w-16 mx-auto my-5" />

            {!apiConfigurada && <p className="mb-4 text-center text-[12px] text-muted-foreground">{texto(textos.demo, idioma)}</p>}

            <form onSubmit={onSubmit} className="space-y-4" noValidate>
              <label className="block">
                <span className="block text-[11px] uppercase tracking-[0.32em] text-[color:var(--gold)] mb-2">{texto(textos.email, idioma)}</span>
                <div className="parxis-login-field">
                  <input id="login-username" type="text" autoComplete="username" enterKeyHint="next" maxLength={254} required value={email} onChange={(event) => onEmailChange(formatClinicIdentifier(event.target.value))} placeholder={idioma === "pt" ? "CPF, CNPJ ou e-mail" : "CPF, CNPJ or email"} />
                </div>
              </label>

              <label className="block">
                <span className="flex items-center justify-between mb-2">
                  <span className="text-[11px] uppercase tracking-[0.32em] text-[color:var(--gold)]">{texto(textos.password, idioma)}</span>
                  <button type="button" onClick={onForgot} className="text-[11px] uppercase tracking-[0.28em] text-muted-foreground hover:text-[color:var(--gold)] transition-colors">
                    {texto(textos.forgot, idioma)}
                  </button>
                </span>
                <div className="parxis-login-field relative">
                  <input type={showPw ? "text" : "password"} autoComplete="current-password" required minLength={8} value={senha} onChange={(event) => onSenhaChange(event.target.value)} placeholder="••••••••••••" style={{ paddingRight: "4.5rem" }} />
                  <button
                    type="button"
                    onClick={() => setShowPw((value) => !value)}
                    aria-label={showPw ? texto(textos.hideAria, idioma) : texto(textos.showAria, idioma)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-[11px] uppercase tracking-[0.2em] text-muted-foreground hover:text-[color:var(--gold)] transition-colors"
                  >
                    {showPw ? texto(textos.hide, idioma) : texto(textos.show, idioma)}
                  </button>
                </div>
              </label>

              <button type="submit" disabled={carregando} className="parxis-btn parxis-btn-primary w-full mt-2">
                <span>{carregando ? texto(textos.loading, idioma) : texto(textos.submitIn, idioma)}</span>
              </button>
            </form>
          </div>

          <CartoesSegurancaPaxmed idioma={idioma} textos={textosSeguranca} />
          <p className="mt-6 text-center text-[11px] uppercase tracking-[0.36em] text-foreground/80">{texto(textos.footerLegal, idioma)}</p>
        </div>
      </section>
      {rodape}
    </main>
  );
}

function TrustRow({ label }: { label: string }) {
  return (
    <li className="flex items-start gap-3">
      <span aria-hidden className="mt-[6px] h-[6px] w-[6px] rounded-full" style={{ background: "linear-gradient(180deg, #FBEBAA, #8A6A20)" }} />
      <span className="leading-relaxed">{label}</span>
    </li>
  );
}
