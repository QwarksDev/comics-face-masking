import type { Pass } from "../../types";
import { createFullscreenProgram, drawFullscreen } from "../fullscreenProgram";
import { type CenterLayout, generateCenters } from "./centers";
import { KALEIDOSCOPE_FS } from "./kaleidoscope.frag";
import { MAX_CENTERS } from "./voronoi.glsl";
import { VORONOI_DEBUG_FS } from "./voronoiDebug.frag";

export interface KaleidoscopeParams extends CenterLayout {
  opacity: number;
  debug: boolean;
}

export const KALEIDOSCOPE_DEFAULTS: KaleidoscopeParams = {
  rings: 2,
  pointsPerRing: 12,
  ringSpacing: 0.25,
  rotation: 0,
  opacity: 1,
  debug: false,
};

export function kaleidoscopePass(
  params: KaleidoscopeParams = { ...KALEIDOSCOPE_DEFAULTS },
): Pass {
  return {
    create(gl) {
      const kaleidoscope = createFullscreenProgram(gl, KALEIDOSCOPE_FS);
      const voronoiDebug = createFullscreenProgram(gl, VORONOI_DEBUG_FS);

      return (frame) => {
        const centers = generateCenters(params, frame.resolution).slice(
          0,
          MAX_CENTERS,
        );
        const { loc, use } = params.debug ? voronoiDebug : kaleidoscope;
        use(frame);
        gl.uniform2fv(loc("u_centers"), centers.flat());
        gl.uniform1i(loc("u_centerCount"), centers.length);
        gl.uniform1f(loc("u_opacity"), params.opacity);
        drawFullscreen(gl);
      };
    },
  };
}
