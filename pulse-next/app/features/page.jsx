import Link from "next/link";
import { buildMetadata, softwareApplicationSchema } from "@/lib/seo";
import { FEATURES } from "@/lib/features-data";
import Breadcrumbs from "@/components/Breadcrumbs";
import JsonLd from "@/components/JsonLd";
import { ArrowRight, Check } from "lucide-react";

export const metadata = buildMetadata({
  title: "Online Survey Maker Features | EzeeTik",
  description:
    "Explore EzeeTik features: visual survey builder, 10 question types, one-tap sharing with QR codes and story cards, live analytics, and CSV export.",
  path: "/features",
});

export default function FeaturesPage() {
  return (
    <div className="wrap page">
      <JsonLd data={softwareApplicationSchema()} />
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Features", href: "/features" }]} />

      <header className="page-head" style={{ maxWidth: 760 }}>
        <span className="chip cat" style={{ marginBottom: ".7rem" }}>Product Capabilities</span>
        <h1>Built to create, share, and analyze online surveys fast</h1>
        <p>
          Every feature in EzeeTik focuses on removing friction for both survey creators and
          respondents—so you collect higher-quality feedback in less time.
        </p>
      </header>

      <div className="info-grid-2">
        {FEATURES.map((f) => (
          <article key={f.slug} className="card info-card" style={{ padding: "1.8rem" }}>
            <h2 style={{ fontSize: "1.4rem", marginBottom: ".5rem" }}>{f.title}</h2>
            <p className="muted" style={{ marginBottom: "1rem" }}>{f.summary}</p>
            <ul className="check-list" style={{ marginBottom: "1.2rem" }}>
              {f.highlights.slice(0, 4).map((h) => (
                <li key={h}><Check size={15} aria-hidden="true" /> <span>{h}</span></li>
              ))}
            </ul>
            <Link href={`/features/${f.slug}`} className="info-link">
              Explore {f.title} <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </article>
        ))}
      </div>

      <section className="sec">
        <div className="cta">
          <h2>Start creating your free survey today</h2>
          <p>Launch a new survey from scratch or start with one of our proven templates.</p>
          <div style={{ display: "flex", gap: ".8rem", justifyContent: "center", flexWrap: "wrap" }}>
            <Link className="btn btn-p btn-lg" href="/create">Start Creating a Survey</Link>
            <Link
              className="btn btn-lg"
              href="/survey-templates"
              style={{ background: "rgba(255,255,255,.12)", color: "#fff", border: "1px solid rgba(255,255,255,.25)" }}
            >
              Explore Survey Templates
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
