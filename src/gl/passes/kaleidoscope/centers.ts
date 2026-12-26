import type { Vec2 } from "../../types";

export interface CenterLayout {
  rings: number;
  pointsPerRing: number;
  ringSpacing: number;
  rotation: number;
}

const SCREEN_CENTER: Vec2 = [0.5, 0.5];

function ringCenters(
  ring: number,
  { pointsPerRing, ringSpacing, rotation }: CenterLayout,
  aspect: number,
): Vec2[] {
  const radius = (ringSpacing * (1 - Math.pow(0.75, ring + 1))) / (1 - 0.75);
  const brickOffset = (ring % 2) * 0.5;
  const angleStep = (2 * Math.PI) / pointsPerRing;
  return Array.from({ length: pointsPerRing }, (_, i) => {
    const angle = (i + rotation + brickOffset) * angleStep;
    return [
      SCREEN_CENTER[0] + (Math.cos(angle) * radius) / aspect,
      SCREEN_CENTER[1] + Math.sin(angle) * radius,
    ];
  });
}

export function generateCenters(
  layout: CenterLayout,
  [width, height]: Vec2,
): Vec2[] {
  const rings = Array.from({ length: layout.rings }, (_, ring) =>
    ringCenters(ring, layout, width / height),
  );
  return [SCREEN_CENTER, ...rings.flat()];
}
