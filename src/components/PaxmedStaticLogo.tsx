import symbolAsset from "@/assets/paxmed-symbol-champagne.png.asset.json";
import wordmarkAsset from "@/assets/paxmed_wordmark.png.asset.json";
import { cn } from "@/lib/utils";

export function PaxmedStaticLogo({ symbol = true, className }: { symbol?: boolean; className?: string }) {
  return (
    <span className={cn("flex min-w-0 items-center gap-2 sm:gap-3", className)} data-paxmed-static-logo>
      {symbol && <img src={symbolAsset.url} alt="Símbolo PAXMED" width={452} height={452} className="h-11 w-11 shrink-0 object-contain" draggable={false} />}
      <img src={wordmarkAsset.url} alt="PAXMED" width={1830} height={316} className={cn("h-auto max-w-full object-contain", symbol ? "w-[136px] sm:w-[164px]" : "w-[190px] sm:w-[220px]")} draggable={false} />
    </span>
  );
}