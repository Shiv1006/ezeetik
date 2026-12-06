import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import { Check } from "lucide-react";

export const metadata = buildMetadata({
  title: "Community Guidelines | EzeeTik",
  description:
    "Standards for creating safe, respectful, and trustworthy public surveys on EzeeTik.",
  path: "/community-guidelines",
});

export default function CommunityGuidelinesPage() {
  return (
    <div className="wrap page" style={{ maxWidth: 860 }}>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Community Guidelines", href: "/community-guidelines" },
        ]}
      />

      <header className="page-head">
        <span className="chip cat" style={{ marginBottom: ".7rem" }}>Trust &amp; Safety</span>
        <h1>Community Guidelines</h1>
        <p>
          EzeeTik is built for genuine feedback, research, education, and community engagement.
          All public surveys must follow these rules.
        </p>
      </header>

      <div className="prose-stack">
        <section className="card card-p">
          <h2 style={{ fontSize: "1.3rem", marginBottom: ".75rem" }}>What we encourage</h2>
          <ul className="check-list">
            <li><Check size={16} aria-hidden="true" /> <span>Clear, honest descriptions of what your survey is about and roughly how long it takes.</span></li>
            <li><Check size={16} aria-hidden="true" /> <span>Respectful language in customer, employee, student, and community questionnaires.</span></li>
            <li><Check size={16} aria-hidden="true" /> <span>Collecting only the information you genuinely need for your feedback goal.</span></li>
          </ul>
        </section>

        <section className="card card-p">
          <h2 style={{ fontSize: "1.3rem", marginBottom: ".65rem" }}>Strictly prohibited content</h2>
          <p className="muted" style={{ lineHeight: 1.75 }}>
            Surveys containing any of the following will be removed without notice:
          </p>
          <ul className="bullet-list muted" style={{ marginTop: ".6rem" }}>
            <li>Requests for passwords, banking details, credit card numbers, or government ID numbers.</li>
            <li>Phishing, deceptive giveaways, or misleading impersonation of trusted brands.</li>
            <li>Hate speech, harassment, threats, or sexually explicit content.</li>
            <li>Automated spam, keyword-stuffed promotional pages, or malicious external links.</li>
          </ul>
        </section>

        <section className="card card-p">
          <h2 style={{ fontSize: "1.3rem", marginBottom: ".55rem" }}>Report a violation</h2>
          <p className="muted" style={{ lineHeight: 1.75 }}>
            If you see a survey violating these guidelines, please report its link through our{" "}
            <Link href="/contact" style={{ color: "var(--accent1)", fontWeight: 600 }}>Contact page</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
