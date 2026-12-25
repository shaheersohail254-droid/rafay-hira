"use client";

import React from "react";
import type { InviteConfig } from "@/config/invite";
import { DrawSVG } from "@/components/motion/DrawSVG";
import { CinematicReveal } from "@/components/motion/CinematicReveal";
import { Monogram } from "@/components/ornaments/Monogram";
import { Divider } from "@/components/ornaments/Divider";

export function Footer({ config }: { config: InviteConfig }) {
  return (
    <footer className="relative pt-14 pb-20 px-6 text-center overflow-hidden">

      <CinematicReveal className="relative z-10 max-w-[360px] mx-auto flex flex-col items-center">
        <DrawSVG duration={1.1} className="mb-6">
          <Divider variant="crescent" idPrefix="footer-div" />
        </DrawSVG>

        <DrawSVG duration={1.2} className="mb-4">
          <Monogram
            text={config.couple.monogram}
            size={84}
            idPrefix="footer-mono"
          />
        </DrawSVG>

        {config.features.hashtag && (
          <p className="text-[13px] tracking-[0.2em] text-[var(--gold-dark)] font-bold mb-2">
            {config.features.hashtag}
          </p>
        )}

        <p className="text-[15.5px] italic font-bold text-[var(--ink)]">
          {config.copy.footerClosing}
        </p>

        <p className="mt-4 text-[11px] uppercase tracking-[0.26em] text-[var(--ink)] font-bold">
          {config.couple.groom.firstName} &amp; {config.couple.bride.firstName} ·{" "}
          {config.events[0]?.displayDate}
        </p>
      </CinematicReveal>
    </footer>
  );
}
