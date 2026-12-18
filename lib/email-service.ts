export interface ContactFormData {
  name: string
  email: string
  subject: string
  message: string
  /** Honeypot field: must stay empty. */
  website?: string
}

export interface EmailResponse {
  success: boolean
  message: string
  /** True when the mail client was opened because the server could not send. */
  fallback?: boolean
}

// Used only for the mailto fallback; the server decides where form emails go.
const PUBLIC_EMAIL = "segnigirma11@gmail.com"

export class EmailService {
  private static openEmailClient(formData: ContactFormData): void {
    const subject = encodeURIComponent(formData.subject)
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    )
    window.open(`mailto:${PUBLIC_EMAIL}?subject=${subject}&body=${body}`, "_blank")
  }

  static async sendEmail(formData: ContactFormData): Promise<EmailResponse> {
    let response: Response
    try {
      response = await fetch("/api/send-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      })
    } catch {
      this.openEmailClient(formData)
      return { success: true, fallback: true, message: "Opened your email client. Please send the message manually." }
    }

    const result = await response.json().catch(() => ({}))

    if (response.ok && result.success) {
      return { success: true, message: "Email sent successfully! I'll get back to you soon." }
    }

    // Server-side failure (not configured, provider down): let the visitor send it themselves.
    if (response.status >= 500) {
      this.openEmailClient(formData)
      return { success: true, fallback: true, message: "Opened your email client. Please send the message manually." }
    }

    // Validation or rate-limit errors: show the server's message.
    return { success: false, message: result.message || "Failed to send email. Please try again." }
  }
}
