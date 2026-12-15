// Invio email tramite l'API HTTP di Resend (nessuna libreria, nessuna risorsa Cloudflare).
// Configurazione (segreti, mai nel repository):  RESEND_API_KEY  e  MAIL_FROM (es. "Rock Plants <ordini@dominio.it>").
// Senza RESEND_API_KEY l'email NON viene inviata: in sviluppo (DEV_MAIL_ECHO=1) viene stampata nel log di wrangler.

export const escapeHtml = (s) =>
  String(s).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;')

/** @returns {Promise<'sent'|'skipped'|'failed'>} Non lancia mai: un'email non partita non deve far perdere l'ordine. */
export async function sendEmail(env, { to, subject, text, html, replyTo }) {
  if (!env.RESEND_API_KEY || !env.MAIL_FROM) {
    if (env.DEV_MAIL_ECHO === '1') console.log(`\n--- EMAIL (non inviata, modalità sviluppo) ---\nA: ${to}\nOggetto: ${subject}\n\n${text}\n---`)
    return 'skipped'
  }
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: env.MAIL_FROM, to: [to], subject, text, html, ...(replyTo ? { reply_to: replyTo } : {}) }),
    })
    if (!res.ok) {
      console.error('Invio email rifiutato', res.status, (await res.text()).slice(0, 300))
      return 'failed'
    }
    return 'sent'
  } catch (err) {
    console.error('Invio email fallito', err)
    return 'failed'
  }
}
