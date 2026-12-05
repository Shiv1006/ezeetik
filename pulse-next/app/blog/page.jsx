import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { ALL_ARTICLES, BLOG_CATEGORIES } from "@/lib/blog-data";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ArrowRight, BookOpen, Clock } from "lucide-react";

export const metadata = buildMetadata({
  title: "EzeeTik Survey Blog | Guides, Questions & Best Practices",
  description:
    "Practical guides on survey design, customer feedback questions, employee satisfaction surveys, student evaluations, market research, and improving response rates.",
  path: "/blog",
});

export default function BlogHubPage() {
  const sorted = [...ALL_ARTICLES].sort((a, b) => (a.publishedAt < b.publishedAt ? 1 : -1));

  return (
    <div className="wrap page">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Blog", href: "/blog" }]} />

      <header className="page-head" style={{ maxWidth: 780 }}>
        <span className="chip cat" style={{ marginBottom: ".7rem" }}>
          <BookOpen size={13} aria-hidden="true" /> Survey Resources &amp; Guides
        </span>
        <h1>Survey design guides, question banks, and practical playbooks</h1>
        <p>
          Explore research-backed survey questions and step-by-step guides for collecting clearer
          customer, employee, student, and market feedback.
        </p>
      </header>

      <nav aria-label="Blog categories" className="blog-cats">
        <Link href="/blog" className="tab on">All Guides ({ALL_ARTICLES.length})</Link>
        {BLOG_CATEGORIES.map((cat) => (
          <Link key={cat.slug} href={`/blog/${cat.slug}`} className="tab">
            {cat.name}
          </Link>
        ))}
      </nav>

      <div className="info-grid-3">
        {sorted.map((art) => (
          <article key={art.slug} className="card info-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".5rem", flexWrap: "wrap" }}>
              <Link href={`/blog/${art.categorySlug}`} className="chip cat">
                {art.category}
              </Link>
              <span className="tiny muted" style={{ display: "inline-flex", alignItems: "center", gap: ".25rem" }}>
                <Clock size={12} aria-hidden="true" /> {art.readingMinutes} min read
              </span>
            </div>
            <h2 style={{ fontSize: "1.2rem", lineHeight: 1.3 }}>
              <Link href={`/blog/${art.categorySlug}/${art.slug}`}>{art.title}</Link>
            </h2>
            <p className="muted small">{art.excerpt}</p>
            <Link href={`/blog/${art.categorySlug}/${art.slug}`} className="info-link">
              Read article <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>
    </div>
  );
}
