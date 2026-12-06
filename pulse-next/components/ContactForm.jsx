"use client";
import { useState } from "react";
import { Check, CheckCircle2, Copy, Send } from "lucide-react";

export default function ContactForm({ contactEmail }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("General Support");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);

  const formattedBody = `Name: ${name.trim()}\nReply-To: ${email.trim()}\nTopic: ${topic}\n\n${message.trim()}`;

  function handleSubmit(e) {
    e.preventDefault();
    setError("");

    const n = name.trim();
    const em = email.trim();
    const msg = message.trim();

    if (!n) return setError("Please enter your name.");
    if (!em || !/^\S+@\S+\.\S+$/.test(em)) return setError("Please enter a valid email address.");
    if (msg.length < 15) return setError("Please provide at least 15 characters describing your inquiry.");

    if (contactEmail) {
      const subject = encodeURIComponent(`[EzeeTik ${topic}] Inquiry from ${n}`);
      const body = encodeURIComponent(`Name: ${n}\nReply-To: ${em}\nTopic: ${topic}\n\n${msg}`);
      window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    }
    setSubmitted(true);
  }

  async function copyInquiry() {
    try {
      await navigator.clipboard.writeText(formattedBody);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {}
  }

  if (submitted) {
    return (
      <div className="card card-p" style={{ textAlign: "center", padding: "40px 24px" }}>
        <div className="completion-icon" style={{ color: "var(--good)", background: "color-mix(in srgb, var(--good) 12%, var(--surface))" }}>
          <CheckCircle2 size={32} strokeWidth={1.5} aria-hidden="true" />
        </div>
        <h2 style={{ fontSize: "22px", marginBottom: "8px" }}>
          {contactEmail ? "Your email draft is ready" : "Thanks for reaching out"}
        </h2>
        <p className="muted" style={{ maxWidth: "30rem", margin: "0 auto 20px" }}>
          {contactEmail ? (
            <>
              If your email app did not open automatically, please send your message directly to{" "}
              <a href={`mailto:${contactEmail}`} style={{ color: "var(--accent1)", fontWeight: 600 }}>
                {contactEmail}
              </a>
              .
            </>
          ) : (
            "Your inquiry details are formatted below. Please copy a copy for your records—our support inbox is currently being finalized."
          )}
        </p>
        {!contactEmail && (
          <pre
            className="code"
            style={{
              textAlign: "left",
              padding: "16px",
              marginBottom: "20px",
              whiteSpace: "pre-wrap",
              lineHeight: 1.6,
            }}
          >
            {formattedBody}
          </pre>
        )}
        <div style={{ display: "flex", gap: "8px", justifyContent: "center", flexWrap: "wrap" }}>
          {!contactEmail && (
            <button type="button" className="btn btn-p" onClick={copyInquiry}>
              {copied ? <><Check size={16} strokeWidth={1.65} aria-hidden="true" /> Copied</> : <><Copy size={16} strokeWidth={1.65} aria-hidden="true" /> Copy message</>}
            </button>
          )}
          <button
            type="button"
            className="btn btn-g"
            onClick={() => {
              setSubmitted(false);
              setCopied(false);
              setMessage("");
            }}
          >
            Send another message
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="card card-p" onSubmit={handleSubmit} noValidate style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
      <h2 style={{ fontSize: "22px" }}>Send us a message</h2>
      <div>
        <label htmlFor="contact-name">Your name</label>
        <input id="contact-name" maxLength={80} placeholder="Alex Rivera" value={name} onChange={(e) => setName(e.target.value)} />
      </div>
      <div>
        <label htmlFor="contact-email">Email address</label>
        <input id="contact-email" type="email" maxLength={120} placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div>
        <label htmlFor="contact-topic">Topic</label>
        <select id="contact-topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
          <option value="General Support">General Support</option>
          <option value="Survey Abuse / Policy Report">Survey Abuse / Policy Report</option>
          <option value="Privacy & Data Request">Privacy &amp; Data Request</option>
          <option value="Feature Feedback">Feature Feedback</option>
          <option value="Partnerships">Partnerships</option>
        </select>
      </div>
      <div>
        <label htmlFor="contact-msg">Message</label>
        <textarea
          id="contact-msg"
          rows={5}
          maxLength={2000}
          placeholder="Tell us how we can help, or include the survey URL if reporting an issue…"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>
      {error && <div className="err-box" role="alert">{error}</div>}
      <div>
        <button type="submit" className="btn btn-p">
          <Send size={16} strokeWidth={1.65} aria-hidden="true" /> {contactEmail ? "Send Message" : "Format Inquiry"}
        </button>
      </div>
    </form>
  );
}
