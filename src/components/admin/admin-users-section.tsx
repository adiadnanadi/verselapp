'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  CalendarClock,
  Check,
  GraduationCap,
  Loader2,
  ShieldCheck,
  Trash2,
  Users,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { api } from '@/lib/client'
import { formatDateTime, formatRemaining, toLocalInputValue } from '@/lib/access-format'
import { PRICE_KM, schoolYearEnd, schoolYearEndLabel } from '@/lib/pricing'
import type { AdminUserRow } from '@/lib/admin-users'
import { toast } from 'sonner'

export function AdminUsersSection({ users }: { users: AdminUserRow[] }) {
  return (
    <Card className="mb-6 rounded-2xl border-border/60">
      <CardHeader className="flex flex-row items-center justify-between gap-3 pb-2">
        <CardTitle className="flex items-center gap-2 text-sm font-semibold">
          <Users className="h-4 w-4" />
          Korisnici i pristup
        </CardTitle>
        <span className="text-xs text-muted-foreground">{users.length} korisnika</span>
      </CardHeader>
      <CardContent>
        <p className="mb-3 text-xs text-muted-foreground">
          Novi korisnici automatski dobiju 24 sata probe. Naplata je {PRICE_KM} KM do kraja
          školske godine — nakon provjere uplate klikni „Do kraja godine“. Zahtjevi
          korisnika su označeni žutom oznakom.
        </p>
        <div className="overflow-x-auto">
          <Table className="min-w-[940px]">
            <TableHeader>
              <TableRow>
                <TableHead>Korisnik</TableHead>
                <TableHead>Registrovan</TableHead>
                <TableHead>Pristup do</TableHead>
                <TableHead>Zahtjev</TableHead>
                <TableHead>Produži pristup</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {users.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center text-muted-foreground">
                    Još nema registrovanih korisnika.
                  </TableCell>
                </TableRow>
              )}
              {users.map(user => (
                <UserAccessRow key={`${user.id}:${user.accessUntil}`} user={user} />
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}

function UserAccessRow({ user }: { user: AdminUserRow }) {
  const router = useRouter()
  const [value, setValue] = useState(() => toLocalInputValue(user.accessUntil))
  const [saving, setSaving] = useState(false)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 30_000)
    return () => clearInterval(id)
  }, [])

  const remaining = new Date(user.accessUntil).getTime() - now
  const active = !user.isAdmin && remaining > 0
  const expired = !user.isAdmin && remaining <= 0

  async function save(iso: string) {
    setSaving(true)
    try {
      await api.adminSetAccess({ userId: user.id, accessUntil: iso })
      toast.success(`Pristup ažuriran za ${user.name}.`)
      router.refresh()
    } catch (err) {
      toast.error(err instanceof Error ? err.message : 'Greška pri ažuriranju pristupa.')
    } finally {
      setSaving(false)
    }
  }

  function saveManual() {
    const d = new Date(value)
    if (Number.isNaN(d.getTime())) {
      toast.error('Neispravan datum.')
      return
    }
    save(d.toISOString())
  }

  function extend(days: number) {
    const base = Math.max(Date.now(), new Date(user.accessUntil).getTime())
    save(new Date(base + days * 24 * 60 * 60 * 1000).toISOString())
  }

  function revoke() {
    if (!window.confirm(`Ukloniti pristup korisniku ${user.name}?`)) return
    save(new Date(Date.now() - 1000).toISOString())
  }

  return (
    <TableRow>
      <TableCell>
        <div className="flex flex-wrap items-center gap-1.5 font-medium">
          {user.name}
          {user.isAdmin && (
            <Badge variant="secondary" className="text-[10px]">
              <ShieldCheck className="mr-1 h-3 w-3" />
              ADMIN
            </Badge>
          )}
        </div>
        <div className="text-xs text-muted-foreground">{user.email}</div>
        <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-muted-foreground">
          <span>{user.quizCount} kvizova</span>
          {!user.emailVerified && (
            <span className="font-medium text-amber-600 dark:text-amber-400">
              email nije potvrđen
            </span>
          )}
        </div>
      </TableCell>

      <TableCell className="whitespace-nowrap text-xs">{formatDateTime(user.createdAt)}</TableCell>

      <TableCell className="whitespace-nowrap">
        <div className="text-xs">{formatDateTime(user.accessUntil)}</div>
        <div className="mt-1">
          {user.isAdmin ? (
            <Badge variant="secondary" className="text-[10px]">
              Neograničeno
            </Badge>
          ) : active ? (
            <Badge className="bg-emerald-100 text-[10px] text-emerald-700 dark:bg-emerald-950/60 dark:text-emerald-300">
              Aktivan · još {formatRemaining(remaining)}
            </Badge>
          ) : expired ? (
            <Badge className="bg-red-100 text-[10px] text-red-700 dark:bg-red-950/60 dark:text-red-300">
              Istekao
            </Badge>
          ) : null}
        </div>
      </TableCell>

      <TableCell className="whitespace-nowrap">
        {user.accessRequestedAt ? (
          <div>
            <Badge className="bg-amber-100 text-[10px] text-amber-700 dark:bg-amber-950/60 dark:text-amber-300">
              Traži produženje
            </Badge>
            <div className="mt-1 text-[11px] text-muted-foreground">
              {formatDateTime(user.accessRequestedAt)}
            </div>
          </div>
        ) : (
          <span className="text-xs text-muted-foreground">—</span>
        )}
      </TableCell>

      <TableCell>
        {user.isAdmin ? (
          <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
            <ShieldCheck className="h-3.5 w-3.5" />
            Admin — neograničen
          </span>
        ) : (
          <div className="space-y-2">
            <div className="flex items-center gap-1.5">
              <Input
                type="datetime-local"
                value={value}
                onChange={e => setValue(e.target.value)}
                className="h-8 w-[185px] rounded-lg text-xs"
                aria-label={`Datum isteka za ${user.name}`}
              />
              <Button
                size="sm"
                variant="outline"
                onClick={saveManual}
                disabled={saving}
                className="h-8 rounded-lg px-2"
                title="Sačuvaj datum"
              >
                {saving ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                ) : (
                  <Check className="h-3.5 w-3.5" />
                )}
              </Button>
            </div>
            <div className="flex flex-wrap items-center gap-1">
              <Button
                size="sm"
                variant="secondary"
                onClick={() => extend(1)}
                disabled={saving}
                className="h-7 rounded-lg px-2 text-[11px]"
              >
                <CalendarClock className="mr-1 h-3 w-3" />
                +1 dan
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => extend(7)}
                disabled={saving}
                className="h-7 rounded-lg px-2 text-[11px]"
              >
                +7 dana
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => extend(30)}
                disabled={saving}
                className="h-7 rounded-lg px-2 text-[11px]"
              >
                +30 dana
              </Button>
              <Button
                size="sm"
                variant="secondary"
                onClick={() => save(schoolYearEnd().toISOString())}
                disabled={saving}
                className="h-7 rounded-lg px-2 text-[11px]"
                title={`Postavi pristup do ${schoolYearEndLabel()}`}
              >
                <GraduationCap className="mr-1 h-3 w-3" />
                Do kraja godine
              </Button>
              <Button
                size="sm"
                variant="ghost"
                onClick={revoke}
                disabled={saving}
                className="h-7 rounded-lg px-2 text-[11px] text-destructive hover:text-destructive"
              >
                <Trash2 className="mr-1 h-3 w-3" />
                Ukloni
              </Button>
            </div>
          </div>
        )}
      </TableCell>
    </TableRow>
  )
}
