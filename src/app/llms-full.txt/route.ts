import { NextResponse } from "next/server";
import { getPublicStoreData } from "@/lib/store";
import { buildBaseSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export function GET() {
  const data = getPublicStoreData();
  const baseUrl = buildBaseSiteUrl(data.seo);

  const lines: string[] = [
    `# ${data.company.brandName} — Complete Product Catalog`,
    "",
    `> ${data.seo.llmsSummary}`,
    "",
    `Updated: ${new Date().toISOString()}`,
    `Currency: ${data.seo.priceCurrency} (ex-yard, exclusive of GST)`,
    "",
  ];

  for (const cat of data.categories) {
    lines.push(`## ${cat.name} (${cat.standardRef})`);
    lines.push(cat.aeoSummary);
    lines.push(`URL: ${baseUrl}/catalog/${cat.slug}`);
    lines.push("");
    const items = data.products.filter((p) => p.categoryId === cat.id);
    for (const p of items) {
      lines.push(
        `- **${p.name}** (${p.sku}): ₹${p.price.toLocaleString("en-IN")}/${p.unit} | Grade: ${p.grade} | Standard: ${p.standard} | HSN: ${p.hsnCode} | GST: ${p.gstRate}% | MOQ: ${p.minOrderQty} ${p.unit} | In Stock: ${p.inStock ? "Yes" : "No"} | ${baseUrl}/products/${p.slug}`
      );
    }
    lines.push("");
  }

  lines.push("## Frequently Asked Questions");
  for (const faq of data.faqs) {
    lines.push(`### ${faq.question}`);
    lines.push(faq.answer);
    lines.push("");
  }

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

