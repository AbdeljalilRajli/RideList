import Link from "next/link";

export interface LegalSection {
  title: string;
  body: React.ReactNode;
}

/**
 * Shared layout for the Privacy Policy and Rental Terms pages.
 */
export default function LegalPage({
  title,
  updated,
  intro,
  sections,
}: {
  title: string;
  updated: string;
  intro: React.ReactNode;
  sections: LegalSection[];
}) {
  return (
    <main className="w-full min-h-screen bg-white pt-[104px] font-['Work_Sans',sans-serif]">
      <section className="w-full border-b border-[#E5E7EB] py-12 sm:py-16 text-center px-6">
        <h1 className="text-[32px] sm:text-[44px] font-black text-black leading-tight">{title}</h1>
        <p className="mt-3 text-sm text-[#6C757D]">
          <Link href="/" className="hover:text-[#5937E0]">Home</Link>
          <span className="mx-1.5">/</span>
          <span className="text-black font-medium">{title}</span>
        </p>
      </section>

      <article className="max-w-[760px] mx-auto px-6 py-12 sm:py-16 text-[15px] leading-[1.75] text-[#374151]">
        <p className="text-xs uppercase tracking-wider font-semibold text-[#6C757D] mb-6">
          Last updated: {updated}
        </p>
        <div className="mb-10">{intro}</div>
        {sections.map((section, i) => (
          <section key={section.title} className="mb-9">
            <h2 className="text-lg font-bold text-black mb-3">
              {i + 1}. {section.title}
            </h2>
            <div className="space-y-3 [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:space-y-1.5 [&_a]:text-[#5937E0] [&_a]:underline">
              {section.body}
            </div>
          </section>
        ))}
      </article>
    </main>
  );
}
