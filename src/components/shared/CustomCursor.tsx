"use client";
import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = cursorRef.current;
    if (!el) return;

    const move = (e: MouseEvent) => {
      el.style.left = e.clientX - 5 + "px";
      el.style.top = e.clientY - 5 + "px";
    };

    document.addEventListener("mousemove", move);
    return () => document.removeEventListener("mousemove", move);
  }, []);

  return (
    <div
      ref={cursorRef}
      aria-hidden="true"
      className="hidden md:block w-[10px] h-[10px] bg-[var(--accent)] rounded-full fixed pointer-events-none z-[9999] transition-transform duration-150 mix-blend-difference"
    />
  );
}
