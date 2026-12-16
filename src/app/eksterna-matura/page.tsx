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
  Steps,
  TextLink,
} from '@/components/seo/seo-blocks'
import { guideJsonLd, pageMetadata, type FaqItem } from '@/lib/seo'

const PATH = '/eksterna-matura'
const PAGE_TITLE = 'Eksterna matura — struktura, predmeti i priprema'
const DESCRIPTION =
  'Vodič kroz eksternu maturu u Tuzlanskom kantonu: predmeti, struktura ispita, rezultati 2025/2026. i plan pripreme. Vježbaj pitanja iz matematike, bosanskog i engleskog.'

export const metadata: Metadata = pageMetadata({
  title: `${PAGE_TITLE} | Kviz Matura`,
  description: DESCRIPTION,
  path: PATH,
  keywords: [
    'eksterna matura',
    'eksterna matura TK',
    'priprema za eksternu maturu',
    'eksterna matura pitanja',
    'matura Tuzla',
    'završni ispit',
  ],
})

const FAQ: FaqItem[] = [
  {
    question: 'Da li je eksterna matura obavezna u Tuzlanskom kantonu?',
    answer:
      'Eksterna matura provodi se za učenike završnih razreda osnovnih škola i za srednje škole obuhvaćene pravilnikom. Tačan obuhvat i obaveze provjeri u aktuelnom pravilniku i objavama Pedagoškog zavoda TK.',
  },
  {
    question: 'Koji predmeti se polažu na eksternoj maturi?',
    answer:
      'U osnovnim školama polažu se maternji jezik, prvi strani jezik i matematika. U srednjim školama eksterni integralni test obuhvata bosanski/hrvatski/srpski jezik i književnost, prvi strani jezik i matematiku, uz interni dio u tehničkim i muzičkim školama.',
  },
  {
    question: 'Koliko traje ispit?',
    answer:
      'Trajanje i tačan raspored objavljuju se u ispitnom katalogu i pravilniku za tekuću školsku godinu. Nemoj se oslanjati na informacije od prije nekoliko godina — provjeri aktuelni dokument.',
  },
  {
    question: 'Kako se koriste rezultati eksterne mature?',
    answer:
      'U osnovnoj školi rezultati se koriste pri rangiranju za upis u srednju školu. U srednjoj školi rezultate mature vrednuju fakulteti Univerziteta u Tuzli pri upisu, a tačan način bodovanja zavisi od fakulteta i programa.',
  },
  {
    question: 'Koliko košta priprema na Kviz Maturi?',
    answer:
      'Prvih 24 sata je probno i besplatno. Puni pristup košta 5 KM do kraja školske godine, a plaća se putem AirCash-a, XBON-a ili uplatom na račun. Jedan nalog koristi se na jednom uređaju.',
  },
  {
    question: 'Kako da počnem pripremu ako imam malo vremena?',
    answer:
      'Fokusiraj se na najslabiju oblast, radi 20–30 pitanja dnevno i barem jednom sedmično test na vrijeme. Kviz Matura ima mod učenja sa objašnjenjima i mod testiranja, pa možeš odmah mjeriti napredak.',
  },
]

