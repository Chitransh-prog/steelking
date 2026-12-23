import { FilmHeader } from "@/components/Film";
import type { Metadata } from "next";
import { getPublicStoreData } from "@/lib/store";
import { buildBaseSiteUrl } from "@/lib/seo";
import { SiteShell } from "@/components/SiteShell";
import { QuoteForm } from "@/components/QuoteForm";

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  const { company, seo } = getPublicStoreData();
  const baseUrl = buildBaseSiteUrl(seo);
  return {
    title: `Contact and request quote, ${company.brandName}`,
    description: `Request bulk steel and construction material quotes from ${company.brandName}. Call ${company.phone} or submit your BOQ online.`,
    alternates: { canonical: `${baseUrl}/contact` },
  };
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ product?: string }>;
}) {
  const params = await searchParams;
  const { company } = getPublicStoreData();

  return (
    <SiteShell>
      <FilmHeader src="/videos/about-steel.mp4" label="Sales">
          <h1 className="text-4xl sm:text-5xl font-bold tracking-[-0.025em]">
            Contact and quote desk
          </h1>
          <p className="text-base text-on-dark-2 mt-3 max-w-[56ch]">
            Share your quantities for ex-yard pricing, freight, and dispatch dates.
          </p>
      </FilmHeader>

      <section className="max-w-[1440px] mx-auto px-4 md:px-10 py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
        <div className="lg:col-span-7">
          <QuoteForm defaultProduct={params.product} />
        </div>
        <div className="lg:col-span-5 space-y-5">
          <div className="bg-surface border border-obsidian p-6 space-y-3">
            <h2 className="text-base font-bold text-obsidian">Headquarters</h2>
            <p className="text-sm font-semibold">{company.legalName}</p>
            <p className="text-sm text-steel-body">
              {company.addressLine1}, {company.addressLine2}, {company.city}, {company.state} {company.postalCode}
            </p>
            <div className="pt-2 space-y-1.5 text-sm">
              <p className="tabular-nums">
                Phone:{" "}
                <a href={`tel:${company.phone.replace(/\s+/g, "")}`} className="underline underline-offset-4">
                  {company.phone}
                </a>
              </p>
              <p>
                Sales:{" "}
                <a href={`mailto:${company.salesEmail}`} className="underline underline-offset-4">
                  {company.salesEmail}
                </a>
              </p>
              <p>
                Info:{" "}
                <a href={`mailto:${company.email}`} className="underline underline-offset-4">
                  {company.email}
                </a>
              </p>
            </div>
            <p className="text-xs text-steel-muted pt-3 border-t border-steel-border">
              {company.businessHours.replace(/–/g, "to")}
            </p>
          </div>

          <div className="bg-surface border border-obsidian p-6 space-y-3">
            <h2 className="text-base font-bold text-obsidian">Warehouses and dispatch yards</h2>
            <div className="divide-y divide-steel-border">
              {company.warehouses.map((w) => (
                <div key={w.name} className="py-3 first:pt-0 last:pb-0 space-y-0.5">
                  <p className="font-semibold text-sm">{w.name}</p>
                  <p className="text-xs text-steel-muted">{w.address}</p>
                  <p className="text-xs tabular-nums">{w.phone}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
