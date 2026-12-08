import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { getAuthUserId } from '@/lib/auth'
import { apiError } from '@/lib/api-error'

export async function GET() {
  const userId = await getAuthUserId()
  if (!userId) return NextResponse.json({ user: null }, { status: 200 })
  try {
    const user = await db.user.findUnique({
      where: { id: userId },
      select: { id: true, name: true, email: true },
    })
    return NextResponse.json({ user })
  } catch (err) {
    return apiError(err, 'auth/me')
  }
}
