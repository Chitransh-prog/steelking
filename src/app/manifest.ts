import type { MetadataRoute } from "next";
import { getPublicStoreData } from "@/lib/store";

export default function manifest(): MetadataRoute.Manifest {
  const { company, seo } = getPublicStoreData();
  return {
    name: `${company.brandName} — ${company.tagline}`,
    short_name: company.brandName,
    description: seo.defaultDescription,
    start_url: "/",
    display: "standalone",
    background_color: "#F4F4F2",
    theme_color: "#111110",
    icons: [
      { src: "/images/logo-icon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/images/logo-full.png", sizes: "any", type: "image/png" },
    ],
  };
}
