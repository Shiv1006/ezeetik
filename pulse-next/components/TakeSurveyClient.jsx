"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useApp } from "@/lib/app-context";
import { useSurveyTheme } from "@/lib/hooks";
import { COUNTS, REG, SURVEY_SEL, bump, bumpShares, cnt, q, reg, validateSurveyQuestions } from "@/lib/data";
import { sb } from "@/lib/supabase";
import { confettiBurst, estTime, store, surveyURL } from "@/lib/utils";
import { CategoryIcon, Fail, Loading, StatusDot } from "@/components/Ui";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  Clock,
  Eye,
  Link2,
  ListChecks,
  MessageCircle,
  PartyPopper,
  Pencil,
  Play,
  Plus,
  Rocket,
  SearchX,
  Share2,
  Star,
  X,
} from "lucide-react";

export default function TakeSurveyClient({ initialSurvey, initialResponseCount = 0, slug }) {
  const searchParams = useSearchParams();
  const allQuestionPreview = searchParams.get("preview") === "all";

  const [survey, setSurvey] = useState(initialSurvey || null);
  const [loading, setLoading] = useState(!initialSurvey);
  const [error, setError] = useState(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    if (initialSurvey) {
      REG[initialSurvey.id] = initialSurvey;
      COUNTS[initialSurvey.id] = initialResponseCount;
    }
  }, [initialSurvey, initialResponseCount]);

  async function fetchClient() {
    setLoading(true);
    setError(null);
    setNotFound(false);
    try {
      const row = await q(sb.from("surveys").select(SURVEY_SEL).eq("slug", slug).maybeSingle());
      if (!row) {
        setNotFound(true);
        return;
      }
      const s = reg([row])[0];
      const c = await q(sb.from("survey_counts").select("response_count").eq("survey_id", s.id).maybeSingle());
      COUNTS[s.id] = c ? c.response_count : 0;
      setSurvey(s);
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!initialSurvey) {
      fetchClient();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [slug, initialSurvey]);

  useEffect(() => {
    if (survey && survey.status === "published") {
      const k = "pv_" + survey.id;
      try {
        if (!sessionStorage.getItem(k)) {
          sessionStorage.setItem(k, "1");
          bump(survey.id, "views");
        }
      } catch {}
    }
  }, [survey]);

  if (loading) return <Loading />;
  if (error) return <Fail error={error} onRetry={fetchClient} />;
  if (notFound || !survey) {
    return (
      <div className="wrap page">
        <div className="card empty">
          <div className="icon-status" aria-hidden="true">
            <SearchX size={32} strokeWidth={1.5} />
          </div>
          <h1>Survey not found</h1>
          <p className="muted" style={{ margin: "8px 0 20px" }}>
            This survey may have been removed or hasn&apos;t been published yet.
          </p>
          <Link className="btn btn-g" href="/discover">Explore surveys</Link>
        </div>
      </div>
    );
  }

  return (
    <Take
      key={`${survey.id}-${allQuestionPreview ? "all-preview" : "normal"}`}
      s={survey}
      initialCount={initialResponseCount}
      allQuestionPreview={allQuestionPreview}
    />
  );
}

