"use client";

import { useEffect } from "react";

export function Effects() {
  useEffect(() => {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const desktop = matchMedia("(hover: hover) and (pointer: fine) and (min-width: 960px)");
    const root = document.documentElement;
    const hero = document.querySelector<HTMLElement>(".hero")!;
    const timeline = document.querySelector<HTMLElement>(".timeline")!;
    const glow = document.querySelector<HTMLElement>(".cursor-light")!;
    let last: HTMLElement | null = null;
    let scrollFrame = 0;
    function paint() {
      scrollFrame = 0;
      const rect = timeline.getBoundingClientRect();
      const ratio = reduced.matches
        ? 1
        : Math.min(1, Math.max(0, (innerHeight * 0.74 - rect.top) / rect.height));
      timeline.style.setProperty("--line", String(ratio));
      if (desktop.matches && !reduced.matches && scrollY <= innerHeight * 1.5) {
        hero.style.setProperty("--slide", scrollY * 0.12 + "px");
      }
    }
    function scroll() {
      if (!scrollFrame) scrollFrame = requestAnimationFrame(paint);
    }
    function reset() {
      last?.style.removeProperty("--x");
      last?.style.removeProperty("--y");
      last = null;
    }
    function move(e: PointerEvent) {
      if (reduced.matches || !desktop.matches || e.pointerType !== "mouse") return;
      glow.style.transform = "translate3d(" + e.clientX + "px," + e.clientY + "px,0)";
      if (scrollY < innerHeight) {
        hero.style.setProperty("--mx", (e.clientX / innerWidth - 0.5).toFixed(3));
        hero.style.setProperty("--my", (e.clientY / innerHeight - 0.5).toFixed(3));
      }
      const target = (e.target as Element).closest<HTMLElement>(".magnetic, .tilt");
      if (last !== target) reset();
      if (target) {
        last = target;
        const r = target.getBoundingClientRect();
        target.style.setProperty("--x", ((e.clientX - r.left) / r.width - 0.5).toFixed(3));
        target.style.setProperty("--y", ((e.clientY - r.top) / r.height - 0.5).toFixed(3));
      }
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("shown");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px 2% 0px" },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    root.classList.add("effects");
    paint();
    reduced.addEventListener("change", paint);
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", reset);
    return () => {
      root.classList.remove("effects");
      observer.disconnect();
      reduced.removeEventListener("change", paint);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", reset);
      cancelAnimationFrame(scrollFrame);
    };
  }, []);
  return <div className="cursor-light" aria-hidden="true" />;
}
