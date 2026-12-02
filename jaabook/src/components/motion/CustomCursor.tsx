"use client";

import { useEffect, useRef } from "react";
import { useMotionPreferences } from "./useMotionPreferences";

const INTERACTIVE_SELECTOR =
  'a, button, [role="button"], input, select, textarea, summary, [data-cursor="interactive"]';

export function CustomCursor() {
  const { allowMotion } = useMotionPreferences();
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!allowMotion) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;
    let isVisible = false;
    let isInteractive = false;
    let isPressed = false;
    let rafId: number | null = null;

    const syncStyles = () => {
      const opacity = isVisible ? "1" : "0";
      dot.style.opacity = opacity;
      ring.style.opacity = opacity;

      const dotScale = isPressed ? 0.75 : isInteractive ? 0.6 : 1;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0) translate(-50%, -50%) scale(${dotScale})`;

      const ringScale = isPressed ? 0.9 : isInteractive ? 1.5 : 1;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) scale(${ringScale})`;
      ring.style.borderColor = isInteractive
        ? "rgba(217, 178, 76, 0.85)"
        : "rgba(29, 70, 52, 0.45)";
      ring.style.backgroundColor = isInteractive
        ? "rgba(217, 178, 76, 0.12)"
        : "transparent";
    };

    const tick = () => {
      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;
      syncStyles();
      rafId = requestAnimationFrame(tick);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (!isVisible) {
        ringX = e.clientX;
        ringY = e.clientY;
        isVisible = true;
      }
      mouseX = e.clientX;
      mouseY = e.clientY;

      const target = e.target as Element | null;
      isInteractive = Boolean(target?.closest(INTERACTIVE_SELECTOR));
    };

    const handleMouseDown = () => {
      isPressed = true;
    };

    const handleMouseUp = () => {
      isPressed = false;
    };

    const handleMouseLeave = () => {
      isVisible = false;
    };

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    window.addEventListener("mousedown", handleMouseDown, { passive: true });
    window.addEventListener("mouseup", handleMouseUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mousedown", handleMouseDown);
      window.removeEventListener("mouseup", handleMouseUp);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [allowMotion]);

  if (!allowMotion) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] no-print" aria-hidden="true">
      <div
        ref={ringRef}
        className="fixed top-0 left-0 w-8 h-8 rounded-full border transition-[border-color,background-color,opacity] duration-200 will-change-transform opacity-0"
      />
      <div
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-forest transition-opacity duration-200 will-change-transform opacity-0"
      />
    </div>
  );
}
