import { BLOG_ARTICLES_PART_1 } from "./blog-articles-1";
import { BLOG_ARTICLES_PART_2 } from "./blog-articles-2";
import { BLOG_ARTICLES_PART_3 } from "./blog-articles-3";

export const BLOG_CATEGORIES = [
  {
    slug: "survey-design",
    name: "Survey Design",
    seoTitle: "Survey Design Best Practices & Question Writing Guides | EzeeTik Blog",
    seoDescription:
      "Learn how to write unbiased survey questions, design anonymous questionnaires, and balance open-ended vs closed-ended formats.",
    description:
      "Methodology guides on writing clear questions, reducing response bias, and designing surveys people finish.",
  },
  {
    slug: "customer-feedback",
    name: "Customer Feedback",
    seoTitle: "Customer Feedback, CSAT & NPS Survey Guides | EzeeTik Blog",
    seoDescription:
      "Explore customer feedback survey questions, CSAT and NPS examples, product research prompts, and website UX survey guides.",
    description:
      "Actionable question banks and playbooks for measuring customer satisfaction, product feedback, and website UX.",
  },
  {
    slug: "employee-surveys",
    name: "Employee Surveys",
    seoTitle: "Employee Satisfaction & Engagement Survey Guides | EzeeTik Blog",
    seoDescription:
      "Practical employee satisfaction question banks and pulse survey guides for HR teams, managers, and remote organizations.",
    description:
      "Question banks and best practices for employee satisfaction check-ins, pulse checks, and workplace engagement.",
  },
  {
    slug: "student-surveys",
    name: "Student Surveys",
    seoTitle: "Student Feedback & Course Evaluation Guides | EzeeTik Blog",
    seoDescription:
      "Classroom and course evaluation survey guides for teachers, professors, and workshop facilitators.",
    description:
      "Tips and question lists for gathering honest mid-term and end-of-course feedback from students.",
  },
  {
    slug: "market-research",
    name: "Market Research",
    seoTitle: "Market Research Survey Examples & Guides | EzeeTik Blog",
    seoDescription:
      "Discover market research survey examples and questionnaires for audience discovery, positioning, and concept validation.",
    description:
      "Structured questionnaire examples for validating demand, buyer criteria, and market positioning.",
  },
  {
    slug: "survey-guides",
    name: "Survey Guides",
    seoTitle: "Online Survey Creation & Response Rate Guides | EzeeTik Blog",
    seoDescription:
      "Step-by-step tutorials for creating free online surveys, improving response rates, and running post-event evaluations.",
    description:
      "Step-by-step tutorials on creating free surveys, boosting completion rates, and collecting event feedback.",
  },
];

export const ALL_ARTICLES = [
  ...BLOG_ARTICLES_PART_1,
  ...BLOG_ARTICLES_PART_2,
  ...BLOG_ARTICLES_PART_3,
].filter((a) => a.status === "published");

export function getCategoryBySlug(slug) {
  return BLOG_CATEGORIES.find((c) => c.slug === slug) || null;
}

export function getArticlesByCategory(categorySlug) {
  return ALL_ARTICLES.filter((a) => a.categorySlug === categorySlug);
}

export function getArticleBySlug(categorySlug, slug) {
  return ALL_ARTICLES.find((a) => a.categorySlug === categorySlug && a.slug === slug) || null;
}

export function getArticleByPath(fullPath) {
  const [cat, slug] = String(fullPath || "").split("/");
  return getArticleBySlug(cat, slug);
}

export function getRelatedArticles(article) {
  if (!article || !Array.isArray(article.relatedSlugs)) return [];
  return article.relatedSlugs.map((p) => getArticleByPath(p)).filter(Boolean);
}
