import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata } from "@/lib/seo";
import { QUESTION_TYPES } from "@/lib/constants";
import { getTemplateBySlug, SURVEY_TEMPLATES } from "@/lib/templates-data";
import { getArticleByPath } from "@/lib/blog-data";
import Breadcrumbs from "@/components/Breadcrumbs";
import TemplateUseButton from "@/components/TemplateUseButton";
import { ArrowRight, Check, Clock, ListChecks, Users } from "lucide-react";

export function generateStaticParams() {
  return SURVEY_TEMPLATES.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const tpl = getTemplateBySlug(slug);
  if (!tpl) {
    return buildMetadata({ title: "Template Not Found | EzeeTik", description: "", path: "/survey-templates", noindex: true });
  }
  return buildMetadata({
    title: tpl.seoTitle,
    description: tpl.seoDescription,
    path: `/survey-templates/${tpl.slug}`,
  });
}

export default async function TemplateDetailPage({ params }) {
  const { slug } = await params;
  const tpl = getTemplateBySlug(slug);
  if (!tpl) notFound();

  const relatedArticles = (tpl.relatedBlogSlugs || [])
    .map((fullPath) => getArticleByPath(fullPath))
    .filter(Boolean);

  return (
    <div className="wrap page" style={{ maxWidth: 920 }}>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Survey Templates", href: "/survey-templates" },
          { name: tpl.shortTitle, href: `/survey-templates/${tpl.slug}` },
        ]}
      />

      <header className="card card-p" style={{ padding: "2rem", marginBottom: "1.8rem" }}>
        <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap", marginBottom: ".9rem" }}>
          <span className="chip cat">{tpl.category}</span>
          <span className="chip"><ListChecks size={13} aria-hidden="true" /> {tpl.questions.length} questions</span>
          <span className="chip"><Clock size={13} aria-hidden="true" /> ~{tpl.estimatedTime}</span>
          <span className="chip"><Users size={13} aria-hidden="true" /> {tpl.mode} mode</span>
        </div>
        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", marginBottom: ".7rem" }}>{tpl.title}</h1>
        <p className="muted" style={{ fontSize: "1.05rem", lineHeight: 1.7, marginBottom: "1.3rem" }}>
          {tpl.intro}
        </p>
        <p className="small muted" style={{ marginBottom: "1.3rem" }}>
          <strong>Best for:</strong> {tpl.audience}
        </p>
        <div style={{ display: "flex", gap: ".75rem", flexWrap: "wrap" }}>
          <TemplateUseButton template={tpl} />
          <Link className="btn btn-g btn-lg" href="/survey-templates">All templates</Link>
        </div>
      </header>

      <section style={{ marginBottom: "2rem" }}>
        <h2 style={{ fontSize: "1.45rem", marginBottom: "1rem" }}>Included questions preview</h2>
        <div className="prose-stack">
          {tpl.questions.map((q, idx) => (
            <div key={idx} className="card card-p">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".5rem", flexWrap: "wrap", marginBottom: ".5rem" }}>
                <span className="chip">Question {idx + 1}</span>
                <span className="tiny muted">
                  {(QUESTION_TYPES[q.type] && QUESTION_TYPES[q.type].label) || q.type}
                  {q.required ? " · Required" : " · Optional"}
                </span>
              </div>
              <h3 style={{ fontSize: "1.1rem", marginBottom: ".65rem" }}>{q.text}</h3>
              {q.options && q.options.length > 0 && (
                <div style={{ display: "flex", gap: ".45rem", flexWrap: "wrap" }}>
                  {q.options.map((opt) => (
                    <span key={opt} className="chip" style={{ background: "var(--surface2)", color: "var(--ink)" }}>{opt}</span>
                  ))}
                </div>
              )}
              {q.type === "rating" && <p className="tiny muted">Scale: 1 to 5 stars</p>}
              {q.type === "nps" && <p className="tiny muted">Scale: 0 (Not likely) to 10 (Very likely)</p>}
              {q.type === "yesno" && <p className="tiny muted">Options: Yes / No</p>}
              {q.type === "longtext" && <p className="tiny muted">Open-ended written response box</p>}
            </div>
          ))}
        </div>
      </section>

      <div className="info-grid-2" style={{ marginBottom: "2rem" }}>
        <section className="card card-p">
          <h2 style={{ fontSize: "1.25rem", marginBottom: ".8rem" }}>When to use this template</h2>
          <ul className="check-list">
            {tpl.whenToUse.map((item) => (
              <li key={item}><Check size={15} aria-hidden="true" /> <span>{item}</span></li>
            ))}
          </ul>
        </section>

        <section className="card card-p">
          <h2 style={{ fontSize: "1.25rem", marginBottom: ".8rem" }}>Tips for higher response rates</h2>
          <ul className="check-list">
            {tpl.bestPractices.map((item) => (
              <li key={item}><Check size={15} aria-hidden="true" /> <span>{item}</span></li>
            ))}
          </ul>
        </section>
      </div>

      {relatedArticles.length > 0 && (
        <section style={{ marginBottom: "2rem" }}>
          <h2 style={{ fontSize: "1.35rem", marginBottom: "1rem" }}>Related survey guides</h2>
          <div className="info-grid-2">
            {relatedArticles.map((art) => (
              <Link key={art.slug} href={`/blog/${art.categorySlug}/${art.slug}`} className="card info-card">
                <span className="chip">{art.category}</span>
                <h3>{art.title}</h3>
                <p className="muted small">{art.excerpt}</p>
                <span className="info-link">Read guide <ArrowRight size={15} aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
