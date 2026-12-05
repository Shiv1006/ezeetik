import Link from "next/link";
import { notFound } from "next/navigation";
import { articleSchema, buildMetadata, faqSchema } from "@/lib/seo";
import { ALL_ARTICLES, getArticleBySlug, getRelatedArticles } from "@/lib/blog-data";
import { getTemplateBySlug } from "@/lib/templates-data";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { ArrowRight, Calendar, Clock, LayoutTemplate, UserRound } from "lucide-react";

export function generateStaticParams() {
  return ALL_ARTICLES.map((a) => ({
    category: a.categorySlug,
    slug: a.slug,
  }));
}

export async function generateMetadata({ params }) {
  const { category, slug } = await params;
  const article = getArticleBySlug(category, slug);
  if (!article) {
    return buildMetadata({ title: "Article Not Found | EzeeTik", description: "", path: "/blog", noindex: true });
  }
  return buildMetadata({
    title: article.seoTitle,
    description: article.seoDescription,
    path: `/blog/${article.categorySlug}/${article.slug}`,
    type: "article",
    keywords: article.tags,
    publishedTime: article.publishedAt,
    modifiedTime: article.updatedAt,
    authors: [article.author.name],
  });
}

export default async function BlogArticlePage({ params }) {
  const { category, slug } = await params;
  const article = getArticleBySlug(category, slug);
  if (!article) notFound();

  const path = `/blog/${article.categorySlug}/${article.slug}`;
  const relatedTemplate = article.relatedTemplateSlug
    ? getTemplateBySlug(article.relatedTemplateSlug)
    : null;
  const relatedArticles = getRelatedArticles(article);

  const schemas = [
    articleSchema({
      title: article.title,
      description: article.seoDescription,
      path,
      authorName: article.author.name,
      publishedAt: article.publishedAt,
      updatedAt: article.updatedAt,
      section: article.category,
    }),
  ];
  if (article.faqs && article.faqs.length > 0) {
    schemas.push(faqSchema(article.faqs));
  }

  return (
    <article className="wrap page" style={{ maxWidth: 860 }}>
      <JsonLd data={schemas} />
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Blog", href: "/blog" },
          { name: article.category, href: `/blog/${article.categorySlug}` },
          { name: article.title, href: path },
        ]}
      />

      <header className="article-head">
        <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap", marginBottom: ".9rem" }}>
          <Link href={`/blog/${article.categorySlug}`} className="chip cat">{article.category}</Link>
          <span className="chip"><Clock size={12} aria-hidden="true" /> {article.readingMinutes} min read</span>
        </div>
        <h1>{article.title}</h1>
        <p className="article-excerpt muted">{article.excerpt}</p>
        <div className="article-meta tiny muted">
          <span><UserRound size={13} aria-hidden="true" /> {article.author.name}</span>
          <span>·</span>
          <span>
            <Calendar size={13} aria-hidden="true" /> Updated{" "}
            <time dateTime={article.updatedAt}>{article.updatedAt}</time>
          </span>
        </div>
      </header>

      <div className="prose-stack">
        {article.sections.map((sec) => (
          <section key={sec.heading} className="card card-p article-sec">
            <h2>{sec.heading}</h2>
            {sec.paragraphs &&
              sec.paragraphs.map((p, idx) => (
                <p key={idx} className="muted">{p}</p>
              ))}
            {sec.list && (
              <ul className="bullet-list">
                {sec.list.map((item, idx) => (
                  <li key={idx}>{item}</li>
                ))}
              </ul>
            )}
            {sec.table && (
              <div className="table-wrap">
                <table>
                  <thead>
                    <tr>
                      {sec.table.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {sec.table.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td key={cIdx}>{cell}</td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        ))}

        {article.faqs && article.faqs.length > 0 && (
          <section className="card card-p article-sec">
            <h2>Frequently asked questions</h2>
            <div className="faq-list" style={{ margin: 0, maxWidth: "none" }}>
              {article.faqs.map((faq) => (
                <details key={faq.question} className="faq-inline" open>
                  <summary>{faq.question}</summary>
                  <p className="muted">{faq.answer}</p>
                </details>
              ))}
            </div>
          </section>
        )}

        {relatedTemplate && (
          <section className="card card-p" style={{ background: "var(--surface2)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
              <div>
                <span className="chip cat" style={{ marginBottom: ".45rem" }}>
                  <LayoutTemplate size={12} aria-hidden="true" /> Ready-to-Use Template
                </span>
                <h2 style={{ fontSize: "1.3rem", marginBottom: ".3rem" }}>{relatedTemplate.title}</h2>
                <p className="muted small" style={{ maxWidth: "36rem" }}>
                  Skip manual setup—preview our {relatedTemplate.questions.length}-question{" "}
                  {relatedTemplate.shortTitle.toLowerCase()} template and customize it in EzeeTik.
                </p>
              </div>
              <Link className="btn btn-p" href={`/survey-templates/${relatedTemplate.slug}`}>
                Preview Template <ArrowRight size={15} aria-hidden="true" />
              </Link>
            </div>
          </section>
        )}

        <section className="cta" style={{ padding: "2.6rem 1.5rem" }}>
          <h2 style={{ fontSize: "clamp(1.5rem, 3vw, 2.2rem)" }}>
            Put this guide into practice with EzeeTik
          </h2>
          <p>
            Create a free online survey, share via link or QR code, and inspect live analytics.
          </p>
          <div style={{ display: "flex", gap: ".7rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link className="btn btn-p" href="/create">
              Create Your Free Survey <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <Link
              className="btn"
              href="/survey-templates"
              style={{ background: "rgba(255,255,255,.12)", color: "#fff", border: "1px solid rgba(255,255,255,.25)" }}
            >
              Browse Templates
            </Link>
          </div>
        </section>

        {relatedArticles.length > 0 && (
          <section style={{ marginTop: "1rem" }}>
            <h2 style={{ fontSize: "1.4rem", marginBottom: "1rem" }}>Related guides</h2>
            <div className="info-grid-2">
              {relatedArticles.map((rel) => (
                <Link key={rel.slug} href={`/blog/${rel.categorySlug}/${rel.slug}`} className="card info-card">
                  <span className="chip">{rel.category}</span>
                  <h3 style={{ fontSize: "1.1rem" }}>{rel.title}</h3>
                  <p className="muted small">{rel.excerpt}</p>
                  <span className="info-link">Read article <ArrowRight size={15} aria-hidden="true" /></span>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </article>
  );
}
