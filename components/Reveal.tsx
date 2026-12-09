import React from "react";

export interface RevealProps {
  children: React.ReactNode;
  className?: string;
  variant?: "fade-up" | "fade-scale" | "fade";
  delay?: number; // Stagger delay in milliseconds (capped so late items never lag)
  duration?: number; // Optional custom duration in milliseconds
  /** @deprecated kept for backward compatibility; the engine decides from the viewport */
  threshold?: number;
  /** @deprecated kept for backward compatibility */
  rootMargin?: string;
  /** Render in the final state immediately, with no entrance */
  triggerOnLoad?: boolean;
  as?: React.ElementType; // HTML tag to render (div, article, h2, etc.)
  style?: React.CSSProperties;
}

const MAX_STAGGER_MS = 300;

/**
 * Scroll entrance wrapper.
 *
 * Purely declarative: it only renders the `reveal-base` hooks. The inline engine in
 * components/RevealScript.tsx decides when each element appears (one shared observer,
 * works before hydration, no React re-render when an element is revealed).
 */
export default function Reveal({
  children,
  className = "",
  variant = "fade-up",
  delay = 0,
  duration,
  triggerOnLoad,
  as: Component = "div",
  style = {},
}: RevealProps) {
  const transitionStyle = {
    ...style,
    ...(delay > 0 ? { "--rv-delay": `${Math.min(delay, MAX_STAGGER_MS)}ms` } : {}),
    ...(duration ? { transitionDuration: `${duration}ms` } : {}),
  } as React.CSSProperties;

  const variantClass = variant === "fade-up" ? "" : `reveal-${variant}`;

  return (
    <Component
      className={`reveal-base ${variantClass} max-w-full ${className}`.replace(/\s+/g, " ").trim()}
      style={transitionStyle}
      // The engine adds data-rv attributes before hydration
      suppressHydrationWarning
      {...(triggerOnLoad ? { "data-rv": "now" } : {})}
    >
      {children}
    </Component>
  );
}
