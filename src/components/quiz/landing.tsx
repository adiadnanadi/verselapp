'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  Sigma,
  BookOpen,
  Globe,
  GraduationCap,
  Brain,
  Timer,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  ArrowRight,
  Target,
  Trophy,
  Play,
  Zap,
  Smartphone,
  Wallet,
  Landmark,
  Plus,
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { FAQ_ITEMS } from '@/lib/faq'
import {
  PRICE_KM,
  PAYMENT_METHODS,
  PAYMENT_NOTE,
  schoolYearEndLabel,
} from '@/lib/pricing'

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
}

const subjects = [
  {
    icon: Sigma,
    name: 'Matematika',
    count: '580',
    desc: 'Jednačine, funkcije, geometrija i sve što se pojavljuje na ispitu — sa rješenjima korak po korak.',
    topics: ['Jednačine', 'Funkcije', 'Geometrija'],
    gradient: 'from-violet-500 to-fuchsia-500',
    shadow: 'shadow-violet-500/25',
    text: 'text-violet-600 dark:text-violet-400',
  },
  {
    icon: BookOpen,
    name: 'Bosanski jezik',
    count: '451',
    desc: 'Pravopis, gramatika, književnost i razumijevanje teksta — bez praznina u gradivu.',
    topics: ['Pravopis', 'Gramatika', 'Književnost'],
    gradient: 'from-emerald-500 to-teal-500',
    shadow: 'shadow-emerald-500/25',
    text: 'text-emerald-600 dark:text-emerald-400',
  },
  {
    icon: Globe,
    name: 'Engleski jezik',
    count: '550',
    desc: 'Gramatika, vokabular i čitanje s razumijevanjem — kroz pitanja koja prate nastavu.',
    topics: ['Grammar', 'Vocabulary', 'Reading'],
    gradient: 'from-amber-500 to-orange-500',
    shadow: 'shadow-amber-500/25',
    text: 'text-amber-600 dark:text-amber-400',
  },
]

const modes = [
  {
    icon: Brain,
    title: 'Mod učenja',
    tagline: 'Uči dok vježbaš',
    desc: 'Svaki odgovor dobija objašnjenje odmah. Idealno za savladavanje novih tema bez stresa.',
    points: [
      'Odmah vidiš da li je odgovor tačan',
      'Rješenje korak po korak uz svako pitanje',
      'Biraš predmet, temu i broj pitanja',
    ],
    chips: ['Feedback odmah', 'Rješenja', 'Tvoje teme'],
    gradient: 'from-emerald-500 to-teal-600',
    dark: true,
  },
  {
    icon: Timer,
    title: 'Mod testiranja',
    tagline: 'Kao pravi ispit',
    desc: 'Bez pomoći i bez otkrivanja odgovora — provjeri znanje u uslovima stvarnog ispita.',
    points: [
      'Pitanja po strukturi stvarnog ispita',
      'Bez otkrivanja odgovora tokom rješavanja',
      'Rezultat i pregled svih pitanja na kraju',
    ],
    chips: ['Bez pomoći', 'Rezultat na kraju', 'Pravi ritam'],
    gradient: 'from-amber-500 to-orange-600',
    dark: false,
  },
]

const stats = [
  { value: '1.581', label: 'pitanje u bazi' },
  { value: '492', label: 'za osnovnu školu' },
  { value: '1.089', label: 'za srednju školu' },
  { value: '3', label: 'predmeta' },
]

const steps = [
  {
    icon: GraduationCap,
    step: '01',
    title: 'Napravi nalog',
    desc: 'Email prijava traje manje od minute — bez instalacije i bez komplikacija.',
  },
  {
    icon: Target,
    step: '02',
    title: 'Izaberi predmet i mod',
    desc: 'Matematika, bosanski ili engleski. Učenje uz objašnjenja ili test kao na ispitu.',
  },
  {
    icon: Trophy,
    step: '03',
    title: 'Vježbaj i napreduj',
    desc: 'Prati rezultate, otkrij slabe tačke i vrati se spreman/na na ispit.',
  },
]

const paymentIcons = {
  aircash: Smartphone,
  xbon: Wallet,
  bank: Landmark,
} as const

const marquee = [
  'Matematika',
  'Bosanski jezik',
  'Engleski jezik',
  'Mod učenja',
  'Mod testiranja',
  'Osnovna škola',
  'Srednja škola',
  '1.581 pitanje',
]

