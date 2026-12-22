// The hero's 3D speed ring: a tilted ring of glowing particles that fills up like a
// speed gauge to 99%, with a little dust around it. One draw call per layer, a tiny
// shader, and it pauses whenever it is off screen or the tab is hidden.
// Loaded on demand by components/HeroScene.tsx; never part of the first page load.
import {
  AdditiveBlending,
  BufferAttribute,
  BufferGeometry,
  Color,
  Group,
  NormalBlending,
  PerspectiveCamera,
  Points,
  Scene,
  ShaderMaterial,
  WebGLRenderer,
} from "three";

const VERT = /* glsl */ `
  attribute float aAngle;
  attribute float aSize;
  attribute float aMix;
  uniform float uProgress;
  uniform float uTime;
  uniform float uPixelRatio;
  uniform vec3 uA;
  uniform vec3 uB;
  uniform vec3 uC;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec3 p = position;
    // a slow breathing wobble so the ring feels alive
    p.z += sin(aAngle * 6.0 + uTime * 0.9) * 0.06;
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = aSize * uPixelRatio * (9.0 / -mv.z);
    // gauge: particles past the current progress stay dim
    float on = step(aAngle, uProgress * 6.2831853);
    vec3 c = aMix < 0.5 ? mix(uA, uB, aMix * 2.0) : mix(uB, uC, (aMix - 0.5) * 2.0);
    vColor = c;
    vAlpha = mix(0.12, 1.0, on);
  }
`;

const FRAG = /* glsl */ `
  uniform float uOpacity;
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    vec2 d = gl_PointCoord - 0.5;
    float r = length(d);
    if (r > 0.5) discard;
    float soft = smoothstep(0.5, 0.0, r);
    gl_FragColor = vec4(vColor, soft * vAlpha * uOpacity);
  }
`;

function cssColor(name: string, fallback: string) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return new Color(v || fallback);
}

function rand(seed: { s: number }) {
  // small deterministic random so the ring looks the same on every visit
  seed.s = (seed.s * 16807) % 2147483647;
  return (seed.s - 1) / 2147483646;
}

