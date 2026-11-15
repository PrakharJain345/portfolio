"use client";

import React, { useEffect, useRef } from "react";
import * as THREE from "three";
import { useTheme } from "next-themes";

const vertexShader = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const fragmentShader = `
  varying vec2 vUv;

  uniform sampler2D uTexFront;
  uniform sampler2D uTexBack;
  uniform sampler2D uDisp;

  uniform float uTime;
  uniform vec2 uPlaneRes;
  uniform vec2 uFrontRes;
  uniform vec2 uBackRes;

  vec2 getCoverUv(vec2 uv, vec2 planeRes, vec2 mediaRes) {
    float rs = planeRes.x / planeRes.y;
    float ri = mediaRes.x / mediaRes.y;
    vec2 st = uv;
    if (rs > ri) {
      float scale = ri / rs;
      st.y = (st.y - 0.5) * scale + 0.5;
    } else {
      float scale = rs / ri;
      st.x = (st.x - 0.5) * scale + 0.5;
    }
    return st;
  }

  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
  }

  float fbm(vec2 p) {
    float value = 0.0;
    float amplitude = 0.5;
    for (int i = 0; i < 5; i++) {
      value += noise(p) * amplitude;
      p *= 2.0;
      amplitude *= 0.5;
    }
    return value;
  }

  void main() {
    // 1. Calculate smoke noise
    vec2 smokeUv = vUv * 7.0;
    float n1 = fbm(smokeUv + vec2(uTime * 0.12, -uTime * 0.08));
    float n2 = fbm(smokeUv * 1.8 + vec2(-uTime * 0.08, uTime * 0.10));
    float smokeNoise = mix(n1, n2, 0.45);

    // 2. Warp UVs using noise to give smoke dispersion
    vec2 distortedUv = vUv + (vec2(smokeNoise) - 0.5) * 0.15;
    float trail = texture2D(uDisp, distortedUv).r;

    // 3. Smoke mask and wisps
    float smokeMask = trail;
    smokeMask *= smoothstep(0.10, 0.75, smokeNoise);

    float wisps = fbm(vUv * 14.0 + vec2(uTime * 0.18, -uTime * 0.12));
    smokeMask += trail * smoothstep(0.45, 0.85, wisps) * 0.35;

    smokeMask = clamp(smokeMask, 0.0, 1.0);
    smokeMask = smoothstep(0.05, 0.55, smokeMask);

    // 4. Sample cover UVs for front and back images
    vec2 frontUv = getCoverUv(vUv, uPlaneRes, uFrontRes);
    vec2 backUv = getCoverUv(vUv, uPlaneRes, uBackRes);

    vec4 front = texture2D(uTexFront, frontUv);
    vec4 back = texture2D(uTexBack, backUv);

    gl_FragColor = mix(front, back, smokeMask);
  }
`;

