import { NextResponse } from 'next/server'
import { clearAuthCookie, getAuthUserId } from '@/lib/auth'
import { db } from '@/lib/db'

export async function POST() {
  const userId = await getAuthUserId()
  if (userId) {
    await db.user.update({ where: { id: userId }, data: { activeSessionId: null } })
  }
  await clearAuthCookie()
  return NextResponse.json({ ok: true })
}
