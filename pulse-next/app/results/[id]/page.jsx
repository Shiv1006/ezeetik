"use client";
import { useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useApp } from "@/lib/app-context";
import { useAsync, useSurveyTheme } from "@/lib/hooks";
import Link from "next/link";
import { SURVEY_SEL, aggregated, fetchAllResponses, q, reg, topWords } from "@/lib/data";
import { sb } from "@/lib/supabase";
import { BarsHTML, Distr, Sparkline } from "@/components/ResultBars";
import { Fail, Loading, NeedAuth, StatusDot } from "@/components/Ui";
import { AlertCircle, Award, BarChart3, Download, Lightbulb, Minus, Pencil, Share2 } from "lucide-react";

export const dynamic = "force-dynamic";

export default function Results() {
  const { id } = useParams();
  const router = useRouter();
  const { session, ready, toast, openShare } = useApp();
  const { data, loading, error, reload } = useAsync(async () => {
    if (!session) return null;
    const row = await q(sb.from("surveys").select(SURVEY_SEL).eq("id", id).maybeSingle());
    if (!row || row.owner_id !== session.id) return { denied: true };
    const s = reg([row])[0];
    const rs = await fetchAllResponses(id);
    return { s, rs };
  }, [id, session && session.id, ready]);

  useSurveyTheme(data && data.s && data.s.theme);
  useEffect(() => {
    if (data && data.denied) { toast("Only the survey owner can see results"); router.replace("/dashboard"); }
  }, [data, toast, router]);

  if (!ready) return <Loading />;
  if (!session) return <NeedAuth msg="Sign in to view results." />;
  if (error) return <Fail error={error} onRetry={reload} />;
  if (loading || !data || data.denied) return <Loading />;

  const { s, rs } = data;
  const completed = rs.length;
  const avgDur = completed ? rs.reduce((n, r) => n + r.dur, 0) / completed : 0;
  const conv = s.views ? Math.min(100, Math.round((completed / s.views) * 100)) : 0;
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - (6 - i)); return d; });
  const perDay = days.map((d) => rs.filter((r) => { const t = new Date(r.ts); return t.getFullYear() === d.getFullYear() && t.getMonth() === d.getMonth() && t.getDate() === d.getDate(); }).length);
  const ag = aggregated(s, rs, false);

  function exportCSV() {
    const cell = (v) => '"' + String(v ?? "").replace(/"/g, '""') + '"';

    const items = ag.map((a) => {
      const qText = a.q.text || "Untitled Question";
      const totalAnswers = a.total || 0;

      const calcPct = (count) => {
        if (!totalAnswers) return "0%";
        const p = Math.round((count / totalAnswers) * 1000) / 10;
        return (p % 1 === 0 ? p : p.toFixed(1)) + "%";
      };

      let options = [];

      if (["single", "yesno", "dropdown", "multi"].includes(a.q.type)) {
        const countMap = Object.fromEntries(a.counts || []);
        const definedOpts = a.q.type === "yesno"
          ? ["Yes", "No"]
          : Array.isArray(a.q.options) && a.q.options.length
            ? a.q.options
            : [];
        const allOpts = [...new Set([...definedOpts, ...Object.keys(countMap)])];

        if (allOpts.length) {
          options = allOpts.map((opt) => {
            const count = countMap[opt] || 0;
            return { label: opt, count, pct: calcPct(count) };
          });
        } else {
          options = [{ label: "No options", count: 0, pct: "0%" }];
        }
      } else if (a.q.type === "rating") {
        for (let star = 1; star <= 5; star++) {
          const count = a.distr ? (a.distr[star] || 0) : 0;
          options.push({
            label: `${star} Star${star > 1 ? "s" : ""}`,
            count,
            pct: calcPct(count),
          });
        }
      } else if (a.q.type === "nps") {
        for (let score = 0; score <= 10; score++) {
          const count = a.distr ? (a.distr[score] || 0) : 0;
          options.push({
            label: `Score ${score}`,
            count,
            pct: calcPct(count),
          });
        }
      } else if (a.texts) {
        const counts = {};
        a.texts.forEach((txt) => {
          const val = String(txt ?? "").trim();
          if (val) counts[val] = (counts[val] || 0) + 1;
        });
        const entries = Object.entries(counts).sort((x, y) => y[1] - x[1]);
        if (entries.length > 0) {
          options = entries.map(([val, count]) => ({
            label: val,
            count,
            pct: calcPct(count),
          }));
        } else {
          options = [{ label: "No responses", count: 0, pct: "0%" }];
        }
      } else {
        options = [{ label: "—", count: 0, pct: "0%" }];
      }

      return { qText, options };
    });

    const maxOpts = Math.max(...items.map((it) => it.options.length), 1);

    const head = ["Question"];
    for (let i = 1; i <= maxOpts; i++) {
      head.push(`Option ${i}`, `Responses ${i}`, `Percentage ${i}`);
    }

    const rows = items.map((it) => {
      const row = [it.qText];
      it.options.forEach((opt) => {
        row.push(opt.label, opt.count, opt.pct);
      });
      while (row.length < head.length) {
        row.push("", "", "");
      }
      return row;
    });

    const csvContent = [
      head.map(cell).join(","),
      ...rows.map((r) => r.map(cell).join(","))
    ].join("\n");

    const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = (s.title.replace(/\W+/g, "-").toLowerCase() || "survey") + "-summary.csv";
    a.click();
    toast("CSV downloaded");
  }

  return (
    <div className="wrap page">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "12px", marginBottom: "24px" }}>
        <div className="page-head" style={{ margin: 0 }}>
          <h1>{s.title}</h1>
          <p style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <BarChart3 size={16} strokeWidth={1.65} aria-hidden="true" />
            <span>Live analytics · {s.status === "draft" ? "draft (not collecting yet)" : "collecting responses"}</span>
          </p>
        </div>
        <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
          <button className="btn btn-p" onClick={() => openShare(s)}><Share2 size={16} strokeWidth={1.65} aria-hidden="true" /> Share</button>
          {s.status === "draft" && <Link className="btn btn-g" href={`/builder/${id}`}><Pencil size={16} strokeWidth={1.65} aria-hidden="true" /> Edit</Link>}
          <button className="btn btn-g" onClick={exportCSV}><Download size={16} strokeWidth={1.65} aria-hidden="true" /> Download Survey CSV</button>
        </div>
      </div>

      <div className="stat-grid">
        <div className="card stat"><div className="v">{completed}</div><div className="l">Total responses</div></div>
        <div className="card stat"><div className="v">{avgDur ? Math.round(avgDur / 1000) + "s" : "—"}</div><div className="l">Avg completion time</div></div>
        <div className="card stat"><div className="v">{s.shares || 0}</div><div className="l">Shares</div></div>
        <div className="card stat"><div className="v">{conv}%</div><div className="l">View → response</div></div>
      </div>

      <div className="card card-p" style={{ marginBottom: "24px" }}>
        <b>Responses — last 7 days</b>
        <Sparkline points={perDay} />
        <div style={{ display: "flex", justifyContent: "space-between" }} className="tiny muted">
          <span>{days[0].toLocaleDateString(undefined, { month: "short", day: "numeric" })}</span>
          <span>{days[6].toLocaleDateString(undefined, { month: "short", day: "numeric" })}</span>
        </div>
      </div>

      <h2 style={{ marginBottom: "16px", fontSize: "24px" }}>Question breakdown</h2>
      <p className="tiny muted" style={{ marginTop: "-8px", marginBottom: "16px" }}>
        Each choice shows its response count and share of answers. Star-rating questions include the average score and rating distribution.
      </p>
      {ag.map((a, i) => {
        const skipped = completed - a.total, head = <b>{i + 1}. {a.q.text}</b>;
        if (a.counts) return (
          <div key={a.q.id} className="card card-p" style={{ marginBottom: "16px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", gap: "16px", flexWrap: "wrap" }}>
              {head}
              <span className="tiny muted">{a.total} {a.total === 1 ? "answer" : "answers"} · most picked: <b>{a.total && a.counts[0] ? a.counts[0][0] : "—"}</b>{skipped ? ` · ${skipped} skipped` : ""}</span>
            </div>
            <div style={{ marginTop: "12px" }}><BarsHTML a={a} /></div>
          </div>
        );
        if (a.avg != null) {
          const sc = a.q.type === "nps" ? 10 : 5;
          return (
            <div key={a.q.id} className="card card-p" style={{ marginBottom: "16px" }}>
              {head}
              <div className="tiny muted" style={{ marginTop: "8px" }}>{a.total} {a.q.type === "rating" ? (a.total === 1 ? "rating" : "ratings") : (a.total === 1 ? "response" : "responses")}{skipped ? ` · ${skipped} skipped` : ""}</div>
              <div style={{ fontFamily: "var(--display)", fontSize: "32px", fontWeight: 700, margin: "4px 0", fontVariantNumeric: "tabular-nums" }}>
                {a.q.type === "rating" && <span className="tiny muted">Average rating </span>}
                {a.total ? a.avg.toFixed(1) : "—"}<span className="tiny muted"> / {sc}</span>{" "}
                {a.q.type === "nps" && (
                  <span className="chip">
                    {a.avg >= 9 ? (
                      <><Award size={14} strokeWidth={1.65} aria-hidden="true" /> Promoters</>
                    ) : a.avg >= 7 ? (
                      <><Minus size={14} strokeWidth={1.65} aria-hidden="true" /> Passive</>
                    ) : (
                      <><AlertCircle size={14} strokeWidth={1.65} aria-hidden="true" /> Detractors</>
                    )}
                  </span>
                )}
              </div>
              <Distr a={a} />
            </div>
          );
        }
        const top = topWords(a.texts, 8);
        return (
          <div key={a.q.id} className="card card-p" style={{ marginBottom: "16px" }}>
            {head}
            <p className="tiny muted" style={{ margin: "8px 0" }}>{a.texts.length} answers{skipped ? ` · ${skipped} skipped` : ""}</p>
            {top.length > 0 && <div className="tag-cloud">{top.map(([w, n]) => <span key={w} className="chip">#{w} · {n}</span>)}</div>}
            {a.texts.slice(0, 4).map((t, k) => <p key={k} className="quote">&ldquo;{t}&rdquo;</p>)}
          </div>
        );
      })}
      <p className="tiny muted" style={{ marginTop: "20px", display: "flex", alignItems: "center", gap: "6px" }}>
        <Lightbulb size={14} strokeWidth={1.65} aria-hidden="true" />
        <span>Phase 3: sentiment analysis, AI summaries, drop-off funnels &amp; export to Excel/PDF.</span>
      </p>
    </div>
  );
}
