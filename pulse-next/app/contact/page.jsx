import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import Breadcrumbs from "@/components/Breadcrumbs";
import ContactForm from "@/components/ContactForm";

export const metadata = buildMetadata({
  title: "Contact EzeeTik | Support, Feedback & Policy Inquiries",
  description:
    "Contact the EzeeTik team for survey support, privacy inquiries, feature suggestions, or reporting surveys that violate community guidelines.",
  path: "/contact",
});

export default function ContactPage() {
  const contactEmail = process.env.NEXT_PUBLIC_CONTACT_EMAIL || "";

  return (
    <div className="wrap page" style={{ maxWidth: 880 }}>
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Contact", href: "/contact" }]} />

      <header className="page-head">
        <span className="chip cat" style={{ marginBottom: ".7rem" }}>Contact &amp; Support</span>
        <h1>Get in touch with EzeeTik</h1>
        <p>
          Need help with your survey account, want to report an abusive survey, or have a privacy
          or product question? Use the guidance and form below.
        </p>
      </header>

      <div className="info-grid-2" style={{ alignItems: "start" }}>
        <ContactForm contactEmail={contactEmail} />

        <div className="prose-stack">
          <section className="card card-p">
            <h2 style={{ fontSize: "1.2rem", marginBottom: ".5rem" }}>Before you reach out</h2>
            <p className="muted small" style={{ lineHeight: 1.7 }}>
              Many common questions about creating surveys, editing drafts, setting closing
              deadlines, and exporting CSV summaries are covered in our{" "}
              <Link href="/features" style={{ color: "var(--accent1)", fontWeight: 600 }}>
                Features guide
              </Link>{" "}
              and{" "}
              <Link href="/blog/survey-guides/how-to-create-an-online-survey-for-free" style={{ color: "var(--accent1)", fontWeight: 600 }}>
                Survey Creation walkthrough
              </Link>.
            </p>
          </section>

          <section className="card card-p">
            <h2 style={{ fontSize: "1.2rem", marginBottom: ".5rem" }}>Reporting abusive surveys</h2>
            <p className="muted small" style={{ lineHeight: 1.7 }}>
              If you encounter a public survey on EzeeTik that collects passwords, distributes spam,
              or violates our{" "}
              <Link href="/community-guidelines" style={{ color: "var(--accent1)", fontWeight: 600 }}>
                Community Guidelines
              </Link>, select <strong>Survey Abuse / Policy Report</strong> and include the full{" "}
              <span className="code">/s/...</span> URL.
            </p>
          </section>

          {contactEmail && (
            <section className="card card-p">
              <h2 style={{ fontSize: "1.2rem", marginBottom: ".4rem" }}>Direct support email</h2>
              <p className="muted small">
                <a href={`mailto:${contactEmail}`} style={{ color: "var(--accent1)", fontWeight: 600 }}>
                  {contactEmail}
                </a>
              </p>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
