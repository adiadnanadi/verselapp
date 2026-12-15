import 'server-only'

// Slanje emailova preko Brevo API-ja (HTTPS — radi i na Vercel/Render serverless,
// za razliku od SMTP portova koje free hosting blokira).
// Env: BREVO_API_KEY (Brevo → Settings → SMTP & API → API Keys, počinje xkeysib-).
// Opciono: BREVO_SENDER_EMAIL / BREVO_SENDER_NAME (moraju biti potvrđeni u Brevo).

const SENDER = {
  name: process.env.BREVO_SENDER_NAME || 'Kviz Matura',
  email: process.env.BREVO_SENDER_EMAIL || 'naidaselmic2006@gmail.com',
}

// Javni URL aplikacije (linkovi u emailovima). Na Vercelu postavi APP_URL
// na https://<projekat>.vercel.app, inače link vodi na Render.
export const APP_URL = (process.env.APP_URL || 'https://maturatk.onrender.com').replace(/\/$/, '')

export function isEmailConfigured(): boolean {
  return Boolean(process.env.BREVO_API_KEY)
}

export async function sendVerificationEmail(to: string, name: string, token: string): Promise<boolean> {
  if (!isEmailConfigured()) return false
  const link = `${APP_URL}/api/auth/verify?token=${token}`
  return brevoSend({
    to,
    name,
    subject: 'Potvrdi svoj email — Kviz Matura',
    text: `Zdravo ${name},\n\nPotvrdi svoj email klikom na link:\n${link}\n\nLink vrijedi 24 sata.\nA nisi ti to tražio/la — ignoriši ovu poruku.`,
    html: `
      <div style="font-family:system-ui,sans-serif;max-width:480px;margin:0 auto;padding:28px 20px;color:#111">
        <h2 style="margin:0 0 8px">Potvrdi svoj email</h2>
        <p style="margin:0 0 20px;color:#444">Zdravo ${name}, klikni na dugme ispod da aktiviraš nalog na <b>Kviz Matura</b>.</p>
        <a href="${link}" style="display:inline-block;background:#059669;color:#fff;text-decoration:none;padding:12px 22px;border-radius:12px;font-weight:600">Potvrdi email</a>
        <p style="margin:20px 0 0;color:#888;font-size:13px">Ili kopiraj link:<br/><span style="word-break:break-all">${link}</span></p>
        <p style="margin:8px 0 0;color:#888;font-size:12px">Link vrijedi 24 sata. Ako nisi ti registrovao/la nalog — ignoriši.</p>
      </div>`,
  })
}

// Reset lozinke — isti kanal (Brevo API), link vodi na /reset-password
export async function sendPasswordResetEmail(to: string, name: string, token: string): Promise<boolean> {
  if (!isEmailConfigured()) return false
  const link = `${APP_URL}/reset-password?token=${token}`
  return brevoSend({
    to,
    name,
    subject: 'Resetuj lozinku — Kviz Matura',
    text: `Zdravo ${name},\n\nPostavili ste zahtjev za novu lozinku. Kliknite na link:\n${link}\n\nLink vrijedi 1 sat i može se iskoristiti samo jednom.\nA niste vi to tražili — ignorišite ovu poruku, ništa se nije promijenilo.`,
    html: `
      <div style="font-family:system-ui,sans-serif;max-width:480px;margin:0 auto;padding:28px 20px;color:#111">
        <h2 style="margin:0 0 8px">Resetuj lozinku</h2>
        <p style="margin:0 0 20px;color:#444">Zdravo ${name}, klikni na dugme ispod da postaviš novu lozinku na <b>Kviz Matura</b>.</p>
        <a href="${link}" style="display:inline-block;background:#059669;color:#fff;text-decoration:none;padding:12px 22px;border-radius:12px;font-weight:600">Postavi novu lozinku</a>
        <p style="margin:20px 0 0;color:#888;font-size:13px">Ili kopiraj link:<br/><span style="word-break:break-all">${link}</span></p>
        <p style="margin:8px 0 0;color:#888;font-size:12px">Link vrijedi 1 sat i jednokratan. Ako nisi ti to tražio/la — ignoriši, ništa se nije mijenjalo.</p>
      </div>`,
  })
}

type BrevoRecipient = { email: string; name?: string }

export type BrevoMessage = {
  to: BrevoRecipient[]
  subject: string
  htmlContent: string
  textContent: string
}

function brevoHeaders() {
  return {
    accept: 'application/json',
    'api-key': process.env.BREVO_API_KEY as string,
    'content-type': 'application/json',
  }
}

function brevoErrorMessage(body: string): string {
  try {
    const parsed = JSON.parse(body) as { message?: string; error?: string }
    return parsed.message || parsed.error || ''
  } catch {
    return body.slice(0, 200)
  }
}

async function brevoSend(opts: { to: string; name: string; subject: string; text: string; html: string }): Promise<boolean> {
  try {
    const res = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: brevoHeaders(),
      body: JSON.stringify({
        sender: SENDER,
        to: [{ email: opts.to, name: opts.name }],
        subject: opts.subject,
        textContent: opts.text,
        htmlContent: opts.html,
      }),
      signal: AbortSignal.timeout(15_000),
    })
    if (!res.ok) {
      const body = await res.text().catch(() => '')
      console.error('[mail] Brevo greška', res.status, body.slice(0, 300))
      return false
    }
    return true
  } catch (err) {
    console.error('[mail] slanje nije uspjelo:', err)
    return false
  }
}

/**
 * Masovno slanje preko Brevo "messageVersions" (do 1000 personalizovanih
 * poruka u jednom API pozivu). Svaka poruka ima svog primaoca i svoj HTML
 * (npr. lični link za odjavu). Pozivalac dijeli listu na manje batch-eve.
 */
export async function brevoSendBatch(
  messages: BrevoMessage[]
): Promise<{ ok: boolean; error?: string }> {
  if (!isEmailConfigured()) return { ok: false, error: 'BREVO_API_KEY nije podešen.' }
  if (messages.length === 0) return { ok: true }
  if (messages.length > 1000) return { ok: false, error: 'Najviše 1000 poruka po pozivu.' }

  const first = messages[0]
  try {
    const res = await fetch('https://api.brevo.com/v3/smtp/email', {
      method: 'POST',
      headers: brevoHeaders(),
      body: JSON.stringify({
        sender: SENDER,
        subject: first.subject,
        htmlContent: first.htmlContent,
        textContent: first.textContent,
        messageVersions: messages.map(m => ({
          to: m.to,
          subject: m.subject,
          htmlContent: m.htmlContent,
          textContent: m.textContent,
        })),
      }),
      signal: AbortSignal.timeout(45_000),
    })
    if (!res.ok) {
      const body = await res.text().catch(() => '')
      console.error('[mail] Brevo batch greška', res.status, body.slice(0, 500))
      return {
        ok: false,
        error: brevoErrorMessage(body) || `Brevo greška ${res.status}`,
      }
    }
    return { ok: true }
  } catch (err) {
    console.error('[mail] batch slanje nije uspjelo:', err)
    return { ok: false, error: err instanceof Error ? err.message : 'Nepoznata greška' }
  }
}
