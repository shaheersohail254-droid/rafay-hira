"use client";

import React, { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";

interface PerspectiveCardProps {
  children: React.ReactNode;
  className?: string;
  tiltStrength?: number;
  sheen?: boolean;
  style?: React.CSSProperties;
}

/**
 * Luxury 3D stationery card driven by Framer Motion:
 * - Scroll-driven 3D entrance perspective (rotateX, depth scale, lift)
 * - Damped spring pointer tilt on mouse hover with moving warm champagne sheen
 */
export function PerspectiveCard({
  children,
  className = "",
  tiltStrength = 2.6,
  sheen = true,
  style,
}: PerspectiveCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ["start 98%", "start 54%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.85,
  });

  const scrollRotateX = useTransform(smoothProgress, [0, 1], [7, 0]);
  const scrollScale = useTransform(smoothProgress, [0, 1], [0.96, 1]);
  const scrollY = useTransform(smoothProgress, [0, 1], [34, 0]);
  const scrollOpacity = useTransform(smoothProgress, [0, 0.45, 1], [0.25, 0.85, 1]);

  // Pointer 3D tilt + specular sheen
  const pointerX = useMotionValue(0.5);
  const pointerY = useMotionValue(0.5);
  const tiltXRaw = useMotionValue(0);
  const tiltYRaw = useMotionValue(0);

  const tiltX = useSpring(tiltXRaw, { stiffness: 180, damping: 24 });
  const tiltY = useSpring(tiltYRaw, { stiffness: 180, damping: 24 });
  const sheenX = useSpring(useTransform(pointerX, [0, 1], [0, 100]), {
    stiffness: 150,
    damping: 26,
  });
  const sheenY = useSpring(useTransform(pointerY, [0, 1], [0, 100]), {
    stiffness: 150,
    damping: 26,
  });
  const sheenBg = useMotionTemplate`radial-gradient(420px circle at ${sheenX}% ${sheenY}%, rgba(255,252,244,0.34), transparent 68%)`;

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || e.pointerType !== "mouse" || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
    pointerX.set(nx);
    pointerY.set(ny);
    tiltYRaw.set((nx - 0.5) * tiltStrength * 2);
    tiltXRaw.set(-(ny - 0.5) * tiltStrength * 2);
  };

  const handlePointerLeave = () => {
    tiltXRaw.set(0);
    tiltYRaw.set(0);
    pointerX.set(0.5);
    pointerY.set(0.5);
  };

  if (reduced) {
    return (
      <div ref={cardRef} className={className} style={style}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transformPerspective: 1200,
        rotateX: scrollRotateX,
        scale: scrollScale,
        y: scrollY,
        opacity: scrollOpacity,
        ...style,
      }}
      className={`relative will-change-transform ${className}`}
    >
      <motion.div
        style={{
          transformPerspective: 1200,
          rotateX: tiltX,
          rotateY: tiltY,
          transformStyle: "preserve-3d",
        }}
        className="relative w-full h-full"
      >
        {children}
        {sheen && (
          <motion.div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] z-20 mix-blend-soft-light"
            style={{ background: sheenBg }}
          />
        )}
      </motion.div>
    </motion.div>
  );
}
