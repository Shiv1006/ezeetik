import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = buildMetadata({
  title: "Privacy Policy | EzeeTik",
  description:
    "Read the EzeeTik Privacy Policy covering account data, survey responses, browser storage, analytics, and advertising disclosures.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <div className="wrap page" style={{ maxWidth: 860 }}>
      <Breadcrumbs
        items={[
          { name: "Home", href: "/" },
          { name: "Privacy Policy", href: "/privacy-policy" },
        ]}
      />

      <header className="page-head">
        <span className="chip cat" style={{ marginBottom: ".7rem" }}>Legal</span>
        <h1>Privacy Policy</h1>
        <p>Last updated: December 2026</p>
      </header>

      <div className="prose-stack">
        <section className="card card-p">
          <h2 style={{ fontSize: "1.3rem", marginBottom: ".55rem" }}>1. Information We Collect</h2>
          <p className="muted" style={{ lineHeight: 1.75 }}>
            When you register an account on EzeeTik to create and manage surveys, we store your
            email address, chosen username, optional profile bio, and the surveys you create via
            our authentication and database provider (Supabase). When visitors answer a published
            survey without signing in, EzeeTik stores the submitted survey answers and completion
            duration associated with that survey.
          </p>
        </section>

        <section className="card card-p">
          <h2 style={{ fontSize: "1.3rem", marginBottom: ".55rem" }}>2. How Survey Responses Are Handled</h2>
          <p className="muted" style={{ lineHeight: 1.75 }}>
            Survey respondents do not need an account to participate. On public result views
            (<span className="code">/peek</span>), only aggregated option counts and numeric rating
            averages are displayed. Open-ended written responses (short text, long text, number, and
            email fields) are restricted to the survey owner inside their authenticated results
            dashboard. Survey creators are responsible for ensuring they have an appropriate basis
            to collect any personal information requested inside their own questions.
          </p>
        </section>

        <section className="card card-p">
          <h2 style={{ fontSize: "1.3rem", marginBottom: ".55rem" }}>3. Browser Storage &amp; Essential Preferences</h2>
          <p className="muted" style={{ lineHeight: 1.75 }}>
            EzeeTik uses browser local storage and session storage to remember your light/dark theme
            preference (<span className="code">pulse_theme</span>), prevent duplicate submissions on
            surveys you have already completed (<span className="code">pulse_responded</span>), and
            count unique page views during a browsing session.
          </p>
        </section>

        <section className="card card-p">
          <h2 style={{ fontSize: "1.3rem", marginBottom: ".55rem" }}>4. Analytics &amp; Advertising</h2>
          <p className="muted" style={{ lineHeight: 1.75 }}>
            EzeeTik may use Google Analytics 4 (when configured) to understand aggregate traffic and
            product usage, and Google AdSense on eligible public informational pages. Third-party
            vendors, including Google, may use cookies or similar technologies to serve ads based on
            prior visits or measure ad performance. Ad scripts are excluded from private
            application screens, login/registration flows, and survey creation/editing dashboards.
            You can manage ad personalization preferences in your Google Ad Settings or via your
            browser cookie controls.
          </p>
        </section>

        <section className="card card-p">
          <h2 style={{ fontSize: "1.3rem", marginBottom: ".55rem" }}>5. Data Retention &amp; Your Choices</h2>
          <p className="muted" style={{ lineHeight: 1.75 }}>
            Survey owners can delete individual surveys—along with their associated responses—from
            the <Link href="/dashboard" style={{ color: "var(--accent1)", fontWeight: 600 }}>My Surveys</Link>{" "}
            dashboard at any time. For account or privacy inquiries, please reach out through our{" "}
            <Link href="/contact" style={{ color: "var(--accent1)", fontWeight: 600 }}>Contact page</Link>.
          </p>
        </section>
      </div>
    </div>
  );
}
