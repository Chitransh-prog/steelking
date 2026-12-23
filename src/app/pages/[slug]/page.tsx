import { FilmHeader } from "@/components/Film";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublicStoreData } from "@/lib/store";
import { buildBaseSiteUrl, buildBreadcrumbJsonLd } from "@/lib/seo";
import { SiteShell } from "@/components/SiteShell";
import { JsonLd } from "@/components/JsonLd";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const data = getPublicStoreData();
  const page = data.pages.find((p) => p.slug === slug);
  if (!page) return { title: "Page Not Found" };
  const baseUrl = buildBaseSiteUrl(data.seo);
  return {
    title: page.seoTitle || page.title,
    description: page.seoDescription || page.summary,
    alternates: { canonical: `${baseUrl}/pages/${page.slug}` },
  };
}

export default async function CustomTabPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const data = getPublicStoreData();
  const page = data.pages.find((p) => p.slug === slug);
  if (!page) notFound();

  return (
    <SiteShell>
      <JsonLd
        data={buildBreadcrumbJsonLd(
          [
            { name: "Home", href: "/" },
            { name: page.title, href: `/pages/${page.slug}` },
          ],
          data.seo
        )}
      />

      <FilmHeader src="/videos/editorial-steel.mp4" label="Steel King">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.025em] max-w-3xl">
            {page.title}
          </h1>
          <p className="text-base text-on-dark-2 mt-4 max-w-[60ch] leading-relaxed">
            {page.summary}
          </p>
      </FilmHeader>

      <section className="max-w-[1440px] mx-auto px-4 md:px-10 py-12 md:py-16 space-y-10">
        {page.highlights.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-obsidian">
            {page.highlights.map((h) => (
              <div data-aos="fade-up" key={h.label} className="bg-surface border-r border-b border-obsidian p-6">
                <p className="text-xs text-steel-muted">{h.label}</p>
                <p className="text-lg font-bold mt-2">{h.value}</p>
              </div>
            ))}
          </div>
        )}
        <article data-aos="fade-up" className="bg-surface border border-obsidian p-8 md:p-10 space-y-4 max-w-4xl">
          {page.body.split("\n\n").map((para, i) => (
            <p key={i} className="text-base text-steel-body leading-relaxed whitespace-pre-line max-w-[68ch]">
              {para}
            </p>
          ))}
        </article>
      </section>
    </SiteShell>
  );
}
