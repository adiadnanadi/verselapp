import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Calculator, Languages, BookOpen } from 'lucide-react'
import { DemoQuiz } from '@/components/seo/demo-quiz'
import { JsonLd } from '@/components/seo/json-ld'
import { SeoShell } from '@/components/seo/seo-shell'
import {
  ArticleHeader,
  Breadcrumbs,
  Callout,
  CheckList,
  CtaBox,
  Faq,
  P,
  Section,
  SourceList,
  TextLink,
} from '@/components/seo/seo-blocks'
import { PRICE_KM } from '@/lib/pricing'
import { guideJsonLd, pageMetadata, type FaqItem } from '@/lib/seo'

const PATH = '/sve-za-maturu'
const PAGE_TITLE = 'Sve za maturu — vodiči, pitanja i plan pripreme'
const DESCRIPTION =
  'Sve za maturu na jednom mjestu: eksterna matura za osnovnu i srednju školu, predmeti, 30-dnevni plan pripreme i 1.581 pitanje za vježbu iz matematike, bosanskog i engleskog.'

export const metadata: Metadata = pageMetadata({
  title: `${PAGE_TITLE} | Kviz Matura`,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    'sve za maturu',
    'materijali za maturu',
    'priprema za maturu',
    'testovi za maturu',
    'pitanja za maturu',
    'eksterna matura',
    'završni ispit',
  ],
})

const FAQ: FaqItem[] = [
  {
    question: 'Koliko košta korištenje Kviz Matura?',
    answer:
      'Prvih 24 sata je probno i besplatno. Puni pristup je 5 KM do kraja školske godine. Plaća se putem AirCash-a, XBON-a ili uplatom na račun, a tačne podatke za uplatu dobijaš od admina.',
  },
  {
    question: 'Mogu li koristiti jedan nalog na više uređaja?',
    answer:
      'Ne. Jedan nalog je vezan za jedan uređaj u datom trenutku — novom prijavom na drugom uređaju prethodna sesija se odjavljuje. To je pravilo uvedeno da se spriječi dijeljenje naloga.',
  },
  {
    question: 'Koja pitanja se nalaze u aplikaciji?',
    answer:
      'Aplikacija sadrži 1.581 pitanje: 580 iz matematike, 451 iz bosanskog jezika i 550 iz engleskog. Pitanja su podijeljena na osnovnu (492) i srednju školu (1.089).',
  },
  {
    question: 'Da li je Kviz Matura zvanična stranica?',
    answer:
      'Ne, Kviz Matura je nezavisna pripremna platforma. Zvanične informacije o rokovima, pravilnicima i rezultatima provjeri na stranicama Pedagoškog zavoda TK i svoje škole.',
  },
  {
    question: 'Koliko vremena treba za pripremu?',
    answer:
      'Ako imaš 30 dana, dovoljno je 20–30 minuta dnevno uz jedan test sedmično na vrijeme. Ako imaš manje vremena, fokusiraj se na najslabiju oblast i radi kratke, redovne vježbe umjesto jednog dugog učenja.',
  },
  {
    question: 'Kako izgleda plaćanje i aktivacija pristupa?',
    answer:
      'Nakon uplate putem AirCash-a, XBON-a ili na račun, admin aktivira pristup na svom nalogu. Do tada možeš koristiti probni period od 24 sata.',
  },
]

const SUBJECTS = [
  {
    title: 'Matematika',
    count: '580 pitanja',
    description: 'Najslabija oblast prema rezultatima eksterne mature — zato joj daj najviše vremena.',
    icon: Calculator,
  },
  {
    title: 'Bosanski jezik',
    count: '451 pitanje',
    description: 'Književnost, gramatika i pravopis kroz pitanja sa objašnjenjima.',
    icon: BookOpen,
  },
  {
    title: 'Engleski jezik',
    count: '550 pitanja',
    description: 'Gramatika, vokabular i razumijevanje — korisno za prvi strani jezik.',
    icon: Languages,
  },
]

