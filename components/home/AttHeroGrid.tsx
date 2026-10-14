"use client";

import { useEffect, useRef } from "react";

/**
 * Cursor-revealed square grid for the hero.
 *
 * Hidden at rest, in light and dark. Moving the mouse lights the grid in the
 * brand red around the pointer; the glow trails and fades out when it stops.
 *
 * Performance: one canvas, no React state, no CSS-variable writes. The grid is
 * drawn once to an offscreen canvas; each frame only paints a few soft blobs
 * and masks the grid with them. The animation loop runs only while a glow is
 * still visible, so an idle hero costs nothing. Fine pointers only, and not
 * with reduced motion.
 */
const CELL = 44; // grid square size, px
const RADIUS = 150; // glow radius, px
const FADE_MS = 900; // how long a glow lasts
const MAX_BLOBS = 40;
const RED = "255,59,48"; // --att-signal

type Blob = { x: number; y: number; t: number };

export function AttHeroGrid() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement?.closest<HTMLElement>("[data-hero-root]");
    if (!canvas || !host) return;
    if (
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const grid = document.createElement("canvas");
    const gctx = grid.getContext("2d");
    if (!gctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let blobs: Blob[] = [];

    const drawGrid = () => {
      gctx.clearRect(0, 0, grid.width, grid.height);
      gctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      gctx.strokeStyle = `rgba(${RED},0.9)`;
      gctx.lineWidth = 1;
      gctx.shadowColor = `rgba(${RED},0.9)`;
      gctx.shadowBlur = 6;
      gctx.beginPath();
      for (let x = 0; x <= w; x += CELL) {
        gctx.moveTo(x + 0.5, 0);
        gctx.lineTo(x + 0.5, h);
      }
      for (let y = 0; y <= h; y += CELL) {
        gctx.moveTo(0, y + 0.5);
        gctx.lineTo(w, y + 0.5);
      }
      gctx.stroke();
    };

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      w = r.width;
      h = r.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      for (const c of [canvas, grid]) {
        c.width = Math.round(w * dpr);
        c.height = Math.round(h * dpr);
      }
      drawGrid();
    };

    const frame = (now: number) => {
      blobs = blobs.filter((b) => now - b.t < FADE_MS);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-over";
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (blobs.length === 0) {
        raf = 0;
        return;
      }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (const b of blobs) {
        const life = 1 - (now - b.t) / FADE_MS;
        const a = life * life * 0.55; // ease-out fade
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, RADIUS);
        g.addColorStop(0, `rgba(0,0,0,${a})`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(b.x - RADIUS, b.y - RADIUS, RADIUS * 2, RADIUS * 2);
      }
      // Keep the grid only where the blobs are.
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-in";
      ctx.drawImage(grid, 0, 0);
      raf = requestAnimationFrame(frame);
    };

    let last = { x: -999, y: -999 };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height) return;
      if (Math.hypot(x - last.x, y - last.y) < 14) return; // thin the trail
      last = { x, y };
      blobs.push({ x, y, t: performance.now() });
      if (blobs.length > MAX_BLOBS) blobs.shift();
      if (!raf) raf = requestAnimationFrame(frame);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);
    host.addEventListener("pointermove", onMove, { passive: true });

    return () => {
      host.removeEventListener("pointermove", onMove);
      ro.disconnect();
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 size-full"
    />
  );
}
