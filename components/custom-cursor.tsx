"use client";

import { useRef, useEffect, useState } from "react";

const LERP = 0.12;
const LERP_SCALE = 0.2;
const DOT_SIZE = 8;
const RING_SIZE = 40;
const RING_SCALE_HOVER = 1.6;

const interactiveSelector =
  "a, button, [role='button'], input, select, textarea, [tabindex]:not([tabindex='-1'])";

function isInteractive(el: Element | null): boolean {
  if (!el || el === document.body) return false;
  return (
    el.matches(interactiveSelector) ||
    el.closest(interactiveSelector) !== null
  );
}

export function CustomCursor() {
  const [visible, setVisible] = useState(false);
  const pos = useRef({ x: 0, y: 0 });
  const circle = useRef({ x: 0, y: 0 });
  const hoverRef = useRef(false);
  const scaleRef = useRef(1);
  const dotRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const rafId = useRef<number>(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const hasFinePointer = window.matchMedia("(pointer: fine)").matches;
    if (prefersReducedMotion || !hasFinePointer) return;

    setVisible(true);
    document.documentElement.classList.add("custom-cursor-active");
    document.body.classList.add("custom-cursor-active");

    const handleMouseMove = (e: MouseEvent) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (circle.current.x === 0 && circle.current.y === 0) {
        circle.current = { x: e.clientX, y: e.clientY };
      }
      const el = document.elementFromPoint(e.clientX, e.clientY);
      hoverRef.current = isInteractive(el);
    };

    const tick = () => {
      const { x: tx, y: ty } = pos.current;
      const c = circle.current;
      c.x += (tx - c.x) * LERP;
      c.y += (ty - c.y) * LERP;

      const targetScale = hoverRef.current ? RING_SCALE_HOVER : 1;
      scaleRef.current += (targetScale - scaleRef.current) * LERP_SCALE;

      const dotEl = dotRef.current;
      const circleEl = circleRef.current;
      if (dotEl) {
        dotEl.style.transform = `translate(${tx}px, ${ty}px)`;
      }
      if (circleEl) {
        const s = scaleRef.current;
        circleEl.style.transform = `translate(${c.x}px, ${c.y}px) scale(${s})`;
      }

      rafId.current = requestAnimationFrame(tick);
    };
    rafId.current = requestAnimationFrame(tick);

    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      cancelAnimationFrame(rafId.current);
      document.documentElement.classList.remove("custom-cursor-active");
      document.body.classList.remove("custom-cursor-active");
    };
  }, []);

  if (!visible) return null;

  return (
    <>
      <div
        ref={dotRef}
        className="pointer-events-none fixed left-0 top-0 rounded-full bg-primary"
        style={{
          width: DOT_SIZE,
          height: DOT_SIZE,
          marginLeft: -DOT_SIZE / 2,
          marginTop: -DOT_SIZE / 2,
          zIndex: 2147483647,
        }}
        aria-hidden
      />
      <div
        ref={circleRef}
        className="pointer-events-none fixed left-0 top-0 origin-center rounded-full border border-primary/70 transition-none"
        style={{
          width: RING_SIZE,
          height: RING_SIZE,
          marginLeft: -RING_SIZE / 2,
          marginTop: -RING_SIZE / 2,
          zIndex: 2147483647,
        }}
        aria-hidden
      />
    </>
  );
}
