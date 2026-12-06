import Link from "next/link";
import { buildMetadata } from "@/lib/seo";
import { fetchDiscoverDataServer } from "@/lib/server-data";
import DiscoverClient from "@/components/DiscoverClient";
import Breadcrumbs from "@/components/Breadcrumbs";

export const revalidate = 60;

export const metadata = buildMetadata({
  title: "Discover Public Surveys, Polls & Quizzes | EzeeTik",
  description:
    "Explore trending public surveys, community polls, customer feedback examples, and interactive quizzes on EzeeTik. Vote, view live results, and get inspired.",
  path: "/discover",
});

export default async function DiscoverPage({ searchParams }) {
  const sp = await searchParams;
  const initialQuery = typeof sp?.q === "string" ? sp.q : "";
  const data = await fetchDiscoverDataServer({ revalidate: 60 });

  return (
    <div className="wrap page">
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Discover Surveys", href: "/discover" }]} />
      <div className="page-head">
        <h1>Discover public surveys and quizzes</h1>
        <p>
          Explore trending questionnaires, cast your vote without signing up, or{" "}
          <Link href="/survey-templates" style={{ color: "var(--accent1)", fontWeight: 600 }}>
            browse ready-to-use survey templates
          </Link>{" "}
          to build your own.
        </p>
      </div>
      <DiscoverClient initialData={data} initialQuery={initialQuery} />
    </div>
  );
}
