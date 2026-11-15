"use client";

import React, { useRef, useState, useCallback } from "react";

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
}

export default function SpotlightCard({
  children,
  className = "",
  innerClassName = "",
  ...props
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState<number>(0);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setPosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, []);

  const handleMouseEnter = useCallback(() => {
    setOpacity(1);
  }, []);

  const handleMouseLeave = useCallback(() => {
    setOpacity(0);
  }, []);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      className={`relative overflow-hidden rounded-3xl p-[1px] transition-all duration-300 ${className}`}
      {...props}
    >
      {/* Outer Border Glow tracking mouse */}
      <div
        className="pointer-events-none absolute inset-0 rounded-3xl transition-opacity duration-300 ease-out"
        style={{
          opacity,
          background: `radial-gradient(400px circle at ${position.x}px ${position.y}px, var(--spotlight-border), transparent 50%)`,
        }}
      />

      {/* Card Content Shell */}
      <div
        className={`relative h-full w-full rounded-[23px] border border-border bg-muted/20 backdrop-blur-sm overflow-hidden ${innerClassName}`}
      >
        {/* Subtle Inner Background Radial Glow */}
        <div
          className="pointer-events-none absolute -inset-px transition-opacity duration-300 ease-out"
          style={{
            opacity,
            background: `radial-gradient(500px circle at ${position.x}px ${position.y}px, var(--spotlight), transparent 60%)`,
          }}
        />

        {/* Real Content */}
        <div className="relative z-10 h-full">{children}</div>
      </div>
    </div>
  );
}
