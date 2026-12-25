"use client";

import React, { useRef } from "react";
import {
  ensureGsapRegistered,
  gsap,
  SplitText,
  useGSAP,
  EASE,
  prefersReducedMotion,
} from "@/lib/animations/gsap";

type ElementTag = "p" | "h1" | "h2" | "h3" | "h4" | "span" | "div";

interface RevealTextProps {
  children: React.ReactNode;
  as?: ElementTag;
  split?: "lines" | "words" | "chars";
  delay?: number;
  stagger?: number;
  duration?: number;
  blur?: boolean;
  className?: string;
  triggerOnMount?: boolean;
  start?: string;
  dir?: "ltr" | "rtl";
  lang?: string;
}

const ARABIC_OR_URDU_RE = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFDFF\uFE70-\uFEFF]/;

export function RevealText({
  children,
  as = "p",
  split = "lines",
  delay = 0,
  stagger,
  duration = 1.05,
  blur = true,
  className = "",
  triggerOnMount = false,
  start = "top 92%",
  dir,
  lang,
}: RevealTextProps) {
  const elRef = useRef<HTMLElement | null>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      ensureGsapRegistered();
      const el = elRef.current;
      if (!el) return;

      const textContent = el.textContent ?? "";
      const isRtlScript =
        dir === "rtl" ||
        lang === "ar" ||
        lang === "ur" ||
        ARABIC_OR_URDU_RE.test(textContent);

      // Never split Arabic/Urdu into characters — breaks ligatures
      const effectiveSplit =
        isRtlScript && split === "chars" ? "words" : split;

      if (prefersReducedMotion()) {
        gsap.fromTo(
          el,
          { opacity: 0 },
          {
            opacity: 1,
            duration: 0.45,
            delay,
            scrollTrigger: triggerOnMount
              ? undefined
              : { trigger: el, start, once: true },
          }
        );
        return;
      }

      let splitInstance: SplitText | null = null;
      let cancelled = false;

      const run = () => {
        if (cancelled || !elRef.current) return;
        splitInstance = SplitText.create(elRef.current, {
          type:
            effectiveSplit === "chars"
              ? "chars,words"
              : effectiveSplit === "words"
                ? "words"
                : "lines",
          mask: effectiveSplit === "lines" ? "lines" : undefined,
        });

        const targets =
          effectiveSplit === "chars"
            ? splitInstance.chars
            : effectiveSplit === "words"
              ? splitInstance.words
              : splitInstance.lines;

        if (!targets || targets.length === 0) return;

        const defaultStagger =
          effectiveSplit === "chars"
            ? 0.045
            : effectiveSplit === "words"
              ? 0.075
              : 0.09;

        gsap.set(targets, {
          yPercent: effectiveSplit === "lines" ? 85 : 22,
          opacity: 0,
          filter: blur ? "blur(3px)" : undefined,
          willChange: "transform, opacity",
        });

        gsap.to(targets, {
          yPercent: 0,
          opacity: 1,
          filter: blur ? "blur(0px)" : undefined,
          duration,
          delay,
          stagger: stagger ?? defaultStagger,
          ease: EASE.expoOut,
          clearProps: "willChange,filter",
          scrollTrigger: triggerOnMount
            ? undefined
            : {
                trigger: elRef.current,
                start,
                once: true,
              },
        });
      };

      const safeRun = contextSafe ? contextSafe(run) : run;

      if (
        typeof document !== "undefined" &&
        document.fonts &&
        document.fonts.status !== "loaded"
      ) {
        void document.fonts.ready.then(safeRun);
      } else {
        safeRun();
      }

      return () => {
        cancelled = true;
        splitInstance?.revert();
      };
    },
    { dependencies: [split, delay, stagger, duration, blur, triggerOnMount, start] }
  );

  const Tag = as as React.ElementType;
  return (
    <Tag
      ref={elRef}
      dir={dir}
      lang={lang}
      className={className}
    >
      {children}
    </Tag>
  );
}
