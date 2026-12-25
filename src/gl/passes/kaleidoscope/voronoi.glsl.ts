export const MAX_CENTERS = 64;

export const VORONOI_GLSL = /* glsl */ `
#define MAX_CENTERS ${MAX_CENTERS}
uniform vec2 u_centers[MAX_CENTERS];
uniform int u_centerCount;

int voronoiCell(vec2 uv) {
  return 0;
}
`;
