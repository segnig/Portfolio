// Public site URL, used for canonical links, Open Graph, robots and sitemap.
// Set NEXT_PUBLIC_SITE_URL in production; on Vercel the production domain is used automatically.
export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000")
).replace(/\/+$/, "")
