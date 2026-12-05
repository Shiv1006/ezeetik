import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = buildMetadata({
  title: "Terms of Service | EzeeTik",
  description:
    "Review the EzeeTik Terms of Service governing account usage, survey publishing, acceptable use, and intellectual property.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <div className="wrap page" style={{ maxWidth: 860 }}>
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Terms of Service", href: "/terms" }]} />

      <header className="page-head">
        <span className="chip cat" style={{ marginBottom: ".7rem" }}>Legal</span>
        <h1>Terms of Service</h1>
        <p>Last updated: December 2026</p>
      </header>

      <div className="prose-stack">
        <section className="card card-p">
          <h2 style={{ fontSize: "1.3rem", marginBottom: ".55rem" }}>1. Acceptance of Terms</h2>
          <p className="muted" style={{ lineHeight: 1.75 }}>
            By accessing or using EzeeTik (https://www.ezeetik.com), you agree to comply with these
            Terms of Service and our{" "}
            <Link href="/community-guidelines" style={{ color: "var(--accent1)", fontWeight: 600 }}>
              Community Guidelines
            </Link>. If you do not agree, please discontinue use of the platform.
          </p>
        </section>

        <section className="card card-p">
          <h2 style={{ fontSize: "1.3rem", marginBottom: ".55rem" }}>2. User Accounts &amp; Responsibilities</h2>
          <p className="muted" style={{ lineHeight: 1.75 }}>
            You are responsible for maintaining the confidentiality of your account credentials and
            for all surveys published under your username. Usernames must not impersonate other
            individuals, brands, or organizations in a deceptive manner.
          </p>
        </section>

        <section className="card card-p">
          <h2 style={{ fontSize: "1.3rem", marginBottom: ".55rem" }}>3. Acceptable Use</h2>
          <p className="muted" style={{ lineHeight: 1.75 }}>
            You may not use EzeeTik to conduct phishing, collect passwords, payment card details, or
            government ID numbers, distribute malware, generate automated spam responses, or
            publish unlawful, defamatory, or harassing material. We reserve the right to remove
            surveys or suspend accounts that violate these rules.
          </p>
        </section>

        <section className="card card-p">
          <h2 style={{ fontSize: "1.3rem", marginBottom: ".55rem" }}>4. Content Ownership</h2>
          <p className="muted" style={{ lineHeight: 1.75 }}>
            You retain ownership of the survey questions and descriptions you write. By publishing a
            survey publicly on EzeeTik, you grant us the limited right to host, display, and
            deliver that survey to respondents and in public discovery feeds where applicable.
          </p>
        </section>

        <section className="card card-p">
          <h2 style={{ fontSize: "1.3rem", marginBottom: ".55rem" }}>5. Service Availability &amp; Changes</h2>
          <p className="muted" style={{ lineHeight: 1.75 }}>
            EzeeTik is provided on an &ldquo;as is&rdquo; and &ldquo;as available&rdquo; basis. We
            may update features, limits, or these terms as the platform evolves. Questions about
            these terms can be sent via our{" "}
            <Link href="/contact" style={{ color: "var(--accent1)", fontWeight: 600 }}>Contact page</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
