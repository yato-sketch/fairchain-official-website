"use client";

import { useRef, useEffect, useCallback } from "react";

const LERP = 0.08;
const PARALLAX_STRENGTH = 28;

export function useMousePosition<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const target = useRef({ x: 0.5, y: 0.5 });
  const current = useRef({ x: 0.5, y: 0.5 });
  const rafId = useRef<number>(0);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    target.current = {
      x: Math.max(0, Math.min(1, x)),
      y: Math.max(0, Math.min(1, y)),
    };
  }, []);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) return;

    const tick = () => {
      const t = target.current;
      const c = current.current;
      c.x += (t.x - c.x) * LERP;
      c.y += (t.y - c.y) * LERP;

      el.style.setProperty("--mouse-x", String(c.x));
      el.style.setProperty("--mouse-y", String(c.y));
      const offsetX = (c.x - 0.5) * PARALLAX_STRENGTH;
      const offsetY = (c.y - 0.5) * PARALLAX_STRENGTH;
      el.style.setProperty("--grid-offset-x", `${offsetX}px`);
      el.style.setProperty("--grid-offset-y", `${offsetY}px`);

      rafId.current = requestAnimationFrame(tick);
    };
    rafId.current = requestAnimationFrame(tick);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId.current);
    };
  }, [handleMouseMove]);

  return ref;
}
