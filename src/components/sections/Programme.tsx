"use client";

import React, { useRef } from "react";
import { motion, useReducedMotion } from "motion/react";
import type { InviteConfig } from "@/config/invite";
import {
  ensureGsapRegistered,
  gsap,
  useGSAP,
  EASE,
  prefersReducedMotion,
} from "@/lib/animations/gsap";
import { RevealText } from "@/components/motion/RevealText";
import { CinematicReveal } from "@/components/motion/CinematicReveal";
import { ProgrammeLineIcon } from "@/components/ornaments/ProgrammeIcons";

export function Programme({ config }: { config: InviteConfig }) {
  const sectionRef = useRef<HTMLElement>(null);
  const lineRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();

  const primaryEvent = config.events[0];
  const items = primaryEvent?.programme ?? [];

  useGSAP(
    () => {
      ensureGsapRegistered();
      if (!sectionRef.current || items.length === 0) return;

      const reduced = prefersReducedMotion();
      const rowEls =
        sectionRef.current.querySelectorAll<HTMLElement>("[data-prog-row]");

      if (reduced) {
        gsap.set(lineRef.current, { scaleY: 1 });
        gsap.fromTo(
          rowEls,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.45,
            stagger: 0.08,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );
        return;
      }

      // Scrubbed vertical gold timeline line drawing downward as user scrolls
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 68%",
              end: "bottom 72%",
              scrub: 0.4,
            },
          }
        );
      }

      rowEls.forEach((row, idx) => {
        const isEven = idx % 2 === 0;
        const iconPaths = row.querySelectorAll('[data-draw="true"]');
        const content = row.querySelector("[data-prog-content]");

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: row,
            start: "top 92%",
            once: true,
          },
        });

        if (iconPaths.length) {
          gsap.set(iconPaths, { drawSVG: "0%" });
          tl.to(iconPaths, {
            drawSVG: "100%",
            duration: 0.95,
            stagger: 0.08,
            ease: EASE.power4InOut,
          });
        }

        if (content) {
          tl.fromTo(
            content,
            {
              x: isEven ? -24 : 24,
              opacity: 0,
            },
            {
              x: 0,
              opacity: 1,
              duration: 0.9,
              ease: EASE.expoOut,
            },
            "-=0.65"
          );
        }
      });
    },
    { scope: sectionRef, dependencies: [items.length] }
  );

  if (!config.features.programme || items.length === 0) return null;

  return (
    <section ref={sectionRef} className="relative py-16 px-4 sm:px-8">
      <CinematicReveal className="relative max-w-[440px] sm:max-w-[600px] lg:max-w-[780px] mx-auto">
        <div className="text-center mb-12">
          <RevealText
            as="p"
            split="lines"
            className="text-[10px] uppercase tracking-[0.32em] text-[var(--gold-dark)] font-bold mb-2"
          >
            {config.copy.programmeEyebrow}
          </RevealText>
          <RevealText
            as="h2"
            split="words"
            className="font-serif text-[clamp(1.75rem,6vw,2.15rem)] font-bold text-[var(--ink)]"
          >
            {config.copy.programmeHeading}
          </RevealText>
        </div>

        {/* Vertical Timeline */}
        <div className="relative py-2">
          {/* Background track anchored cleanly between first and last medallion centers */}
          <div
            aria-hidden="true"
            className="absolute left-1/2 -translate-x-1/2 top-[30px] bottom-[30px] w-px bg-[var(--gold)]/22"
          />
          {/* Scrubbed active gold line */}
          <div
            ref={lineRef}
            aria-hidden="true"
            className="absolute left-1/2 -translate-x-1/2 top-[30px] bottom-[30px] w-[1.5px] origin-top"
            style={{
              transform: "scaleY(0)",
              background:
                "linear-gradient(180deg, var(--gold), var(--gold-dark), var(--gold))",
            }}
          />

          <div className="space-y-10">
            {items.map((item, idx) => {
              const isLeft = idx % 2 === 0;
              return (
                <div
                  key={`${item.title}-${idx}`}
                  data-prog-row
                  className="relative grid grid-cols-[1fr_44px_1fr] items-center gap-2"
                >
                  {/* Left slot */}
                  <div
                    data-prog-content={isLeft ? true : undefined}
                    className={`text-right pr-2 ${isLeft ? "opacity-0" : ""}`}
                  >
                    {isLeft && (
                      <>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--gold-dark)] font-bold">
                          {item.time}
                        </p>
                        <p className="text-[17px] text-[var(--ink)] font-bold mt-0.5">
                          {item.title}
                        </p>
                        {config.features.urdu && item.urduTitle && (
                          <p
                            lang="ur"
                            dir="rtl"
                            className="urdu-script text-sm font-bold text-[var(--ink)] mt-0.5"
                          >
                            {item.urduTitle}
                          </p>
                        )}
                      </>
                    )}
                  </div>

                  {/* Center Icon Medallion */}
                  <motion.div
                    initial={reducedMotion ? undefined : { scale: 0.72, opacity: 0 }}
                    whileInView={reducedMotion ? undefined : { scale: 1, opacity: 1 }}
                    whileHover={reducedMotion ? undefined : { scale: 1.08 }}
                    viewport={{ once: true, amount: 0.5 }}
                    transition={{ type: "spring", stiffness: 200, damping: 20 }}
                    className="relative z-10 mx-auto w-11 h-11 rounded-full border border-[var(--gold)]/65 bg-[var(--surface)] shadow-sm flex items-center justify-center"
                  >
                    <ProgrammeLineIcon icon={item.icon} className="w-5 h-5" />
                  </motion.div>

                  {/* Right slot */}
                  <div
                    data-prog-content={!isLeft ? true : undefined}
                    className={`text-left pl-2 ${!isLeft ? "opacity-0" : ""}`}
                  >
                    {!isLeft && (
                      <>
                        <p className="text-[11px] uppercase tracking-[0.2em] text-[var(--gold-dark)] font-bold">
                          {item.time}
                        </p>
                        <p className="text-[17px] text-[var(--ink)] font-bold mt-0.5">
                          {item.title}
                        </p>
                        {config.features.urdu && item.urduTitle && (
                          <p
                            lang="ur"
                            dir="rtl"
                            className="urdu-script text-sm font-bold text-[var(--ink)] mt-0.5"
                          >
                            {item.urduTitle}
                          </p>
                        )}
                      </>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </CinematicReveal>
    </section>
  );
}
