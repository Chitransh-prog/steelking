import Link from "next/link";
import type { Category, CompanyInfo, NavTab } from "@/lib/types";

interface SiteFooterProps {
  company: CompanyInfo;
  tabs: NavTab[];
  categories: Category[];
}

export function SiteFooter({ company, tabs, categories }: SiteFooterProps) {
  const footerTabs = tabs
    .filter((t) => t.visible && (t.location === "footer" || t.location === "both"))
    .sort((a, b) => a.order - b.order);

  return (
    <footer className="bg-obsidian text-on-dark border-t border-steel-dark">
      <div className="max-w-[1440px] mx-auto px-4 md:px-10 py-14 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
        {/* Brand Block */}
        <div className="lg:col-span-4 space-y-4">
          <Link href="/" aria-label={`${company.brandName} home`} className="inline-block hover:opacity-85 transition-opacity">
            <img
              src="/images/logo-full.png"
              alt={company.brandName}
              className="h-10 sm:h-11 w-auto object-contain invert mix-blend-screen"
            />
          </Link>
          <p className="text-sm text-steel-muted-dark leading-relaxed max-w-[38ch]">
            {company.tagline}. {company.isoCertification}, supplying mill-certified material since {company.foundedYear}.
          </p>
          <div className="text-xs text-steel-muted-dark space-y-1 pt-3 border-t border-steel-dark">
            <p>GSTIN: <span className="font-mono">{company.gstin}</span></p>
            <p>CIN: <span className="font-mono">{company.cin}</span></p>
            <p>{company.businessHours.replace(/–/g, "to")}</p>
          </div>
        </div>

        {/* Navigation */}
        <div className="lg:col-span-2 space-y-3">
          <h3 className="text-xs font-medium text-steel-muted-dark">
            Navigation
          </h3>
          <ul className="space-y-2 text-sm">
            {footerTabs.map((tab) => (
              <li key={tab.id}>
                <Link
                  href={tab.href}
                  className="text-on-dark-2 hover:text-on-dark hover:underline underline-offset-4"
                >
                  {tab.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Divisions */}
        <div className="lg:col-span-3 space-y-3">
          <h3 className="text-xs font-medium text-steel-muted-dark">
            Material divisions
          </h3>
          <ul className="grid grid-cols-1 gap-1.5 text-sm">
            {categories.slice(0, 8).map((cat) => (
              <li key={cat.id}>
                <Link
                  href={`/catalog/${cat.slug}`}
                  className="text-on-dark-2 hover:text-on-dark hover:underline underline-offset-4"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
            <li className="pt-1">
              <Link
                href="/catalog"
                className="text-sm text-on-dark underline underline-offset-4"
              >
                All {categories.length} divisions
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact & HQ */}
        <div className="lg:col-span-3 space-y-3">
          <h3 className="text-xs font-medium text-steel-muted-dark">
            Headquarters and sales
          </h3>
          <address className="not-italic text-sm text-on-dark-2 space-y-2">
            <p>
              {company.addressLine1}, {company.addressLine2}, {company.city}, {company.state} {company.postalCode}
            </p>
            <p className="tabular-nums text-on-dark">
              <a
                href={`tel:${company.phone.replace(/\s+/g, "")}`}
                className="hover:underline underline-offset-4"
              >
                {company.phone}
              </a>
            </p>
            <p className="text-on-dark-2">
              <a
                href={`mailto:${company.salesEmail}`}
                className="hover:underline underline-offset-4"
              >
                {company.salesEmail}
              </a>
            </p>
          </address>
          <div className="pt-3 flex flex-wrap gap-4 text-xs text-steel-muted-dark">
            <a href="/sitemap.xml" className="hover:text-on-dark underline underline-offset-4">
              sitemap.xml
            </a>
            <a href="/llms.txt" className="hover:text-on-dark underline underline-offset-4">
              llms.txt
            </a>
            <a href="/robots.txt" className="hover:text-on-dark underline underline-offset-4">
              robots.txt
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-steel-dark">
        <div className="max-w-[1440px] mx-auto px-4 md:px-10 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-steel-muted-dark">
          <span>{company.copyrightText}</span>
          <span>Serving {company.serviceAreas.slice(0, 6).join(", ")}</span>
        </div>
      </div>
    </footer>
  );
}
