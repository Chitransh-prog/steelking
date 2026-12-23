import { Film } from "@/components/Film";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getPublicStoreData } from "@/lib/store";
import { buildFaqJsonLd, buildOrganizationJsonLd } from "@/lib/seo";
import { SiteShell } from "@/components/SiteShell";
import { HeroSection } from "@/components/HeroSection";
import { IndustrialMarquee } from "@/components/IndustrialMarquee";
import { EditorialVideoBanner } from "@/components/EditorialVideoBanner";
import { KpiCounterBar } from "@/components/KpiCounterBar";
import { ProductCard } from "@/components/ProductCard";
import { FaqAccordion } from "@/components/FaqAccordion";
import { JsonLd } from "@/components/JsonLd";
import { formatINR } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const data = getPublicStoreData();
  const { hero, company, seo, categories, products, faqs } = data;

  const stripCategories = categories.filter((c) => c.featuredInStrip).slice(0, 3);
  const fallbackStrip = stripCategories.length >= 3 ? stripCategories : categories.slice(0, 3);

  const featuredProducts = products.filter((p) => p.featured).slice(0, 4);
  const showcaseProducts =
    featuredProducts.length >= 4
      ? featuredProducts
      : [...featuredProducts, ...products.filter((p) => !p.featured)].slice(0, 4);

  const topLeftLines = hero.topLeftKicker.split("\n").filter(Boolean);
  const bottomRightLines = hero.bottomRightKicker.split("\n").filter(Boolean);
  const editorialLines = hero.editorialHeadline.split("\n").filter(Boolean);

  const marqueeText =
    hero.marqueeText ||
    "IS 1786 Fe-550D TMT bars · IS 2062 ISMB and ISHB beams · IS 808 MS channels and angles · IS 1239 GI and ERW pipes · ASTM A240 SS 304 and 316L · PPGI and PPGL roofing · IS 269 OPC 53 cement · IS 383 M-Sand and aggregates";

  const standardsRows = [
    { division: "TMT reinforcement bars", standard: "IS 1786:2008", grade: "Fe-500D, Fe-550D, CRS", hsn: "7214", gst: "18%", moq: "1 MT" },
    { division: "Beams, angles and channels", standard: "IS 2062 / IS 808", grade: "E250, E350, S355", hsn: "7216", gst: "18%", moq: "1 MT" },
    { division: "MS plates and sheets", standard: "IS 2062 / IS 513", grade: "HR, CR, CRCA, GP", hsn: "7208 to 7210", gst: "18%", moq: "1 MT" },
    { division: "Pipes and hollow sections", standard: "IS 1239 / IS 4923", grade: "YST 210 to 310, A106", hsn: "7304 to 7306", gst: "18%", moq: "1 MT" },
    { division: "Stainless steel and aluminium", standard: "ASTM A240 / B209", grade: "SS 304, 316L, AA 6061", hsn: "7219 / 7606", gst: "18%", moq: "25 to 50 kg" },
    { division: "Cement (OPC, PPC, PSC)", standard: "IS 269 / IS 1489", grade: "43 and 53 grade, SRC", hsn: "2523", gst: "28%", moq: "50 bags" },
    { division: "Sand, aggregates and stone", standard: "IS 383:2016", grade: "Zone II, 10, 20, 40mm", hsn: "2505 / 2517", gst: "5%", moq: "100 cu.ft" },
  ];

  return (
    <SiteShell>
      <JsonLd data={buildOrganizationJsonLd(company, seo)} />
      <JsonLd data={buildFaqJsonLd(faqs)} />

      {/* 1. 3D Floating Steel Monolith Hero */}
      <HeroSection
        brandName={company.brandName}
        isoCertification={company.isoCertification}
        foundedYear={company.foundedYear}
        displayWord={hero.displayWord || "STEEL"}
        topLeftLines={topLeftLines}
        bottomRightLines={bottomRightLines}
        primaryCtaLabel={hero.primaryCtaLabel}
        primaryCtaHref={hero.primaryCtaHref}
        secondaryCtaLabel={hero.secondaryCtaLabel}
        secondaryCtaHref={hero.secondaryCtaHref}
        heroImage={hero.heroImage}
        heroVideoUrl={hero.heroVideoUrl ?? "/videos/hero-steel.mp4"}
        editorialVideoUrl={hero.editorialVideoUrl ?? "/videos/editorial-steel.mp4"}
        showHeroVideo={hero.showHeroVideo ?? true}
        statValue={company.stats[3]?.value || "2,400+"}
        statLabel={company.stats[3]?.label || "Active site clients"}
      />

      {/* 2. Dark 3-Column Featured Divisions Strip */}
      <section aria-label="Primary material categories" className="bg-obsidian text-on-dark">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-steel-dark">
          {fallbackStrip.map((cat, idx) => (
            <Link
              key={cat.id}
              href={`/catalog/${cat.slug}`}
              data-aos="fade-up"
              data-aos-delay={String(idx * 80)}
              className="group flex items-center gap-5 px-5 md:px-7 py-6 hover:bg-graphite transition-colors"
            >
              <div className="relative w-28 sm:w-36 h-24 sm:h-28 bg-obsidian shrink-0 overflow-hidden border border-steel-dark">
                <Film src={`/videos/divisions/${cat.slug}.mp4`} />
              </div>
              <div className="flex flex-col justify-between gap-2 min-w-0">
                <h2 className="text-lg font-semibold text-on-dark leading-tight group-hover:underline underline-offset-4">
                  {cat.shortName}
                </h2>
                <span className="text-xs text-steel-muted-dark">{cat.standardRef}</span>
                <ArrowRight className="w-4 h-4 text-on-dark-2 mt-1" aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 3. Infinite Industrial Standards Marquee */}
      <IndustrialMarquee text={marqueeText} />

      {/* 4. Full-Bleed Editorial MP4 Showcase Banner */}
      <EditorialVideoBanner
        lines={editorialLines}
        subtext={hero.editorialSubtext}
        ctaLabel={hero.editorialCtaLabel}
        ctaHref={hero.editorialCtaHref}
        imageUrl={hero.editorialImage}
        videoUrl={hero.editorialVideoUrl ?? "/videos/editorial-steel.mp4"}
        showVideo={hero.showEditorialVideo ?? true}
      />

      {/* 5. Featured Products Grid */}
      <section className="bg-concrete py-16 md:py-24 border-b border-steel-border">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10">
          <div data-aos="fade-up" className="flex flex-wrap items-center justify-between gap-4 mb-10">
            <div className="relative w-full sm:w-44 aspect-[3/1] sm:aspect-video overflow-hidden bg-obsidian">
              <Film src="/videos/solutions-steel.mp4" poster="/videos/solutions-steel.jpg" />
            </div>
            <h2 className="flex-1 text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-obsidian">
              {hero.featuredSectionTitle}
            </h2>
            <Link
              href="/catalog"
              className="text-sm font-medium text-obsidian hover:underline underline-offset-4 flex items-center gap-1.5 shrink-0 whitespace-nowrap"
            >
              {hero.featuredSectionLinkLabel}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {showcaseProducts.map((product, idx) => (
              <div key={product.id} data-aos="fade-up" data-aos-delay={String(idx * 60)} className="min-w-0">
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. KPI Counter Bar */}
      <KpiCounterBar stats={company.stats} />

      {/* 7. All 15 Material Divisions Matrix */}
      <section className="bg-concrete py-16 md:py-24 border-b border-obsidian">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10">
          <div data-aos="fade-up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-obsidian">
              {hero.categoriesSectionTitle}
            </h2>
            <Link
              href="/catalog"
              className="inline-flex items-center justify-center border border-obsidian px-5 h-11 text-sm font-medium hover:bg-obsidian hover:text-on-dark transition-colors self-start sm:self-auto whitespace-nowrap"
            >
              View all {products.length} products
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 border-t border-l border-obsidian">
            {categories.map((cat, idx) => {
              const count = products.filter((p) => p.categoryId === cat.id).length;
              const minPrice = Math.min(
                ...products.filter((p) => p.categoryId === cat.id).map((p) => p.price),
                0
              );
              return (
                <Link
                  key={cat.id}
                  href={`/catalog/${cat.slug}`}
                  data-aos="fade-up"
                  data-aos-delay={String((idx % 3) * 50)}
                  className="group bg-surface hover:bg-obsidian hover:text-on-dark border-r border-b border-obsidian p-6 flex flex-col justify-between min-h-[164px] transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="tabular-nums text-xs text-steel-muted group-hover:text-steel-muted-dark">
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className="text-xs text-steel-muted group-hover:text-steel-muted-dark">
                      {cat.standardRef}
                    </span>
                  </div>
                  <div className="relative mt-5 aspect-[2.4] overflow-hidden bg-obsidian">
                    <Film src={`/videos/divisions/${cat.slug}.mp4`} />
                  </div>
                  <div className="mt-6">
                    <h3 className="text-lg font-semibold leading-snug">{cat.name}</h3>
                    <div className="mt-2.5 flex items-center justify-between text-xs text-steel-muted group-hover:text-on-dark-2 tabular-nums">
                      <span>{count} items, from {formatINR(minPrice || 0)}</span>
                      <ArrowRight className="w-4 h-4" aria-hidden="true" />
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Supply Summary & Standards Reference Table */}
      <section className="bg-surface py-16 md:py-24 border-b border-obsidian">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 space-y-12">
          <div className="grid md:grid-cols-2 items-center gap-8">
            <p
            data-aos="fade-up"
            className="text-lg md:text-xl text-obsidian leading-relaxed max-w-[68ch] border-l-2 border-obsidian pl-6"
          >
            {hero.aiOverviewSummary}
          </p>
            <div data-aos="fade-up" className="relative aspect-video overflow-hidden bg-obsidian">
              <Film src="/videos/services-steel.mp4" poster="/videos/services-steel.jpg" controls />
            </div>
          </div>

          <div data-aos="fade-up">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] mb-6 text-obsidian">
              {hero.specsSectionTitle}
            </h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse min-w-[680px]">
                <thead className="border-b-2 border-obsidian text-xs font-medium text-steel-muted">
                  <tr>
                    <th className="py-3.5 pr-4">Division</th>
                    <th className="py-3.5 px-4">Standard</th>
                    <th className="py-3.5 px-4">Key grades</th>
                    <th className="py-3.5 px-4">HSN</th>
                    <th className="py-3.5 px-4">GST</th>
                    <th className="py-3.5 pl-4 text-right">MOQ</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-steel-border text-sm">
                  {standardsRows.map((row) => (
                    <tr key={row.division} className="hover:bg-concrete transition-colors">
                      <td className="py-4 pr-4 font-semibold text-obsidian">{row.division}</td>
                      <td className="py-4 px-4 text-steel-body tabular-nums">{row.standard}</td>
                      <td className="py-4 px-4 text-steel-body">{row.grade}</td>
                      <td className="py-4 px-4 font-mono text-xs text-steel-body tabular-nums">{row.hsn}</td>
                      <td className="py-4 px-4 tabular-nums text-steel-body">{row.gst}</td>
                      <td className="py-4 pl-4 text-right tabular-nums text-steel-body">{row.moq}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FAQ */}
      <section className="bg-concrete py-16 md:py-24 border-b border-obsidian">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10">
          <div data-aos="fade-up" className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em] text-obsidian">
              {hero.faqSectionTitle}
            </h2>
            <Link
              href="/faq"
              className="text-sm font-medium text-obsidian hover:underline underline-offset-4 whitespace-nowrap"
            >
              All questions
            </Link>
          </div>
          <div data-aos="fade-up" className="grid lg:grid-cols-[2fr_3fr] items-start gap-8">
            <div className="relative aspect-video overflow-hidden bg-obsidian">
              <Film src="/videos/divisions/stainless-steel.mp4" controls />
            </div>
            <FaqAccordion faqs={faqs} />
          </div>
        </div>
      </section>

      {/* 10. Bulk Quote Band */}
      <section className="relative isolate overflow-hidden bg-obsidian text-on-dark py-16 md:py-24">
        <div className="absolute inset-0 -z-10 opacity-25"><Film src="/videos/about-steel.mp4" poster="/videos/about-steel.jpg" /></div>
        <div
          data-aos="fade-up"
          className="max-w-[1440px] mx-auto px-4 md:px-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8"
        >
          <div className="max-w-2xl space-y-3">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.02em]">
              {hero.quoteBannerTitle}
            </h2>
            <p className="text-base text-on-dark-2 leading-relaxed max-w-[54ch]">
              {hero.quoteBannerSubtext}
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/contact?type=quote"
              className="inline-flex items-center justify-center bg-surface text-obsidian px-7 h-12 text-sm font-medium hover:bg-concrete transition-colors whitespace-nowrap"
            >
              Submit BOQ inquiry
            </Link>
            <a
              href={`tel:${company.phone.replace(/\s+/g, "")}`}
              className="inline-flex items-center justify-center border border-on-dark-2/70 text-on-dark px-7 h-12 text-sm font-medium hover:bg-surface hover:text-obsidian transition-colors tabular-nums whitespace-nowrap"
            >
              Call {company.phone}
            </a>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
