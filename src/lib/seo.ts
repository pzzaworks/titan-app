import type { Metadata } from "next";

export const seoConfig = {
  siteUrl: "https://titan.pzza.works",
  /** Previous domain; it redirects here until its registration runs out */
  retiredDomain: "titandefi.org",
  // "Titan" alone collides with many crypto brands, so the distinctive
  // "Titan DeFi" is the name everywhere (title, og:site_name, schema) and the
  // short forms are only declared as alternate names. Titles and the schema
  // alternateName use "Titan DeFi (Sepolia testnet)" so answer engines never
  // read the app as a mainnet product.
  siteName: "Titan DeFi",
  siteAlternateNames: ["Titan DeFi (Sepolia testnet)", "Titan", "titan.pzza.works"],
  siteTitle: "Titan DeFi (Sepolia testnet): Swap, Stake and Borrow",
  siteDescription:
    "Titan DeFi is an experimental DeFi app on Ethereum Sepolia that brings swaps, liquidity, staking, borrowing, governance, sTITAN, and faucet flows into one interface.",
  defaultKeywords: [
    "defi",
    "ethereum",
    "sepolia",
    "swap",
    "liquidity",
    "staking",
    "governance",
    "uniswap v4",
    "titan",
    "web3",
    "decentralized finance",
    "testnet",
  ],
  titleTemplate: "%s | Titan DeFi (Sepolia testnet)",
  defaultOgImage: {
    url: "/og-image.png",
    width: 1200,
    height: 630,
    alt: "Titan DeFi",
  },
  githubUrl: "https://github.com/pzzaworks/titan-app",
  twitterUrl: "https://x.com/pzzaworks",
  twitterHandle: "@pzzaworks",
} as const;

export interface PageMetadataConfig {
  title?: string;
  description: string;
  /**
   * Route path used for the canonical and og:url. Omit it only for pages that
   * have no URL of their own (the 404 page), which then get no canonical.
   */
  path?: string;
  keywords?: string[];
  noIndex?: boolean;
  /**
   * Static OG image to use instead of the per-page generated card. Set on the
   * home route so it keeps the original brand og-image.
   */
  ogImage?: string;
}

function buildUrl(path: string): string {
  if (path === "/") {
    return seoConfig.siteUrl;
  }

  return `${seoConfig.siteUrl}${path}`;
}

/**
 * Resolves the title for the page-level `<title>` metadata field.
 *
 * When a page-specific title is provided we return a plain string so the root
 * layout title template ("%s | Titan DeFi") appends the brand automatically and
 * we never double up the suffix. When no title is given (the home route) we use
 * an absolute title so the template is bypassed and the brand is not repeated.
 */
function resolveTitle(title?: string): NonNullable<Metadata["title"]> {
  if (!title) {
    return { absolute: seoConfig.siteTitle };
  }

  return title;
}

/**
 * Computes the fully expanded title for OpenGraph and Twitter cards. These
 * fields do not inherit the layout title template, so the brand suffix is added
 * here to keep social previews consistent with the page title.
 */
function buildSocialTitle(title?: string): string {
  if (!title) {
    return seoConfig.siteTitle;
  }

  return seoConfig.titleTemplate.replace("%s", title);
}

