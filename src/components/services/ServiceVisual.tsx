import type { ServiceVisual as Name } from "@/data/services";
import BrandKit from "./visuals/BrandKit";
import FilmReel from "./visuals/FilmReel";
import PositioningMap from "./visuals/PositioningMap";
import SearchIntent from "./visuals/SearchIntent";
import ViewportDemo from "./visuals/ViewportDemo";

const visuals: Record<Name, () => JSX.Element> = {
  positioning: PositioningMap,
  system: BrandKit,
  reel: FilmReel,
  viewport: ViewportDemo,
  search: SearchIntent,
};

export default function ServiceVisual({ name }: { name: Name }) {
  const Visual = visuals[name];
  return <Visual />;
}
