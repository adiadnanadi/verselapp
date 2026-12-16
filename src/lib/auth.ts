import 'server-only'
import bcrypt from 'bcryptjs'
import { randomBytes } from 'crypto'
import { SignJWT, jwtVerify } from 'jose'
import { cookies } from 'next/headers'
import { db } from '@/lib/db'

const SECRET = new TextEncoder().encode(
  process.env.AUTH_SECRET || 'dev-fallback-secret-change-me'
)
const COOKIE = 'kviz_token'
const MAX_AGE = 60 * 60 * 24 * 30 // 30 dana

type SessionPayload = { uid: string; email: string; sid: string }

export async function hashPassword(plain: string) {
  return bcrypt.hash(plain, 10)
}

export async function verifyPassword(plain: string, hash: string) {
  return bcrypt.compare(plain, hash)
}

export async function createSessionToken(userId: string, email: string) {
  const sid = randomBytes(24).toString('hex')
  await db.user.update({ where: { id: userId }, data: { activeSessionId: sid } })
  return new SignJWT({ uid: userId, email, sid })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime(`${MAX_AGE}s`)
    .sign(SECRET)
}

export async function setAuthCookie(token: string) {
  const store = await cookies()
  store.set(COOKIE, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: false, // sandbox radi preko https proxy-ja, cookie ostaje functional
    maxAge: MAX_AGE,
    path: '/',
  })
}

export async function clearAuthCookie() {
  const store = await cookies()
  store.set(COOKIE, '', { httpOnly: true, maxAge: 0, path: '/' })
}

async function readSession(): Promise<SessionPayload | null> {
  try {
    const store = await cookies()
    const token = store.get(COOKIE)?.value
    if (!token) return null
    const { payload } = await jwtVerify(token, SECRET)
    const uid = payload.uid as string
    const email = payload.email as string
    const sid = payload.sid as string
    if (!uid || !email || !sid) return null
    return { uid, email, sid }
  } catch {
    return null
  }
}

async function sessionIsActive(session: SessionPayload) {
  const user = await db.user.findUnique({
    where: { id: session.uid },
    select: { activeSessionId: true },
  })
  return Boolean(user && user.activeSessionId === session.sid)
}

export async function getAuthUserId(): Promise<string | null> {
  const session = await readSession()
  if (!session || !(await sessionIsActive(session))) return null
  return session.uid
}

export async function getSessionUser(): Promise<{ uid: string; email: string } | null> {
  const session = await readSession()
  if (!session || !(await sessionIsActive(session))) return null
  return { uid: session.uid, email: session.email }
}
