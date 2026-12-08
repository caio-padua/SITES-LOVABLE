import type { ReactNode } from "react";
import desktop from "@/assets/login-stamp-refined-desktop.png.asset.json";
import mobile from "@/assets/login-stamp-refined-mobile.png.asset.json";
import { PaxmedStaticLogo } from "@/components/PaxmedStaticLogo";
import { EntryAccessButtons } from "@/components/EntryAccessButtons";
import { pacienteComumTextos, texto, type Idioma } from "./paciente.textos";

export type PacienteShellProps = {
  idioma: Idioma;
  children: ReactNode;
  seletorIdioma: ReactNode;
  rodape: ReactNode;
};

export function PacienteShell({ idioma, children, seletorIdioma, rodape }: PacienteShellProps) {
  return (
    <main
      className="parxis-app parxis-login-page pax-pac-shell min-h-screen text-foreground relative"
      style={{
        ["--parxis-fixed-url" as string]: `url(${desktop.url})`,
        ["--parxis-fixed-url-mobile" as string]: `url(${mobile.url})`,
        ["--parxis-atelier-url" as string]: `url(${desktop.url})`,
      }}
    >
      <div className="parxis-fixed-bg" aria-hidden />
      <div className="parxis-fixed-veil" aria-hidden />
      <header className="paxmed-top-veil relative z-20 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-4 sm:px-6 md:px-10 py-5 sm:py-6">
        <a href="/" className="flex min-w-0 items-center gap-2 sm:gap-3" aria-label="PAXMED — início">
          <PaxmedStaticLogo />
        </a>
        <div className="flex items-center gap-3">
          <a href="/" className="hidden md:inline-flex text-[11px] uppercase tracking-[0.32em] text-foreground/80 hover:text-[color:var(--gold)] transition-colors">
            ← {texto(pacienteComumTextos.back, idioma)}
          </a>
          {seletorIdioma}
        </div>
      </header>
      <div className="relative z-10 px-4 pb-5 flex justify-center"><EntryAccessButtons active="cliente" /></div>
      {children}
      {rodape}
    </main>
  );
}
