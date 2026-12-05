"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/app-context";
import { useSurveyTheme } from "@/lib/hooks";
import { SURVEY_SEL, aggregated, q, reg } from "@/lib/data";
import { sb } from "@/lib/supabase";
import { BarsHTML, Distr } from "@/components/ResultBars";
import { Fail, Loading, StatusDot } from "@/components/Ui";
import { ArrowLeft, LockKeyhole, Share2 } from "lucide-react";

export default function PeekClient({ initialData, slug }) {
  const router = useRouter();
  const { openShare } = useApp();
  const [data, setData] = useState(initialData || null);
  const [loading, setLoading] = useState(!initialData);
  const [error, setError] = useState(null);

  async function loadClient() {
    setLoading(true);
    setError(null);
    try {
      const row = await q(sb.from("surveys").select(SURVEY_SEL).eq("slug", slug).maybeSingle());
      if (!row) {
        setData(null);
        router.replace("/");
        return;
      }
      const s = reg([row])[0];
      const rows = (await q(sb.rpc("public_responses", { p_survey: s.id }))).map((r) => ({ answers: r.answers || {} }));
      setData({ survey: s, rows });
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!initialData) loadClient();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, initialData]);

  useSurveyTheme(data && data.survey && data.survey.theme);

  if (loading) return <Loading />;
  if (error) return <Fail error={error} onRetry={loadClient} />;
  if (!data || !data.survey) {
    return (
      <div className="wrap page">
        <div className="card empty">
          <h1>Survey results unavailable</h1>
          <p className="muted" style={{ margin: "8px 0 20px" }}>We could not find public results for this survey.</p>
          <Link className="btn btn-g" href="/discover">Explore surveys</Link>
        </div>
      </div>
    );
  }

  const { survey: s, rows } = data;
  const ag = aggregated(s, rows, true);

  return (
    <div className="take-wrap">
      <div className="take-head">
        <Link href={`/s/${s.slug}`} className="muted small" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}>
          <ArrowLeft size={14} strokeWidth={1.65} aria-hidden="true" /> Back to survey
        </Link>
        <span className="chip"><StatusDot tone="good" /> Live results</span>
      </div>
      <h1 style={{ fontSize: "32px", fontWeight: 700, letterSpacing: "-.035em", margin: "12px 0 4px" }}>
        How others answered
      </h1>
      <p className="muted small" style={{ marginBottom: "24px" }}>
        &ldquo;{s.title}&rdquo; · {rows.length} responses
      </p>
      {ag.map((a, i) => {
        const head = <b>{i + 1}. {a.q.text}</b>;
        if (a.counts) {
          return (
            <div key={a.q.id} className="card card-p" style={{ marginBottom: "16px" }}>
              {head}
              <div style={{ marginTop: "16px" }}><BarsHTML a={a} /></div>
            </div>
          );
        }
        if (a.avg != null) {
          return (
            <div key={a.q.id} className="card card-p" style={{ marginBottom: "16px" }}>
              {head}
              <div style={{ fontFamily: "var(--display)", fontSize: "32px", fontWeight: 700, margin: "8px 0", fontVariantNumeric: "tabular-nums" }}>
                {a.avg.toFixed(1)}<span className="tiny muted"> / {a.q.type === "nps" ? 10 : 5}</span>
              </div>
              <Distr a={a} />
            </div>
          );
        }
        return (
          <div key={a.q.id} className="card card-p" style={{ marginBottom: "16px" }}>
            {head}
            <p className="tiny muted" style={{ marginTop: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
              <LockKeyhole size={14} strokeWidth={1.65} aria-hidden="true" />
              <span>Written answers are only visible to the survey owner.</span>
            </p>
          </div>
        );
      })}
      <div className="card card-p" style={{ textAlign: "center", background: "var(--grad)", color: "#fff", border: "none", padding: "32px 24px" }}>
        <b style={{ fontFamily: "var(--display)", fontSize: "20px" }}>Think your friends would answer differently?</b>
        <div style={{ marginTop: "16px" }}>
          <button className="btn btn-lg" style={{ background: "#fff", color: "#15151f" }} onClick={() => openShare(s)}>
            <Share2 size={16} strokeWidth={1.65} aria-hidden="true" /> Challenge them
          </button>
        </div>
      </div>
    </div>
  );
}
