export type TabLocation = "header" | "footer" | "both";
export type TabLinkType = "route" | "category" | "custom" | "external";

export interface NavTab {
  id: string;
  label: string;
  href: string;
  location: TabLocation;
  type: TabLinkType;
  visible: boolean;
  order: number;
  pageSlug?: string;
  description?: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  categoryId: string;
  categoryName: string;
  categorySlug: string;
  price: number;
  compareAtPrice?: number;
  unit: string;
  minOrderQty: number;
  gstRate: number;
  hsnCode: string;
  grade: string;
  standard: string;
  brand: string;
  inStock: boolean;
  featured: boolean;
  image: string;
  shortDescription: string;
  description: string;
  aeoAnswer: string;
  applications: string[];
  specs: ProductSpec[];
  seoTitle: string;
  seoDescription: string;
  seoKeywords: string[];
  updatedAt: string;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  description: string;
  aeoSummary: string;
  image: string;
  darkImage: string;
  featuredInStrip: boolean;
  order: number;
  standardRef: string;
  seoTitle: string;
  seoDescription: string;
}

export interface CustomPage {
  id: string;
  slug: string;
  title: string;
  kicker: string;
  summary: string;
  body: string;
  highlights: { label: string; value: string }[];
  published: boolean;
  seoTitle: string;
  seoDescription: string;
  updatedAt: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category: string;
  order: number;
}

export interface HeroContent {
  announcementBar: string;
  showAnnouncement: boolean;
  topLeftKicker: string;
  displayWord: string;
  displaySubWord: string;
  bottomRightKicker: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  heroImage: string;
  heroVideoUrl?: string;
  showHeroVideo?: boolean;
  editorialHeadline: string;
  editorialSubtext: string;
  editorialCtaLabel: string;
  editorialCtaHref: string;
  editorialImage: string;
  editorialVideoUrl?: string;
  showEditorialVideo?: boolean;
  marqueeText?: string;
  featuredSectionTitle: string;
  featuredSectionLinkLabel: string;
  categoriesSectionTitle: string;
  specsSectionTitle: string;
  faqSectionTitle: string;
  aiOverviewSummary: string;
  quoteBannerTitle: string;
  quoteBannerSubtext: string;
}

export interface CompanyInfo {
  brandName: string;
  wordmark: string;
  legalName: string;
  tagline: string;
  foundedYear: string;
  gstin: string;
  cin: string;
  isoCertification: string;
  phone: string;
  whatsapp: string;
  email: string;
  salesEmail: string;
  addressLine1: string;
  addressLine2: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
  geoLat: number;
  geoLng: number;
  businessHours: string;
  serviceAreas: string[];
  warehouses: { name: string; city: string; address: string; phone: string }[];
  stats: { label: string; value: string }[];
  aboutHeadline: string;
  aboutStory: string;
  copyrightText: string;
  socialLinks: { platform: string; url: string }[];
}

export interface SeoConfig {
  siteUrl: string;
  titleTemplate: string;
  defaultTitle: string;
  defaultDescription: string;
  defaultKeywords: string[];
  ogImage: string;
  twitterHandle: string;
  robotsAllowAiCrawlers: boolean;
  locale: string;
  priceCurrency: string;
  llmsSummary: string;
  llmsHighlights: string[];
  googleVerification?: string;
  bingVerification?: string;
}

export type OrderStatus =
  | "Pending"
  | "Quoted"
  | "Confirmed"
  | "Dispatched"
  | "Completed"
  | "Cancelled";

export interface OrderItem {
  productId: string;
  productSlug: string;
  name: string;
  sku: string;
  unit: string;
  price: number;
  gstRate: number;
  quantity: number;
}

export interface OrderInquiry {
  id: string;
  orderNumber: string;
  type: "order" | "quote";
  customerName: string;
  companyName?: string;
  email: string;
  phone: string;
  gstNumber?: string;
  deliveryAddress: string;
  city: string;
  state: string;
  notes?: string;
  items: OrderItem[];
  subtotal: number;
  gstTotal: number;
  grandTotal: number;
  status: OrderStatus;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AdminUser {
  id: string;
  email: string;
  name: string;
  role: "admin" | "editor";
  passwordHash: string;
  createdAt: string;
}

export interface StoreData {
  version: number;
  updatedAt: string;
  company: CompanyInfo;
  seo: SeoConfig;
  hero: HeroContent;
  tabs: NavTab[];
  categories: Category[];
  products: Product[];
  pages: CustomPage[];
  faqs: FAQItem[];
  orders: OrderInquiry[];
  admins: AdminUser[];
}
