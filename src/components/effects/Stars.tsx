"use client";

import React, { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/animations/gsap";

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
}

export function Stars({ className = "" }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let starColor = "#B3935B";
    const readStarColor = () => {
      const v = getComputedStyle(document.documentElement)
        .getPropertyValue("--gold")
        .trim();
      if (v) starColor = v;
    };

    const resize = () => {
      const parent = canvas.parentElement;
      width = parent ? parent.clientWidth : window.innerWidth;
      height = parent ? parent.clientHeight : 420;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      readStarColor();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("nikkah-theme-change", readStarColor);

    const count = window.innerWidth < 640 ? 34 : 52;
    const stars: Star[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.6 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
      speed: 0.015 + Math.random() * 0.03,
    }));

    let isVisible = true;
    let isTabActive = !document.hidden;
    let rafId = 0;

    const io = new IntersectionObserver(([entry]) => {
      isVisible = entry.isIntersecting;
    });
    io.observe(canvas);

    const onVis = () => {
      isTabActive = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVis);

    const drawStatic = () => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = starColor;
      for (const s of stars) {
        ctx.globalAlpha = 0.45;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (reduced) {
      drawStatic();
      return () => {
        window.removeEventListener("resize", resize);
        window.removeEventListener("nikkah-theme-change", readStarColor);
        document.removeEventListener("visibilitychange", onVis);
        io.disconnect();
      };
    }

    let t = 0;
    const render = () => {
      rafId = requestAnimationFrame(render);
      if (!isVisible || !isTabActive) return;
      t += 1;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = starColor;
      for (const s of stars) {
        const alpha = 0.18 + 0.65 * (0.5 + 0.5 * Math.sin(t * s.speed + s.phase));
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("nikkah-theme-change", readStarColor);
      document.removeEventListener("visibilitychange", onVis);
      io.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 w-full h-full ${className}`}
    />
  );
}
