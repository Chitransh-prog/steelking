import Link from "next/link";
import { SiteShell } from "@/components/SiteShell";

export default function NotFound() {
  return (
    <SiteShell>
      <section className="max-w-[1440px] mx-auto px-4 md:px-10 py-28 text-center space-y-6">
        <h1 className="text-5xl sm:text-7xl font-bold tracking-[-0.03em]">
          Page not found
        </h1>
        <p className="text-base text-steel-muted max-w-md mx-auto">
          That product, division, or page is not in the catalog.
        </p>
        <div className="flex justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center justify-center bg-obsidian text-on-dark px-7 h-12 text-sm font-medium hover:bg-graphite transition-colors"
          >
            Back home
          </Link>
          <Link
            href="/catalog"
            className="inline-flex items-center justify-center border border-obsidian px-7 h-12 text-sm font-medium hover:bg-surface transition-colors"
          >
            Browse catalog
          </Link>
        </div>
      </section>
    </SiteShell>
  );
}
