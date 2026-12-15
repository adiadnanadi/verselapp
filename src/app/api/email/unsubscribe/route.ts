import { NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { verifyUnsubscribeToken } from '@/lib/broadcast'
import { APP_URL } from '@/lib/mailer'

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
}

function htmlPage(title: string, body: string, status = 200) {
  const html = `<!DOCTYPE html>
<html lang="bs">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<title>${title} — Kviz Matura</title>
<style>
  body{margin:0;min-height:100vh;display:flex;align-items:center;justify-content:center;background:#f3f6f4;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#111827;padding:20px;box-sizing:border-box}
  .card{max-width:420px;width:100%;background:#fff;border:1px solid #e5e7eb;border-radius:16px;padding:30px 26px;text-align:center;box-shadow:0 8px 30px rgba(0,0,0,.04)}
  .brand{display:inline-block;background:#059669;color:#fff;font-size:14px;font-weight:700;padding:8px 14px;border-radius:12px;margin-bottom:18px}
  h1{margin:0 0 10px;font-size:20px}
  p{margin:0 0 20px;color:#4b5563;font-size:14px;line-height:1.6}
  button{display:inline-block;background:#059669;color:#fff;border:0;border-radius:12px;padding:12px 22px;font-size:14px;font-weight:600;cursor:pointer}
  a{display:inline-block;color:#059669;text-decoration:none;font-weight:600;font-size:14px}
</style>
</head>
<body>
  <div class="card">
    <div class="brand">Kviz Matura</div>
    ${body}
  </div>
</body>
</html>`
  return new NextResponse(html, {
    status,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'no-store',
    },
  })
}

function invalidPage(status = 400) {
  return htmlPage(
    'Link nije važeći',
    `<h1>Link nije važeći</h1>
     <p>Link za odjavu je neispravan ili je nalog promijenjen.</p>
     <a href="${APP_URL}">Nazad na Kviz Matura</a>`,
    status
  )
}

export async function GET(req: Request) {
  const { searchParams } = new URL(req.url)
  const u = searchParams.get('u') || ''
  const t = searchParams.get('t') || ''
  if (!verifyUnsubscribeToken(u, t)) return invalidPage(400)

  return htmlPage(
    'Odjava od obavještenja',
    `<h1>Odjava od email obavještenja</h1>
     <p>Klikni na dugme ispod i više nećeš dobijati promotivne i obavještajne emailove sa Kviz Matura. Emailovi o nalogu (verifikacija, reset lozinke) i dalje rade.</p>
     <form method="POST" action="/api/email/unsubscribe">
       <input type="hidden" name="u" value="${escapeAttr(u)}" />
       <input type="hidden" name="t" value="${escapeAttr(t)}" />
       <button type="submit">Odjavi me</button>
     </form>`
  )
}

export async function POST(req: Request) {
  let u = ''
  let t = ''
  try {
    const contentType = req.headers.get('content-type') || ''
    if (contentType.includes('application/json')) {
      const body = (await req.json()) as { u?: string; t?: string }
      u = String(body.u || '')
      t = String(body.t || '')
    } else {
      const params = new URLSearchParams(await req.text())
      u = params.get('u') || ''
      t = params.get('t') || ''
    }
  } catch {
    return invalidPage(400)
  }

  if (!verifyUnsubscribeToken(u, t)) return invalidPage(400)

  const updated = await db.user
    .updateMany({
      where: { id: u },
      data: { marketingOptOutAt: new Date() },
    })
    .catch(() => ({ count: 0 }))
  if (updated.count === 0) return invalidPage(404)

  return htmlPage(
    'Odjavljeni ste',
    `<h1>Odjavljeni ste</h1>
     <p>Više nećeš dobijati promotivne i obavještajne emailove sa Kviz Matura.</p>
     <a href="${APP_URL}">Nazad na Kviz Matura</a>`
  )
}
