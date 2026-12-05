import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { SURVEY_TEMPLATES } from "@/lib/templates-data";
import Breadcrumbs from "@/components/Breadcrumbs";
import { ArrowRight, Clock, ListChecks } from "lucide-react";

export const metadata = buildMetadata({
  title: "Free Online Survey Templates | Ready-to-Use Questionnaires - EzeeTik",
  description:
    "Browse free online survey templates for customer feedback, employee satisfaction, student evaluations, product research, events, market research, and websites.",
  path: "/survey-templates",
});

export default function SurveyTemplatesPage() {
  return (
    <div className="wrap page">
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Survey Templates", href: "/survey-templates" },
        ]}
      />

      <header className="page-head" style={{ maxWidth: 780 }}>
        <span className="chip cat" style={{ marginBottom: ".7rem" }}>Template Library</span>
        <h1>Free online survey templates for every feedback goal</h1>
        <p>
          Preview thoughtfully written survey templates for teams, educators, marketers, and product
          builders. Open any template to inspect every question and load it into the EzeeTik
          builder in one click.
        </p>
      </header>

      <div className="info-grid-3">
        {SURVEY_TEMPLATES.map((tpl) => (
          <article key={tpl.slug} className="card info-card">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: ".5rem", flexWrap: "wrap" }}>
              <span className="chip cat">{tpl.category}</span>
              <span className="tiny muted" style={{ display: "inline-flex", alignItems: "center", gap: ".25rem" }}>
                <Clock size={13} aria-hidden="true" /> ~{tpl.estimatedTime}
              </span>
            </div>
            <h2 style={{ fontSize: "1.25rem", marginTop: ".35rem" }}>{tpl.shortTitle}</h2>
            <p className="muted small">{tpl.intro.slice(0, 150)}…</p>
            <div className="tiny muted" style={{ display: "flex", alignItems: "center", gap: ".35rem", marginTop: "auto", paddingTop: ".5rem" }}>
              <ListChecks size={14} aria-hidden="true" /> {tpl.questions.length} pre-written questions
            </div>
            <Link href={`/survey-templates/${tpl.slug}`} className="info-link">
              Preview &amp; use template <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>

      <section className="sec">
        <div className="card card-p" style={{ padding: "2rem" }}>
          <h2 style={{ fontSize: "1.45rem", marginBottom: ".6rem" }}>
            How to customize an EzeeTik survey template
          </h2>
          <p className="muted" style={{ maxWidth: "50rem", lineHeight: 1.7 }}>
            Each template is designed to stay concise—between 4 and 6 high-signal questions—so
            respondents finish quickly on mobile. After clicking <strong>Use This Template</strong>,
            you can edit question wording, toggle required fields, change the visual theme, set a
            closing deadline, and publish your shareable link or QR code.
          </p>
          <div style={{ display: "flex", gap: ".7rem", flexWrap: "wrap", marginTop: "1.2rem" }}>
            <Link className="btn btn-p" href="/create">Start from scratch</Link>
            <Link className="btn btn-g" href="/blog/survey-design/how-to-write-effective-survey-questions">
              Read: How to Write Effective Survey Questions
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
