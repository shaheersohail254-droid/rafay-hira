"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import {
  ensureGsapRegistered,
  gsap,
  ScrollTrigger,
  prefersReducedMotion,
} from "@/lib/animations/gsap";
import { fadeAudioVolume } from "@/lib/audio";

interface InviteContextValue {
  isOpened: boolean;
  markOpened: () => void;
  isMusicPlaying: boolean;
  toggleMusic: () => void;
  startMusic: () => void;
}

const InviteContext = createContext<InviteContextValue>({
  isOpened: false,
  markOpened: () => {},
  isMusicPlaying: false,
  toggleMusic: () => {},
  startMusic: () => {},
});

export function useInviteContext() {
  return useContext(InviteContext);
}

interface InviteProvidersProps {
  children: React.ReactNode;
  musicEnabled: boolean;
  musicSrc: string;
}

export function InviteProviders({
  children,
  musicEnabled,
  musicSrc,
}: InviteProvidersProps) {
  const [isOpened, setIsOpened] = useState(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const cancelFadeRef = useRef<(() => void) | null>(null);
  const lenisRef = useRef<Lenis | null>(null);

  // Register GSAP ScrollTrigger once on mount
  useEffect(() => {
    ensureGsapRegistered();
  }, []);

  // Lock page scroll during intro gate; enable Lenis inertial smooth scrolling once opened
  useEffect(() => {
    if (!isOpened) {
      document.documentElement.style.overflow = "hidden";
      document.body.style.overflow = "hidden";
      return () => {
        document.documentElement.style.overflow = "";
        document.body.style.overflow = "";
      };
    }

    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";

    if (prefersReducedMotion()) {
      requestAnimationFrame(() => ScrollTrigger.refresh());
      return;
    }

    const lenis = new Lenis({
      lerp: 0.085,
      smoothWheel: true,
      wheelMultiplier: 0.92,
      touchMultiplier: 1.15,
    });
    lenisRef.current = lenis;

    lenis.on("scroll", ScrollTrigger.update);

    const onTick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);

    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });

    return () => {
      gsap.ticker.remove(onTick);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, [isOpened]);

  // Clean up audio on unmount
  useEffect(() => {
    return () => {
      cancelFadeRef.current?.();
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  const ensureAudio = useCallback(() => {
    if (!musicEnabled || typeof window === "undefined") return null;
    if (!audioRef.current) {
      const audio = new Audio(musicSrc);
      audio.loop = true;
      audio.preload = "auto";
      audio.volume = 0;
      audioRef.current = audio;
    }
    return audioRef.current;
  }, [musicEnabled, musicSrc]);

  const startMusic = useCallback(() => {
    if (!musicEnabled) return;
    const prefMuted =
      typeof window !== "undefined" &&
      sessionStorage.getItem("nikkah_music_muted") === "1";
    if (prefMuted) return;

    const audio = ensureAudio();
    if (!audio) return;

    cancelFadeRef.current?.();
    audio
      .play()
      .then(() => {
        setIsMusicPlaying(true);
        cancelFadeRef.current = fadeAudioVolume(audio, 0.36, 1200);
      })
      .catch(() => {
        setIsMusicPlaying(false);
      });
  }, [ensureAudio, musicEnabled]);

  const toggleMusic = useCallback(() => {
    if (!musicEnabled) return;
    const audio = ensureAudio();
    if (!audio) return;

    cancelFadeRef.current?.();

    if (isMusicPlaying) {
      if (typeof window !== "undefined") {
        sessionStorage.setItem("nikkah_music_muted", "1");
      }
      setIsMusicPlaying(false);
      cancelFadeRef.current = fadeAudioVolume(audio, 0, 500, () => {
        audio.pause();
      });
    } else {
      if (typeof window !== "undefined") {
        sessionStorage.setItem("nikkah_music_muted", "0");
      }
      audio
        .play()
        .then(() => {
          setIsMusicPlaying(true);
          cancelFadeRef.current = fadeAudioVolume(audio, 0.36, 700);
        })
        .catch(() => {});
    }
  }, [ensureAudio, isMusicPlaying, musicEnabled]);

  const markOpened = useCallback(() => {
    setIsOpened(true);
  }, []);

  return (
    <InviteContext.Provider
      value={{
        isOpened,
        markOpened,
        isMusicPlaying,
        toggleMusic,
        startMusic,
      }}
    >
      {children}
    </InviteContext.Provider>
  );
}
