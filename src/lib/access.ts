import 'server-only'
import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { isAdminEmail } from '@/lib/admin'
import { TRIAL_HOURS } from '@/lib/pricing'

export const TRIAL_MS = TRIAL_HOURS * 60 * 60 * 1000 // 24 sata probnog pristupa

export type AccessFields = {
  accessUntil: string
  accessExpired: boolean
  isAdmin: boolean
  accessRequestedAt: string | null
}

type AccessUser = {
  email: string
  createdAt: Date
  accessUntil: Date | null
  accessRequestedAt: Date | null
}

/** accessUntil je izvor istine; za stare korisnike bez polja računa se createdAt + probni period. */
export function effectiveAccessUntil(user: Pick<AccessUser, 'createdAt' | 'accessUntil'>): Date {
  return user.accessUntil ?? new Date(user.createdAt.getTime() + TRIAL_MS)
}

export function accessFieldsFor(user: AccessUser): AccessFields {
  const accessUntil = effectiveAccessUntil(user)
  const isAdmin = isAdminEmail(user.email)
  return {
    accessUntil: accessUntil.toISOString(),
    accessExpired: !isAdmin && accessUntil.getTime() <= Date.now(),
    isAdmin,
    accessRequestedAt: user.accessRequestedAt?.toISOString() ?? null,
  }
}

export type AccessInfo = AccessFields & {
  userId: string
  name: string
  email: string
  allowed: boolean
}

export async function getAccessInfo(userId: string): Promise<AccessInfo | null> {
  const user = await db.user.findUnique({
    where: { id: userId },
    select: {
      id: true,
      name: true,
      email: true,
      createdAt: true,
      accessUntil: true,
      accessRequestedAt: true,
    },
  })
  if (!user) return null

  const fields = accessFieldsFor(user)
  return {
    userId: user.id,
    name: user.name,
    email: user.email,
    ...fields,
    allowed: fields.isAdmin || !fields.accessExpired,
  }
}

export function accessDenied(info: AccessInfo) {
  return NextResponse.json(
    {
      error: 'Pristup je istekao. Pošalji zahtjev adminu za produženje.',
      code: 'ACCESS_EXPIRED',
      accessUntil: info.accessUntil,
    },
    { status: 403 }
  )
}
