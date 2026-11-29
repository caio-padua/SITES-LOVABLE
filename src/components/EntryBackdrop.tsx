import desktop from "@/assets/login-stamp-refined-desktop.png.asset.json";
import mobile from "@/assets/login-stamp-refined-mobile.png.asset.json";

export function EntryBackdrop() {
  return <div aria-hidden className="entry-backdrop" style={{ "--parxis-fixed-url": `url(${desktop.url})`, "--parxis-fixed-url-mobile": `url(${mobile.url})` } as React.CSSProperties}><div className="parxis-fixed-bg" /><div className="parxis-fixed-veil" /></div>;
}