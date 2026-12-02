"use client";

import { useRef, type ReactNode } from "react";
import { useMotionPreferences } from "./useMotionPreferences";

interface MagneticButtonProps {
  children: ReactNode;
  className?: string;
  strength?: number;
  maxOffset?: number;
}

export function MagneticButton({
  children,
  className = "",
  strength = 0.28,
  maxOffset = 8,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { allowMotion } = useMotionPreferences();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!allowMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const rawX = (e.clientX - centerX) * strength;
    const rawY = (e.clientY - centerY) * strength;

    const x = Math.max(-maxOffset, Math.min(maxOffset, rawX));
    const y = Math.max(-maxOffset, Math.min(maxOffset, rawY));

    ref.current.style.transition = "transform 120ms cubic-bezier(0.22, 1, 0.36, 1)";
    ref.current.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
  };

  const handleMouseLeave = () => {
    if (!ref.current) return;
    ref.current.style.transition = "transform 420ms cubic-bezier(0.22, 1, 0.36, 1)";
    ref.current.style.transform = "translate3d(0px, 0px, 0)";
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`inline-flex will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}
