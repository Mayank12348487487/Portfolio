"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useMotionPreference } from "@/components/MotionContext";

interface SampledParticles {
  origins: Float32Array;
  scatters: Float32Array;
  colors: Float32Array;
  sizes: Float32Array;
  alphas: Float32Array;
  seeds: Float32Array;
  releases: Float32Array;
  count: number;
}

function samplePortraitImage(
  img: HTMLImageElement,
  step: number
): SampledParticles {
  const offscreen = document.createElement("canvas");
  // Normalized sampling grid preserving portrait aspect ratio (636 x 737)
  const targetW = Math.round(img.width / step);
  const targetH = Math.round(img.height / step);
  offscreen.width = targetW;
  offscreen.height = targetH;

  const ctx = offscreen.getContext("2d");
  if (!ctx) {
    return {
      origins: new Float32Array(0),
      scatters: new Float32Array(0),
      colors: new Float32Array(0),
      sizes: new Float32Array(0),
      alphas: new Float32Array(0),
      seeds: new Float32Array(0),
      releases: new Float32Array(0),
      count: 0,
    };
  }

  ctx.drawImage(img, 0, 0, targetW, targetH);
  const { data } = ctx.getImageData(0, 0, targetW, targetH);

  const lums = new Float32Array(targetW * targetH);
  const alphasRaw = new Float32Array(targetW * targetH);
  for (let i = 0; i < targetW * targetH; i++) {
    const idx = i * 4;
    const r = data[idx];
    const g = data[idx + 1];
    const b = data[idx + 2];
    const a = data[idx + 3] / 255;
    lums[i] = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
    alphasRaw[i] = a;
  }

  const originsList: number[] = [];
  const scattersList: number[] = [];
  const colorsList: number[] = [];
  const sizesList: number[] = [];
  const alphasList: number[] = [];
  const seedsList: number[] = [];
  const releasesList: number[] = [];

  const aspect = targetW / targetH;
  const worldHeight = 3.55;
  const worldWidth = worldHeight * aspect;

  // Deterministic pseudo-random helper for reproducible organic scatter
  const hash = (x: number, y: number, salt: number) => {
    const n = Math.sin(x * 127.1 + y * 311.7 + salt * 74.7) * 43758.5453;
    return n - Math.floor(n);
  };

  for (let py = 1; py < targetH - 1; py++) {
    for (let px = 1; px < targetW - 1; px++) {
      const i = py * targetW + px;
      const a = alphasRaw[i];
      if (a < 0.08) continue;

      const lum = lums[i];
      // Edge contrast (Sobel-like) preserves dark hair, sunglasses frames, and black shirt collars
      const gx = Math.abs(lums[i + 1] - lums[i - 1]);
      const gy = Math.abs(lums[i + targetW] - lums[i - targetW]);
      const edge = Math.min(1, (gx + gy) * 2.6);

      // Alpha edge detection for crisp outer silhouette rim
      const alphaEdge =
        Math.abs(alphasRaw[i + 1] - alphasRaw[i - 1]) +
        Math.abs(alphasRaw[i + targetW] - alphasRaw[i - targetW]);

      // Skip ultra-dark interior shirt noise randomly while preserving collars, face & edges
      const nx = px / targetW;
      const ny = py / targetH;
      const importance = Math.max(lum, edge * 0.9, alphaEdge * 0.85);
      if (importance < 0.09 && hash(px, py, 1) > 0.35) continue;

      // World coordinates centered slightly above middle so head sits cleanly behind serif title
      const wx = (nx - 0.5) * worldWidth;
      const wy = (0.5 - ny) * worldHeight + 0.16;
      const wz = (lum * 0.28 + edge * 0.1) * (1 - Math.abs(nx - 0.5) * 0.7);

      originsList.push(wx, wy, wz);

      // Scatter target: outward radial + turbulent directional dispersion + Z-depth spread
      const r1 = hash(px, py, 2);
      const r2 = hash(px, py, 3);
      const r3 = hash(px, py, 4);

      const angle = Math.atan2(wy - 0.1, wx) + (r1 - 0.5) * 1.45;
      const radialDist = 1.4 + r2 * 3.8;
      const sx = wx + Math.cos(angle) * radialDist + (r1 - 0.5) * 1.6;
      const sy = wy + Math.sin(angle) * radialDist * 0.85 + (r2 - 0.42) * 1.8;
      // Some particles fly toward camera (+Z), others drift backward (-Z)
      const sz = wz + (r3 > 0.48 ? 1 : -1) * (1.2 + r1 * 3.6);

      scattersList.push(sx, sy, sz);

      // Monochrome warm-off-white / grey / subtle coral-red rim tones matching reference
      const isRightRim =
        (nx > 0.56 && alphaEdge > 0.18) ||
        (nx > 0.62 && edge > 0.35 && r1 > 0.45);
      const isWarmHighlight = r2 > 0.88 && lum > 0.45;

      let cr = 0.945;
      let cg = 0.933;
      let cb = 0.91;

      if (isRightRim) {
        // Subtle warm coral/red-grey rim light (#ff8c59 blended with warm cream)
        cr = 1.0;
        cg = 0.56;
        cb = 0.37;
      } else if (isWarmHighlight) {
        cr = 0.92;
        cg = 0.83;
        cb = 0.76;
      } else {
        // Subtle luminance-driven warm monochrome gradient
        const tone = 0.34 + Math.pow(lum, 0.85) * 0.64;
        cr = tone * 0.97;
        cg = tone * 0.95;
        cb = tone * 0.92;
      }

      colorsList.push(cr, cg, cb);

      const pSize = 0.9 + lum * 1.85 + edge * 0.95;
      sizesList.push(pSize);

      const pAlpha =
        a * (0.22 + lum * 0.66 + edge * 0.38 + (isRightRim ? 0.2 : 0));
      alphasList.push(Math.min(0.95, pAlpha));

      seedsList.push(r1 * Math.PI * 2);

      // Outer silhouette & bottom shirt detach slightly earlier than central facial features
      const distFromCenter = Math.hypot(nx - 0.5, ny - 0.36);
      const release = Math.min(0.42, distFromCenter * 0.45 + r3 * 0.18);
      releasesList.push(release);
    }
  }

  return {
    origins: new Float32Array(originsList),
    scatters: new Float32Array(scattersList),
    colors: new Float32Array(colorsList),
    sizes: new Float32Array(sizesList),
    alphas: new Float32Array(alphasList),
    seeds: new Float32Array(seedsList),
    releases: new Float32Array(releasesList),
    count: originsList.length / 3,
  };
}

