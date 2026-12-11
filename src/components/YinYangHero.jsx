"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

const TOTAL_PARTICLES = 34000;
const STAR_COUNT = 2200;
const DISC_RADIUS = 3.85;
const SPHERE_RADIUS = 2.45;

const colYangWhite = new THREE.Color("#FFF9EB");
const colYangCream = new THREE.Color("#F5DFB0");
const colYangGold = new THREE.Color("#E8C48E");
const colSeamGlow = new THREE.Color("#FFCE8A");
const colYinEmber = new THREE.Color("#B85A32");
const colYinCrimson = new THREE.Color("#8C3822");
const colYinAmberDark = new THREE.Color("#5E2419");
const colYinObsidian = new THREE.Color("#2A1412");
const colYinEyeCore = new THREE.Color("#FFF9EB");

function clamp01(v) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

/**
 * Classify (nx, ny) inside unit circle into Taijitu regions:
 * 'yang', 'yin', 'yangEye', 'yinEye', 'seam', 'ring'
 */
function classifyTaijitu(nx, ny) {
  const r = Math.hypot(nx, ny);
  if (r > 0.965) return "ring";

  const dTopEye = Math.hypot(nx, ny - 0.5);
  const dBotEye = Math.hypot(nx, ny + 0.5);
  if (dTopEye < 0.145) return "yinEye";
  if (dBotEye < 0.145) return "yangEye";

  const ay = Math.abs(ny);
  const sCurveX =
    Math.sqrt(Math.max(0, 0.25 - Math.pow(ay - 0.5, 2))) * (ny >= 0 ? 1 : -1);
  const distToSeam = Math.abs(nx - sCurveX);
  if (distToSeam < 0.034) return "seam";

  return nx < sCurveX ? "yang" : "yin";
}

/**
 * Assign particle color & base point size based on Taijitu region
 */
function assignParticleAppearance(region, c) {
  let size = 1.0;
  const pick = Math.random();
  if (region === "yang" || region === "yangEye") {
    if (pick < 0.45) {
      c.copy(colYangWhite).lerp(colYangCream, Math.random() * 0.4);
    } else if (pick < 0.85) {
      c.copy(colYangCream).lerp(colYangGold, Math.random() * 0.6);
    } else {
      c.copy(colYangGold).lerp(colSeamGlow, Math.random() * 0.5);
    }
    size =
      region === "yangEye"
        ? 1.15 + Math.random() * 1.15
        : 0.85 + Math.random() * 1.35;
  } else if (region === "seam" || region === "ring") {
    c.copy(colSeamGlow).lerp(colYangWhite, Math.random() * 0.55);
    size = 0.72 + Math.random() * 1.1;
  } else if (region === "yinEye") {
    c.copy(colYinObsidian).lerp(colYinEyeCore, Math.random() * 0.28);
    size = 1.05 + Math.random() * 1.1;
  } else {
    if (pick < 0.38) {
      c.copy(colYinEmber).lerp(colYangGold, Math.random() * 0.25);
    } else if (pick < 0.74) {
      c.copy(colYinCrimson).lerp(colYinAmberDark, Math.random() * 0.65);
    } else {
      c.copy(colYinObsidian).lerp(colYinAmberDark, Math.random() * 0.75);
    }
    size = 0.78 + Math.random() * 1.3;
  }
  return size;
}

/**
 * Interactive 3D Particle Yin-Yang Scrollytelling Experience
 * Morphs smoothly via vertical scroll across 3 states:
 *  - Stage 1 (0% - 30%):   Volumetric 3D Yin-Yang Taijitu Sphere ("Born from Balance.")
 *  - Stage 2 (30% - 55%):  3D Starfield Camera Fly-Through Dispersion
 *  - Stage 3 (55% - 100%): Perspective-Tilted 3D Swirling Yin-Yang Galaxy Disc
 */
