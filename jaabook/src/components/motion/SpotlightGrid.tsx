"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { useMotionPreferences } from "./useMotionPreferences";

interface SpotlightGridProps {
  children: ReactNode;
  className?: string;
  role?: string;
  ariaLabel?: string;
}

export function SpotlightGrid({
  children,
  className = "",
  role,
  ariaLabel,
}: SpotlightGridProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rafRef = useRef<number | null>(null);
  const { allowMotion } = useMotionPreferences();

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!allowMotion || !containerRef.current) return;
    const clientX = e.clientX;
    const clientY = e.clientY;

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = requestAnimationFrame(() => {
      const container = containerRef.current;
      if (!container) return;
      const cards = container.querySelectorAll<HTMLElement>("[data-spotlight-card]");
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--spotlight-x", `${clientX - rect.left}px`);
        card.style.setProperty("--spotlight-y", `${clientY - rect.top}px`);
        card.style.setProperty("--spotlight-opacity", "1");
      });
    });
  };

  const handleMouseLeave = () => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const container = containerRef.current;
    if (!container) return;
    const cards = container.querySelectorAll<HTMLElement>("[data-spotlight-card]");
    cards.forEach((card) => {
      card.style.setProperty("--spotlight-opacity", "0");
    });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={className}
      role={role}
      aria-label={ariaLabel}
    >
      {children}
    </div>
  );
}
