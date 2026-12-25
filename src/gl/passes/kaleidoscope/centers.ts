import type { Vec2 } from "../../types";

export interface CenterLayout {
  rings: number;
  pointsPerRing: number;
  ringSpacing: number;
  rotation: number;
}

type CenterGenerator = (
  layout: CenterLayout,
  resolution: Vec2,
) => readonly Vec2[];

export const generateCenters: CenterGenerator = () => [[0.5, 0.5]];
