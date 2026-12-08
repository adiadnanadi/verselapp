import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getAuthUserId } from '@/lib/auth'
import { getAccessInfo } from '@/lib/access'
import { rateLimit } from '@/lib/rate-limit'
import { apiError } from '@/lib/api-error'

export async function POST() {
  try {
    const userId = await getAuthUserId()
    if (!userId) return NextResponse.json({ error: 'Niste prijavljeni.' }, { status: 401 })

    const rl = rateLimit(`accessreq:${userId}`, 3, 60 * 60_000)
    if (!rl.ok) {
      return NextResponse.json(
        { error: `Previše zahtjeva. Pokušaj za ${rl.retryAfterSec}s.` },
        { status: 429 }
      )
    }

    const access = await getAccessInfo(userId)
    if (!access) return NextResponse.json({ error: 'Niste prijavljeni.' }, { status: 401 })
    if (access.isAdmin) return NextResponse.json({ ok: true, admin: true })
    if (access.allowed) {
      return NextResponse.json(
        { error: 'Pristup još uvijek traje — nema potrebe za zahtjevom.' },
        { status: 400 }
      )
    }

    const requestedAt = new Date()
    await db.user.update({
      where: { id: userId },
      data: { accessRequestedAt: requestedAt },
    })

    return NextResponse.json({ ok: true, requestedAt: requestedAt.toISOString() })
  } catch (err) {
    return apiError(err, 'access/request')
  }
}
