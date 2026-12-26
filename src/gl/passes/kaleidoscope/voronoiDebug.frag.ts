import { VORONOI_GLSL } from "./voronoi.glsl";

export const VORONOI_DEBUG_FS = /* glsl */ `
${VORONOI_GLSL}
#define GOLDEN_RATIO 0.618034
#define BORDER_WIDTH 0.004
#define CENTER_RADIUS 0.01

vec3 hueColor(float hue) {
  return clamp(abs(fract(hue + vec3(0.0, 2.0, 1.0) / 3.0) * 6.0 - 3.0) - 1.0, 0.0, 1.0);
}

vec3 cellColor(int cell) {
  return mix(vec3(0.5), hueColor(float(cell) * GOLDEN_RATIO), 0.6);
}

bool isBorder(vec2 uv, int cell) {
  vec2 offset = BORDER_WIDTH * u_resolution.y / u_resolution;
  return voronoiCell(uv + vec2(offset.x, 0.0)) != cell ||
         voronoiCell(uv + vec2(0.0, offset.y)) != cell;
}

void main() {
  int cell = voronoiCell(v_uv);
  vec3 color = isBorder(v_uv, cell) ? vec3(0.0) : cellColor(cell);
  bool isCenter = centerDistance(v_uv, cell) < CENTER_RADIUS * u_resolution.y;
  outColor = vec4(isCenter ? vec3(1.0) : color, 1.0);
}`;
