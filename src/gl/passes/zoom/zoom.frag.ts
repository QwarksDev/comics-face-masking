export const ZOOM_FS = /* glsl */ `
uniform vec4 u_view;

void main() {
  outColor = texture(u_input, u_view.xy + v_uv * u_view.zw);
}`;
