export const PRESENT_FS = /* glsl */ `#version 300 es
precision highp float;

in vec2 v_uv;
out vec4 outColor;

uniform sampler2D u_input;

void main() { outColor = texture(u_input, v_uv); }`;
