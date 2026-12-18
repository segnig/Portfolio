import { ImageResponse } from "next/og"
import { loadSansFont, loadSerifFont } from "@/lib/og-font"

export const alt = "Segni Girma — Software Engineer & Data Scientist"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default async function OpengraphImage() {
  const [regular, italic, sans] = await Promise.all([loadSerifFont(), loadSerifFont(true), loadSansFont()])
  const fonts = [
    ...(regular ? [{ name: "Serif", data: regular, style: "normal" as const, weight: 400 as const }] : []),
    ...(italic ? [{ name: "Serif", data: italic, style: "italic" as const, weight: 400 as const }] : []),
    ...(sans ? [{ name: "Sans", data: sans, style: "normal" as const, weight: 400 as const }] : []),
  ]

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
          background: "#f7f5f0",
          color: "#161514",
          fontFamily: "Serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 20, letterSpacing: 3, color: "#66625b", fontFamily: "Sans" }}>
          <div style={{ width: 12, height: 12, borderRadius: 999, background: "#c2410c" }} />
          SOFTWARE ENGINEER & DATA SCIENTIST · ADAMA, ETHIOPIA
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 132, lineHeight: 1, letterSpacing: -3 }}>Segni Girma</div>
          <div style={{ display: "flex", fontSize: 54, lineHeight: 1.15, marginTop: 28, color: "#3d3a36" }}>
            Production backends &amp;&nbsp;<span style={{ fontStyle: "italic", color: "#c2410c" }}>data-driven</span>&nbsp;products.
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", borderTop: "1px solid #e2ded4", paddingTop: 24, fontSize: 24, color: "#66625b", fontFamily: "Sans" }}>
          <span>nalack.com · staygent.tech · ShopAlly</span>
          <span>Best A2SVian of the Year 2025</span>
        </div>
      </div>
    ),
    { ...size, fonts },
  )
}
