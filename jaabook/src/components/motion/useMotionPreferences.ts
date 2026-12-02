"use client";

import { useEffect, useState } from "react";

interface MotionPreferences {
  canUseFinePointer: boolean;
  prefersReducedMotion: boolean;
  allowMotion: boolean;
}

export function useMotionPreferences(): MotionPreferences {
  const [prefs, setPrefs] = useState<MotionPreferences>({
    canUseFinePointer: false,
    prefersReducedMotion: false,
    allowMotion: false,
  });

  useEffect(() => {
    const finePointerMq = window.matchMedia("(pointer: fine) and (hover: hover)");
    const reducedMotionMq = window.matchMedia("(prefers-reduced-motion: reduce)");

    const update = () => {
      const canUseFinePointer = finePointerMq.matches;
      const prefersReducedMotion = reducedMotionMq.matches;
      setPrefs({
        canUseFinePointer,
        prefersReducedMotion,
        allowMotion: canUseFinePointer && !prefersReducedMotion,
      });
    };

    update();
    finePointerMq.addEventListener("change", update);
    reducedMotionMq.addEventListener("change", update);

    return () => {
      finePointerMq.removeEventListener("change", update);
      reducedMotionMq.removeEventListener("change", update);
    };
  }, []);

  return prefs;
}
