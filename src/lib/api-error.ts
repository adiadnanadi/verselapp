import { NextResponse } from 'next/server'

/**
 * Pretvara grešku iz baze/Prisma-e u JSON odgovor sa razumljivom porukom
 * i upisuje punu grešku u log servera (Vercel → Deployments → Logs).
 *
 * Bez ovoga svaki problem sa bazom završi kao goli 500 bez teksta,
 * pa se ne vidi šta je stvarno puklo.
 */
const HINTS: Array<[RegExp, string]> = [
  [
    /Environment variable not found|DATABASE_URL/i,
    'Baza nije povezana: na hostingu nedostaje DATABASE_URL (Postgres connection string).',
  ],
  [
    /Can't reach database server|P1001|P1002/i,
    'Baza nije dostupna — ne može se spojiti. Provjeri DATABASE_URL (sslmode=require) i da li je baza aktivna.',
  ],
  [/Authentication failed|P1000|password authentication/i, 'Pogrešni podaci za bazu u DATABASE_URL.'],
  [
    /does not exist in the current database|P2021|relation .* does not exist/i,
    'Tabela ne postoji u bazi — pokreni "npx prisma db push" nad produkcijskom bazom.',
  ],
  [
    /Query Engine|binaryTargets|rhel-openssl|P6009|could not locate/i,
    'Prisma nije pripremljena za ovaj server — build mora pokrenuti "prisma generate".',
  ],
]

export function apiError(err: unknown, context: string) {
  console.error(`[api:${context}]`, err)
  const text = err instanceof Error ? `${err.message}\n${err.stack ?? ''}` : String(err)
  const hint = HINTS.find(([re]) => re.test(text))?.[1]
  return NextResponse.json(
    { error: hint ?? 'Greška na serveru. Pokušaj ponovo za koji trenutak.' },
    { status: 503 }
  )
}