function Take({ s, initialCount, allQuestionPreview }) {
  const { session, toast, copyText, openShare } = useApp();
  useSurveyTheme(s.theme);

  const isExpired = s.status === "published" && !!s.expiresAt && Date.now() > s.expiresAt;

  const [phase, setPhase] = useState("intro");
  const [isPublished, setIsPublished] = useState(s.status === "published");
  const [publishing, setPublishing] = useState(false);
  const [answersSaved, setAnswersSaved] = useState(false);
  const [responseCount, setResponseCount] = useState(initialCount || cnt(s.id));
  const [idx, setIdx] = useState(0);
  const [answers, setAnswers] = useState({});
  const [shake, setShake] = useState(false);
  const idxRef = useRef(0);
  const ansRef = useRef({});
  const startRef = useRef(null);
  const busy = useRef(false);

  useEffect(() => {
    if (s.status === "published" && store.get("pulse_responded", {})[s.id]) {
      setPhase("already");
    }
  }, [s.id, s.status]);

  const total = s.questions.length;
  const isOwner = session && session.id === s.ownerId;
  const goto = (i) => {
    idxRef.current = i;
    setIdx(i);
  };
  const setAnswer = (x, v, autoMs) => {
    const next = { ...ansRef.current, [x.id]: v };
    ansRef.current = next;
    setAnswers(next);
    if (autoMs) setTimeout(advance, autoMs);
  };
  const doShake = () => {
    setShake(true);
    setTimeout(() => setShake(false), 350);
  };

  function start() {
    if (isExpired) {
      toast("This survey is closed. Responses are no longer accepted.");
      return;
    }
    if (!isPublished) {
      const validationError = validateSurveyQuestions(s.questions);
      if (validationError) {
        toast(validationError);
        return;
      }
    }
    startRef.current = Date.now();
    goto(0);
    setPhase("take");
  }

  async function publishFromPreview() {
    if (!isOwner) return;
    const validationError = validateSurveyQuestions(s.questions);
    if (validationError) {
      toast(validationError);
      return;
    }
    setPublishing(true);
    try {
      await q(
        sb
          .from("surveys")
          .update({
            status: "published",
            published_at: new Date().toISOString(),
          })
          .eq("id", s.id)
          .eq("owner_id", session.id)
          .select("id")
          .single()
      );
      s.status = "published";
      setIsPublished(true);
      confettiBurst();
      toast("Survey is live and ready to share");
      openShare({ ...s, status: "published" });
    } catch (e) {
      toast(e.message);
    } finally {
      setPublishing(false);
    }
  }

  function advance() {
    if (busy.current) return;
    const i = idxRef.current;
    const x = s.questions[i];
    const v = ansRef.current[x.id];
    const empty = v == null || v === "" || (Array.isArray(v) && !v.length);
    if (x.required && empty) {
      toast("Please answer this question to continue");
      doShake();
      return;
    }
    if (!empty && x.type === "email" && !/^\S+@\S+\.\S+$/.test(v)) {
      toast("Please enter a valid email");
      return;
    }
    if (i < total - 1) goto(i + 1);
    else submit();
  }
  function back() {
    if (idxRef.current > 0) goto(idxRef.current - 1);
  }

  async function submit() {
    if (isExpired) {
      toast("This survey is closed. Responses cannot be saved.");
      return;
    }
    const clean = {};
    for (const x of s.questions) {
      const v = ansRef.current[x.id];
      if (v != null && v !== "" && !(Array.isArray(v) && !v.length)) clean[x.id] = v;
    }
    if (!isPublished) {
      toast("Preview only — nothing was saved");
      setPhase("done");
      return;
    }
    busy.current = true;
    try {
      await q(
        sb.from("responses").insert({
          survey_id: s.id,
          answers: clean,
          duration_ms: Math.min(86400000, Math.max(0, Date.now() - (startRef.current || Date.now()))),
        })
      );
      const r = store.get("pulse_responded", {});
      r[s.id] = true;
      store.set("pulse_responded", r);
      const nextCount = cnt(s.id) + 1;
      COUNTS[s.id] = nextCount;
      setResponseCount(nextCount);
      confettiBurst();
      setAnswersSaved(true);
      setPhase("done");
    } catch (e) {
      toast("Couldn't save your answers: " + e.message);
    } finally {
      busy.current = false;
    }
  }

  if (isExpired && !allQuestionPreview) {
    return (
      <div className="take-wrap">
        <div className="card take-card" style={{ textAlign: "center", padding: "48px 32px" }}>
          <div className="completion-icon" style={{ background: "color-mix(in srgb, var(--bad) 12%, var(--surface))", color: "var(--bad)", margin: "0 auto 20px" }}>
            <Clock size={32} strokeWidth={1.5} />
          </div>
          <span className="chip" style={{ color: "var(--bad)", fontWeight: 600, marginBottom: "12px" }}>
            <StatusDot tone="bad" /> Survey Closed
          </span>
          <h1 style={{ fontSize: "clamp(1.8rem, 4.5vw, 2.4rem)", fontWeight: 700, letterSpacing: "-.04em", margin: "8px 0 12px" }}>
            {s.title}
          </h1>
          <p className="muted" style={{ maxWidth: "480px", margin: "0 auto 24px", fontSize: "16px" }}>
            This survey is closed. The deadline to submit responses has passed.
          </p>
          <div className="banner" style={{ display: "inline-flex", alignItems: "center", gap: "8px", background: "var(--surface2)", borderColor: "var(--line)", color: "var(--muted)", fontSize: "14px" }}>
            <span>Closed on {new Date(s.expiresAt).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}</span>
          </div>
          <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap", marginTop: "32px" }}>
            <Link className="btn btn-g" href="/discover">Explore other surveys</Link>
          </div>
        </div>
      </div>
    );
  }

  if (allQuestionPreview) {
    const exitHref = isOwner && !isPublished ? `/builder/${s.id}` : `/s/${s.slug}`;
    return (
      <div className="take-wrap">
        <div className="take-head">
          <span className="muted small">{isPublished ? "All questions" : "All questions · Preview"}</span>
          {isPublished && (
            <span className="chip" style={{ color: "var(--good)", fontWeight: 600 }}>
              <StatusDot tone="good" /> Live survey
            </span>
          )}
        </div>
        {isPublished ? (
          <div className="banner" style={{ background: "color-mix(in srgb, var(--good) 14%, var(--surface))", borderColor: "color-mix(in srgb, var(--good) 45%, var(--line))", color: "var(--ink)", padding: "16px 20px", borderRadius: "16px", marginBottom: "20px", display: "block" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "12px" }}>
              <div>
                <div style={{ display: "flex", alignItems: "center", gap: "8px", fontWeight: 700, fontSize: "16px", color: "var(--good)" }}>
                  <Check size={18} strokeWidth={1.75} /> Survey is live
                </div>
                <p className="tiny muted" style={{ marginTop: "4px" }}>
                  Anyone with the link can now participate. Responses are being recorded live.
                </p>
              </div>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                <button className="btn btn-s btn-g" onClick={() => copyText(surveyURL(s))}><Link2 size={14} strokeWidth={1.65} /> Copy link</button>
                <button className="btn btn-s btn-p" onClick={() => openShare({ ...s, status: "published" })}><Share2 size={14} strokeWidth={1.65} /> Share</button>
                {isOwner && <Link href={`/results/${s.id}`} className="btn btn-s btn-g">Results</Link>}
              </div>
            </div>
          </div>
        ) : (
          <div className="banner">
            <Eye size={16} strokeWidth={1.65} aria-hidden="true" />
            <span>Preview mode — all questions are shown together. Answers won’t be saved.</span>
          </div>
        )}
        <div className="card take-card" style={{ padding: "24px" }}>
          <span className="chip cat">{s.category}</span>
          <h1 style={{ fontSize: "clamp(1.7rem,4vw,2.2rem)", fontWeight: 700, letterSpacing: "-.04em", margin: "12px 0 8px" }}>{s.title}</h1>
          {s.description && <p className="muted" style={{ marginBottom: "20px" }}>{s.description}</p>}
          {s.questions.map((question, index) => {
            const options = Array.isArray(question.options) ? question.options : [];
            let responsePreview;

            if (["single", "dropdown", "multi"].includes(question.type)) {
              responsePreview = options.map((option, optionIndex) => (
                <div className="opt-big" key={`${question.id}-${optionIndex}`} style={{ pointerEvents: "none" }}>
                  <span className="k">{question.type === "multi" ? "□" : String.fromCharCode(65 + optionIndex)}</span>{option}
                </div>
              ));
            } else if (question.type === "yesno") {
              responsePreview = ["Yes", "No"].map((option, optionIndex) => (
                <div className="opt-big" key={`${question.id}-${option}`} style={{ pointerEvents: "none" }}>
                  <span className="k">{optionIndex === 0 ? <Check size={14} strokeWidth={1.65} /> : <X size={14} strokeWidth={1.65} />}</span>{option}
                </div>
              ));
            } else if (question.type === "rating") {
              responsePreview = (
                <div className="stars" style={{ color: "#ffb020" }}>
                  {[1, 2, 3, 4, 5].map((star) => <Star key={star} size={24} strokeWidth={1.65} />)}
                </div>
              );
            } else if (question.type === "nps") {
              responsePreview = <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>{Array.from({ length: 11 }, (_, score) => <span className="chip" key={score}>{score}</span>)}</div>;
            } else {
              responsePreview = question.type === "longtext"
                ? <textarea rows={3} disabled placeholder="Long text answer" />
                : <input disabled placeholder={question.type === "email" ? "you@example.com" : question.type === "number" ? "0" : "Short text answer"} />;
            }

            return (
              <section className="card card-p" key={question.id} style={{ padding: "16px", marginTop: "16px" }}>
                <div className="tiny muted" style={{ marginBottom: "8px" }}>Question {index + 1}</div>
                <h2 className="q-text" style={{ marginBottom: "16px" }}>{question.text}{question.required ? <span className="req"> *</span> : null}</h2>
                {responsePreview}
              </section>
            );
          })}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", flexWrap: "wrap", marginTop: "20px" }}>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <Link href={exitHref} className="btn btn-g"><ArrowLeft size={16} strokeWidth={1.65} /> Exit preview</Link>
            {isOwner && isPublished && <Link href={`/results/${s.id}`} className="btn btn-g">View results</Link>}
          </div>
          {isOwner && !isPublished && (
            <button className="btn btn-p" disabled={publishing} onClick={publishFromPreview}>
              <Rocket size={16} strokeWidth={1.65} /> {publishing ? "Publishing…" : "Publish survey"}
            </button>
          )}
          {isPublished && (
            <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
              <button className="btn btn-g" onClick={() => copyText(surveyURL(s))}><Link2 size={16} strokeWidth={1.65} /> Copy link</button>
              <button className="btn btn-p" onClick={() => openShare({ ...s, status: "published" })}><Share2 size={16} strokeWidth={1.65} /> Share survey</button>
              <Link href={`/s/${s.slug}`} className="btn btn-k"><Eye size={16} strokeWidth={1.65} /> Take live survey</Link>
            </div>
          )}
        </div>
      </div>
    );
  }

  if (phase === "intro") {
    const previewError = isPublished ? null : validateSurveyQuestions(s.questions);
    return (
      <div className="take-wrap">
        {!isPublished && (
          <div className="banner">
            <Eye size={16} strokeWidth={1.65} aria-hidden="true" />
            <span>Preview mode — this survey is still a draft. Answers won&apos;t be saved.</span>
          </div>
        )}
        <div className="card take-card" style={{ textAlign: "center", padding: "40px 32px" }}>
          <div className="completion-icon" style={{ marginBottom: "16px" }} aria-hidden="true">
            <CategoryIcon category={s.category} size={28} strokeWidth={1.5} />
          </div>
          <span className="chip cat">{s.category}</span>
          <h1 style={{ fontSize: "clamp(1.9rem,5vw,2.6rem)", fontWeight: 700, letterSpacing: "-.04em", margin: "16px 0 8px" }}>{s.title}</h1>
          <p className="muted">{s.description || "A quick survey — tap through and see how others answered."}</p>
          <div style={{ display: "flex", justifyContent: "center", gap: "8px", margin: "24px 0", flexWrap: "wrap" }}>
            <span className="chip"><ListChecks size={14} strokeWidth={1.65} aria-hidden="true" /> {total} questions</span>
            <span className="chip"><Clock size={14} strokeWidth={1.65} aria-hidden="true" /> ~{estTime(s)} seconds</span>
            <span className="chip"><Play size={14} strokeWidth={1.65} aria-hidden="true" /> {responseCount} answered</span>
            {s.expiresAt && (
              <span className="chip" style={{ color: "var(--accent1)" }}>
                <Clock size={14} strokeWidth={1.65} aria-hidden="true" /> Deadline: {new Date(s.expiresAt).toLocaleDateString(undefined, { month: "short", day: "numeric" })}
              </span>
            )}
          </div>
          {total && !previewError ? (
            <button className="btn btn-p btn-lg" style={{ padding: "16px 40px" }} onClick={start}>
              Start <ArrowRight size={16} strokeWidth={1.65} aria-hidden="true" />
            </button>
          ) : (
            <p className="muted small">{previewError || "This survey has no questions yet."}</p>
          )}
          {isOwner && !isPublished && (
            <div style={{ display: "flex", justifyContent: "center", gap: "8px", flexWrap: "wrap", marginTop: "16px" }}>
              <Link className="btn btn-g" href={`/builder/${s.id}`}><Pencil size={16} strokeWidth={1.65} /> Edit survey</Link>
              <button className="btn btn-p" disabled={publishing} onClick={publishFromPreview}><Rocket size={16} strokeWidth={1.65} /> {publishing ? "Publishing…" : "Publish survey"}</button>
            </div>
          )}
          {isOwner && isPublished && (
            <div style={{ display: "flex", justifyContent: "center", gap: "8px", flexWrap: "wrap", marginTop: "16px" }}>
              <button className="btn btn-g" onClick={() => copyText(surveyURL(s))}><Link2 size={16} strokeWidth={1.65} /> Copy link</button>
              <button className="btn btn-p" onClick={() => openShare({ ...s, status: "published" })}><Share2 size={16} strokeWidth={1.65} /> Share survey</button>
              <Link href={`/results/${s.id}`} className="btn btn-g">View results</Link>
            </div>
          )}
          <p className="tiny muted" style={{ marginTop: "20px" }}>
            By <Link href={`/profile/${encodeURIComponent(s.creator)}`} style={{ textDecoration: "underline" }}>@{s.creator}</Link> · Anonymous · no account needed
          </p>
        </div>
      </div>
    );
  }

  if (phase === "done" || phase === "already") {
    const already = phase === "already";
    const url = surveyURL(s);
    const enc = encodeURIComponent;
    return (
      <div className="take-wrap">
        <div className="card take-card" style={{ textAlign: "center", padding: "40px 32px" }}>
          <div className="completion-icon">
            {already ? <BadgeCheck size={32} strokeWidth={1.5} /> : <PartyPopper size={32} strokeWidth={1.5} />}
          </div>
          <h1 style={{ fontSize: "clamp(1.7rem,4.5vw,2.3rem)", fontWeight: 700, letterSpacing: "-.04em" }}>
            {already ? "You already answered this one" : answersSaved ? "You completed the survey" : "You completed the preview"}
          </h1>
          <p className="muted" style={{ marginTop: "8px" }}>
            {already
              ? "Your answers are in. Here it is again in case you want to share it:"
              : answersSaved ? "Your answers have been recorded." : "Preview only — your answers were not saved."}
          </p>
          {isPublished ? (
            <>
              <h2 style={{ margin: "32px 0 4px", fontSize: "20px" }}>Share this survey</h2>
              <p className="tiny muted" style={{ marginBottom: "16px", display: "inline-flex", alignItems: "center", gap: "6px" }}>
                You answered it — now challenge your friends
              </p>
              <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap", marginBottom: "24px" }}>
                <a className="btn btn-p" target="_blank" rel="noopener" href={`https://wa.me/?text=${enc(`I just answered "${s.title}" — can you match my answers?\n\n${url}`)}`} onClick={() => bumpShares(s)}><MessageCircle size={16} strokeWidth={1.65} /> WhatsApp</a>
                <a className="btn btn-g" target="_blank" rel="noopener" href={`https://twitter.com/intent/tweet?text=${enc(`I just took "${s.title}" — what would you choose?`)}&url=${enc(url)}`} onClick={() => bumpShares(s)}><Share2 size={16} strokeWidth={1.65} /> Share</a>
                <button className="btn btn-g" onClick={() => copyText(url)}><Link2 size={16} strokeWidth={1.65} /> Copy link</button>
                <button className="btn btn-g" onClick={() => openShare(s)}><ArrowUpRight size={16} strokeWidth={1.65} /> More…</button>
              </div>
              <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}>
                <Link className="btn btn-g" href={`/peek/${s.slug}`}>See live results</Link>
                <Link className="btn btn-g" href="/create"><Plus size={16} strokeWidth={1.65} /> Create your own</Link>
              </div>
            </>
          ) : (
            <div style={{ marginTop: "20px" }}>
              <div className="banner">Publish this survey to enable sharing and collect responses.</div>
              {isOwner && (
                <div style={{ display: "flex", justifyContent: "center", gap: "8px", flexWrap: "wrap" }}>
                  <Link className="btn btn-g" href={`/builder/${s.id}`}><Pencil size={16} strokeWidth={1.65} /> Edit survey</Link>
                  <button className="btn btn-p" disabled={publishing} onClick={publishFromPreview}><Rocket size={16} strokeWidth={1.65} /> {publishing ? "Publishing…" : "Publish survey"}</button>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  }

  const x = s.questions[idx];
  const val = answers[x.id];
  let body;
  if (x.type === "single" || x.type === "dropdown") {
    body = x.options.map((o, i) => (
      <button key={i} className={`opt-big ${val === o ? "sel" : ""}`} onClick={() => setAnswer(x, o, 260)}>
        <span className="k">{String.fromCharCode(65 + i)}</span>{o}
      </button>
    ));
  } else if (x.type === "multi") {
    const arr = Array.isArray(val) ? val : [];
    body = (
      <>
        {x.options.map((o, i) => (
          <button key={i} className={`opt-big ${arr.includes(o) ? "sel" : ""}`}
            onClick={() => setAnswer(x, arr.includes(o) ? arr.filter((a) => a !== o) : [...arr, o])}>
            <span className="k">{arr.includes(o) ? <Check size={14} strokeWidth={1.75} /> : String.fromCharCode(65 + i)}</span>{o}
          </button>
        ))}
        <p className="tiny muted">Tap all that apply, then press Next</p>
      </>
    );
  } else if (x.type === "yesno") {
    body = [["Yes", "yes"], ["No", "no"]].map(([label, key]) => (
      <button key={key} className={`opt-big ${val === label ? "sel" : ""}`} onClick={() => setAnswer(x, label, 260)}>
        <span className="k">{key === "yes" ? <Check size={14} strokeWidth={1.75} /> : <X size={14} strokeWidth={1.75} />}</span>{label}
      </button>
    ));
  } else if (x.type === "rating") {
    body = (
      <>
        <div className="stars" style={{ justifyContent: "center", margin: "12px 0 16px" }}>
          {[1, 2, 3, 4, 5].map((n) => (
            <button key={n} aria-label={`Rate ${n} out of 5`} className={(val || 0) >= n ? "on" : ""} onClick={() => setAnswer(x, n, 300)}>
              <Star size={32} strokeWidth={1.5} fill={(val || 0) >= n ? "currentColor" : "none"} />
            </button>
          ))}
        </div>
        <p className="tiny muted" style={{ textAlign: "center" }}>{val ? val + " / 5" : "Tap a star"}</p>
      </>
    );
  } else if (x.type === "nps") {
    body = (
      <>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(11,1fr)", gap: "4px", margin: "8px 0 16px" }}>
          {Array.from({ length: 11 }, (_, n) => (
            <button key={n} className={`btn ${val === n ? "btn-p" : "btn-g"}`} style={{ padding: "12px 0", borderRadius: 12, fontSize: "14px" }} onClick={() => setAnswer(x, n)}>{n}</button>
          ))}
        </div>
        <div style={{ display: "flex", justifyContent: "space-between" }} className="tiny muted"><span>Not likely</span><span>Very likely</span></div>
      </>
    );
  } else if (x.type === "longtext") {
    body = <textarea rows={5} maxLength={2000} placeholder="Type your answer…" value={val || ""} onChange={(e) => setAnswer(x, e.target.value)} />;
  } else if (x.type === "number") {
    body = <input type="number" inputMode="numeric" placeholder="0" value={val ?? ""} onChange={(e) => setAnswer(x, e.target.value)} />;
  } else if (x.type === "email") {
    body = <input type="email" inputMode="email" placeholder="you@example.com" value={val || ""} onChange={(e) => setAnswer(x, e.target.value)} />;
  } else {
    body = <input maxLength={500} placeholder="Type your answer…" value={val || ""} onChange={(e) => setAnswer(x, e.target.value)} />;
  }
  const multi = x.type === "multi" || x.type === "longtext";

  return (
    <div className="take-wrap">
      <div className="take-head">
        <Link href="/" className="muted small" style={{ display: "inline-flex", alignItems: "center", gap: "6px" }}><X size={16} strokeWidth={1.65} /> Exit</Link>
        <span className="muted small">Question {idx + 1} of {total}</span>
      </div>
      <div className="progress"><i style={{ width: ((idx + 1) / total) * 100 + "%" }} /></div>
      <div className={`card take-card ${shake ? "shake" : ""}`}>
        <h2 className="q-text">{x.text} {x.required ? <span className="req">*</span> : null}</h2>
        {body}
        <div className="take-nav">
          <button className="btn btn-g" onClick={back} style={idx === 0 ? { visibility: "hidden" } : undefined}><ArrowLeft size={16} strokeWidth={1.65} /> Back</button>
          <button className="btn btn-p" onClick={advance}>
            {idx === total - 1 ? <><Check size={16} strokeWidth={1.65} /> Finish</> : <>Next <ArrowRight size={16} strokeWidth={1.65} /></>}
          </button>
        </div>
      </div>
      <p className="tiny muted" style={{ textAlign: "center", marginTop: "16px" }}>{multi ? "" : "Tap an answer to continue instantly"}</p>
    </div>
  );
}
