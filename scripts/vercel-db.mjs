/**
 * Priprema baze pri deployu na Vercel:
 * - `prisma db push` kreira/ažurira tabele
 * - `tsx scripts/seed.ts` ubacuje pitanja samo ako je baza prazna (idempotentno)
 *
 * Za Neon: ako je DATABASE_URL pooled (pgbouncer), postavi DIRECT_URL na
 * "direct" connection string iz Neon dashboarda — schema operacije idu preko njega.
 */
import { spawnSync } from 'node:child_process'

const url = process.env.DIRECT_URL || process.env.DATABASE_URL
if (!url) {
  console.error(
    '\n[vercel-db] Nedostaje DATABASE_URL (ili DIRECT_URL) u Vercel Environment Variables.\n'
  )
  process.exit(1)
}

const env = { ...process.env, DATABASE_URL: url }
const npx = process.platform === 'win32' ? 'npx.cmd' : 'npx'

const steps = [
  ['prisma', ['db', 'push', '--skip-generate']],
  ['tsx', ['scripts/seed.ts']],
]

for (const [cmd, args] of steps) {
  const result = spawnSync(npx, [cmd, ...args], { stdio: 'inherit', env })
  if (result.status !== 0) process.exit(result.status ?? 1)
}
