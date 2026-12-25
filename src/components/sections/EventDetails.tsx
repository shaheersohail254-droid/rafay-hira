"use client";

import React, { useRef } from "react";
import type { InviteConfig, InviteEvent } from "@/config/invite";
import {
  ensureGsapRegistered,
  gsap,
  useGSAP,
  EASE,
  prefersReducedMotion,
} from "@/lib/animations/gsap";
import { RevealText } from "@/components/motion/RevealText";
import { GoldShimmer } from "@/components/motion/GoldShimmer";
import { PerspectiveCard } from "@/components/motion/PerspectiveCard";

function parseCalendarDisplay(event: InviteEvent) {
  const d = new Date(event.date);
  const weekday = new Intl.DateTimeFormat("en-US", {
    weekday: "long",
    timeZone: "Asia/Karachi",
  }).format(d);
  const day = Number(
    new Intl.DateTimeFormat("en-US", {
      day: "numeric",
      timeZone: "Asia/Karachi",
    }).format(d)
  );
  // Display month only (year 2027 omitted per client preference)
  const monthOnly = new Intl.DateTimeFormat("en-US", {
    month: "long",
    timeZone: "Asia/Karachi",
  }).format(d);
  return { weekday, day, monthOnly };
}

function EventCard({
  event,
  index,
}: {
  event: InviteEvent;
  index: number;
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const dayNumRef = useRef<HTMLSpanElement>(null);
  const cal = parseCalendarDisplay(event);

  useGSAP(
    () => {
      ensureGsapRegistered();
      const card = cardRef.current;
      const dayEl = dayNumRef.current;
      if (!card || !dayEl) return;

      if (prefersReducedMotion()) {
        dayEl.textContent = String(cal.day).padStart(2, "0");
        return;
      }

      const counter = { val: 1 };
      gsap.to(counter, {
        val: cal.day,
        duration: 1.25,
        delay: index * 0.1,
        ease: EASE.expoOut,
        scrollTrigger: {
          trigger: card,
          start: "top 88%",
          once: true,
        },
        onUpdate: () => {
          dayEl.textContent = String(Math.round(counter.val)).padStart(2, "0");
        },
      });
    },
    { scope: cardRef, dependencies: [cal.day, index] }
  );

  return (
    <div ref={cardRef} className="relative">
      <PerspectiveCard tiltStrength={2.5} className="rounded-t-[170px] lg:rounded-t-[220px] rounded-b-2xl">
        <GoldShimmer className="rounded-t-[170px] lg:rounded-t-[220px] rounded-b-2xl">
        <div
          className="relative rounded-t-[170px] lg:rounded-t-[220px] rounded-b-2xl border border-[var(--gold)]/55 px-6 sm:px-8 pt-14 lg:pt-16 pb-10 lg:pb-12 text-center shadow-[0_18px_48px_-16px_rgba(61,52,38,0.18)] overflow-hidden"
          style={{
            background:
              "radial-gradient(circle at 50% 18%, color-mix(in srgb, var(--gold-light) 22%, transparent), transparent 62%), var(--surface)",
          }}
        >
          {/* Inner hairline border */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-2.5 rounded-t-[162px] lg:rounded-t-[212px] rounded-b-xl border border-[var(--gold)]/30"
          />

          <div className="relative z-10">
            <p className="text-[10px] uppercase tracking-[0.3em] text-[var(--gold-dark)] font-bold mb-2">
              Insha&rsquo;Allah
            </p>

            <h3 className="font-script text-[clamp(2rem,8vw,2.5rem)] gold-foil-text mb-6">
              {event.name}
            </h3>

          {/* Elegant Calendar Block (Day + Number + Month, without year) */}
          <div className="my-5 py-4 border-y border-[var(--gold)]/25 flex flex-col items-center">
            <span className="text-[11px] uppercase tracking-[0.32em] text-[var(--ink)] font-bold">
              {cal.weekday}
            </span>
            <span
              ref={dayNumRef}
              className="font-serif text-[clamp(3rem,12vw,3.75rem)] leading-none font-bold gold-foil-static my-1.5 tabular-nums"
            >
              {String(cal.day).padStart(2, "0")}
            </span>
            <span className="text-[13px] uppercase tracking-[0.28em] text-[var(--ink)] font-bold">
              {cal.monthOnly}
            </span>
          </div>

          {/* Time & Venue Info */}
          <div className="space-y-4 text-[15px] mt-5">
            <div className="flex flex-col items-center gap-0.5">
              <span className="text-[10px] uppercase tracking-[0.26em] text-[var(--gold-dark)] font-bold">
                Time
              </span>
              <span className="text-[var(--ink)] font-bold">
                {event.displayTime}
              </span>
            </div>

            <div className="flex flex-col items-center gap-0.5">
              <span className="text-[10px] uppercase tracking-[0.26em] text-[var(--gold-dark)] font-bold">
                Venue
              </span>
              <span className="text-[var(--ink)] font-bold text-[17px]">
                {event.venue.name}
              </span>
              {event.venue.address && (
                <span className="text-[13.5px] font-bold text-[var(--muted)] italic">
                  {event.venue.address}
                </span>
              )}
            </div>
          </div>
          </div>
        </div>
        </GoldShimmer>
      </PerspectiveCard>
    </div>
  );
}

export function EventDetails({ config }: { config: InviteConfig }) {
  return (
    <section className="relative py-16 px-4 sm:px-8">
      <div className="max-w-[440px] sm:max-w-[600px] lg:max-w-[780px] mx-auto">
        <div className="text-center mb-9">
          <RevealText
            as="p"
            split="lines"
            className="text-[10px] uppercase tracking-[0.32em] text-[var(--gold-dark)] font-bold mb-2"
          >
            {config.copy.eventsEyebrow}
          </RevealText>
          <RevealText
            as="h2"
            split="words"
            className="font-serif text-[clamp(1.75rem,6vw,2.15rem)] font-bold text-[var(--ink)]"
          >
            {config.copy.eventsHeading}
          </RevealText>
        </div>

        <div className="space-y-8">
          {config.events.map((event, idx) => (
            <EventCard key={event.id} event={event} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}
