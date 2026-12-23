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
  const page = data.pages.find((p) => p.slug === "services");
  const baseUrl = buildBaseSiteUrl(data.seo);
  return {
    title: page?.seoTitle || "Services",
    description: page?.seoDescription || page?.summary,
    alternates: { canonical: `${baseUrl}/services` },
  };
}

export default function ServicesPage() {
  const data = getPublicStoreData();
  const page = data.pages.find((p) => p.slug === "services");

  const serviceSlides: SectionSlide[] = [
    {
      id: "srv-reel",
      kicker: "Operations",
      title: "Processing, quality and fleet dispatch",
      description:
        "CNC fabrication lines, weighbridge verification, heat-number MTC documentation, and scheduled multi-axle trailer delivery across India.",
      meta: "Video reel, 14s",
      image: "/images/editorial-banner.jpg",
      videoUrl: "/videos/services-steel.mp4",
      ctaLabel: "Book service",
      ctaHref: "/contact?type=quote",
    },
    {
      id: "srv-bbs",
      videoUrl: "/videos/bending.mp4",
      kicker: "Cut and bend",
      title: "BBS-driven rebar fabrication",
      description:
        "Automated cutting and bending delivered tagged by structural member, reducing site scrap and labor wastage by up to 8%.",
      meta: "IS 2502",
      image: "/images/prod-tmt.jpg",
      ctaLabel: "Cut and bend bars",
      ctaHref: "/products/cut-and-bend-bars",
    },
    {
      id: "srv-plates",
      videoUrl: "/videos/editorial-steel.mp4",
      kicker: "Plate cutting",
      title: "CNC oxy-fuel and plasma profiling",
      description:
        "Base plates, gussets, stiffeners, and flange blanks precision-cut from IS 2062 HR plates with fast turnaround.",
      meta: "5mm to 100mm",
      image: "/images/prod-sheets.jpg",
      ctaLabel: "View HR plates",
      ctaHref: "/products/hr-plates",
    },
    {
      id: "srv-fasteners",
      videoUrl: "/videos/divisions/hardware-fasteners.mp4",
      kicker: "Site kits",
      title: "Bundled hardware and welding supply",
      description:
        "Matched high-tensile bolts, anchor bolts, E7018 electrodes, cutting discs, and scaffolding hardware packed alongside primary steel loads.",
      meta: "24 to 48 hour dispatch",
      image: "/images/prod-fasteners.jpg",
      ctaLabel: "View fasteners",
      ctaHref: "/catalog/hardware-fasteners",
    },
  ];

  return (
    <SiteShell>
      <JsonLd
        data={buildBreadcrumbJsonLd(
          [
            { name: "Home", href: "/" },
            { name: page?.title || "Services", href: "/services" },
          ],
          data.seo
        )}
      />

      <FilmHeader src="/videos/editorial-steel.mp4" label="Fabrication">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.025em] max-w-3xl">
            {page?.title || "Processing and logistics services"}
          </h1>
          <p className="text-base text-on-dark-2 mt-4 max-w-[60ch] leading-relaxed">
            {page?.summary}
          </p>
      </FilmHeader>

      <section className="max-w-[1440px] mx-auto px-4 md:px-10 py-12 md:py-16 space-y-12">
        <SectionSlider
          heading="Capabilities and operations"
          slides={serviceSlides}
          theme="light"
          autoPlayMs={6000}
        />

        {page?.highlights && page.highlights.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-obsidian">
            {page.highlights.map((h, idx) => (
              <div
                key={h.label}
                data-aos="fade-up"
                data-aos-delay={String(idx * 60)}
                className="bg-surface border-r border-b border-obsidian p-6"
              >
                <p className="text-xs text-steel-muted">{h.label}</p>
                <p className="text-lg font-bold mt-2">{h.value}</p>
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
          <div className="pt-4 flex flex-wrap gap-3">
            <Link
              href="/contact?type=quote"
              className="inline-flex items-center justify-center bg-obsidian text-on-dark px-7 h-12 text-sm font-medium hover:bg-graphite transition-colors"
            >
              Book processing
            </Link>
            <Link
              href="/catalog"
              className="inline-flex items-center justify-center border border-obsidian px-7 h-12 text-sm font-medium hover:bg-concrete transition-colors"
            >
              Browse catalog
            </Link>
          </div>
        </article>
      </section>
    </SiteShell>
  );
}