export function mountHeroScene(host: HTMLElement): (() => void) | undefined {
  let renderer: WebGLRenderer;
  try {
    renderer = new WebGLRenderer({ alpha: true, antialias: false, powerPreference: "low-power" });
  } catch {
    return undefined;
  }
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  renderer.setPixelRatio(dpr);
  renderer.setClearColor(0x000000, 0);
  host.appendChild(renderer.domElement);

  const scene = new Scene();
  const camera = new PerspectiveCamera(34, 1, 0.1, 50);
  camera.position.set(0, 0, 10);

  const group = new Group();
  group.rotation.set(1.18, 0, -0.32);
  scene.add(group);

  const seed = { s: 7 };

  // Ring
  const N = 2600;
  const pos = new Float32Array(N * 3);
  const ang = new Float32Array(N);
  const size = new Float32Array(N);
  const mixv = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    const spread = (rand(seed) + rand(seed) + rand(seed) - 1.5) * 0.22;
    const lift = (rand(seed) - 0.5) * 0.16;
    const R = 2.75 + spread;
    pos[i * 3] = Math.cos(a) * R;
    pos[i * 3 + 1] = Math.sin(a) * R;
    pos[i * 3 + 2] = lift;
    ang[i] = a;
    size[i] = 1.2 + rand(seed) * 2.2;
    mixv[i] = i / N;
  }
  const ringGeo = new BufferGeometry();
  ringGeo.setAttribute("position", new BufferAttribute(pos, 3));
  ringGeo.setAttribute("aAngle", new BufferAttribute(ang, 1));
  ringGeo.setAttribute("aSize", new BufferAttribute(size, 1));
  ringGeo.setAttribute("aMix", new BufferAttribute(mixv, 1));

  const uniforms = {
    uProgress: { value: 0 },
    uTime: { value: 0 },
    uPixelRatio: { value: dpr },
    uOpacity: { value: 1 },
    uA: { value: new Color() },
    uB: { value: new Color() },
    uC: { value: new Color() },
  };
  const ringMat = new ShaderMaterial({
    uniforms,
    vertexShader: VERT,
    fragmentShader: FRAG,
    transparent: true,
    depthWrite: false,
  });
  const ring = new Points(ringGeo, ringMat);
  ring.rotation.z = Math.PI / 2; // gauge starts at the top
  group.add(ring);

  // Dust: a few hundred specks drifting around the ring
  const D = 420;
  const dpos = new Float32Array(D * 3);
  const dang = new Float32Array(D);
  const dsize = new Float32Array(D);
  const dmix = new Float32Array(D);
  for (let i = 0; i < D; i++) {
    const a = rand(seed) * Math.PI * 2;
    const r = 1.6 + rand(seed) * 3.2;
    dpos[i * 3] = Math.cos(a) * r;
    dpos[i * 3 + 1] = Math.sin(a) * r;
    dpos[i * 3 + 2] = (rand(seed) - 0.5) * 3;
    dang[i] = 0; // always "on"
    dsize[i] = 0.8 + rand(seed) * 1.6;
    dmix[i] = rand(seed);
  }
  const dustGeo = new BufferGeometry();
  dustGeo.setAttribute("position", new BufferAttribute(dpos, 3));
  dustGeo.setAttribute("aAngle", new BufferAttribute(dang, 1));
  dustGeo.setAttribute("aSize", new BufferAttribute(dsize, 1));
  dustGeo.setAttribute("aMix", new BufferAttribute(dmix, 1));
  const dustUniforms = { ...uniforms, uProgress: { value: 1 }, uOpacity: { value: 0.45 } };
  const dustMat = new ShaderMaterial({
    uniforms: dustUniforms,
    vertexShader: VERT,
    fragmentShader: FRAG,
    transparent: true,
    depthWrite: false,
  });
  const dust = new Points(dustGeo, dustMat);
  group.add(dust);

  // Colours follow the light or dark theme
  const applyTheme = () => {
    const dark = document.documentElement.dataset.theme === "dark";
    uniforms.uA.value.copy(cssColor("--ring-a", "#2dd4bf"));
    uniforms.uB.value.copy(cssColor("--ring-b", "#3ed37d"));
    uniforms.uC.value.copy(cssColor("--ring-c", "#c8f169"));
    for (const m of [ringMat, dustMat]) {
      m.blending = dark ? AdditiveBlending : NormalBlending;
      m.needsUpdate = true;
    }
  };
  applyTheme();
  const themeObserver = new MutationObserver(applyTheme);
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });

  // Size
  const resize = () => {
    const w = host.clientWidth || 1;
    const h = host.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  resize();
  const ro = new ResizeObserver(resize);
  ro.observe(host);

  // Pointer parallax
  let tx = 0;
  let ty = 0;
  const onMove = (e: PointerEvent) => {
    tx = (e.clientX / window.innerWidth - 0.5) * 0.35;
    ty = (e.clientY / window.innerHeight - 0.5) * 0.25;
  };
  window.addEventListener("pointermove", onMove, { passive: true });

  // Compile shaders once before the first frame, so the first frame is cheap.
  renderer.compile(scene, camera);

  // Loop, paused when off screen or hidden
  let raf = 0;
  let visible = true;
  let t0 = performance.now();
  const startAt = t0;
  const frame = (now: number) => {
    raf = 0;
    const t = (now - startAt) / 1000;
    const dt = Math.min((now - t0) / 1000, 0.05);
    t0 = now;
    // fill the gauge to 99% over ~2.2s, easing out
    const k = Math.min(t / 2.2, 1);
    uniforms.uProgress.value = 0.99 * (1 - Math.pow(1 - k, 3));
    uniforms.uTime.value = t;
    ring.rotation.z += dt * 0.05;
    dust.rotation.z -= dt * 0.03;
    group.rotation.y += (tx - group.rotation.y) * 0.05;
    group.rotation.x += (1.18 + ty - group.rotation.x) * 0.05;
    renderer.render(scene, camera);
    if (visible && !document.hidden) raf = requestAnimationFrame(frame);
  };
  const kick = () => {
    if (!raf && visible && !document.hidden) {
      t0 = performance.now();
      raf = requestAnimationFrame(frame);
    }
  };
  const io = new IntersectionObserver((entries) => {
    visible = entries.some((e) => e.isIntersecting);
    kick();
  });
  io.observe(host);
  document.addEventListener("visibilitychange", kick);
  kick();

  return () => {
    if (raf) cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    themeObserver.disconnect();
    document.removeEventListener("visibilitychange", kick);
    window.removeEventListener("pointermove", onMove);
    ringGeo.dispose();
    dustGeo.dispose();
    ringMat.dispose();
    dustMat.dispose();
    renderer.dispose();
    renderer.domElement.remove();
  };
}