export default function EksternaMaturaPage() {
  return (
    <>
      <JsonLd
        data={guideJsonLd({
          title: PAGE_TITLE,
          description: DESCRIPTION,
          path: PATH,
          breadcrumb: 'Eksterna matura',
          faq: FAQ,
        })}
      />
      <SeoShell>
        <article className="mx-auto max-w-3xl px-4 py-8 sm:px-6 sm:py-10">
          <Breadcrumbs current="Eksterna matura" />
          <ArticleHeader
            eyebrow="Vodič za učenike i roditelje"
            title="Eksterna matura: sve što trebaš znati prije ispita"
            intro={
              <>
                <p>
                  Eksterna matura je završni ispit koji učenici u Tuzlanskom kantonu polažu pred kraj
                  osnovne, odnosno srednje škole. Ispit se radi po jedinstvenim kriterijima, a
                  rezultati se koriste za rangiranje, upis i bodovanje — zato je važno znati šta se
                  tačno traži i kako se pripremiti na vrijeme.
                </p>
                <p>
                  Na ovoj stranici naći ćeš strukturu ispita za osnovne i srednje škole, najvažnije
                  rezultate iz školske 2025/2026. godine, plan pripreme i probni kviz od 5 pitanja.
                  Za lokalne informacije o školama i općinama otvori{' '}
                  <TextLink href="/eksterna-matura-tk">vodič za Tuzlanski kanton</TextLink>.
                </p>
              </>
            }
            chips={['Osnovna i srednja škola', 'Tuzlanski kanton', 'Probni kviz']}
          />

          <div className="mt-10 space-y-10">
            <Section title="Šta je eksterna matura?">
              <P>
                Eksterna matura je standardizovani ispit koji se polaže na kraju obrazovanja. Naziv
                „eksterna“ znači da se znanje provjerava jedinstvenim testovima i kriterijima
                vrednovanja. U Tuzlanskom kantonu provodi se u osnovnim školama (za učenike 9.
                razreda) i u srednjim školama — gimnazijama, tehničkim i muzičkim školama — u
                organizaciji Pedagoškog zavoda TK i Ministarstva obrazovanja i nauke TK.
              </P>
              <P>
                Rezultati nisu samo formalnost: u osnovnoj školi koriste se pri rangiranju za upis u
                srednju školu, a u srednjoj školi ih fakulteti Univerziteta u Tuzli vrednuju pri
                upisu. Zato svaki bod na probnom testu ima smisla.
              </P>
              <Callout>
                <p>
                  Rokovi, katalozi i pravilnici mijenjaju se iz godine u godinu. Uvijek provjeri
                  aktuelne dokumente na zvaničnim stranicama Pedagoškog zavoda TK — linkovi su na
                  dnu stranice.
                </p>
              </Callout>
            </Section>

            <Section title="Eksterna matura u srednjim školama TK">
              <P>
                U srednjim školama eksterni dio ispita je <strong className="font-semibold text-foreground">integralni test</strong>{' '}
                koji obuhvata tri područja: maternji jezik i književnost, prvi strani jezik i
                matematiku. Tehničke i muzičke škole uz to imaju i interni dio.
              </P>
              <div className="overflow-x-auto rounded-2xl border">
                <table className="w-full border-collapse text-left text-sm">
                  <thead className="bg-secondary/60 text-[11px] uppercase tracking-wider text-muted-foreground">
                    <tr>
                      <th className="px-4 py-3 font-bold">Dio</th>
                      <th className="px-4 py-3 font-bold">Šta obuhvata</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y">
                    <tr>
                      <td className="px-4 py-3 align-top font-semibold">Eksterni integralni test</td>
                      <td className="px-4 py-3 align-top leading-relaxed text-muted-foreground">
                        Bosanski/hrvatski/srpski jezik i književnost, prvi strani jezik (najčešće
                        engleski) i matematika
                      </td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3 align-top font-semibold">Interni dio</td>
                      <td className="px-4 py-3 align-top leading-relaxed text-muted-foreground">
                        Kod tehničkih i muzičkih škola: maturski rad i ispit iz stručnog predmeta
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <P>
                Prema izvještaju sa sjednice Vlade TK iz decembra 2026. godine, eksternoj maturi u
                srednjim školama u školskoj 2025/2026. pristupilo je više od 2.200 učenika iz 30
                srednjih škola. Prosječan uspjeh bio je oko 3,9. Engleski je imao najbolji prosjek
                (4,46), bosanski/hrvatski/srpski 4,22, dok je matematika bila najslabija sa prosjekom
                3,09.
              </P>
              <P>
                To nije razlog za paniku — već jasan znak gdje treba uložiti najviše vježbe. Ako
                matematički zadaci prave najveći problem, počni od osnova i radi ih u kratkim,
                redovnim serijama umjesto jednog dugog učenja pred ispit.
              </P>
              <Callout tone="warn">
                <p>
                  Broj predmeta i način bodovanja mogu se razlikovati po školi i programu. Provjeri
                  pravilnik i informacije svoje škole prije nego napraviš plan pripreme.
                </p>
              </Callout>
            </Section>

            <Section title="Eksterna matura u osnovnim školama TK">
              <P>
                U osnovnim školama eksterna matura polaže se na kraju 9. razreda. Obuhvata tri
                obrazovna područja: maternji jezik (bosanski/hrvatski/srpski) i književnost, prvi
                strani jezik i matematiku. Rezultati se izražavaju u procentima i pretvaraju u bodove
                koji se koriste pri upisu u srednju školu.
              </P>
              <P>
                U školskoj 2025/2026. eksternoj maturi pristupilo je više od 3.570 učenika.
                Prosječna uspješnost bila je oko 65%, a matematika je ponovo bila najslabija oblast
                sa prosjekom 47,3%. Oko 80% učenika postiglo je ključni nivo znanja iz matematike.
              </P>
              <P>
                Ako si u 9. razredu, fokus na matematiku i jezik ne znači da trebaš učiti napamet —
                najviše pomaže redovna vježba pitanja, provjera tačnih odgovora i analiza grešaka.
                Detaljnije o lokalnim rezultatima i općinama pročitaj u{' '}
                <TextLink href="/eksterna-matura-tk">vodiču za Tuzlanski kanton</TextLink>.
              </P>
            </Section>

            <Section title="Kako se pripremiti: plan od 30 dana">
              <P>
                Priprema ne mora biti komplikovana, ali mora biti redovna. Ovaj plan možeš skalirati
                na duži period ako imaš više vremena — najvažnije je da svaki dan postoji jasan cilj.
              </P>
              <Steps
                items={[
                  {
                    title: 'Upoznaj strukturu ispita',
                    text:
                      'Skini katalog i provjeri koji predmeti i koje oblasti dolaze. Zapiši oblast u kojoj se trenutno najslabije snalaziš.',
                  },
                  {
                    title: 'Napravi dijagnostiku',
                    text:
                      'Riješi jedan probni test bez pripreme. Ne gledaj samo broj bodova — zabilježi vrste grešaka: preskočen korak, nepažnja, nerazumijevanje formule ili nedostatak vremena.',
                  },
                  {
                    title: 'Vježbaj ciljano',
                    text:
                      'Radi 20–30 pitanja dnevno iz najslabijih oblasti, uz objašnjenja. Kad razumiješ grešku, odmah riješi još nekoliko sličnih pitanja.',
                  },
                  {
                    title: 'Dodaj vremenski pritisak',
                    text:
                      'Od druge sedmice radi mješovite testove na vrijeme. Cilj je da mirno pročitaš pitanje, prepoznaš šta se traži i raspodijeliš minutažu.',
                  },
                  {
                    title: 'Ponovi i analiziraj',
                    text:
                      'Zadnja sedmica: ponavljanje najčešćih grešaka, lagani testovi i dovoljno sna. Ne uči nove stvari noć prije ispita.',
                  },
                ]}
              />
              <P>
                Rezultati pokazuju da matematika pravi najveću razliku. Ne preskači je čak i ako ti
                je jezik jača strana — upravo tu se često dobija ili gubi najviše bodova.
              </P>
            </Section>

            <Section title="Najčešće greške pri pripremi">
              <P>
                Najčešće greške su: učenje napamet bez rješavanja pitanja, preskakanje matematike,
                rad bez tajmera, odgađanje početka i to što se greške samo pogledaju, a ne analiziraju.
                Ako izbjegneš ovih pet stvari, već si ispred većine.
              </P>
              <P>
                Umjesto da svaki dan počinješ od početka, napravi kratku listu slabih oblasti i
                precrtavaj ih kako ih savladavaš. To ti daje osjećaj napretka i sprečava da stalno
                ponavljaš ono što već znaš.
              </P>
            </Section>

            <Section title="Gdje vježbati i šta dalje">
              <P>
                Kviz Matura sadrži <strong className="font-semibold text-foreground">1.581 pitanje</strong> iz
                matematike, bosanskog i engleskog jezika za osnovnu i srednju školu. Možeš birati
                mod učenja sa objašnjenjima, mod testiranja na vrijeme i pregled vlastitog napretka.
              </P>
              <P>
                Ako želiš širi pregled materijala i predmeta, otvori stranicu{' '}
                <TextLink href="/sve-za-maturu">Sve za maturu</TextLink>. Za škole, općine i
                zvanične izvore u kantonu otvori{' '}
                <TextLink href="/eksterna-matura-tk">Eksterna matura TK</TextLink>.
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
