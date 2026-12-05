"use client";
import Link from "next/link";
import { useState } from "react";
import { BookOpen, Check, GraduationCap, Video, Wrench } from "lucide-react";

const MINI = {
  q: "What's your favorite way to learn?",
  opts: [
    { label: "Videos", Icon: Video },
    { label: "Books", Icon: BookOpen },
    { label: "Projects", Icon: Wrench },
    { label: "Courses", Icon: GraduationCap },
  ],
  votes: [38, 17, 32, 13],
};

export default function MiniSurvey() {
  const [votes, setVotes] = useState(MINI.votes);
  const [picked, setPicked] = useState(null);
  const answered = picked !== null;
  const total = votes.reduce((a, b) => a + b, 0);

  const pick = (i) => {
    if (answered) return;
    setVotes((v) => v.map((n, j) => (j === i ? n + 1 : n)));
    setPicked(i);
  };

  if (answered) {
    const pp = Math.round((votes[picked] / total) * 100);
    return (
      <>
        <h3>{MINI.q}</h3>
        <div className="mini-q">
          {MINI.opts.map(({ label, Icon }, i) => {
            const p = Math.round((votes[i] / total) * 100);
            return (
              <div key={label} className={`mini-opt ${picked === i ? "picked" : ""}`}>
                <i className="bar" style={{ width: p + "%" }} />
                <span className="mini-opt-ic" aria-hidden="true">
                  <Icon size={16} strokeWidth={1.65} />
                </span>
                <span><b>{p}%</b> · {label}</span>
              </div>
            );
          })}
        </div>
        <div className="mini-result" style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Check size={16} strokeWidth={1.75} aria-hidden="true" /> You&apos;re with the {pp}%!{" "}
          <Link href="/create" style={{ textDecoration: "underline", color: "var(--accent1)" }}>
            Create your own
          </Link>
        </div>
      </>
    );
  }

  return (
    <>
      <h3>{MINI.q}</h3>
      <p className="muted tiny">Tap an answer to see live results</p>
      <div className="mini-q">
        {MINI.opts.map(({ label, Icon }, i) => (
          <button key={label} type="button" className="mini-opt" onClick={() => pick(i)}>
            <span className="mini-opt-ic" aria-hidden="true">
              <Icon size={16} strokeWidth={1.65} />
            </span>
            <span>{label}</span>
          </button>
        ))}
      </div>
    </>
  );
}
