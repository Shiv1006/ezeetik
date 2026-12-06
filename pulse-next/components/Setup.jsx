import { Plug } from "lucide-react";

export default function Setup() {
  return (
    <div className="wrap page" style={{ maxWidth: 680 }}>
      <div className="card card-p" style={{ padding: "32px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "12px", marginBottom: "12px" }}>
          <span className="info-ic" style={{ marginBottom: 0 }} aria-hidden="true">
            <Plug size={20} strokeWidth={1.65} />
          </span>
          <h2 style={{ fontSize: "28px" }}>One last step: connect Supabase</h2>
        </div>
        <p className="muted" style={{ marginBottom: "16px" }}>
          Create a <span className="code">.env.local</span> file in the project root (see <span className="code">.env.local.example</span>) and add your project values, then restart the dev server:
        </p>
        <pre className="code" style={{ display: "block", padding: "16px", whiteSpace: "pre-wrap", lineHeight: 1.7 }}>
{`NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi…`}
        </pre>
        <p className="small muted" style={{ marginTop: "16px" }}>
          Find them in <b>Supabase → Project Settings → API</b> (Project URL and the <b>anon public</b> key). Never use the <span className="code">service_role</span> key in the browser.
        </p>
      </div>
    </div>
  );
}
