'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Clock,
  Landmark,
  Loader2,
  LockKeyhole,
  LogOut,
  MailCheck,
  RefreshCw,
  Send,
  ShieldCheck,
  Smartphone,
  Wallet,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { api, ApiError } from '@/lib/client'
import { formatDateTime } from '@/lib/access-format'
import {
  PRICE_KM,
  PAYMENT_METHODS,
  PAYMENT_NOTE,
  schoolYearEndLabel,
} from '@/lib/pricing'
import type { UserInfo } from '@/lib/types'
import { toast } from 'sonner'

const PAYMENT_ICONS = {
  aircash: Smartphone,
  xbon: Wallet,
  bank: Landmark,
} as const

export function AccessExpired({
  user,
  onRefresh,
  onLogout,
}: {
  user: UserInfo
  onRefresh: () => Promise<void>
  onLogout: () => void
}) {
  const [sending, setSending] = useState(false)
  const [refreshing, setRefreshing] = useState(false)

  const requestedAt = user.accessRequestedAt ? new Date(user.accessRequestedAt) : null

  async function request() {
    setSending(true)
    try {
      await api.requestAccess()
      await onRefresh()
      toast.success('Zahtjev je poslan adminu.')
    } catch (err) {
      if (err instanceof ApiError && err.status === 400) {
        await onRefresh()
        toast.info('Pristup je već aktivan — osvježeno.')
      } else {
        toast.error(err instanceof Error ? err.message : 'Greška pri slanju zahtjeva.')
      }
    } finally {
      setSending(false)
    }
  }

  async function refresh() {
    setRefreshing(true)
    try {
      await onRefresh()
    } finally {
      setRefreshing(false)
    }
  }

  return (
    <main className="relative flex min-h-[calc(100dvh-4rem)] items-center justify-center overflow-hidden px-4 py-10">
      <div className="hero-blob left-[-12%] top-[5%] h-[360px] w-[360px] bg-amber-200/60 dark:bg-amber-700/20" />
      <div className="hero-blob bottom-[-5%] right-[-10%] h-[360px] w-[360px] bg-red-200/50 dark:bg-red-900/20" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45 }}
        className="relative w-full max-w-lg rounded-3xl border bg-card p-6 shadow-xl sm:p-8"
      >
        <div className="text-center">
          <span className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-red-500 text-white shadow-lg shadow-red-500/20">
            <LockKeyhole className="h-7 w-7" />
          </span>

          <h1 className="text-2xl font-bold tracking-tight">Aktiviraj pristup</h1>
          <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
            Tvoj period pristupa je završen. Nastavi do kraja školske godine za{' '}
            <b className="text-foreground">{PRICE_KM} KM</b>.
          </p>

          <div className="mt-4 flex items-center justify-center gap-2 rounded-xl bg-secondary/60 px-3 py-2 text-xs text-muted-foreground">
            <Clock className="h-3.5 w-3.5" />
            Isteklo: <b className="text-foreground">{formatDateTime(user.accessUntil)}</b>
          </div>
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 px-4 py-3.5 text-left text-white shadow-lg shadow-emerald-600/20">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-100/80">
              Cijena pristupa
            </p>
            <p className="mt-0.5 font-heading text-3xl font-extrabold leading-none">
              {PRICE_KM} KM
            </p>
          </div>
          <div className="text-right">
            <p className="text-xs font-semibold">Do kraja školske godine</p>
            <p className="mt-0.5 text-[11px] text-emerald-100/80">{schoolYearEndLabel()}</p>
          </div>
        </div>

        <div className="mt-3 space-y-2">
          {PAYMENT_METHODS.map(method => {
            const Icon = PAYMENT_ICONS[method.id]
            return (
              <div
                key={method.id}
                className="flex items-center gap-2.5 rounded-xl border bg-background/60 px-3 py-2 text-left"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-secondary text-emerald-600 dark:text-emerald-400">
                  <Icon className="h-4 w-4" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold">{method.name}</p>
                  <p className="text-[11px] text-muted-foreground">{method.desc}</p>
                </div>
              </div>
            )
          })}
        </div>

        <p className="mt-2 rounded-xl bg-secondary/60 px-3 py-2.5 text-[11px] leading-relaxed text-muted-foreground">
          {PAYMENT_NOTE}
        </p>

        <div className="mt-3 flex items-start gap-2 rounded-xl border border-amber-300/60 bg-amber-50 px-3 py-2.5 text-left dark:border-amber-800/60 dark:bg-amber-950/30">
          <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
          <p className="text-[11px] leading-relaxed text-amber-800 dark:text-amber-200/90">
            <b>Jedan nalog — jedan uređaj.</b> Prijava na drugom uređaju automatski
            odjavljuje prethodni. Dijeljenje naloga nije dozvoljeno.
          </p>
        </div>

        {requestedAt ? (
          <div className="mt-3 rounded-2xl border border-amber-300/60 bg-amber-50 px-4 py-3 text-left dark:border-amber-800/60 dark:bg-amber-950/30">
            <p className="flex items-center gap-1.5 text-sm font-semibold text-amber-800 dark:text-amber-300">
              <MailCheck className="h-4 w-4" />
              Zahtjev je poslan
            </p>
            <p className="mt-1 text-xs leading-relaxed text-amber-700/90 dark:text-amber-300/80">
              Poslano {formatDateTime(requestedAt)}. Admin će ti poslati podatke za uplatu.
              Kada uplata bude evidentirana, pristup se aktivira automatski. Ova stranica
              se sama osvježava.
            </p>
          </div>
        ) : (
          <p className="mt-3 rounded-2xl bg-secondary/60 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
            Pošalji zahtjev i admin će ti poslati podatke za uplatu. Nakon uplate pristup
            se aktivira odmah.
          </p>
        )}

        <div className="mt-4 space-y-2.5">
          <Button
            onClick={request}
            disabled={sending}
            className="h-12 w-full rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-base font-semibold shadow-lg shadow-emerald-600/20"
          >
            {sending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Šaljem...
              </>
            ) : (
              <>
                <Send className="mr-2 h-4 w-4" />
                {requestedAt ? 'Pošalji zahtjev ponovo' : 'Zatraži podatke za uplatu'}
              </>
            )}
          </Button>

          <div className="grid grid-cols-2 gap-2">
            <Button variant="outline" onClick={refresh} disabled={refreshing} className="rounded-xl">
              <RefreshCw className={`mr-2 h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
              Osvježi status
            </Button>
            <Button variant="ghost" onClick={onLogout} className="rounded-xl text-muted-foreground">
              <LogOut className="mr-2 h-4 w-4" />
              Odjavi se
            </Button>
          </div>
        </div>
      </motion.div>
    </main>
  )
}
