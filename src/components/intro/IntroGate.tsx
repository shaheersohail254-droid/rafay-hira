"use client";

import React from "react";
import { AnimatePresence, motion } from "motion/react";
import type { InviteConfig } from "@/config/invite";
import { useInviteContext } from "@/components/providers/InviteProviders";
import { JharokaIntro } from "./JharokaIntro";

interface IntroGateProps {
  config: InviteConfig;
}

export function IntroGate({ config }: IntroGateProps) {
  const { isOpened, markOpened, startMusic } = useInviteContext();

  const handleStartOpen = () => {
    startMusic();
  };

  const handleComplete = () => {
    markOpened();
  };

  return (
    <AnimatePresence>
      {!isOpened && (
        <motion.div
          key="intro-gate"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-50"
        >
          <JharokaIntro
            config={config}
            onStartOpen={handleStartOpen}
            onComplete={handleComplete}
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}
