// The dusk sky, drawn in WebGL so it can carry a light print grain (after the
// afterglow-template light field): the same gradient as the CSS fallback, with
// static noise on ~1.6 CSS-px cells so the bands read as pixelated paper.

export const SKY_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0); // full screen; depth test is off
  }
`;

export const SKY_FRAGMENT = `
  varying vec2 vUv;
  uniform vec2 uRes;      // CSS pixels, so the grain cell is the same on any DPR
  uniform float uGrain;
  uniform vec3 skyZenith;
  uniform vec3 skyMid;
  uniform vec3 skyHorizon;
  uniform float skyMidStop;

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123); }

  void main() {
    // Same gradient as the CSS and the birds' haze, top to bottom
    float t = 1.0 - vUv.y;
    vec3 col = t < skyMidStop
      ? mix(skyZenith, skyMid, t / skyMidStop)
      : mix(skyMid, skyHorizon, (t - skyMidStop) / (1.0 - skyMidStop));

    // Static grain: it sits in the paper, so it never re-seeds per frame.
    col += (hash(floor(vUv * uRes / 1.6)) - 0.5) * uGrain;

    gl_FragColor = vec4(col, 1.0);
  }
`;
