"use client";

import { useEffect, useRef, useState } from "react";

export type RevealState = "hidden" | "visible" | "instant";

export interface UseScrollRevealOptions {
  threshold?: number;
  rootMargin?: string;
  triggerOnLoad?: boolean;
}

/**
 * Shared scroll reveal hook.
 *
 * Requirements:
 * 1. Triggers only when the element enters the viewport (bottom margin of -15%, or 20-25% visible),
 *    once, and never on page load or mount.
 * 2. Renders in its final state, with no animation (state = "instant"), for anything already
 *    visible at load or when the page restores a scroll position.
 * 3. Handles fast jumps (anchor links, scroll restoration, scrolling quickly): sections that are
 *    skipped past appear in their final state without playing late.
 * 4. Hides content with CSS only until revealed, with space reserved so nothing shifts or flashes.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options: UseScrollRevealOptions = {}
) {
  const [state, setState] = useState<RevealState>("hidden");
  const ref = useRef<T | null>(null);

  useEffect(() => {
    // 1. Respect prefers-reduced-motion
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setState("instant");
      if (ref.current) {
        ref.current.setAttribute("data-reveal-state", "instant");
        ref.current.setAttribute("data-reveal-trigger", "reduced-motion");
        ref.current.setAttribute("data-reveal-ratio", "1.00");
      }
      return;
    }

    const element = ref.current;
    if (!element) return;

    if (typeof IntersectionObserver === "undefined") {
      setState("instant");
      element.setAttribute("data-reveal-state", "instant");
      element.setAttribute("data-reveal-trigger", "no-io-instant");
      element.setAttribute("data-reveal-ratio", "1.00");
      return;
    }

    const vh = window.innerHeight || document.documentElement.clientHeight;
    const rect = element.getBoundingClientRect();

    // 2. Check if element is already in or above the viewport at load / mount / scroll restoration, or explicitly triggers on load
    // If element is already within the viewport (rect.top < vh) or triggerOnLoad is true,
    // render INSTANT without waiting for scroll.
    if (options.triggerOnLoad || rect.top < vh) {
      setState("instant");
      const visibleHeight = Math.max(0, Math.min(rect.bottom, vh) - Math.max(rect.top, 0));
      const ratio = rect.height > 0 ? visibleHeight / rect.height : 1;
      element.setAttribute("data-reveal-state", "instant");
      element.setAttribute("data-reveal-trigger", options.triggerOnLoad ? "trigger-on-load" : "load-instant");
      element.setAttribute("data-reveal-ratio", Math.min(1, Math.max(0, ratio)).toFixed(2));
      return;
    }

    // 3. Below viewport: observe for entrance
    const rootMargin = options.rootMargin || "0px 0px -15% 0px";

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const currentRect = entry.target.getBoundingClientRect();
            const currentVh = window.innerHeight || document.documentElement.clientHeight;

            // Handle fast jumps / quick scrolling:
            // If the element was already scrolled past (bottom < 0 or top way above screen),
            // show immediately in final state without playing late animation.
            const isSkippedPast = currentRect.bottom < 0 || currentRect.top < -currentVh * 0.15;

            const visibleHeight = Math.max(
              0,
              Math.min(currentRect.bottom, currentVh) - Math.max(currentRect.top, 0)
            );
            const ratio =
              currentRect.height > 0 ? visibleHeight / currentRect.height : 1;

            if (isSkippedPast) {
              setState("instant");
              element.setAttribute("data-reveal-state", "instant");
              element.setAttribute("data-reveal-trigger", "jump-instant");
              element.setAttribute("data-reveal-ratio", "1.00");
            } else {
              setState("visible");
              element.setAttribute("data-reveal-state", "visible");
              element.setAttribute("data-reveal-trigger", "scroll-enter");
              element.setAttribute("data-reveal-ratio", Math.min(1, Math.max(0, ratio)).toFixed(2));
            }

            observer.unobserve(entry.target);
          }
        });
      },
      {
        rootMargin,
        threshold: options.threshold ?? 0,
      }
    );

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [options.rootMargin, options.threshold]);

  return { ref, state };
}