export function createPageMetadata({
  title,
  description,
  path,
  keywords = [],
  noIndex = false,
  ogImage,
}: PageMetadataConfig): Metadata {
  const url = path ? buildUrl(path) : undefined;
  const pageTitle = resolveTitle(title);
  const socialTitle = buildSocialTitle(title);
  const ogImages = ogImage ? [{ url: ogImage, width: 1200, height: 630 }] : undefined;

  return {
    title: pageTitle,
    description,
    keywords: [...seoConfig.defaultKeywords, ...keywords],
    alternates: {
      // null explicitly clears any inherited canonical, so a page without its
      // own URL (the 404 page) never claims one.
      canonical: path ?? null,
    },
    robots: noIndex
      ? {
          index: false,
          follow: false,
          googleBot: {
            index: false,
            follow: false,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
          },
        }
      : undefined,
    openGraph: {
      type: "website",
      locale: "en_US",
      ...(url ? { url } : {}),
      siteName: seoConfig.siteName,
      title: socialTitle,
      description,
      // Only set images for pages that opt into a static OG (the home route);
      // other pages omit it so their file-convention opengraph-image card wins.
      ...(ogImages ? { images: ogImages } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      creator: seoConfig.twitterHandle,
      ...(ogImage ? { images: [ogImage] } : {}),
    },
  };
}

export interface SitemapRoute {
  path: string;
  priority: number;
  changeFrequency:
    | "always"
    | "hourly"
    | "daily"
    | "weekly"
    | "monthly"
    | "yearly"
    | "never";
  /**
   * Files that render the route's content, relative to the project root. The
   * sitemap uses the latest of their recorded modification dates (from the
   * lastmod manifest) as the URL's lastModified. Keep this list in sync with
   * SOURCES in scripts/sitemap-lastmod.mjs.
   */
  sourceFiles: readonly string[];
}

export const sitemapRoutes: SitemapRoute[] = [
  {
    path: "/",
    priority: 1,
    changeFrequency: "weekly",
    sourceFiles: [
      "src/app/page.tsx",
      "src/components/pages/HomePage.tsx",
      "src/components/pages/HomeFaq.tsx",
      "src/components/pages/home-faq.ts",
    ],
  },
  { path: "/swap", priority: 0.9, changeFrequency: "weekly", sourceFiles: ["src/app/swap/page.tsx"] },
  {
    path: "/liquidity",
    priority: 0.9,
    changeFrequency: "weekly",
    sourceFiles: ["src/app/liquidity/page.tsx", "src/components/pages/LiquidityPage.tsx"],
  },
  { path: "/earn", priority: 0.8, changeFrequency: "weekly", sourceFiles: ["src/app/earn/page.tsx"] },
  { path: "/stitan", priority: 0.8, changeFrequency: "weekly", sourceFiles: ["src/app/stitan/page.tsx"] },
  {
    path: "/borrow",
    priority: 0.8,
    changeFrequency: "weekly",
    sourceFiles: ["src/app/borrow/page.tsx", "src/components/pages/BorrowPage.tsx"],
  },
  {
    path: "/governance",
    priority: 0.8,
    changeFrequency: "weekly",
    sourceFiles: ["src/app/governance/page.tsx", "src/components/pages/GovernancePage.tsx"],
  },
  {
    path: "/faucet",
    priority: 0.7,
    changeFrequency: "weekly",
    sourceFiles: ["src/app/faucet/page.tsx", "src/components/pages/FaucetPage.tsx"],
  },
];

/**
 * JSON-LD value type. Schema.org nodes are nested trees of strings, numbers,
 * arrays, and child nodes, so this is the smallest precise shape that covers
 * every structured-data object we emit without resorting to `any`.
 */
export type JsonLdValue =
  | string
  | number
  | boolean
  | JsonLdNode
  | JsonLdValue[];

export interface JsonLdNode {
  [key: string]: JsonLdValue;
}

// Shared entity ids. pzzaworks (the studio) is described in full on pzza.works;
// every product site repeats the same compact node under the same @id so
// search engines merge it into one entity instead of a separate one per site.
const organizationId = "https://pzza.works/#organization";
const websiteId = `${seoConfig.siteUrl}/#website`;
const applicationId = `${seoConfig.siteUrl}/#app`;

/** pzzaworks, the studio that publishes Titan DeFi. */
const studioOrganization: JsonLdNode = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": organizationId,
  name: "pzzaworks",
  url: "https://pzza.works",
  logo: "https://pzza.works/icon-512.png",
  sameAs: ["https://github.com/pzzaworks", "https://x.com/pzzaworks"],
};

/**
 * Root structured data shared across every page: the studio Organization, the
 * WebSite, and the WebApplication describing the Titan dApp.
 */
export function buildSchemaGraph(): JsonLdNode[] {
  return [
    studioOrganization,
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": websiteId,
      name: seoConfig.siteName,
      alternateName: [...seoConfig.siteAlternateNames],
      url: seoConfig.siteUrl,
      description: seoConfig.siteDescription,
      publisher: { "@id": organizationId },
    },
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      "@id": applicationId,
      name: seoConfig.siteName,
      alternateName: [...seoConfig.siteAlternateNames],
      applicationCategory: "FinanceApplication",
      disambiguatingDescription:
        "An experimental DeFi app on the Ethereum Sepolia testnet that uses test tokens only. Not related to other products called Titan.",
      operatingSystem: "Web",
      url: seoConfig.siteUrl,
      description: seoConfig.siteDescription,
      sameAs: [seoConfig.githubUrl],
      isPartOf: { "@id": websiteId },
      publisher: { "@id": organizationId },
      author: { "@id": organizationId },
      creator: { "@id": organizationId },
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
    },
  ];
}

export interface FaqItem {
  question: string;
  answer: string;
}

/**
 * Builds FAQPage structured data. The question and answer text must match the
 * visible FAQ content exactly, since Google requires the markup and the
 * on-page text to be identical for rich-result eligibility.
 */
export function buildFaqSchema(items: FaqItem[]): JsonLdNode {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export interface PageSchemaConfig {
  /** Breadcrumb label for the current page, e.g. "Swap". */
  name: string;
  /** Route path of the current page, e.g. "/swap". */
  path: string;
  /** Optional feature description rendered as a Service node. */
  feature?: {
    name: string;
    description: string;
  };
}

/**
 * Builds the per-page structured data: a BreadcrumbList rooting the page under
 * the home page and, when provided, a Service node describing the dApp feature.
 * No ratings or review data are emitted to keep the markup accurate.
 */
export function buildPageSchemaGraph({
  name,
  path,
  feature,
}: PageSchemaConfig): JsonLdNode[] {
  const url = buildUrl(path);

  const breadcrumb: JsonLdNode = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: seoConfig.siteUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name,
        item: url,
      },
    ],
  };

  const nodes: JsonLdNode[] = [breadcrumb];

  if (feature) {
    nodes.push({
      "@context": "https://schema.org",
      "@type": "Service",
      name: feature.name,
      description: feature.description,
      url,
      serviceType: "Decentralized finance",
      areaServed: "Ethereum Sepolia testnet",
      provider: { "@id": organizationId },
      isPartOf: { "@id": websiteId },
    });
  }

  return nodes;
}
