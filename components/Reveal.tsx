"use client";

import React from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export interface RevealProps {
  children: React.ReactNode;
  className?: string;
  variant?: "fade-up" | "fade-scale" | "fade";
  delay?: number; // Delay in milliseconds
  duration?: number; // Optional custom duration in milliseconds
  threshold?: number; // IntersectionObserver threshold (0 to 1)
  rootMargin?: string; // IntersectionObserver rootMargin
  triggerOnLoad?: boolean; // Maintained for backward compatibility (items visible at load render instant)
  as?: React.ElementType; // HTML tag to render (div, article, h2, etc.)
  style?: React.CSSProperties;
}

/**
 * Shared scroll entrance reveal component.
 *
 * Requirements:
 * - One shared motion: translateY 24px to 0, opacity 0 to 1, duration 0.6s,
 *   easing cubic-bezier(0.22, 1, 0.36, 1).
 * - Triggers only when entering viewport (about 20-25% visible / bottom margin of -15%), once.
 * - Renders instantly with no animation for anything already visible on page load or restored scroll.
 * - Handles fast jumps (anchor links, fast scrolling) instantly without playing late.
 * - Staggers children by 90ms (within 80-100ms), groups of 4 at most.
 * - Hides content with CSS only until revealed, with space reserved.
 */
export default function Reveal({
  children,
  className = "",
  variant = "fade-up",
  delay = 0,
  duration,
  threshold,
  rootMargin,
  triggerOnLoad,
  as: Component = "div",
  style = {},
}: RevealProps) {
  const { ref, state } = useScrollReveal({ threshold, rootMargin, triggerOnLoad });

  // Stagger children by 80-100ms (we use 90ms), groups of 4 at most (0, 1, 2, 3)
  const staggerIndex = delay > 0 ? Math.min(Math.round(delay / 90) % 4, 3) : 0;
  const effectiveDelay = state === "visible" ? staggerIndex * 90 : 0;

  // If triggerOnLoad is true, ensure it renders in final visible state even during SSR
  const isInstant = state === "instant" || (triggerOnLoad && state === "hidden");
  const isVisible = state === "visible";

  const stateClass = isInstant
    ? "reveal-instant"
    : isVisible
    ? "reveal-visible"
    : "";

  const transitionStyle: React.CSSProperties = {
    ...style,
    ...(effectiveDelay > 0 ? { transitionDelay: `${effectiveDelay}ms` } : {}),
    ...(duration ? { transitionDuration: `${duration}ms` } : {}),
  };

  return (
    <Component
      ref={ref}
      className={`reveal-base ${stateClass} max-w-full ${className}`.trim()}
      style={transitionStyle}
    >
      {children}
    </Component>
  );
}
