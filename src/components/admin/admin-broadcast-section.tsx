'use client'

import { useState } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  FlaskConical,
  Info,
  Loader2,
  Mail,
  Send,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { api } from '@/lib/client'
import type { BroadcastAudience, BroadcastSummary } from '@/lib/broadcast'
import { toast } from 'sonner'

export function AdminBroadcastSection({
  configured,
  summary,
  adminEmail,
}: {
  configured: boolean
  summary: BroadcastSummary
  adminEmail: string
}) {
  const [audience, setAudience] = useState<BroadcastAudience>('ALL')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState<'test' | 'send' | null>(null)
  const [lastResult, setLastResult] = useState<string | null>(null)

  const recipientCount =
    audience === 'ALL' ? summary.total : audience === 'VERIFIED' ? summary.verified : summary.active

  async function run(test: boolean) {
    if (!configured) {
      toast.error('Dodaj BREVO_API_KEY u Vercel Environment Variables pa redeploy.')
      return
    }
    const s = subject.trim()
    const m = message.trim()
    if (s.length < 3) {
      toast.error('Naslov mora imati najmanje 3 znaka.')
      return
    }
    if (m.length < 10) {
      toast.error('Poruka mora imati najmanje 10 znakova.')
      return
    }
    if (!test) {
      if (recipientCount === 0) {
        toast.error('Nema primalaca za odabranu grupu.')
        return
      }
      const ok = window.confirm(
        `Poslati email na ${recipientCount} korisnika?\n\nNaslov: ${s}\n\nOvo se ne može poništiti.`
      )
      if (!ok) return
    }

    setSending(test ? 'test' : 'send')
    setLastResult(null)
    try {
      const res = await api.adminBroadcast({ subject: s, message: m, audience, test })
      if (test) {
        toast.success(`Test email je poslan na ${adminEmail}. Provjeri inbox i spam.`)
        setLastResult(`Test email poslan na ${adminEmail}.`)
      } else {
        const sent = res.sent
        const failed = res.failed ?? 0
        const total = res.total ?? sent + failed
        if (failed > 0) {
          const detail = res.error ? ` (${res.error})` : ''
          toast.warning(`Poslano ${sent}/${total}. Neuspjelo: ${failed}${detail}`)
          setLastResult(`Poslano ${sent}/${total}, neuspjelo ${failed}${detail}.`)
        } else {
          toast.success(`Email poslan na ${sent} ${sent === 1 ? 'adresu' : 'adresa'}.`)
          setLastResult(`Uspješno poslano na ${sent}/${total}.`)
          setSubject('')
          setMessage('')
        }
      }
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Greška pri slanju emaila.'
      toast.error(msg)
      setLastResult(msg)
    } finally {
      setSending(null)
    }
  }

  return (
    <Card className="mb-6 rounded-2xl border-border/60">
      <CardHeader className="flex flex-row items-center justify-between gap-3 pb-2">
        <CardTitle className="flex items-center gap-2 text-sm font-semibold">
          <Mail className="h-4 w-4" />
          Pošalji email korisnicima
        </CardTitle>
        <Badge variant="secondary" className="text-xs">
          {summary.total} primalaca
        </Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        {!configured && (
          <div className="flex items-start gap-2 rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs text-amber-800 dark:border-amber-900 dark:bg-amber-950/40 dark:text-amber-300">
            <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
            <div>
              Slanje emailova još nije podešeno. Dodaj <code className="font-mono">BREVO_API_KEY</code>{' '}
              u Vercel → Environment Variables (i opciono{' '}
              <code className="font-mono">BREVO_SENDER_EMAIL</code>) pa redeploy.
            </div>
          </div>
        )}

        <p className="text-xs text-muted-foreground">
          Pošalji obavještenje, poziv ili promotivni email svim registrovanim korisnicima. Prazan
          red pravi novi pasus; linkovi se automatski pretvaraju u klikabilne. Na dno se dodaje
          link za odjavu, a odjavljeni korisnici se preskaču.
        </p>

        <div className="grid gap-3 sm:grid-cols-[1fr_260px]">
          <div className="space-y-1.5">
            <label htmlFor="broadcast-subject" className="text-xs font-medium">
              Naslov
            </label>
            <Input
              id="broadcast-subject"
              value={subject}
              onChange={e => setSubject(e.target.value)}
              placeholder="npr. Eksterna matura je pred vratima — mi ti pomažemo da je savladaš!"
              maxLength={150}
              disabled={sending !== null}
              className="rounded-xl"
            />
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium">Primalac</label>
            <Select
              value={audience}
              onValueChange={v => setAudience(v as BroadcastAudience)}
              disabled={sending !== null}
            >
              <SelectTrigger className="w-full rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">Svi korisnici ({summary.total})</SelectItem>
                <SelectItem value="VERIFIED">Potvrđen email ({summary.verified})</SelectItem>
                <SelectItem value="ACTIVE">Aktivni pristup ({summary.active})</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="broadcast-message" className="text-xs font-medium">
            Poruka
          </label>
          <Textarea
            id="broadcast-message"
            value={message}
            onChange={e => setMessage(e.target.value)}
            placeholder={`Zdravo!\n\nEksterna matura je pred vratima, a mi ti pomažemo da lakše savladaš školsko gradivo — uz 1500+ pitanja iz matematike, bosanskog i engleskog jezika.\n\nVježbaj u modu učenja ili provjeri znanje u modu testa i dođi spreman/na na ispit.\n\nSretno!`}
            maxLength={6000}
            rows={8}
            disabled={sending !== null}
            className="min-h-[190px] rounded-xl text-sm"
          />
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-foreground">
            <span>
              {message.length}/6000 znakova · {recipientCount} primalaca
              {summary.optedOut > 0 ? ` · ${summary.optedOut} odjavljeno` : ''}
            </span>
            {lastResult && (
              <span className="inline-flex items-center gap-1 font-medium text-foreground">
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                {lastResult}
              </span>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 text-[11px] text-muted-foreground">
            <Info className="h-3.5 w-3.5" />
            Brevo free plan: do 300 emailova dnevno. Prvo pošalji test sebi.
          </span>
          <div className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => run(true)}
              disabled={sending !== null || !configured}
              className="rounded-xl"
            >
              {sending === 'test' ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <FlaskConical className="h-4 w-4" />
              )}
              Pošalji test meni
            </Button>
            <Button
              size="sm"
              onClick={() => run(false)}
              disabled={sending !== null || !configured || recipientCount === 0}
              className="rounded-xl"
            >
              {sending === 'send' ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Send className="h-4 w-4" />
              )}
              Pošalji ({recipientCount})
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
