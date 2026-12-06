import { mapSurvey } from "./data";

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

export const SERVER_CONFIGURED = Boolean(SUPABASE_URL && SUPABASE_KEY);

async function sbRest(path, { method = "GET", body, revalidate = 60 } = {}) {
  if (!SERVER_CONFIGURED) return null;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(`${SUPABASE_URL}/rest/v1/${path}`, {
      method,
      headers: {
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        ...(body ? { "Content-Type": "application/json" } : {}),
      },
      ...(body ? { body: JSON.stringify(body) } : {}),
      signal: controller.signal,
      ...(revalidate === 0 ? { cache: "no-store" } : { next: { revalidate } }),
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

export async function fetchPublishedSurveysServer({ revalidate = 60 } = {}) {
  const [surveyRows, countRows] = await Promise.all([
    sbRest(
      "surveys?select=*,profiles(username)&status=eq.published&order=created_at.desc&limit=200",
      { revalidate }
    ),
    sbRest("survey_counts?select=survey_id,response_count", { revalidate }),
  ]);

  const surveys = Array.isArray(surveyRows) ? surveyRows.map(mapSurvey) : [];
  const counts = {};
  if (Array.isArray(countRows)) {
    for (const r of countRows) {
      counts[r.survey_id] = r.response_count;
    }
  }
  return { surveys, counts };
}

export async function fetchDiscoverDataServer({ revalidate = 60 } = {}) {
  const [{ surveys, counts }, profiles, follows] = await Promise.all([
    fetchPublishedSurveysServer({ revalidate }),
    sbRest("profiles?select=id,username,bio", { revalidate }),
    sbRest("follows?select=followee_id", { revalidate }),
  ]);

  return {
    surveys,
    counts,
    profiles: Array.isArray(profiles) ? profiles : [],
    follows: Array.isArray(follows) ? follows : [],
  };
}

export async function fetchSurveyBySlugServer(slug, { revalidate = 30 } = {}) {
  if (!slug) return null;
  const rows = await sbRest(
    `surveys?select=*,profiles(username)&slug=eq.${encodeURIComponent(slug)}&limit=1`,
    { revalidate }
  );
  if (!Array.isArray(rows) || !rows.length) return null;
  const survey = mapSurvey(rows[0]);
  const countRows = await sbRest(
    `survey_counts?select=response_count&survey_id=eq.${encodeURIComponent(survey.id)}&limit=1`,
    { revalidate }
  );
  const responseCount =
    Array.isArray(countRows) && countRows[0] ? countRows[0].response_count : 0;
  return { survey, responseCount };
}

export async function fetchPeekDataServer(slug) {
  const result = await fetchSurveyBySlugServer(slug, { revalidate: 30 });
  if (!result) return null;
  const rpcRows = await sbRest("rpc/public_responses", {
    method: "POST",
    body: { p_survey: result.survey.id },
    revalidate: 30,
  });
  const rows = Array.isArray(rpcRows)
    ? rpcRows.map((r) => ({ answers: r.answers || {} }))
    : [];
  return { survey: result.survey, responseCount: result.responseCount, rows };
}

export async function fetchProfileByUsernameServer(name) {
  if (!name) return null;
  const users = await sbRest(
    `profiles?select=id,username,bio&username=eq.${encodeURIComponent(name)}&limit=1`,
    { revalidate: 60 }
  );
  if (!Array.isArray(users) || !users.length) return null;
  const user = users[0];

  const [surveyRows, countRows, follows] = await Promise.all([
    sbRest(
      `surveys?select=*,profiles(username)&owner_id=eq.${encodeURIComponent(user.id)}&status=eq.published&order=created_at.desc`,
      { revalidate: 60 }
    ),
    sbRest("survey_counts?select=survey_id,response_count", { revalidate: 60 }),
    sbRest(
      `follows?select=follower_id&followee_id=eq.${encodeURIComponent(user.id)}`,
      { revalidate: 60 }
    ),
  ]);

  const counts = {};
  if (Array.isArray(countRows)) {
    for (const r of countRows) counts[r.survey_id] = r.response_count;
  }

  return {
    user,
    surveys: Array.isArray(surveyRows) ? surveyRows.map(mapSurvey) : [],
    counts,
    follows: Array.isArray(follows) ? follows : [],
  };
}
