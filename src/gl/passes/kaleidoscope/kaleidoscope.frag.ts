import { VORONOI_GLSL } from "./voronoi.glsl";

export const KALEIDOSCOPE_FS = /* glsl */ `
${VORONOI_GLSL}
#define SPECTRAL_SAMPLES 16
#define MIN_FACET_WEIGHT 0.05
#define GAMMA 2.2
#define HIGHLIGHT_BOOST 0.85
uniform float u_opacity;
uniform float u_softness;
uniform float u_dispersion;

vec2 mirrorAtEdges(vec2 uv) {
  return 1.0 - abs(mod(uv, 2.0) - 1.0);
}

vec3 toLight(vec3 color) {
  vec3 light = pow(color, vec3(GAMMA));
  return light / (1.0 - HIGHLIGHT_BOOST * light);
}

vec3 toColor(vec3 light) {
  return pow(light / (1.0 + HIGHLIGHT_BOOST * light), vec3(1.0 / GAMMA));
}

vec3 inputLight(vec2 p) {
  vec2 uv = p * vec2(u_resolution.y / u_resolution.x, 1.0) + 0.5;
  return toLight(texture(u_input, mirrorAtEdges(uv)).rgb);
}

float sampleJitter() {
  return fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
}

vec3 spectrum(float wavelength) {
  return clamp(1.5 - abs(4.0 * wavelength - vec3(1.0, 2.0, 3.0)), 0.0, 1.0);
}

vec3 facetLight(vec2 p, int facet) {
  if (facet == 0) return inputLight(p);

  float jitter = sampleJitter();
  vec3 light = vec3(0.0);
  vec3 total = vec3(0.0);
  for (int i = 0; i < SPECTRAL_SAMPLES; i++) {
    float wavelength = (float(i) + jitter) / float(SPECTRAL_SAMPLES);
    vec3 tint = spectrum(wavelength);
    float bend = 1.0 + u_dispersion * (wavelength - 0.5);
    light += tint * inputLight(p - u_facetCenters[facet] * bend);
    total += tint;
  }
  return light / total;
}

vec3 lensColor(vec2 p) {
  float nearestDistance = distance(p, u_facetCenters[nearestFacet(p)]);
  vec3 light = vec3(0.0);
  float total = 0.0;
  for (int i = 0; i < u_facetCount; i++) {
    float extraDistance = distance(p, u_facetCenters[i]) - nearestDistance;
    float weight = exp(-extraDistance / max(u_softness, 1e-5)) - MIN_FACET_WEIGHT;
    if (weight <= 0.0) continue;
    light += weight * facetLight(p, i);
    total += weight;
  }
  return toColor(light / total);
}

void main() {
  vec3 original = texture(u_input, v_uv).rgb;
  outColor = vec4(mix(original, lensColor(positionFromCenter()), u_opacity), 1.0);
}`;
