import type { Metadata } from "next";
import { Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/components/CartContext";
import { MotionProvider } from "@/components/MotionProvider";
import { ScrollProgressRail } from "@/components/ScrollProgressRail";
import { getPublicStoreData } from "@/lib/store";
import { buildBaseSiteUrl } from "@/lib/seo";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-space-grotesk",
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-ibm-plex-mono",
});

export const dynamic = "force-dynamic";

export function generateMetadata(): Metadata {
  const { seo, company } = getPublicStoreData();
  const baseUrl = buildBaseSiteUrl(seo);

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: seo.defaultTitle,
      template: seo.titleTemplate || `%s | ${company.brandName}`,
    },
    description: seo.defaultDescription,
    keywords: seo.defaultKeywords,
    alternates: {
      canonical: baseUrl,
    },
    icons: {
      icon: [{ url: "/images/logo-icon.svg", type: "image/svg+xml" }, { url: "/icon.svg", type: "image/svg+xml" }],
      shortcut: "/images/logo-icon.svg",
      apple: "/images/logo-icon.svg",
    },
    openGraph: {
      type: "website",
      locale: seo.locale || "en_IN",
      url: baseUrl,
      siteName: company.brandName,
      title: seo.defaultTitle,
      description: seo.defaultDescription,
      images: [{ url: seo.ogImage, width: 1200, height: 630, alt: company.brandName }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.defaultTitle,
      description: seo.defaultDescription,
      creator: seo.twitterHandle,
      images: [seo.ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    verification: {
      google: seo.googleVerification || undefined,
    },
  };
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN" className={`${spaceGrotesk.variable} ${ibmPlexMono.variable}`}>
      <body className="min-h-screen bg-concrete text-obsidian antialiased">
        <MotionProvider />
        <ScrollProgressRail />
        <CartProvider>{children}</CartProvider>
      </body>
    </html>
  );
}
