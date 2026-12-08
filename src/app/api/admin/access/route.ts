import { NextResponse } from 'next/server'
import { z } from 'zod'
import { db } from '@/lib/db'
import { getSessionUser } from '@/lib/auth'
import { isAdminEmail } from '@/lib/admin'
import { accessFieldsFor } from '@/lib/access'
import { apiError } from '@/lib/api-error'

const schema = z.object({
  userId: z.string().min(10).max(64),
  accessUntil: z.string().min(10).max(40),
})

export async function POST(req: Request) {
  try {
    const session = await getSessionUser()
    if (!session || !isAdminEmail(session.email)) {
      return NextResponse.json({ error: 'Nemaš admin pristup.' }, { status: 403 })
    }

    const body = await req.json().catch(() => null)
    const parsed = schema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: 'Neispravni podaci.' }, { status: 400 })
    }

    const until = new Date(parsed.data.accessUntil)
    if (Number.isNaN(until.getTime())) {
      return NextResponse.json({ error: 'Neispravan datum.' }, { status: 400 })
    }
    const maxUntil = Date.now() + 10 * 365 * 24 * 60 * 60 * 1000
    if (until.getTime() > maxUntil) {
      return NextResponse.json(
        { error: 'Datum je predaleko (maksimalno 10 godina).' },
        { status: 400 }
      )
    }

    const exists = await db.user.findUnique({
      where: { id: parsed.data.userId },
      select: { id: true },
    })
    if (!exists) return NextResponse.json({ error: 'Korisnik ne postoji.' }, { status: 404 })

    const user = await db.user.update({
      where: { id: parsed.data.userId },
      data: { accessUntil: until, accessRequestedAt: null },
    })

    return NextResponse.json({
      ok: true,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        ...accessFieldsFor(user),
      },
    })
  } catch (err) {
    return apiError(err, 'admin/access')
  }
}
