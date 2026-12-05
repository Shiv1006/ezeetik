"use client";
import Link from "next/link";
import { useRef } from "react";
import { useRouter } from "next/navigation";
import { useApp } from "@/lib/app-context";
import { useAsync } from "@/lib/hooks";
import { catMeta } from "@/lib/constants";
import { REG, SURVEY_SEL, cnt, insertSurvey, loadCounts, q, reg, viralScore } from "@/lib/data";
import { formatDeadline } from "@/lib/utils";
import { parseImportedSurvey } from "@/lib/importer";
import { sb } from "@/lib/supabase";
import { Fail, Loading, NeedAuth, CategoryIcon, StatusDot } from "@/components/Ui";
import { BarChart3, Edit3, FileEdit, Flame, Inbox, Lock, Play, Rocket, Share2, Trash2 } from "lucide-react";

export default function Dashboard() {
  const router = useRouter();
  const fileRef = useRef(null);
  const { session, ready, toast, openShare } = useApp();
  const { data: mine, loading, error, reload } = useAsync(async () => {
    if (!session) return null;
    const rows = await q(sb.from("surveys").select(SURVEY_SEL).eq("owner_id", session.id).order("created_at", { ascending: false }));
    await loadCounts();
    return reg(rows);
  }, [session && session.id, ready]);

  if (!ready) return <Loading />;
  if (!session) return <NeedAuth msg="Sign in to see your surveys." />;
  if (error) return <Fail error={error} onRetry={reload} />;
  if (loading || !mine) return <Loading />;

  const allResp = mine.reduce((n, s) => n + cnt(s.id), 0);

  async function del(id) {
    if (!confirm("Delete this survey and all its responses?")) return;
    try { await q(sb.from("surveys").delete().eq("id", id)); delete REG[id]; toast("Survey deleted"); reload(); }
    catch (e) { toast(e.message); }
  }
  async function publish(s) {
    try {
      await q(sb.from("surveys").update({ status: "published", published_at: new Date().toISOString() }).eq("id", s.id));
      s.status = "published";
      toast("Survey published");
      openShare(s);
      reload();
    } catch (e) { toast(e.message); }
  }
  async function importSurveyJSON(e) {
    const input = e.target;
    const file = input.files && input.files[0];
    input.value = "";
    if (!file) return;
    let data;
    try { data = JSON.parse(await file.text()); } catch (err) { toast("The selected file is not valid JSON."); return; }
    try {
      await insertSurvey(session.id, parseImportedSurvey(data));
      toast("Survey imported as a draft.");
      reload();
    } catch (err) { toast(err.message); }
  }

  return (
    <div className="wrap page">
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "1rem", marginBottom: "1.8rem" }}>
        <div className="page-head" style={{ margin: 0 }}><h1>My surveys</h1><p>{mine.length} surveys · {allResp} total responses</p></div>
        <div style={{ display: "flex", gap: ".5rem", flexWrap: "wrap" }}>
          <input ref={fileRef} type="file" accept=".json,application/json" style={{ display: "none" }} onChange={importSurveyJSON} />
          {/* <button className="btn btn-g" onClick={() => fileRef.current.click()}><Upload size={16} /> Import JSON</button> */}
          <Link className="btn btn-p" href="/create">+ New survey</Link>
        </div>
      </div>
      {mine.length ? (
        <div className="survey-grid">
          {mine.map((s) => {
            const r = cnt(s.id), m = catMeta(s.category);
            return (
              <article key={s.id} className="scard" style={{ cursor: "default" }}>
                <div className="cover" style={{ background: m.bg, height: 92 }}>
                  <span className="cov-hot"><Flame size={14} strokeWidth={1.65} aria-hidden="true" /> {viralScore(s)}</span>
                  <span className="cov-icon-box" aria-hidden="true"><CategoryIcon category={s.category} size={20} strokeWidth={1.65} /></span>
                  <span className="cov-cat">
                    {s.status === "draft" ? (
                      <><FileEdit size={12} strokeWidth={1.65} aria-hidden="true" /> Draft</>
                    ) : s.status === "published" && s.expiresAt && Date.now() > s.expiresAt ? (
                      <><Lock size={12} strokeWidth={1.65} aria-hidden="true" /> Closed</>
                    ) : (
                      <><StatusDot tone="good" /> Live</>
                    )}
                  </span>
                </div>
                <div className="sbody">
                  <h3 onClick={() => router.push(s.status === "draft" ? `/builder/${s.id}` : `/s/${s.slug}`)} style={{ cursor: "pointer" }}>{s.title}</h3>
                  <div className="by">
                    {s.questions.length} questions · <Play size={14} strokeWidth={1.65} aria-hidden="true" /> {r} responses · <Share2 size={14} strokeWidth={1.65} aria-hidden="true" /> {s.shares || 0} shares
                    {s.status === "published" && s.expiresAt && (
                      <span style={{ color: Date.now() > s.expiresAt ? "var(--bad)" : "var(--muted)" }}>
                        {" "}· {Date.now() > s.expiresAt ? "Closed" : `Ends in ${formatDeadline(s.expiresAt)}`}
                      </span>
                    )}
                  </div>
                  <div className="card-actions" style={{ marginTop: "auto" }}>
                    <button className="btn btn-g btn-s" onClick={() => openShare(s)}><Share2 size={14} strokeWidth={1.65} aria-hidden="true" /> Share</button>
                    <Link className="btn btn-g btn-s" href={`/results/${s.id}`}><BarChart3 size={14} strokeWidth={1.65} aria-hidden="true" /> Results</Link>
                    {s.status === "draft" && <Link className="btn btn-g btn-s" href={`/builder/${s.id}`}><Edit3 size={14} strokeWidth={1.65} aria-hidden="true" /> Edit</Link>}
                    {s.status === "draft"
                      ? <button className="btn btn-p btn-s" onClick={() => publish(s)}><Rocket size={14} strokeWidth={1.65} aria-hidden="true" /> Publish</button>
                      : <Link className="btn btn-k btn-s" href={`/s/${s.slug}`}><Play size={14} strokeWidth={1.65} aria-hidden="true" /> Open</Link>}
                    <button className="btn btn-d btn-s" onClick={() => del(s.id)} title="Delete" aria-label="Delete survey"><Trash2 size={14} strokeWidth={1.65} aria-hidden="true" /></button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      ) : (
        <div className="card empty">
          <div className="icon-status" aria-hidden="true"><Inbox size={32} strokeWidth={1.5} /></div>
          <p style={{ marginBottom: "16px" }}>No surveys yet.</p>
          <Link className="btn btn-p" href="/create">Create your first survey →</Link>
        </div>
      )}
    </div>
  );
}
