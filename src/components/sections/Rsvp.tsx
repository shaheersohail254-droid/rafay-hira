"use client";

import React, { useState } from "react";
import type { InviteConfig } from "@/config/invite";
import { RevealText } from "@/components/motion/RevealText";
import { DrawSVG } from "@/components/motion/DrawSVG";
import { MagneticButton } from "@/components/motion/MagneticButton";
import { PerspectiveCard } from "@/components/motion/PerspectiveCard";
import { buildWhatsAppDuaUrl } from "@/lib/whatsapp";

export function Rsvp({ config }: { config: InviteConfig }) {
  const [guestName, setGuestName] = useState("");
  const [note, setNote] = useState("");

  const waHref = buildWhatsAppDuaUrl(config.rsvp.whatsappNumber, {
    guestName,
    note,
    brideName: config.couple.bride.fullName,
    groomName: config.couple.groom.fullName,
  });

  return (
    <section className="relative py-16 px-4 sm:px-8">
      <div className="max-w-[440px] sm:max-w-[600px] lg:max-w-[780px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
        {/* Looking Forward Block */}
        <PerspectiveCard
          tiltStrength={2.0}
          className="lg:col-span-5 rounded-2xl border border-[var(--gold)]/50 p-6 sm:p-7 text-center shadow-[0_16px_42px_-16px_rgba(61,52,38,0.16)]"
          style={{ backgroundColor: "var(--surface)" }}
        >
          <RevealText
            as="p"
            split="lines"
            className="text-[11px] uppercase tracking-[0.3em] text-[var(--gold-dark)] font-bold"
          >
            {config.rsvp.lookingForwardHeading}
          </RevealText>

          <DrawSVG duration={1.1} className="w-36 mx-auto my-3">
            <svg viewBox="0 0 140 8" fill="none" className="w-full h-2">
              <path
                data-draw="true"
                d="M4 4 H136"
                stroke="var(--gold)"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
            </svg>
          </DrawSVG>

          <div className="text-[18px] sm:text-[19px] font-serif font-bold text-[var(--ink)] leading-relaxed flex flex-wrap items-center justify-center gap-x-2 gap-y-1">
            {config.lookingForward.map((name, i) => (
              <React.Fragment key={name}>
                <span className="inline-block whitespace-nowrap">{name}</span>
                {i < config.lookingForward.length - 1 && (
                  <span className="gold-foil-static italic text-2xl">
                    &amp;
                  </span>
                )}
              </React.Fragment>
            ))}
          </div>

          {/* With Best Compliments */}
          {config.rsvp.compliments.length > 0 && (
            <div className="mt-6 pt-5 border-t border-[var(--gold)]/20">
              <p className="text-[10px] uppercase tracking-[0.28em] text-[var(--gold-dark)] font-bold mb-2.5">
                {config.rsvp.complimentsHeading}
              </p>
              <div className="space-y-1.5 text-[14px] font-bold">
                {config.rsvp.compliments.map((person) => (
                  <div
                    key={person.name}
                    className="flex flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[var(--ink)]"
                  >
                    <span>{person.name}</span>
                    <span className="text-[var(--gold)]">·</span>
                    <a
                      href={`tel:${person.phone.replace(/[^+\d]/g, "")}`}
                      className="text-[var(--gold-dark)] font-bold underline underline-offset-4 decoration-[var(--gold)]/50 hover:decoration-[var(--gold-dark)] transition-colors"
                    >
                      {person.phone}
                    </a>
                  </div>
                ))}
              </div>
            </div>
          )}
        </PerspectiveCard>

        {/* Send Duas via WhatsApp Card */}
        <PerspectiveCard
          tiltStrength={2.0}
          className="lg:col-span-7 rounded-2xl border border-[var(--gold)]/55 p-6 sm:p-7 shadow-[0_18px_48px_-16px_rgba(61,52,38,0.18)]"
          style={{ backgroundColor: "var(--surface)" }}
        >
          <div className="relative z-10 text-center mb-6">
            <RevealText
              as="h2"
              split="words"
              className="font-serif text-[clamp(1.75rem,6vw,2rem)] font-bold text-[var(--ink)]"
            >
              {config.rsvp.heading}
            </RevealText>
            <p className="text-[14.5px] text-[var(--ink)] italic font-bold mt-1.5">
              {config.rsvp.subheading}
            </p>
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              window.open(waHref, "_blank", "noopener,noreferrer");
            }}
            className="relative z-10 space-y-4"
          >
            <div>
              <label
                htmlFor="rsvp-name"
                className="block text-[10px] uppercase tracking-[0.24em] text-[var(--gold-dark)] font-bold mb-1.5"
              >
                Your Name
              </label>
              <input
                id="rsvp-name"
                type="text"
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g. Tariq Mahmood & Family"
                required
                className="w-full rounded-xl border border-[var(--gold-dark)]/35 bg-[var(--bg)]/75 px-4 py-2.5 text-[15px] font-bold text-[var(--ink)] placeholder:font-semibold placeholder:text-[var(--muted)]/85 focus:outline-none focus:border-[var(--gold-dark)] transition-colors"
              />
            </div>

            <div>
              <label
                htmlFor="rsvp-note"
                className="block text-[10px] uppercase tracking-[0.24em] text-[var(--gold-dark)] font-bold mb-1.5"
              >
                Warm Wishes / Dua
              </label>
              <textarea
                id="rsvp-note"
                rows={3}
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="May Allah bless their union with love, barakah, and peace..."
                className="w-full rounded-xl border border-[var(--gold-dark)]/35 bg-[var(--bg)]/75 px-4 py-2.5 text-[15px] font-bold text-[var(--ink)] placeholder:font-semibold placeholder:text-[var(--muted)]/85 focus:outline-none focus:border-[var(--gold-dark)] transition-colors resize-none"
              />
            </div>

            <div className="pt-2 text-center">
              <MagneticButton
                type="submit"
                variant="primary"
                fullWidth
                className="py-3.5 px-6 rounded-full text-[12px] uppercase tracking-[0.24em] font-bold"
              >
                {config.rsvp.sendDuasButton}
              </MagneticButton>
            </div>
          </form>
        </PerspectiveCard>
      </div>
    </section>
  );
}
