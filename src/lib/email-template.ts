// Čist (client + server) renderer email šablona — koristi ga server za slanje
// i admin panel za pregled emaila uživo prije slanja.
//
// Dva stila:
// - MODERN  — tamni "matura" dizajn sa limenim akcentima (novo, default)
// - CLASSIC — stariji svijetli zeleni dizajn (ostaje kao opcija za povratak)

export type EmailStyle = 'MODERN' | 'CLASSIC'

export const DEFAULT_EMAIL_STYLE: EmailStyle = 'MODERN'

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function linkify(escaped: string): string {
  return escaped.replace(/(https?:\/\/[^\s<]+)/g, match => {
    const trailing = match.match(/[.,;:!?)]+$/)?.[0] || ''
    const url = trailing ? match.slice(0, -trailing.length) : match
    return `<a href="${url}" style="color:#059669;text-decoration:underline;font-weight:500;">${url}</a>${trailing}`
  })
}

function renderInline(text: string): string {
  let out = escapeHtml(text)
  out = out.replace(
    /\*\*([^*]+)\*\*/g,
    '<strong style="font-weight:700;color:#111827;">$1</strong>'
  )
  return linkify(out)
}

function renderMessage(message: string): string {
  const lines = message.replace(/\r\n/g, '\n').split('\n')
  const out: string[] = []
  let paragraph: string[] = []
  let bullets: string[] = []

  const flushParagraph = () => {
    if (paragraph.length === 0) return
    const html = paragraph.map(renderInline).join('<br/>')
    out.push(
      `<p style="margin:0 0 15px;font-size:15px;line-height:1.65;color:#111827;">${html}</p>`
    )
    paragraph = []
  }

  const flushBullets = () => {
    if (bullets.length === 0) return
    const rows = bullets
      .map(
        item => `
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 10px;">
        <tr>
          <td width="26" valign="top" style="width:26px;font-size:15px;line-height:24px;color:#059669;font-weight:700;">&#10003;</td>
          <td valign="top" style="font-size:15px;line-height:1.6;color:#374151;">${renderInline(item)}</td>
        </tr>
      </table>`
      )
      .join('')
    out.push(`<div style="margin:2px 0 18px;">${rows}</div>`)
    bullets = []
  }

  for (const rawLine of lines) {
    const line = rawLine.trim()
    if (!line) {
      flushParagraph()
      flushBullets()
      continue
    }
    if (/^#{1,3}\s+/.test(line)) {
      flushParagraph()
      flushBullets()
      const heading = line.replace(/^#{1,3}\s+/, '')
      const margin = out.length === 0 ? '0 0 14px' : '26px 0 10px'
      out.push(
        `<h2 style="margin:${margin};font-size:18px;line-height:1.35;font-weight:700;color:#111827;">${renderInline(
          heading
        )}</h2>`
      )
      continue
    }
    if (/^([-*•])\s+/.test(line)) {
      flushParagraph()
      bullets.push(line.replace(/^([-*•])\s+/, ''))
      continue
    }
    flushBullets()
    paragraph.push(line)
  }
  flushParagraph()
  flushBullets()
  return out.join('')
}

function plainText(message: string): string {
  return message
    .replace(/\r\n/g, '\n')
    .replace(/^#{1,3}\s+/gm, '')
    .replace(/^([-*•])\s+/gm, '• ')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
}

function preheaderText(message: string): string {
  return plainText(message).replace(/\s+/g, ' ').trim().slice(0, 140)
}

type TemplateParts = {
  subjectHtml: string
  appUrl: string
  unsub: string
  bodyHtml: string
  preheader: string
}

function classicHtml(p: TemplateParts): string {
  const footerNote = p.unsub
    ? `Dobio/la si ovaj email jer imaš nalog na <a href="${p.appUrl}" style="color:#059669;text-decoration:underline;font-weight:600;">Kviz Matura</a>.`
    : `Ovaj email ti je poslao <a href="${p.appUrl}" style="color:#059669;text-decoration:underline;font-weight:600;">Kviz Matura</a>.`
  const footerUnsub = p.unsub
    ? `<br/><a href="${p.unsub}" style="color:#6b7280;text-decoration:underline;">Odjavi se od obavještenja</a>`
    : ''

  return `<!DOCTYPE html>
<html lang="bs">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<meta name="color-scheme" content="light only" />
<meta name="supported-color-schemes" content="light only" />
<title>${p.subjectHtml}</title>
</head>
<body style="margin:0;padding:0;background-color:#edf3f0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111827;">
  <div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;color:#edf3f0;">${p.preheader}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#edf3f0;padding:30px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:580px;">
          <tr>
            <td style="padding:0 0 14px;text-align:center;">
              <span style="display:inline-block;background-color:#059669;color:#f8fafc;font-size:12px;font-weight:700;letter-spacing:1.4px;text-transform:uppercase;padding:8px 15px;border-radius:999px;">Kviz Matura</span>
            </td>
          </tr>
          <tr>
            <td style="background-color:#059669;background-image:linear-gradient(135deg,#047857 0%,#10b981 100%);border-radius:20px 20px 0 0;padding:30px 28px 26px;">
              <p style="margin:0 0 8px;font-size:11px;line-height:1.4;letter-spacing:1.6px;text-transform:uppercase;color:#d1fae5;font-weight:700;">Priprema za eksternu maturu</p>
              <h1 style="margin:0;font-size:25px;line-height:1.3;font-weight:800;color:#f8fafc;">${p.subjectHtml}</h1>
            </td>
          </tr>
          <tr>
            <td style="background-color:#f8fafc;border:1px solid #e2e8e5;border-top:0;border-radius:0 0 20px 20px;padding:30px 28px 28px;">
              <div style="font-size:15px;line-height:1.65;color:#111827;">${p.bodyHtml}</div>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:26px 0 6px;">
                <tr>
                  <td style="border-radius:12px;background-color:#059669;">
                    <a href="${p.appUrl}" style="display:inline-block;padding:14px 26px;font-size:15px;font-weight:700;color:#f8fafc;text-decoration:none;border-radius:12px;">Počni učiti sada &rarr;</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="padding:18px 10px 0;text-align:center;font-size:12px;line-height:1.7;color:#6b7280;">
              ${footerNote}${footerUnsub}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

function modernHtml(p: TemplateParts): string {
  const footerNote = p.unsub
    ? `Dobio/la si ovaj email jer imaš nalog na <a href="${p.appUrl}" style="color:#a3e635;text-decoration:underline;font-weight:600;">Kviz Matura</a>.`
    : `Ovaj email ti je poslao <a href="${p.appUrl}" style="color:#a3e635;text-decoration:underline;font-weight:600;">Kviz Matura</a>.`
  const footerUnsub = p.unsub
    ? `<br/><a href="${p.unsub}" style="color:#7f9c8c;text-decoration:underline;">Odjavi se od obavještenja</a>`
    : ''

  return `<!DOCTYPE html>
<html lang="bs">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<meta name="color-scheme" content="light only" />
<meta name="supported-color-schemes" content="light only" />
<title>${p.subjectHtml}</title>
</head>
<body style="margin:0;padding:0;background-color:#0b1f16;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111827;">
  <div style="display:none;font-size:1px;line-height:1px;max-height:0;max-width:0;opacity:0;overflow:hidden;color:#0b1f16;">${p.preheader}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#0b1f16;padding:32px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:580px;">
          <tr>
            <td style="padding:0 4px 14px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
                <tr>
                  <td style="font-size:13px;font-weight:800;letter-spacing:2px;text-transform:uppercase;color:#a3e635;">Kviz Matura</td>
                  <td align="right" style="font-size:11px;font-weight:600;color:#6b8f7b;">Priprema za maturu</td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background-color:#0f2e20;background-image:linear-gradient(160deg,#0f2e20 0%,#14532d 55%,#166534 100%);border-radius:24px 24px 0 0;padding:34px 30px 32px;">
              <span style="display:inline-block;background-color:#a3e635;color:#0b1f16;font-size:10px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;padding:7px 12px;border-radius:999px;">Spremi maturu</span>
              <h1 style="margin:16px 0 0;font-size:29px;line-height:1.18;font-weight:800;letter-spacing:-0.4px;color:#f8fafc;">${p.subjectHtml}</h1>
              <p style="margin:14px 0 0;font-size:13px;line-height:1.5;font-weight:600;color:#86efac;">Matematika &middot; Bosanski &middot; Engleski &nbsp;|&nbsp; 1500+ pitanja</p>
            </td>
          </tr>
          <tr>
            <td style="background-color:#f8fafc;padding:30px 30px 6px;">
              <div style="font-size:15px;line-height:1.65;color:#111827;">${p.bodyHtml}</div>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:4px 0 24px;background-color:#f4f9f5;border:1px solid #e3efe6;border-radius:16px;">
                <tr>
                  <td align="center" width="33%" style="padding:16px 6px;font-size:19px;line-height:1.1;font-weight:800;color:#14532d;">1500+
                    <div style="margin-top:3px;font-size:9px;line-height:1.3;letter-spacing:1px;text-transform:uppercase;color:#5b7566;font-weight:700;">pitanja</div>
                  </td>
                  <td width="1" style="background-color:#e3efe6;">&nbsp;</td>
                  <td align="center" width="33%" style="padding:16px 6px;font-size:19px;line-height:1.1;font-weight:800;color:#14532d;">3
                    <div style="margin-top:3px;font-size:9px;line-height:1.3;letter-spacing:1px;text-transform:uppercase;color:#5b7566;font-weight:700;">predmeta</div>
                  </td>
                  <td width="1" style="background-color:#e3efe6;">&nbsp;</td>
                  <td align="center" width="33%" style="padding:16px 6px;font-size:19px;line-height:1.1;font-weight:800;color:#14532d;">2
                    <div style="margin-top:3px;font-size:9px;line-height:1.3;letter-spacing:1px;text-transform:uppercase;color:#5b7566;font-weight:700;">moda rada</div>
                  </td>
                </tr>
              </table>
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:0 0 28px;">
                <tr>
                  <td style="border-radius:14px;background-color:#0f2e20;">
                    <a href="${p.appUrl}" style="display:inline-block;padding:16px 30px;font-size:15px;font-weight:800;color:#a3e635;text-decoration:none;border-radius:14px;">Počni učiti sada &rarr;</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          <tr>
            <td style="background-color:#0f2e20;border-radius:0 0 24px 24px;padding:18px 26px;text-align:center;font-size:11px;line-height:1.7;color:#7f9c8c;">
              ${footerNote}${footerUnsub}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`
}

export function buildBroadcastEmail(opts: {
  subject: string
  message: string
  unsubscribeUrl?: string
  appUrl: string
  style?: EmailStyle
}): { html: string; text: string } {
  const parts: TemplateParts = {
    subjectHtml: escapeHtml(opts.subject),
    appUrl: escapeHtml(opts.appUrl),
    unsub: opts.unsubscribeUrl ? escapeHtml(opts.unsubscribeUrl) : '',
    bodyHtml: renderMessage(opts.message),
    preheader: escapeHtml(preheaderText(opts.message)),
  }

  const style = opts.style === 'CLASSIC' ? 'CLASSIC' : 'MODERN'
  const html = style === 'CLASSIC' ? classicHtml(parts) : modernHtml(parts)

  const unsubLine = opts.unsubscribeUrl
    ? `\nOdjavi se od obavještenja: ${opts.unsubscribeUrl}`
    : ''
  const text = `${plainText(opts.message)}\n\n—\nKviz Matura · ${opts.appUrl}${unsubLine}`

  return { html, text }
}
