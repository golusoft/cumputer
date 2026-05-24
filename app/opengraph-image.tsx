import { ImageResponse } from "next/og";
import { siteConfig } from "@/lib/site";

export const runtime = "edge";
export const alt = `${siteConfig.name} — ${siteConfig.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default async function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "80px",
          background:
            "radial-gradient(ellipse at top left, #7c3aed55 0%, transparent 50%), radial-gradient(ellipse at bottom right, #06b6d455 0%, transparent 50%), #0a0a14",
          color: "#fff",
          fontFamily: "system-ui, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 14,
              background: "linear-gradient(135deg, #7c3aed, #d946ef)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 36,
              fontWeight: 700,
            }}
          >
            R
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 28, fontWeight: 600 }}>Radha Computech</div>
            <div style={{ fontSize: 16, opacity: 0.6, letterSpacing: 4 }}>
              FUTURE TECH
            </div>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              fontSize: 72,
              fontWeight: 600,
              lineHeight: 1.05,
              maxWidth: 1000,
            }}
          >
            India's next generation{" "}
            <span
              style={{
                background: "linear-gradient(90deg, #a78bfa, #06b6d4)",
                backgroundClip: "text",
                color: "transparent",
              }}
            >
              AI &amp; Tech
            </span>{" "}
            learning platform
          </div>
          <div style={{ fontSize: 28, opacity: 0.7, maxWidth: 900 }}>
            Industry-ready internships · AI training · Software solutions
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 22,
            opacity: 0.7,
          }}
        >
          <span>radhacomputech.com</span>
          <span>Sheikhpura · Bihar · India</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
