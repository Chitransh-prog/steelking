import { getPublicStoreData } from "@/lib/store";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { CartDrawer } from "./CartDrawer";

export function SiteShell({ children }: { children: React.ReactNode }) {
  const data = getPublicStoreData();
  const slimProducts = data.products.map((p) => ({
    id: p.id,
    slug: p.slug,
    name: p.name,
    categoryName: p.categoryName,
    price: p.price,
    unit: p.unit,
    grade: p.grade,
    image: p.image,
  }));

  return (
    <div className="min-h-screen flex flex-col bg-concrete text-obsidian">
      <SiteHeader
        company={data.company}
        hero={data.hero}
        tabs={data.tabs}
        products={slimProducts}
      />
      <main className="flex-1">{children}</main>
      <SiteFooter
        company={data.company}
        tabs={data.tabs}
        categories={data.categories}
      />
      <CartDrawer />
    </div>
  );
}
