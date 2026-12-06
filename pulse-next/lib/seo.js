const rawSiteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://www.ezeetik.com";
export const SITE_URL = rawSiteUrl.replace(/\/+$/, "");
export const SITE_NAME = "EzeeTik";
export const SITE_TAGLINE = "Free Online Survey Maker & Shareable Questionnaires";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/opengraph-image`;

/**
 * Normalize a route path into an absolute canonical HTTPS URL without trailing slash
 * (except for the root path) or query parameters.
 */
export function canonicalUrl(path = "/") {
  const clean = String(path || "/").split("?")[0].split("#")[0];
  if (!clean || clean === "/") return SITE_URL;
  const normalized = clean.startsWith("/") ? clean : `/${clean}`;
  return `${SITE_URL}${normalized.replace(/\/+$/, "")}`;
}

/**
 * Build consistent Next.js Metadata objects for public and private pages.
 */
export function buildMetadata({
  title,
  description,
  path = "/",
  type = "website",
  noindex = false,
  keywords,
  publishedTime,
  modifiedTime,
  authors,
  images,
}) {
  const canonical = canonicalUrl(path);
  const ogImages = images && images.length
    ? images
    : [
        {
          url: DEFAULT_OG_IMAGE,
          width: 1200,
          height: 630,
          alt: title,
        },
      ];

  const openGraph = {
    type,
    url: canonical,
    siteName: SITE_NAME,
    title,
    description,
    locale: "en_US",
    images: ogImages,
  };

  if (type === "article") {
    if (publishedTime) openGraph.publishedTime = publishedTime;
    if (modifiedTime) openGraph.modifiedTime = modifiedTime;
    if (authors && authors.length) openGraph.authors = authors;
  }

  return {
    title,
    description,
    ...(keywords && keywords.length ? { keywords } : {}),
    alternates: {
      canonical,
    },
    robots: noindex
      ? {
          index: false,
          follow: false,
          nocache: true,
          googleBot: {
            index: false,
            follow: false,
          },
        }
      : {
          index: true,
          follow: true,
          googleBot: {
            index: true,
            follow: true,
            "max-image-preview": "large",
            "max-snippet": -1,
            "max-video-preview": -1,
          },
        },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImages.map((img) => (typeof img === "string" ? img : img.url)),
    },
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: SITE_URL,
    logo: `${SITE_URL}/logo/Ezeetik%20Survey%20Insights%20Logo%20(1).png`,
    description:
      "EzeeTik is an online survey creation and sharing platform for building interactive surveys, collecting feedback, and viewing live results.",
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${SITE_URL}/discover?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function softwareApplicationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: "EzeeTik Online Survey Maker",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    url: SITE_URL,
    description:
      "Create free online surveys, customize themes and deadlines, share via links, QR codes, or story cards, and analyze live results with CSV export.",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [
      "Interactive visual survey builder",
      "10 supported survey question types",
      "One-tap social sharing and QR codes",
      "Real-time response analytics and CSV export",
      "Survey deadlines and theme customization",
    ],
  };
}

export function breadcrumbSchema(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: canonicalUrl(item.href),
    })),
  };
}

export function faqSchema(faqs) {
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

export function articleSchema({
  title,
  description,
  path,
  authorName,
  publishedAt,
  updatedAt,
  section,
  image,
}) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: title,
    description,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": canonicalUrl(path),
    },
    url: canonicalUrl(path),
    image: image || DEFAULT_OG_IMAGE,
    datePublished: publishedAt,
    dateModified: updatedAt || publishedAt,
    articleSection: section,
    author: {
      "@type": "Organization",
      name: authorName || "EzeeTik Editorial Team",
      url: `${SITE_URL}/about`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/logo/Ezeetik%20Survey%20Insights%20Logo%20(1).png`,
      },
    },
  };
}
