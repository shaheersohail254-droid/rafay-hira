"use client";

import React from "react";
import type { InviteConfig } from "@/config/invite";
import { RevealText } from "@/components/motion/RevealText";
import { DrawSVG } from "@/components/motion/DrawSVG";
import { CinematicReveal } from "@/components/motion/CinematicReveal";
import { Divider } from "@/components/ornaments/Divider";
import { LightRays } from "@/components/effects/LightRays";

export function Dua({ config }: { config: InviteConfig }) {
  return (
    <section className="relative py-20 px-6 overflow-hidden">
      <LightRays intensity="warm" />

      <CinematicReveal className="relative z-10 max-w-[420px] sm:max-w-[560px] lg:max-w-[680px] mx-auto text-center flex flex-col items-center">
        <RevealText
          as="p"
          split="lines"
          className="text-[10px] uppercase tracking-[0.32em] text-[var(--gold-dark)] font-bold mb-6"
        >
          {config.copy.duaEyebrow}
        </RevealText>

        {/* Sunnah Dua in Arabic — word-by-word, strict RTL */}
        <RevealText
          as="p"
          split="words"
          stagger={0.07}
          lang="ar"
          dir="rtl"
          className="arabic-script text-[25px] sm:text-[28px] text-[var(--gold-dark)] drop-shadow-[0_1px_12px_rgba(230,205,146,0.45)] mb-6 px-2"
        >
          {config.islamic.dua.arabic}
        </RevealText>

        <DrawSVG duration={1.1} className="mb-5">
          <Divider variant="diamond" idPrefix="dua-div" />
        </DrawSVG>

        <RevealText
          as="p"
          split="lines"
          blur
          className="text-[16px] sm:text-[17px] italic font-bold leading-relaxed text-[var(--ink)] max-w-[310px] sm:max-w-[460px] lg:max-w-[540px]"
        >
          &ldquo;{config.islamic.dua.translation}&rdquo;
        </RevealText>

        {config.features.urdu && config.islamic.dua.urdu && (
          <RevealText
            as="p"
            split="words"
            lang="ur"
            dir="rtl"
            className="urdu-script text-[15px] font-bold text-[var(--ink)] mt-4 max-w-[300px]"
          >
            {config.islamic.dua.urdu}
          </RevealText>
        )}
      </CinematicReveal>
    </section>
  );
}
