import { ImageResponse } from "next/og"
import { loadSerifFont } from "@/lib/og-font"

export const size = { width: 180, height: 180 }
export const contentType = "image/png"

export default async function AppleIcon() {
  const font = await loadSerifFont()
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#161514",
          color: "#f7f5f0",
          borderRadius: 0,
          fontFamily: "Serif",
          fontSize: 110,
          letterSpacing: -1,
          position: "relative",
        }}
      >
        SG
        <div style={{ position: "absolute", right: 30, bottom: 36, width: 18, height: 18, borderRadius: 999, background: "#f0783c" }} />
      </div>
    ),
    { ...size, fonts: font ? [{ name: "Serif", data: font, style: "normal", weight: 400 }] : [] },
  )
}
