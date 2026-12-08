'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { Clock, ShieldAlert, ShieldCheck } from 'lucide-react'
import { formatDateTime, formatRemaining } from '@/lib/access-format'
import type { UserInfo } from '@/lib/types'

export function AccessBadge({ user }: { user: UserInfo }) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(id)
  }, [])

  if (user.isAdmin) {
    return (
      <Link
        href="/admin"
        className="inline-flex items-center gap-1.5 rounded-full bg-secondary px-2.5 py-1 text-xs font-semibold text-secondary-foreground transition-colors hover:bg-secondary/70"
        title="Otvori admin panel"
      >
        <ShieldCheck className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
        Admin
      </Link>
    )
  }

  const until = new Date(user.accessUntil).getTime()
  const remaining = until - now

  if (remaining <= 0) {
    return (
      <span
        className="inline-flex items-center gap-1.5 rounded-full bg-red-100 px-2.5 py-1 text-xs font-semibold text-red-700 dark:bg-red-950/60 dark:text-red-300"
        title={`Pristup istekao: ${formatDateTime(user.accessUntil)}`}
      >
        <ShieldAlert className="h-3.5 w-3.5" />
        <span className="hidden sm:inline">Pristup istekao</span>
        <span className="sm:hidden">Isteklo</span>
      </span>
    )
  }

  return (
    <span
      className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold tabular-nums text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300"
      title={`Pristup ističe: ${formatDateTime(user.accessUntil)}`}
    >
      <Clock className="h-3.5 w-3.5" />
      <span className="hidden sm:inline">Pristup: </span>
      {formatRemaining(remaining)}
    </span>
  )
}
