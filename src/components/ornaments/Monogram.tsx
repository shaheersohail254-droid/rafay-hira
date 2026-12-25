import React from "react";

interface MonogramProps {
  text: string;
  className?: string;
  size?: number;
  idPrefix?: string;
}

export function Monogram({
  text,
  className = "",
  size = 112,
  idPrefix = "mono",
}: MonogramProps) {
  const gradId = `${idPrefix}-gold-grad`;
  const textGradId = `${idPrefix}-text-grad`;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-label={text}
    >
      <defs>
        <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--gold-dark)" />
          <stop offset="50%" stopColor="var(--gold)" />
          <stop offset="100%" stopColor="var(--gold-dark)" />
        </linearGradient>
        <linearGradient id={textGradId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="var(--gold-dark)" />
          <stop offset="50%" stopColor="var(--ink)" />
          <stop offset="100%" stopColor="var(--gold-dark)" />
        </linearGradient>
      </defs>

      {/* Outer ornamental circle */}
      <circle
        data-draw="true"
        cx="60"
        cy="60"
        r="52"
        stroke={`url(#${gradId})`}
        strokeWidth="1.2"
      />
      {/* Inner dashed/solid hairline */}
      <circle
        data-draw="true"
        cx="60"
        cy="60"
        r="45"
        stroke={`url(#${gradId})`}
        strokeWidth="0.7"
        strokeOpacity="0.75"
      />
      {/* Cardinal Mughal diamond accents */}
      <path
        data-draw="true"
        d="M60 4 L63 8 L60 12 L57 8 Z M60 108 L63 112 L60 116 L57 112 Z M4 60 L8 57 L12 60 L8 63 Z M108 60 L112 57 L116 60 L112 63 Z"
        stroke={`url(#${gradId})`}
        strokeWidth="0.9"
        fill="var(--gold)"
        fillOpacity="0.22"
      />
      {/* Delicate corner arcs */}
      <path
        data-draw="true"
        d="M28 24 C38 14, 50 11, 60 11 C70 11, 82 14, 92 24"
        stroke={`url(#${gradId})`}
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <path
        data-draw="true"
        d="M28 96 C38 106, 50 109, 60 109 C70 109, 82 106, 92 96"
        stroke={`url(#${gradId})`}
        strokeWidth="0.8"
        strokeLinecap="round"
      />
      <text
        x="60"
        y="65"
        textAnchor="middle"
        fill={`url(#${textGradId})`}
        style={{
          fontFamily: "var(--font-cormorant), Georgia, serif",
          fontStyle: "italic",
          fontWeight: 700,
          fontSize: text.length > 5 ? "16px" : "21px",
          letterSpacing: "0.08em",
        }}
      >
        {text}
      </text>
    </svg>
  );
}