export default function YinYangHero({ onEnterPortfolio }) {
  const containerRef = useRef(null);
  const scrollTrackRef = useRef(null);
  const headline1Ref = useRef(null);
  const scrollCueRef = useRef(null);
  const stageLabelRef = useRef(null);
  const stageDotRef = useRef(null);
  const onEnterRef = useRef(onEnterPortfolio);

  useEffect(() => {
    onEnterRef.current = onEnterPortfolio;
  }, [onEnterPortfolio]);

  const [drawerOpen, setDrawerOpen] = useState(false);
  const [uiHidden, setUiHidden] = useState(false);
  const [autoScrolling, setAutoScrolling] = useState(false);
  const [rotSpeed, setRotSpeed] = useState(1.0);
  const [discTiltDeg, setDiscTiltDeg] = useState(68);
  const [glowDensity, setGlowDensity] = useState(1.0);

  const simRef = useRef({
    rawScroll: 0,
    smoothScroll: 0,
    mouseX: 0,
    mouseY: 0,
    isDragging: false,
    dragStartX: 0,
    dragStartY: 0,
    orbitYaw: 0,
    orbitPitch: 0,
    rotationMultiplier: 1.0,
    discTiltDeg: 68,
    glowDensity: 1.0,
    autoScrolling: false,
    autoDirection: 1,
    triggerRipple: null,
  });

  useEffect(() => {
    simRef.current.rotationMultiplier = rotSpeed;
  }, [rotSpeed]);

  useEffect(() => {
    simRef.current.discTiltDeg = discTiltDeg;
  }, [discTiltDeg]);

  useEffect(() => {
    simRef.current.glowDensity = glowDensity;
  }, [glowDensity]);

  useEffect(() => {
    simRef.current.autoScrolling = autoScrolling;
  }, [autoScrolling]);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });

    const container = containerRef.current;
    const scrollTrack = scrollTrackRef.current;
    if (!container || !scrollTrack) return;

    const sim = simRef.current;
    sim.rawScroll = 0;
    sim.smoothScroll = 0;

    // 1. Initialize Three.js Scene, Camera & Alpha-Blended WebGL Renderer
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x050507, 0.022);

    const camera = new THREE.PerspectiveCamera(
      45,
      window.innerWidth / window.innerHeight,
      0.1,
      120
    );
    camera.position.set(0, 0, window.innerWidth < 768 ? 15.0 : 11.4);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    // 2. Hierarchical Transform Groups
    const assemblyGroup = new THREE.Group();
    const spinGroup = new THREE.Group();
    assemblyGroup.add(spinGroup);
    scene.add(assemblyGroup);

    // 3. Build Dual-Target 3D Particle Buffers (34,000 Particles)
    const discPositions = new Float32Array(TOTAL_PARTICLES * 3);
    const spherePositions = new Float32Array(TOTAL_PARTICLES * 3);
    const explodeOffsets = new Float32Array(TOTAL_PARTICLES * 3);
    const colors = new Float32Array(TOTAL_PARTICLES * 3);
    const sizes = new Float32Array(TOTAL_PARTICLES);
    const phases = new Float32Array(TOTAL_PARTICLES);
    const radialNorm = new Float32Array(TOTAL_PARTICLES);

    const tempColor = new THREE.Color();

    for (let i = 0; i < TOTAL_PARTICLES; i++) {
      const i3 = i * 3;

      let rNorm = Math.pow(Math.random(), 0.54);
      let theta = Math.random() * Math.PI * 2;

      if (i % 9 === 0) {
        rNorm = 0.97 + Math.random() * 0.03;
      } else if (i % 7 === 0) {
        const sy = (Math.random() * 2 - 1) * 0.98;
        const sx =
          Math.sqrt(Math.max(0, 0.25 - Math.pow(Math.abs(sy) - 0.5, 2))) *
          (sy >= 0 ? 1 : -1);
        const jitterX = (Math.random() - 0.5) * 0.045;
        const jitterY = (Math.random() - 0.5) * 0.045;
        rNorm = Math.min(0.99, Math.hypot(sx + jitterX, sy + jitterY));
        theta = Math.atan2(sy + jitterY, sx + jitterX);
      }

      const swirlAngle = theta + Math.pow(rNorm, 1.6) * 0.22;
      const discX = Math.cos(swirlAngle) * rNorm * DISC_RADIUS;
      const discZ = Math.sin(swirlAngle) * rNorm * DISC_RADIUS;
      const discThickness = (1.0 - rNorm * 0.65) * 0.16;
      const discY = (Math.random() - 0.5) * discThickness;

      discPositions[i3] = discX;
      discPositions[i3 + 1] = discY;
      discPositions[i3 + 2] = discZ;

      const nx = Math.cos(theta) * rNorm;
      const ny = Math.sin(theta) * rNorm;
      const zMax = Math.sqrt(Math.max(0, 1.0 - rNorm * rNorm));
      const zSign = i % 2 === 0 ? 1 : -1;
      const shellDepth = 0.78 + 0.22 * Math.pow(Math.random(), 0.35);

      spherePositions[i3] = nx * SPHERE_RADIUS * shellDepth;
      spherePositions[i3 + 1] = ny * SPHERE_RADIUS * shellDepth;
      spherePositions[i3 + 2] = zSign * zMax * SPHERE_RADIUS * shellDepth;

      const region = classifyTaijitu(nx, ny);
      const pSize = assignParticleAppearance(region, tempColor);
      colors[i3] = tempColor.r;
      colors[i3 + 1] = tempColor.g;
      colors[i3 + 2] = tempColor.b;
      sizes[i] = pSize;

      const exAngle = Math.random() * Math.PI * 2;
      const exElev = (Math.random() - 0.5) * Math.PI;
      const exSpeed = 3.2 + Math.random() * 8.5;
      explodeOffsets[i3] = Math.cos(exAngle) * Math.cos(exElev) * exSpeed;
      explodeOffsets[i3 + 1] = Math.sin(exElev) * exSpeed * 0.75;
      explodeOffsets[i3 + 2] = (Math.random() - 0.32) * 14.0;

      phases[i] = Math.random() * Math.PI * 2;
      radialNorm[i] = rNorm;
    }

    const particleGeometry = new THREE.BufferGeometry();
    particleGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(discPositions, 3)
    );
    particleGeometry.setAttribute(
      "aSpherePos",
      new THREE.BufferAttribute(spherePositions, 3)
    );
    particleGeometry.setAttribute(
      "aExplodeDir",
      new THREE.BufferAttribute(explodeOffsets, 3)
    );
    particleGeometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
    particleGeometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    particleGeometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    particleGeometry.setAttribute(
      "aRadial",
      new THREE.BufferAttribute(radialNorm, 1)
    );

    const particleMaterial = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: renderer.getPixelRatio() },
        uExplodeFactor: { value: 0.0 },
        uSphereFactor: { value: 1.0 },
        uGlowDensity: { value: sim.glowDensity },
        uRippleTime: { value: -10.0 },
        uHoverPoint: { value: new THREE.Vector3(999, 999, 999) },
      },
      vertexShader: `
        attribute vec3 aSpherePos;
        attribute vec3 aExplodeDir;
        attribute float aSize;
        attribute float aPhase;
        attribute float aRadial;

        varying vec3 vColor;
        varying float vAlpha;
        varying float vShimmer;

        uniform float uTime;
        uniform float uPixelRatio;
        uniform float uExplodeFactor;
        uniform float uSphereFactor;
        uniform float uGlowDensity;
        uniform float uRippleTime;
        uniform vec3 uHoverPoint;

        void main() {
          vec3 basePos = mix(position, aSpherePos, uSphereFactor);

          float waveAmp = mix(0.032, 0.045, uSphereFactor);
          basePos.y += sin(uTime * 1.4 + aPhase + aRadial * 4.5) * waveAmp;
          basePos.x += cos(uTime * 1.1 + aPhase * 1.3) * (waveAmp * 0.55);

          float rippleAge = uTime - uRippleTime;
          float rippleBoost = 0.0;
          if (rippleAge >= 0.0 && rippleAge < 2.6) {
            float waveFront = rippleAge * 0.75;
            float band = exp(-pow((aRadial - waveFront) * 6.5, 2.0)) * (1.0 - rippleAge / 2.6);
            basePos += normalize(basePos + vec3(0.0001)) * band * 0.34;
            rippleBoost = band * 0.85;
          }

          vec3 pos = basePos + aExplodeDir * uExplodeFactor;

          vec3 toParticle = pos - uHoverPoint;
          float distHover = length(toParticle);
          float hoverRadius = 1.45;
          if (distHover < hoverRadius) {
            float influence = pow(1.0 - distHover / hoverRadius, 2.0);
            vec3 tangent = vec3(-toParticle.z, 0.35, toParticle.x);
            pos += normalize(toParticle + vec3(0.001)) * influence * 0.28;
            pos += tangent * influence * 0.38;
          }

          vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
          gl_Position = projectionMatrix * mvPosition;

          float sweepCoord = (aSpherePos.x * 0.65 + aSpherePos.y * 0.75 + aSpherePos.z * 0.45);
          float pulseWave = sin(sweepCoord * 1.35 - uTime * 2.1);
          vShimmer = clamp(smoothstep(0.55, 1.0, pulseWave) * uSphereFactor + rippleBoost, 0.0, 1.2);

          float twinkle = 0.8 + 0.2 * sin(uTime * 2.5 + aPhase * 3.0);
          vAlpha = (twinkle + vShimmer * 0.45) * (0.78 + 0.22 * uGlowDensity);
          vColor = color;

          float flyBoost = 1.0 + uExplodeFactor * 0.85;
          float computedSize = aSize * (16.4 * uPixelRatio) * uGlowDensity * flyBoost * (1.0 + vShimmer * 0.32);
          gl_PointSize = clamp(computedSize / max(-mvPosition.z, 0.45), 1.2, 34.0);
        }
      `,
      fragmentShader: `
        varying vec3 vColor;
        varying float vAlpha;
        varying float vShimmer;

        void main() {
          vec2 uv = gl_PointCoord - vec2(0.5);
          float d = length(uv);
          if (d > 0.5) discard;

          float core = exp(-d * d * 18.0);
          float halo = smoothstep(0.5, 0.05, d) * 0.55;
          float intensity = core + halo;

          vec3 shimmerTint = vec3(1.0, 0.94, 0.82) * vShimmer * 0.42;
          vec3 finalColor = (vColor + shimmerTint) * (0.95 + core * 0.45);
          gl_FragColor = vec4(finalColor, intensity * vAlpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      vertexColors: true,
    });

    const yinYangPoints = new THREE.Points(particleGeometry, particleMaterial);
    spinGroup.add(yinYangPoints);

    // Central Radial Core Glow Plane
    const glowCanvas = document.createElement("canvas");
    glowCanvas.width = 256;
    glowCanvas.height = 256;
    const gCtx = glowCanvas.getContext("2d");
    const grad = gCtx.createRadialGradient(128, 128, 0, 128, 128, 128);
    grad.addColorStop(0.0, "rgba(255, 240, 210, 0.55)");
    grad.addColorStop(0.35, "rgba(232, 168, 100, 0.22)");
    grad.addColorStop(0.7, "rgba(150, 50, 30, 0.08)");
    grad.addColorStop(1.0, "rgba(0, 0, 0, 0.0)");
    gCtx.fillStyle = grad;
    gCtx.fillRect(0, 0, 256, 256);

    const glowTex = new THREE.CanvasTexture(glowCanvas);
    const coreGlowGeo = new THREE.PlaneGeometry(5.6, 5.6);
    const coreGlowMat = new THREE.MeshBasicMaterial({
      map: glowTex,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      opacity: 0.68,
      side: THREE.DoubleSide,
    });
    const coreGlowMesh = new THREE.Mesh(coreGlowGeo, coreGlowMat);
    assemblyGroup.add(coreGlowMesh);

    // 5. Ambient Deep-Space Starfield Layer
    const starPos = new Float32Array(STAR_COUNT * 3);
    const starSizes = new Float32Array(STAR_COUNT);
    const starPhases = new Float32Array(STAR_COUNT);

    for (let i = 0; i < STAR_COUNT; i++) {
      const i3 = i * 3;
      const r = 10 + Math.random() * 28;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);
      starPos[i3] = r * Math.sin(phi) * Math.cos(theta);
      starPos[i3 + 1] = r * Math.cos(phi);
      starPos[i3 + 2] = r * Math.sin(phi) * Math.sin(theta);
      starSizes[i] = 0.6 + Math.random() * 1.4;
      starPhases[i] = Math.random() * Math.PI * 2;
    }

    const starGeo = new THREE.BufferGeometry();
    starGeo.setAttribute("position", new THREE.BufferAttribute(starPos, 3));
    starGeo.setAttribute("aSize", new THREE.BufferAttribute(starSizes, 1));
    starGeo.setAttribute("aPhase", new THREE.BufferAttribute(starPhases, 1));

    const starMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: renderer.getPixelRatio() },
      },
      vertexShader: `
        attribute float aSize;
        attribute float aPhase;
        varying float vTwinkle;
        uniform float uTime;
        uniform float uPixelRatio;

        void main() {
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          vTwinkle = 0.45 + 0.55 * sin(uTime * 1.6 + aPhase);
          gl_PointSize = clamp((aSize * 12.0 * uPixelRatio) / max(-mvPosition.z, 1.0), 1.0, 6.0);
        }
      `,
      fragmentShader: `
        varying float vTwinkle;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float a = smoothstep(0.5, 0.0, d) * vTwinkle * 0.65;
          gl_FragColor = vec4(0.98, 0.93, 0.84, a);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    });

    const starField = new THREE.Points(starGeo, starMat);
    scene.add(starField);

    const clock = new THREE.Clock();
    let lastTime = 0;
    let rafId = 0;
    let autoEnterTimer = null;
    let hasEntered = false;

    sim.triggerRipple = () => {
      particleMaterial.uniforms.uRippleTime.value = clock.getElapsedTime();
    };

    const updateScrollTarget = () => {
      const maxScroll = Math.max(
        1,
        scrollTrack.offsetHeight - window.innerHeight
      );
      sim.rawScroll = clamp01(window.scrollY / maxScroll);
    };

    const stopAutoScroll = () => {
      if (sim.autoScrolling) {
        sim.autoScrolling = false;
        setAutoScrolling(false);
      }
    };

    const raycaster = new THREE.Raycaster();
    const mouseNDC = new THREE.Vector2(99, 99);
    const hoverPointLocal = new THREE.Vector3(999, 999, 999);
    const interactionPlane = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
    const planeHit = new THREE.Vector3();
    const tempQuat = new THREE.Quaternion();
    const tempVec = new THREE.Vector3();

    const onPointerDown = (e) => {
      if (e.target.closest("button, input, nav, aside, #controls-drawer"))
        return;
      sim.isDragging = true;
      sim.dragStartX = e.clientX;
      sim.dragStartY = e.clientY;
    };

    const onPointerUp = () => {
      sim.isDragging = false;
    };

    const onPointerMove = (e) => {
      if (sim.isDragging) {
        const dx = (e.clientX - sim.dragStartX) / window.innerWidth;
        const dy = (e.clientY - sim.dragStartY) / window.innerHeight;
        sim.orbitYaw = THREE.MathUtils.clamp(
          sim.orbitYaw + dx * 2.4,
          -1.1,
          1.1
        );
        sim.orbitPitch = THREE.MathUtils.clamp(
          sim.orbitPitch + dy * 1.8,
          -0.65,
          0.65
        );
        sim.dragStartX = e.clientX;
        sim.dragStartY = e.clientY;
      }
      sim.mouseX = (e.clientX / window.innerWidth) * 2 - 1;
      sim.mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
      mouseNDC.set(sim.mouseX, sim.mouseY);
    };

    const onPointerLeave = () => {
      sim.isDragging = false;
      mouseNDC.set(99, 99);
      hoverPointLocal.set(999, 999, 999);
      particleMaterial.uniforms.uHoverPoint.value.copy(hoverPointLocal);
    };

    const onResize = () => {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
      const pr = Math.min(window.devicePixelRatio, 2);
      renderer.setPixelRatio(pr);
      particleMaterial.uniforms.uPixelRatio.value = pr;
      starMat.uniforms.uPixelRatio.value = pr;
    };

    window.addEventListener("scroll", updateScrollTarget, { passive: true });
    window.addEventListener("wheel", stopAutoScroll, { passive: true });
    window.addEventListener("touchstart", stopAutoScroll, { passive: true });
    window.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("resize", onResize);

    const animate = () => {
      rafId = requestAnimationFrame(animate);

      const elapsed = clock.getElapsedTime();
      const dt = Math.min(elapsed - lastTime, 0.05);
      lastTime = elapsed;

      if (sim.autoScrolling) {
        const maxScroll = Math.max(
          1,
          scrollTrack.offsetHeight - window.innerHeight
        );
        const nextY = Math.min(
          maxScroll,
          window.scrollY + sim.autoDirection * dt * (maxScroll * 0.14)
        );
        window.scrollTo({ top: nextY, behavior: "instant" });
        if (nextY >= maxScroll - 2) {
          sim.autoScrolling = false;
          setAutoScrolling(false);
        } else if (nextY <= 2) {
          sim.autoDirection = 1;
        }
      }

      sim.smoothScroll += (sim.rawScroll - sim.smoothScroll) * 0.12;
      const p = sim.smoothScroll;

      // Once Stage 3 (03 / Cosmic Disc) settles at the end of the scroll track,
      // automatically transition into the Home page.
      if (!hasEntered) {
        if (p >= 0.94 && sim.rawScroll >= 0.98) {
          if (!autoEnterTimer) {
            autoEnterTimer = setTimeout(() => {
              hasEntered = true;
              onEnterRef.current?.();
            }, 750);
          }
        } else if (sim.rawScroll < 0.95 && autoEnterTimer) {
          clearTimeout(autoEnterTimer);
          autoEnterTimer = null;
        }
      }

      const sphereFactor = 1.0 - smoothstep(0.24, 0.54, p);
      const explodeRise = smoothstep(0.28, 0.44, p);
      const explodeFall = 1.0 - smoothstep(0.45, 0.65, p);
      const explodeFactor = explodeRise * explodeFall;
      const horizonEntry = 1.0 - smoothstep(0.55, 0.8, p);

      particleMaterial.uniforms.uExplodeFactor.value = explodeFactor;
      particleMaterial.uniforms.uSphereFactor.value = sphereFactor;
      particleMaterial.uniforms.uGlowDensity.value = sim.glowDensity;
      particleMaterial.uniforms.uTime.value = elapsed;
      starMat.uniforms.uTime.value = elapsed;

      const baseSpinSpeed = THREE.MathUtils.lerp(0.38, 0.16, sphereFactor);
      spinGroup.rotation.y += dt * baseSpinSpeed * sim.rotationMultiplier;
      spinGroup.rotation.z =
        THREE.MathUtils.lerp(0, -0.22, sphereFactor) +
        Math.sin(elapsed * 0.4) * 0.04 * sphereFactor;

      const userDiscPitch = THREE.MathUtils.degToRad(sim.discTiltDeg);
      const discPitch = THREE.MathUtils.lerp(userDiscPitch, 1.52, horizonEntry);
      const spherePitch = 0.16;
      const targetPitch =
        THREE.MathUtils.lerp(discPitch, spherePitch, sphereFactor) -
        sim.mouseY * 0.1 +
        sim.orbitPitch;
      assemblyGroup.rotation.x = targetPitch;

      assemblyGroup.rotation.y = sim.mouseX * 0.22 + sim.orbitYaw;
      assemblyGroup.rotation.z =
        THREE.MathUtils.lerp(-0.1, 0.0, sphereFactor) + sim.mouseX * 0.04;

      const isMobile = window.innerWidth < 768;
      const targetX = isMobile
        ? 0.0
        : THREE.MathUtils.lerp(0.0, 1.55, sphereFactor);
      const targetY = isMobile
        ? THREE.MathUtils.lerp(-0.65, -0.75, sphereFactor)
        : THREE.MathUtils.lerp(-0.55, -0.08, sphereFactor);
      assemblyGroup.position.set(targetX, targetY, 0);

      const baseCamZ = isMobile ? 15.0 : 11.4;
      camera.position.z = baseCamZ - explodeFactor * 2.5;

      coreGlowMesh.rotation.x = THREE.MathUtils.lerp(
        -Math.PI / 2,
        0,
        sphereFactor
      );
      coreGlowMesh.material.opacity =
        0.68 * (1.0 - explodeFactor * 0.85) * sim.glowDensity;

      if (headline1Ref.current) {
        const h1Opacity = 1.0 - smoothstep(0.24, 0.38, p);
        const h1TranslateY = -smoothstep(0.24, 0.38, p) * 24;
        headline1Ref.current.style.opacity = h1Opacity.toFixed(3);
        headline1Ref.current.style.transform = `translate3d(0, ${h1TranslateY.toFixed(
          1
        )}px, 0)`;
      }

      if (scrollCueRef.current) {
        scrollCueRef.current.style.opacity = (
          1.0 - smoothstep(0.04, 0.16, p)
        ).toFixed(3);
      }

      if (stageLabelRef.current && stageDotRef.current) {
        if (p < 0.3) {
          stageLabelRef.current.textContent = "01 / 3D Sphere";
          stageDotRef.current.className =
            "w-2 h-2 rounded-full bg-amber-300 shadow-[0_0_8px_#fcd34d]";
        } else if (p < 0.56) {
          stageLabelRef.current.textContent = "02 / Dispersion";
          stageDotRef.current.className =
            "w-2 h-2 rounded-full bg-orange-400 shadow-[0_0_8px_#fb923c]";
        } else {
          stageLabelRef.current.textContent = "03 / Cosmic Disc";
          stageDotRef.current.className =
            "w-2 h-2 rounded-full bg-rose-400 shadow-[0_0_8px_#fb7185]";
        }
      }

      if (mouseNDC.x <= 1.0 && mouseNDC.y <= 1.0) {
        assemblyGroup.updateMatrixWorld();
        spinGroup.updateMatrixWorld();

        const normalVec = tempVec
          .set(
            0,
            THREE.MathUtils.lerp(1, 0, sphereFactor),
            THREE.MathUtils.lerp(0, 1, sphereFactor)
          )
          .normalize();
        normalVec.applyQuaternion(assemblyGroup.getWorldQuaternion(tempQuat));
        const centerWorld = assemblyGroup.getWorldPosition(new THREE.Vector3());
        interactionPlane.setFromNormalAndCoplanarPoint(normalVec, centerWorld);

        raycaster.setFromCamera(mouseNDC, camera);
        if (raycaster.ray.intersectPlane(interactionPlane, planeHit)) {
          hoverPointLocal.copy(planeHit);
          spinGroup.worldToLocal(hoverPointLocal);
          particleMaterial.uniforms.uHoverPoint.value.lerp(
            hoverPointLocal,
            0.25
          );
        }
      }

      starField.rotation.y = elapsed * 0.014 + p * 0.45;
      renderer.render(scene, camera);
    };

    updateScrollTarget();
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      if (autoEnterTimer) clearTimeout(autoEnterTimer);
      window.removeEventListener("scroll", updateScrollTarget);
      window.removeEventListener("wheel", stopAutoScroll);
      window.removeEventListener("touchstart", stopAutoScroll);
      window.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
      window.removeEventListener("resize", onResize);

      particleGeometry.dispose();
      particleMaterial.dispose();
      coreGlowGeo.dispose();
      coreGlowMat.dispose();
      glowTex.dispose();
      starGeo.dispose();
      starMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  const handleToggleAutoScroll = () => {
    const sim = simRef.current;
    const next = !autoScrolling;
    if (next) {
      if (sim.rawScroll >= 0.98) sim.autoDirection = -1;
      else if (sim.rawScroll <= 0.02) sim.autoDirection = 1;
    }
    setAutoScrolling(next);
  };

  return (
    <div className="relative min-h-screen w-full bg-[#050507] text-white">
      {/* Deep Cosmic Atmospheric Gradient Backdrop */}
      <div className="cosmic-backdrop" />

      {/* Fixed Three.js WebGL Canvas Mount */}
      <div
        ref={containerRef}
        id="webgl-container"
        className="fixed inset-0 w-screen h-screen z-[1] cursor-grab active:cursor-grabbing"
      />

      {/* Top-Right Always-Accessible Enter Portfolio Button */}
      <div className="fixed top-4 right-4 sm:top-6 sm:right-6 z-20">
        <button
          type="button"
          data-cur="Enter"
          onClick={onEnterPortfolio}
          className="bg-[#101015]/[0.88] hover:bg-[#e8b83a] hover:text-black backdrop-blur-xl border border-amber-200/30 hover:border-[#e8b83a] text-amber-100 rounded-full px-4 py-2 text-[11px] font-medium tracking-[0.18em] uppercase transition-all duration-300 shadow-2xl flex items-center gap-2 cursor-pointer"
        >
          <span>Enter Portfolio</span>
          <span>&rarr;</span>
        </button>
      </div>

      {/* Fixed Editorial UI Layer */}
      <div
        id="hero-overlay"
        className={`fixed inset-0 z-10 pointer-events-none flex flex-col justify-between p-4 sm:p-7 md:p-9 transition-opacity duration-[400ms] ${
          uiHidden ? "opacity-0" : "opacity-100"
        }`}
      >
        {/* Stage 1 (0% - 30%): Left-Aligned Editorial Callout */}
        <div
          ref={headline1Ref}
          id="headline-stage-1"
          className="fixed top-[27%] sm:top-[29%] left-6 sm:left-12 md:left-[8%] max-w-md pointer-events-none will-change-transform"
        >
          <h1 className="hero-serif text-3xl sm:text-5xl md:text-[54px] font-normal bg-gradient-to-b from-[#FFFDF9] via-[#FFF4DF] to-[#E8C48E] bg-clip-text text-transparent leading-[1.1] drop-shadow-[0_6px_30px_rgba(0,0,0,0.9)]">
            Born from Balance.
          </h1>
          <p className="mt-3.5 text-xs sm:text-sm text-neutral-300/85 font-light leading-relaxed max-w-xs">
            Opposing currents of starlight and ember converge into a unified
            volumetric Taijitu sphere—continuous, indivisible, and
            self-sustaining.
          </p>
          <p
            ref={scrollCueRef}
            id="scroll-cue"
            className="mt-5 text-[11px] sm:text-xs uppercase tracking-[0.24em] text-amber-200/75 font-light transition-opacity duration-500"
          >
            Scroll to unfold the cosmic disc &darr;
          </p>
        </div>
      </div>

      {/* Scrollable Spacer Track (Drives the 0% -> 100% Scrollytelling Timeline) */}
      <main
        ref={scrollTrackRef}
        id="scroll-track"
        aria-label="3D Yin-Yang Scrollytelling Timeline"
        className="relative w-full h-[220vh] z-[2] pointer-events-none"
      />

      {/* Bottom-Left Collapsible Glassmorphic Control Drawer & Compact Pill */}
      <div className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-20 flex flex-col items-start gap-2.5">
        {drawerOpen && (
          <div
            id="controls-drawer"
            className="w-[268px] bg-[#101016]/[0.92] backdrop-blur-2xl border border-white/[0.12] rounded-2xl p-4 shadow-[0_24px_60px_rgba(0,0,0,0.85)] text-xs text-neutral-200 space-y-3.5"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-2">
              <span className="font-medium text-amber-200/90 tracking-wide uppercase text-[10px]">
                Cosmic Field Controls
              </span>
              <button
                type="button"
                id="reset-orbit-btn"
                onClick={() => {
                  simRef.current.orbitYaw = 0;
                  simRef.current.orbitPitch = 0;
                }}
                className="text-[10px] text-neutral-400 hover:text-white underline cursor-pointer"
              >
                Reset View
              </button>
            </div>

            {/* Rotation Speed */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="text-neutral-400">Rotation Speed</span>
                <span className="text-amber-200 font-mono">
                  {rotSpeed.toFixed(1)}x
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="2.5"
                step="0.1"
                value={rotSpeed}
                onChange={(e) => setRotSpeed(parseFloat(e.target.value))}
                className="cosmic-slider"
              />
            </div>

            {/* Disc Tilt Angle */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="text-neutral-400">Disc Tilt Angle</span>
                <span className="text-amber-200 font-mono">
                  {discTiltDeg}&deg;
                </span>
              </div>
              <input
                type="range"
                min="35"
                max="82"
                step="1"
                value={discTiltDeg}
                onChange={(e) => setDiscTiltDeg(parseFloat(e.target.value))}
                className="cosmic-slider"
              />
            </div>

            {/* Particle Glow & Density */}
            <div className="space-y-1">
              <div className="flex justify-between text-[11px]">
                <span className="text-neutral-400">Glow &amp; Density</span>
                <span className="text-amber-200 font-mono">
                  {Math.round(glowDensity * 100)}%
                </span>
              </div>
              <input
                type="range"
                min="0.45"
                max="1.45"
                step="0.05"
                value={glowDensity}
                onChange={(e) => setGlowDensity(parseFloat(e.target.value))}
                className="cosmic-slider"
              />
            </div>

            {/* Action Buttons Row */}
            <div className="grid grid-cols-2 gap-2 pt-1">
              <button
                type="button"
                id="ripple-btn"
                onClick={() => simRef.current.triggerRipple?.()}
                className="bg-amber-200/15 hover:bg-amber-200/25 border border-amber-200/30 text-amber-100 rounded-lg py-1.5 px-2.5 text-[11px] font-medium transition-colors cursor-pointer"
              >
                Trigger Ripple
              </button>
              <button
                type="button"
                id="toggle-ui-btn"
                onClick={() => setUiHidden((v) => !v)}
                className="bg-white/[0.08] hover:bg-white/[0.15] border border-white/[0.12] text-neutral-200 rounded-lg py-1.5 px-2.5 text-[11px] font-medium transition-colors cursor-pointer"
              >
                {uiHidden ? "Overlay: Off" : "Overlay: On"}
              </button>
            </div>
          </div>
        )}

        {/* Compact Always-Accessible Pill */}
        <div className="flex items-center gap-2">
          <div
            id="hud-pill"
            className="bg-[#101015]/[0.88] backdrop-blur-xl border border-white/10 rounded-full px-3.5 py-1.5 flex items-center gap-2.5 shadow-2xl text-[11px] text-neutral-300"
          >
            <span
              ref={stageDotRef}
              id="stage-dot"
              className="w-2 h-2 rounded-full bg-amber-300 shadow-[0_0_8px_#fcd34d]"
            />
            <span
              ref={stageLabelRef}
              id="stage-label"
              className="font-medium tracking-wide text-white"
            >
              01 / 3D Sphere
            </span>

            <span className="text-white/15">|</span>

            <button
              type="button"
              id="auto-scroll-btn"
              onClick={handleToggleAutoScroll}
              className="text-amber-200/90 hover:text-white font-medium transition-colors cursor-pointer flex items-center gap-1"
              title="Auto-play scroll transition"
            >
              <span>{autoScrolling ? "\u275A\u275A" : "\u25B6"}</span>
              <span>{autoScrolling ? "Pause" : "Auto"}</span>
            </button>

            <span className="text-white/15">|</span>

            <button
              type="button"
              id="toggle-drawer-btn"
              onClick={() => setDrawerOpen((v) => !v)}
              className="text-neutral-300 hover:text-white font-medium transition-colors cursor-pointer flex items-center gap-1"
            >
              <span>Controls</span>
              <span className="text-[9px] text-amber-200">
                {drawerOpen ? "\u25BC" : "\u25B2"}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
