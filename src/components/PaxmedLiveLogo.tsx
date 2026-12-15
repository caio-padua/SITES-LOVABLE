import wordmarkAsset from "@/assets/paxmed_wordmark.png.asset.json";
import symbolAsset from "@/assets/paxmed_simbolo_vidro.png.asset.json";
import { PaxterRasterGlow } from "./paxter-fx/PaxterRasterGlow";

/** Official symbol engine and raster lettering share the same 12-second cycle. */
export function PaxmedLiveLogo() {
  return (
    <span className="paxmed-live-logo">
      <span className="paxmed-glass-symbol" aria-hidden="true">
        <img src={symbolAsset.url} alt="" width={30} height={30} />
      </span>
      <span className="paxmed-live-logo-copy">
        <PaxterRasterGlow
          facePng={wordmarkAsset.url}
          faceCleanPng={wordmarkAsset.url}
          width={150}
          cycleDelay={900}
          className="paxmed-live-logo-word"
          alt="PAXMED"
        />
        <span className="paxmed-live-logo-subtitle">Clinical Intelligence System</span>
      </span>
    </span>
  );
}