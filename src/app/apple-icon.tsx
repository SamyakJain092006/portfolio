import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#0a0b0d" }}>
        <svg viewBox="0 0 32 32" width="180" height="180">
          <path d="M8 11l5 5-5 5" fill="none" stroke="#6ee7a0" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M15.5 22h8.5" stroke="#e8e6e1" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      </div>
    ),
    size,
  );
}
