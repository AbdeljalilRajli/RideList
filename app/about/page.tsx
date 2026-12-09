"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import TireTrackPattern from "@/components/TireTrackPattern";
import Reveal from "@/components/Reveal";
import { AGENCY_CONFIG } from "@/constants/agency";
import { TESTIMONIALS } from "@/constants/testimonials";

interface FAQItem {
  question: string;
  answer: string;
}

const faqs: FAQItem[] = [
  {
    question: "How does it work?",
    answer:
      "Renting with RideList is straightforward: choose your preferred vehicle, select your dates and location, and submit your booking request online. Meet the agency at pickup to inspect the vehicle, collect your keys, and return the car at the agreed location.",
  },
  {
    question: "Can I rent a car without a credit card?",
    answer:
      "Yes! We accept payment at vehicle handover (cash in MAD or card). Drivers must present a valid driver's license, passport or ID, and provide the required security deposit (caution) at pickup.",
  },
  {
    question: "What are the requirements for renting a car?",
    answer:
      "You must be at least 21 years of age (young driver options available for ages 21–24), hold a valid driver's license for at least one full year, and provide a valid payment method matching the driver's legal name.",
  },
  {
    question: "Can I pick up in one city and return in another?",
    answer:
      "Yes. Choose a different return place in the booking form. Any location fee is shown in the total before you send the request.",
  },
  {
    question: "How does insurance and deposit work?",
    answer:
      "Insurance and deposit terms are explained at vehicle handover.",
  },
];


