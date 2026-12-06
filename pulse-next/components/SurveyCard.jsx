import Link from "next/link";
import { catMeta } from "@/lib/constants";
import { cnt, viralScore } from "@/lib/data";
import { estTime, formatDeadline, timeAgo } from "@/lib/utils";
import { CategoryIcon } from "@/components/Ui";
import { Clock, Flame, Play, Share2 } from "lucide-react";

export default function SurveyCard({ s, responseCount }) {
  const r = typeof responseCount === "number" ? responseCount : cnt(s.id);
  const m = catMeta(s.category);
  const ageH = Math.max(0, (Date.now() - s.createdAt) / 3600000);
  const recency = Math.max(0, 48 - ageH) / 48;
  const serverScore = Math.round(
    Math.min(99, (r * 0.45 + (s.shares || 0) * 2.2 + recency * 38) / (1 + ageH / 72))
  );
  const displayScore = typeof responseCount === "number" ? serverScore : viralScore(s);

  return (
    <article className="scard">
      <Link href={`/s/${s.slug}`} className="scard-link">
        <div className="cover" style={{ background: m.bg }}>
          <span className="cov-hot">
            <Flame size={14} strokeWidth={1.65} aria-hidden="true" /> {displayScore}
          </span>
          <span className="cov-icon-box" aria-hidden="true">
            <CategoryIcon category={s.category} size={20} strokeWidth={1.65} />
          </span>
          <span className="cov-cat">{s.category}</span>
        </div>
        <div className="sbody">
          <h3>{s.title}</h3>
          <div className="by">
            <i className="av" aria-hidden="true">{(s.creator || "?")[0]}</i>
            <span>@{s.creator}</span>
            <span>· {s.questions.length} questions · ~{estTime(s)}s</span>
          </div>
          <div className="stats">
            <span><Play size={14} strokeWidth={1.65} aria-hidden="true" /> {r} responses</span>
            <span><Share2 size={14} strokeWidth={1.65} aria-hidden="true" /> {s.shares || 0} shares</span>
            {s.status === "published" && s.expiresAt && (
              <span
                className="chip"
                style={{
                  fontSize: "12px",
                  padding: "2px 8px",
                  color: Date.now() > s.expiresAt ? "var(--bad)" : "var(--muted)",
                }}
              >
                <Clock size={12} strokeWidth={1.65} aria-hidden="true" /> {formatDeadline(s.expiresAt)}
              </span>
            )}
            <span style={{ marginLeft: "auto" }}>{timeAgo(s.createdAt)}</span>
          </div>
        </div>
      </Link>
    </article>
  );
}
