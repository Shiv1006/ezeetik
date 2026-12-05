import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { BLOG_CATEGORIES, getArticlesByCategory, getCategoryBySlug } from "@/lib/blog-data";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ArrowRight, Clock } from "lucide-react";

export function generateStaticParams() {
  return BLOG_CATEGORIES.map((c) => ({ category: c.slug }));
}

export async function generateMetadata({ params }) {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) {
    return buildMetadata({ title: "Category Not Found | EzeeTik", description: "", path: "/blog", noindex: true });
  }
  return buildMetadata({
    title: cat.seoTitle,
    description: cat.seoDescription,
    path: `/blog/${cat.slug}`,
  });
}

export default async function BlogCategoryPage({ params }) {
  const { category } = await params;
  const cat = getCategoryBySlug(category);
  if (!cat) notFound();

  const articles = getArticlesByCategory(cat.slug);

  return (
    <div className="wrap page">
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
          { name: cat.name, href: `/blog/${cat.slug}` },
        ]}
      />

      <header className="page-head" style={{ maxWidth: 760 }}>
        <span className="chip cat" style={{ marginBottom: ".7rem" }}>Blog Category</span>
        <h1>{cat.name}</h1>
        <p>{cat.description}</p>
      </header>

      <nav aria-label="Blog categories" className="blog-cats">
        <Link href="/blog" className="tab">All Guides</Link>
        {BLOG_CATEGORIES.map((c) => (
          <Link key={c.slug} href={`/blog/${c.slug}`} className={`tab ${c.slug === cat.slug ? "on" : ""}`}>
            {c.name}
          </Link>
        ))}
      </nav>

      <div className="info-grid-3">
        {articles.map((art) => (
          <article key={art.slug} className="card info-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".5rem" }}>
              <span className="chip cat">{art.category}</span>
              <span className="tiny muted" style={{ display: "inline-flex", alignItems: "center", gap: ".25rem" }}>
                <Clock size={12} aria-hidden="true" /> {art.readingMinutes} min read
              </span>
            </div>
            <h2 style={{ fontSize: "1.22rem", lineHeight: 1.3 }}>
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
