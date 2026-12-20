"use client";

import { useEffect } from "react";

export function Effects() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const timeline = document.querySelector<HTMLElement>(".timeline")!;
    let scrollFrame = 0;
    function paint() {
      scrollFrame = 0;
      const rect = timeline.getBoundingClientRect();
      const ratio = reduced.matches
        ? 1
        : Math.min(1, Math.max(0, (innerHeight * 0.74 - rect.top) / rect.height));
      timeline.style.setProperty("--line", String(ratio));
    }
    function scroll() {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(paint);
    }
    paint();
    reduced.addEventListener("change", paint);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    return () => {
      reduced.removeEventListener("change", paint);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
      cancelAnimationFrame(scrollFrame);
    };
  }, []);
  return null;
}
