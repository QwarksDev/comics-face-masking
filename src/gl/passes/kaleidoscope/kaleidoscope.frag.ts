import { VORONOI_GLSL } from "./voronoi.glsl";

export const KALEIDOSCOPE_FS = /* glsl */ `
${VORONOI_GLSL}
uniform float u_opacity;

void main() {
  outColor = texture(u_input, v_uv);
}`;
