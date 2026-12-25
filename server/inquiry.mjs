import nodemailer from 'nodemailer'

const MAX_BODY = 64 * 1024
const MAX_FIELD = 5000
const WINDOW_MS = 15 * 60 * 1000
const MAX_PER_WINDOW = 5

/** Only these fields are ever put in the email, in this order. */
const FORMS = {
  contact: {
    subject: 'New contact message',
    fields: { name: 'Name', email: 'Email', phone: 'Phone', occasion: 'Occasion', message: 'Message' },
    required: ['name', 'email', 'message'],
  },
  song: {
    subject: 'New custom song request',
    fields: {
      name: 'Customer name', email: 'Email', phone: 'Phone / WhatsApp',
      occasion: 'Occasion', otherOccasion: 'Occasion details',
      songFor: 'Song for', recipientName: "Recipient's name", relationship: 'Relationship',
      specialDate: 'Special date', language: 'Language', genre: 'Genre', mood: 'Mood',
      memories: 'Memories', moments: 'Special moments', personalMessage: 'Personal message',
      names: 'Important names', lyrics: 'Lyrics or phrases', instructions: 'Additional instructions',
    },
    required: ['name', 'email', 'phone', 'occasion', 'songFor', 'recipientName', 'relationship', 'language', 'genre', 'mood', 'memories'],
  },
}

const hits = new Map()

function rateLimited(ip) {
  const now = Date.now()
  for (const [key, times] of hits) if (now - times.at(-1) > WINDOW_MS) hits.delete(key)
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  if (recent.length >= MAX_PER_WINDOW) return true
  hits.set(ip, [...recent, now])
  return false
}

function clientIp(req) {
  // The last entry is the one our own proxy added; earlier ones can be forged.
  const forwarded = process.env.TRUST_PROXY === '1' && req.headers['x-forwarded-for']
  return forwarded ? forwarded.split(',').at(-1).trim() : req.socket.remoteAddress
}

async function readJson(req) {
  const chunks = []
  let size = 0
  for await (const chunk of req) {
    size += chunk.length
    if (size > MAX_BODY) throw new Error('Body too large')
    chunks.push(chunk)
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'))
}

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

/** Returns the email content, or null when the submission is invalid. */
function buildMessage(body) {
  const form = Object.hasOwn(FORMS, body?.type) ? FORMS[body.type] : null
  if (!form || typeof body.fields !== 'object' || body.fields === null) return null

  const values = {}
  for (const key of Object.keys(form.fields)) {
    const value = body.fields[key]
    if (value === undefined) continue
    if (typeof value !== 'string' || value.length > MAX_FIELD) return null
    if (value.trim()) values[key] = value.trim()
  }
  if (form.required.some((key) => !values[key])) return null
  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(values.email)) return null

  const rows = Object.entries(values).map(([key, value]) => [form.fields[key], value])
  const name = values.name.replace(/\s+/g, ' ').slice(0, 80)
  return {
    replyTo: { name, address: values.email },
    subject: `${form.subject} from ${name}`,
    text: rows.map(([label, value]) => `${label}:\n${value}`).join('\n\n'),
    html: `<h2 style="font-family:sans-serif;color:#741ad2">${form.subject}</h2>
<table cellpadding="10" style="border-collapse:collapse;font-family:sans-serif;font-size:14px">${rows
      .map(([label, value]) => `<tr><td style="border-bottom:1px solid #ddd;vertical-align:top;color:#666">${label}</td><td style="border-bottom:1px solid #ddd;white-space:pre-wrap">${escapeHtml(value)}</td></tr>`)
      .join('')}</table>`,
  }
}

async function send(message) {
  const { SMTP_HOST = 'smtp.gmail.com', SMTP_PORT = '465', SMTP_USER, SMTP_PASS, INQUIRY_TO } = process.env
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port: Number(SMTP_PORT),
    secure: SMTP_PORT === '465',
    requireTLS: SMTP_PORT !== '465',
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 15000,
    socketTimeout: 20000,
  })
  await transport.sendMail({
    from: { name: 'Glory Tunes Website', address: SMTP_USER },
    to: INQUIRY_TO || SMTP_USER,
    ...message,
  })
}

/** Node request handler for POST /api/inquiry. */
export async function handleInquiry(req, res) {
  const origin = process.env.ALLOWED_ORIGIN
  if (origin) {
    res.setHeader('Access-Control-Allow-Origin', origin)
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
    res.setHeader('Vary', 'Origin')
  }
  const reply = (status, code) => {
    res.statusCode = status
    res.setHeader('Content-Type', 'application/json')
    res.end(JSON.stringify(status === 200 ? { ok: true } : { ok: false, code }))
  }

  if (req.method === 'OPTIONS') return reply(200)
  if (req.method !== 'POST') return reply(405, 'method_not_allowed')
  // Requiring JSON makes browsers preflight, which blocks cross-site form posts.
  if (!req.headers['content-type']?.startsWith('application/json')) return reply(415, 'invalid')

  let body
  try {
    body = await readJson(req)
  } catch {
    return reply(400, 'invalid')
  }

  if (body?.website) return reply(200) // Honeypot field: only bots fill it in.
  const message = buildMessage(body)
  if (!message) return reply(400, 'invalid')
  if (!process.env.SMTP_USER || !process.env.SMTP_PASS) return reply(503, 'not_configured')
  if (rateLimited(clientIp(req))) return reply(429, 'rate_limited')

  try {
    await send(message)
    reply(200)
  } catch (error) {
    console.error('Inquiry email failed:', error.code ?? error.message)
    reply(502, 'send_failed')
  }
}
