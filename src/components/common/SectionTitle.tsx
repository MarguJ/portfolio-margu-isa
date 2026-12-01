import type { ReactNode } from "react";
import { marguAsset } from "../../data/portfolio";

export function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="margu-title">
      <img src={`${marguAsset}Marker.svg`} alt="" />
      {children}
    </h2>
  );
}
