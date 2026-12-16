import type { Metadata } from 'next'
import { DemoQuiz } from '@/components/seo/demo-quiz'
import { JsonLd } from '@/components/seo/json-ld'
import { SeoShell } from '@/components/seo/seo-shell'
import {
  ArticleHeader,
  Breadcrumbs,
  Callout,
  CtaBox,
  Faq,
  P,
  Section,
  SourceList,
  TextLink,
} from '@/components/seo/seo-blocks'
import { guideJsonLd, pageMetadata, type FaqItem } from '@/lib/seo'

const PATH = '/eksterna-matura-tk'
const PAGE_TITLE = 'Eksterna matura TK — škole, rezultati i priprema'
const DESCRIPTION =
  'Eksterna matura u Tuzlanskom kantonu: 30 srednjih škola, rezultati 2025/2026, osnovne škole, svih 13 općina i način pripreme. Zvanični linkovi i probni kviz.'

export const metadata: Metadata = pageMetadata({
  title: `${PAGE_TITLE} | Kviz Matura`,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    'eksterna matura TK',
    'eksterna matura Tuzlanski kanton',
    'matura Tuzla',
    'priprema za maturu Tuzla',
    'eksterna matura Živinice',
    'eksterna matura Gračanica',
    'mala matura TK',
  ],
})

const COMMUNITIES = [
  'Tuzla',
  'Banovići',
  'Čelić',
  'Doboj Istok',
  'Gračanica',
  'Gradačac',
  'Kalesija',
  'Kladanj',
  'Lukavac',
  'Sapna',
  'Srebrenik',
  'Teočak',
  'Živinice',
]

const FAQ: FaqItem[] = [
  {
    question: 'Da li se eksterna matura u TK razlikuje po općinama?',
    answer:
      'Pravila su jedinstvena za sve škole u kantonu — ispit se provodi po kriterijima Pedagoškog zavoda TK. Razlike mogu postojati u rasporedu i organizaciji u konkretnoj školi, pa provjeri obavještenja svoje škole.',
  },
  {
    question: 'Gdje se objavljuju rokovi i rezultati?',
    answer:
      'Zvanične informacije objavljuju Pedagoški zavod TK (pztz.ba), portali ematura.pztz.ba i malamatura.pztz.ba, kao i sama škola. Rokovi se mijenjaju iz godine u godinu.',
  },
  {
    question: 'Kako se boduje za upis u srednju školu?',
    answer:
      'Rezultati eksterne mature u osnovnoj školi izražavaju se u procentima i pretvaraju u bodove koji ulaze u rangiranje za upis. Tačan način bodovanja propisan je pravilnikom i objavljuje se uz rezultate.',
  },
  {
    question: 'Koliko je učenika iz TK pristupilo eksternoj maturi 2025/2026?',
    answer:
      'Prema zvaničnim izvještajima, eksternoj maturi u srednjim školama pristupilo je više od 2.200 učenika iz 30 srednjih škola, a u osnovnim školama više od 3.570 učenika u 35 osnovnih škola.',
  },
  {
    question: 'Mogu li se pripremati online ako sam iz manjeg mjesta?',
    answer:
      'Da. Kviz Matura radi u pregledniku na telefonu i računaru, pa nije važno iz koje si općine. Prvih 24 sata je probno, a jedan nalog koristi se na jednom uređaju.',
  },
  {
    question: 'Koji su najslabiji predmeti prema rezultatima?',
    answer:
      'Matematika je i 2025/2026. bila najslabija oblast i u osnovnim i u srednjim školama. Jezički predmeti imaju bolji prosjek, ali i tu se bodovi lako gube zbog nepažnje i nedovoljne vježbe.',
  },
]

