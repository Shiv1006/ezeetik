"use client";
import { useEffect, useState } from "react";
import { useApp } from "@/lib/app-context";
import { COUNTS, SURVEY_SEL, cnt, loadCounts, q, reg } from "@/lib/data";
import { sb } from "@/lib/supabase";
import SurveyCard from "@/components/SurveyCard";
import { Fail, Loading } from "@/components/Ui";
import { Check, Inbox, Pencil, Plus, UserSearch } from "lucide-react";

function BioModal({ onSaved }) {
  const { session, closeModal, toast, setBio } = useApp();
  const [bio, setBioText] = useState(session.bio || "");
  async function save() {
    const b = bio.trim().slice(0, 160);
    try {
      await q(sb.from("profiles").update({ bio: b }).eq("id", session.id));
      setBio(b);
      closeModal();
      toast("Bio updated");
      onSaved();
    } catch (e) {
      toast(e.message);
    }
  }
  return (
    <>
      <h3>Edit your bio</h3>
      <div style={{ marginTop: "16px" }}>
        <textarea rows={3} maxLength={160} placeholder="Tell people what you make…" value={bio} onChange={(e) => setBioText(e.target.value)} />
      </div>
      <div style={{ display: "flex", gap: "8px", justifyContent: "flex-end", marginTop: "20px" }}>
        <button className="btn btn-g" onClick={closeModal}>Cancel</button>
        <button className="btn btn-p" onClick={save}>Save</button>
      </div>
    </>
  );
}

export default function ProfileClient({ initialData, username }) {
  const { session, toast, authModal, openModal, signOut } = useApp();
  const [data, setData] = useState(initialData || null);
  const [loading, setLoading] = useState(!initialData);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (initialData && initialData.counts) {
      Object.assign(COUNTS, initialData.counts);
    }
  }, [initialData]);

  async function reload() {
    setLoading(true);
    setError(null);
    try {
      const u = await q(sb.from("profiles").select("id,username,bio").eq("username", username).maybeSingle());
      if (!u) {
        setData({ missing: true });
        return;
      }
      const rows = await q(sb.from("surveys").select(SURVEY_SEL).eq("owner_id", u.id).eq("status", "published").order("created_at", { ascending: false }));
      await loadCounts();
      const fol = await q(sb.from("follows").select("follower_id").eq("followee_id", u.id));
      setData({ user: u, surveys: reg(rows), counts: { ...COUNTS }, follows: fol });
    } catch (e) {
      setError(e);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!initialData) reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [username, initialData]);

  if (loading && !data) return <Loading />;
  if (error && !data) return <Fail error={error} onRetry={reload} />;
  if (!data || data.missing || !data.user) {
    return (
      <div className="wrap page">
        <div className="card empty">
          <div className="icon-status" aria-hidden="true">
            <UserSearch size={32} strokeWidth={1.5} />
          </div>
          <h1>Creator not found</h1>
          <p className="muted">No creator named @{username}.</p>
        </div>
      </div>
    );
  }

  const { user: u, surveys: pub = [], counts = {}, follows: fol = [] } = data;
  const getCount = (id) => (typeof counts[id] === "number" ? counts[id] : cnt(id));
  const resp = pub.reduce((n, s) => n + getCount(s.id), 0);
  const isMe = session && session.id === u.id;
  const isFollowing = session && !isMe && fol.some((f) => f.follower_id === session.id);

  async function toggleFollow() {
    if (!session) return authModal("in");
    try {
      if (isFollowing) await q(sb.from("follows").delete().eq("follower_id", session.id).eq("followee_id", u.id));
      else {
        await q(sb.from("follows").insert({ follower_id: session.id, followee_id: u.id }));
        toast(`Following @${u.username}`);
      }
      reload();
    } catch (e) {
      toast(e.message);
    }
  }

  return (
    <div className="wrap page" style={{ maxWidth: 780 }}>
      <div className="card profile-head">
        <div className="avatar">{u.username[0] || "?"}</div>
        <div style={{ flex: 1, minWidth: 200 }}>
          <h1 style={{ fontSize: "28px" }}>@{u.username}</h1>
          <p className="muted small">{u.bio || "EzeeTik creator"}</p>
          <div style={{ display: "flex", gap: "20px", marginTop: "8px", color: "var(--muted)", fontSize: "14px", flexWrap: "wrap", fontVariantNumeric: "tabular-nums" }}>
            <span><b style={{ color: "var(--ink)" }}>{fol.length}</b> followers</span>
            <span><b style={{ color: "var(--ink)" }}>{pub.length}</b> surveys</span>
            <span><b style={{ color: "var(--ink)" }}>{resp}</b> responses</span>
          </div>
        </div>
        {isMe ? (
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <button className="btn btn-g btn-s" onClick={() => openModal(<BioModal onSaved={reload} />)}>
              <Pencil size={14} strokeWidth={1.65} aria-hidden="true" /> Edit bio
            </button>
            <button className="btn btn-g btn-s" onClick={signOut}>Sign out</button>
          </div>
        ) : (
          <button className={`btn ${isFollowing ? "btn-g" : "btn-p"}`} onClick={toggleFollow}>
            {isFollowing ? <><Check size={16} strokeWidth={1.65} aria-hidden="true" /> Following</> : <><Plus size={16} strokeWidth={1.65} aria-hidden="true" /> Follow</>}
          </button>
        )}
      </div>
      <h2 style={{ marginBottom: "16px", fontSize: "24px" }}>Surveys by @{u.username}</h2>
      {pub.length ? (
        <div className="survey-grid" style={{ gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))" }}>
          {pub.map((s) => <SurveyCard key={s.id} s={s} responseCount={getCount(s.id)} />)}
        </div>
      ) : (
        <div className="card empty">
          <div className="icon-status" aria-hidden="true">
            <Inbox size={32} strokeWidth={1.5} />
          </div>
          No public surveys yet.
        </div>
      )}
    </div>
  );
}
