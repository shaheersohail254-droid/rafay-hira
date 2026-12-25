"use client";

import React, { useEffect, useRef } from "react";
import { prefersReducedMotion } from "@/lib/animations/gsap";

interface PetalsProps {
  density?: "low" | "medium" | "high";
  fixed?: boolean;
  className?: string;
}

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  swayPhase: number;
  swayFreq: number;
  swayAmp: number;
  flutterPhase: number;
  flutterSpeed: number;
  opacity: number;
  colorIndex: number;
  shapeVariant: number;
}

interface PetalPalette {
  base: string;
  mid: string;
  tip: string;
  edge: string;
}

export function Petals({
  density = "medium",
  fixed = false,
  className = "",
}: PetalsProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const isMobile = window.innerWidth < 640;
    const baseCount =
      density === "low" ? 12 : density === "high" ? 24 : 16;
    const count = isMobile
      ? Math.min(10, Math.round(baseCount * 0.65))
      : baseCount;

    let width = 0;
    let height = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const readPalette = (): PetalPalette[] => {
      const style = getComputedStyle(document.documentElement);
      const p1 = style.getPropertyValue("--petal-1").trim() || "#FFEBF0";
      const p2 = style.getPropertyValue("--petal-2").trim() || "#FFFFFF";
      return [
        // Luminous pure bridal white petal with warm champagne rim
        { base: "#FFFDFB", mid: "#FFFFFF", tip: p2, edge: "#D5C3AE" },
        // Bright sunlit whisper-blush rose petal
        { base: "#FFEAF0", mid: p1, tip: "#FFFFFF", edge: "#E2BAC7" },
        // Radiant pearl white-rose petal with luminous sheen
        { base: "#FFF5F7", mid: "#FFFFFF", tip: p2, edge: "#DEC7CE" },
      ];
    };

    let palettes = readPalette();

    const resize = () => {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || window.innerHeight;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      palettes = readPalette();
    };

    const onThemeChange = () => {
      palettes = readPalette();
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("nikkah-theme-change", onThemeChange);

    const spawnPetal = (initial = false): Petal => {
      // Depth factor creates subtle foreground/midground/background layers
      const depth = 0.45 + Math.random() * 0.75;
      return {
        x: Math.random() * (width + 60) - 30,
        y: initial ? Math.random() * height : -20 - Math.random() * 140,
        vx: (Math.random() - 0.42) * 0.38 * depth,
        vy: (0.45 + Math.random() * 0.7) * depth,
        size: (8 + Math.random() * 6.5) * depth,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.018,
        swayPhase: Math.random() * Math.PI * 2,
        swayFreq: 0.55 + Math.random() * 0.75,
        swayAmp: (0.35 + Math.random() * 0.55) * depth,
        flutterPhase: Math.random() * Math.PI * 2,
        flutterSpeed: 0.018 + Math.random() * 0.025,
        opacity: Math.min(0.96, 0.78 + Math.random() * 0.18 * depth),
        colorIndex: Math.floor(Math.random() * 3),
        shapeVariant: Math.random() < 0.5 ? 1 : -1,
      };
    };

    const petals: Petal[] = Array.from({ length: count }, () =>
      spawnPetal(true)
    );

    let isVisible = true;
    let isTabActive = !document.hidden;
    let rafId = 0;

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
      },
      { threshold: 0.01 }
    );
    io.observe(canvas);

    const onVisibility = () => {
      isTabActive = !document.hidden;
    };
    document.addEventListener("visibilitychange", onVisibility);

    let tick = 0;
    const render = () => {
      rafId = requestAnimationFrame(render);
      if (!isVisible || !isTabActive) return;

      tick += 0.018;
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.x += p.vx + Math.sin(tick * p.swayFreq + p.swayPhase) * p.swayAmp;
        p.y += p.vy;
        p.rot += p.vRot + Math.cos(p.flutterPhase) * 0.008 * p.shapeVariant;
        p.flutterPhase += p.flutterSpeed;

        if (p.y > height + 30 || p.x < -50 || p.x > width + 50) {
          petals[i] = spawnPetal(false);
          continue;
        }

        // Smooth 3D foreshortening as the petal catches air while falling
        const tilt = 0.42 + 0.58 * Math.abs(Math.cos(p.flutterPhase));
        const pal = palettes[p.colorIndex] ?? palettes[0];
        const s = p.size;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.scale(tilt, 1);
        ctx.globalAlpha = p.opacity;

        // Crisp soft shadow lifts bright sunlit white & blush petals clearly off light ivory pages
        ctx.shadowColor = "rgba(116, 94, 76, 0.20)";
        ctx.shadowBlur = 4;
        ctx.shadowOffsetX = 0.8;
        ctx.shadowOffsetY = 1.6;

        // Three-stop warm botanical gradient across the cupped petal
        const grad = ctx.createLinearGradient(0, s * 0.85, 0, -s);
        grad.addColorStop(0, pal.base);
        grad.addColorStop(0.55, pal.mid);
        grad.addColorStop(1, pal.tip);
        ctx.fillStyle = grad;

        // Cupped asymmetric rose-petal silhouette with delicate upper dip
        const dir = p.shapeVariant;
        ctx.beginPath();
        ctx.moveTo(0, s * 0.82);
        ctx.bezierCurveTo(
          s * 0.95 * dir,
          s * 0.55,
          s * 1.08 * dir,
          -s * 0.45,
          s * 0.28 * dir,
          -s * 0.96
        );
        ctx.quadraticCurveTo(0, -s * 0.78, -s * 0.24 * dir, -s * 0.94);
        ctx.bezierCurveTo(
          -s * 0.96 * dir,
          -s * 0.42,
          -s * 0.85 * dir,
          s * 0.52,
          0,
          s * 0.82
        );
        ctx.closePath();
        ctx.fill();

        // Crisp warm champagne-rose petal contour (without duplicating shadow blur)
        ctx.shadowColor = "transparent";
        ctx.shadowBlur = 0;
        ctx.shadowOffsetX = 0;
        ctx.shadowOffsetY = 0;
        ctx.strokeStyle = pal.edge;
        ctx.lineWidth = 0.75;
        ctx.globalAlpha = Math.min(1, p.opacity * 0.68);
        ctx.stroke();

        // Delicate petal center highlight crease for sunlit luminescence
        if (s > 7.5) {
          ctx.beginPath();
          ctx.moveTo(0, s * 0.65);
          ctx.quadraticCurveTo(s * 0.16 * dir, 0, s * 0.04 * dir, -s * 0.62);
          ctx.strokeStyle = "#FFFFFF";
          ctx.lineWidth = 0.7;
          ctx.globalAlpha = Math.min(1, p.opacity * 0.65);
          ctx.stroke();
        }

        ctx.restore();
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("nikkah-theme-change", onThemeChange);
      document.removeEventListener("visibilitychange", onVisibility);
      io.disconnect();
    };
  }, [density]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`pointer-events-none ${
        fixed ? "fixed" : "absolute"
      } inset-0 w-full h-full ${className}`}
    />
  );
}
