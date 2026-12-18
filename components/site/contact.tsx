"use client"

import { useState, type FormEvent } from "react"
import { ArrowUpRight, Check, Copy } from "lucide-react"
import { EmailService } from "@/lib/email-service"
import { EMAIL, socials } from "@/data/socials"

type Field = "name" | "email" | "subject" | "message"
type Status = { kind: "idle" | "sending" | "success" | "fallback" | "error"; message?: string }

const LIMITS: Record<Field, number> = { name: 100, email: 254, subject: 200, message: 5000 }
const EMPTY: Record<Field, string> = { name: "", email: "", subject: "", message: "" }

export function Contact() {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({})
  const [status, setStatus] = useState<Status>({ kind: "idle" })
  const [honeypot, setHoneypot] = useState("")
  const [copied, setCopied] = useState(false)

  const validate = () => {
    const next: Partial<Record<Field, string>> = {}
    if (!form.name.trim()) next.name = "Please add your name."
    if (!form.email.trim()) next.email = "Please add your email."
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) next.email = "That email doesn't look right."
    if (!form.subject.trim()) next.subject = "A short subject helps."
    if (!form.message.trim()) next.message = "What would you like to talk about?"
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!validate()) {
      const el = e.currentTarget
      el.classList.add("animate-shake")
      setTimeout(() => el.classList.remove("animate-shake"), 450)
      return
    }
    setStatus({ kind: "sending" })
    try {
      const result = await EmailService.sendEmail({ ...form, website: honeypot })
      if (result.success && !result.fallback) {
        setForm(EMPTY)
        setStatus({ kind: "success", message: "Thanks — your message is on its way. I'll reply soon." })
      } else if (result.success) {
        setStatus({ kind: "fallback", message: result.message })
      } else {
        setStatus({ kind: "error", message: result.message })
      }
    } catch {
      setStatus({ kind: "error", message: `Something went wrong. You can email me directly at ${EMAIL}.` })
    }
  }

  const update = (field: Field, value: string) => {
    setForm((f) => ({ ...f, [field]: value }))
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }))
    if (status.kind !== "idle" && status.kind !== "sending") setStatus({ kind: "idle" })
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <section id="contact" className="dark relative overflow-hidden border-t border-border bg-card text-foreground">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="aurora aurora-a -top-32 -left-24 h-[28rem] w-[28rem] bg-[var(--grad-1)] !opacity-[0.14]" />
        <div className="aurora aurora-c -right-32 bottom-0 h-[30rem] w-[30rem] bg-[var(--grad-3)] !opacity-[0.14]" />
      </div>
      <div className="relative mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="eyebrow">
              <span className="text-primary">06</span>
              <span className="mx-2">/</span>
              Contact
            </p>
          </div>

          <div className="lg:col-span-9">
            <h2 className="font-serif text-4xl leading-[1.05] font-light tracking-tight text-balance md:text-6xl">
              Have a role or a project in mind? <em className="text-gradient">Let&apos;s talk.</em>
            </h2>

            <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3">
              <a href={`mailto:${EMAIL}`} className="link-underline text-xl font-medium tracking-tight md:text-2xl">
                {EMAIL}
              </a>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-1.5 rounded-full border border-input px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-muted-foreground hover:text-foreground"
              >
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>

            <div className="mt-16 grid gap-14 md:grid-cols-12">
              <form onSubmit={onSubmit} noValidate className="space-y-8 md:col-span-8">
                {/* Honeypot field, hidden from people; bots tend to fill it in */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label>
                    Website
                    <input type="text" name="website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
                  </label>
                </div>

                <div className="grid gap-8 sm:grid-cols-2">
                  <Input field="name" label="Name" autoComplete="name" form={form} errors={errors} update={update} />
                  <Input field="email" label="Email" type="email" autoComplete="email" form={form} errors={errors} update={update} />
                </div>
                <Input field="subject" label="Subject" form={form} errors={errors} update={update} />
                <Input field="message" label="Message" multiline form={form} errors={errors} update={update} />

                <div className="flex flex-wrap items-center gap-6">
                  <button
                    type="submit"
                    disabled={status.kind === "sending"}
                    className="bg-gradient-brand inline-flex items-center gap-2 rounded-full px-7 py-3 text-sm font-semibold text-white shadow-lg shadow-fuchsia-900/30 transition-transform hover:-translate-y-0.5 disabled:opacity-60"
                  >
                    {status.kind === "sending" ? "Sending…" : "Send message"}
                    {status.kind !== "sending" && <span aria-hidden>→</span>}
                  </button>
                  <p
                    role="status"
                    aria-live="polite"
                    className={`text-sm ${status.kind === "error" ? "text-red-300" : status.kind === "success" ? "text-emerald-300" : "text-muted-foreground"}`}
                  >
                    {status.message}
                  </p>
                </div>
              </form>

              <div className="md:col-span-4">
                <p className="eyebrow mb-4">Elsewhere</p>
                <ul className="border-t border-border">
                  {socials.map((s) => (
                    <li key={s.name} className="border-b border-border">
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between py-3 text-sm"
                      >
                        <span>{s.name}</span>
                        <span className="flex items-center gap-1 font-mono text-xs text-muted-foreground group-hover:text-primary">
                          {s.handle}
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

type InputProps = {
  field: Field
  label: string
  type?: string
  autoComplete?: string
  multiline?: boolean
  form: Record<Field, string>
  errors: Partial<Record<Field, string>>
  update: (field: Field, value: string) => void
}

function Input({ field, label, type = "text", autoComplete, multiline, form, errors, update }: InputProps) {
  const id = `contact-${field}`
  const error = errors[field]
  const base =
    "peer w-full border-0 border-b bg-transparent px-0 py-2 text-base text-foreground placeholder-transparent outline-none transition-colors focus:border-primary focus-visible:outline-none"
  const border = error ? "border-red-300" : "border-input"

  return (
    <div>
      <label htmlFor={id} className="eyebrow">
        {label}
      </label>
      {multiline ? (
        <textarea
          id={id}
          rows={4}
          maxLength={LIMITS[field]}
          value={form[field]}
          onChange={(e) => update(field, e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${base} ${border} resize-none`}
        />
      ) : (
        <input
          id={id}
          type={type}
          autoComplete={autoComplete}
          maxLength={LIMITS[field]}
          value={form[field]}
          onChange={(e) => update(field, e.target.value)}
          aria-invalid={!!error}
          aria-describedby={error ? `${id}-error` : undefined}
          className={`${base} ${border}`}
        />
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm text-red-300">
          {error}
        </p>
      )}
    </div>
  )
}