export default function EksternaMaturaTkPage() {
  return (
    <>
      <JsonLd
        data={guideJsonLd({
          title: PAGE_TITLE,
          description: DESCRIPTION,
          path: PATH,
          breadcrumb: 'Eksterna matura TK',
          faq: FAQ,
        })}
      />
      <SeoShell>
        <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
          <Breadcrumbs current="Eksterna matura TK" />
          <ArticleHeader
            eyebrow="Lokalni vodič · Tuzlanski kanton"
            title="Eksterna matura u Tuzlanskom kantonu"
            intro={
              <>
                <p>
                  Tuzlanski kanton ima 13 općina i 30 srednjih škola, a eksternoj maturi svake godine
                  pristupi više hiljada učenika iz osnovnih i srednjih škola. Iako je ispit
                  jedinstven za cijeli kanton, dobro je znati lokalne brojke, rokove i zvanične
                  izvore na jednom mjestu.
                </p>
                <p>
                  Ovaj vodič okuplja podatke za školsku 2025/2026. godinu, objašnjava gdje se i kako
                  polaže ispit te daje konkretne korake za pripremu. Za opšti pregled strukture
                  ispita otvori <TextLink href="/eksterna-matura">vodič za eksternu maturu</TextLink>.
                </p>
              </>
            }
            chips={['13 općina', '30 srednjih škola', 'Rezultati 2025/2026.']}
          />

          <div className="mt-10 space-y-10">
            <Section title="Ko organizuje eksternu maturu u TK?">
              <P>
                Eksternu maturu u Tuzlanskom kantonu organizuju Pedagoški zavod TK i Ministarstvo
                obrazovanja i nauke TK. Ispit se polaže u školama na području kantona, a radovi se
                vrednuju po jedinstvenim kriterijima — zato se i zove <em>eksterna</em> matura.
              </P>
              <P>
                Pedagoški zavod priprema ispitne kataloge, organizuje obuku i objavljuje obavještenja
                i rezultate. Uz zvaničnu stranicu zavoda, za srednje škole postoji portal{' '}
                <strong className="font-semibold text-foreground">eMatura</strong>, a za osnovne{' '}
                <strong className="font-semibold text-foreground">Mala matura</strong>.
              </P>
              <Callout>
                <p>
                  Ako tražiš tačan datum ili raspored za svoju školu, najsigurnije je provjeriti
                  zvanične stranice Pedagoškog zavoda TK i obavještenja u školi. Društvene mreže mogu
                  prenijeti zastarjele informacije.
                </p>
              </Callout>
            </Section>

            <Section title="Srednje škole u TK: brojevi i struktura">
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { value: '30', label: 'srednjih škola u kantonu' },
                  { value: '2.200+', label: 'kandidata 2025/2026.' },
                  { value: '3,09', label: 'prosjek iz matematike' },
                ].map(stat => (
                  <div key={stat.label} className="rounded-2xl border bg-card p-4">
                    <p className="font-heading text-2xl font-extrabold tracking-tight">{stat.value}</p>
                    <p className="mt-1 text-xs font-semibold text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
              <P>
                U školskoj 2025/2026. godini eksternoj maturi u srednjim školama pristupilo je više od
                2.200 učenika iz 30 srednjih škola. Prosječan uspjeh bio je oko 3,9. Najbolji
                prosjek imao je engleski jezik (4,46), zatim bosanski/hrvatski/srpski (4,22), dok je
                matematika bila najslabija sa prosjekom 3,09.
              </P>
              <P>
                Ispit čini integralni test iz maternjeg jezika, prvog stranog jezika i matematike.
                Tehničke i muzičke škole imaju dodatni interni dio — maturski rad i ispit iz stručnog
                predmeta. Rezultate mature vrednuju fakulteti Univerziteta u Tuzli pri upisu, a tačan
                način bodovanja zavisi od fakulteta i programa.
              </P>
              <P>
                Detaljniju strukturu ispita, uključujući tabelu s dijelovima ispita, pogledaj u{' '}
                <TextLink href="/eksterna-matura">opštem vodiču za eksternu maturu</TextLink>.
              </P>
            </Section>

            <Section title="Osnovne škole u TK: 35 škola i 3.570+ učenika">
              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { value: '35', label: 'osnovnih škola domaćina' },
                  { value: '3.570+', label: 'učenika 2025/2026.' },
                  { value: '47,3%', label: 'prosjek iz matematike' },
                ].map(stat => (
                  <div key={stat.label} className="rounded-2xl border bg-card p-4">
                    <p className="font-heading text-2xl font-extrabold tracking-tight">{stat.value}</p>
                    <p className="mt-1 text-xs font-semibold text-muted-foreground">{stat.label}</p>
                  </div>
                ))}
              </div>
              <P>
                Eksterna matura za učenike 9. razreda 2025/2026. održana je u 35 osnovnih škola na
                području kantona, uz učešće 47 učenika iz drugih kantona. Prema podacima Pedagoškog
                zavoda TK, prosječna uspješnost bila je oko 65%, a iz matematike 47,3%. Oko 80%
                učenika ostvarilo je ključni nivo znanja iz matematike.
              </P>
              <P>
                Rezultati se izražavaju u procentima i pretvaraju u bodove koji se koriste pri
                rangiranju za upis u srednju školu. To znači da svaki bod može promijeniti redoslijed
                želja pri upisu — zato je vrijedno vježbati i jezik i matematiku.
              </P>
            </Section>

            <Section title="Sve općine Tuzlanskog kantona">
              <P>
                Učenici iz svih općina polažu ispit po istim pravilima. Bez obzira na to da li ideš u
                školu u Tuzli, Živinicama, Gračanici ili, na primjer, Kalesiji ili Sapni, priprema se
                može raditi online i po istom planu.
              </P>
              <div className="flex flex-wrap gap-2">
                {COMMUNITIES.map(name => (
                  <span
                    key={name}
                    className="rounded-full border bg-card px-3 py-1.5 text-xs font-semibold text-foreground"
                  >
                    {name}
                  </span>
                ))}
              </div>
              <P>
                Raspored ispita i organizacija u konkretnoj školi mogu se razlikovati, pa uz
                kantonalne informacije uvijek provjeri i obavještenje svoje škole.
              </P>
            </Section>

            <Section title="Šta rezultati govore o pripremi">
              <P>
                I u osnovnim i u srednjim školama matematika je najslabija oblast. To ne znači da su
                jezički predmeti laki — prosjek je bolji, ali se i tu bodovi gube na nepažnji,
                pravopisu i nerazumijevanju pitanja. Najbolji rezultat dolazi kada ravnomjerno
                vježbaš sva tri područja.
              </P>
              <P>
                Ako imaš samo nekoliko sedmica do ispita, fokusiraj se na najslabiju oblast i radi
                kratke testove na vrijeme. Ako imaš više vremena, prvo popuni rupe u osnovama, pa
                onda pređi na mješovite testove. U oba slučaja vrijedi isto pravilo: bolje 20 pitanja
                svaki dan nego 100 pitanja jednom sedmično.
              </P>
              <Callout>
                <p>
                  Ne moraš sve sam. Na Kviz Maturi možeš vježbati pitanja iz matematike, bosanskog i
                  engleskog, gledati objašnjenja i pratiti napredak — sve na jednom mjestu.
                </p>
              </Callout>
            </Section>

            <Section title="Gdje vježbati i kako dalje">
              <P>
                Za širi izbor vodiča, predmeta i plana pripreme otvori{' '}
                <TextLink href="/sve-za-maturu">Sve za maturu</TextLink>. Ako želiš razumjeti
                strukturu ispita i način bodovanja, pročitaj{' '}
                <TextLink href="/eksterna-matura">vodič za eksternu maturu</TextLink>.
              </P>
              <P>
                Kviz Matura sadrži 1.581 pitanje za osnovnu i srednju školu. Prvih 24 sata je
                probno, a puni pristup je 5 KM do kraja školske godine.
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
                href: 'https://pztz.ba/Page.aspx?id1=74',
                label: 'Eksterna matura — srednje škole (PZTZ)',
                note: 'opće informacije o ispitu',
              },
              {
                href: 'https://pztz.ba/Page.aspx?id1=43',
                label: 'Eksterna matura — osnovne škole (PZTZ)',
                note: 'opće informacije i podaci',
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
                href: 'https://www.vladatk.gov.ba/clanak/informacija-sa-2-redovne-sjednice-vlade-tuzlanskog-kantona-1',
                label: 'Vlada TK — informacija sa sjednice (decembar 2026)',
                note: 'rezultati eksterne mature 2025/2026',
              },
            ]}
          />
        </article>
      </SeoShell>
    </>
  )
}
