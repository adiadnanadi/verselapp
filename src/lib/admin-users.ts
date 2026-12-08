import 'server-only'
import { db } from '@/lib/db'
import { isAdminEmail } from '@/lib/admin'
import { effectiveAccessUntil } from '@/lib/access'

export type AdminUserRow = {
  id: string
  name: string
  email: string
  createdAt: string
  accessUntil: string
  accessExpired: boolean
  accessRequestedAt: string | null
  isAdmin: boolean
  emailVerified: boolean
  quizCount: number
}

export async function loadAdminUsers(): Promise<AdminUserRow[]> {
  const users = await db.user.findMany({
    orderBy: { createdAt: 'desc' },
    take: 500,
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
      accessUntil: true,
      accessRequestedAt: true,
      emailVerified: true,
      _count: { select: { quizSessions: true } },
    },
  })

  const now = Date.now()
  const rows: AdminUserRow[] = users.map(u => {
    const accessUntil = effectiveAccessUntil(u)
    const isAdmin = isAdminEmail(u.email)
    return {
      id: u.id,
      name: u.name,
      email: u.email,
      createdAt: u.createdAt.toISOString(),
      accessUntil: accessUntil.toISOString(),
      accessExpired: !isAdmin && accessUntil.getTime() <= now,
      accessRequestedAt: u.accessRequestedAt?.toISOString() ?? null,
      isAdmin,
      emailVerified: !!u.emailVerified,
      quizCount: u._count.quizSessions,
    }
  })

  // Admin prvi, zatim korisnici koji čekaju odobrenje, pa istekli, pa aktivni.
  rows.sort((a, b) => {
    if (a.isAdmin !== b.isAdmin) return a.isAdmin ? -1 : 1
    const aReq = a.accessRequestedAt ? new Date(a.accessRequestedAt).getTime() : 0
    const bReq = b.accessRequestedAt ? new Date(b.accessRequestedAt).getTime() : 0
    if (aReq !== bReq) return bReq - aReq
    if (a.accessExpired !== b.accessExpired) return a.accessExpired ? -1 : 1
    return new Date(a.accessUntil).getTime() - new Date(b.accessUntil).getTime()
  })

  return rows
}
