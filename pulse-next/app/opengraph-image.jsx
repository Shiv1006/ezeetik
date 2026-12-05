import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "EzeeTik — Free Online Survey Maker & Shareable Questionnaires";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "linear-gradient(135deg, #0e0e18 0%, #1c1738 55%, #2a183a 100%)",
          color: "#ffffff",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "14px",
            fontSize: 30,
            fontWeight: 800,
            letterSpacing: "-0.03em",
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 12,
              background: "linear-gradient(120deg, #6c47ff, #ff5c8a)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 24,
            }}
          >
            E
          </div>
          <span>EzeeTik</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "20px", maxWidth: "920px" }}>
          <div
            style={{
              fontSize: 64,
              fontWeight: 800,
              lineHeight: 1.06,
              letterSpacing: "-0.04em",
            }}
          >
            Create Free Online Surveys &amp; Collect Meaningful Feedback
          </div>
          <div style={{ fontSize: 28, color: "rgba(255,255,255,0.78)", lineHeight: 1.4 }}>
            Build interactive questionnaires, share via link or QR code, and analyze live results.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            gap: "18px",
            fontSize: 22,
            color: "rgba(255,255,255,0.85)",
          }}
        >
          <span>www.ezeetik.com</span>
          <span>·</span>
          <span>Free Survey Maker</span>
          <span>·</span>
          <span>Templates &amp; Live Analytics</span>
        </div>
      </div>
    ),
    size
  );
}
