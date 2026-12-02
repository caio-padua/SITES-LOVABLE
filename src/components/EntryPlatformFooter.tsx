import padconSymbolAsset from "@/assets/padcon-footer-symbol.png.asset.json";
import padconWordmarkAsset from "@/assets/padcon-footer-wordmark.png.asset.json";
import { useLang } from "@/contexts/LanguageContext";

export function EntryPlatformFooter({ veil = false }: { veil?: boolean } = {}) {
  const { lang } = useLang();
  return (
    <footer className={`${veil ? "entry-platform-veil" : "entry-platform-band"} relative z-10 px-4 sm:px-6 md:px-10 py-5 border-t border-border/20 mt-auto`}>
      <div className="mx-auto w-full max-w-7xl">
      <div className="padcon-login-footer flex w-fit items-center">
        <div className="padcon-login-copy flex flex-col items-center justify-center gap-1 text-center leading-tight font-serif">
          <div className="padcon-login-eyebrow font-sans uppercase">{lang === "pt" ? "Desenvolvido sob a Plataforma" : "Developed on the Platform"}</div>
          <div className="flex items-baseline justify-center gap-1">
            <div className="padcon-login-name font-serif font-semibold leading-none">PADCON<span className="padcon-login-registered align-super ml-0.5">®</span></div>
            <div className="padcon-login-platform font-serif italic leading-none">Platform</div>
          </div>
          <div className="padcon-login-subtitle font-serif whitespace-nowrap">Advanced Systems Architecture</div>
        </div>
        <div className="padcon-login-image flex flex-col items-center justify-center shrink-0">
          <img src={padconSymbolAsset.url} alt="Símbolo PADCON" className="padcon-entry-symbol select-none object-contain" draggable={false} />
          <img src={padconWordmarkAsset.url} alt="PADCON" className="padcon-entry-wordmark select-none object-contain" draggable={false} />
        </div>
      </div>
      </div>
    </footer>
  );
}