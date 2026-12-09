import { RevealEngineScript, RevealInitialScan } from "@/components/RevealScript";
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { AuthProvider } from "@/contexts/AuthContext";
import '@fortawesome/fontawesome-svg-core/styles.css';
import { AGENCY_CONFIG, getRobotsMetadata } from "@/constants/agency";

export const metadata: Metadata = {
  metadataBase: new URL(AGENCY_CONFIG.siteUrl),
  title: {
    default: "Ridelist | Premium Car Rental in Morocco",
    template: "%s | Ridelist",
  },
  description: "Discover and rent quality cars across Morocco. Verified fleet, booking request with confirmation on WhatsApp, transparent pricing, and convenient delivery.",
  keywords: "car rental, luxury cars, vehicle rental, car booking, premium cars, Morocco car rental, Marrakech car rental, Casablanca car rental",
  authors: [{ name: "Ridelist Team" }],
  openGraph: {
    type: "website",
    siteName: "Ridelist",
    url: AGENCY_CONFIG.siteUrl,
    title: "Ridelist | Premium Car Rental in Morocco",
    description: "Discover and rent quality cars across Morocco. Verified fleet, booking request with confirmation on WhatsApp, transparent pricing, and convenient delivery.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ridelist | Premium Car Rental in Morocco",
    description: "Discover and rent quality cars across Morocco. Verified fleet, booking request with confirmation on WhatsApp, transparent pricing, and convenient delivery.",
  },
  robots: getRobotsMetadata(),
  alternates: {
    canonical: "/",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content="#5937E0" />
        <RevealEngineScript />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Work+Sans:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;0,900;1,400;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="relative bg-[#F8F8FB]">
        <AuthProvider>
          <Navbar />
          {children}
          <Footer />
        </AuthProvider>
        <RevealInitialScan />
      </body>
    </html>
  );
}
