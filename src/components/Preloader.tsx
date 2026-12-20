"use client";

import React, { useEffect, useRef, useState, useSyncExternalStore } from "react";

const GREETINGS = [
  "Hello",
  "Bonjour",
  "नमस्ते",
  "Olá",
  "Hola",
  "Ciao",
  "こんにちは",
  "Guten Tag",
  "مرحبا",
  "Привет",
  "สวัสดี",
  "Xin chào",
];

const PRELOADER_KEY = "prakhar_preloaded";
const EXIT_DURATION_MS = 850;
const INITIAL_HOLD_MS = 350;
const MIDDLE_HOLD_MS = 200;
const FINAL_HOLD_MS = 350;
const WORD_EXIT_CLEANUP_MS = 240;

const emptySubscribe = () => () => {};
const getServerSnapshot = () => false;
const getClientSnapshot = () => {
  try {
    return sessionStorage.getItem(PRELOADER_KEY) === "true";
  } catch {
    return false;
  }
};

// Solve cubic-bezier(x1, y1, x2, y2) for a given progress t in [0, 1]
function createCubicBezier(x1: number, y1: number, x2: number, y2: number) {
  const sampleX = (u: number) =>
    3 * (1 - u) * (1 - u) * u * x1 + 3 * (1 - u) * u * u * x2 + u * u * u;
  const sampleY = (u: number) =>
    3 * (1 - u) * (1 - u) * u * y1 + 3 * (1 - u) * u * u * y2 + u * u * u;

  return (t: number) => {
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    let lo = 0;
    let hi = 1;
    let mid = t;
    for (let i = 0; i < 16; i++) {
      mid = (lo + hi) * 0.5;
      const x = sampleX(mid);
      if (x < t) lo = mid;
      else hi = mid;
    }
    return sampleY(mid);
  };
}

const curtainEase = createCubicBezier(0.76, 0, 0.24, 1);

function buildCurtainPath(width: number, height: number, bulge: number) {
  const curveDepth = Math.min(220, height * 0.3) * bulge;
  const ySide = height - curveDepth;
  const yCtrl = height + curveDepth;
  return `M0 0 L${width} 0 L${width} ${ySide} Q${width / 2} ${yCtrl} 0 ${ySide} L0 0`;
}

export default function Preloader() {
  const alreadySeen = useSyncExternalStore(
    emptySubscribe,
    getClientSnapshot,
    getServerSnapshot
  );

  const [completed, setCompleted] = useState(false);
  const [index, setIndex] = useState(0);
  const [prevWord, setPrevWord] = useState<string | null>(null);
  const [exiting, setExiting] = useState(false);
  const [size, setSize] = useState({ width: 0, height: 0 });

  const overlayRef = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const prevTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const shouldRender = !alreadySeen && !completed;

  const markComplete = () => {
    try {
      sessionStorage.setItem(PRELOADER_KEY, "true");
      document.documentElement.dataset.preloaderSeen = "true";
    } catch {
      // Ignore storage errors (e.g. private browsing restrictions)
    }
    setCompleted(true);
  };

  // Track viewport size for the curved SVG curtain
  useEffect(() => {
    if (!shouldRender) return;
    const updateSize = () => {
      setSize({ width: window.innerWidth, height: window.innerHeight });
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [shouldRender]);

  // Lock body scroll while preloader is active
  useEffect(() => {
    if (!shouldRender) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [shouldRender]);

  // Respect prefers-reduced-motion
  useEffect(() => {
    if (!shouldRender) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      markComplete();
    }
  }, [shouldRender]);

  // Cycle through greetings
  useEffect(() => {
    if (!shouldRender || exiting || size.width === 0) return;

    const isFirst = index === 0;
    const isLast = index >= GREETINGS.length - 1;
    const delay = isFirst
      ? INITIAL_HOLD_MS
      : isLast
        ? FINAL_HOLD_MS
        : MIDDLE_HOLD_MS;

    const timer = setTimeout(() => {
      if (isLast) {
        setExiting(true);
      } else {
        setPrevWord(GREETINGS[index]);
        setIndex((current) => current + 1);
        if (prevTimerRef.current) clearTimeout(prevTimerRef.current);
        prevTimerRef.current = setTimeout(() => {
          setPrevWord(null);
        }, WORD_EXIT_CLEANUP_MS);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [shouldRender, exiting, index, size.width]);

  // Cleanup word exit timer on unmount
  useEffect(() => {
    return () => {
      if (prevTimerRef.current) clearTimeout(prevTimerRef.current);
    };
  }, []);

  // Curved curtain upward exit animation
  useEffect(() => {
    if (!exiting || !shouldRender) return;

    const startTime = performance.now();
    let rafId = 0;

    const step = (now: number) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / EXIT_DURATION_MS);
      const eased = curtainEase(t);

      if (overlayRef.current) {
        overlayRef.current.style.transform = `translate3d(0, ${-eased * 100}%, 0)`;
      }

      if (pathRef.current && size.width > 0 && size.height > 0) {
        // Smooth flat -> curved belly -> flat morph during exit
        const bulge = Math.sin(eased * Math.PI);
        pathRef.current.setAttribute(
          "d",
          buildCurtainPath(size.width, size.height, bulge)
        );
      }

      if (t < 1) {
        rafId = requestAnimationFrame(step);
      } else {
        markComplete();
      }
    };

    rafId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafId);
  }, [exiting, shouldRender, size.width, size.height]);

  if (!shouldRender) return null;

  const { width, height } = size;
  const initialPath =
    width > 0 && height > 0 ? buildCurtainPath(width, height, 0) : "";

  return (
    <div data-preloader="true">
      <div
        ref={overlayRef}
        role="status"
        aria-live="polite"
        aria-label="Loading"
        className={`fixed inset-0 z-[9999] flex items-center justify-center select-none ${
          width === 0 ? "bg-neutral-200" : "bg-transparent"
        }`}
        style={{
          transform: "translate3d(0, 0, 0)",
          willChange: exiting ? "transform" : undefined,
        }}
      >
        <div className="relative z-10 grid w-full grid-cols-[1fr_auto_1fr] items-center">
          <div className="flex justify-end pr-4">
            <span
              aria-hidden="true"
              className="inline-block h-3 w-3 shrink-0 rounded-full bg-orange-500"
            />
          </div>

          <div className="relative flex h-16 min-w-[180px] items-center justify-start overflow-hidden sm:min-w-[240px]">
            {prevWord !== null && (
              <p
                key={`exit-${index}-${prevWord}`}
                aria-hidden="true"
                className="preloader-word-exit pointer-events-none absolute left-0 text-4xl font-medium tracking-tight whitespace-nowrap text-orange-500 sm:text-5xl"
              >
                {prevWord}
              </p>
            )}

            <p
              key={`enter-${index}`}
              className={`text-4xl font-medium tracking-tight whitespace-nowrap text-orange-500 sm:text-5xl ${
                index === 0 ? "" : "preloader-word-enter"
              }`}
              style={
                index === 0
                  ? { opacity: 1, filter: "blur(0px)", transform: "none" }
                  : undefined
              }
            >
              {GREETINGS[index]}
            </p>
          </div>

          <div aria-hidden="true" />
        </div>

        {width > 0 && height > 0 && (
          <svg
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-[calc(100%+300px)] w-full fill-neutral-200"
            viewBox={`0 0 ${width} ${height + 300}`}
            preserveAspectRatio="none"
          >
            <path ref={pathRef} d={initialPath} />
          </svg>
        )}
      </div>
    </div>
  );
}
