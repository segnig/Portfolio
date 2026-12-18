import { ImageResponse } from "next/og"
import { loadSerifFont } from "@/lib/og-font"

export const size = { width: 64, height: 64 }
export const contentType = "image/png"

export default async function Icon() {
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
          borderRadius: 14,
          fontFamily: "Serif",
          fontSize: 40,
          letterSpacing: -1,
          position: "relative",
        }}
      >
        SG
        <div style={{ position: "absolute", right: 9, bottom: 11, width: 7, height: 7, borderRadius: 999, background: "#f0783c" }} />
      </div>
    ),
    { ...size, fonts: font ? [{ name: "Serif", data: font, style: "normal", weight: 400 }] : [] },
  )
}
