import padconAsset from "@/assets/padcon-entry-paxmed-gold.png.asset.json";
import { useLang } from "@/contexts/LanguageContext";

export function EntryPlatformFooter() {
  const { lang } = useLang();
  return (
    <footer className="relative z-10 px-4 sm:px-6 md:px-10 pt-8 pb-4 sm:pb-5 border-t border-border/20">
      <div className="padcon-login-footer mr-auto flex w-fit items-center">
        <div className="padcon-login-copy flex flex-col items-center justify-center gap-1 text-center leading-tight font-serif">
          <div className="padcon-login-eyebrow font-sans uppercase">{lang === "pt" ? "Desenvolvido sob a Plataforma" : "Developed on the Platform"}</div>
          <div className="flex items-baseline justify-center gap-1">
            <div className="padcon-login-name font-serif font-semibold leading-none">PADCON<span className="padcon-login-registered align-super ml-0.5">®</span></div>
            <div className="padcon-login-platform font-serif italic leading-none">Platform</div>
          </div>
          <div className="padcon-login-subtitle font-serif whitespace-nowrap">Advanced Systems Architecture</div>
        </div>
        <div className="padcon-login-image flex items-center justify-center shrink-0">
          <img src={padconAsset.url} alt="PADCON" className="h-full w-auto shrink-0 select-none object-contain" draggable={false} />
        </div>
      </div>
    </footer>
  );
}