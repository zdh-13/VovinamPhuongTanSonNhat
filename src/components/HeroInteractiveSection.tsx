"use client";

import { useRef, type ReactNode } from "react";

interface HeroInteractiveSectionProps {
  children: ReactNode;
}

/**
 * Vùng Hero có hiệu ứng vầng sáng vàng – xanh lam di chuyển mượt theo con trỏ chuột.
 */
export default function HeroInteractiveSection({
  children,
}: HeroInteractiveSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const auraRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const section = sectionRef.current;
    const aura = auraRef.current;
    if (!section || !aura) return;

    const rect = section.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    aura.style.opacity = "1";
    aura.style.background = `radial-gradient(520px circle at ${x}px ${y}px, rgba(250, 204, 21, 0.18), rgba(12, 61, 138, 0.22) 45%, transparent 75%)`;
  };

  const handlePointerLeave = () => {
    if (auraRef.current) {
      auraRef.current.style.opacity = "0";
    }
  };

  return (
    <section
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="bg-martial-grid relative overflow-hidden border-b-4 border-[#FFFF00] bg-[#145BD2] text-white"
    >
      <div
        ref={auraRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500"
      />
      <div className="relative z-10">{children}</div>
    </section>
  );
}
