"use client";

import React from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

interface FlipDigitProps {
  value: number;
  label: string;
  pad?: number;
}

/**
 * Split-flap inspired arched tile with tactile 3D digit flip animation.
 */
export function FlipDigit({ value, label, pad = 2 }: FlipDigitProps) {
  const formatted = String(Math.max(0, value)).padStart(pad, "0");
  const reduced = useReducedMotion();

  return (
    <div className="flex flex-col items-center gap-2.5">
      <div
        className="relative w-[58px] min-[375px]:w-[66px] sm:w-[88px] md:w-[100px] h-[72px] min-[375px]:h-[82px] sm:h-[104px] md:h-[118px] rounded-t-[34px] md:rounded-t-[48px] rounded-b-xl border border-[#C8A86B]/65 overflow-hidden shadow-[0_18px_38px_-10px_rgba(6,4,10,0.72),inset_0_1px_0_rgba(255,244,218,0.16)]"
        style={{
          background:
            "linear-gradient(180deg, color-mix(in srgb, var(--night-bg-2) 92%, #fff 8%) 0%, var(--night-bg-2) 49%, color-mix(in srgb, var(--night-bg) 92%, #000 8%) 50%, var(--night-bg) 100%)",
          perspective: "480px",
        }}
      >
        {/* Curved top glass cabochon moonlight sheen */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-1/2 rounded-t-[38px] md:rounded-t-[48px]"
          style={{
            background:
              "linear-gradient(180deg, rgba(255,248,230,0.10) 0%, rgba(255,248,230,0.02) 65%, transparent 100%)",
          }}
        />

        {/* Delicate inner champagne-gold arch frame */}
        <div
          aria-hidden="true"
          className="absolute inset-1 rounded-t-[34px] md:rounded-t-[44px] rounded-b-lg border border-[#E6CA8E]/28 pointer-events-none z-20"
        />

        {/* Split-flap middle hinge crease and brass side notches */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-1/2 h-px bg-black/45 z-20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[calc(50%+1px)] h-px bg-[#E6CA8E]/20 z-20"
        />
        <span
          aria-hidden="true"
          className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-2.5 rounded-r-sm bg-[#D8B878]/60 z-20"
        />
        <span
          aria-hidden="true"
          className="absolute right-0 top-1/2 -translate-y-1/2 w-[3px] h-2.5 rounded-l-sm bg-[#D8B878]/60 z-20"
        />

        <div className="relative w-full h-full flex items-center justify-center">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={formatted}
              initial={
                reduced ? false : { rotateX: -72, opacity: 0.25, y: -6 }
              }
              animate={{ rotateX: 0, opacity: 1, y: 0 }}
              exit={reduced ? undefined : { rotateX: 72, opacity: 0, y: 6 }}
              transition={{
                duration: reduced ? 0.01 : 0.42,
                ease: [0.22, 1, 0.36, 1],
              }}
              style={{
                transformOrigin: "50% 50%",
                backfaceVisibility: "hidden",
                backgroundImage:
                  "linear-gradient(180deg, #FDF4DE 0%, #EAD090 54%, #C29952 100%)",
                WebkitBackgroundClip: "text",
                backgroundClip: "text",
                color: "transparent",
                WebkitTextFillColor: "transparent",
              }}
              className="font-serif text-[34px] md:text-[42px] font-bold tracking-wider tabular-nums leading-none pt-1 drop-shadow-[0_2px_4px_rgba(6,4,10,0.6)]"
            >
              {formatted}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>

      <span className="text-[11px] uppercase tracking-[0.26em] text-[#E4C98E] font-bold">
        {label}
      </span>
    </div>
  );
}
