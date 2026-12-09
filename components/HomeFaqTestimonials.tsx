"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import Reveal from "@/components/Reveal";
import { HOMEPAGE_FAQS } from "@/constants/faq";
import { TESTIMONIALS } from "@/constants/testimonials";

// =============================================================================
// TILT & STACK CONFIGURATION
// =============================================================================
const TILT = 4; // degrees on desktop (alternates: -TILT, +TILT, -TILT)
const MOBILE_TILT = 2; // degrees on mobile

const CARD_STYLES = [
  {
    // Card 1: White with thin border
    bg: "bg-white",
    border: "border-[#E5E7EB]",
    quoteColor: "text-black/[0.08]",
    shadow: "shadow-lg shadow-black/[0.04]",
    baseZIndex: 10,
    desktopX: -6,
    mobileX: -2,
    tiltDirection: -1, // -TILT
    bottomPadding: "pb-12 sm:pb-14", // Generous clearance so the overlapping card never touches avatar or text
  },
  {
    // Card 2: Very light tint of brand purple (#5937E0)
    bg: "bg-[#FAF8FF]",
    border: "border-[#5937E0]/20",
    quoteColor: "text-[#5937E0]/15",
    shadow: "shadow-lg shadow-[#5937E0]/[0.06]",
    baseZIndex: 20,
    desktopX: 8,
    mobileX: 3,
    tiltDirection: 1, // +TILT
    bottomPadding: "pb-12 sm:pb-14", // Generous clearance so Card 3's overlap never touches avatar or text
  },
  {
    // Card 3: Very light tint of brand orange (#FFA000)
    bg: "bg-[#FFFBF5]",
    border: "border-[#FFA000]/25",
    quoteColor: "text-[#FFA000]/20",
    shadow: "shadow-lg shadow-[#FFA000]/[0.06]",
    baseZIndex: 30,
    desktopX: -3,
    mobileX: -1,
    tiltDirection: -1, // -TILT
    bottomPadding: "pb-5 sm:pb-6",
  },
];

/**
 * Drives the stack's drop-in: "instant" when already on screen at load (or skipped past),
 * "visible" when it scrolls into view, "hidden" until then.
 */
function useStackEntrance<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);
  const [state, setState] = useState<"hidden" | "visible" | "instant">("hidden");

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setState("instant");
      return;
    }
    const vh = window.innerHeight || document.documentElement.clientHeight;
    if (el.getBoundingClientRect().top < vh * 0.92) {
      setState("instant");
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry || !entry.isIntersecting) return;
        const r = entry.boundingClientRect;
        setState(r.bottom < 0 || r.top < -vh * 0.15 ? "instant" : "visible");
        observer.disconnect();
      },
      { rootMargin: "0px 0px -15% 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, state };
}

