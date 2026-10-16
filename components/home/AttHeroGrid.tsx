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
const RADIUS = 160; // glow radius, px
const FADE_MS = 1000; // how long a glow lasts
const MAX_BLOBS = 60;
const RED = "255,59,48"; // --att-signal
const LINE_ALPHA = 0.95; // line opacity: high, so the red reads crisp
const LINE_BLUR = 2; // line bloom, px (was 6) — tighter keeps the red sharp
const NODE = 3; // size of the bright dot where grid lines cross, px
const HALO_ALPHA = 0.08; // faint ambient spotlight behind the grid (0 = off)
const TRAIL_GAP = 14; // px between trail blobs

type Blob = { x: number; y: number; t: number };

export function AttHeroGrid() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const host = canvas?.parentElement?.closest<HTMLElement>(
        "[data-hero-root], [data-glow-host]",
      );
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
      gctx.setTransform(1, 0, 0, 1, 0, 0);
      gctx.clearRect(0, 0, grid.width, grid.height);
      gctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // Snap lines to device pixels so 1px lines stay razor-sharp at any DPR.
      const snap = (v: number) => Math.round(v * dpr) / dpr + 0.5 / dpr;
      gctx.strokeStyle = `rgba(${RED},${LINE_ALPHA})`;
      gctx.lineWidth = 1;
      gctx.shadowColor = `rgba(${RED},0.55)`;
      gctx.shadowBlur = LINE_BLUR;
      gctx.beginPath();
      for (let x = 0; x <= w; x += CELL) {
        const sx = snap(x);
        gctx.moveTo(sx, 0);
        gctx.lineTo(sx, h);
      }
      for (let y = 0; y <= h; y += CELL) {
        const sy = snap(y);
        gctx.moveTo(0, sy);
        gctx.lineTo(w, sy);
      }
      gctx.stroke();

      // Brighter nodes where the lines cross — a precise, technical accent.
      gctx.shadowBlur = 0;
      gctx.fillStyle = `rgba(${RED},1)`;
      for (let x = 0; x <= w; x += CELL) {
        for (let y = 0; y <= h; y += CELL) {
          gctx.fillRect(snap(x) - NODE / 2, snap(y) - NODE / 2, NODE, NODE);
        }
      }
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
        const a = life * life * 0.6; // ease-out fade
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, RADIUS);
        // Eased falloff: a bright core that melts out smoothly, no hard edge.
        g.addColorStop(0, `rgba(0,0,0,${a})`);
        g.addColorStop(0.35, `rgba(0,0,0,${a * 0.62})`);
        g.addColorStop(0.7, `rgba(0,0,0,${a * 0.18})`);
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.fillRect(b.x - RADIUS, b.y - RADIUS, RADIUS * 2, RADIUS * 2);
      }
      // Keep the grid only where the blobs are.
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "source-in";
      ctx.drawImage(grid, 0, 0);

      // Ambient spotlight under the lines: one soft red wash that follows the
      // newest point, easing in so it never pops. Drawn behind the grid, so
      // the lines themselves stay sharp.
      if (HALO_ALPHA > 0) {
        const head = blobs[blobs.length - 1];
        const life = 1 - (now - head.t) / FADE_MS;
        const rise = Math.min(1, (now - head.t) / 140);
        const R = RADIUS * 1.6;
        const a = life * life * rise * HALO_ALPHA;
        const hg = ctx.createRadialGradient(head.x, head.y, 0, head.x, head.y, R);
        hg.addColorStop(0, `rgba(${RED},${a})`);
        hg.addColorStop(0.5, `rgba(${RED},${a * 0.35})`);
        hg.addColorStop(1, `rgba(${RED},0)`);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        ctx.globalCompositeOperation = "destination-over";
        ctx.fillStyle = hg;
        ctx.fillRect(head.x - R, head.y - R, R * 2, R * 2);
      }
      raf = requestAnimationFrame(frame);
    };

    let last = { x: -999, y: -999 };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const r = canvas.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      if (x < 0 || y < 0 || x > r.width || y > r.height) return;
      const d = Math.hypot(x - last.x, y - last.y);
      if (d < TRAIL_GAP) return; // thin the trail
      const t = performance.now();
      // Fast strokes: fill the gap so the trail stays continuous, not dotted.
      if (last.x > -900 && d < 400) {
        const steps = Math.floor(d / TRAIL_GAP);
        for (let i = 1; i < steps; i++) {
          const k = i / steps;
          blobs.push({
            x: last.x + (x - last.x) * k,
            y: last.y + (y - last.y) * k,
            t: t - (steps - i) * 6, // older along the path
          });
        }
      }
      last = { x, y };
      blobs.push({ x, y, t });
      while (blobs.length > MAX_BLOBS) blobs.shift();
      if (!raf) raf = requestAnimationFrame(frame);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    // Only listen while the hero is on screen. Once it has scrolled away the
    // pointer handler is removed and any leftover glow is cleared.
    let listening = false;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !listening) {
        host.addEventListener("pointermove", onMove, { passive: true });
        listening = true;
      } else if (!entry.isIntersecting && listening) {
        host.removeEventListener("pointermove", onMove);
        listening = false;
        if (raf) cancelAnimationFrame(raf);
        raf = 0;
        blobs = [];
        last = { x: -999, y: -999 };
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.clearRect(0, 0, canvas.width, canvas.height);
      }
    });
    io.observe(host);

    return () => {
      io.disconnect();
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
