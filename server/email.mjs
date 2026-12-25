import { fileURLToPath } from 'node:url'

const LOGO_CID = 'glory-tunes-logo'
const FONT = "font-family:'Segoe UI',Helvetica,Arial,sans-serif"

/** `rows` are short label/value pairs, `blocks` are long answers shown full width. */
const LAYOUTS = {
  contact: {
    heading: 'New message',
    intro: 'Someone has written to you through the contact page.',
    sections: [
      { title: 'Customer', rows: ['name', 'email', 'phone', 'occasion'] },
      { title: 'Their message', blocks: ['message'] },
    ],
  },
  song: {
    heading: 'New song request',
    intro: 'A new story is waiting to become a song.',
    sections: [
      { title: 'Customer', rows: ['name', 'email', 'phone'] },
      { title: 'The song', rows: ['occasion', 'otherOccasion', 'songFor', 'recipientName', 'relationship', 'specialDate', 'language', 'genre', 'mood'] },
      { title: 'Their story', blocks: ['memories', 'moments', 'personalMessage', 'names', 'lyrics', 'instructions'] },
    ],
  },
}

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c])

const multiline = (s) => escapeHtml(s).replace(/\r?\n/g, '<br>')

function formatValue(key, value) {
  if (key !== 'specialDate' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return value
  const date = new Date(`${value}T00:00:00Z`)
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
}

const row = (label, value) => `<tr>
<td width="38%" valign="top" style="${FONT};padding:11px 12px 11px 0;border-bottom:1px solid #ece2d3;font-size:14px;line-height:21px;color:#75687f">${label}</td>
<td valign="top" style="${FONT};padding:11px 0;border-bottom:1px solid #ece2d3;font-size:15px;line-height:21px;color:#1d1130;font-weight:600;word-break:break-word">${multiline(value)}</td>
</tr>`

const block = (label, value) => `<tr><td colspan="2" style="padding:0 0 14px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0"><tr><td bgcolor="#ffffff" style="${FONT};background:#ffffff;border:1px solid #ece2d3;border-left:4px solid #741ad2;border-radius:8px;padding:16px 18px;word-break:break-word">
<div style="font-size:13px;line-height:18px;color:#741ad2;font-weight:600;padding-bottom:6px">${label}</div>
<div style="font-size:16px;line-height:26px;color:#1d1130">${multiline(value)}</div>
</td></tr></table></td></tr>`

const button = (href, label, background, color) => `<td bgcolor="${background}" style="background:${background};border-radius:999px">
<a href="${escapeHtml(href)}" style="${FONT};display:inline-block;padding:13px 20px;white-space:nowrap;font-size:15px;font-weight:600;color:${color};text-decoration:none">${label}</a></td><td width="10"></td>`

/** Turns a validated inquiry into the text, HTML and logo attachment of an email. */
export function renderEmail({ type, labels, values }) {
  const { heading, intro, sections } = LAYOUTS[type]
  const present = (keys = []) => keys.filter((key) => values[key]).map((key) => [labels[key], formatValue(key, values[key])])

  const body = sections
    .map(({ title, rows, blocks }) => `<tr><td colspan="2" style="${FONT};padding:30px 0 ${blocks ? 14 : 4}px;font-size:20px;line-height:26px;font-weight:600;color:#741ad2">${title}</td></tr>
${present(rows).map(([l, v]) => row(l, v)).join('')}${present(blocks).map(([l, v]) => block(l, v)).join('')}`)
    .join('')

  const replyUrl = `mailto:${encodeURIComponent(values.email).replace('%40', '@')}?subject=${encodeURIComponent('Your Glory Tunes song')}`
  // WhatsApp links need the country code, so only offer one when it was given.
  const whatsapp = values.phone?.startsWith('+') ? `https://wa.me/${values.phone.replace(/\D/g, '')}` : null

  const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${heading}</title></head>
<body style="margin:0;padding:0;background:#efe6da">
<div style="display:none;max-height:0;overflow:hidden">${escapeHtml(values.name)}${values.occasion ? `, ${escapeHtml(values.occasion)}` : ''}</div>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" bgcolor="#efe6da" style="background:#efe6da"><tr><td align="center" style="padding:28px 12px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:620px">
<tr><td align="center" bgcolor="#08050e" style="background:#08050e;border-radius:18px 18px 0 0;padding:30px 24px 32px">
<img src="cid:${LOGO_CID}" width="220" alt="Glory Tunes Custom Songs" style="display:block;width:220px;height:auto;border:0;${FONT};font-size:24px;color:#fffaee">
<div style="${FONT};padding-top:22px;font-size:28px;line-height:34px;font-weight:600;color:#fffaee">${heading}</div>
<div style="${FONT};padding-top:6px;font-size:15px;line-height:22px;color:#e6c793">${intro}</div>
</td></tr>
<tr><td height="4" bgcolor="#cfa573" style="height:4px;line-height:4px;font-size:0;background:#cfa573;background-image:linear-gradient(90deg,#741ad2,#c64ff7,#ffe5a5,#cfa573)">&nbsp;</td></tr>
<tr><td bgcolor="#fffaf1" style="background:#fffaf1;padding:0 28px 30px">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">${body}</table>
<table role="presentation" cellpadding="0" cellspacing="0" style="margin-top:26px"><tr>${button(replyUrl, 'Reply by email', '#741ad2', '#ffffff')}${whatsapp ? button(whatsapp, 'WhatsApp', '#e9c48a', '#1d1130') : ''}</tr></table>
</td></tr>
<tr><td align="center" bgcolor="#08050e" style="${FONT};background:#08050e;border-radius:0 0 18px 18px;padding:20px 24px;font-size:13px;line-height:20px;color:#bdb1cf">Sent from the Glory Tunes website. Replying to this email writes to the customer.</td></tr>
</table></td></tr></table></body></html>`

  const text = sections
    .flatMap(({ rows, blocks }) => present([...(rows ?? []), ...(blocks ?? [])]))
    .map(([label, value]) => `${label}:\n${value}`)
    .join('\n\n')

  return {
    text,
    html,
    attachments: [{ filename: 'glory-tunes.png', path: fileURLToPath(new URL('./email-logo.png', import.meta.url)), cid: LOGO_CID, contentDisposition: 'inline' }],
  }
}
