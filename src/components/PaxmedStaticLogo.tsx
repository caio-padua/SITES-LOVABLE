import symbolAsset from "@/assets/paxmed-symbol-complete.png.asset.json";
import wordmarkAsset from "@/assets/paxmed_wordmark.png.asset.json";
import { cn } from "@/lib/utils";

export function PaxmedStaticLogo({ symbol = true, className }: { symbol?: boolean; className?: string }) {
  return (
    <span className={cn("flex min-w-0 items-center gap-2 sm:gap-3", className)} data-paxmed-static-logo>
      {symbol && <img src={symbolAsset.url} alt="Símbolo PAXMED" width={637} height={637} className="h-11 w-11 shrink-0 object-contain" draggable={false} />}
      <span className={cn("paxmed-static-logo-copy", !symbol && "paxmed-static-logo-copy-panel")}>
        <img src={wordmarkAsset.url} alt="PAXMED" width={1830} height={316} className="h-auto w-full object-contain" draggable={false} />
        <span className="paxmed-live-logo-subtitle paxmed-static-logo-subtitle">Clinical Intelligence System</span>
      </span>
    </span>
  );
}