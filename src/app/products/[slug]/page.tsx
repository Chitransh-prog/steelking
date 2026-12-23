import { Film } from "@/components/Film";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPublicStoreData } from "@/lib/store";
import { buildBaseSiteUrl, buildProductJsonLd } from "@/lib/seo";
import { SiteShell } from "@/components/SiteShell";
import { AddToCartBox } from "@/components/AddToCartBox";
import { ProductCarousel } from "@/components/ProductCarousel";
import { JsonLd } from "@/components/JsonLd";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = getPublicStoreData();
  const product = data.products.find((p) => p.slug === slug);
  if (!product) return { title: "Product Not Found" };
  const baseUrl = buildBaseSiteUrl(data.seo);
  return {
    title: product.seoTitle || product.name,
    description: product.seoDescription || product.aeoAnswer,
    keywords: product.seoKeywords,
    alternates: { canonical: `${baseUrl}/products/${product.slug}` },
    openGraph: {
      title: product.seoTitle || product.name,
      description: product.seoDescription || product.aeoAnswer,
      images: [{ url: product.image, alt: product.name }],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = getPublicStoreData();
  const product = data.products.find((p) => p.slug === slug);
  if (!product) notFound();

  const related = data.products
    .filter((p) => p.categoryId === product.categoryId && p.id !== product.id)
    .slice(0, 8);

  return (
    <SiteShell>
      <JsonLd data={buildProductJsonLd(product, data.company, data.seo)} />

      <div className="max-w-[1440px] mx-auto px-4 md:px-10 py-8 md:py-12 space-y-14">
        <nav
          aria-label="Breadcrumb"
          className="text-xs text-steel-muted flex flex-wrap items-center gap-2"
        >
          <Link href="/" className="hover:text-obsidian">Home</Link>
          <span>/</span>
          <Link href="/catalog" className="hover:text-obsidian">Catalog</Link>
          <span>/</span>
          <Link href={`/catalog/${product.categorySlug}`} className="hover:text-obsidian">
            {product.categoryName}
          </Link>
          <span>/</span>
          <span className="text-obsidian font-medium">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div data-aos="fade-right" className="lg:col-span-6 bg-surface border border-obsidian overflow-hidden min-w-0">
            <div className="relative aspect-video bg-obsidian">
              <Film src={`/videos/divisions/${product.categorySlug}.mp4`} controls />
            </div>
            <img
              src={product.image}
              alt={`${product.name} in ${product.grade} grade`}
              className="w-full aspect-[3/1] object-contain"
              fetchPriority="high"
            />
          </div>

          <div data-aos="fade-left" className="lg:col-span-6 space-y-6 min-w-0">
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-3 text-xs">
                <span className="bg-obsidian text-on-dark px-2.5 py-1">
                  {product.inStock ? "In stock" : "Made to order"}
                </span>
                <span className="border border-obsidian px-2.5 py-1 font-mono">
                  {product.sku}
                </span>
                <span className="border border-steel-border bg-surface px-2.5 py-1">
                  {product.standard}
                </span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-obsidian">
                {product.name}
              </h1>
              <p className="text-sm text-steel-muted mt-2">
                {product.categoryName}, grade {product.grade}
              </p>
            </div>

            <p className="text-base text-obsidian leading-relaxed border-l-2 border-obsidian pl-4">
              {product.aeoAnswer}
            </p>

            <AddToCartBox product={product} />

            <div className="space-y-2">
              <h2 className="text-xs font-medium text-steel-muted">Applications</h2>
              <div className="flex flex-wrap gap-2">
                {product.applications.map((app) => (
                  <span
                    key={app}
                    className="bg-surface border border-steel-border px-3 py-1.5 text-xs font-medium"
                  >
                    {app}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-t border-obsidian pt-12">
          <div className="lg:col-span-5 space-y-3">
            <h2 className="text-2xl font-bold tracking-[-0.015em]">Overview and quality</h2>
            <p className="text-base text-steel-body leading-relaxed max-w-[54ch]">
              {product.description}
            </p>
            <p className="text-xs text-steel-muted pt-2">
              Supplied by {data.company.legalName} ({data.company.isoCertification}).
            </p>
          </div>

          <div className="lg:col-span-7">
            <h2 className="text-2xl font-bold tracking-[-0.015em] mb-4">Technical specifications</h2>
            <dl className="border-t border-steel-border divide-y divide-steel-border">
              {product.specs.map((spec) => (
                <div
                  key={spec.label}
                  className="py-3.5 grid grid-cols-1 sm:grid-cols-2 gap-1 items-baseline"
                >
                  <dt className="text-sm text-steel-muted">{spec.label}</dt>
                  <dd className="text-sm font-semibold text-obsidian tabular-nums">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {related.length > 0 && (
          <div className="border-t border-obsidian pt-12">
            <ProductCarousel
              title={`Related in ${product.categoryName}`}
              products={related}
            />
          </div>
        )}
      </div>
    </SiteShell>
  );
}
