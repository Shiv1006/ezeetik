import Link from "next/link";
import { buildMetadata } from "@/lib/seo";

export const metadata = buildMetadata({
  title: "Page Not Found | EzeeTik",
  description: "The page you requested could not be found on EzeeTik.",
  path: "/404",
  noindex: true,
});

export default function NotFound() {
  return (
    <div className="wrap page" style={{ maxWidth: 720 }}>
      <div className="card card-p" style={{ textAlign: "center", padding: "3rem 1.8rem" }}>
        <p className="chip cat" style={{ marginBottom: "1rem" }}>404 · Page Not Found</p>
        <h1 style={{ fontSize: "clamp(1.8rem, 4vw, 2.5rem)", marginBottom: ".7rem" }}>
          We couldn&apos;t find that page
        </h1>
        <p className="muted" style={{ maxWidth: "32rem", margin: "0 auto 1.8rem" }}>
          The link may have moved or expired. Explore our free survey maker, browse ready-to-use survey templates, or read our practical survey guides.
        </p>
        <div style={{ display: "flex", gap: ".7rem", justifyContent: "center", flexWrap: "wrap" }}>
          <Link className="btn btn-p" href="/">Go to Homepage</Link>
          <Link className="btn btn-g" href="/survey-templates">Browse Survey Templates</Link>
          <Link className="btn btn-g" href="/blog">Read Survey Blog</Link>
          <Link className="btn btn-g" href="/discover">Explore Surveys</Link>
        </div>
      </div>
    </div>
  );
}
