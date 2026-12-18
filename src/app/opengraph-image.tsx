import { ImageResponse } from "next/og";
import { site } from "@content/site";

export const alt = `${site.name}: AI you can actually use`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", background: "#fbf8f3", padding: 64, border: "12px solid #1c1917" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 18, fontSize: 40, fontWeight: 800, color: "#1c1917" }}>
          <div style={{ width: 64, height: 64, borderRadius: 16, background: "#ffb547", border: "4px solid #1c1917", display: "flex" }} />
          stepUpwithAI
        </div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 92, fontWeight: 800, color: "#1c1917", lineHeight: 1, letterSpacing: -3 }}>
          <span>AI you can</span>
          <span style={{ display: "flex" }}><span style={{ background: "#ffb547", padding: "0 12px" }}>actually</span>&nbsp;use.</span>
        </div>
        <div style={{ display: "flex", fontSize: 32, color: "#57534e" }}>For work, business and daily life. No coding.</div>
      </div>
    ),
    size,
  );
}
