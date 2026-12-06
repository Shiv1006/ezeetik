import Link from "next/link";
import { buildMetadata, organizationSchema } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { ArrowRight, Check } from "lucide-react";

export const metadata = buildMetadata({
  title: "About EzeeTik | Online Survey Creation & Sharing Platform",
  description:
    "Learn about EzeeTik—an online survey maker built to help creators, teams, educators, and researchers build clean questionnaires, share effortlessly, and understand live feedback.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="wrap page" style={{ maxWidth: 880 }}>
      <JsonLd data={organizationSchema()} />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "About", href: "/about" }]} />

      <header className="page-head">
        <span className="chip cat" style={{ marginBottom: ".7rem" }}>About EzeeTik</span>
        <h1>Making online surveys effortless to build and easy to answer</h1>
        <p style={{ fontSize: "1.08rem" }}>
          EzeeTik is an online survey creation and sharing platform designed for clarity, speed,
          and high completion rates on mobile and desktop browsers.
        </p>
      </header>

      <div className="prose-stack">
        <section className="card card-p">
          <h2 style={{ fontSize: "1.35rem", marginBottom: ".6rem" }}>Why we built EzeeTik</h2>
          <p className="muted" style={{ lineHeight: 1.75 }}>
            Most people give up on surveys before finishing them—not because they have nothing to
            say, but because clunky forms, tiny checkboxes, and mandatory sign-in screens get in the
            way. EzeeTik focuses on the essentials: a clean visual builder for creators and a
            distraction-free, one-question-at-a-time experience for respondents.
          </p>
        </section>

        <section className="card card-p">
          <h2 style={{ fontSize: "1.35rem", marginBottom: ".8rem" }}>What EzeeTik offers today</h2>
          <ul className="check-list">
            <li>
              <Check size={16} aria-hidden="true" />
              <span>
                <strong>Visual Survey Builder:</strong> Draft questions with autosave, 6 visual
                themes, required toggles, and optional closing deadlines.
              </span>
            </li>
            <li>
              <Check size={16} aria-hidden="true" />
              <span>
                <strong>10 Question Types:</strong> Single choice, multiple choice, Yes/No, dropdown,
                5-star rating, NPS (0–10), short text, long text, number, and email.
              </span>
            </li>
            <li>
              <Check size={16} aria-hidden="true" />
              <span>
                <strong>One-Tap Sharing:</strong> Direct URLs, WhatsApp, Telegram, X, Facebook,
                LinkedIn, Email, SMS, scannable QR codes, and downloadable PNG share cards.
              </span>
            </li>
            <li>
              <Check size={16} aria-hidden="true" />
              <span>
                <strong>Live Results &amp; CSV Export:</strong> Real-time response totals, completion
                times, 7-day trends, NPS categorization, and structured CSV downloads.
              </span>
            </li>
            <li>
              <Check size={16} aria-hidden="true" />
              <span>
                <strong>Free Templates &amp; Educational Guides:</strong> Practical templates and
                research guides for customer feedback, employee satisfaction, education, and product
                discovery.
              </span>
            </li>
          </ul>
        </section>

        <section className="card card-p">
          <h2 style={{ fontSize: "1.35rem", marginBottom: ".6rem" }}>Privacy-minded participation</h2>
          <p className="muted" style={{ lineHeight: 1.75 }}>
            Respondents never need an EzeeTik account to answer a published survey. Public result
            previews only display aggregated choice counts and numeric averages—open-ended written
            answers stay private to the survey owner inside their results dashboard.
          </p>
        </section>

        <section className="card card-p" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem", flexWrap: "wrap" }}>
          <div>
            <h2 style={{ fontSize: "1.25rem", marginBottom: ".25rem" }}>Questions or feedback?</h2>
            <p className="muted small">Reach out to us anytime or explore our community guidelines.</p>
          </div>
          <div style={{ display: "flex", gap: ".6rem", flexWrap: "wrap" }}>
            <Link className="btn btn-p" href="/contact">Contact EzeeTik <ArrowRight size={15} aria-hidden="true" /></Link>
            <Link className="btn btn-g" href="/survey-templates">Explore Templates</Link>
          </div>
        </section>
      </div>
    </div>
  );
}
