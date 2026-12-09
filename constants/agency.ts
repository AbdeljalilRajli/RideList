/**
 * Centralized agency contact configuration.
 * Reads from environment variables with sensible defaults.
 * Single source of truth for Address, Email, Phone, and WhatsApp across the app.
 */

import type { Metadata } from "next";

/**
 * Single switch for search engine indexing.
 * When false:
 * - Every page gets robots noindex, nofollow.
 * - Server sends X-Robots-Tag: noindex, nofollow.
 * - robots.txt does NOT block crawling (no Disallow) so bots can process noindex.
 * - No sitemap.xml is generated.
 * When true:
 * - Public pages become indexable.
 * - Restricted pages (admin, login, signup, dashboard, profile) always stay noindex.
 */
/** Shared Open Graph fields. Next.js replaces a parent openGraph object rather than merging it, so every page spreads these in. */
export const BASE_OPEN_GRAPH = {
  type: "website",
  siteName: "Ridelist",
  locale: "en_US",
} as const;

export const ALLOW_INDEXING = false;

export function getRobotsMetadata(isAlwaysNoIndex = false): Metadata["robots"] {
  if (!ALLOW_INDEXING || isAlwaysNoIndex) {
    return {
      index: false,
      follow: false,
      nocache: true,
      googleBot: {
        index: false,
        follow: false,
        noimageindex: true,
      },
    };
  }
  return {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  };
}

export const AGENCY_CONFIG = {
  // Production site URL used for metadataBase and absolute canonical/social sharing URLs
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://www.ridelist.online",

  // Physical Address
  address: process.env.NEXT_PUBLIC_AGENCY_ADDRESS || "Marrakech, Morocco",

  // Google Maps link
  get addressMapsUrl(): string {
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(this.address)}`;
  },

  // Contact Email
  email: process.env.NEXT_PUBLIC_AGENCY_EMAIL || "contact@ridelist.online",
  
  // mailto: URI
  get emailMailto(): string {
    return `mailto:${this.email}`;
  },

  // Formatted Phone for UI display (e.g., "+212 6 000 000 00")
  phoneDisplay: process.env.NEXT_PUBLIC_AGENCY_PHONE || "+212 6 000 000 00",
  
  // Cleaned tel: URI
  get phoneTel(): string {
    const raw = process.env.NEXT_PUBLIC_AGENCY_PHONE || "+212600000000";
    return `tel:${raw.replace(/[\s-]/g, "")}`;
  },

  // WhatsApp digits (without +, e.g. "212600000000")
  get whatsapp(): string {
    const raw = process.env.NEXT_PUBLIC_AGENCY_WHATSAPP || process.env.NEXT_PUBLIC_AGENCY_PHONE || "212600000000";
    return raw.replace(/\D/g, "");
  },

  // Formatted wa.me link
  get whatsappUrl(): string {
    return `https://wa.me/${this.whatsapp}`;
  },

  // Social media URLs - only non-empty, non-# URLs will render in the UI
  socials: {
    facebook: process.env.NEXT_PUBLIC_SOCIAL_FACEBOOK || "",
    instagram: process.env.NEXT_PUBLIC_SOCIAL_INSTAGRAM || "",
    twitter: process.env.NEXT_PUBLIC_SOCIAL_TWITTER || "",
    youtube: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE || "",
    linkedin: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN || "",
    tiktok: process.env.NEXT_PUBLIC_SOCIAL_TIKTOK || "",
  },
};
