"use client";

import { useEffect, useRef } from "react";

interface GridPulseProps {
  /** Kích thước mỗi ô lưới (px). Mặc định 38px. */
  cellSize?: number;
  /** Màu đường lưới tĩnh. */
  lineColor?: string;
  /** Màu ô sáng lên khi con trỏ đi qua (RGB dạng "r, g, b"). */
  pulseRgb?: string;
  /** Màu viền ô sáng phụ (RGB dạng "r, g, b"). */
  accentRgb?: string;
  className?: string;
}

interface CellState {
  intensity: number;
  isAccent: boolean;
}

/**
 * Lưới tương tác GridPulse: các ô lưới phát sáng khi con trỏ chuột đi qua và dịu dần sau đó.
 * Tự động tôn trọng `prefers-reduced-motion` và vùng `data-grid-avoid`.
 */
export function GridPulse({
  cellSize = 38,
  lineColor = "rgba(12, 61, 138, 0.10)",
  pulseRgb = "12, 61, 138",
  accentRgb = "202, 138, 4",
  className = "",
}: GridPulseProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const parent = canvas?.parentElement;
    if (!canvas || !parent) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cells = new Map<string, CellState>();

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId: number | null = null;
    let avoidRects: Array<{ left: number; top: number; right: number; bottom: number }> = [];

    const measureAvoid = () => {
      const parentRect = parent.getBoundingClientRect();
      avoidRects = Array.from(
        parent.querySelectorAll<HTMLElement>("[data-grid-avoid]")
      ).map((el) => {
        const r = el.getBoundingClientRect();
        return {
          left: r.left - parentRect.left - 8,
          top: r.top - parentRect.top - 8,
          right: r.right - parentRect.left + 8,
          bottom: r.bottom - parentRect.top + 8,
        };
      });
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = parent.clientWidth;
      height = parent.clientHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      measureAvoid();
      draw();
    };

    const isInsideAvoid = (x: number, y: number) => {
      const cx = x + cellSize / 2;
      const cy = y + cellSize / 2;
      return avoidRects.some(
        (r) => cx >= r.left && cx <= r.right && cy >= r.top && cy <= r.bottom
      );
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, width, height);

      // Vẽ các ô đang phát sáng
      let hasActive = false;
      cells.forEach((cell, key) => {
        cell.intensity *= 0.93;
        if (cell.intensity < 0.015) {
          cells.delete(key);
          return;
        }
        hasActive = true;
        const [colStr, rowStr] = key.split(",");
        const x = Number(colStr) * cellSize;
        const y = Number(rowStr) * cellSize;

        if (isInsideAvoid(x, y)) return;

        const rgb = cell.isAccent ? accentRgb : pulseRgb;
        ctx.fillStyle = `rgba(${rgb}, ${(cell.intensity * 0.24).toFixed(3)})`;
        ctx.fillRect(x + 1, y + 1, cellSize - 2, cellSize - 2);

        ctx.strokeStyle = `rgba(${rgb}, ${(cell.intensity * 0.45).toFixed(3)})`;
        ctx.lineWidth = 1;
        ctx.strokeRect(x + 0.5, y + 0.5, cellSize - 1, cellSize - 1);
      });

      // Vẽ lưới mảnh cố định
      ctx.strokeStyle = lineColor;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += cellSize) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = 0; y <= height; y += cellSize) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();

      if (hasActive && !reducedMotion.matches) {
        rafId = requestAnimationFrame(draw);
      } else {
        rafId = null;
      }
    };

    const ignite = (clientX: number, clientY: number) => {
      if (reducedMotion.matches) return;
      const rect = parent.getBoundingClientRect();
      const px = clientX - rect.left;
      const py = clientY - rect.top;
      const baseCol = Math.floor(px / cellSize);
      const baseRow = Math.floor(py / cellSize);

      for (let dc = -1; dc <= 1; dc++) {
        for (let dr = -1; dr <= 1; dr++) {
          const c = baseCol + dc;
          const r = baseRow + dr;
          if (c < 0 || r < 0) continue;
          const dist = Math.hypot(dc, dr);
          const boost = dist === 0 ? 1 : dist === 1 ? 0.5 : 0.25;
          const key = `${c},${r}`;
          const prev = cells.get(key);
          cells.set(key, {
            intensity: Math.max(prev?.intensity ?? 0, boost),
            isAccent: prev?.isAccent ?? (Math.abs(c + r) % 5 === 0),
          });
        }
      }

      if (rafId === null) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      ignite(e.clientX, e.clientY);
    };

    const ro = new ResizeObserver(resize);
    ro.observe(parent);
    parent.addEventListener("pointermove", onPointerMove);
    resize();

    return () => {
      ro.disconnect();
      parent.removeEventListener("pointermove", onPointerMove);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [cellSize, lineColor, pulseRgb, accentRgb]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full ${className}`}
    />
  );
}

export default GridPulse;
