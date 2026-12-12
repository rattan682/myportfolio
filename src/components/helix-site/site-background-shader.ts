import * as THREE from "three";

export const SITE_BG_VERTEX = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

/** Full-page red field — flowing darker caustics, grain, subtle cream lines */
export const SITE_BG_FRAGMENT = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uRes;
  uniform float uScroll;
  uniform vec2 uMouse;
  uniform vec3 uBase;
  uniform vec3 uDeep;
  uniform vec3 uGlow;
  uniform vec3 uInk;

  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(a, b, u.x) + (c - a) * u.y * (1.0 - u.x) + (d - b) * u.x * u.y;
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.55;
    mat2 rot = mat2(0.86, -0.5, 0.5, 0.86);
    for (int i = 0; i < 5; i++) {
      v += a * noise(p);
      p = rot * p * 2.03 + 17.1;
      a *= 0.48;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uRes.x / max(uRes.y, 1.0);
    vec2 p = (uv - 0.5) * vec2(aspect, 1.0);

    float t = uTime * 0.18;
    float scroll = uScroll * 6.28318;
    vec2 mouse = (uMouse - 0.5) * vec2(aspect, 1.0);

    vec2 flow = vec2(t * 0.42, -t * 0.28) + vec2(scroll * 0.35, scroll * 0.18);
    float n1 = fbm(p * 1.35 + flow);
    float n2 = fbm(p * 2.1 - flow.yx * 0.85 + vec2(-t * 0.25, t * 0.15));
    float n3 = noise(p * 8.5 + vec2(t * 0.6, -t * 0.35));

    float caustic = smoothstep(0.38, 0.82, n1) * smoothstep(0.72, 0.35, n2);
    caustic += smoothstep(0.5, 0.78, n2) * 0.35;
    caustic = clamp(caustic, 0.0, 1.0);

    float corner = smoothstep(1.05, 0.12, length(p - vec2(-0.42 * aspect, 0.38)));
    float pool = smoothstep(0.95, 0.05, length(p - vec2(0.38 * aspect, -0.22)));
    float shade = corner * 0.62 + pool * 0.48 + caustic * 0.5;

    float bloom = exp(-length(p - mouse * 0.55) * 2.1) * 0.08;

    vec3 col = mix(uDeep, uBase, 0.38 + shade * 0.62);
    col = mix(col, uGlow, smoothstep(0.58, 0.9, n1) * 0.18 + bloom);

    float vig = smoothstep(1.55, 0.35, length(p)) * 0.18 + 0.82;
    col *= vig;

    float grain = (hash(uv * uRes + fract(uTime * 18.0)) - 0.5) * 0.055;
    col += grain;

    float horizon = smoothstep(0.0015, 0.0, abs(uv.y - (0.3 + uScroll * 0.08)));
    float sweep = smoothstep(0.0025, 0.0, abs(p.x * 0.55 + p.y * 1.1 - 0.15 + sin(t + scroll) * 0.04));
    col += uInk * (horizon * 0.11 + sweep * 0.05 + n3 * 0.025);

    gl_FragColor = vec4(col, 1.0);
  }
`;

export type SiteBackgroundUniforms = {
  uTime: { value: number };
  uRes: { value: THREE.Vector2 };
  uScroll: { value: number };
  uMouse: { value: THREE.Vector2 };
  uBase: { value: THREE.Color };
  uDeep: { value: THREE.Color };
  uGlow: { value: THREE.Color };
  uInk: { value: THREE.Color };
};

export function createSiteBackgroundUniforms(): SiteBackgroundUniforms {
  return {
    uTime: { value: 0 },
    uRes: { value: new THREE.Vector2(1, 1) },
    uScroll: { value: 0 },
    uMouse: { value: new THREE.Vector2(0.5, 0.5) },
    uBase: { value: new THREE.Color("#f2140c") },
    uDeep: { value: new THREE.Color("#2a0302") },
    uGlow: { value: new THREE.Color("#ff6a55") },
    uInk: { value: new THREE.Color("#f7f3ee") },
  };
}

export function createSiteBackgroundMaterial(uniforms: SiteBackgroundUniforms) {
  return new THREE.ShaderMaterial({
    depthWrite: false,
    uniforms,
    vertexShader: SITE_BG_VERTEX,
    fragmentShader: SITE_BG_FRAGMENT,
  });
}