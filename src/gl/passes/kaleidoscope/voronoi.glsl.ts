export const MAX_CENTERS = 64;

export const VORONOI_GLSL = /* glsl */ `
#define MAX_CENTERS ${MAX_CENTERS}
uniform vec2 u_centers[MAX_CENTERS];
uniform int u_centerCount;

float centerDistance(vec2 uv, int cell) {
  return distance(uv * u_resolution, u_centers[cell] * u_resolution);
}

int voronoiCell(vec2 uv) {
  int nearest = 0;
  float nearestDistance = centerDistance(uv, 0);
  for (int i = 1; i < u_centerCount; i++) {
    float d = centerDistance(uv, i);
    if (d < nearestDistance) {
      nearest = i;
      nearestDistance = d;
    }
  }
  return nearest;
}
`;
