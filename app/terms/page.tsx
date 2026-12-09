import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { AGENCY_CONFIG, BASE_OPEN_GRAPH, getRobotsMetadata } from "@/constants/agency";

export const metadata: Metadata = {
  title: "Rental Terms",
  description: "The terms that apply when you send a rental request on RideList: confirmation, payment at pick-up, deposit, cancellation and use of the vehicle.",
  robots: getRobotsMetadata(),
  alternates: { canonical: "/terms" },
  openGraph: {
    ...BASE_OPEN_GRAPH,
    title: "Rental Terms | Ridelist",
    description: "The terms that apply when you send a rental request on RideList: confirmation, payment at pick-up, deposit, cancellation and use of the vehicle.",
    url: "/terms",
    images: [{ url: "/opengraph-image.jpg", width: 1200, height: 630, alt: "Ridelist logo with its road line on a dark purple background" }],
  },
};

export default function TermsPage() {
  return (
    <LegalPage
      title="Rental Terms"
      updated="December 2026"
      intro={
        <p>
          These terms explain how requests made on this site work. The rental itself is governed by the
          written rental contract you sign when you collect the car. If the two differ, the signed contract
          applies.
        </p>
      }
      sections={[
        {
          title: "Requests and confirmation",
          body: (
            <>
              <p>
                Sending the booking form creates a <strong>request</strong>, not a confirmed rental. You receive a
                reference code, and the agency confirms availability with you on WhatsApp or by phone. The car is
                only reserved for you once the agency has confirmed.
              </p>
              <p>
                Prices shown on the site are in Moroccan dirhams (MAD) and include the daily rate, any delivery
                fee and the extras you selected. The total shown when you send the request is the price we
                confirm, unless you change the trip.
              </p>
            </>
          ),
        },
        {
          title: "Payment and deposit",
          body: (
            <p>
              No payment is taken online. You pay the rental at pick-up. A security deposit, shown on each car
              page, is held at pick-up and returned when the car comes back in the agreed condition, after
              deduction of any amounts due under the rental contract (fuel, damage not covered, fines, late
              return).
            </p>
          ),
        },
        {
          title: "Driver requirements",
          body: (
            <p>
              The driver must present a valid driving licence and an ID card or passport at pick-up. Age and
              licence-seniority requirements, and any additional driver, are confirmed by the agency and written
              into the contract. The agency may refuse to hand over a car if these conditions are not met.
            </p>
          ),
        },
        {
          title: "Changes and cancellation",
          body: (
            <p>
              You can cancel a pending request from your dashboard, or ask us to change or cancel any booking by
              WhatsApp, phone or email. Because nothing is paid in advance, cancelling a request costs nothing.
              Repeated no-shows may lead us to decline future requests.
            </p>
          ),
        },
        {
          title: "Insurance",
          body: (
            <p>
              Basic collision and third-party liability cover is included in every rental. The exact cover, the
              excess and any exclusions are set out in the rental contract and explained at handover.
            </p>
          ),
        },
        {
          title: "Using the vehicle",
          body: (
            <ul>
              <li>Only the drivers named in the contract may drive the car.</li>
              <li>The car must be returned at the agreed place, date and time, with the agreed fuel level.</li>
              <li>Traffic fines and tolls during the rental are the renter&apos;s responsibility.</li>
              <li>Any accident, damage or breakdown must be reported to the agency straight away.</li>
            </ul>
          ),
        },
        {
          title: "Liability and the site",
          body: (
            <p>
              We work to keep car details, photos and availability accurate, but photos are for illustration and
              the exact unit may differ in colour or trim within the same model. We are not liable for losses
              caused by a temporary interruption of the site.
            </p>
          ),
        },
        {
          title: "Personal data and contact",
          body: (
            <p>
              How we handle your data is explained in our <Link href="/privacy">Privacy Policy</Link>. For any
              question about these terms, contact us at{" "}
              <a href={AGENCY_CONFIG.emailMailto}>{AGENCY_CONFIG.email}</a>. These terms are governed by
              Moroccan law.
            </p>
          ),
        },
      ]}
    />
  );
}
