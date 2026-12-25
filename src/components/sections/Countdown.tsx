"use client";

import React, { useRef, useSyncExternalStore } from "react";
import type { InviteConfig } from "@/config/invite";
import {
  ensureGsapRegistered,
  gsap,
  useGSAP,
  EASE,
  prefersReducedMotion,
} from "@/lib/animations/gsap";
import { FlipDigit } from "@/components/motion/FlipDigit";
import { RevealText } from "@/components/motion/RevealText";
import { PerspectiveCard } from "@/components/motion/PerspectiveCard";
import { Stars } from "@/components/effects/Stars";
import { Crescent } from "@/components/ornaments/Crescent";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  completed: boolean;
}

function calcTimeLeft(targetIso: string, nowMs: number): TimeLeft {
  const diff = new Date(targetIso).getTime() - nowMs;
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, completed: false };
}

function subscribeSeconds(callback: () => void) {
  const id = setInterval(callback, 1000);
  return () => clearInterval(id);
}

const getNowSecond = () => Math.floor(Date.now() / 1000);
const getServerSnapshot = () => null;

export function Countdown({ config }: { config: InviteConfig }) {
  const sectionRef = useRef<HTMLElement>(null);
  const moonRef = useRef<HTMLDivElement>(null);
  const tilesRef = useRef<HTMLDivElement>(null);

  const targetIso = config.events[0]?.date ?? "2027-03-15T15:00:00+05:00";
  const nowSec = useSyncExternalStore(
    subscribeSeconds,
    getNowSecond,
    getServerSnapshot
  );
  const timeLeft =
    nowSec === null ? null : calcTimeLeft(targetIso, nowSec * 1000);

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!sectionRef.current || prefersReducedMotion()) return;

      // Drifting crescent moon across the night sky on scroll
      if (moonRef.current) {
        gsap.fromTo(
          moonRef.current,
          { x: -18, y: 12, rotate: -8 },
          {
            x: 24,
            y: -14,
            rotate: 6,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }

      if (tilesRef.current) {
        gsap.fromTo(
          tilesRef.current.children,
          { y: 14, scale: 0.96 },
          {
            y: 0,
            scale: 1,
            duration: 0.85,
            stagger: 0.08,
            ease: EASE.expoOut,
            scrollTrigger: {
              trigger: tilesRef.current,
              start: "top 92%",
              once: true,
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  if (!config.features.countdown) return null;

  return (
    <section ref={sectionRef} className="relative py-12 px-4 sm:px-8">
      <div className="max-w-[440px] sm:max-w-[600px] lg:max-w-[780px] mx-auto">
        <PerspectiveCard
          tiltStrength={1.6}
          sheen={false}
          className="relative overflow-hidden rounded-3xl border border-[#C5A467]/60 shadow-[0_28px_72px_rgba(12,8,16,0.38)]"
          style={{
            background:
              "radial-gradient(ellipse 80% 55% at 50% 0%, rgba(226,198,141,0.12) 0%, transparent 65%), linear-gradient(180deg, var(--night-bg-2) 0%, var(--night-bg) 56%, color-mix(in srgb, var(--night-bg) 82%, #000 18%) 100%)",
            color: "var(--night-ink)",
          }}
        >
          {/* Twinkling golden starfield across the velvet plum night sky */}
          <Stars className="opacity-90" />

          {/* Architectural inner champagne-gold frame & delicate corner stars */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 sm:inset-4 rounded-[18px] border border-[#E6CA8E]/32"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[18px] left-[18px] sm:top-6 sm:left-6 text-[10px] text-[#E4C98E]/75 select-none"
          >
            ✦
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-[18px] right-[18px] sm:top-6 sm:right-6 text-[10px] text-[#E4C98E]/75 select-none"
          >
            ✦
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[18px] left-[18px] sm:bottom-6 sm:left-6 text-[10px] text-[#E4C98E]/75 select-none"
          >
            ✦
          </span>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute bottom-[18px] right-[18px] sm:bottom-6 sm:right-6 text-[10px] text-[#E4C98E]/75 select-none"
          >
            ✦
          </span>

          {/* Warm muted zenith glow directly behind the crescent moon */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[360px] h-[220px] rounded-full blur-3xl opacity-80"
            style={{
              background:
                "radial-gradient(circle, rgba(226,196,138,0.22) 0%, rgba(168,136,80,0.08) 48%, transparent 72%)",
            }}
          />

          <div className="relative z-10 py-14 sm:py-16 px-6 sm:px-10 max-w-[660px] mx-auto text-center">
            {/* Drifting Luminous Crescent Moon */}
            <div
              ref={moonRef}
              className="relative z-10 flex justify-center mb-4 will-change-transform drop-shadow-[0_0_14px_rgba(235,206,142,0.4)]"
            >
              <Crescent variant="night" className="w-11 h-11" />
            </div>

            <div className="flex items-center justify-center gap-3 mb-2">
              <span
                aria-hidden="true"
                className="h-px w-6 sm:w-10 bg-gradient-to-r from-transparent to-[#DFC286]/70"
              />
              <RevealText
                as="p"
                split="lines"
                className="text-[10.5px] uppercase tracking-[0.32em] text-[#E4C98E] font-bold"
              >
                {config.copy.countdownEyebrow}
              </RevealText>
              <span
                aria-hidden="true"
                className="h-px w-6 sm:w-10 bg-gradient-to-l from-transparent to-[#DFC286]/70"
              />
            </div>

            <RevealText
              as="h2"
              split="words"
              className="font-serif text-[clamp(1.85rem,6vw,2.35rem)] font-bold tracking-tight text-[var(--night-ink)] mb-9"
            >
              {config.copy.countdownHeading}
            </RevealText>

            {timeLeft?.completed ? (
              <div
                className="py-6 px-4 rounded-2xl border border-[#C5A467]/50 backdrop-blur-sm"
                style={{
                  backgroundColor: "color-mix(in srgb, var(--night-bg-2) 85%, transparent)",
                }}
              >
                <p className="font-script text-3xl text-[#F2D99B] mb-2">
                  {config.copy.countdownCompleted}
                </p>
                <p className="text-sm font-bold text-[#E8D7B8] italic">
                  {config.copy.countdownCompletedSub}
                </p>
              </div>
            ) : (
              <div
                ref={tilesRef}
                className="flex items-center justify-center gap-2 sm:gap-5 lg:gap-6"
              >
                <FlipDigit
                  value={timeLeft?.days ?? 0}
                  label="Days"
                  pad={timeLeft && timeLeft.days >= 100 ? 3 : 2}
                />
                <FlipDigit value={timeLeft?.hours ?? 0} label="Hours" />
                <FlipDigit value={timeLeft?.minutes ?? 0} label="Mins" />
                <FlipDigit value={timeLeft?.seconds ?? 0} label="Secs" />
              </div>
            )}

            <div className="mt-8 flex items-center justify-center gap-3">
              <span
                aria-hidden="true"
                className="h-px w-8 sm:w-12 bg-gradient-to-r from-transparent to-[#DFC286]/55"
              />
              <p className="text-[11px] uppercase tracking-[0.26em] text-[#E4C98E] font-bold">
                {config.events[0]?.displayDate}
              </p>
              <span
                aria-hidden="true"
                className="h-px w-8 sm:w-12 bg-gradient-to-l from-transparent to-[#DFC286]/55"
              />
            </div>
          </div>
        </PerspectiveCard>
      </div>
    </section>
  );
}
