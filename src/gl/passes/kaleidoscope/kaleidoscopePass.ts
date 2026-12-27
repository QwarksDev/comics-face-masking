import type { Pass } from "../../types";
import { createFullscreenProgram, drawFullscreen } from "../fullscreenProgram";
import { facetCenters, type FacetLayout } from "./centers";
import { KALEIDOSCOPE_FS } from "./kaleidoscope.frag";
import { MAX_FACETS } from "./voronoi.glsl";
import { VORONOI_DEBUG_FS } from "./voronoiDebug.frag";

export interface KaleidoscopeParams extends FacetLayout {
  opacity: number;
  softness: number;
  dispersion: number;
  debug: boolean;
}

export const KALEIDOSCOPE_DEFAULTS: KaleidoscopeParams = {
  rings: 3,
  facetsPerRing: 8,
  ringSpacing: 0.8,
  rotation: 0.5,
  opacity: 0.8,
  softness: 0.08,
  dispersion: 0.06,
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
        const centers = facetCenters(params).slice(0, MAX_FACETS);
        const { loc, use } = params.debug ? voronoiDebug : kaleidoscope;
        use(frame);
        gl.uniform2fv(loc("u_facetCenters"), centers.flat());
        gl.uniform1i(loc("u_facetCount"), centers.length);
        gl.uniform1f(loc("u_opacity"), params.opacity);
        gl.uniform1f(loc("u_softness"), params.softness);
        gl.uniform1f(loc("u_dispersion"), params.dispersion);
        drawFullscreen(gl);
      };
    },
  };
}
