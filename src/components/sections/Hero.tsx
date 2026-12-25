"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import type { InviteConfig } from "@/config/invite";
import { IMAGE_BLURS } from "@/lib/image-blur";
import { useInviteContext } from "@/components/providers/InviteProviders";
import {
  ensureGsapRegistered,
  gsap,
  SplitText,
  useGSAP,
  EASE,
} from "@/lib/animations/gsap";
import { Divider } from "@/components/ornaments/Divider";
import { Crescent } from "@/components/ornaments/Crescent";
import { GoldDust } from "@/components/effects/GoldDust";
import { LightRays } from "@/components/effects/LightRays";

interface HeroProps {
  config: InviteConfig;
}

export function Hero({ config }: HeroProps) {
  const { isOpened } = useInviteContext();
  const reduced = useReducedMotion();

  const sectionRef = useRef<HTMLElement>(null);
  const bismillahRef = useRef<HTMLParagraphElement>(null);
  const eyebrowRef = useRef<HTMLParagraphElement>(null);
  const hostRef = useRef<HTMLDivElement>(null);
  const groomRef = useRef<HTMLHeadingElement>(null);
  const ampRef = useRef<HTMLSpanElement>(null);
  const brideRef = useRef<HTMLHeadingElement>(null);
  const dividerWrapRef = useRef<HTMLDivElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const coupleImgRef = useRef<HTMLDivElement>(null);
  const scrollCueRef = useRef<HTMLDivElement>(null);

  // Framer Motion spring-damped 3D tilt & scroll depth parallax
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 110, damping: 24 });
  const springY = useSpring(pointerY, { stiffness: 110, damping: 24 });

  const frameTiltX = useTransform(springY, [-1, 1], [3.5, -3.5]);
  const frameTiltY = useTransform(springX, [-1, 1], [-4.5, 4.5]);
  const frameOffsetX = useTransform(springX, [-1, 1], [6, -6]);
  const frameOffsetY = useTransform(springY, [-1, 1], [5, -5]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });
  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 130,
    damping: 26,
  });
  const textScrollY = useTransform(smoothScroll, [0, 1], [0, -48]);
  const frameScrollY = useTransform(smoothScroll, [0, 1], [0, -82]);
  const frameScrollScale = useTransform(smoothScroll, [0, 1], [1, 0.95]);

  useEffect(() => {
    if (reduced) return;

    const handleMouse = (e: MouseEvent) => {
      pointerX.set((e.clientX / window.innerWidth - 0.5) * 2);
      pointerY.set((e.clientY / window.innerHeight - 0.5) * 2);
    };

    const handleOrientation = (e: DeviceOrientationEvent) => {
      if (e.gamma == null || e.beta == null) return;
      pointerX.set(Math.max(-1, Math.min(1, e.gamma / 30)));
      pointerY.set(Math.max(-1, Math.min(1, (e.beta - 45) / 30)));
    };

    window.addEventListener("mousemove", handleMouse, { passive: true });
    if (
      typeof window !== "undefined" &&
      "DeviceOrientationEvent" in window &&
      typeof (DeviceOrientationEvent as unknown as { requestPermission?: () => Promise<string> })
        .requestPermission !== "function"
    ) {
      window.addEventListener("deviceorientation", handleOrientation, {
        passive: true,
      });
    }

    return () => {
      window.removeEventListener("mousemove", handleMouse);
      window.removeEventListener("deviceorientation", handleOrientation);
    };
  }, [pointerX, pointerY, reduced]);

  // Choreographed Hero reveal synchronized with doorway crossfade
  useGSAP(
    (_ctx, contextSafe) => {
      ensureGsapRegistered();
      if (!isOpened) return;

      let splitGroom: SplitText | null = null;
      let splitBride: SplitText | null = null;
      let cancelled = false;

      const run = () => {
        if (cancelled) return;
        const tl = gsap.timeline({ delay: 0.02 });

        if (reduced) {
          tl.fromTo(
            [
              bismillahRef.current,
              eyebrowRef.current,
              hostRef.current,
              groomRef.current,
              ampRef.current,
              brideRef.current,
              frameRef.current,
              scrollCueRef.current,
            ].filter(Boolean),
            { opacity: 0 },
            { opacity: 1, duration: 0.55, stagger: 0.07 }
          );
          return;
        }

        // 1. Bismillah RTL ink-writing sweep
        tl.fromTo(
          bismillahRef.current,
          { clipPath: "inset(0% 0% 0% 100%)", opacity: 0.25 },
          {
            clipPath: "inset(0% 0% 0% 0%)",
            opacity: 1,
            duration: 0.95,
            ease: EASE.expoOut,
          }
        )
          .fromTo(
            eyebrowRef.current,
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.72, ease: EASE.expoOut },
            0.12
          )
          .fromTo(
            hostRef.current,
            { y: 16, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              duration: 0.78,
              ease: EASE.expoOut,
            },
            0.2
          );

        if (groomRef.current) {
          splitGroom = SplitText.create(groomRef.current, { type: "chars,words" });
          gsap.set(splitGroom.chars, {
            opacity: 0,
            y: 14,
            rotateZ: -2.5,
          });
          tl.to(
            splitGroom.chars,
            {
              opacity: 1,
              y: 0,
              rotateZ: 0,
              duration: 0.72,
              stagger: 0.02,
              ease: EASE.expoOut,
            },
            0.32
          );
        }

        if (ampRef.current) {
          tl.fromTo(
            ampRef.current,
            { scale: 0.72, opacity: 0 },
            {
              scale: 1,
              opacity: 1,
              duration: 0.62,
              ease: EASE.expoOut,
            },
            0.56
          );
        }

        if (brideRef.current && config.couple.bride.show) {
          splitBride = SplitText.create(brideRef.current, { type: "chars,words" });
          gsap.set(splitBride.chars, {
            opacity: 0,
            y: 14,
            rotateZ: -2.5,
          });
          tl.to(
            splitBride.chars,
            {
              opacity: 1,
              y: 0,
              rotateZ: 0,
              duration: 0.72,
              stagger: 0.022,
              ease: EASE.expoOut,
            },
            0.66
          );
        }

        if (dividerWrapRef.current) {
          const paths = dividerWrapRef.current.querySelectorAll('[data-draw="true"]');
          if (paths.length) {
            gsap.set(paths, { drawSVG: "0%" });
            tl.to(
              paths,
              {
                drawSVG: "100%",
                duration: 0.9,
                stagger: 0.05,
                ease: EASE.power4InOut,
              },
              0.78
            );
          }
        }

        tl.fromTo(
          frameRef.current,
          { y: 24, opacity: 0, scale: 0.96 },
          { y: 0, opacity: 1, scale: 1, duration: 1.0, ease: EASE.expoOut },
          0.42
        ).fromTo(
          scrollCueRef.current,
          { opacity: 0, y: 12 },
          { opacity: 1, y: 0, duration: 0.7, ease: EASE.expoOut },
          1.05
        );

        if (coupleImgRef.current) {
          gsap.fromTo(
            coupleImgRef.current,
            { scale: 1.0 },
            {
              scale: 1.07,
              duration: 16,
              repeat: -1,
              yoyo: true,
              ease: EASE.sineInOut,
            }
          );
        }
      };

      const safeRun = contextSafe ? contextSafe(run) : run;

      if (
        typeof document !== "undefined" &&
        document.fonts &&
        document.fonts.status !== "loaded"
      ) {
        void document.fonts.ready.then(safeRun);
      } else {
        safeRun();
      }

      return () => {
        cancelled = true;
        splitGroom?.revert();
        splitBride?.revert();
      };
    },
    { scope: sectionRef, dependencies: [isOpened, reduced] }
  );

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] pt-7 sm:pt-12 pb-5 sm:pb-10 px-5 sm:px-8 lg:px-14 flex flex-col items-center justify-between overflow-hidden"
    >
      {/* Soft top warm light rays & gold dust */}
      <LightRays intensity="soft" />
      <GoldDust density="medium" />

      {/* Main Responsive Hero Grid: Stacked on Mobile, Full-Viewport Editorial 2-Column on Desktop */}
      <div className="relative z-10 w-full max-w-6xl mx-auto my-auto grid grid-cols-1 lg:grid-cols-12 items-center gap-4 sm:gap-6 lg:gap-10 pt-1">
        {/* Main Typography Block with Scroll Depth Layering */}
        <motion.div
          style={reduced ? undefined : { y: textScrollY }}
          className="lg:col-span-6 w-full flex flex-col items-center text-center will-change-transform"
        >
          <p
            ref={bismillahRef}
            lang="ar"
            dir="rtl"
            className="arabic-script text-[24px] sm:text-[30px] lg:text-[34px] gold-foil-text mb-2 sm:mb-4"
          >
            {config.islamic.bismillah}
          </p>

          <p
            ref={eyebrowRef}
            className="text-[11px] sm:text-[12px] uppercase tracking-[0.32em] text-[var(--gold-dark)] font-bold mb-2.5 sm:mb-4 opacity-0"
          >
            {config.copy.heroEyebrow}
          </p>

          <div
            ref={hostRef}
            className="max-w-[420px] text-[15px] sm:text-[16px] leading-relaxed text-[var(--ink)] mb-3 sm:mb-5 opacity-0"
          >
            <p className="font-bold text-[var(--ink)] tracking-wide">
              {config.families.groomParents}{" "}
              <span className="gold-foil-static italic mx-1">&amp;</span>{" "}
              {config.families.brideParents}
            </p>
            <p className="italic font-bold text-[var(--muted)] mt-1">{config.families.hostLine}</p>
          </div>

          <div className="w-full px-1 flex flex-col items-center">
            <h1
              ref={groomRef}
              className="font-script text-[clamp(2.2rem,9vw,3.1rem)] lg:text-[clamp(2.85rem,4.2vw,3.85rem)] leading-[1.18] text-[var(--ink)] px-2"
            >
              {config.couple.groom.fullName}
            </h1>

            {config.couple.bride.show && (
              <>
                <span
                  ref={ampRef}
                  className="font-script text-[1.85rem] lg:text-[2.4rem] gold-foil-text my-0.5 drop-shadow-[0_0_12px_rgba(230,205,146,0.45)] opacity-0"
                  aria-hidden="true"
                >
                  &amp;
                </span>
                <h2
                  ref={brideRef}
                  className="font-script text-[clamp(2.2rem,9vw,3.1rem)] lg:text-[clamp(2.85rem,4.2vw,3.85rem)] leading-[1.18] text-[var(--ink)] px-2"
                >
                  {config.couple.bride.fullName}
                </h2>
              </>
            )}
          </div>

          {config.features.urdu && (
            <p
              lang="ur"
              dir="rtl"
              className="urdu-script text-base font-bold text-[var(--ink)] mt-2"
            >
              {config.copy.urduWelcome}
            </p>
          )}

          <div ref={dividerWrapRef} className="mt-3 sm:mt-4 mb-1 sm:mb-2 lg:mb-4">
            <Divider variant="diamond" idPrefix="hero-div" />
          </div>
        </motion.div>

        {/* Seamless Borderless Nikkah Floral Arch Scene Blending Directly Into Invite Canvas */}
        <motion.div
          style={
            reduced
              ? undefined
              : {
                  y: frameScrollY,
                  scale: frameScrollScale,
                  x: frameOffsetX,
                  transformPerspective: 1200,
                  rotateX: frameTiltX,
                  rotateY: frameTiltY,
                }
          }
          className="lg:col-span-6 relative z-10 w-full max-w-[min(78vw,310px)] sm:max-w-[420px] lg:max-w-[min(36vw,54dvh,460px)] mx-auto will-change-transform"
        >
          <motion.div
            style={reduced ? undefined : { y: frameOffsetY }}
            ref={frameRef}
            className="opacity-0"
          >
            <div className="relative aspect-[3/4] w-full [mask-image:radial-gradient(ellipse_94%_94%_at_50%_50%,black_78%,transparent_100%)]">
              {/* Soft theme-matched sunlit aura behind the arch so edges become one with canvas */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 rounded-full blur-2xl opacity-75"
                style={{
                  background:
                    "radial-gradient(ellipse at center, color-mix(in srgb, var(--bg) 94%, transparent) 0%, color-mix(in srgb, var(--bg) 55%, transparent) 55%, transparent 80%)",
                }}
              />
              <div
                ref={coupleImgRef}
                className="relative w-full h-full will-change-transform"
              >
                <Image
                  src={config.images.heroCouple}
                  alt={`${config.couple.groom.fullName} and ${config.couple.bride.fullName} seated opposite each other across a white floral Nikkah arch`}
                  fill
                  priority
                  unoptimized
                  placeholder="blur"
                  blurDataURL={IMAGE_BLURS.heroCouple}
                  className="object-contain"
                />
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Cue */}
      <div
        ref={scrollCueRef}
        className="relative z-10 mt-3 sm:mt-5 lg:mt-4 flex flex-col items-center gap-1 opacity-0"
      >
        <Crescent className="w-5 h-5 animate-bounce" />
        <span className="text-[9.5px] uppercase tracking-[0.26em] text-[var(--gold-dark)] font-bold">
          {config.copy.scrollCue}
        </span>
        <span className="w-px h-4 sm:h-5 bg-gradient-to-b from-[var(--gold-dark)]/70 to-transparent" />
      </div>
    </section>
  );
}
