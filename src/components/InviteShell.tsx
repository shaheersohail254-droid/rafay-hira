"use client";

import React from "react";
import type { InviteConfig } from "@/config/invite";
import {
  InviteProviders,
  useInviteContext,
} from "@/components/providers/InviteProviders";
import { Preloader } from "@/components/ui/Preloader";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { MusicToggle } from "@/components/ui/MusicToggle";
import { IntroGate } from "@/components/intro/IntroGate";
import { ColorStudio } from "@/components/ui/ColorStudio";
import { Hero } from "@/components/sections/Hero";
import { Ayah } from "@/components/sections/Ayah";
import { EventDetails } from "@/components/sections/EventDetails";
import { Programme } from "@/components/sections/Programme";
import { Countdown } from "@/components/sections/Countdown";
import { Venue } from "@/components/sections/Venue";
import { Dua } from "@/components/sections/Dua";
import { Rsvp } from "@/components/sections/Rsvp";
import { Footer } from "@/components/sections/Footer";
import { JaaliPattern } from "@/components/ornaments/Jaali";
import { Petals } from "@/components/effects/Petals";

function InviteViewport({ config }: { config: InviteConfig }) {
  const { isOpened, isMusicPlaying, toggleMusic } = useInviteContext();

  const preloadSrcs = React.useMemo(
    () => [
      config.images.heroCouple,
      config.images.doorwaySurround,
      config.images.introCourtyard,
      config.images.doorLeft,
      config.images.doorRight,
    ],
    [config.images]
  );

  return (
    <div className="relative min-h-[100dvh] w-full overflow-x-clip">
      {/* Preloader & Intro Gate */}
      <Preloader
        monogram={config.couple.monogram}
        preloadSrcs={preloadSrcs}
      />
      <IntroGate config={config} />

      {/* Private Color Adjuster (?colors=1 only) */}
      <ColorStudio defaultPreset={config.theme.preset} />

      {/* Top Scroll Progress & Persistent Music Toggle */}
      {isOpened && <ScrollProgress />}
      {isOpened && config.features.music.enabled && (
        <MusicToggle
          isPlaying={isMusicPlaying}
          onToggle={toggleMusic}
          title={config.features.music.title}
        />
      )}

      {/* Full-Screen Responsive Invitation Sheet across Mobile, Tablet, and Desktop */}
      <main
        className="relative w-full min-h-[100dvh] overflow-x-clip"
        style={{ backgroundColor: "var(--bg)" }}
      >
        {/* Whisper-soft 8-Point Geometric Jaali Lattice with Sunlit Architectural Vignette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-25 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_96%)]"
        >
          <JaaliPattern className="w-full h-full" idPrefix="main-card-jaali" />
        </div>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[85vh] z-0 opacity-65"
          style={{
            background:
              "radial-gradient(ellipse 80% 55% at 50% 18%, color-mix(in srgb, var(--surface) 78%, transparent) 0%, color-mix(in srgb, var(--bg-2) 28%, transparent) 55%, transparent 100%)",
          }}
        />

        {/* Subtle Paper Grain Overlay (viewport-fixed to avoid full-document blend repaints) */}
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 paper-grain"
        />

        {/* Whisper-light Rose Petals Gently Drifting Behind Cards After Doors Open */}
        {isOpened && <Petals fixed density="low" className="z-[5]" />}

        {/* Delicate Perimeter Gold Frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2 sm:inset-3.5 lg:inset-5 rounded-2xl border border-[var(--gold)]/20 z-20"
        />

        <div className="relative z-10 w-full">
          <Hero config={config} />
          <Ayah config={config} />
          <EventDetails config={config} />
          {config.features.programme && <Programme config={config} />}
          {config.features.countdown && <Countdown config={config} />}
          <Venue config={config} />
          <Dua config={config} />
          <Rsvp config={config} />
          <Footer config={config} />
        </div>
      </main>
    </div>
  );
}

export function InviteShell({ config }: { config: InviteConfig }) {
  return (
    <InviteProviders
      musicEnabled={config.features.music.enabled}
      musicSrc={config.features.music.src}
    >
      <InviteViewport config={config} />
    </InviteProviders>
  );
}
