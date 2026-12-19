import { ImageResponse } from "next/og";
import { heroTags, site } from "@/content";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  const [primary, ...rest] = site.tagline.split(" · ");
  const secondary = rest.join(" · ");
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "#0a0b0d",
          backgroundImage: "radial-gradient(rgba(255,255,255,0.08) 1.5px, transparent 1.5px)",
          backgroundSize: "28px 28px",
          color: "#e8e6e1",
          fontFamily: "monospace",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, color: "#868b94" }}>
          <span style={{ color: "#6ee7a0" }}>~/</span>samyak
          <span style={{ color: "#6ee7a0", margin: "0 12px" }}>$</span>whoami
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 96, fontWeight: 700, letterSpacing: -3, fontFamily: "sans-serif" }}>
            {site.name}
          </div>
          <div style={{ fontSize: 38, marginTop: 20, color: "#e8e6e1", fontFamily: "sans-serif" }}>{primary}</div>
          <div style={{ fontSize: 38, marginTop: 6, color: "#9a9ea6", fontFamily: "sans-serif" }}>{secondary}</div>
        </div>
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap" }}>
          {heroTags.map((t) => (
            <div
              key={t}
              style={{
                display: "flex",
                fontSize: 22,
                padding: "6px 14px",
                border: "1px solid #353942",
                borderRadius: 6,
                color: "#9a9ea6",
              }}
            >
              {t}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
