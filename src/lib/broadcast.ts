import 'server-only'
import { createHmac, timingSafeEqual } from 'crypto'
import type { Prisma } from '@prisma/client'
import { db } from '@/lib/db'
import { TRIAL_MS } from '@/lib/access'
import { APP_URL, brevoSendBatch, isEmailConfigured, type BrevoMessage } from '@/lib/mailer'
import { buildBroadcastEmail, type EmailStyle } from '@/lib/email-template'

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

export async function sendBroadcastToEmail(opts: {
  email: string
  name?: string
  userId?: string | null
  subject: string
  message: string
  style?: EmailStyle
}): Promise<{ ok: boolean; error?: string }> {
  if (!isEmailConfigured()) return { ok: false, error: 'BREVO_API_KEY nije podešen.' }
  const { html, text } = buildBroadcastEmail({
    subject: opts.subject,
    message: opts.message,
    unsubscribeUrl: opts.userId ? unsubscribeUrl(opts.userId) : undefined,
    appUrl: APP_URL,
    style: opts.style,
  })
  return brevoSendBatch([
    {
      to: [{ email: opts.email, ...(opts.name ? { name: opts.name } : {}) }],
      subject: opts.subject,
      htmlContent: html,
      textContent: text,
    },
  ])
}

export async function sendBroadcastTest(opts: {
  userId: string
  email: string
  name: string
  subject: string
  message: string
  style?: EmailStyle
}): Promise<{ ok: boolean; error?: string }> {
  const subject = `[TEST] ${opts.subject}`
  return sendBroadcastToEmail({
    email: opts.email,
    name: opts.name,
    userId: opts.userId,
    subject,
    message: opts.message,
    style: opts.style,
  })
}

export async function sendBroadcast(opts: {
  subject: string
  message: string
  audience: BroadcastAudience
  style?: EmailStyle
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
        unsubscribeUrl: unsubscribeUrl(r.id),
        appUrl: APP_URL,
        style: opts.style,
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
