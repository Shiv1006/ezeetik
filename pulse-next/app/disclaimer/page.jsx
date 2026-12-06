import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = buildMetadata({
  title: "Disclaimer | EzeeTik",
  description:
    "Read the EzeeTik platform disclaimer regarding user-generated surveys, educational content, and analytics accuracy.",
  path: "/disclaimer",
});

export default function DisclaimerPage() {
  return (
    <div className="wrap page" style={{ maxWidth: 860 }}>
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Disclaimer", href: "/disclaimer" }]} />

      <header className="page-head">
        <span className="chip cat" style={{ marginBottom: ".7rem" }}>Legal</span>
        <h1>Disclaimer</h1>
        <p>Last updated: December 2026</p>
      </header>

      <div className="prose-stack">
        <section className="card card-p">
          <h2 style={{ fontSize: "1.3rem", marginBottom: ".55rem" }}>1. User-Generated Surveys</h2>
          <p className="muted" style={{ lineHeight: 1.75 }}>
            Surveys, quizzes, and polls hosted under <span className="code">/s/</span> and{" "}
            <span className="code">/profile/</span> are created by independent EzeeTik users.
            Opinions, questions, claims, or links appearing within user-created surveys belong
            solely to their respective creators and do not represent endorsements by EzeeTik.
          </p>
        </section>

        <section className="card card-p">
          <h2 style={{ fontSize: "1.3rem", marginBottom: ".55rem" }}>2. Educational Guides &amp; Templates</h2>
          <p className="muted" style={{ lineHeight: 1.75 }}>
            Articles in our <Link href="/blog" style={{ color: "var(--accent1)", fontWeight: 600 }}>Blog</Link>{" "}
            and <Link href="/survey-templates" style={{ color: "var(--accent1)", fontWeight: 600 }}>Survey Templates</Link>{" "}
            are provided for general informational and productivity purposes. They do not constitute
            legal, HR, medical, or academic compliance advice. Organizations running regulated
            studies should review questions with their internal advisors.
          </p>
        </section>

        <section className="card card-p">
          <h2 style={{ fontSize: "1.3rem", marginBottom: ".55rem" }}>3. No Guarantee of Specific Outcomes</h2>
          <p className="muted" style={{ lineHeight: 1.75 }}>
            While EzeeTik provides mobile-friendly survey layouts and sharing tools designed to
            encourage participation, response volume and completion rates depend on your audience,
            distribution channels, and question quality.
          </p>
        </section>
      </div>
    </div>
  );
}
