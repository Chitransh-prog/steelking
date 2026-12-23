import { FilmHeader } from "@/components/Film";
import type { Metadata } from "next";
import { getPublicStoreData } from "@/lib/store";
import { buildBaseSiteUrl, buildFaqJsonLd } from "@/lib/seo";
import { SiteShell } from "@/components/SiteShell";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  const { seo, company } = getPublicStoreData();
  const baseUrl = buildBaseSiteUrl(seo);
  return {
    title: `Frequently Asked Questions, ${company.brandName}`,
    description:
      "Direct answers about TMT bar prices, ISMB beam specifications, GST rates, HSN codes, Mill Test Certificates (MTC), MOQ, and pan-India delivery.",
    alternates: { canonical: `${baseUrl}/faq` },
  };
}

export default function FaqPage() {
  const { faqs, hero } = getPublicStoreData();
  return (
    <SiteShell>
      <JsonLd data={buildFaqJsonLd(faqs)} />
      <FilmHeader src="/videos/solutions-steel.mp4" label="Buyer guide">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.025em]">
            Frequently asked questions
          </h1>
          <p className="text-base text-on-dark-2 mt-4 max-w-[62ch] leading-relaxed">
            {hero.aiOverviewSummary}
          </p>
      </FilmHeader>
      <section className="max-w-[1440px] mx-auto px-4 md:px-10 py-12 md:py-16">
        <FaqAccordion faqs={faqs} />
      </section>
    </SiteShell>
  );
}
