import React from "react";

export function Crescent({
  className = "",
  variant = "light",
}: {
  className?: string;
  variant?: "light" | "night";
}) {
  const strokeColor = variant === "night" ? "#E8CA86" : "var(--gold-dark)";
  const fillColor = variant === "night" ? "#F7E5B7" : "var(--gold)";

  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        data-draw="true"
        d="M29 8 A15 15 0 1 0 38 35 A12 12 0 1 1 29 8 Z"
        stroke={strokeColor}
        strokeWidth="1.25"
        fill={fillColor}
        fillOpacity={variant === "night" ? "0.42" : "0.28"}
      />
      <path
        data-draw="true"
        d="M34 15 L35.5 18.5 L39 20 L35.5 21.5 L34 25 L32.5 21.5 L29 20 L32.5 18.5 Z"
        stroke={strokeColor}
        strokeWidth="0.95"
        fill={fillColor}
        fillOpacity={variant === "night" ? "0.8" : "0.55"}
      />
    </svg>
  );
}
