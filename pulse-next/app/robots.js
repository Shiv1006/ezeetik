import { SITE_URL } from "@/lib/seo";

export default function robots() {
  return {
    rules: [
      {
        userAgent: "*",
        allow: [
          "/",
          "/discover",
          "/features",
          "/survey-templates",
          "/blog",
          "/about",
          "/contact",
          "/privacy-policy",
          "/terms",
          "/disclaimer",
          "/community-guidelines",
          "/s/",
          "/peek/",
          "/profile/",
        ],
        disallow: [
          "/dashboard",
          "/create",
          "/builder/",
          "/results/",
          "/api/",
        ],
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
    host: SITE_URL,
  };
}
