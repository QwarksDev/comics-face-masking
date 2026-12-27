export const MAX_FACETS = 64;

export const VORONOI_GLSL = /* glsl */ `
uniform vec2 u_facetCenters[${MAX_FACETS}];
uniform int u_facetCount;

vec2 positionFromCenter() {
  return (v_uv - 0.5) * vec2(u_resolution.x / u_resolution.y, 1.0);
}

int nearestFacet(vec2 p) {
  int nearest = 0;
  for (int i = 1; i < u_facetCount; i++) {
    if (distance(p, u_facetCenters[i]) < distance(p, u_facetCenters[nearest])) nearest = i;
  }
  return nearest;
}
`;
