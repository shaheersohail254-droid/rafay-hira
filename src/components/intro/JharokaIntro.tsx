"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import type { InviteConfig } from "@/config/invite";
import { IMAGE_BLURS } from "@/lib/image-blur";
import {
  ensureGsapRegistered,
  gsap,
  useGSAP,
  EASE,
} from "@/lib/animations/gsap";
import { GoldDust } from "@/components/effects/GoldDust";
import { playIntroChime } from "@/lib/audio";

interface IntroComponentProps {
  config: InviteConfig;
  onStartOpen: () => void;
  onComplete: () => void;
}

export function JharokaIntro({
  config,
  onStartOpen,
  onComplete,
}: IntroComponentProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const courtyardRef = useRef<HTMLDivElement>(null);
  const doorsStageRef = useRef<HTMLDivElement>(null);
  const surroundRef = useRef<HTMLDivElement>(null);
  const leftDoorRef = useRef<HTMLDivElement>(null);
  const rightDoorRef = useRef<HTMLDivElement>(null);
  const leftShadowRef = useRef<HTMLDivElement>(null);
  const rightShadowRef = useRef<HTMLDivElement>(null);
  const seamGlowRef = useRef<HTMLDivElement>(null);
  const starburstRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const raysRef = useRef<HTMLDivElement>(null);
  const bloomRef = useRef<HTMLDivElement>(null);
  const sheenRef = useRef<HTMLDivElement>(null);

  const [opening, setOpening] = useState(false);
  const reduced = useReducedMotion();

  // Framer Motion 3D multi-plane idle pointer parallax
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 90, damping: 24 });
  const springY = useSpring(pointerY, { stiffness: 90, damping: 24 });

  const bgShiftX = useTransform(springX, [-1, 1], [-6, 6]);
  const bgShiftY = useTransform(springY, [-1, 1], [-4, 4]);
  const midShiftX = useTransform(springX, [-1, 1], [-2, 2]);
  const midShiftY = useTransform(springY, [-1, 1], [-1.5, 1.5]);
  const fgShiftX = useTransform(springX, [-1, 1], [7, -7]);
  const fgShiftY = useTransform(springY, [-1, 1], [5, -5]);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || opening || e.pointerType !== "mouse") return;
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    pointerX.set(nx);
    pointerY.set(ny);
  };

  // Subtle ambient light sheen across the ivory doorway
  useGSAP(
    () => {
      ensureGsapRegistered();
      if (reduced) return;

      if (sheenRef.current) {
        gsap.fromTo(
          sheenRef.current,
          { xPercent: -120, opacity: 0 },
          {
            xPercent: 160,
            opacity: 0.28,
            duration: 3.1,
            repeat: -1,
            repeatDelay: 4.5,
            ease: EASE.power4InOut,
          }
        );
      }
    },
    { scope: rootRef }
  );

  const handleOpen = () => {
    if (opening) return;
    setOpening(true);
    pointerX.set(0);
    pointerY.set(0);
    onStartOpen();
    if (config.features.music.enabled) {
      playIntroChime();
    }

    if (reduced) {
      gsap.to(rootRef.current, {
        opacity: 0,
        duration: 0.55,
        onComplete,
      });
      return;
    }

    const tl = gsap.timeline({
      defaults: { force3D: true },
      onComplete,
    });

    // 1. Warm sunlight illuminates center seam immediately on click
    tl.to(
      starburstRef.current,
      {
        opacity: 0.9,
        scale: 2.2,
        duration: 0.5,
        ease: "power2.out",
      },
      0.0
    )
      .to(
        seamGlowRef.current,
        {
          opacity: 0.95,
          scaleX: 3.2,
          duration: 0.55,
          ease: "power2.out",
        },
        0.02
      )
      // 2. Doors respond IMMEDIATELY on click (power2.out starts moving on frame 1) & swing smoothly INWARD
      .to(
        leftDoorRef.current,
        {
          rotateY: 82,
          duration: 1.45,
          ease: "power2.out",
        },
        0.04
      )
      .to(
        rightDoorRef.current,
        {
          rotateY: -82,
          duration: 1.45,
          ease: "power2.out",
        },
        0.04
      )
      .to(
        [leftShadowRef.current, rightShadowRef.current],
        {
          opacity: 0.3,
          duration: 1.1,
          ease: "power2.out",
        },
        0.1
      )
      .to(
        starburstRef.current,
        {
          opacity: 0,
          scale: 3.0,
          duration: 0.55,
          ease: "power2.out",
        },
        0.4
      )
      // 3. Subtle warm sunlight blooms without washing out the mosque courtyard details
      .to(
        glowRef.current,
        {
          opacity: 0.45,
          scale: 1.25,
          duration: 1.35,
          ease: "power2.out",
        },
        0.24
      )
      .to(
        raysRef.current,
        {
          opacity: 0.42,
          scale: 1.2,
          duration: 1.35,
          ease: "power2.out",
        },
        0.28
      )
      // 4. Multi-plane 3D camera fly-through anchored directly into the arched doorway opening
      .to(
        surroundRef.current,
        {
          scale: 3.15,
          duration: 1.85,
          ease: "power2.inOut",
        },
        0.26
      )
      .to(
        doorsStageRef.current,
        {
          scale: 3.15,
          duration: 1.85,
          ease: "power2.inOut",
        },
        0.26
      )
      .to(
        courtyardRef.current,
        {
          scale: 1.32,
          duration: 1.9,
          ease: "power2.out",
        },
        0.26
      )
      // 5. Doors & floral arch sweep smoothly past lens while sunlit ivory wash hands off to Hero
      .to(
        doorsStageRef.current,
        {
          opacity: 0,
          duration: 0.5,
          ease: "power2.inOut",
        },
        1.22
      )
      .to(
        surroundRef.current,
        {
          opacity: 0,
          duration: 0.65,
          ease: "power2.out",
        },
        1.42
      )
      .to(
        bloomRef.current,
        {
          opacity: 0.92,
          duration: 0.6,
          ease: "sine.inOut",
        },
        1.62
      );
  };

  const monogramParts = config.couple.monogram.split("&").map((s) => s.trim());
  const leftInitial = monogramParts[0] || "R";
  const rightInitial = monogramParts[1] || "H";

  const inlaidBrassStyle: React.CSSProperties = {
    backgroundImage:
      "linear-gradient(172deg, #A27F40 0%, #C2A05B 26%, #82612A 58%, #593E17 88%, #8F6C31 100%)",
    WebkitBackgroundClip: "text",
    backgroundClip: "text",
    color: "transparent",
    WebkitTextFillColor: "transparent",
    filter:
      "drop-shadow(0 0.75px 0 rgba(255,246,225,0.4)) drop-shadow(0 -0.6px 0.3px rgba(44,29,11,0.62))",
  };

  // Full double-door coordinate layer (w-[200%] inside each half-leaf) so R sits cleanly in the left panel,
  // & centers flush on the 50% door seam, and H sits cleanly in the right panel — parting seamlessly when opened.
  const doorMonogramOverlay = (
    <div
      aria-hidden="true"
      className="relative w-full h-full select-none pointer-events-none opacity-90"
    >
      <span
        className="absolute left-[25.8%] top-[43.4%] -translate-x-1/2 -translate-y-1/2 font-serif font-semibold leading-none"
        style={{
          ...inlaidBrassStyle,
          fontSize: "clamp(1.2rem, 2.65dvh, 1.55rem)",
        }}
      >
        {leftInitial}
      </span>
      <span
        className="absolute left-1/2 top-[43.7%] -translate-x-1/2 -translate-y-1/2 font-serif italic font-normal leading-none opacity-85"
        style={{
          ...inlaidBrassStyle,
          fontSize: "clamp(0.92rem, 2.05dvh, 1.2rem)",
        }}
      >
        &amp;
      </span>
      <span
        className="absolute left-[74.2%] top-[43.4%] -translate-x-1/2 -translate-y-1/2 font-serif font-semibold leading-none"
        style={{
          ...inlaidBrassStyle,
          fontSize: "clamp(1.2rem, 2.65dvh, 1.55rem)",
        }}
      >
        {rightInitial}
      </span>
    </div>
  );

  return (
    <div
      ref={rootRef}
      role="button"
      tabIndex={0}
      aria-label={`${config.copy.introPrompt}. ${config.couple.groom.fullName} and ${config.couple.bride.fullName}`}
      onClick={handleOpen}
      onPointerMove={handlePointerMove}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleOpen();
        }
      }}
      className="relative w-full h-[100dvh] flex items-center justify-center overflow-hidden cursor-pointer select-none focus:outline-none"
      style={{
        background:
          "radial-gradient(circle at 50% 45%, #FCF9F4 0%, var(--bg) 52%, var(--bg-2) 100%)",
      }}
    >
      {/* Desktop serene sunlit limestone architectural sanctuary surround (non-repeating wings aligned to marble steps) */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden sm:block absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 68% 90% at 50% 42%, #FAF5EC 0%, #EFE5D5 55%, #DFD1BC 100%)",
        }}
      >
        {/* Subtle floor horizon strip aligned with the palace threshold step (74.7% down) */}
        <div
          className="absolute inset-x-0 bottom-0 h-[25.3%]"
          style={{
            background:
              "linear-gradient(180deg, rgba(212,196,170,0.52) 0%, #ECE1CF 14%, #F4ECDD 64%, #E3D5BF 100%)",
            borderTop: "1px solid rgba(179,147,91,0.22)",
          }}
        />
      </div>

      {/* Unified Photorealistic 1364x2048 (2:3) Mughal Floral Palace Portal Stage (zero distortion on tall phones & wide desktops) */}
      <div
        className="relative h-full shrink-0 aspect-[1364/2048] max-h-[100dvh] overflow-hidden sm:border-x sm:border-[#B3935B]/35 sm:shadow-[0_0_90px_rgba(62,50,35,0.22)]"
      >
        {/* LAYER 1: Luminous Ivory Floral Sanctuary Behind the Doors (Background Z-Plane) */}
        <motion.div
          style={reduced ? undefined : { x: bgShiftX, y: bgShiftY }}
          className="absolute inset-0 z-0"
        >
          <div
            ref={courtyardRef}
            className="relative w-full h-full will-change-transform origin-[50%_54%]"
          >
            <Image
              src={config.images.introCourtyard}
              alt="Sunlit ivory and white floral sanctuary beyond the arched doors"
              fill
              priority
              unoptimized
              placeholder="blur"
              blurDataURL={IMAGE_BLURS.introCourtyard}
              className="object-cover"
            />
            <div
              ref={glowRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-15 will-change-transform"
              style={{
                background:
                  "radial-gradient(circle at 50% 42%, rgba(255,255,255,0.75) 0%, rgba(250,245,235,0.3) 38%, transparent 70%)",
              }}
            />
            <div
              ref={raysRef}
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-[145%] h-[85%] opacity-0 blur-xl will-change-transform"
              style={{
                background:
                  "conic-gradient(from 165deg at 50% 10%, transparent 0deg, rgba(255,255,255,0.65) 18deg, transparent 36deg, rgba(234,222,197,0.45) 52deg, transparent 70deg)",
              }}
            />
          </div>
        </motion.div>

        {/* LAYER 2: Carved Ivory 3D Double Doors Aligned Inside the Archway (Midground Z-Plane) */}
        <motion.div
          style={reduced ? undefined : { x: midShiftX, y: midShiftY }}
          className="absolute inset-0 z-10"
        >
          <div
            ref={doorsStageRef}
            className="relative w-full h-full will-change-transform origin-[50%_56.7%]"
          >
            <div
              className="absolute flex"
              style={{
                left: "36.9501%",
                top: "38.6719%",
                width: "26.0997%",
                height: "36.0352%",
                perspective: "1600px",
                transformStyle: "preserve-3d",
              }}
            >
              {/* LEFT IVORY DOOR LEAF (Swings INWARD: rotateY +80deg) */}
              <div
                ref={leftDoorRef}
                className="relative z-20 w-1/2 h-full origin-left overflow-hidden will-change-transform"
                style={{
                  transformStyle: "preserve-3d",
                  boxShadow: "inset -3px 0 12px rgba(128,101,59,0.18)",
                }}
              >
                <Image
                  src={config.images.doorLeft}
                  alt=""
                  fill
                  priority
                  unoptimized
                  className="object-fill"
                />
                <div className="pointer-events-none absolute inset-y-0 left-0 w-[200%] z-30">
                  {doorMonogramOverlay}
                </div>
                <div
                  ref={leftShadowRef}
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#3E3223]/35 via-[#3E3223]/15 to-transparent opacity-0 z-30"
                />
              </div>

              {/* RIGHT IVORY DOOR LEAF (Swings INWARD: rotateY -80deg) */}
              <div
                ref={rightDoorRef}
                className="relative z-20 w-1/2 h-full origin-right overflow-hidden will-change-transform"
                style={{
                  transformStyle: "preserve-3d",
                  boxShadow: "inset 3px 0 12px rgba(128,101,59,0.18)",
                }}
              >
                <Image
                  src={config.images.doorRight}
                  alt=""
                  fill
                  priority
                  unoptimized
                  className="object-fill"
                />
                <div className="pointer-events-none absolute inset-y-0 -left-full w-[200%] z-30">
                  {doorMonogramOverlay}
                </div>
                <div
                  ref={rightShadowRef}
                  className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#3E3223]/35 via-[#3E3223]/15 to-transparent opacity-0 z-30"
                />
              </div>

              {/* Soft floor contact shadow where doors meet marble */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 inset-x-0 h-2.5 bg-gradient-to-t from-[#3E3223]/22 to-transparent z-30"
              />

              {/* Subtle warm glow behind doors/seam that ignites on click (z-10 behind z-20 doors!) */}
              <motion.div
                ref={starburstRef}
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 top-[41%] -translate-x-1/2 -translate-y-1/2 w-28 h-28 rounded-full opacity-0 z-10"
                style={{
                  background:
                    "radial-gradient(circle, rgba(255,252,240,0.95) 0%, rgba(234,222,197,0.45) 40%, transparent 72%)",
                }}
              />

              {/* Sunlit vertical seam glow when unlatching */}
              <div
                ref={seamGlowRef}
                aria-hidden="true"
                className="pointer-events-none absolute top-[6%] bottom-[2%] left-1/2 -translate-x-1/2 w-3 z-20 opacity-0 blur-[5px]"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 5%, #FFFFFF 45%, #F7EFDF 65%, transparent 95%)",
                }}
              />
            </div>
          </div>
        </motion.div>

        {/* LAYER 3: Unified HD Photorealistic Scalloped Ivory Arch & Bulky White Floral Pillars (Foreground Z-Plane) */}
        <motion.div
          style={reduced ? undefined : { x: fgShiftX, y: fgShiftY }}
          className="pointer-events-none absolute inset-0 z-20"
        >
          <div
            ref={surroundRef}
            className="relative w-full h-full will-change-transform origin-[50%_56.7%]"
          >
            <Image
              src={config.images.doorwaySurround}
              alt="Ornate ivory Mughal archway framed with lush white roses, peonies, and hydrangeas"
              fill
              priority
              unoptimized
              className="object-fill"
            />
            <div
              ref={sheenRef}
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-12 gold-sheen-band opacity-0"
            />
          </div>
        </motion.div>

        {/* Warm Ambient Gold Motes */}
        <GoldDust density="low" className="z-30" />
      </div>

      {/* Full-viewport luminous ivory bloom covering portal + desktop wings for seamless Hero handoff */}
      <div
        ref={bloomRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-40 opacity-0"
        style={{ backgroundColor: "var(--bg)" }}
      />
    </div>
  );
}
