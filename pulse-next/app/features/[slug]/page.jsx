import Link from "next/link";
import { notFound } from "next/navigation";
import { buildMetadata, faqSchema } from "@/lib/seo";
import { FEATURES, getFeatureBySlug } from "@/lib/features-data";
import { getTemplateBySlug } from "@/lib/templates-data";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { ArrowRight, Check } from "lucide-react";

export function generateStaticParams() {
  return FEATURES.map((f) => ({ slug: f.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const feature = getFeatureBySlug(slug);
  if (!feature) {
    return buildMetadata({ title: "Feature Not Found | EzeeTik", description: "", path: "/features", noindex: true });
  }
  return buildMetadata({
    title: feature.seoTitle,
    description: feature.seoDescription,
    path: `/features/${feature.slug}`,
  });
}

export default async function FeatureDetailPage({ params }) {
  const { slug } = await params;
  const feature = getFeatureBySlug(slug);
  if (!feature) notFound();

  const relatedTemplates = (feature.relatedTemplates || [])
    .map((s) => getTemplateBySlug(s))
    .filter(Boolean);

  return (
    <div className="wrap page" style={{ maxWidth: 900 }}>
      {feature.faqs && feature.faqs.length > 0 && <JsonLd data={faqSchema(feature.faqs)} />}
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Features", href: "/features" },
          { name: feature.title, href: `/features/${feature.slug}` },
        ]}
      />

      <header className="page-head">
        <span className="chip cat" style={{ marginBottom: ".7rem" }}>EzeeTik Feature</span>
        <h1>{feature.title}</h1>
        <p style={{ fontSize: "1.08rem" }}>{feature.summary}</p>
        <div style={{ display: "flex", gap: ".7rem", flexWrap: "wrap", marginTop: "1.2rem" }}>
          <Link className="btn btn-p" href="/create">Create Your Free Survey <ArrowRight size={16} aria-hidden="true" /></Link>
          <Link className="btn btn-g" href="/survey-templates">Browse Survey Templates</Link>
        </div>
      </header>

      <section className="card card-p" style={{ marginBottom: "2rem" }}>
        <h2 style={{ fontSize: "1.25rem", marginBottom: ".9rem" }}>Key capabilities included</h2>
        <ul className="check-list">
          {feature.highlights.map((item) => (
            <li key={item}><Check size={16} aria-hidden="true" /> <span>{item}</span></li>
          ))}
        </ul>
      </section>

      <div className="prose-stack">
        {feature.sections.map((sec) => (
          <section key={sec.heading} className="card card-p">
            <h2 style={{ fontSize: "1.35rem", marginBottom: ".55rem" }}>{sec.heading}</h2>
            <p className="muted" style={{ lineHeight: 1.7 }}>{sec.body}</p>
          </section>
        ))}
      </div>

      {feature.faqs && feature.faqs.length > 0 && (
        <section style={{ marginTop: "2.4rem" }}>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Frequently asked questions</h2>
          <div className="faq-list" style={{ margin: 0, maxWidth: "none" }}>
            {feature.faqs.map((faq) => (
              <details key={faq.question} className="card faq-item" open>
                <summary><span>{faq.question}</span></summary>
                <p className="muted">{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>
      )}

      {relatedTemplates.length > 0 && (
        <section style={{ marginTop: "2.4rem" }}>
          <h2 style={{ fontSize: "1.4rem", marginBottom: "1rem" }}>Try this feature with a template</h2>
          <div className="info-grid-2">
            {relatedTemplates.map((tpl) => (
              <Link key={tpl.slug} href={`/survey-templates/${tpl.slug}`} className="card info-card">
                <span className="chip cat">{tpl.category}</span>
                <h3>{tpl.shortTitle}</h3>
                <p className="muted small">{tpl.intro.slice(0, 130)}…</p>
                <span className="info-link">Preview template <ArrowRight size={15} aria-hidden="true" /></span>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
