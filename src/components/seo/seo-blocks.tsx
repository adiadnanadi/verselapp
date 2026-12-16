import type { ReactNode } from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle2, ChevronRight, ExternalLink, Info, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PRICE_KM, schoolYearEndLabel } from '@/lib/pricing'
import { CONTENT_UPDATED_LABEL, type FaqItem } from '@/lib/seo'

export function Breadcrumbs({ current }: { current: string }) {
  return (
    <nav aria-label="Putanja" className="flex items-center gap-1.5 text-xs font-semibold text-muted-foreground">
      <Link href="/" className="transition-colors hover:text-foreground">
        Početna
      </Link>
      <ChevronRight className="h-3.5 w-3.5" />
      <span className="text-foreground">{current}</span>
    </nav>
  )
}

type ArticleHeaderProps = {
  eyebrow: string
  title: string
  intro: ReactNode
  chips?: string[]
  updated?: string
}

export function ArticleHeader({ eyebrow, title, intro, chips, updated = CONTENT_UPDATED_LABEL }: ArticleHeaderProps) {
  return (
    <header className="mt-5 border-b border-border/60 pb-8">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
      <h1 className="mt-3 max-w-3xl font-heading text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl lg:text-[2.85rem]">
        {title}
      </h1>
      <div className="mt-4 max-w-2xl space-y-3 text-[15px] leading-relaxed text-muted-foreground">{intro}</div>
      {chips && chips.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-2">
          {chips.map(chip => (
            <span key={chip} className="rounded-full border bg-secondary/60 px-2.5 py-1 text-[11px] font-bold text-secondary-foreground">
              {chip}
            </span>
          ))}
        </div>
      )}
      <p className="mt-4 text-xs font-semibold text-muted-foreground">Ažurirano {updated}</p>
    </header>
  )
}

export function Section({ id, title, children }: { id?: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24">
      <h2 className="font-heading text-xl font-extrabold tracking-tight sm:text-2xl">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  )
}

export function P({ children }: { children: ReactNode }) {
  return <p className="text-[15px] leading-relaxed text-muted-foreground">{children}</p>
}

export function TextLink({ href, children, external = false }: { href: string; children: ReactNode; external?: boolean }) {
  const className = 'font-semibold text-primary underline underline-offset-4 hover:text-primary/80'
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
        {children}
      </a>
    )
  }
  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  )
}

export function Callout({ children, tone = 'info' }: { children: ReactNode; tone?: 'info' | 'warn' }) {
  const styles =
    tone === 'warn'
      ? 'border-amber-300/70 bg-amber-50 text-amber-950'
      : 'border-emerald-300/60 bg-emerald-50 text-emerald-950'
  return (
    <div className={`rounded-2xl border p-4 text-sm leading-relaxed ${styles}`}>
      <div className="flex gap-2.5">
        <Info className="mt-0.5 h-4 w-4 shrink-0" />
        <div className="space-y-1">{children}</div>
      </div>
    </div>
  )
}

export function CheckList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item, index) => (
        <li key={index} className="flex gap-2.5 text-[15px] leading-relaxed text-muted-foreground">
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  )
}

export function Steps({ items }: { items: { title: string; text: ReactNode }[] }) {
  return (
    <ol className="space-y-3">
      {items.map((item, index) => (
        <li key={item.title} className="flex gap-3">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs font-extrabold text-primary">
            {index + 1}
          </span>
          <div>
            <p className="text-sm font-bold">{item.title}</p>
            <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
          </div>
        </li>
      ))}
    </ol>
  )
}

export function Faq({ items }: { items: readonly FaqItem[] }) {
  return (
    <section id="faq" className="mt-12 scroll-mt-24">
      <h2 className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">Česta pitanja</h2>
      <div className="mt-4 space-y-2">
        {items.map(item => (
          <details key={item.question} className="group rounded-2xl border bg-card px-4 py-3 open:border-primary/30">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold [&::-webkit-details-marker]:hidden">
              {item.question}
              <Plus className="h-4 w-4 shrink-0 text-primary transition-transform group-open:rotate-45" />
            </summary>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function CtaBox() {
  return (
    <section className="mt-12 overflow-hidden rounded-3xl border border-emerald-500/30 bg-gradient-to-br from-emerald-600 to-teal-700 p-6 text-white sm:p-8">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-emerald-100">Kviz Matura</p>
      <h2 className="mt-2 font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">
        Vježbaj pametnije, ne duže.
      </h2>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-emerald-50">
        1.581 pitanje iz matematike, bosanskog i engleskog jezika. Prvih 24 sata je probno, a puni
        pristup je {PRICE_KM} KM do {schoolYearEndLabel()}.
      </p>
      <div className="mt-5 flex flex-wrap gap-2">
        <Button asChild size="lg" className="rounded-xl bg-white text-emerald-800 hover:bg-emerald-50">
          <Link href="/">
            Počni 24h probno
            <ArrowRight />
          </Link>
        </Button>
        <Button
          asChild
          size="lg"
          variant="outline"
          className="rounded-xl border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"
        >
          <Link href="/#kako-radi">Kako radi</Link>
        </Button>
      </div>
      <p className="mt-3 text-xs text-emerald-100">Jedan nalog koristi se na jednom uređaju.</p>
    </section>
  )
}

type SourceItem = {
  href: string
  label: string
  note?: string
}

export function SourceList({ items }: { items: SourceItem[] }) {
  return (
    <section className="mt-10 rounded-2xl border bg-card p-5">
      <h2 className="text-sm font-extrabold">Izvori i zvanični linkovi</h2>
      <p className="mt-1 text-xs text-muted-foreground">
        Rokovi, pravilnici i katalozi se mijenjaju — aktuelne informacije provjeri na zvaničnim stranicama.
      </p>
      <ul className="mt-3 space-y-2">
        {items.map(item => (
          <li key={item.href} className="text-xs leading-relaxed">
            {item.href.startsWith('/') ? (
              <Link href={item.href} className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline">
                {item.label}
              </Link>
            ) : (
              <a
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-primary hover:underline"
              >
                {item.label}
                <ExternalLink className="h-3 w-3" />
              </a>
            )}
            {item.note && <span className="text-muted-foreground"> — {item.note}</span>}
          </li>
        ))}
      </ul>
    </section>
  )
}
