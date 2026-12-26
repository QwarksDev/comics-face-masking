import { VORONOI_GLSL } from "./voronoi.glsl";

export const KALEIDOSCOPE_FS = /* glsl */ `
${VORONOI_GLSL}
#define SCREEN_CENTER vec2(0.5)
uniform float u_opacity;

vec2 mirrorAtEdges(vec2 uv) {
  return 1.0 - abs(mod(uv, 2.0) - 1.0);
}

vec3 facetCopy(vec2 uv) {
  vec2 facetShift = u_centers[voronoiCell(uv)] - SCREEN_CENTER;
  return texture(u_input, mirrorAtEdges(uv - facetShift)).rgb;
}

void main() {
  vec3 original = texture(u_input, v_uv).rgb;
  outColor = vec4(mix(original, facetCopy(v_uv), u_opacity), 1.0);
}`;
