import { FilmHeader } from "@/components/Film";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublicStoreData } from "@/lib/store";
import { buildBaseSiteUrl, buildCategoryJsonLd } from "@/lib/seo";
import { SiteShell } from "@/components/SiteShell";
import { ProductCard } from "@/components/ProductCard";
import { SectionSlider, type SectionSlide } from "@/components/SectionSlider";
import { JsonLd } from "@/components/JsonLd";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const data = getPublicStoreData();
  const cat = data.categories.find((c) => c.slug === slug);
  if (!cat) return { title: "Category Not Found" };
  const baseUrl = buildBaseSiteUrl(data.seo);
  return {
    title: cat.seoTitle || cat.name,
    description: cat.seoDescription || cat.aeoSummary,
    alternates: { canonical: `${baseUrl}/catalog/${cat.slug}` },
  };
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category: slug } = await params;
  const data = getPublicStoreData();
  const category = data.categories.find((c) => c.slug === slug);
  if (!category) notFound();

  const categoryProducts = data.products.filter((p) => p.categoryId === category.id);
  const otherDivisionSlides: SectionSlide[] = data.categories
    .filter((c) => c.id !== category.id)
    .slice(0, 6)
    .map((c) => ({
      id: c.id,
      kicker: c.shortName,
      title: c.name,
      description: c.aeoSummary,
      meta: c.standardRef,
      image: c.darkImage,
      videoUrl: `/videos/divisions/${c.slug}.mp4`,
      ctaLabel: "Explore division",
      ctaHref: `/catalog/${c.slug}`,
    }));

  return (
    <SiteShell>
      <JsonLd data={buildCategoryJsonLd(category, categoryProducts, data.seo)} />

      <FilmHeader src={`/videos/divisions/${category.slug}.mp4`} label={`Division ${String(data.categories.indexOf(category) + 1).padStart(2, "0")} / ${data.categories.length}`}>
            <nav aria-label="Breadcrumb" className="text-xs text-steel-muted-dark flex items-center gap-2">
              <Link href="/" className="hover:text-on-dark">Home</Link>
              <span>/</span>
              <Link href="/catalog" className="hover:text-on-dark">Catalog</Link>
              <span>/</span>
              <span className="text-on-dark">{category.name}</span>
            </nav>
            <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.025em]">
              {category.name}
            </h1>
            <p className="mt-5 text-base text-on-dark-2 leading-relaxed max-w-[60ch]">
              {category.description}
            </p>
            <div className="flex flex-wrap gap-3 pt-6 text-xs">
              <span className="border border-steel-dark px-3 py-1.5">{category.standardRef}</span>
              <span className="border border-steel-dark px-3 py-1.5 tabular-nums">{categoryProducts.length} SKUs</span>
            </div>
      </FilmHeader>

      <section className="max-w-[1440px] mx-auto px-4 md:px-10 py-12 md:py-16 space-y-12">
        <p data-aos="fade-up" className="text-base text-obsidian leading-relaxed max-w-[70ch] border-l-2 border-obsidian pl-5">
          {category.aeoSummary}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {categoryProducts.map((product, idx) => (
            <div key={product.id} data-aos="fade-up" data-aos-delay={String((idx % 4) * 50)} className="min-w-0">
              <ProductCard product={product} priority={idx < 4} />
            </div>
          ))}
        </div>

        <SectionSlider
          heading="Explore other divisions"
          slides={otherDivisionSlides}
          theme="dark"
          autoPlayMs={6500}
        />
      </section>
    </SiteShell>
  );
}
