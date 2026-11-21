"use client";

import { useState } from "react";
import Image from "next/image";
import Reveal from "@/components/Reveal";
import { HOMEPAGE_FAQS } from "@/constants/faq";
import { TESTIMONIALS } from "@/constants/testimonials";

export default function HomeFaqTestimonials() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq((prev) => (prev === index ? null : index));
  };

  return (
    <section id="faq" className="max-w-[1440px] mx-auto px-6 sm:px-[72px] py-10 sm:py-14 lg:py-16 bg-white">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-14 xl:gap-16 items-start">
        {/* =====================================================================
            LEFT COLUMN: FAQ Accordion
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
            RIGHT COLUMN: What customers say (Testimonials)
           ===================================================================== */}
        <div className="flex flex-col">
          <Reveal delay={60}>
            {/* Alignment spacer matching the Left column's "FAQ" label height */}
            <span
              className="hidden lg:block text-xs sm:text-sm font-semibold uppercase mb-2 invisible select-none font-['Work_Sans',sans-serif]"
              aria-hidden="true"
            >
              &nbsp;
            </span>
            <h2 className="font-['Work_Sans',sans-serif] font-bold text-3xl sm:text-4xl lg:text-[42px] leading-[1.15] tracking-tight text-black mb-8 sm:mb-10">
              What customers say
            </h2>
          </Reveal>

          <div className="flex flex-col gap-4 sm:gap-5">
            {TESTIMONIALS.map((item, idx) => (
              <Reveal key={idx} delay={idx * 80 + 100}>
                <div className="rounded-[18px] border border-[#E5E7EB] bg-[#F8F8FB] hover:bg-white hover:border-[#5937E0]/30 hover:shadow-md transition-all duration-200 p-5 sm:p-6 flex flex-col justify-between">
                  <p className="text-[#4B5563] text-sm sm:text-base leading-relaxed mb-4">
                    &ldquo;{item.text}&rdquo;
                  </p>
                  <div className="flex items-center gap-3.5 pt-3.5 border-t border-[#E5E7EB]/60">
                    <div className="w-11 h-11 rounded-full overflow-hidden shrink-0 border-2 border-white shadow-sm bg-gray-100 relative">
                      <Image
                        src={item.image}
                        alt={item.name}
                        width={44}
                        height={44}
                        unoptimized
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm sm:text-base text-black font-['Work_Sans',sans-serif] leading-tight">
                        {item.name}
                      </h4>
                      <p className="text-xs text-[#6C757D] font-normal mt-0.5">
                        {item.company} &bull; {item.role}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
