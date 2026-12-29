"use client";

import { useState } from "react";

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackVariant?: "clinic" | "doctor";
  fallbackInitials?: string;
  priority?: boolean;
}

function buildFallbackSvg(
  variant: "clinic" | "doctor",
  initials?: string
): string {
  if (variant === "doctor") {
    const safeInitials = (initials ?? "DR").slice(0, 2).toUpperCase();
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750" width="600" height="750">
      <rect width="600" height="750" fill="#F0FDFA"/>
      <circle cx="300" cy="280" r="108" fill="#CCFBF1"/>
      <path d="M120 750c12-145 92-220 180-220s168 75 180 220" fill="#99F6E4"/>
      <text x="300" y="302" text-anchor="middle" font-family="system-ui, sans-serif" font-size="72" font-weight="700" fill="#0F766E">${safeInitials}</text>
    </svg>`;
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  }

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">
    <rect width="800" height="600" fill="#F0FDFA"/>
    <circle cx="660" cy="120" r="140" fill="#CCFBF1" opacity="0.7"/>
    <circle cx="140" cy="490" r="180" fill="#CCFBF1" opacity="0.5"/>
    <rect x="220" y="150" width="360" height="300" rx="28" fill="#FFFFFF" stroke="#99F6E4" stroke-width="4"/>
    <path d="M400 235v130M335 300h130" stroke="#0F766E" stroke-width="18" stroke-linecap="round"/>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function SafeImage({
  src,
  alt,
  className = "",
  fallbackVariant = "clinic",
  fallbackInitials,
  priority = false,
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  const imageSrc = hasError
    ? buildFallbackSvg(fallbackVariant, fallbackInitials)
    : src;

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={imageSrc}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding={priority ? "sync" : "async"}
      onError={() => {
        if (!hasError) setHasError(true);
      }}
      className={className}
    />
  );
}
