import 'server-only'
import { createHmac, timingSafeEqual } from 'crypto'
import type { Prisma } from '@prisma/client'
import { db } from '@/lib/db'
import { TRIAL_MS } from '@/lib/access'
import { APP_URL, brevoSendBatch, isEmailConfigured, type BrevoMessage } from '@/lib/mailer'

export type BroadcastAudience = 'ALL' | 'VERIFIED' | 'ACTIVE'

export type BroadcastSummary = {
  total: number
  verified: number
  active: number
  optedOut: number
}

export type BroadcastResult = {
  total: number
  sent: number
  failed: number
  error?: string
}

const BATCH_SIZE = 400

function secret(): string {
  return process.env.AUTH_SECRET || 'dev-fallback-secret-change-me'
}

export function unsubscribeToken(userId: string): string {
  return createHmac('sha256', secret()).update(`unsubscribe:${userId}`).digest('hex')
}

export function verifyUnsubscribeToken(userId: string, token: string): boolean {
  if (!userId || !token) return false
  try {
    const expected = Buffer.from(unsubscribeToken(userId), 'hex')
    const got = Buffer.from(token, 'hex')
    if (expected.length !== got.length) return false
    return timingSafeEqual(expected, got)
  } catch {
    return false
  }
}

export function unsubscribeUrl(userId: string): string {
  return `${APP_URL}/api/email/unsubscribe?u=${encodeURIComponent(userId)}&t=${unsubscribeToken(userId)}`
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function linkify(escaped: string): string {
  return escaped.replace(
    /(https?:\/\/[^\s<]+)/g,
    url => `<a href="${url}" style="color:#059669;text-decoration:underline;">${url}</a>`
  )
}

export function buildBroadcastEmail(opts: {
  subject: string
  message: string
  userId: string
}): { html: string; text: string } {
  const subjectHtml = escapeHtml(opts.subject)
  const unsub = unsubscribeUrl(opts.userId)

  const blocks = opts.message
    .replace(/\r\n/g, '\n')
    .split(/\n{2,}/)
    .map(b => b.trim())
    .filter(Boolean)

  const blocksHtml = blocks
    .map(
      b =>
        `<p style="margin:0 0 14px;font-size:15px;line-height:1.65;color:#374151;">${linkify(
          escapeHtml(b)
        ).replace(/\n/g, '<br/>')}</p>`
    )
    .join('')

  const html = `<!DOCTYPE html>
<html lang="bs">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${subjectHtml}</title>
</head>
<body style="margin:0;padding:0;background-color:#f3f6f4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111827;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color:#f3f6f4;padding:28px 14px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:560px;">
          <tr>
            <td style="padding:0 0 16px;text-align:center;">
              <span style="display:inline-block;background-color:#059669;color:#ffffff;font-size:15px;font-weight:700;letter-spacing:0.2px;padding:9px 16px;border-radius:12px;">Kviz Matura</span>
            </td>
          </tr>
          <tr>
            <td style="background-color:#ffffff;border:1px solid #e5e7eb;border-radius:16px;padding:30px 26px;">
              <h1 style="margin:0 0 18px;font-size:22px;line-height:1.3;font-weight:700;color:#111827;">${subjectHtml}</h1>
              <div>${blocksHtml}</div>
              <div style="margin-top:28px;">
                <a href="${APP_URL}" style="display:inline-block;background-color:#059669;color:#ffffff;text-decoration:none;font-size:14px;font-weight:600;padding:12px 22px;border-radius:12px;">Otvori Kviz Matura</a>
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding:16px 8px 0;text-align:center;font-size:12px;line-height:1.6;color:#6b7280;">
              Dobio/la si ovaj email jer imaš nalog na <a href="${APP_URL}" style="color:#059669;text-decoration:underline;">Kviz Matura</a>.<br/>
              <a href="${unsub}" style="color:#6b7280;text-decoration:underline;">Odjavi se od obavještenja</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`

  const text = `${opts.message}\n\n—\nKviz Matura · ${APP_URL}\nOdjavi se od obavještenja: ${unsub}`

  return { html, text }
}

function audienceWhere(audience: BroadcastAudience): Prisma.UserWhereInput {
  const now = new Date()
  const where: Prisma.UserWhereInput = { marketingOptOutAt: null }
  if (audience === 'VERIFIED') {
    where.emailVerified = { not: null }
  }
  if (audience === 'ACTIVE') {
    where.OR = [
      { accessUntil: { gt: now } },
      { accessUntil: null, createdAt: { gt: new Date(now.getTime() - TRIAL_MS) } },
    ]
  }
  return where
}

export async function getBroadcastSummary(): Promise<BroadcastSummary> {
  const now = new Date()
  const [total, verified, active, optedOut] = await Promise.all([
    db.user.count({ where: { marketingOptOutAt: null } }),
    db.user.count({ where: { marketingOptOutAt: null, emailVerified: { not: null } } }),
    db.user.count({
      where: {
        marketingOptOutAt: null,
        OR: [
          { accessUntil: { gt: now } },
          { accessUntil: null, createdAt: { gt: new Date(now.getTime() - TRIAL_MS) } },
        ],
      },
    }),
    db.user.count({ where: { marketingOptOutAt: { not: null } } }),
  ])
  return { total, verified, active, optedOut }
}

export async function sendBroadcastTest(opts: {
  userId: string
  email: string
  name: string
  subject: string
  message: string
}): Promise<{ ok: boolean; error?: string }> {
  if (!isEmailConfigured()) return { ok: false, error: 'BREVO_API_KEY nije podešen.' }
  const subject = `[TEST] ${opts.subject}`
  const { html, text } = buildBroadcastEmail({
    subject,
    message: opts.message,
    userId: opts.userId,
  })
  return brevoSendBatch([
    {
      to: [{ email: opts.email, name: opts.name }],
      subject,
      htmlContent: html,
      textContent: text,
    },
  ])
}

export async function sendBroadcast(opts: {
  subject: string
  message: string
  audience: BroadcastAudience
}): Promise<BroadcastResult> {
  if (!isEmailConfigured()) {
    return { total: 0, sent: 0, failed: 0, error: 'BREVO_API_KEY nije podešen.' }
  }

  const recipients = await db.user.findMany({
    where: audienceWhere(opts.audience),
    select: { id: true, email: true, name: true },
  })
  if (recipients.length === 0) return { total: 0, sent: 0, failed: 0 }

  let sent = 0
  let failed = 0
  let firstError: string | undefined

  for (let i = 0; i < recipients.length; i += BATCH_SIZE) {
    const chunk = recipients.slice(i, i + BATCH_SIZE)
    const messages: BrevoMessage[] = chunk.map(r => {
      const { html, text } = buildBroadcastEmail({
        subject: opts.subject,
        message: opts.message,
        userId: r.id,
      })
      return {
        to: [{ email: r.email, name: r.name }],
        subject: opts.subject,
        htmlContent: html,
        textContent: text,
      }
    })
    const res = await brevoSendBatch(messages)
    if (res.ok) {
      sent += chunk.length
    } else {
      failed += chunk.length
      if (!firstError) firstError = res.error
    }
  }

  return { total: recipients.length, sent, failed, error: firstError }
}