export default function HeroShaderCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { resolvedTheme } = useTheme();

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let width = container.clientWidth || window.innerWidth;
    let height = container.clientHeight || window.innerHeight;

    // 1. 2D offscreen trail canvas
    const trailCanvas = document.createElement("canvas");
    trailCanvas.width = 256;
    trailCanvas.height = 256;
    const ctx = trailCanvas.getContext("2d");
    if (ctx) {
      ctx.fillStyle = "black";
      ctx.fillRect(0, 0, 256, 256);
    }

    const trailTexture = new THREE.CanvasTexture(trailCanvas);
    trailTexture.minFilter = THREE.LinearFilter;
    trailTexture.magFilter = THREE.LinearFilter;

    // 2. Load theme textures
    const isDark = resolvedTheme === "dark";
    const frontUrl = isDark
      ? "/images/portfolio/hero-night-sketch1.webp"
      : "/images/portfolio/hero-day-sketch.webp";
    const backUrl = isDark
      ? "/images/portfolio/hero-night.webp"
      : "/images/portfolio/hero-day.webp";

    const loader = new THREE.TextureLoader();
    const frontTex = loader.load(frontUrl, (t) => {
      if (material) {
        material.uniforms.uFrontRes.value.set(
          t.image.naturalWidth || 1920,
          t.image.naturalHeight || 1080
        );
      }
    });
    const backTex = loader.load(backUrl, (t) => {
      if (material) {
        material.uniforms.uBackRes.value.set(
          t.image.naturalWidth || 1920,
          t.image.naturalHeight || 1080
        );
      }
    });

    // 3. Scene setup
    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const renderer = new THREE.WebGLRenderer({
      alpha: true,
      antialias: true,
      powerPreference: "high-performance",
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.display = "block";
    container.appendChild(renderer.domElement);

    const material = new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader,
      uniforms: {
        uTexFront: { value: frontTex },
        uTexBack: { value: backTex },
        uDisp: { value: trailTexture },
        uTime: { value: 0 },
        uPlaneRes: { value: new THREE.Vector2(width, height) },
        uFrontRes: { value: new THREE.Vector2(1920, 1080) },
        uBackRes: { value: new THREE.Vector2(1920, 1080) },
      },
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // 4. Pointer tracking - exactly matching reference site
    const pointers = new Map<number, { x: number; y: number }>();
    const lines: Array<{ x1: number; y1: number; x2: number; y2: number; radius: number }> = [];

    const getTrailPos = (clientX: number, clientY: number) => {
      const rect = renderer.domElement.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      const x = (clientX - rect.left) / rect.width;
      const y = (clientY - rect.top) / rect.height;
      if (x < 0 || x > 1 || y < 0 || y > 1) return null;
      // In Three.js CanvasTexture with default flipY=true:
      // Texture row 0 (top of canvas, y=0) maps to UV y=1.0 (top of screen).
      // Screen top clientY=0 gives y=0 -> maps to canvas y=0. Correct!
      return { x: x * 256, y: y * 256 };
    };

    const addDot = (x: number, y: number, radius = 16) => {
      if (!ctx) return;
      ctx.globalCompositeOperation = "lighten";
      ctx.beginPath();
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
      ctx.fillStyle = "white";
      ctx.shadowBlur = 18;
      ctx.shadowColor = "white";
      ctx.fill();
      ctx.shadowBlur = 0;
      trailTexture.needsUpdate = true;
    };

    const handlePointerDown = (e: PointerEvent) => {
      const p = getTrailPos(e.clientX, e.clientY);
      if (p) {
        pointers.set(e.pointerId, p);
        addDot(p.x, p.y, e.pointerType === "touch" ? 22 : 16);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      const p = getTrailPos(e.clientX, e.clientY);
      if (!p) {
        pointers.delete(e.pointerId);
        return;
      }
      const prev = pointers.get(e.pointerId);
      if (prev) {
        const dist = Math.hypot(p.x - prev.x, p.y - prev.y);
        if (dist > 0.4) {
          lines.push({
            x1: prev.x,
            y1: prev.y,
            x2: p.x,
            y2: p.y,
            radius: e.pointerType === "touch" ? 30 : 25,
          });
          pointers.set(e.pointerId, p);
        }
      } else {
        pointers.set(e.pointerId, p);
        addDot(p.x, p.y, e.pointerType === "touch" ? 22 : 16);
      }
    };

    const handlePointerUp = (e: PointerEvent) => {
      pointers.delete(e.pointerId);
    };

    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    window.addEventListener("pointercancel", handlePointerUp, { passive: true });

    // 5. Window resize handling
    const handleResize = () => {
      if (!container) return;
      width = container.clientWidth || window.innerWidth;
      height = container.clientHeight || window.innerHeight;
      renderer.setSize(width, height);
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      material.uniforms.uPlaneRes.value.set(width, height);
    };
    window.addEventListener("resize", handleResize);

    // 6. Animation loop with smoke decay
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();
      material.uniforms.uTime.value = elapsed;

      // Decay smoke trail gradually
      if (ctx) {
        ctx.globalCompositeOperation = "source-over";
        ctx.fillStyle = "rgba(0, 0, 0, 0.05)";
        ctx.fillRect(0, 0, 256, 256);

        // Draw line segments for smooth trail without gaps
        if (lines.length > 0) {
          ctx.globalCompositeOperation = "lighten";
          ctx.lineCap = "round";
          ctx.lineJoin = "round";
          for (let i = 0; i < lines.length; i++) {
            const l = lines[i];
            ctx.lineWidth = l.radius || 25;
            ctx.shadowBlur = 18;
            ctx.shadowColor = "white";
            ctx.strokeStyle = "white";
            ctx.beginPath();
            ctx.moveTo(l.x1, l.y1);
            ctx.lineTo(l.x2, l.y2);
            ctx.stroke();
          }
          ctx.shadowBlur = 0;
          lines.length = 0;
        }
        trailTexture.needsUpdate = true;
      }

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerup", handlePointerUp);
      window.removeEventListener("pointercancel", handlePointerUp);
      window.removeEventListener("resize", handleResize);
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
      renderer.dispose();
      trailTexture.dispose();
      material.dispose();
      geometry.dispose();
    };
  }, [resolvedTheme]);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 w-full h-full pointer-events-auto overflow-hidden"
    />
  );
}
