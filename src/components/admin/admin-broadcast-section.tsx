'use client'

import { useMemo, useState } from 'react'
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  FlaskConical,
  Info,
  Loader2,
  Mail,
  Send,
  Sparkles,
} from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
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
import { BROADCAST_PRESETS, pickBroadcastPreset } from '@/lib/broadcast-presets'
import { DEFAULT_EMAIL_STYLE, buildBroadcastEmail, type EmailStyle } from '@/lib/email-template'
import { toast } from 'sonner'

type AudienceChoice = BroadcastAudience | 'CUSTOM'

function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim())
}

export function AdminBroadcastSection({
  configured,
  summary,
  adminEmail,
  appUrl,
}: {
  configured: boolean
  summary: BroadcastSummary
  adminEmail: string
  appUrl: string
}) {
  const [audience, setAudience] = useState<AudienceChoice>('ALL')
  const [customEmail, setCustomEmail] = useState('')
  const [style, setStyle] = useState<EmailStyle>(DEFAULT_EMAIL_STYLE)
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [sending, setSending] = useState<'test' | 'send' | null>(null)
  const [lastResult, setLastResult] = useState<string | null>(null)
  const [presetId, setPresetId] = useState<string | undefined>(undefined)
  const [previewOpen, setPreviewOpen] = useState(false)

  const recipientCount =
    audience === 'ALL'
      ? summary.total
      : audience === 'VERIFIED'
        ? summary.verified
        : audience === 'ACTIVE'
          ? summary.active
          : isValidEmail(customEmail)
            ? 1
            : 0

  const previewHtml = useMemo(
    () =>
      buildBroadcastEmail({
        subject: subject.trim() || 'Naslov emaila',
        message: message.trim() || 'Ovdje ide tekst tvoje poruke...',
        unsubscribeUrl: '#odjava',
        appUrl,
        style,
      }).html,
    [subject, message, appUrl, style]
  )

  function applyPreset() {
    const isPresetContent = BROADCAST_PRESETS.some(
      p => p.subject === subject.trim() && p.message === message.trim()
    )
    const hasContent = subject.trim().length > 0 || message.trim().length > 0
    if (hasContent && !isPresetContent) {
      if (!window.confirm('Zamijeniti trenutni sadržaj generisanim emailom?')) return
    }
    const preset = pickBroadcastPreset(presetId)
    setPresetId(preset.id)
    setSubject(preset.subject)
    setMessage(preset.message)
    setLastResult(null)
    toast.success(`Generisan email: ${preset.label}. Klikni ponovo za drugu varijantu.`)
  }

  function openPreview() {
    if (subject.trim().length < 3 || message.trim().length < 10) {
      toast.error('Prvo generiši email ili upiši naslov i poruku.')
      return
    }
    setPreviewOpen(true)
  }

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
    const customTarget = audience === 'CUSTOM' ? customEmail.trim().toLowerCase() : ''
    if (!test) {
      if (audience === 'CUSTOM' && !isValidEmail(customTarget)) {
        toast.error('Upiši ispravan email primaoca.')
        return
      }
      if (recipientCount === 0) {
        toast.error('Nema primalaca za odabranu grupu.')
        return
      }
      const targetLabel = audience === 'CUSTOM' ? customTarget : `${recipientCount} korisnika`
      const ok = window.confirm(
        `Poslati email na ${targetLabel}?\n\nNaslov: ${s}\n\nOvo se ne može poništiti.`
      )
      if (!ok) return
    }

    setSending(test ? 'test' : 'send')
    setLastResult(null)
    try {
      const res = await api.adminBroadcast({
        subject: s,
        message: m,
        audience,
        test,
        style,
        recipientEmail: audience === 'CUSTOM' ? customTarget : undefined,
      })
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
        } else if (audience === 'CUSTOM') {
          const target = res.recipient || customTarget
          toast.success(`Email poslan na ${target}.`)
          setLastResult(`Uspješno poslano na ${target}.`)
        } else {
          toast.success(`Email poslan na ${sent} ${sent === 1 ? 'adresu' : 'adresa'}.`)
          setLastResult(`Uspješno poslano na ${sent}/${total}.`)
          setSubject('')
          setMessage('')
          setPresetId(undefined)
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
          Pošalji obavještenje, poziv ili promotivni email svim registrovanim korisnicima. Formatiranje
          u poruci: <code className="font-mono">**podebljano**</code>,{' '}
          <code className="font-mono">- stavka liste</code>,{' '}
          <code className="font-mono">## podnaslov</code>; linkovi se automatski pretvaraju u
          klikabilne. Na dno se dodaje link za odjavu, a odjavljeni korisnici se preskaču. Za stari
          izgled emaila izaberi <b>„Klasik“</b> u polju <b>Stil emaila</b>.
        </p>

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-emerald-50/70 p-3 dark:border-emerald-900/60 dark:bg-emerald-950/20">
          <div className="flex items-center gap-2 text-xs text-emerald-800 dark:text-emerald-300">
            <Sparkles className="h-4 w-4 shrink-0" />
            <span>Ne da ti se pisati? Generiši gotov, vizuelno lijep email i po potrebi ga prilagodi.</span>
          </div>
          <div className="flex flex-wrap gap-2">
            <Button
              size="sm"
              variant="secondary"
              onClick={applyPreset}
              disabled={sending !== null}
              className="rounded-xl"
            >
              <Sparkles className="h-4 w-4" />
              Generiši email
            </Button>
            <Button
              size="sm"
              variant="outline"
              onClick={openPreview}
              disabled={sending !== null}
              className="rounded-xl"
            >
              <Eye className="h-4 w-4" />
              Pregled
            </Button>
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-[1fr_220px_170px]">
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
              onValueChange={v => setAudience(v as AudienceChoice)}
              disabled={sending !== null}
            >
              <SelectTrigger className="w-full rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">Svi korisnici ({summary.total})</SelectItem>
                <SelectItem value="VERIFIED">Potvrđen email ({summary.verified})</SelectItem>
                <SelectItem value="ACTIVE">Aktivni pristup ({summary.active})</SelectItem>
                <SelectItem value="CUSTOM">Drugi email (unesi)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-1.5">
            <label className="text-xs font-medium">Stil emaila</label>
            <Select
              value={style}
              onValueChange={v => setStyle(v as EmailStyle)}
              disabled={sending !== null}
            >
              <SelectTrigger className="w-full rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="MODERN">Moderni (novo)</SelectItem>
                <SelectItem value="CLASSIC">Klasik (staro)</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {audience === 'CUSTOM' && (
          <div className="space-y-1.5">
            <label htmlFor="broadcast-custom-email" className="text-xs font-medium">
              Email primaoca
            </label>
            <Input
              id="broadcast-custom-email"
              type="email"
              value={customEmail}
              onChange={e => setCustomEmail(e.target.value)}
              placeholder="npr. ime@primjer.com"
              disabled={sending !== null}
              className="rounded-xl sm:max-w-sm"
            />
            <p className="text-[11px] text-muted-foreground">
              Email se šalje samo na ovu adresu. Ako je registrovan na Kviz Matura, dobit će i
              link za odjavu.
            </p>
          </div>
        )}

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
              {message.length}/6000 znakova ·{' '}
              {audience === 'CUSTOM'
                ? isValidEmail(customEmail)
                  ? '1 primalac'
                  : 'upiši email primaoca'
                : `${recipientCount} primalaca`}
              {audience !== 'CUSTOM' && summary.optedOut > 0
                ? ` · ${summary.optedOut} odjavljeno`
                : ''}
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

      <Dialog open={previewOpen} onOpenChange={setPreviewOpen}>
        <DialogContent className="max-w-2xl gap-3 p-4 sm:p-5">
          <DialogHeader>
            <DialogTitle className="text-base">Pregled emaila</DialogTitle>
            <DialogDescription className="text-xs">
              Ovako će email izgledati u inboxu. Link za odjavu se automatski dodaje svakom
              primaocu.
            </DialogDescription>
          </DialogHeader>
          <iframe
            title="Pregled emaila"
            srcDoc={previewHtml}
            sandbox=""
            className="h-[60vh] max-h-[560px] min-h-[340px] w-full rounded-xl border bg-[#edf3f0]"
          />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={applyPreset}
              disabled={sending !== null}
              className="rounded-xl"
            >
              <Sparkles className="h-4 w-4" />
              Druga varijanta
            </Button>
            <Button size="sm" onClick={() => setPreviewOpen(false)} className="rounded-xl">
              Zatvori
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </Card>
  )
}
