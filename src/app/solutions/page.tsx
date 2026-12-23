import { FilmHeader } from "@/components/Film";
import type { Metadata } from "next";
import Link from "next/link";
import { getPublicStoreData } from "@/lib/store";
import { buildBaseSiteUrl, buildBreadcrumbJsonLd } from "@/lib/seo";
import { SiteShell } from "@/components/SiteShell";
import { SectionSlider, type SectionSlide } from "@/components/SectionSlider";
import { JsonLd } from "@/components/JsonLd";

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  const data = getPublicStoreData();
  const page = data.pages.find((p) => p.slug === "solutions");
  const baseUrl = buildBaseSiteUrl(data.seo);
  return {
    title: page?.seoTitle || "Solutions",
    description: page?.seoDescription || page?.summary,
    alternates: { canonical: `${baseUrl}/solutions` },
  };
}

export default function SolutionsPage() {
  const data = getPublicStoreData();
  const page = data.pages.find((p) => p.slug === "solutions");

  const solutionSlides: SectionSlide[] = [
    {
      id: "sol-reel",
      kicker: "Overview",
      title: "Single-vendor material consolidation",
      description:
        "From foundations to roofing and MEP lines, consolidate structural steel, TMT bars, cement, aggregates, and fasteners under one GST invoice and dispatch cadence.",
      meta: "Video reel, 14s",
      image: "/images/cat-structural.jpg",
      videoUrl: "/videos/solutions-steel.mp4",
      ctaLabel: "Submit project BOQ",
      ctaHref: "/contact?type=quote",
    },
    {
      id: "sol-highrise",
      videoUrl: "/videos/divisions/tmt-bars.mp4",
      kicker: "High-rise",
      title: "Commercial and residential RCC towers",
      description:
        "Fe-550D TMT bars, factory CNC cut and bend schedules, shuttering plates, decking sheets, OPC 53 cement, and high-tensile fasteners aligned to floor pours.",
      meta: "IS 1786 / IS 269",
      image: "/images/cat-tmt.jpg",
      ctaLabel: "View TMT and rebars",
      ctaHref: "/catalog/tmt-bars",
    },
    {
      id: "sol-peb",
      videoUrl: "/videos/divisions/beams-structural.mp4",
      kicker: "PEB sheds",
      title: "Industrial warehouses and wide spans",
      description:
        "ISMB, ISHB, and Universal Beams, Z and C purlins, PPGI and PPGL colour-coated roofing sheets, HSFG 8.8 and 10.9 structural bolts, and custom flashings.",
      meta: "IS 2062 / IS 14246",
      image: "/images/cat-structural.jpg",
      ctaLabel: "View structural steel",
      ctaHref: "/catalog/beams-structural",
    },
    {
      id: "sol-mep",
      videoUrl: "/videos/divisions/pipes-hollow-sections.mp4",
      kicker: "Process and MEP",
      title: "Pipes, stainless steel and aluminium",
      description:
        "ERW, GI, and ASTM A106 seamless pipes, SS 304 and 316L sheets and fittings, and AA 6061 and 6063 aluminium sections for refineries, pharma, and cleanrooms.",
      meta: "IS 1239 / ASTM A240",
      image: "/images/cat-pipes.jpg",
      ctaLabel: "View pipes and tubes",
      ctaHref: "/catalog/pipes-hollow-sections",
    },
  ];

  return (
    <SiteShell>
      <JsonLd
        data={buildBreadcrumbJsonLd(
          [
            { name: "Home", href: "/" },
            { name: page?.title || "Solutions", href: "/solutions" },
          ],
          data.seo
        )}
      />

      <FilmHeader src="/videos/about-steel.mp4" label="Sector supply">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.025em] max-w-3xl">
            {page?.title || "Sector supply solutions"}
          </h1>
          <p className="text-base text-on-dark-2 mt-4 max-w-[60ch] leading-relaxed">
            {page?.summary}
          </p>
      </FilmHeader>

      <section className="max-w-[1440px] mx-auto px-4 md:px-10 py-12 md:py-16 space-y-12">
        <SectionSlider
          heading="Solutions by sector"
          slides={solutionSlides}
          theme="dark"
          autoPlayMs={6000}
        />

        {page?.highlights && page.highlights.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 border-t border-l border-obsidian">
            {page.highlights.map((h, i) => (
              <div
                key={h.label}
                data-aos="fade-up"
                data-aos-delay={String((i % 2) * 60)}
                className="bg-surface border-r border-b border-obsidian p-7"
              >
                <h2 className="text-xl font-bold">{h.label}</h2>
                <p className="text-sm text-steel-body mt-2">{h.value}</p>
              </div>
            ))}
          </div>
        )}

        <article data-aos="fade-up" className="bg-surface border border-obsidian p-8 md:p-10 space-y-4 max-w-4xl">
          {(page?.body || "").split("\n\n").map((para, i) => (
            <p key={i} className="text-base text-steel-body leading-relaxed whitespace-pre-line max-w-[68ch]">
              {para}
            </p>
          ))}
          <div className="pt-4">
            <Link
              href="/contact?type=quote"
              className="inline-flex items-center justify-center bg-obsidian text-on-dark px-7 h-12 text-sm font-medium hover:bg-graphite transition-colors"
            >
              Discuss your project
            </Link>
          </div>
        </article>
      </section>
    </SiteShell>
  );
}
