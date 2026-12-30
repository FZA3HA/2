/** GLSL for the APERTURE worlds (kept as strings, no asset pipeline). */

const NOISE = `
float hash21(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1.0, 0.0)), f.x),
             mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fbm(vec2 p) {
  float value = 0.0;
  float amplitude = 0.5;
  for (int i = 0; i < 5; i++) {
    value += amplitude * noise(p);
    p *= 2.02;
    amplitude *= 0.5;
  }
  return value;
}
`;

/* ---------- liquid chrome (skyV) ---------- */

export const chromeVertex = `
uniform float uTime;
uniform vec2 uPointer;
varying vec2 vUv;
varying vec3 vNormal;
varying float vWave;

${NOISE}

void main() {
  vUv = uv;
  vec3 p = position;
  float n = fbm(uv * 3.0 + uTime * 0.05);
  float wave = sin(uv.x * 8.0 + uTime * 0.6) * 0.10
             + sin(uv.y * 6.0 - uTime * 0.4) * 0.07
             + n * 0.22;
  wave += (uPointer.y - 0.5) * 0.25;
  p.z += wave;
  vWave = wave;
  float dx = cos(uv.x * 8.0 + uTime * 0.6) * 0.12;
  float dy = cos(uv.y * 6.0 - uTime * 0.4) * 0.09;
  vNormal = normalize(vec3(-dx, -dy, 1.0));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`;

export const chromeFragment = `
uniform float uTime;
uniform vec3 uAccent;
uniform vec2 uPointer;
varying vec2 vUv;
varying vec3 vNormal;
varying float vWave;

void main() {
  vec3 n = normalize(vNormal + vec3((uPointer - 0.5) * 0.18, 0.0));
  vec3 viewDir = vec3(0.0, 0.0, 1.0);
  float fresnel = pow(1.0 - max(dot(n, viewDir), 0.0), 3.0);
  float band = smoothstep(0.1, 0.95, n.y * 0.5 + 0.5);
  float strip = smoothstep(0.86, 0.99, sin((n.x + uTime * 0.02) * 7.0) * 0.5 + 0.5);
  vec3 deep = vec3(0.008, 0.012, 0.016);
  vec3 col = mix(deep, uAccent * 0.4, band * 0.7);
  col += vec3(0.75, 0.82, 0.88) * strip * 0.3;
  col += uAccent * fresnel * 0.35;
  col += vec3(0.01, 0.012, 0.014) * vWave * 6.0;
  float vignette = smoothstep(0.95, 0.25, length(vUv - 0.5));
  col *= 0.35 + vignette * 0.75;
  gl_FragColor = vec4(col, 1.0);
}
`;

/* ---------- flowing silk (wedding) ---------- */

export const silkVertex = `
uniform float uTime;
uniform vec2 uPointer;
varying vec2 vUv;

${NOISE}

void main() {
  vUv = uv;
  vec3 p = position;
  float fold = fbm(uv * 2.4 + vec2(uTime * 0.04, uTime * 0.02));
  p.z += (fold - 0.5) * 0.55 + sin(uv.x * 6.0 + uTime * 0.4) * 0.08;
  p.x += (uPointer.x - 0.5) * 0.12 * uv.y;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
}
`;

export const silkFragment = `
uniform float uTime;
uniform vec3 uAccent;
uniform vec2 uPointer;
varying vec2 vUv;

${NOISE}

void main() {
  vec2 uv = vUv;
  uv.x += uPointer.x * 0.08;
  float n = fbm(uv * 3.0 + vec2(uTime * 0.06, uTime * 0.03));
  float folds = sin((uv.x + n * 0.7) * 13.0) * 0.5 + 0.5;
  float sheen = pow(folds, 4.0);
  vec3 deep = vec3(0.055, 0.012, 0.02);
  vec3 mid = vec3(0.28, 0.10, 0.09);
  vec3 col = mix(deep, mid, folds * 0.85);
  col += uAccent * sheen * 0.55;
  col += vec3(1.0, 0.92, 0.88) * pow(folds, 9.0) * 0.22;
  gl_FragColor = vec4(col, 1.0);
}
`;

/* ---------- atmosphere glow (imsakiyah) ---------- */

export const atmosphereVertex = `
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`;

export const atmosphereFragment = `
uniform vec3 uAccent;
uniform float uTime;
varying vec2 vUv;
void main() {
  vec2 p = vUv - 0.5;
  float d = length(p);
  float aura = smoothstep(0.72, 0.05, d);
  float band = sin(d * 14.0 - uTime * 0.3) * 0.5 + 0.5;
  vec3 col = uAccent * aura * (0.25 + band * 0.12);
  gl_FragColor = vec4(col, aura * 0.5);
}
`;
