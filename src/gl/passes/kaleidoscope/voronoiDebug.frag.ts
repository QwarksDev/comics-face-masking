import { VORONOI_GLSL } from "./voronoi.glsl";

export const VORONOI_DEBUG_FS = /* glsl */ `
${VORONOI_GLSL}

void main() {
  outColor = vec4(v_uv, 0.0, 1.0);
}`;
