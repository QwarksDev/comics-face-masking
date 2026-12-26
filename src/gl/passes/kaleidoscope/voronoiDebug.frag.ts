import { VORONOI_GLSL } from "./voronoi.glsl";

export const VORONOI_DEBUG_FS = /* glsl */ `
${VORONOI_GLSL}
#define DOT_RADIUS 0.01

void main() {
  vec2 p = positionFromCenter();
  int facet = nearestFacet(p);
  vec3 color = 0.5 + 0.5 * cos(float(facet) * 1.4 + vec3(0.0, 2.0, 4.0));
  outColor = vec4(color * step(DOT_RADIUS, distance(p, u_facetCenters[facet])), 1.0);
}`;
