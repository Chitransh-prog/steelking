import { FilmHeader } from "@/components/Film";
import type { Metadata } from "next";
import { getPublicStoreData } from "@/lib/store";
import { buildBaseSiteUrl, buildBreadcrumbJsonLd } from "@/lib/seo";
import { SiteShell } from "@/components/SiteShell";
import { SectionSlider, type SectionSlide } from "@/components/SectionSlider";
import { JsonLd } from "@/components/JsonLd";

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  const { company, seo } = getPublicStoreData();
  const baseUrl = buildBaseSiteUrl(seo);
  return {
    title: `About ${company.brandName}`,
    description: company.aboutStory.slice(0, 158),
    alternates: { canonical: `${baseUrl}/about` },
  };
}

export default function AboutPage() {
  const data = getPublicStoreData();
  const { company, seo } = data;

  const aboutSlides: SectionSlide[] = [
    {
      id: "abt-reel",
      kicker: "Overview",
      title: `${company.brandName}, since ${company.foundedYear}`,
      description: company.aboutStory,
      meta: company.isoCertification,
      image: "/images/hero-steel.jpg",
      videoUrl: "/videos/about-steel.mp4",
      ctaLabel: "Contact sales",
      ctaHref: "/contact",
    },
    ...company.warehouses.map((w, idx) => ({
      id: `wh-${idx}`,
      kicker: w.city,
      title: w.name,
      description: `${w.address}. Direct weighbridge dispatch and MTC verification desk. Call: ${w.phone}`,
      meta: "Stockyard",
      videoUrl: "/videos/about-steel.mp4",
      image:
        idx === 0
          ? "/images/cat-structural.jpg"
          : idx === 1
          ? "/images/cat-tmt.jpg"
          : "/images/prod-cement.jpg",
      ctaLabel: "Request dispatch",
      ctaHref: "/contact?type=quote",
    })),
  ];

  return (
    <SiteShell>
      <JsonLd
        data={buildBreadcrumbJsonLd(
          [
            { name: "Home", href: "/" },
            { name: "About", href: "/about" },
          ],
          seo
        )}
      />

      <FilmHeader src="/videos/about-steel.mp4" label="Company profile">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.025em] max-w-3xl">
            {company.aboutHeadline}
          </h1>
          <p className="text-base text-on-dark-2 mt-3">
            Established {company.foundedYear}, {company.isoCertification}
          </p>
      </FilmHeader>

      <section className="max-w-[1440px] mx-auto px-4 md:px-10 py-12 md:py-16 space-y-12">
        <SectionSlider
          heading="Company and stockyard network"
          slides={aboutSlides}
          theme="dark"
          autoPlayMs={6500}
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div data-aos="fade-right" className="lg:col-span-7 bg-surface border border-obsidian p-8 md:p-10 space-y-5">
            <h2 className="text-2xl font-bold">Company profile</h2>
            <p className="text-base text-steel-body leading-relaxed max-w-[65ch]">
              {company.aboutStory}
            </p>
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-5 border-t border-steel-border text-sm">
              <div>
                <dt className="text-xs text-steel-muted">Legal name</dt>
                <dd className="font-semibold mt-0.5">{company.legalName}</dd>
              </div>
              <div>
                <dt className="text-xs text-steel-muted">GSTIN</dt>
                <dd className="font-mono mt-0.5">{company.gstin}</dd>
              </div>
              <div>
                <dt className="text-xs text-steel-muted">CIN</dt>
                <dd className="font-mono mt-0.5">{company.cin}</dd>
              </div>
              <div>
                <dt className="text-xs text-steel-muted">Quality system</dt>
                <dd className="font-semibold mt-0.5">{company.isoCertification}</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-5 grid grid-cols-2 border-t border-l border-obsidian">
            {company.stats.map((s) => (
              <div key={s.label} className="bg-surface border-r border-b border-obsidian p-6">
                <p className="text-3xl font-bold font-mono tabular-nums">{s.value}</p>
                <p className="text-xs text-steel-muted mt-2">{s.label}</p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mb-5">Depots and stockyards</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-obsidian">
            {company.warehouses.map((w) => (
              <div key={w.name} className="bg-surface border-r border-b border-obsidian p-6 space-y-2">
                <h3 className="text-lg font-bold">{w.name}</h3>
                <p className="text-xs text-steel-muted">{w.city}</p>
                <p className="text-sm text-steel-body">{w.address}</p>
                <p className="text-sm tabular-nums pt-1">{w.phone}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
