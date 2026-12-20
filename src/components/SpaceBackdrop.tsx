"use client";

import React, { useEffect, useRef } from "react";
import { useTheme } from "next-themes";

interface Star {
  x: number;
  y: number;
  r: number;
  alpha: number;
  twinkleSpeed: number;
  phase: number;
  driftX: number;
  driftY: number;
  sparkle: boolean;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  life: number;
  maxLife: number;
}

export default function SpaceBackdrop() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const themeRef = useRef<"dark" | "light">("dark");

  useEffect(() => {
    themeRef.current = resolvedTheme === "light" ? "light" : "dark";
  }, [resolvedTheme]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = container.clientWidth;
    let height = container.clientHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let stars: Star[] = [];
    let meteors: ShootingStar[] = [];
    let rafId = 0;
    let lastTime = performance.now();
    let meteorCooldown = 1.2;

    const seedStars = () => {
      const area = width * height;
      const count = Math.min(260, Math.max(90, Math.floor(area / 12000)));
      stars = Array.from({ length: count }, () => {
        const sparkle = Math.random() < 0.14;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          r: sparkle ? 2.2 + Math.random() * 1.4 : 0.7 + Math.random() * 1.5,
          alpha: sparkle ? 0.55 + Math.random() * 0.35 : 0.28 + Math.random() * 0.52,
          twinkleSpeed: 0.7 + Math.random() * 1.4,
          phase: Math.random() * Math.PI * 2,
          driftX: (Math.random() - 0.5) * 6,
          driftY: (Math.random() - 0.5) * 4,
          sparkle,
        };
      });
    };

    const resize = () => {
      const nextW = container.clientWidth;
      const nextH = container.clientHeight;
      if (nextW === 0 || nextH === 0) return;
      width = nextW;
      height = nextH;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedStars();
    };

    const spawnMeteor = () => {
      const startX = Math.random() * width * 0.8 + width * 0.15;
      const startY = Math.random() * Math.max(height - 300, 100);
      const speed = 340 + Math.random() * 200;
      const angle = (140 + Math.random() * 18) * (Math.PI / 180);
      meteors.push({
        x: startX,
        y: startY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed, // downward-left diagonal
        len: 90 + Math.random() * 75,
        life: 0,
        maxLife: 0.85 + Math.random() * 0.55,
      });
    };

    const wrap = (val: number, max: number) => ((val % max) + max) % max;

    const drawSparkle = (
      x: number,
      y: number,
      size: number,
      fillStyle: string
    ) => {
      const inner = size * 0.24;
      ctx.fillStyle = fillStyle;
      ctx.beginPath();
      ctx.moveTo(x, y - size);
      ctx.quadraticCurveTo(x + inner * 0.6, y - inner * 0.6, x + size, y);
      ctx.quadraticCurveTo(x + inner * 0.6, y + inner * 0.6, x, y + size);
      ctx.quadraticCurveTo(x - inner * 0.6, y + inner * 0.6, x - size, y);
      ctx.quadraticCurveTo(x - inner * 0.6, y - inner * 0.6, x, y - size);
      ctx.closePath();
      ctx.fill();
    };

    const render = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const t = now / 1000;
      const isLight = themeRef.current === "light";

      ctx.clearRect(0, 0, width, height);

      // Stars & sparkles
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!prefersReducedMotion) {
          s.x = wrap(s.x + s.driftX * dt, width);
          s.y = wrap(s.y + s.driftY * dt, height);
        }

        const twinkle = prefersReducedMotion
          ? 1
          : 0.52 + 0.48 * Math.sin(t * s.twinkleSpeed + s.phase);
        const alpha = isLight ? s.alpha * twinkle * 0.42 : s.alpha * twinkle;

        if (s.sparkle) {
          const glow = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 3.8);
          if (isLight) {
            glow.addColorStop(0, `rgba(30, 41, 59, ${alpha * 0.35})`);
            glow.addColorStop(1, "rgba(30, 41, 59, 0)");
          } else {
            glow.addColorStop(0, `rgba(244, 244, 245, ${alpha * 0.45})`);
            glow.addColorStop(1, "rgba(161, 161, 170, 0)");
          }
          ctx.fillStyle = glow;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r * 3.8, 0, Math.PI * 2);
          ctx.fill();

          drawSparkle(
            s.x,
            s.y,
            s.r * (0.9 + 0.25 * twinkle),
            isLight
              ? `rgba(24, 24, 27, ${alpha})`
              : `rgba(255, 255, 255, ${alpha})`
          );
        } else {
          ctx.fillStyle = isLight
            ? `rgba(24, 24, 27, ${alpha})`
            : `rgba(244, 244, 245, ${alpha})`;
          ctx.beginPath();
          ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Shooting stars / meteors
      if (!prefersReducedMotion) {
        meteorCooldown -= dt;
        if (meteorCooldown <= 0 && meteors.length < 2) {
          spawnMeteor();
          meteorCooldown = 2.6 + Math.random() * 2.8;
        }

        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i];
          m.life += dt;
          m.x += m.vx * dt;
          m.y += m.vy * dt;

          const progress = m.life / m.maxLife;
          if (progress >= 1) {
            meteors.splice(i, 1);
            continue;
          }

          const fade = Math.sin(progress * Math.PI);
          const mag = Math.hypot(m.vx, m.vy) || 1;
          const tailX = m.x - (m.vx / mag) * m.len;
          const tailY = m.y - (m.vy / mag) * m.len;

          const grad = ctx.createLinearGradient(m.x, m.y, tailX, tailY);
          if (isLight) {
            grad.addColorStop(0, `rgba(24, 24, 27, ${0.55 * fade})`);
            grad.addColorStop(0.35, `rgba(63, 63, 70, ${0.22 * fade})`);
            grad.addColorStop(1, "rgba(63, 63, 70, 0)");
          } else {
            grad.addColorStop(0, `rgba(255, 255, 255, ${0.9 * fade})`);
            grad.addColorStop(0.3, `rgba(228, 228, 231, ${0.38 * fade})`);
            grad.addColorStop(1, "rgba(228, 228, 231, 0)");
          }

          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.lineCap = "round";
          ctx.beginPath();
          ctx.moveTo(m.x, m.y);
          ctx.lineTo(tailX, tailY);
          ctx.stroke();

          // Bright meteor head
          ctx.fillStyle = isLight
            ? `rgba(24, 24, 27, ${0.65 * fade})`
            : `rgba(255, 255, 255, ${0.95 * fade})`;
          ctx.beginPath();
          ctx.arc(m.x, m.y, 1.8, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const tick = (now: number) => {
      render(now);
      if (!document.hidden && !prefersReducedMotion) {
        rafId = requestAnimationFrame(tick);
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        cancelAnimationFrame(rafId);
      } else if (!prefersReducedMotion) {
        lastTime = performance.now();
        rafId = requestAnimationFrame(tick);
      }
    };

    resize();
    render(performance.now());
    if (!prefersReducedMotion) {
      rafId = requestAnimationFrame(tick);
    }

    const ro = new ResizeObserver(resize);
    ro.observe(container);
    document.addEventListener("visibilitychange", handleVisibility);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 z-0 overflow-hidden"
    >
      {/* Atmospheric slate/silver nebula glows */}
      <div className="space-nebula-1 absolute top-[4%] -right-[10%] h-[520px] w-[520px] sm:h-[700px] sm:w-[700px] rounded-full blur-[95px]" />
      <div className="space-nebula-2 absolute top-[34%] -left-[14%] h-[560px] w-[560px] sm:h-[760px] sm:w-[760px] rounded-full blur-[110px]" />
      <div className="space-nebula-3 absolute top-[68%] -right-[8%] h-[500px] w-[500px] sm:h-[680px] sm:w-[680px] rounded-full blur-[105px]" />

      {/* Live starfield + sparkles + shooting stars */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />

      {/* 1. Ringed Planet + Orbiting Moon (Right side, near About / Experience) */}
      <div className="space-float-slow absolute top-[6%] right-[-36px] sm:right-[2%] lg:right-[4%] w-[210px] h-[210px] sm:w-[270px] sm:h-[270px] text-foreground opacity-[0.22] dark:opacity-[0.34]">
        <svg viewBox="0 0 260 260" fill="none" className="w-full h-full">
          {/* Outer dashed orbital ring */}
          <circle
            cx="130"
            cy="130"
            r="112"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="4 7"
            className="space-spin-slower origin-center"
            style={{ transformOrigin: "130px 130px" }}
          />
          {/* Orbiting moon */}
          <g
            className="space-spin-medium"
            style={{ transformOrigin: "130px 130px" }}
          >
            <circle cx="242" cy="130" r="5" fill="currentColor" />
            <circle cx="242" cy="130" r="10" stroke="currentColor" strokeWidth="0.8" opacity="0.45" />
          </g>
          {/* Back half of planet ring */}
          <g transform="rotate(-22 130 130)">
            <path
              d="M 38 130 A 92 24 0 0 1 222 130"
              stroke="currentColor"
              strokeWidth="1.2"
              opacity="0.55"
            />
          </g>
          {/* Planet core */}
          <circle cx="130" cy="130" r="46" fill="currentColor" opacity="0.1" />
          <circle cx="130" cy="130" r="46" stroke="currentColor" strokeWidth="1.2" />
          {/* Latitude sketch arcs */}
          <path d="M 88 118 Q 130 130 172 118" stroke="currentColor" strokeWidth="0.7" opacity="0.4" />
          <path d="M 90 146 Q 130 156 170 146" stroke="currentColor" strokeWidth="0.7" opacity="0.35" />
          {/* Front half of planet ring */}
          <g transform="rotate(-22 130 130)">
            <path
              d="M 222 130 A 92 24 0 0 1 38 130"
              stroke="currentColor"
              strokeWidth="1.6"
            />
            <path
              d="M 206 130 A 76 18 0 0 1 54 130"
              stroke="currentColor"
              strokeWidth="0.7"
              strokeDasharray="3 4"
              opacity="0.6"
            />
          </g>
        </svg>
      </div>

      {/* 2. Constellation Lines & Glowing Nodes (Left side, near Experience / Projects) */}
      <div className="space-float-alt absolute top-[30%] left-[-24px] sm:left-[2%] lg:left-[3%] w-[190px] h-[240px] sm:w-[240px] sm:h-[290px] text-foreground opacity-[0.26] dark:opacity-[0.38]">
        <svg viewBox="0 0 240 290" fill="none" className="w-full h-full">
          <path
            d="M 30 40 L 105 78 L 175 42 L 200 120 L 130 165 L 65 215 L 155 255"
            stroke="currentColor"
            strokeWidth="0.9"
            strokeDasharray="3 4"
          />
          <path
            d="M 105 78 L 130 165"
            stroke="currentColor"
            strokeWidth="0.7"
            opacity="0.55"
          />
          {[
            { cx: 30, cy: 40, r: 3.5 },
            { cx: 105, cy: 78, r: 4.5 },
            { cx: 175, cy: 42, r: 3 },
            { cx: 200, cy: 120, r: 4 },
            { cx: 130, cy: 165, r: 3.5 },
            { cx: 65, cy: 215, r: 5 },
            { cx: 155, cy: 255, r: 3 },
          ].map((node, idx) => (
            <g key={idx}>
              <circle cx={node.cx} cy={node.cy} r={node.r} fill="currentColor" />
              <circle
                cx={node.cx}
                cy={node.cy}
                r={node.r * 2.6}
                stroke="currentColor"
                strokeWidth="0.6"
                opacity="0.4"
              />
            </g>
          ))}
        </svg>
      </div>

      {/* 3. Concentric Astrolabe / Satellite Orbit (Right side, near Projects / Skills) */}
      <div className="space-float-slow absolute top-[57%] right-[-55px] sm:right-[1%] lg:right-[2%] w-[240px] h-[240px] sm:w-[300px] sm:h-[300px] text-foreground opacity-[0.2] dark:opacity-[0.3]">
        <svg viewBox="0 0 300 300" fill="none" className="w-full h-full">
          <g className="space-spin-slower" style={{ transformOrigin: "150px 150px" }}>
            <circle cx="150" cy="150" r="132" stroke="currentColor" strokeWidth="0.8" strokeDasharray="2 9" />
            <circle cx="150" cy="18" r="3.5" fill="currentColor" />
          </g>
          <g className="space-spin-reverse" style={{ transformOrigin: "150px 150px" }}>
            <circle cx="150" cy="150" r="96" stroke="currentColor" strokeWidth="1" strokeDasharray="10 6" opacity="0.7" />
            <circle cx="246" cy="150" r="4.5" fill="currentColor" />
            <circle cx="246" cy="150" r="10" stroke="currentColor" strokeWidth="0.8" opacity="0.45" />
          </g>
          <g className="space-spin-medium" style={{ transformOrigin: "150px 150px" }}>
            <circle cx="150" cy="150" r="56" stroke="currentColor" strokeWidth="0.8" opacity="0.55" />
            <circle cx="150" cy="94" r="2.5" fill="currentColor" />
          </g>
          {/* Crosshair ticks */}
          <line x1="142" y1="150" x2="158" y2="150" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
          <line x1="150" y1="142" x2="150" y2="158" stroke="currentColor" strokeWidth="0.8" opacity="0.5" />
        </svg>
      </div>

      {/* 4. Crescent Moon + Tiny Orbiting Dot (Left side, near Skills / Contact) */}
      <div className="space-float-alt absolute bottom-[5%] left-[0%] sm:left-[3%] lg:left-[5%] w-[150px] h-[150px] sm:w-[190px] sm:h-[190px] text-foreground opacity-[0.24] dark:opacity-[0.34]">
        <svg viewBox="0 0 180 180" fill="none" className="w-full h-full">
          <circle
            cx="90"
            cy="90"
            r="74"
            stroke="currentColor"
            strokeWidth="0.8"
            strokeDasharray="3 6"
            opacity="0.5"
            className="space-spin-slower"
            style={{ transformOrigin: "90px 90px" }}
          />
          <g className="space-spin-reverse" style={{ transformOrigin: "90px 90px" }}>
            <circle cx="16" cy="90" r="3" fill="currentColor" />
          </g>
          {/* Crescent Moon */}
          <path
            d="M 106 54 A 38 38 0 1 0 126 116 A 30 30 0 1 1 106 54 Z"
            fill="currentColor"
            fillOpacity="0.14"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Small nearby 4-point star */}
          <path
            d="M 128 60 Q 129 66 135 67 Q 129 68 128 74 Q 127 68 121 67 Q 127 66 128 60 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      {/* 5. Top edge soft fade melting hero into space */}
      <div className="absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-background to-transparent" />
    </div>
  );
}
