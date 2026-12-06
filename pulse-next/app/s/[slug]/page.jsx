import { Suspense } from "react";
import { buildMetadata } from "@/lib/seo";
import { fetchSurveyBySlugServer } from "@/lib/server-data";
import TakeSurveyClient from "@/components/TakeSurveyClient";
import { Loading } from "@/components/Ui";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const data = await fetchSurveyBySlugServer(slug, { revalidate: 30 });

  if (!data || !data.survey || data.survey.status !== "published") {
    return buildMetadata({
      title: "Survey Preview | EzeeTik",
      description: "Interactive online survey hosted on EzeeTik.",
      path: `/s/${slug}`,
      noindex: true,
    });
  }

  const s = data.survey;
  const desc =
    (s.description && s.description.trim()) ||
    `Take "${s.title}" on EzeeTik — ${s.questions.length} questions in ${s.category}. Fast, mobile-friendly, and no account required to answer.`;

  return buildMetadata({
    title: `${s.title} | EzeeTik Survey`,
    description: desc.slice(0, 160),
    path: `/s/${s.slug}`,
  });
}

export default async function TakePage({ params }) {
  const { slug } = await params;
  const data = await fetchSurveyBySlugServer(slug, { revalidate: 30 });

  return (
    <Suspense fallback={<Loading />}>
      <TakeSurveyClient
        initialSurvey={data && data.survey ? data.survey : null}
        initialResponseCount={data ? data.responseCount : 0}
        slug={slug}
      />
    </Suspense>
  );
}