export function Landing({
  user,
  onStart,
}: {
  user: { name: string } | null
  onStart: () => void
}) {
  const ctaLabel = user ? `Nastavi kao ${user.name.split(' ')[0]}` : 'Počni odmah'

  return (
    <main className="relative overflow-hidden">
      <section className="pt-6 sm:pt-8">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-[2rem] border border-emerald-900/50 bg-[#07150f] px-5 py-10 text-white shadow-2xl shadow-emerald-950/25 sm:rounded-[2.5rem] sm:px-10 sm:py-14 lg:px-14">
            <div aria-hidden className="pointer-events-none absolute inset-0">
              <div className="hero-grid absolute inset-0" />
              <div className="absolute -left-24 -top-28 h-80 w-80 rounded-full bg-emerald-500/25 blur-3xl" />
              <div className="absolute -right-20 top-16 h-80 w-80 rounded-full bg-lime-400/20 blur-3xl" />
              <div className="absolute bottom-[-140px] left-1/3 h-80 w-80 rounded-full bg-teal-500/20 blur-3xl" />
            </div>

            <div className="relative grid items-center gap-12 lg:grid-cols-[1.05fr_0.95fr]">
              <div>
                <motion.div
                  {...fadeUp}
                  transition={{ duration: 0.5 }}
                  className="inline-flex items-center gap-2 rounded-full border border-lime-400/30 bg-lime-400/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-lime-300 sm:text-xs"
                >
                  <Sparkles className="h-3.5 w-3.5" />
                  1.581 pitanje · osnovna i srednja škola
                </motion.div>

                <motion.h1
                  {...fadeUp}
                  transition={{ duration: 0.55, delay: 0.08 }}
                  className="mt-5 font-heading text-[2.6rem] font-extrabold leading-[1.02] tracking-tight sm:text-6xl lg:text-[4.35rem]"
                >
                  Matura je pred vratima.
                  <span className="mt-1 block bg-gradient-to-r from-lime-300 via-lime-400 to-emerald-300 bg-clip-text text-transparent">
                    Ti si korak ispred.
                  </span>
                </motion.h1>

                <motion.p
                  {...fadeUp}
                  transition={{ duration: 0.55, delay: 0.16 }}
                  className="mt-5 max-w-xl text-pretty text-sm leading-relaxed text-emerald-50/70 sm:text-base"
                >
                  Matematika, bosanski i engleski jezik na jednom mjestu. Uči uz
                  objašnjenja ili se testiraj kao na pravom ispitu — prvih 24 sata
                  probno, zatim {PRICE_KM} KM do kraja školske godine.
                </motion.p>

                <motion.div
                  {...fadeUp}
                  transition={{ duration: 0.55, delay: 0.24 }}
                  className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
                >
                  <Button
                    size="lg"
                    onClick={onStart}
                    className="h-13 rounded-2xl bg-lime-400 px-7 text-base font-extrabold text-emerald-950 shadow-xl shadow-lime-400/20 transition-transform hover:scale-[1.02] hover:bg-lime-300"
                  >
                    {ctaLabel}
                    <ArrowRight className="ml-1 h-5 w-5" />
                  </Button>
                  <Button
                    asChild
                    size="lg"
                    variant="ghost"
                    className="h-13 rounded-2xl border border-white/15 bg-white/5 px-6 text-base font-semibold text-white hover:bg-white/10 hover:text-white"
                  >
                    <a href="#kako-radi">
                      <Play className="h-4 w-4" /> Kako radi
                    </a>
                  </Button>
                </motion.div>

                <motion.div
                  {...fadeUp}
                  transition={{ duration: 0.55, delay: 0.32 }}
                  className="mt-7 flex flex-wrap gap-x-5 gap-y-2.5 text-xs font-medium text-emerald-100/65"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <ShieldCheck className="h-4 w-4 text-lime-400" /> Zaštićena baza pitanja
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap className="h-4 w-4 text-lime-400" /> Osnovna i srednja škola
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Zap className="h-4 w-4 text-lime-400" /> Bez instalacije
                  </span>
                </motion.div>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 28, rotate: 2 }}
                animate={{ opacity: 1, y: 0, rotate: 0 }}
                transition={{ duration: 0.7, delay: 0.2 }}
                className="relative mx-auto w-full max-w-[22rem] lg:max-w-none"
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative rounded-3xl border border-white/10 bg-white p-4 text-slate-900 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.85)] sm:p-5"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-violet-100 text-violet-600">
                        <Sigma className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <p className="text-[12px] font-bold leading-tight">Matematika</p>
                        <p className="text-[10px] font-medium text-slate-500">Osnovni nivo</p>
                      </div>
                    </div>
                    <span className="rounded-full bg-slate-100 px-2.5 py-1 text-[10px] font-bold text-slate-500">
                      03 / 10
                    </span>
                  </div>

                  <div className="mt-3.5 flex gap-1">
                    {Array.from({ length: 10 }).map((_, i) => (
                      <span
                        key={i}
                        className={`h-1.5 flex-1 rounded-full ${
                          i < 2 ? 'bg-violet-500' : i === 2 ? 'bg-violet-300' : 'bg-slate-200'
                        }`}
                      />
                    ))}
                  </div>

                  <p className="mt-4 text-[13.5px] font-bold leading-snug text-slate-900">
                    Kolika je vrijednost izraza 2³ + 4 · 3?
                  </p>

                  <div className="mt-3 space-y-1.5">
                    {[
                      { letter: 'A', text: '20', state: 'correct' },
                      { letter: 'B', text: '24', state: 'idle' },
                      { letter: 'C', text: '28', state: 'idle' },
                      { letter: 'D', text: '32', state: 'idle' },
                    ].map(o => (
                      <div
                        key={o.letter}
                        className={`flex items-center gap-2.5 rounded-xl border-2 px-3 py-2 ${
                          o.state === 'correct'
                            ? 'border-emerald-500 bg-emerald-50'
                            : 'border-slate-100 bg-slate-50/80'
                        }`}
                      >
                        <span
                          className={`flex h-6 w-6 items-center justify-center rounded-lg text-[10px] font-extrabold ${
                            o.state === 'correct'
                              ? 'bg-emerald-500 text-white'
                              : 'bg-white text-slate-500'
                          }`}
                        >
                          {o.letter}
                        </span>
                        <span className="flex-1 text-[12px] font-semibold text-slate-700">
                          {o.text}
                        </span>
                        {o.state === 'correct' && (
                          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="mt-3 flex items-center gap-1.5 rounded-xl bg-emerald-500 px-3 py-2 text-[10.5px] font-bold text-white">
                    <CheckCircle2 className="h-3.5 w-3.5" /> Tačno! Odličan odgovor.
                  </div>
                </motion.div>

                <motion.div
                  animate={{ y: [0, -6, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
                  className="absolute -left-3 top-20 hidden items-center gap-1.5 rounded-2xl border border-white/15 bg-[#0b1f16]/95 px-3 py-2 text-[11px] font-bold text-lime-300 shadow-xl backdrop-blur sm:flex"
                >
                  <Trophy className="h-3.5 w-3.5" /> 1.581 pitanje
                </motion.div>

                <motion.div
                  animate={{ y: [0, 6, 0] }}
                  transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
                  className="absolute -right-2 bottom-16 hidden items-center gap-1.5 rounded-2xl border border-white/15 bg-[#0b1f16]/95 px-3 py-2 text-[11px] font-bold text-white shadow-xl backdrop-blur sm:flex"
                >
                  <Brain className="h-3.5 w-3.5 text-lime-300" /> Rješenja korak po korak
                </motion.div>
              </motion.div>
            </div>
          </div>
        </div>

        <div className="mt-8 overflow-hidden border-y border-border/60 py-3.5 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
          <div className="marquee-track flex w-max">
            {[0, 1].map(group => (
              <div key={group} aria-hidden={group === 1} className="flex shrink-0 items-center gap-8 pr-8">
                {marquee.map(item => (
                  <span
                    key={item}
                    className="inline-flex items-center gap-8 text-[11px] font-bold uppercase tracking-[0.22em] text-muted-foreground/60"
                  >
                    {item}
                    <span className="text-primary/70">✦</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-5xl grid-cols-2 gap-3 px-4 py-10 sm:grid-cols-4 sm:px-6 sm:py-12" aria-label="Statistika">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="rounded-2xl border bg-card p-4 text-center shadow-sm transition-colors hover:border-primary/30 sm:p-5"
          >
            <p className="font-heading text-2xl font-extrabold tracking-tight sm:text-3xl">
              {s.value}
            </p>
            <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              {s.label}
            </p>
          </motion.div>
        ))}
      </section>

      <section id="predmeti" className="mx-auto max-w-5xl scroll-mt-24 px-4 pb-4 sm:px-6" aria-label="Predmeti">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
              Banka pitanja
            </p>
            <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
              Tri predmeta. Nula praznina.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-muted-foreground">
            Sva pitanja prate gradivo osnovne i srednje škole — sa objašnjenjima tamo
            gdje je najvažnije.
          </p>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {subjects.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.08 }}
              className="group relative overflow-hidden rounded-3xl border bg-card p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-xl sm:p-6"
            >
              <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${s.gradient}`} />
              <div className="flex items-start justify-between gap-2">
                <span
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${s.gradient} text-white shadow-lg ${s.shadow}`}
                >
                  <s.icon className="h-6 w-6" />
                </span>
                <span className="rounded-full border bg-background/60 px-2.5 py-1 text-[9.5px] font-bold uppercase tracking-wider text-muted-foreground">
                  Osnovna i srednja
                </span>
              </div>
              <h3 className="mt-4 text-lg font-bold">{s.name}</h3>
              <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
              <div className="mt-3 flex flex-wrap gap-1.5">
                {s.topics.map(t => (
                  <span
                    key={t}
                    className="rounded-full bg-secondary px-2 py-1 text-[10.5px] font-semibold text-secondary-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <p className="mt-4 flex items-baseline gap-1.5">
                <span className={`font-heading text-3xl font-extrabold ${s.text}`}>{s.count}</span>
                <span className="text-xs font-medium text-muted-foreground">pitanja</span>
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-6 pt-14 sm:px-6" aria-label="Cijena i plaćanje">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.5 }}
          className="overflow-hidden rounded-[2rem] border bg-card shadow-sm sm:rounded-[2.5rem]"
        >
          <div className="grid lg:grid-cols-[0.92fr_1.08fr]">
            <div className="relative overflow-hidden bg-[#07150f] p-6 text-white sm:p-9">
              <div aria-hidden className="pointer-events-none absolute inset-0">
                <div className="hero-grid absolute inset-0" />
                <div className="absolute -right-16 -top-16 h-52 w-52 rounded-full bg-lime-400/20 blur-3xl" />
              </div>
              <div className="relative">
                <span className="inline-flex items-center gap-2 rounded-full border border-lime-400/30 bg-lime-400/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.18em] text-lime-300">
                  <Zap className="h-3 w-3" /> Pristup
                </span>
                <div className="mt-5 flex items-end gap-2">
                  <span className="font-heading text-6xl font-extrabold leading-none tracking-tight text-lime-300 sm:text-7xl">
                    {PRICE_KM}
                  </span>
                  <span className="pb-1.5 font-heading text-2xl font-extrabold text-white">KM</span>
                </div>
                <p className="mt-3 text-sm font-medium text-emerald-50/75">
                  za pristup do kraja školske godine, do {schoolYearEndLabel()}
                </p>
                <ul className="mt-5 space-y-2.5 text-sm text-emerald-50/85">
                  {[
                    '24 sata probnog pristupa',
                    'Sva pitanja, objašnjenja i testovi',
                    'Bez mjesečne pretplate i skrivenih troškova',
                  ].map(item => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-lime-400" />
                      {item}
                    </li>
                  ))}
                </ul>
                <Button
                  size="lg"
                  onClick={onStart}
                  className="mt-6 h-12 w-full rounded-2xl bg-lime-400 text-base font-extrabold text-emerald-950 shadow-lg shadow-lime-400/20 hover:bg-lime-300 sm:w-auto sm:px-7"
                >
                  {user ? 'Nastavi učenje' : 'Aktiviraj pristup'}
                  <ArrowRight className="ml-1 h-4.5 w-4.5" />
                </Button>
                <p className="mt-3 text-[11px] font-medium text-emerald-100/50">
                  Napravi nalog — 24 sata probe, bez kartice.
                </p>
              </div>
            </div>

            <div className="p-6 sm:p-9">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
                Plaćanje
              </p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight">
                Jednostavno, bez komplikacija.
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Uplatu obavi jednom od metoda ispod, a pristup se aktivira do kraja
                školske godine.
              </p>

              <div className="mt-5 space-y-2.5">
                {PAYMENT_METHODS.map(method => {
                  const Icon = paymentIcons[method.id]
                  return (
                    <div
                      key={method.id}
                      className="flex items-center gap-3 rounded-2xl border bg-background/60 p-3"
                    >
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary text-primary">
                        <Icon className="h-4.5 w-4.5" />
                      </span>
                      <div>
                        <p className="text-sm font-bold">{method.name}</p>
                        <p className="text-xs text-muted-foreground">{method.desc}</p>
                      </div>
                    </div>
                  )
                })}
              </div>

              <p className="mt-4 rounded-2xl bg-secondary/60 px-4 py-3 text-xs leading-relaxed text-muted-foreground">
                {PAYMENT_NOTE}
              </p>

              <div className="mt-3 flex items-start gap-2.5 rounded-2xl border border-amber-200/70 bg-amber-50/70 px-4 py-3 dark:border-amber-900/50 dark:bg-amber-950/30">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-amber-600 dark:text-amber-400" />
                <p className="text-xs leading-relaxed text-amber-800 dark:text-amber-200/90">
                  <b>Jedan nalog — jedan uređaj.</b> Prijava na drugom uređaju automatski
                  odjavljuje prethodni. Dijeljenje naloga nije dozvoljeno.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-6 pt-14 sm:px-6" aria-label="Modovi rada">
        <div className="max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
            Dva načina. Jedan cilj.
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Vježbaj ili se testiraj — ti biraš.
          </h2>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {modes.map((m, i) => (
            <motion.div
              key={m.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: i * 0.1 }}
              className={`relative overflow-hidden rounded-[28px] border p-6 sm:p-7 ${
                m.dark
                  ? 'border-emerald-900/60 bg-[#0b1f16] text-white'
                  : 'bg-card'
              }`}
            >
              <div className={`absolute inset-x-0 top-0 h-1.5 bg-gradient-to-r ${m.gradient}`} />
              <span
                className={`pointer-events-none absolute -top-3 right-4 select-none font-heading text-7xl font-extrabold ${
                  m.dark ? 'text-white/[0.05]' : 'text-foreground/[0.04]'
                }`}
              >
                0{i + 1}
              </span>
              <div className="relative flex items-center gap-3">
                <span
                  className={`flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br ${m.gradient} text-white shadow-md`}
                >
                  <m.icon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-bold leading-tight">{m.title}</h3>
                  <p className={`text-sm ${m.dark ? 'text-emerald-100/60' : 'text-muted-foreground'}`}>
                    {m.tagline}
                  </p>
                </div>
              </div>
              <p className={`relative mt-4 text-sm leading-relaxed ${m.dark ? 'text-emerald-50/75' : 'text-muted-foreground'}`}>
                {m.desc}
              </p>
              <ul className="relative mt-4 space-y-2.5">
                {m.points.map(p => (
                  <li
                    key={p}
                    className={`flex items-start gap-2.5 text-sm ${m.dark ? 'text-emerald-50/85' : 'text-foreground/80'}`}
                  >
                    <CheckCircle2
                      className={`mt-0.5 h-4 w-4 shrink-0 ${m.dark ? 'text-lime-400' : 'text-amber-500'}`}
                    />
                    {p}
                  </li>
                ))}
              </ul>
              <div className="relative mt-5 flex flex-wrap gap-1.5">
                {m.chips.map(chip => (
                  <span
                    key={chip}
                    className={`rounded-full px-2.5 py-1 text-[10.5px] font-bold ${
                      m.dark
                        ? 'bg-white/10 text-emerald-100/80'
                        : 'bg-secondary text-secondary-foreground'
                    }`}
                  >
                    {chip}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="kako-radi" className="mx-auto max-w-5xl scroll-mt-24 px-4 pb-4 pt-14 sm:px-6" aria-label="Kako radi">
        <div className="max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
            Kako radi
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Od nule do spremnosti u tri poteza.
          </h2>
        </div>

        <div className="relative mt-6 grid gap-4 sm:grid-cols-3">
          <div
            aria-hidden
            className="absolute left-[16%] right-[16%] top-10 hidden border-t-2 border-dashed border-border sm:block"
          />
          {steps.map((s, i) => (
            <motion.div
              key={s.step}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.4, delay: i * 0.08 }}
              className="relative rounded-3xl border bg-card p-5 shadow-sm sm:p-6"
            >
              <div className="flex items-center justify-between">
                <span className="relative z-10 flex h-11 w-11 items-center justify-center rounded-2xl bg-secondary text-primary">
                  <s.icon className="h-5 w-5" />
                </span>
                <span className="font-heading text-sm font-extrabold text-muted-foreground/40">
                  {s.step}
                </span>
              </div>
              <h3 className="mt-3 font-bold">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-5xl scroll-mt-24 px-4 pb-4 pt-14 sm:px-6" aria-label="Česta pitanja">
        <div className="max-w-2xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-primary">
            Česta pitanja
          </p>
          <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
            Sve što trebaš znati prije početka.
          </h2>
        </div>

        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          {FAQ_ITEMS.map(item => (
            <details
              key={item.question}
              className="group rounded-2xl border bg-card p-4 shadow-sm open:border-primary/30 sm:p-5"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold">
                {item.question}
                <Plus className="h-4 w-4 shrink-0 text-primary transition-transform group-open:rotate-45" />
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.answer}</p>
            </details>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 pb-4 pt-14 sm:px-6" aria-label="Besplatni vodiči">
        <div className="rounded-[2rem] border bg-card p-5 shadow-sm sm:p-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-lg">
              <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-primary">Besplatni vodiči</p>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">
                Priprema počinje informacijom.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
              Struktura ispita, lokalni podaci za TK i plan pripreme — sve na jednom mjestu, bez prijave.
            </p>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {[
              {
                href: '/eksterna-matura',
                title: 'Eksterna matura',
                desc: 'Struktura ispita, predmeti i plan od 30 dana.',
              },
              {
                href: '/eksterna-matura-tk',
                title: 'Eksterna matura TK',
                desc: 'Škole, rezultati 2025/2026. i svih 13 općina.',
              },
              {
                href: '/sve-za-maturu',
                title: 'Sve za maturu',
                desc: 'Vodiči, predmeti i probni kviz na jednom mjestu.',
              },
            ].map(guide => (
              <Link
                key={guide.href}
                href={guide.href}
                className="group rounded-2xl border bg-background/60 p-4 transition-colors hover:border-primary/40 hover:bg-secondary/40"
              >
                <p className="text-sm font-bold">{guide.title}</p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{guide.desc}</p>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary">
                  Otvori vodič
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-4 py-16 sm:px-6">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-emerald-900 via-emerald-950 to-[#07150f] px-6 py-12 text-center text-white sm:rounded-[2.5rem] sm:px-12 sm:py-16">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="hero-grid absolute inset-0 opacity-60" />
            <div className="absolute -left-20 top-0 h-64 w-64 rounded-full bg-lime-400/15 blur-3xl" />
            <div className="absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-emerald-400/15 blur-3xl" />
          </div>
          <div className="relative">
            <span className="inline-flex items-center gap-2 rounded-full border border-lime-400/30 bg-lime-400/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-lime-300">
              <Sparkles className="h-3.5 w-3.5" /> Kreni danas
            </span>
            <h2 className="mx-auto mt-4 max-w-2xl text-balance font-heading text-3xl font-extrabold tracking-tight sm:text-5xl">
              Tvoja matura počinje{' '}
              <span className="bg-gradient-to-r from-lime-300 to-emerald-300 bg-clip-text text-transparent">
                sada.
              </span>
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-emerald-50/70 sm:text-base">
              1.581 pitanje, tri predmeta i dva moda rada — sve što ti treba da dođeš
              na ispit spreman/na.
            </p>
            <Button
              size="lg"
              onClick={onStart}
              className="mt-7 h-13 rounded-2xl bg-lime-400 px-8 text-base font-extrabold text-emerald-950 shadow-xl shadow-lime-400/20 transition-transform hover:scale-[1.02] hover:bg-lime-300"
            >
              {ctaLabel}
              <ArrowRight className="ml-1 h-5 w-5" />
            </Button>
            <p className="mt-4 text-[11px] font-medium text-emerald-100/50">
              24 sata probno · {PRICE_KM} KM do kraja školske godine · jedan uređaj
            </p>
          </div>
        </div>
      </section>
    </main>
  )
}
