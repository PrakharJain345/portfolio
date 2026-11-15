"use client";

import { useEffect, useRef, ReactNode } from "react";

type AnimationVariant = "fade-up" | "fade-in" | "fade-left" | "fade-right";

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  delay?: number;         // ms stagger delay 0–600
  variant?: AnimationVariant;
  threshold?: number;     // 0–1, default 0.12
  once?: boolean;         // animate only once (default true)
}

const variantStyles: Record<AnimationVariant, { hidden: string; visible: string }> = {
  "fade-up": {
    hidden: "opacity-0 translate-y-8",
    visible: "opacity-100 translate-y-0",
  },
  "fade-in": {
    hidden: "opacity-0",
    visible: "opacity-100",
  },
  "fade-left": {
    hidden: "opacity-0 -translate-x-6",
    visible: "opacity-100 translate-x-0",
  },
  "fade-right": {
    hidden: "opacity-0 translate-x-6",
    visible: "opacity-100 translate-x-0",
  },
};

export default function RevealOnScroll({
  children,
  className = "",
  delay = 0,
  variant = "fade-up",
  threshold = 0.12,
  once = true,
}: RevealOnScrollProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.style.transitionDelay = `${delay}ms`;
          el.classList.remove(...variantStyles[variant].hidden.split(" "));
          el.classList.add(...variantStyles[variant].visible.split(" "));
          if (once) observer.unobserve(el);
        } else if (!once) {
          el.style.transitionDelay = "0ms";
          el.classList.remove(...variantStyles[variant].visible.split(" "));
          el.classList.add(...variantStyles[variant].hidden.split(" "));
        }
      },
      { threshold }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [delay, variant, threshold, once]);

  return (
    <div
      ref={ref}
      className={`${variantStyles[variant].hidden} transition-all duration-700 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
