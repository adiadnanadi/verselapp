import { NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { getSessionUser } from '@/lib/auth'
import { isAdminEmail } from '@/lib/admin'
import { rateLimit, clientIp } from '@/lib/rate-limit'
import { apiError } from '@/lib/api-error'
import { isEmailConfigured } from '@/lib/mailer'
import { sendBroadcast, sendBroadcastTest, sendBroadcastToEmail } from '@/lib/broadcast'

export const maxDuration = 60

const schema = z.object({
  subject: z
    .string()
    .trim()
    .min(3, 'Naslov mora imati najmanje 3 znaka.')
    .max(150, 'Naslov može imati najviše 150 znakova.'),
  message: z
    .string()
    .trim()
    .min(10, 'Poruka mora imati najmanje 10 znakova.')
    .max(6000, 'Poruka može imati najviše 6000 znakova.'),
  audience: z.enum(['ALL', 'VERIFIED', 'ACTIVE', 'CUSTOM']).default('ALL'),
  recipientEmail: z
    .string()
    .trim()
    .toLowerCase()
    .email('Neispravan email primaoca.')
    .optional()
    .or(z.literal('')),
  style: z.enum(['MODERN', 'CLASSIC']).default('MODERN'),
  test: z.boolean().optional().default(false),
}).superRefine((val, ctx) => {
  if (!val.test && val.audience === 'CUSTOM' && !val.recipientEmail) {
    ctx.addIssue({
      code: 'custom',
      path: ['recipientEmail'],
      message: 'Upiši email primaoca.',
    })
  }
})

export async function POST(req: Request) {
  try {
    const session = await getSessionUser()
    if (!session || !isAdminEmail(session.email)) {
      return NextResponse.json({ error: 'Nemaš admin pristup.' }, { status: 403 })
    }

    if (!isEmailConfigured()) {
      return NextResponse.json(
        {
          error:
            'Slanje emailova nije podešeno. Dodaj BREVO_API_KEY u Vercel → Environment Variables i redeploy.',
        },
        { status: 503 }
      )
    }

    const body = await req.json().catch(() => null)
    const parsed = schema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Neispravni podaci.' },
        { status: 400 }
      )
    }

    const { subject, message, audience, recipientEmail, style, test } = parsed.data

    if (test) {
      const rl = rateLimit(`broadcast-test:${session.uid}:${clientIp(req)}`, 5, 60_000)
      if (!rl.ok) {
        return NextResponse.json(
          { error: `Previše test poruka. Pokušaj za ${rl.retryAfterSec}s.` },
          { status: 429 }
        )
      }
      const admin = await db.user.findUnique({
        where: { id: session.uid },
        select: { id: true, email: true, name: true },
      })
      if (!admin) return NextResponse.json({ error: 'Admin nalog ne postoji.' }, { status: 404 })

      const res = await sendBroadcastTest({
        userId: admin.id,
        email: admin.email,
        name: admin.name,
        subject,
        message,
        style,
      })
      if (!res.ok) {
        return NextResponse.json(
          { error: `Test email nije poslan: ${res.error || 'nepoznata greška'}` },
          { status: 502 }
        )
      }
      return NextResponse.json({ ok: true, test: true, sent: 1, total: 1, failed: 0 })
    }

    if (audience === 'CUSTOM') {
      const rlCustom = rateLimit(`broadcast-custom:${session.uid}`, 30, 10 * 60_000)
      if (!rlCustom.ok) {
        return NextResponse.json(
          { error: `Previše slanja u kratkom vremenu. Pokušaj za ${rlCustom.retryAfterSec}s.` },
          { status: 429 }
        )
      }
      const toEmail = (recipientEmail || '').toLowerCase()
      if (!toEmail) {
        return NextResponse.json({ error: 'Upiši email primaoca.' }, { status: 400 })
      }
      const target = await db.user.findUnique({
        where: { email: toEmail },
        select: { id: true, name: true },
      })
      const res = await sendBroadcastToEmail({
        email: toEmail,
        name: target?.name,
        userId: target?.id ?? null,
        subject,
        message,
        style,
      })
      if (!res.ok) {
        return NextResponse.json(
          { error: `Email nije poslan: ${res.error || 'nepoznata greška'}` },
          { status: 502 }
        )
      }
      return NextResponse.json({
        ok: true,
        total: 1,
        sent: 1,
        failed: 0,
        recipient: toEmail,
      })
    }

    const rl = rateLimit(`broadcast:${session.uid}`, 3, 10 * 60_000)
    if (!rl.ok) {
      return NextResponse.json(
        { error: `Previše slanja u kratkom vremenu. Pokušaj za ${rl.retryAfterSec}s.` },
        { status: 429 }
      )
    }

    const result = await sendBroadcast({ subject, message, audience, style })
    if (result.total === 0) {
      return NextResponse.json(
        { error: 'Nema primalaca za odabranu grupu.' },
        { status: 400 }
      )
    }
    if (result.sent === 0) {
      return NextResponse.json(
        {
          error: `Slanje nije uspjelo: ${result.error || 'nepoznata greška'}`,
          total: result.total,
          sent: 0,
          failed: result.failed,
        },
        { status: 502 }
      )
    }

    return NextResponse.json({
      ok: true,
      total: result.total,
      sent: result.sent,
      failed: result.failed,
      error: result.error,
    })
  } catch (err) {
    return apiError(err, 'admin/broadcast')
  }
}