const PLAN = [
  { week: '1. sedmica', focus: 'Dijagnostika i osnove', daily: '20–30 pitanja + analiza grešaka' },
  { week: '2. sedmica', focus: 'Najslabija oblast', daily: '20–30 pitanja uz objašnjenja' },
  { week: '3. sedmica', focus: 'Mješoviti testovi na vrijeme', daily: '1 test + ispravka grešaka' },
  { week: '4. sedmica', focus: 'Ponavljanje i smirivanje tempa', daily: 'Lagani testovi i ponavljanje' },
]

export default function SveZaMaturuPage() {
  return (
    <>
      <JsonLd
        data={guideJsonLd({
          title: PAGE_TITLE,
          description: DESCRIPTION,
          path: PATH,
          breadcrumb: 'Sve za maturu',
          faq: FAQ,
        })}
      />
      <SeoShell>
        <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
          <Breadcrumbs current="Sve za maturu" />
          <ArticleHeader
            eyebrow="Hub za pripremu"
            title="Sve za maturu na jednom mjestu"
            intro={
              <>
                <p>
                  Bilo da polažeš eksternu maturu u osnovnoj ili srednjoj školi, priprema se svodi na
                  istu kombinaciju: znaš strukturu ispita, vježbaš pitanja i analiziraš greške. Na
                  ovoj stranici naći ćeš vodiče, predmete, plan od 30 dana i način da odmah počneš.
                </p>
                <p>
                  Ako tražiš detalje o ispitu, otvori{' '}
                  <TextLink href="/eksterna-matura">Eksterna matura — opšti vodič</TextLink>, a za
                  lokalne brojke i škole u kantonu{' '}
                  <TextLink href="/eksterna-matura-tk">Eksterna matura TK</TextLink>.
                </p>
              </>
            }
            chips={['Osnovna i srednja škola', 'Plan od 30 dana', '1.581 pitanje']}
          />

          <div className="mt-10 space-y-10">
            <Section title="Odaberi svoj ispit">
              <div className="grid gap-3 sm:grid-cols-2">
                <Link
                  href="/eksterna-matura"
                  className="group rounded-2xl border bg-card p-5 transition-colors hover:border-primary/40 hover:bg-secondary/30"
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">Srednja škola</p>
                  <p className="mt-2 font-heading text-lg font-extrabold">Gimnazija, tehnička i muzička</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Integralni test iz jezika i matematike, interni dio u tehničkim i muzičkim
                    školama i bodovanje na fakultetima.
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary">
                    Otvori vodič
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
                <Link
                  href="/eksterna-matura-tk"
                  className="group rounded-2xl border bg-card p-5 transition-colors hover:border-primary/40 hover:bg-secondary/30"
                >
                  <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-primary">Osnovna škola</p>
                  <p className="mt-2 font-heading text-lg font-extrabold">9. razred u TK</p>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Maternji jezik, prvi strani jezik i matematika, pretvaranje procenata u bodove i
                    rangiranje za upis u srednju školu.
                  </p>
                  <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary">
                    Otvori lokalni vodič
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </Link>
              </div>
            </Section>

            <Section title="Šta ti treba za pripremu">
              <CheckList
                items={[
                  'Katalog i struktura ispita — znaš tačno šta se traži i koliko je šta bodovano.',
                  'Plan pripreme od 30 dana — raspoređeno vrijeme po predmetima i sedmicama.',
                  'Baza pitanja za vježbu — matematika, bosanski i engleski u jednom mjestu.',
                  'Probni test na vrijeme — da uvježbaš tempo, ne samo znanje.',
                  'Analiza grešaka — kratka bilješka zašto si pogriješio i šta ponoviti.',
                ]}
              />
            </Section>

            <Section title="Predmeti u fokusu">
              <P>
                Eksterni ispit pokriva tri područja, a u aplikaciji za svako imaš pitanja sa
                objašnjenjima i mogućnost testiranja.
              </P>
              <div className="grid gap-3 sm:grid-cols-3">
                {SUBJECTS.map(subject => {
                  const Icon = subject.icon
                  return (
                    <Link
                      key={subject.title}
                      href="/#predmeti"
                      className="group rounded-2xl border bg-card p-4 transition-colors hover:border-primary/40 hover:bg-secondary/30"
                    >
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </span>
                      <p className="mt-3 text-sm font-extrabold">{subject.title}</p>
                      <p className="mt-0.5 text-[11px] font-bold uppercase tracking-wider text-primary">
                        {subject.count}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
                        {subject.description}
                      </p>
                      <span className="mt-3 inline-flex items-center gap-1 text-xs font-bold text-primary">
                        Vježbaj
                        <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                      </span>
                    </Link>
                  )
                })}
              </div>
              <P>
                Detaljniju podjelu pitanja po razredima i predmetima naći ćeš u aplikaciji nakon
                prijave. Pitanja za osnovnu i srednju školu su odvojena, pa vježbaš tačno svoj nivo.
              </P>
            </Section>

            <Section title="Plan pripreme od 30 dana">
              <P>
                Ako imaš mjesec dana, ovaj raspored pokriva sve što ti treba. Ako imaš više vremena,
                produži svaku sedmicu na dvije; ako imaš manje, zadrži fokus na najslabijoj oblasti i
                ne preskači testove na vrijeme.
              </P>
              <div className="overflow-x-auto rounded-2xl border">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="bg-secondary/60 text-[11px] uppercase tracking-wider text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3 font-bold">Sedmica</th>
                      <th className="px-4 py-3 font-bold">Fokus</th>
                      <th className="px-4 py-3 font-bold">Dnevno</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    {PLAN.map(row => (
                      <tr key={row.week}>
                        <td className="px-4 py-3 align-top font-semibold">{row.week}</td>
                        <td className="px-4 py-3 align-top text-muted-foreground">{row.focus}</td>
                        <td className="px-4 py-3 align-top text-muted-foreground">{row.daily}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <Callout>
                <p>
                  Najvažnije pravilo: bolje je vježbati 20 minuta svaki dan nego tri sata jednom
                  sedmično. Mozak pamti kroz ponavljanje u kratkim intervalima.
                </p>
              </Callout>
            </Section>

            <Section title="Kako iskoristiti Kviz Matura">
              <P>
                Kviz Matura ima <strong className="font-semibold text-foreground">1.581 pitanje</strong> za
                osnovnu i srednju školu: 580 iz matematike, 451 iz bosanskog i 550 iz engleskog.
                Pitanja su podijeljena na 492 za osnovnu i 1.089 za srednju školu.
              </P>
              <P>
                Prvih 24 sata je probno i besplatno. Puni pristup je {PRICE_KM} KM do kraja školske
                godine, a plaća se putem AirCash-a, XBON-a ili uplatom na račun. Jedan nalog koristiš
                na jednom uređaju — nova prijava na drugom uređaju odjavljuje prethodnu.
              </P>
              <P>
                U modu učenja dobijaš objašnjenje za svaki odgovor, a u modu testiranja radiš kao na
                pravom ispitu i na kraju vidiš rezultat i pregled grešaka. To je najbrži način da
                otkriješ šta ti još nije jasno.
              </P>
            </Section>

            <Section title="Zvanične informacije">
              <P>
                Kviz Matura je nezavisna platforma za pripremu. Rokove, pravilnike i konačne
                rezultate uvijek provjeri na zvaničnim stranicama Pedagoškog zavoda TK i u svojoj
                školi. Linkovi na zvanične izvore su na dnu stranice.
              </P>
            </Section>
          </div>

          <DemoQuiz />
          <Faq items={FAQ} />
          <CtaBox />
          <SourceList
            items={[
              {
                href: 'https://pztz.ba/',
                label: 'Pedagoški zavod Tuzlanskog kantona',
                note: 'pravilnici, rokovi i obavještenja',
              },
              {
                href: 'https://ematura.pztz.ba/',
                label: 'eMatura portal',
                note: 'portal za srednje škole',
              },
              {
                href: 'https://malamatura.pztz.ba/',
                label: 'Mala matura portal',
                note: 'portal za osnovne škole',
              },
              {
                href: '/eksterna-matura',
                label: 'Kviz Matura — vodič za eksternu maturu',
                note: 'struktura, predmeti i plan pripreme',
              },
            ]}
          />
        </article>
      </SeoShell>
    </>
  )
}
