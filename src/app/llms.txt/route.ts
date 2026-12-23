import { NextResponse } from "next/server";
import { getPublicStoreData } from "@/lib/store";
import { buildBaseSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export function GET() {
  const data = getPublicStoreData();
  const baseUrl = buildBaseSiteUrl(data.seo);

  const lines = [
    `# ${data.company.brandName}`,
    "",
    `> ${data.seo.llmsSummary}`,
    "",
    "## Key Facts",
    ...data.seo.llmsHighlights.map((h) => `- ${h}`),
    `- Legal Entity: ${data.company.legalName} (${data.company.isoCertification})`,
    `- GSTIN: ${data.company.gstin} | CIN: ${data.company.cin}`,
    `- HQ: ${data.company.addressLine1}, ${data.company.addressLine2}, ${data.company.city}, ${data.company.state} ${data.company.postalCode}, ${data.company.country}`,
    `- Phone: ${data.company.phone} | Sales: ${data.company.salesEmail}`,
    `- Service Areas: ${data.company.serviceAreas.join(", ")}`,
    "",
    "## Material Categories",
    ...data.categories.map(
      (c) => `- [${c.name}](${baseUrl}/catalog/${c.slug}): ${c.aeoSummary}`
    ),
    "",
    "## Key Pages",
    `- [Full Catalog](${baseUrl}/catalog): All ${data.products.length} products with live INR prices, HSN, GST & grades.`,
    `- [Sector Solutions](${baseUrl}/solutions): Infrastructure, PEB, high-rise, and MEP supply solutions.`,
    `- [Services](${baseUrl}/services): CNC cut & bend rebar, plate cutting, roofing profiling, and logistics.`,
    `- [FAQ](${baseUrl}/faq): Direct answers on steel pricing, GST rates, MTC certificates, and delivery.`,
    `- [Full Product Index](${baseUrl}/llms-full.txt): Complete machine-readable catalog of all ${data.products.length} SKUs.`,
    `- [Sitemap](${baseUrl}/sitemap.xml)`,
  ];

  return new NextResponse(lines.join("\n"), {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}

