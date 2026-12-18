// Loads Google Fonts as TTF for next/og image generation (runs at build time).
// Each loader returns undefined if Google Fonts is unreachable; images then use the default font.
async function loadGoogleFont(family: string): Promise<ArrayBuffer | undefined> {
  try {
    const css = await (await fetch(`https://fonts.googleapis.com/css2?family=${family}`)).text()
    const url = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1]
    if (!url) return undefined
    return await (await fetch(url)).arrayBuffer()
  } catch {
    return undefined
  }
}

/** Fraunces at its display optical size, light weight. */
export const loadSerifFont = (italic = false) =>
  loadGoogleFont(italic ? "Fraunces:ital,opsz,wght@1,144,300" : "Fraunces:opsz,wght@144,300")

/** Geist regular, for small text. */
export const loadSansFont = () => loadGoogleFont("Geist:wght@400")
