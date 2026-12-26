import type { Vec2 } from "../../types";

export interface FacetLayout {
  rings: number;
  facetsPerRing: number;
  ringSpacing: number;
  rotation: number;
}

const RING_FALLOFF = 0.4;

export function facetCenters({
  rings,
  facetsPerRing,
  ringSpacing,
  rotation,
}: FacetLayout): Vec2[] {
  const centers: Vec2[] = [[0, 0]];
  let radius = 0;
  let spacing = ringSpacing;
  for (let ring = 0; ring < rings; ring++) {
    radius += spacing;
    spacing *= RING_FALLOFF;
    const brickOffset = (ring % 2) * 0.5;
    for (let i = 0; i < facetsPerRing; i++) {
      const angle = ((i + rotation + brickOffset) * 2 * Math.PI) / facetsPerRing;
      centers.push([radius * Math.cos(angle), radius * Math.sin(angle)]);
    }
  }
  return centers;
}
