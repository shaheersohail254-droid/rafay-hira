"use client";

import React from "react";
import type { InviteConfig } from "@/config/invite";
import { DrawSVG } from "@/components/motion/DrawSVG";
import { RevealText } from "@/components/motion/RevealText";
import { CinematicReveal } from "@/components/motion/CinematicReveal";
import { MughalArch } from "@/components/ornaments/Arch";
import { Divider } from "@/components/ornaments/Divider";

export function Ayah({ config }: { config: InviteConfig }) {
  return (
    <section className="relative py-16 sm:py-20 px-4 sm:px-8 overflow-hidden">
      <CinematicReveal className="relative max-w-[440px] sm:max-w-[520px] lg:max-w-[600px] mx-auto px-12 sm:px-20 lg:px-24 pt-24 sm:pt-28 pb-12 sm:pb-16 flex flex-col items-center text-center">
        {/* Soft Sunlit Sanctuary Alcove Glow behind Arch */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-6 rounded-t-[200px] opacity-60"
          style={{
            background:
              "radial-gradient(circle at 50% 34%, rgba(255,255,255,0.85) 0%, rgba(239,230,216,0.28) 58%, transparent 82%)",
          }}
        />
        {/* Drawable Mughal Arch Frame */}
        <DrawSVG
          duration={1.55}
          stagger={0.1}
          className="pointer-events-none absolute inset-0"
        >
          <MughalArch className="w-full h-full" idPrefix="ayah-arch" />
        </DrawSVG>

        <div className="relative z-10 w-full flex flex-col items-center">
          <RevealText
            as="p"
            split="lines"
            className="text-[9.5px] sm:text-[10px] uppercase tracking-[0.28em] sm:tracking-[0.32em] text-[var(--gold-dark)] font-bold mb-4"
          >
            {config.copy.ayahEyebrow}
          </RevealText>

          {/* Arabic Ayah — word by word reveal, strict RTL */}
          <RevealText
            as="p"
            split="words"
            stagger={0.055}
            duration={1.0}
            lang="ar"
            dir="rtl"
            className="arabic-script text-[15px] min-[375px]:text-[16px] sm:text-[18.5px] lg:text-[20px] text-[var(--ink)] max-w-[235px] min-[375px]:max-w-[255px] sm:max-w-[330px] lg:max-w-[380px] mb-5"
          >
            {config.islamic.ayah.arabic}
          </RevealText>

          <DrawSVG duration={1.1} className="mb-5">
            <Divider variant="crescent" idPrefix="ayah-div" />
          </DrawSVG>

          {/* English Translation — line by line reveal */}
          <RevealText
            as="p"
            split="lines"
            stagger={0.1}
            blur
            className="text-[16px] sm:text-[17px] italic font-bold leading-relaxed text-[var(--ink)] max-w-[300px] sm:max-w-[360px] lg:max-w-[400px]"
          >
            &ldquo;{config.islamic.ayah.translation}&rdquo;
          </RevealText>

          {config.features.urdu && config.islamic.ayah.urdu && (
            <RevealText
              as="p"
              split="words"
              lang="ur"
              dir="rtl"
              className="urdu-script text-[15px] font-bold text-[var(--ink)] mt-4 max-w-[300px]"
            >
              {config.islamic.ayah.urdu}
            </RevealText>
          )}

          <RevealText
            as="p"
            split="lines"
            delay={0.15}
            className="mt-5 text-[11px] uppercase tracking-[0.26em] text-[var(--gold-dark)] font-bold"
          >
            {config.islamic.ayah.reference}
          </RevealText>
        </div>
      </CinematicReveal>
    </section>
  );
}
