"use client";

import { useId } from "react";

export default function Logo({ size = 36 }: { size?: number }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Waseem logo"
    >
      <defs>
        <linearGradient id={`logoBg-${id}`} x1="0" y1="0" x2="48" y2="48">
          <stop offset="0%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>
      <rect width="48" height="48" rx="14" fill={`url(#logoBg-${id})`} />
      <path
        d="M14 34V14h4.2l5.8 12.2L29.8 14H34v20h-3.6V20.5L25 32h-2L17.6 20.5V34H14Z"
        fill="#ffffff"
      />
      <circle cx="38" cy="12" r="2.5" fill="#93c5fd" />
    </svg>
  );
}
