"use client";

import React, { useRef } from "react";
import type { InviteConfig } from "@/config/invite";
import {
  ensureGsapRegistered,
  gsap,
  useGSAP,
  prefersReducedMotion,
} from "@/lib/animations/gsap";
import { RevealText } from "@/components/motion/RevealText";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { PerspectiveCard } from "@/components/motion/PerspectiveCard";
import { buildGoogleCalendarUrl } from "@/lib/calendar";

export function Venue({ config }: { config: InviteConfig }) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const rippleRef = useRef<HTMLDivElement>(null);

  const event = config.events[0];

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!sectionRef.current || prefersReducedMotion()) return;

      if (pinRef.current) {
        gsap.fromTo(
          pinRef.current,
          { y: -38, opacity: 0, scale: 0.7 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 1.05,
            ease: "bounce.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              once: true,
            },
          }
        );
      }

      if (rippleRef.current) {
        gsap.fromTo(
          rippleRef.current,
          { scale: 0.4, opacity: 0.85 },
          {
            scale: 2.4,
            opacity: 0,
            duration: 1.8,
            repeat: -1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 85%",
              toggleActions: "play pause resume pause",
            },
          }
        );
      }
    },
    { scope: sectionRef }
  );

  if (!event) return null;

  const calendarUrl = buildGoogleCalendarUrl(event, config);

  return (
    <section ref={sectionRef} className="relative py-16 px-4 sm:px-8">
      <div className="max-w-[440px] sm:max-w-[600px] lg:max-w-[780px] mx-auto">
        <div className="text-center mb-8">
          <RevealText
            as="p"
            split="lines"
            className="text-[10px] uppercase tracking-[0.32em] text-[var(--gold-dark)] font-bold mb-2"
          >
            {config.copy.venueEyebrow}
          </RevealText>
          <RevealText
            as="h2"
            split="words"
            className="font-serif text-[clamp(1.75rem,6vw,2.15rem)] font-bold text-[var(--ink)]"
          >
            {config.copy.venueHeading}
          </RevealText>
        </div>

        {/* Stylised Illustrated Map Card with 3D Perspective */}
        <PerspectiveCard
          tiltStrength={2.2}
          className="relative rounded-2xl border border-[var(--gold)]/55 overflow-hidden shadow-[0_18px_48px_-16px_rgba(61,52,38,0.18)]"
          style={{ backgroundColor: "var(--surface)" }}
        >
        <div className="flex flex-col lg:flex-row">
          {/* Illustrated Cartographic Lattice Header */}
          <div
            className="relative h-44 sm:h-52 lg:h-auto lg:min-h-[300px] lg:w-1/2 overflow-hidden border-b lg:border-b-0 lg:border-r border-[var(--gold)]/30 flex items-center justify-center"
            style={{
              background:
                "radial-gradient(circle at 50% 50%, color-mix(in srgb, var(--gold-light) 22%, var(--bg)) 0%, var(--bg-2) 100%)",
            }}
          >
            <svg
              viewBox="0 0 400 180"
              className="absolute inset-0 w-full h-full opacity-45"
              aria-hidden="true"
            >
              <path
                d="M0 40 Q120 65 200 45 T400 55 M0 120 Q150 95 260 130 T400 110 M90 0 L125 180 M280 0 L245 180"
                stroke="var(--gold)"
                strokeWidth="0.9"
                fill="none"
                strokeDasharray="4 4"
              />
              <circle
                cx="200"
                cy="90"
                r="52"
                stroke="var(--gold)"
                strokeWidth="0.7"
                fill="none"
              />
              <circle
                cx="200"
                cy="90"
                r="82"
                stroke="var(--gold)"
                strokeWidth="0.5"
                strokeOpacity="0.55"
                fill="none"
              />
            </svg>

            {/* Dropping Gold Location Pin + Ripple */}
            <div className="relative flex items-center justify-center">
              <div
                ref={rippleRef}
                aria-hidden="true"
                className="absolute w-10 h-10 rounded-full border border-[var(--gold)]"
              />
              <div ref={pinRef} className="relative z-10">
                <svg
                  width="38"
                  height="48"
                  viewBox="0 0 38 48"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M19 2 C9.6 2 2 9.6 2 19 C2 31.2 19 46 19 46 C19 46 36 31.2 36 19 C36 9.6 28.4 2 19 2 Z"
                    fill="var(--gold)"
                    stroke="var(--gold-dark)"
                    strokeWidth="1.5"
                  />
                  <circle cx="19" cy="18" r="6" fill="var(--surface)" />
                </svg>
              </div>
            </div>
          </div>

          {/* Venue Details & Action Buttons */}
          <div className="relative z-10 p-6 sm:p-8 pb-8 sm:pb-10 lg:w-1/2 flex flex-col justify-center text-center">
            <h3 className="font-serif text-2xl font-bold text-[var(--ink)]">
              {event.venue.name}
            </h3>
            {event.venue.address && (
              <p className="text-[14px] text-[var(--ink)] italic font-bold mt-1">
                {event.venue.address}
              </p>
            )}
            <p className="text-[12px] uppercase tracking-[0.22em] text-[var(--gold-dark)] mt-2.5 font-bold">
              {event.displayDate} · {event.displayTime}
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <MagneticButton
                href={event.venue.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                fullWidth
                className="py-3.5 px-6 rounded-full text-[12px] uppercase tracking-[0.24em] font-bold"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M12 21s-6-5.686-6-10a6 6 0 1 1 12 0c0 4.314-6 10-6 10Z" />
                  <circle cx="12" cy="11" r="2" />
                </svg>
                {config.copy.directionsLabel}
              </MagneticButton>

              <MagneticButton
                href={calendarUrl}
                target="_blank"
                rel="noopener noreferrer"
                variant="outline"
                fullWidth
                className="py-3 px-6 rounded-full text-[11.5px] uppercase tracking-[0.22em] font-bold"
              >
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  aria-hidden="true"
                >
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path d="M16 2v4M8 2v4M3 10h18" />
                </svg>
                {config.copy.addToCalendarLabel}
              </MagneticButton>
            </div>
          </div>
        </div>
        </PerspectiveCard>
      </div>
    </section>
  );
}