export default function HomeFaqTestimonials() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [isMobile, setIsMobile] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { ref: stackRef, state: stackState } = useStackEntrance<HTMLDivElement>();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 640);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const toggleFaq = (index: number) => {
    setOpenFaq((prev) => (prev === index ? null : index));
  };

  const currentTilt = isMobile ? MOBILE_TILT : TILT;
  const isInstant = stackState === "instant" || shouldReduceMotion;
  const shouldAnimate = stackState === "visible" && !shouldReduceMotion;

  return (
    <section
      id="faq"
      className="max-w-[1440px] mx-auto px-6 sm:px-[72px] py-10 sm:py-14 lg:py-16 bg-white overflow-x-clip"
    >
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14 xl:gap-16 items-stretch">
        {/* =====================================================================
            LEFT COLUMN: FAQ Accordion (Untouched)
           ===================================================================== */}
        <div className="flex flex-col">
          <Reveal delay={0}>
            <span className="text-xs sm:text-sm font-semibold tracking-wider text-[#5937E0] uppercase mb-2 block font-['Work_Sans',sans-serif]">
              FAQ
            </span>
            <h2 className="font-['Work_Sans',sans-serif] font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] tracking-tight text-black mb-8 sm:mb-10">
              Questions? Answers.
            </h2>
          </Reveal>

          <div className="flex flex-col gap-3.5">
            {HOMEPAGE_FAQS.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <Reveal key={index} delay={index * 50}>
                  <div
                    className={`rounded-[18px] border transition-all duration-200 overflow-hidden ${
                      isOpen
                        ? "border-[#5937E0]/40 bg-white shadow-sm"
                        : "border-[#E5E7EB] bg-[#F8F8FB] hover:border-[#5937E0]/30 hover:bg-white"
                    }`}
                  >
                    <button
                      type="button"
                      id={`faq-btn-${index}`}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${index}`}
                      onClick={() => toggleFaq(index)}
                      className="w-full py-4 sm:py-4.5 px-5 sm:px-6 text-left flex items-center justify-between gap-4 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#5937E0] focus-visible:ring-offset-2 rounded-[18px]"
                    >
                      <span className="font-semibold text-base sm:text-lg text-black font-['Work_Sans',sans-serif]">
                        {faq.question}
                      </span>
                      <div
                        className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isOpen ? "rotate-180 text-[#5937E0]" : "text-[#6C757D]"
                        }`}
                      >
                        <svg
                          className="w-5 h-5"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </div>
                    </button>

                    {isOpen && (
                      <div
                        id={`faq-panel-${index}`}
                        role="region"
                        aria-labelledby={`faq-btn-${index}`}
                        className="px-5 sm:px-6 pb-5 pt-1 text-[#6C757D] text-sm sm:text-base leading-relaxed border-t border-[#E5E7EB]/50 bg-white"
                      >
                        {faq.answer}
                      </div>
                    )}
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* =====================================================================
            RIGHT COLUMN: What customers say (Cascading Casual Pile Stack)
           ===================================================================== */}
        <div className="flex flex-col h-full">
          <Reveal delay={60}>
            {/* Alignment spacer matching the Left column's "FAQ" label height */}
            <span
              className="hidden lg:block text-xs sm:text-sm font-semibold uppercase mb-2 invisible select-none font-['Work_Sans',sans-serif]"
              aria-hidden="true"
            >
              &nbsp;
            </span>
            <h2 className="font-['Work_Sans',sans-serif] font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] tracking-tight text-black mb-6 sm:mb-8">
              What customers say
            </h2>
          </Reveal>

          {/* Centered pile stack container (stays vertically centered as FAQ toggles) */}
          <div className="flex-1 flex flex-col justify-center my-auto w-full max-w-[540px] mx-auto lg:mx-0">
            <div ref={stackRef} className="relative py-2 sm:py-4">
              {TESTIMONIALS.map((item, idx) => {
                const style = CARD_STYLES[idx] || CARD_STYLES[0];
                const targetTilt = style.tiltDirection * currentTilt;
                const targetX = isMobile ? style.mobileX : style.desktopX;

                return (
                  <motion.div
                    key={idx}
                    tabIndex={0}
                    role="article"
                    aria-label={`Testimonial from ${item.name}`}
                    initial={
                      isInstant
                        ? { opacity: 1, y: 0, rotate: targetTilt, x: targetX }
                        : {
                            opacity: 0,
                            y: -50,
                            rotate: targetTilt * 1.5,
                            x: targetX,
                          }
                    }
                    animate={
                      isInstant || shouldAnimate
                        ? { opacity: 1, y: 0, rotate: targetTilt, x: targetX }
                        : {
                            opacity: 0,
                            y: -50,
                            rotate: targetTilt * 1.5,
                            x: targetX,
                          }
                    }
                    transition={
                      isInstant
                        ? { duration: 0 }
                        : {
                            type: "spring",
                            stiffness: 220,
                            damping: 18,
                            delay: idx * 0.15,
                          }
                    }
                    whileHover={
                      shouldReduceMotion
                        ? {}
                        : {
                            rotate: 0,
                            y: -10,
                            zIndex: 50,
                            transition: {
                              type: "spring",
                              stiffness: 350,
                              damping: 25,
                            },
                          }
                    }
                    whileFocus={
                      shouldReduceMotion
                        ? {}
                        : {
                            rotate: 0,
                            y: -10,
                            zIndex: 50,
                            transition: {
                              type: "spring",
                              stiffness: 350,
                              damping: 25,
                            },
                          }
                    }
                    style={{
                      zIndex: style.baseZIndex,
                    }}
                    className={`relative w-full rounded-[20px] border p-5 sm:p-5.5 ${
                      style.bottomPadding
                    } ${style.bg} ${style.border} ${style.shadow} ${
                      idx > 0 ? "-mt-4 sm:-mt-6" : ""
                    } transition-shadow duration-200 hover:shadow-2xl focus-visible:ring-2 focus-visible:ring-[#5937E0] focus-visible:ring-offset-2 outline-none cursor-default select-text`}
                  >
                    {/* Large decorative quotation mark in the top-right corner */}
                    <svg
                      className={`absolute top-3.5 right-4 w-9 h-9 sm:w-11 sm:h-11 pointer-events-none select-none ${style.quoteColor}`}
                      fill="currentColor"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                    >
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>

                    {/* Quote text */}
                    <p className="relative z-10 text-[#374151] text-xs sm:text-[13.5px] leading-relaxed mb-3.5 pr-8 font-normal font-['Work_Sans',sans-serif]">
                      &ldquo;{item.text}&rdquo;
                    </p>

                    {/* Author row: smaller avatar, tighter spacing */}
                    <div className="relative z-10 flex items-center gap-2.5 pt-3 border-t border-black/[0.06]">
                      <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden shrink-0 border border-white shadow-sm bg-gray-100 relative">
                        <Image
                          src={item.image}
                          alt={item.name}
                          width={36}
                          height={36}
                          unoptimized
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <h4 className="font-bold text-xs sm:text-sm text-black font-['Work_Sans',sans-serif] leading-tight truncate">
                          {item.name}
                        </h4>
                        <p className="text-[11px] sm:text-xs text-[#6C757D] font-normal mt-0.5 truncate font-['Work_Sans',sans-serif]">
                          {item.origin} &bull; {item.trip}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
