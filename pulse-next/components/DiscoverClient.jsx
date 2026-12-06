"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { CATEGORIES } from "@/lib/constants";
import { COUNTS, cnt, fetchPublished, q, reg, trendRank } from "@/lib/data";
import { sb } from "@/lib/supabase";
import SurveyCard from "@/components/SurveyCard";
import { Fail, Loading } from "@/components/Ui";
import { Award, Clock, Flame, Play, Search, SearchX, Target } from "lucide-react";

export default function DiscoverClient({ initialData, initialQuery = "" }) {
  const [data, setData] = useState(initialData || null);
  const [loading, setLoading] = useState(!initialData);
  const [error, setError] = useState(null);
  const [tab, setTab] = useState("trending");
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    if (initialData && initialData.counts) {
      Object.assign(COUNTS, initialData.counts);
    }
  }, [initialData]);

  async function reload() {
    setLoading(true);
    setError(null);
    try {
      const [pub, profiles, follows] = await Promise.all([
        fetchPublished(),
        q(sb.from("profiles").select("id,username,bio")),
        q(sb.from("follows").select("followee_id")),
      ]);
      setData({ surveys: pub, counts: { ...COUNTS }, profiles, follows });
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!initialData) reload();
  }, [initialData]);

  if (loading && !data) return <Loading />;
  if (error && !data) return <Fail error={error} onRetry={reload} />;

  const { surveys: pub = [], counts = {}, profiles = [], follows = [] } = data || {};
  if (pub.length) reg(pub);
  const getCount = (id) => (typeof counts[id] === "number" ? counts[id] : cnt(id));

  const ql = query.trim().toLowerCase();
  const match = (s) =>
    !ql ||
    s.title.toLowerCase().includes(ql) ||
    s.category.toLowerCase().includes(ql) ||
    s.creator.toLowerCase().includes(ql);

  const calcTrend = (s) => {
    const r = getCount(s.id);
    const ageH = (Date.now() - s.createdAt) / 3600000;
    return r * 3 + (s.shares || 0) * 5 + Math.max(0, 48 - ageH) * 2 - r * ageH * 0.05;
  };

  let list = pub.filter(match);
  if (tab === "trending") list = [...list].sort((a, b) => calcTrend(b) - calcTrend(a) || trendRank(b) - trendRank(a));
  if (tab === "new") list = [...list].sort((a, b) => b.createdAt - a.createdAt);
  if (tab === "popular") list = [...list].sort((a, b) => getCount(b.id) - getCount(a.id));
  if (tab === "quizzes") list = list.filter((s) => s.category === "Quizzes" || s.category === "Fun");

  const stat = (u) => {
    const ss = pub.filter((s) => s.ownerId === u.id);
    return {
      ss,
      resp: ss.reduce((n, s) => n + getCount(s.id), 0),
      fol: follows.filter((f) => f.followee_id === u.id).length,
    };
  };

  const creators = profiles
    .map((u) => ({ u, ...stat(u) }))
    .filter((c) => c.ss.length)
    .sort((a, b) => b.resp - a.resp)
    .slice(0, 3);

  const TABS = [
    { id: "trending", label: "Trending", Icon: Flame },
    { id: "new", label: "New", Icon: Clock },
    { id: "popular", label: "Popular", Icon: Award },
    { id: "quizzes", label: "Quizzes", Icon: Target },
  ];

  return (
    <>
      <div className="searchbar">
        <div className="search-input-wrap">
          <Search size={16} strokeWidth={1.65} className="search-ic" aria-hidden="true" />
          <input
            aria-label="Search public surveys"
            placeholder="Search personality quiz, customer feedback, tech poll…"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>
        <select
          aria-label="Filter by category"
          value={CATEGORIES.includes(query) ? query : ""}
          onChange={(e) => setQuery(e.target.value)}
        >
          <option value="">All categories</option>
          {CATEGORIES.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </div>

      <div className="tabs" role="tablist" aria-label="Sort surveys">
        {TABS.map(({ id, label, Icon }) => (
          <button
            key={id}
            type="button"
            role="tab"
            aria-selected={tab === id}
            className={`tab ${tab === id ? "on" : ""}`}
            onClick={() => setTab(id)}
          >
            <Icon size={15} strokeWidth={1.65} aria-hidden="true" />
            <span>{label}</span>
          </button>
        ))}
      </div>

      {list.length ? (
        <div className="survey-grid">
          {list.map((s) => (
            <SurveyCard key={s.id} s={s} responseCount={getCount(s.id)} />
          ))}
        </div>
      ) : (
        <div className="card empty">
          <div className="icon-status" aria-hidden="true">
            <SearchX size={32} strokeWidth={1.5} />
          </div>
          No surveys match your filter.{" "}
          <Link href="/create" style={{ color: "var(--accent1)", fontWeight: 600 }}>
            Create a new survey
          </Link>{" "}
          or{" "}
          <Link href="/survey-templates" style={{ color: "var(--accent1)", fontWeight: 600 }}>
            browse survey templates
          </Link>.
        </div>
      )}

      {creators.length > 0 && (
        <section aria-labelledby="top-creators-heading">
          <h2 id="top-creators-heading" style={{ margin: "48px 0 16px", fontSize: "24px" }}>
            Top creators
          </h2>
          <div className="creators">
            {creators.map((c) => (
              <Link
                key={c.u.id}
                href={`/profile/${encodeURIComponent(c.u.username)}`}
                className="card creator"
              >
                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <div className="avatar" style={{ width: 48, height: 48, fontSize: "18px", borderRadius: 12 }}>
                    {c.u.username[0] || "?"}
                  </div>
                  <div>
                    <b>@{c.u.username}</b>
                    <div className="muted tiny">{c.u.bio || "Creator"}</div>
                  </div>
                </div>
                <div className="stats" style={{ marginTop: 0 }}>
                  <span>{c.ss.length} surveys</span>
                  <span><Play size={14} strokeWidth={1.65} aria-hidden="true" /> {c.resp} responses</span>
                  <span>{c.fol} followers</span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </>
  );
}
