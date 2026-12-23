import { FilmHeader } from "@/components/Film";
import type { Metadata } from "next";
import { getPublicStoreData } from "@/lib/store";
import { buildBaseSiteUrl, buildBreadcrumbJsonLd } from "@/lib/seo";
import { SiteShell } from "@/components/SiteShell";
import { CatalogBrowser } from "@/components/CatalogBrowser";
import { SectionSlider, type SectionSlide } from "@/components/SectionSlider";
import { JsonLd } from "@/components/JsonLd";

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  const { seo, products, categories } = getPublicStoreData();
  const baseUrl = buildBaseSiteUrl(seo);
  return {
    title: "Complete Steel and Building Material Catalog",
    description: `Browse all ${products.length} certified products across ${categories.length} divisions: TMT bars, structural beams, MS angles, channels, plates, pipes, roofing, SS, aluminium, fasteners, cement and aggregates.`,
    alternates: { canonical: `${baseUrl}/catalog` },
  };
}

export default async function CatalogPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const params = await searchParams;
  const data = getPublicStoreData();

  const sliderSlides: SectionSlide[] = [
    {
      id: "cat-reel",
      kicker: "Overview",
      title: "15 certified steel and material divisions",
      description: `All ${data.products.length} construction SKUs backed by heat-number Mill Test Certificates (MTC), GST invoices, and 24 to 48 hour ex-yard dispatch.`,
      meta: `${data.products.length} SKUs`,
      image: "/images/editorial-banner.jpg",
      videoUrl: "/videos/editorial-steel.mp4",
      ctaLabel: "Request quote",
      ctaHref: "/contact?type=quote",
    },
    ...data.categories.slice(0, 5).map((cat) => ({
      id: cat.id,
      kicker: cat.shortName,
      title: cat.name,
      description: cat.aeoSummary,
      meta: cat.standardRef,
      image: cat.darkImage,
      videoUrl: `/videos/divisions/${cat.slug}.mp4`,
      ctaLabel: "Open division",
      ctaHref: `/catalog/${cat.slug}`,
    })),
  ];

  return (
    <SiteShell>
      <JsonLd
        data={buildBreadcrumbJsonLd(
          [
            { name: "Home", href: "/" },
            { name: "Catalog", href: "/catalog" },
          ],
          data.seo
        )}
      />

      <FilmHeader src="/videos/solutions-steel.mp4" label="Material index">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.025em] tabular-nums">
            Product catalog ({data.products.length})
          </h1>
          <p className="text-base text-on-dark-2 mt-3 max-w-[58ch]">
            Ex-yard INR pricing with grades, HSN codes, and GST across {data.categories.length} divisions.
          </p>
      </FilmHeader>

      <div className="max-w-[1440px] mx-auto px-4 md:px-10 pt-10">
        <SectionSlider
          heading="Division highlights"
          slides={sliderSlides}
          theme="light"
          autoPlayMs={5500}
        />
      </div>

      <CatalogBrowser
        categories={data.categories}
        products={data.products}
        initialCategorySlug={params.category || "all"}
        initialQuery={params.q || ""}
      />
    </SiteShell>
  );
}
