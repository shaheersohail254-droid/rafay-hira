"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Monogram } from "@/components/ornaments/Monogram";
import { DrawSVG } from "@/components/motion/DrawSVG";

interface PreloaderProps {
  monogram: string;
  preloadSrcs: string[];
  onReady?: () => void;
}

export function Preloader({
  monogram,
  preloadSrcs,
  onReady,
}: PreloaderProps) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    let settled = false;

    const finish = () => {
      if (settled) return;
      settled = true;
      setDone(true);
      onReady?.();
    };

    // Never block longer than 1.5s
    const maxTimer = setTimeout(finish, 1500);

    const fontsPromise =
      typeof document !== "undefined" && document.fonts?.ready
        ? document.fonts.ready.catch(() => {})
        : Promise.resolve();

    const imgPromises = preloadSrcs.map(
      (src) =>
        new Promise<void>((resolve) => {
          const img = new window.Image();
          img.onload = () => resolve();
          img.onerror = () => resolve();
          img.src = src;
        })
    );

    const minDisplay = new Promise<void>((resolve) => setTimeout(resolve, 680));

    Promise.all([fontsPromise, ...imgPromises, minDisplay]).then(() => {
      finish();
    });

    return () => clearTimeout(maxTimer);
  }, [preloadSrcs, onReady]);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-6 px-6"
          style={{ backgroundColor: "var(--bg)" }}
          aria-live="polite"
          aria-label="Loading invitation"
        >
          <DrawSVG duration={1.0} stagger={0.07} triggerOnMount>
            <Monogram text={monogram} size={108} idPrefix="preload" />
          </DrawSVG>

          <div className="w-36 h-[1.5px] rounded-full bg-[var(--gold)]/20 overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
              className="h-full w-full origin-left"
              style={{
                background:
                  "linear-gradient(90deg, var(--gold-dark), var(--gold), var(--gold-dark))",
              }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
