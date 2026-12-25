/**
 * The only place the site talks to a backend. The endpoint emails the inquiry
 * over SMTP (see /server/inquiry.mjs). To use another service, change this file.
 */
export interface Inquiry {
  type: 'contact' | 'song'
  fields: Record<string, string>
  /** Honeypot. Always empty for real people. */
  website: string
}

export type InquiryResult = { ok: true } | { ok: false; message: string }

const messages: Record<string, string> = {
  not_configured: 'Online requests are not switched on yet, so this was not sent.',
  rate_limited: 'You have sent several messages in a short time. Please wait 15 minutes and try again.',
  invalid: 'Some details were not accepted. Please check your answers and try again.',
}
const fallback = 'We could not send this just now. Your answers are still here, so please try again in a moment.'

export async function sendInquiry(inquiry: Inquiry): Promise<InquiryResult> {
  try {
    const response = await fetch(`${import.meta.env.VITE_API_URL ?? ''}/api/inquiry`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(inquiry),
      signal: AbortSignal.timeout(45_000),
    })
    const body: unknown = await response.json()
    const { ok, code } = body as { ok?: boolean; code?: string }
    // Only an explicit confirmation counts; a static host may answer 200 with HTML.
    if (response.ok && ok === true) return { ok: true }
    return { ok: false, message: messages[code ?? ''] ?? fallback }
  } catch {
    return { ok: false, message: fallback }
  }
}
