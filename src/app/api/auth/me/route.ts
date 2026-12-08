import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getAuthUserId } from '@/lib/auth'
import { apiError } from '@/lib/api-error'
import { accessFieldsFor } from '@/lib/access'

export async function GET() {
  const userId = await getAuthUserId()
  if (!userId) return NextResponse.json({ user: null }, { status: 200 })
  try {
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
    if (!user) return NextResponse.json({ user: null }, { status: 200 })
    return NextResponse.json({
      user: { id: user.id, name: user.name, email: user.email, ...accessFieldsFor(user) },
    })
  } catch (err) {
    return apiError(err, 'auth/me')
  }
}