export default function AboutPage() {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const toggleFaq = (index: number) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <main className="min-h-screen bg-white text-black overflow-hidden pt-[104px]">
      {/* =========================================================================
          1. HERO BANNER (Figma Frame 1:10718) - Load-triggered Entrance
         ========================================================================= */}
      <section className="bg-white border-b border-[#E5E7EB] py-12 sm:py-14">
        <div className="max-w-[1440px] mx-auto px-6 lg:px-16 text-center">
          <Reveal triggerOnLoad delay={0}>
            <h1 className="text-3xl sm:text-5xl font-extrabold text-black tracking-tight mb-3 font-['Work_Sans',sans-serif]">
              About Us
            </h1>
          </Reveal>
          <Reveal triggerOnLoad delay={100}>
            <p className="text-[#6C757D] text-sm sm:text-base font-normal">
              <Link href="/" className="hover:text-[#5937E0] transition-colors">
                Home
              </Link>{" "}
              / <span className="text-black font-semibold">About Us</span>
            </p>
          </Reveal>
        </div>
      </section>

      {/* =========================================================================
          2. VALUE PILLARS (Figma 1:10721)
         ========================================================================= */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-16 sm:py-20 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          {/* Left Title */}
          <div className="lg:col-span-5">
            <Reveal delay={0}>
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-black leading-[1.18] tracking-tight font-['Work_Sans',sans-serif]">
                Car rental in Morocco, without the counter queue
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <div className="w-16 h-1 bg-[#5937E0] rounded-full mt-6 mb-4"></div>
            </Reveal>
            <Reveal delay={120}>
              <p className="text-[#6C757D] text-base leading-relaxed">
                RideList started with a simple idea: show the real daily price, let people book in two minutes, and confirm everything on WhatsApp. No card online, nothing to pay until pick-up.
              </p>
            </Reveal>
          </div>

          {/* Right 2x2 Feature Grid (Staggered by 90ms) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-8 lg:gap-10">
            {/* Feature 1 */}
            <Reveal delay={0} className="flex flex-col gap-2.5">
              <h3 className="text-xl sm:text-2xl font-semibold text-black font-['Work_Sans',sans-serif]">
                A fleet you can check
              </h3>
              <p className="text-[#6C757D] text-sm sm:text-base leading-relaxed">
                Sedans, hatchbacks, hybrids and SUVs from Toyota, Honda, Hyundai and more. Every car page lists its real specs, deposit and mileage policy.
              </p>
            </Reveal>

            {/* Feature 2 */}
            <Reveal delay={90} className="flex flex-col gap-2.5">
              <h3 className="text-xl sm:text-2xl font-semibold text-black font-['Work_Sans',sans-serif]">
                Dedicated Support
              </h3>
              <p className="text-[#6C757D] text-sm sm:text-base leading-relaxed">
                Our customer support team is available daily (10am – 10pm) via WhatsApp and phone to assist with your questions and rental needs.
              </p>
            </Reveal>

            {/* Feature 3 */}
            <Reveal delay={180} className="flex flex-col gap-2.5">
              <h3 className="text-xl sm:text-2xl font-semibold text-black font-['Work_Sans',sans-serif]">
                Flexible dates
              </h3>
              <p className="text-[#6C757D] text-sm sm:text-base leading-relaxed">
                Rent for a weekend or a month. Need to change your dates or cancel? Message us and it is handled the same day.
              </p>
            </Reveal>

            {/* Feature 4 */}
            <Reveal delay={270} className="flex flex-col gap-2.5">
              <h3 className="text-xl sm:text-2xl font-semibold text-black font-['Work_Sans',sans-serif]">
                Pick up where it suits you
              </h3>
              <p className="text-[#6C757D] text-sm sm:text-base leading-relaxed">
                Our Casablanca agency, the CMN and RAK airports, the main train stations, or delivery to your hotel. Returning in another city works too.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* =========================================================================
          3. VIDEO / MEDIA SHOWCASE BANNER (Figma Frame 1:10739)
         ========================================================================= */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 mb-16 sm:mb-20">
        <Reveal variant="fade-scale" delay={0}>
          <div className="relative w-full aspect-[16/8] sm:aspect-[16/7] lg:aspect-[16/6] min-h-[320px] sm:min-h-[420px] rounded-[24px] sm:rounded-[36px] overflow-hidden shadow-xl group bg-[#0F0F1A]">
            <Image
              src="/about/video-bg.jpg"
              alt="Automotive dealership consultant handing over rental car keys with thumbs up"
              fill
              sizes="(max-width: 1440px) 100vw, 1312px"
              className="object-cover object-[center_20%] group-hover:scale-105 transition-transform duration-700 ease-out"
            />
            {/* Subtle gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-black/15 pointer-events-none" />
          </div>
        </Reveal>
      </section>

      {/* =========================================================================
          4. COUNTER / STATS SECTION (Figma Frame 1:10744) - Qualitative Highlights
         ========================================================================= */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-12 sm:py-16 border-y border-[#E5E7EB]/60">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-10 sm:gap-6 text-center">
          {/* Highlight 1 */}
          <Reveal delay={0} className="flex flex-col items-center p-4">
            <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#5937E0] tracking-tight font-['Work_Sans',sans-serif]">
              Inspected Fleet
            </span>
            <span className="text-[#6C757D] text-sm sm:text-base font-medium mt-2 font-['Work_Sans',sans-serif]">
              Every car verified and thoroughly prepared
            </span>
          </Reveal>

          {/* Highlight 2 */}
          <Reveal delay={100} className="flex flex-col items-center p-4">
            <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#5937E0] tracking-tight font-['Work_Sans',sans-serif]">
              Transparent Pricing
            </span>
            <span className="text-[#6C757D] text-sm sm:text-base font-medium mt-2 font-['Work_Sans',sans-serif]">
              Clear daily rates in MAD with no hidden surprises
            </span>
          </Reveal>

          {/* Highlight 3 */}
          <Reveal delay={200} className="flex flex-col items-center p-4">
            <span className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#5937E0] tracking-tight font-['Work_Sans',sans-serif]">
              Direct Support
            </span>
            <span className="text-[#6C757D] text-sm sm:text-base font-medium mt-2 font-['Work_Sans',sans-serif]">
              Responsive assistance via phone and WhatsApp
            </span>
          </Reveal>
        </div>
      </section>

      {/* =========================================================================
          5. QUALITY & STORY SECTION (Figma Frame 1:10754)
         ========================================================================= */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Text & Checklist */}
          <div className="lg:col-span-7 flex flex-col items-start">
            <Reveal delay={0}>
              <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-bold text-black leading-[1.18] tracking-tight mb-6 font-['Work_Sans',sans-serif]">
                Checked, cleaned and ready before every rental
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <p className="text-[#6C757D] text-base sm:text-lg leading-relaxed mb-10 max-w-[620px]">
                Before each handover the car is inspected, cleaned and walked through with you, so you know its condition before you drive off. The deposit is released when it comes back the same way.
              </p>
            </Reveal>

            {/* 4 Feature Checklist Items (Staggered) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
              {/* Item 1 */}
              <Reveal delay={120} className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-full bg-[#5937E0] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-sm sm:text-base text-black/80 font-medium leading-snug">
                  Transparent pricing with zero hidden surcharges or surprise fees.
                </p>
              </Reveal>

              {/* Item 2 */}
              <Reveal delay={200} className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-full bg-[#5937E0] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-sm sm:text-base text-black/80 font-medium leading-snug">
                  Thorough inspection, cleaning, and sanitization before every handover.
                </p>
              </Reveal>

              {/* Item 3 */}
              <Reveal delay={280} className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-full bg-[#5937E0] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-sm sm:text-base text-black/80 font-medium leading-snug">
                  Clear booking requests online, straightforward handover, and transparent terms.
                </p>
              </Reveal>

              {/* Item 4 */}
              <Reveal delay={360} className="flex items-start gap-3.5">
                <div className="w-8 h-8 rounded-full bg-[#5937E0] text-white flex items-center justify-center shrink-0 mt-0.5 shadow-sm">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-sm sm:text-base text-black/80 font-medium leading-snug">
                  Convenient airport, train station, and city delivery locations across Morocco.
                </p>
              </Reveal>
            </div>
          </div>

          {/* Right Portrait Image */}
          <Reveal variant="fade-scale" delay={140} className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[480px] aspect-square rounded-[24px] sm:rounded-[32px] overflow-hidden shadow-2xl group">
              <Image
                src="/about/customer-driving-experience.jpg"
                alt="Smiling driver resting hands on steering wheel enjoying a seamless RideList rental journey"
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* =========================================================================
          7. TESTIMONIALS SECTION (Figma Frame 1:11479)
         ========================================================================= */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 py-16 sm:py-24">
        <Reveal delay={0}>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-center text-black mb-14 sm:mb-20 font-['Work_Sans',sans-serif]">
            Reviews from our customers
          </h2>
        </Reveal>

        {/* 3 Staggered Testimonial Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
          {TESTIMONIALS.map((item, idx) => (
            <Reveal key={idx} delay={idx * 100} className="h-full">
              <div className="h-full bg-white rounded-[24px] border border-[#E5E7EB] shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col justify-between overflow-hidden group">
                {/* Card Top: Quote & Text */}
                <div className="p-8 sm:p-9 flex flex-col flex-1">
                  <span className="text-[#5937E0] text-5xl font-serif font-black leading-none mb-4 select-none">
                    “
                  </span>
                  <p className="text-[#6C757D] text-sm sm:text-base leading-relaxed flex-1">
                    {item.text}
                  </p>
                </div>

                {/* Avatar overlapping border */}
                <div className="relative -mb-10 z-10 flex justify-center">
                  <div className="w-20 h-20 rounded-full border-4 border-white shadow-lg overflow-hidden bg-white">
                    <Image
                      src={item.image}
                      alt=""
                      width={80}
                      height={80}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500 ease-out"
                    />
                  </div>
                </div>

                {/* Card Bottom: Purple Profile Container */}
                <div className="bg-[#5937E0] text-white pt-12 pb-6 px-6 text-center rounded-b-[24px]">
                  <h4 className="text-lg font-bold font-['Work_Sans',sans-serif]">{item.name}</h4>
                  <p className="text-white/80 text-xs sm:text-sm mt-0.5 font-normal">
                    {item.origin} · {item.trip}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* =========================================================================
          8. FAQ ACCORDION SECTION (Figma Frame 1:11506)
         ========================================================================= */}
      <section className="max-w-[1000px] mx-auto px-6 sm:px-8 py-12 sm:py-20">
        <Reveal delay={0}>
          <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-bold text-center text-black mb-12 sm:mb-16 font-['Work_Sans',sans-serif]">
            Top Car Rental Questions
          </h2>
        </Reveal>

        {/* Staggered Accordion Items */}
        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => {
            const isOpen = openFaq === index;
            return (
              <Reveal key={index} delay={index * 70}>
                <div className="rounded-[18px] border border-[#E5E7EB] bg-[#F8F8FB] hover:border-[#5937E0]/40 overflow-hidden transition-all duration-200">
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    className="w-full py-5 px-6 sm:px-8 text-left flex items-center justify-between gap-4 transition-colors hover:bg-white"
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
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </div>
                  </button>

                  {isOpen && (
                    <div className="px-6 sm:px-8 pb-6 pt-1 text-[#6C757D] text-sm sm:text-base leading-relaxed border-t border-[#E5E7EB]/50 bg-white">
                      {faq.answer}
                    </div>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* =========================================================================
          9. BOTTOM CTA BANNER: "Looking for a car?" (Figma Frame 1:11532)
         ========================================================================= */}
      <section className="max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 pb-20 sm:pb-28">
        <div className="group relative w-full rounded-[32px] lg:rounded-[40px] bg-gradient-to-r from-[#4423C6] via-[#5937E0] to-[#4F2FD4] border border-white/10 overflow-hidden p-8 sm:p-12 lg:p-16 text-white shadow-2xl min-h-[460px] lg:min-h-[500px] flex items-center">
          {/* Ambient Radial Gradient Highlight (matching homepage banner) */}
          <div className="absolute inset-0 [background-image:radial-gradient(88%_100%_at_top_left,rgba(255,255,255,0.22),transparent_65%)] pointer-events-none" />

          {/* Soft Modern Glow */}
          <div className="absolute top-0 right-1/4 w-[460px] max-w-full h-[340px] [background:radial-gradient(closest-side,rgba(255,255,255,0.12),transparent)] pointer-events-none" />

          {/* Noise Overlay */}
          <div
            className="absolute inset-0 w-full h-full opacity-20 [mask-image:radial-gradient(#fff,transparent,85%)] pointer-events-none"
            style={{
              backgroundImage: "url(/noise.webp)",
              backgroundSize: "30%",
            }}
          />

          {/* Branded Tire Track Pattern */}
          <div className="absolute inset-0 opacity-25 pointer-events-none overflow-hidden">
            <TireTrackPattern variant="newsletter" />
          </div>

          {/* Left Content */}
          <div className="relative z-30 max-w-xl lg:max-w-2xl flex flex-col items-start">
            <Reveal delay={0}>
              <h2 className="text-3xl sm:text-4xl lg:text-[48px] font-extrabold tracking-tight mb-2 font-['Work_Sans',sans-serif]">
                Looking for a car?
              </h2>
            </Reveal>

            <Reveal delay={80}>
              <a
                href={AGENCY_CONFIG.phoneTel}
                className="text-2xl sm:text-3xl font-bold text-[#FFA000] hover:text-[#FF8F00] hover:-translate-y-0.5 transition-all duration-200 mb-4 inline-flex items-center gap-3"
              >
                <svg className="w-6 h-6 sm:w-7 sm:h-7 fill-current" viewBox="0 0 24 24">
                  <path d="M6.62 10.79a15.053 15.053 0 006.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
                </svg>
                {AGENCY_CONFIG.phoneDisplay}
              </a>
            </Reveal>

            <Reveal delay={140}>
              <p className="text-white/80 text-base sm:text-lg leading-relaxed max-w-[560px] mb-8 font-normal">
                Call or message us on WhatsApp, daily from 10am to 10pm. We will help you pick the right car for your dates and budget.
              </p>
            </Reveal>

            <Reveal delay={200}>
              <Link
                href="/fleet"
                className="h-12 px-9 rounded-full bg-[#FFA000] hover:bg-[#FF8F00] hover:-translate-y-0.5 hover:shadow-lg text-white font-bold text-sm sm:text-base flex items-center justify-center transition-all duration-200 shadow-md active:scale-95"
              >
                Book now
              </Link>
            </Reveal>

            {/* Mobile Car View (visible only below md) */}
            <div className="md:hidden mt-8 w-full flex justify-center">
              <div className="relative w-full max-w-[420px] aspect-[2816/1536] drop-shadow-[0_20px_35px_rgba(0,0,0,0.5)]">
                <Image
                  src="/ridelist cars images/Tesla Model Y.webp"
                  alt="Tesla Model Y"
                  fill
                  sizes="420px"
                  className="object-contain"
                />
              </div>
            </div>
          </div>

          {/* Prominent High-Res Car with Rear Hidden Off Right Margin, identical to Homepage Tesla Banner */}
          <Reveal
            variant="fade-scale"
            delay={150}
            className="hidden lg:block absolute -right-20 lg:-right-28 xl:-right-36 -bottom-4 sm:-bottom-8 lg:-bottom-12 w-[540px] md:w-[620px] lg:w-[740px] xl:w-[820px] aspect-[2816/1536] pointer-events-none z-20"
          >
            <div className="relative w-full h-full">
              <Image
                src="/ridelist cars images/Tesla Model Y.webp"
                alt="Tesla Model Y"
                fill
                sizes="820px"
                className="object-contain drop-shadow-[0_25px_40px_rgba(0,0,0,0.5)] group-hover:scale-105 transition-transform duration-700 ease-out"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
