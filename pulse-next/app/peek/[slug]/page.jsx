import { buildMetadata } from "@/lib/seo";
import { fetchPeekDataServer } from "@/lib/server-data";
import PeekClient from "@/components/PeekClient";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await fetchPeekDataServer(slug);

  if (!data || !data.survey || data.survey.status !== "published") {
    return buildMetadata({
      title: "Live Survey Results | EzeeTik",
      description: "View aggregated survey results on EzeeTik.",
      path: `/peek/${slug}`,
      noindex: true,
    });
  }

  return buildMetadata({
    title: `Live Results: ${data.survey.title} | EzeeTik`,
    description: `See aggregated public responses for "${data.survey.title}" (${data.rows.length} responses) on EzeeTik.`,
    path: `/peek/${data.survey.slug}`,
  });
}

export default async function PeekPage({ params }) {
  const { slug } = await params;
  const data = await fetchPeekDataServer(slug);

  return <PeekClient initialData={data} slug={slug} />;
}
