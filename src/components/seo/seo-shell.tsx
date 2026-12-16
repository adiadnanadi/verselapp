import Link from 'next/link'
import { ArrowRight, GraduationCap } from 'lucide-react'
import { Button } from '@/components/ui/button'

const NAV = [
  { href: '/eksterna-matura', label: 'Eksterna matura' },
  { href: '/eksterna-matura-tk', label: 'Eksterna matura TK' },
  { href: '/sve-za-maturu', label: 'Sve za maturu' },
]

const OFFICIAL = [
  { href: 'https://pztz.ba/', label: 'Pedagoški zavod TK' },
  { href: 'https://ematura.pztz.ba/', label: 'eMatura (srednje škole)' },
  { href: 'https://malamatura.pztz.ba/', label: 'Mala matura (osnovne škole)' },
]

export function SeoShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-background">
      <header className="sticky top-0 z-40 border-b border-border/60 bg-background/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5" aria-label="Kviz Matura — početna">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm">
              <GraduationCap className="h-5 w-5" />
            </span>
            <span className="font-heading text-sm font-extrabold tracking-tight">Kviz Matura</span>
          </Link>

          <nav className="hidden items-center gap-6 text-[13px] font-semibold text-muted-foreground md:flex" aria-label="Vodiči">
            {NAV.map(item => (
              <Link key={item.href} href={item.href} className="transition-colors hover:text-foreground">
                {item.label}
              </Link>
            ))}
          </nav>

          <Button asChild size="sm" className="rounded-xl bg-emerald-600 text-white hover:bg-emerald-700">
            <Link href="/">
              Otvori aplikaciju
              <ArrowRight />
            </Link>
          </Button>
        </div>
      </header>

      <main className="flex-1">{children}</main>

      <footer className="mt-16 border-t border-border/60 bg-secondary/30">
        <div className="mx-auto grid max-w-5xl gap-8 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <p className="font-heading text-sm font-extrabold">Kviz Matura</p>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-muted-foreground">
              Nezavisna pripremna platforma sa 1.581 pitanjem iz matematike, bosanskog i engleskog
              jezika za osnovnu i srednju školu. Zvanične informacije o ispitima uvijek provjeri na
              stranicama Pedagoškog zavoda TK.
            </p>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">Vodiči</p>
            <ul className="mt-3 space-y-2 text-xs font-semibold">
              {NAV.map(item => (
                <li key={item.href}>
                  <Link href={item.href} className="text-foreground/80 transition-colors hover:text-primary">
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/" className="text-foreground/80 transition-colors hover:text-primary">
                  Aplikacija i cijena
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-muted-foreground">Zvanični izvori</p>
            <ul className="mt-3 space-y-2 text-xs font-semibold">
              {OFFICIAL.map(item => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-foreground/80 transition-colors hover:text-primary"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-border/60">
          <div className="mx-auto flex max-w-5xl flex-col gap-1 px-4 py-4 text-[11px] text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
            <p>© {new Date().getFullYear()} Kviz Matura. Sva prava zadržana.</p>
            <p>Nezavisna pripremna platforma — nije zvanična stranica Pedagoškog zavoda TK.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
