"use client";

import React, { useEffect, useState } from "react";

export default function Preloader() {
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);

  useEffect(() => {
    setMounted(true);
    const hasSeen = sessionStorage.getItem("prakhar_preloaded");
    if (hasSeen) {
      setVisible(false);
      return;
    }

    const timer = setTimeout(() => {
      setFading(true);
      setTimeout(() => {
        setVisible(false);
        sessionStorage.setItem("prakhar_preloaded", "true");
      }, 700);
    }, 1400);

    return () => clearTimeout(timer);
  }, []);

  if (!mounted || !visible) return null;

  return (
    <div
      className={`fixed inset-0 pointer-events-none z-[999] flex items-center justify-center overflow-hidden transition-opacity duration-700 ease-out ${
        fading ? "opacity-0" : "opacity-100"
      }`}
    >
      <div className="absolute inset-0 bg-background/95 backdrop-blur-md" />
      <svg
        viewBox="0 0 1000 1000"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-[120vw] h-[120vh] min-w-[120vw] min-h-[120vh] pointer-events-none relative z-10"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M 500 500
          C 500 470, 530 470, 530 500
          C 530 545, 455 545, 455 500
          C 455 425, 575 425, 575 500
          C 575 605, 395 605, 395 500
          C 395 365, 635 365, 635 500
          C 635 665, 335 665, 335 500
          C 335 305, 695 305, 695 500
          C 695 725, 275 725, 275 500
          C 275 245, 755 245, 755 500
          C 755 785, 215 785, 215 500
          C 215 185, 815 185, 815 500
          C 815 845, 155 845, 155 500
          C 155 125, 875 125, 875 500
          C 875 905, 95 905, 95 500
          C 95 65, 935 65, 935 500
          C 935 965, 35 965, 35 500
          C 35 5, 995 5, 995 500
          C 995 1025, -25 1025, -25 500"
          stroke="var(--stroke-color)"
          strokeWidth="2.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          className="spiral-path"
          style={{
            strokeDasharray: 3500,
            strokeDashoffset: 3500,
            animation: "spiralDraw 1.8s cubic-bezier(0.65, 0, 0.35, 1) forwards",
          }}
        />
      </svg>
      <style jsx>{`
        @keyframes spiralDraw {
          to {
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </div>
  );
}
