import { NextRequest, NextResponse } from "next/server"

export const runtime = "nodejs"

const LIMITS = { name: 100, email: 254, subject: 200, message: 5000 }
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

// Best-effort in-memory rate limit: 5 messages per IP per 10 minutes.
// Resets on cold start, which is fine for a portfolio contact form.
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map<string, number[]>()

function rateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  if (hits.size > 5000) hits.clear()
  return recent.length > MAX_PER_WINDOW
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;")
}

function fail(message: string, status: number) {
  return NextResponse.json({ success: false, message }, { status })
}

export async function POST(request: NextRequest) {
  let body: Record<string, unknown>
  try {
    body = await request.json()
  } catch {
    return fail("Invalid request body", 400)
  }

  // Honeypot: real visitors never fill this hidden field.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ success: true, message: "Email sent successfully" })
  }

  const field = (k: keyof typeof LIMITS) => (typeof body[k] === "string" ? (body[k] as string).trim() : "")
  const name = field("name")
  const email = field("email")
  const subject = field("subject")
  const message = field("message")

  if (!name || !email || !subject || !message) return fail("Missing required fields", 400)
  if (!EMAIL_RE.test(email)) return fail("Invalid email format", 400)
  for (const k of Object.keys(LIMITS) as (keyof typeof LIMITS)[]) {
    if (field(k).length > LIMITS[k]) return fail(`The ${k} field is too long`, 400)
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
  if (rateLimited(ip)) return fail("Too many messages. Please try again later.", 429)

  const user = process.env.GMAIL_USER
  const pass = process.env.GMAIL_APP_PASSWORD
  // The recipient is fixed on the server and never taken from the request.
  const to = process.env.CONTACT_TO_EMAIL || user
  if (!user || !pass || !to) {
    console.error("Contact form: GMAIL_USER / GMAIL_APP_PASSWORD are not configured")
    return fail("Email is not configured on the server.", 503)
  }

  // Strip line breaks so the subject cannot inject headers.
  const safeSubject = subject.replace(/[\r\n]+/g, " ")

  try {
    const nodemailer = await import("nodemailer")
    const transporter = nodemailer.default.createTransport({
      service: "gmail",
      auth: { user, pass },
    })

    await transporter.sendMail({
      from: `"Portfolio Contact" <${user}>`,
      to,
      replyTo: { name: name.replace(/[\r\n"]+/g, " "), address: email },
      subject: `Portfolio Contact: ${safeSubject}`,
      text: `New contact form submission\n\nName: ${name}\nEmail: ${email}\nSubject: ${safeSubject}\n\nMessage:\n${message}\n`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #333;">New Portfolio Contact Form Submission</h2>
          <div style="background: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
            <p><strong>Name:</strong> ${escapeHtml(name)}</p>
            <p><strong>Email:</strong> ${escapeHtml(email)}</p>
            <p><strong>Subject:</strong> ${escapeHtml(safeSubject)}</p>
          </div>
          <div style="background: #fff; padding: 20px; border: 1px solid #ddd; border-radius: 8px;">
            <h3 style="color: #555;">Message:</h3>
            <p style="line-height: 1.6; color: #333; white-space: pre-wrap;">${escapeHtml(message)}</p>
          </div>
        </div>
      `,
    })

    return NextResponse.json({ success: true, message: "Email sent successfully" })
  } catch (error) {
    console.error("Contact form: failed to send email:", error instanceof Error ? error.message : error)
    return fail("Failed to send email. Please try again later.", 502)
  }
}
