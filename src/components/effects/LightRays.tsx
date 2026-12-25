import React from "react";

interface LightRaysProps {
  className?: string;
  intensity?: "soft" | "warm";
}

export function LightRays({
  className = "",
  intensity = "soft",
}: LightRaysProps) {
  const opacity = intensity === "warm" ? 0.3 : 0.2;
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden [mask-image:linear-gradient(to_bottom,transparent_0%,black_22%,black_76%,transparent_100%)] ${className}`}
    >
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[130%] h-[380px] rounded-full blur-3xl"
        style={{
          opacity,
          background:
            "radial-gradient(ellipse at 50% 42%, var(--gold-light) 0%, color-mix(in srgb, var(--gold) 24%, transparent) 44%, transparent 74%)",
        }}
      />
      <div
        className="absolute top-4 left-1/2 -translate-x-1/2 w-[260px] h-[340px] -rotate-12 blur-2xl"
        style={{
          opacity: opacity * 0.7,
          background:
            "linear-gradient(180deg, transparent 0%, var(--gold-light) 30%, transparent 88%)",
        }}
      />
      <div
        className="absolute top-4 left-1/2 -translate-x-1/2 w-[220px] h-[340px] rotate-12 blur-2xl"
        style={{
          opacity: opacity * 0.6,
          background:
            "linear-gradient(180deg, transparent 0%, var(--gold-light) 30%, transparent 88%)",
        }}
      />
    </div>
  );
}
