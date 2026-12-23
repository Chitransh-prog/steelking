import type { Category, CompanyInfo, FAQItem, Product, SeoConfig } from "./types";

export function buildBaseSiteUrl(seo: SeoConfig): string {
  const raw = (seo.siteUrl || process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").trim();
  const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  try {
    return new URL(normalized).origin;
  } catch {
    return "http://localhost:3000";
  }
}

export function buildOrganizationJsonLd(company: CompanyInfo, seo: SeoConfig) {
  const baseUrl = buildBaseSiteUrl(seo);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "HardwareStore", "LocalBusiness"],
        "@id": `${baseUrl}/#organization`,
        name: company.brandName,
        legalName: company.legalName,
        alternateName: company.wordmark,
        url: baseUrl,
        logo: `${baseUrl}/images/logo-full.png`,
        image: `${baseUrl}${seo.ogImage}`,
        description: seo.defaultDescription,
        foundingDate: company.foundedYear,
        telephone: company.phone,
        email: company.email,
        priceRange: "₹₹₹",
        currenciesAccepted: seo.priceCurrency,
        address: {
          "@type": "PostalAddress",
          streetAddress: `${company.addressLine1}, ${company.addressLine2}`,
          addressLocality: company.city,
          addressRegion: company.state,
          postalCode: company.postalCode,
          addressCountry: "IN",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: company.geoLat,
          longitude: company.geoLng,
        },
        areaServed: company.serviceAreas.map((city) => ({
          "@type": "City",
          name: city,
        })),
        contactPoint: [
          {
            "@type": "ContactPoint",
            telephone: company.phone,
            contactType: "sales",
            areaServed: "IN",
            availableLanguage: ["English", "Hindi"],
          },
        ],
        sameAs: company.socialLinks.map((s) => s.url).filter(Boolean),
        taxID: company.gstin,
        openingHours: company.businessHours,
      },
      {
        "@type": "WebSite",
        "@id": `${baseUrl}/#website`,
        url: baseUrl,
        name: company.brandName,
        description: company.tagline,
        publisher: { "@id": `${baseUrl}/#organization` },
        inLanguage: "en-IN",
        potentialAction: {
          "@type": "SearchAction",
          target: `${baseUrl}/catalog?q={search_term_string}`,
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

export function buildProductJsonLd(product: Product, company: CompanyInfo, seo: SeoConfig) {
  const baseUrl = buildBaseSiteUrl(seo);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Product",
        "@id": `${baseUrl}/products/${product.slug}#product`,
        name: product.name,
        sku: product.sku,
        mpn: product.sku,
        category: product.categoryName,
        image: `${baseUrl}${product.image}`,
        description: product.aeoAnswer || product.description,
        brand: {
          "@type": "Brand",
          name: product.brand || company.brandName,
        },
        additionalProperty: product.specs.map((spec) => ({
          "@type": "PropertyValue",
          name: spec.label,
          value: spec.value,
        })),
        offers: {
          "@type": "Offer",
          url: `${baseUrl}/products/${product.slug}`,
          priceCurrency: seo.priceCurrency || "INR",
          price: product.price,
          priceValidUntil: "2027-12-31",
          availability: product.inStock
            ? "https://schema.org/InStock"
            : "https://schema.org/OutOfStock",
          itemCondition: "https://schema.org/NewCondition",
          seller: {
            "@type": "Organization",
            name: company.brandName,
            "@id": `${baseUrl}/#organization`,
          },
          eligibleQuantity: {
            "@type": "QuantitativeValue",
            minValue: product.minOrderQty,
            unitText: product.unit,
          },
        },
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", href: "/" },
          { name: "Catalog", href: "/catalog" },
          { name: product.categoryName, href: `/catalog/${product.categorySlug}` },
          { name: product.name, href: `/products/${product.slug}` },
        ],
        seo
      ),
      {
        "@type": "FAQPage",
        mainEntity: [
          {
            "@type": "Question",
            name: `What is the price of ${product.name} at ${company.brandName}?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: product.aeoAnswer,
            },
          },
          {
            "@type": "Question",
            name: `What standard and grade does ${product.name} conform to?`,
            acceptedAnswer: {
              "@type": "Answer",
              text: `${product.name} is supplied in ${product.grade} grade conforming to ${product.standard} (HSN ${product.hsnCode}, ${product.gstRate}% GST), with Mill Test Certificate (MTC) available per lot.`,
            },
          },
        ],
      },
    ],
  };
}

export function buildCategoryJsonLd(
  category: Category,
  products: Product[],
  seo: SeoConfig
) {
  const baseUrl = buildBaseSiteUrl(seo);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${baseUrl}/catalog/${category.slug}#collection`,
        name: category.name,
        description: category.aeoSummary,
        url: `${baseUrl}/catalog/${category.slug}`,
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: products.length,
          itemListElement: products.map((product, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: product.name,
            url: `${baseUrl}/products/${product.slug}`,
          })),
        },
      },
      buildBreadcrumbJsonLd(
        [
          { name: "Home", href: "/" },
          { name: "Catalog", href: "/catalog" },
          { name: category.name, href: `/catalog/${category.slug}` },
        ],
        seo
      ),
    ],
  };
}

export function buildBreadcrumbJsonLd(
  items: { name: string; href: string }[],
  seo: SeoConfig
) {
  const baseUrl = buildBaseSiteUrl(seo);
  return {
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${baseUrl}${item.href}`,
    })),
  };
}

export function buildFaqJsonLd(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

