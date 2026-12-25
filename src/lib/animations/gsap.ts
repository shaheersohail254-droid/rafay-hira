"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { useGSAP } from "@gsap/react";

let registered = false;

export function ensureGsapRegistered() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, SplitText, DrawSVGPlugin, useGSAP);
  ScrollTrigger.config({
    ignoreMobileResize: true,
  });
  registered = true;
}

// Register at module load outside any scoped useGSAP context so internal
// ScrollTrigger helpers (like _resizeDelay) never bind to a transient React scope.
if (typeof window !== "undefined") {
  ensureGsapRegistered();
}

export const EASE = {
  expoOut: "expo.out",
  power4InOut: "power4.inOut",
  power3Out: "power3.out",
  sineInOut: "sine.inOut",
  motionSilk: [0.22, 1, 0.36, 1] as const,
  motionRoyal: [0.16, 1, 0.3, 1] as const,
} as const;

export const SPRING = {
  gentle: { stiffness: 120, damping: 20, mass: 1 },
  curtain: { stiffness: 95, damping: 16, mass: 1.15 },
  magnetic: { stiffness: 220, damping: 18, mass: 0.6 },
} as const;

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export { gsap, ScrollTrigger, SplitText, DrawSVGPlugin, useGSAP };
