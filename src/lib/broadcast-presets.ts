// Gotovi emailovi za admin panel — dugme "Generiši email" bira jednu od varijanti.
// Podržano formatiranje u poruci: "## Naslov", "- stavka liste", "**podebljano**".

export type BroadcastPreset = {
  id: string
  label: string
  subject: string
  message: string
}

export const BROADCAST_PRESETS: BroadcastPreset[] = [
  {
    id: 'poziv',
    label: 'Poziv na učenje',
    subject: 'Eksterna matura je pred vratima — spremi je uz Kviz Matura!',
    message: `## Tvoja eksterna matura, bez stresa

Zdravo!

Eksterna matura je pred vratima, a znamo koliko gradiva treba savladati. Zato smo napravili **Kviz Matura** — aplikaciju koja ti pomaže da lakše savladaš školsko gradivo i dođeš na ispit spreman/na.

- **1500+ pitanja** iz matematike, bosanskog i engleskog jezika
- **Mod učenja** sa detaljnim objašnjenjem svakog rješenja
- **Mod testa** koji izgleda kao pravi ispit
- **Statistika napretka** da tačno vidiš gdje da pojačaš gradivo

Uči tempom koji ti odgovara, vježbaj teme koje ti idu najteže i dođi na maturu siguran/na u sebe.

Ne ostavljaj pripremu za zadnji dan — počni večeras i već nakon prvog kviza osjetit ćeš razliku.

**Sretno na maturi!**`,
  },
  {
    id: 'kratko',
    label: 'Kratko i direktno',
    subject: 'Savladaj eksternu maturu lakše — uz Kviz Matura',
    message: `## Eksterna matura? Mi ti pomažemo!

Zdravo!

Bliži se eksterna matura, a najbolji način da smanjiš tremu je da redovno vježbaš.

Na **Kviz Matura** čeka te **1500+ pitanja** iz matematike, bosanskog i engleskog jezika, uz objašnjenja rješenja i testove koji izgledaju kao pravi ispit.

- Vježbaj po temama i nivoima težine
- Provjeri svoje znanje u modu testa
- Prati statistiku i svoj napredak

Uloži 15 minuta dnevno i školsko gradivo će ti sjesti mnogo lakše.

**Vidimo se na Kviz Matura!**`,
  },
  {
    id: 'pred-ispit',
    label: 'Pred ispit',
    subject: 'Još malo do eksterne mature — budi spreman/na!',
    message: `## Do eksterne mature je ostalo još malo

Zdravo!

Znamo da ti je priprema za eksternu maturu važna — i zato ne moraš prolaziti kroz nju sam/a.

**Kviz Matura** ti pomaže da lakše savladaš školsko gradivo:

- Pitanja iz **matematike, bosanskog i engleskog** jezika
- Jasna objašnjenja korak po korak
- Testovi kao na pravom ispitu
- Praćenje napretka po predmetima

Iskoristi svaki slobodan trenutak: riješi nekoliko pitanja, provjeri šta znaš i napravi korak bliže cilju.

**Ti to možeš — počni već danas!**`,
  },
]

export function pickBroadcastPreset(previousId?: string): BroadcastPreset {
  const pool =
    BROADCAST_PRESETS.length > 1
      ? BROADCAST_PRESETS.filter(p => p.id !== previousId)
      : BROADCAST_PRESETS
  return pool[Math.floor(Math.random() * pool.length)]
}
