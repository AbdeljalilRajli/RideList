import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { AGENCY_CONFIG, BASE_OPEN_GRAPH, getRobotsMetadata } from "@/constants/agency";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How RideList collects, uses and protects the personal data you share when you request a rental car.",
  robots: getRobotsMetadata(),
  alternates: { canonical: "/privacy" },
  openGraph: {
    ...BASE_OPEN_GRAPH,
    title: "Privacy Policy | Ridelist",
    description: "How RideList collects, uses and protects the personal data you share when you request a rental car.",
    url: "/privacy",
    images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "Ridelist logo with its road line on a dark purple background" }],
  },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 2026"
      intro={
        <p>
          This policy explains what personal data RideList collects when you browse this site, create an
          account or send a rental request, why we need it, and the choices you have. It is written to meet
          Moroccan Law No. 09-08 on the protection of individuals with regard to the processing of personal
          data and, for visitors in the European Union or United Kingdom, the GDPR.
        </p>
      }
      sections={[
        {
          title: "Who is responsible for your data",
          body: (
            <p>
              RideList, {AGENCY_CONFIG.address}. For any question about your data, write to{" "}
              <a href={AGENCY_CONFIG.emailMailto}>{AGENCY_CONFIG.email}</a> or message us on{" "}
              <a href={AGENCY_CONFIG.whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>.
            </p>
          ),
        },
        {
          title: "What we collect",
          body: (
            <ul>
              <li><strong>Rental requests:</strong> your name, phone number, email (optional), country, trip dates and times, pick-up and return places, delivery address if you choose delivery, selected extras and any note you add.</li>
              <li><strong>Accounts:</strong> your email address and password (stored only as a secure hash by our authentication provider), and your name if you add it to your profile.</li>
              <li><strong>Contact form:</strong> the name, email, phone and message you send.</li>
              <li><strong>Technical data:</strong> the minimum needed to keep you signed in and the site secure. We do not use advertising or analytics cookies.</li>
            </ul>
          ),
        },
        {
          title: "Why we use it",
          body: (
            <ul>
              <li>To check availability, confirm your booking and contact you about it, including on WhatsApp.</li>
              <li>To prepare the rental contract at pick-up and deliver the car where you asked.</li>
              <li>To let you track, view or cancel your requests.</li>
              <li>To meet our legal and accounting obligations and prevent fraud.</li>
            </ul>
          ),
        },
        {
          title: "Who we share it with",
          body: (
            <>
              <p>We never sell your data. It is only shared with the providers that run the service for us:</p>
              <ul>
                <li>Supabase (database and sign-in) and Vercel (website hosting).</li>
                <li>WhatsApp (Meta), when you choose to contact us or confirm a booking there.</li>
                <li>Authorities, when the law requires it (for example, traffic offences during a rental).</li>
              </ul>
              <p>Some of these providers may store data outside Morocco, under safeguards they commit to.</p>
            </>
          ),
        },
        {
          title: "How long we keep it",
          body: (
            <p>
              Requests that never become a rental are deleted after 12 months. Data linked to a completed rental
              is kept for as long as accounting and legal rules require. Account data is kept until you ask us
              to delete your account.
            </p>
          ),
        },
        {
          title: "Your rights",
          body: (
            <p>
              You can ask to access, correct or delete your data, or object to its use, by contacting us at{" "}
              <a href={AGENCY_CONFIG.emailMailto}>{AGENCY_CONFIG.email}</a>. We answer within 30 days. You can
              also file a complaint with the CNDP (Commission Nationale de contrôle de la protection des Données
              à caractère Personnel) in Morocco, or with your local data protection authority.
            </p>
          ),
        },
        {
          title: "Changes",
          body: (
            <p>
              We may update this policy. The date at the top shows the latest version. See also our{" "}
              <Link href="/terms">Rental Terms</Link>.
            </p>
          ),
        },
      ]}
    />
  );
}
