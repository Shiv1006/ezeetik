import { canonicalUrl } from "@/lib/seo";
import { FEATURES } from "@/lib/features-data";
import { SURVEY_TEMPLATES } from "@/lib/templates-data";
import { ALL_ARTICLES, BLOG_CATEGORIES } from "@/lib/blog-data";
import { fetchPublishedSurveysServer } from "@/lib/server-data";

export const revalidate = 3600;

export default async function sitemap() {
  const now = new Date();

  const staticRoutes = [
    { url: canonicalUrl("/"), lastModified: now, changeFrequency: "daily", priority: 1.0 },
    { url: canonicalUrl("/discover"), lastModified: now, changeFrequency: "hourly", priority: 0.9 },
    { url: canonicalUrl("/features"), lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: canonicalUrl("/survey-templates"), lastModified: now, changeFrequency: "weekly", priority: 0.9 },
    { url: canonicalUrl("/blog"), lastModified: now, changeFrequency: "weekly", priority: 0.85 },
    { url: canonicalUrl("/about"), lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: canonicalUrl("/contact"), lastModified: now, changeFrequency: "monthly", priority: 0.5 },
    { url: canonicalUrl("/privacy-policy"), lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: canonicalUrl("/terms"), lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: canonicalUrl("/disclaimer"), lastModified: now, changeFrequency: "yearly", priority: 0.4 },
    { url: canonicalUrl("/community-guidelines"), lastModified: now, changeFrequency: "yearly", priority: 0.4 },
  ];

  const featureRoutes = FEATURES.map((f) => ({
    url: canonicalUrl(`/features/${f.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const templateRoutes = SURVEY_TEMPLATES.map((t) => ({
    url: canonicalUrl(`/survey-templates/${t.slug}`),
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const blogCategoryRoutes = BLOG_CATEGORIES.map((c) => ({
    url: canonicalUrl(`/blog/${c.slug}`),
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.75,
  }));

  const blogArticleRoutes = ALL_ARTICLES.map((a) => ({
    url: canonicalUrl(`/blog/${a.categorySlug}/${a.slug}`),
    lastModified: new Date(a.updatedAt || a.publishedAt),
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  let publicSurveyRoutes = [];
  let creatorRoutes = [];
  try {
    const { surveys } = await fetchPublishedSurveysServer({ revalidate: 3600 });
    const validSurveys = surveys.filter(
      (s) => s.status === "published" && s.slug && Array.isArray(s.questions) && s.questions.length > 0
    );

    publicSurveyRoutes = validSurveys.map((s) => ({
      url: canonicalUrl(`/s/${s.slug}`),
      lastModified: new Date(s.createdAt || now),
      changeFrequency: "weekly",
      priority: 0.65,
    }));

    const seenCreators = new Set();
    for (const s of validSurveys) {
      if (s.creator && s.creator !== "unknown" && !seenCreators.has(s.creator)) {
        seenCreators.add(s.creator);
        creatorRoutes.push({
          url: canonicalUrl(`/profile/${encodeURIComponent(s.creator)}`),
          lastModified: now,
          changeFrequency: "weekly",
          priority: 0.55,
        });
      }
    }
  } catch {
    // Graceful fallback if Supabase is unreachable during build
  }

  return [
    ...staticRoutes,
    ...featureRoutes,
    ...templateRoutes,
    ...blogCategoryRoutes,
    ...blogArticleRoutes,
    ...publicSurveyRoutes,
    ...creatorRoutes,
  ];
}