function Canvas2DFallbackPortrait({
  motionEnabled,
}: {
  motionEnabled: boolean;
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let cancelled = false;
    let sampled: SampledParticles | null = null;
    let rafId = 0;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const resize = () => {
      canvas.width = Math.floor(window.innerWidth * dpr);
      canvas.height = Math.floor(window.innerHeight * dpr);
    };
    resize();

    const img = new Image();
    img.src = "/images/mayank-portrait.png";
    img.onload = () => {
      if (cancelled) return;
      sampled = samplePortraitImage(img, 5);
      draw();
    };

    const draw = () => {
      if (cancelled || !sampled) return;
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      const heroEl = document.getElementById("top");
      const heroH = heroEl?.offsetHeight || window.innerHeight;
      const scrollP = motionEnabled
        ? Math.min(1, Math.max(0, window.scrollY / Math.max(1, heroH * 0.95)))
        : 0;

      const scale = Math.min(w, h) * 0.24;
      const cx = w * 0.5;
      const cy = h * 0.46;

      for (let i = 0; i < sampled.count; i++) {
        const i3 = i * 3;
        const release = sampled.releases[i];
        const localP = Math.min(
          1,
          Math.max(0, (scrollP - release * 0.55) / (1 - release * 0.55))
        );
        const eased = localP * localP * (3 - 2 * localP);

        const ox = sampled.origins[i3];
        const oy = sampled.origins[i3 + 1];
        const sx = sampled.scatters[i3];
        const sy = sampled.scatters[i3 + 1];

        const x = cx + (ox + (sx - ox) * eased) * scale;
        const y = cy - (oy + (sy - oy) * eased) * scale;
        const alpha = sampled.alphas[i] * (1 - Math.pow(localP, 1.4));
        if (alpha <= 0.01) continue;

        const r = Math.round(sampled.colors[i3] * 255);
        const g = Math.round(sampled.colors[i3 + 1] * 255);
        const b = Math.round(sampled.colors[i3 + 2] * 255);
        ctx.fillStyle = `rgba(${r},${g},${b},${alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, sampled.sizes[i] * 0.65 * dpr, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const onScroll = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(draw);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", () => {
      resize();
      draw();
    });

    return () => {
      cancelled = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [motionEnabled]);

  return <canvas ref={canvasRef} className="h-full w-full" />;
}

export function ParticlePortrait() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { motionEnabled } = useMotionPreference();
  const motionRef = useRef(motionEnabled);
  const [webglFailed, setWebglFailed] = useState(false);

  useEffect(() => {
    motionRef.current = motionEnabled;
  }, [motionEnabled]);

  useEffect(() => {
    if (webglFailed) return;
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      const id = window.requestAnimationFrame(() => setWebglFailed(true));
      return () => window.cancelAnimationFrame(id);
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setPixelRatio(dpr);
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 30);
    camera.position.set(0, 0.05, 5.2);

    const uniforms = {
      uScroll: { value: 0 },
      uTime: { value: 0 },
      uPixelRatio: { value: dpr },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uMotion: { value: motionRef.current ? 1 : 0 },
    };

    let geometry: THREE.BufferGeometry | null = null;
    let material: THREE.ShaderMaterial | null = null;
    let points: THREE.Points | null = null;
    let scrollTriggerInstance: ScrollTrigger | null = null;
    let cancelled = false;

    const isMobile = width < 768;
    const isLowPower =
      typeof navigator !== "undefined" &&
      (navigator.hardwareConcurrency ?? 8) <= 4;
    const sampleStep = isMobile ? 5 : isLowPower ? 4 : 3;

    const img = new Image();
    img.src = "/images/mayank-portrait.png";
    img.onload = () => {
      if (cancelled) return;
      const sampled = samplePortraitImage(img, sampleStep);

      geometry = new THREE.BufferGeometry();
      geometry.setAttribute(
        "position",
        new THREE.BufferAttribute(sampled.origins, 3)
      );
      geometry.setAttribute(
        "aScatter",
        new THREE.BufferAttribute(sampled.scatters, 3)
      );
      geometry.setAttribute(
        "aColor",
        new THREE.BufferAttribute(sampled.colors, 3)
      );
      geometry.setAttribute(
        "aSize",
        new THREE.BufferAttribute(sampled.sizes, 1)
      );
      geometry.setAttribute(
        "aAlpha",
        new THREE.BufferAttribute(sampled.alphas, 1)
      );
      geometry.setAttribute(
        "aSeed",
        new THREE.BufferAttribute(sampled.seeds, 1)
      );
      geometry.setAttribute(
        "aRelease",
        new THREE.BufferAttribute(sampled.releases, 1)
      );

      material = new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        depthWrite: false,
        blending: THREE.NormalBlending,
        vertexShader: `
          attribute vec3 aScatter;
          attribute vec3 aColor;
          attribute float aSize;
          attribute float aAlpha;
          attribute float aSeed;
          attribute float aRelease;

          uniform float uScroll;
          uniform float uTime;
          uniform float uPixelRatio;
          uniform vec2 uMouse;
          uniform float uMotion;

          varying vec3 vColor;
          varying float vAlpha;

          void main() {
            float scrollVal = uScroll * uMotion;

            // Staggered peel-off so silhouette edges dissolve slightly ahead of facial core
            float localP = clamp((scrollVal - aRelease * 0.55) / (1.0 - aRelease * 0.55), 0.0, 1.0);
            float easeP = localP * localP * (3.0 - 2.0 * localP);

            vec3 pos = mix(position, aScatter, easeP);

            // Subtle rotational swirl & organic curl turbulence during dissolve
            float swirlAngle = easeP * (0.45 + sin(aSeed) * 0.55);
            float cs = cos(swirlAngle);
            float sn = sin(swirlAngle);
            pos.xz = mat2(cs, -sn, sn, cs) * pos.xz;

            float turbAmp = easeP * 0.42;
            pos.x += sin(uTime * 1.1 + aSeed + pos.y * 1.4) * turbAmp;
            pos.y += cos(uTime * 0.9 + aSeed * 1.7 + pos.x * 1.2) * turbAmp;
            pos.z += sin(uTime * 0.8 + aSeed * 2.3) * turbAmp * 0.8;

            // Subtle idle shimmer & mouse parallax when assembled
            float idle = (1.0 - easeP) * uMotion;
            pos.x += uMouse.x * (0.045 + position.z * 0.14) * idle;
            pos.y += uMouse.y * (0.035 + position.z * 0.10) * idle;
            pos.z += sin(uTime * 1.4 + aSeed) * 0.012 * idle;

            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            gl_Position = projectionMatrix * mvPosition;

            float sizeBoost = 1.0 + sin(localP * 3.14159) * 0.55;
            gl_PointSize = (aSize * sizeBoost * 10.5 * uPixelRatio) / max(1.4, -mvPosition.z);

            vColor = aColor;
            // Gradually fade as portrait dissolves into cloud
            float fade = 1.0 - pow(localP, 1.55);
            vAlpha = aAlpha * fade;
          }
        `,
        fragmentShader: `
          varying vec3 vColor;
          varying float vAlpha;

          void main() {
            if (vAlpha <= 0.01) discard;
            vec2 uv = gl_PointCoord - vec2(0.5);
            float d = length(uv);
            if (d > 0.5) discard;
            float softEdge = smoothstep(0.5, 0.12, d);
            gl_FragColor = vec4(vColor, softEdge * vAlpha);
          }
        `,
      });

      points = new THREE.Points(geometry, material);
      scene.add(points);

      // GSAP ScrollTrigger tightly linking portrait dissolve to hero scroll progress
      gsap.registerPlugin(ScrollTrigger);
      const heroEl = document.getElementById("top");
      if (heroEl) {
        scrollTriggerInstance = ScrollTrigger.create({
          trigger: heroEl,
          start: "top top",
          end: "bottom top",
          scrub: 0.65,
          onUpdate: (self) => {
            uniforms.uScroll.value = self.progress;
          },
        });
      }
    };

    let targetMouseX = 0;
    let targetMouseY = 0;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    const onPointerMove = (e: PointerEvent) => {
      targetMouseX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      targetMouseY = -(e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
    };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      const isMotion = motionRef.current;
      uniforms.uMotion.value = isMotion ? 1 : 0;

      if (isMotion) {
        uniforms.uTime.value = clock.getElapsedTime();
        smoothMouseX += (targetMouseX - smoothMouseX) * 0.06;
        smoothMouseY += (targetMouseY - smoothMouseY) * 0.06;
        uniforms.uMouse.value.set(smoothMouseX, smoothMouseY);
      } else {
        uniforms.uScroll.value = 0;
        uniforms.uMouse.value.set(0, 0);
      }

      renderer.render(scene, camera);
      rafId = window.requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("resize", onResize);

      if (scrollTriggerInstance) scrollTriggerInstance.kill();
      if (geometry) geometry.dispose();
      if (material) material.dispose();
      if (points) scene.remove(points);
      renderer.dispose();

      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [webglFailed]);

  return (
    <div aria-hidden="true" className="scene-backdrop">
      {webglFailed ? (
        <Canvas2DFallbackPortrait motionEnabled={motionEnabled} />
      ) : (
        <div ref={containerRef} className="h-full w-full" />
      )}
      {/* Subtle radial dark backdrop behind foreground serif typography for guaranteed contrast */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_62%,rgba(5,5,5,0.42)_0%,transparent_54%)]" />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#050505]/92" />
    </div>
  );
}
