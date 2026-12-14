import { json, errorResponse, readJson, sameOrigin, parseCookies } from '../lib/http.js'
import { randomToken, sha256Hex } from '../lib/crypto.js'
import { company, ownerEmail, siteUrl } from '../lib/config.js'
import { sendEmail } from '../lib/email.js'
import { magicLinkEmail } from '../lib/templates.js'

const LINK_MINUTES = 15
const SESSION_DAYS = 7
const MAX_LINKS_PER_HOUR = 5
const COOKIE = 'rp_session'

const sessionCookie = (value, maxAge, secure) =>
  `${COOKIE}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure ? '; Secure' : ''}`

/** POST /api/auth/request {email} — risposta sempre uguale: non rivela se l'indirizzo è quello del titolare. */
export async function requestLink(request, env, ctx) {
  if (!sameOrigin(request, env)) return errorResponse(403, 'forbidden', 'Origine non consentita')
  const body = await readJson(request)
  const email = typeof body?.email === 'string' ? body.email.trim().toLowerCase() : ''
  if (!email || email.length > 200) return errorResponse(400, 'invalid_request', 'Inserisci un indirizzo email')

  const generic = () => json({ ok: true, message: 'Se l’indirizzo è abilitato, riceverai un link di accesso.' })
  if (email !== ownerEmail(env)) return generic()

  const { results } = await env.DB.prepare(`SELECT COUNT(*) AS n FROM auth_tokens WHERE email = ? AND created_at > datetime('now', '-1 hour')`).bind(email).all()
  if (results[0].n >= MAX_LINKS_PER_HOUR) return generic()

  const token = randomToken()
  await env.DB.batch([
    env.DB.prepare(`DELETE FROM auth_tokens WHERE expires_at < datetime('now', '-1 day')`),
    env.DB.prepare(`INSERT INTO auth_tokens (token_hash, email, expires_at) VALUES (?, ?, datetime('now', '+${LINK_MINUTES} minutes'))`).bind(await sha256Hex(token), email),
  ])
  const link = `${siteUrl(env, request)}/admin/login?token=${token}`
  ctx.waitUntil(sendEmail(env, { to: email, ...magicLinkEmail(link, company) }))
  // Solo in sviluppo (DEV_MAIL_ECHO=1, mai impostato in produzione): il link è nella risposta per poterlo provare senza posta.
  if (env.DEV_MAIL_ECHO === '1') return json({ ok: true, message: 'Modalità sviluppo: link incluso.', devLink: link })
  return generic()
}

/** POST /api/auth/verify {token} — consuma il token (monouso) e apre la sessione. POST, non GET: gli antivirus delle email aprono i link. */
export async function verifyLink(request, env) {
  if (!sameOrigin(request, env)) return errorResponse(403, 'forbidden', 'Origine non consentita')
  const body = await readJson(request)
  const token = typeof body?.token === 'string' ? body.token : ''
  if (token.length < 20 || token.length > 100) return errorResponse(400, 'invalid_token', 'Link non valido o scaduto')

  const hash = await sha256Hex(token)
  // Aggiornamento atomico: solo il primo che lo usa lo consuma.
  const used = await env.DB.prepare(
    `UPDATE auth_tokens SET used_at = datetime('now') WHERE token_hash = ? AND used_at IS NULL AND expires_at > datetime('now') RETURNING email`,
  ).bind(hash).first()
  if (!used) return errorResponse(400, 'invalid_token', 'Link non valido o scaduto')

  const session = randomToken()
  await env.DB.prepare(`INSERT INTO sessions (token_hash, email, expires_at) VALUES (?, ?, datetime('now', '+${SESSION_DAYS} days'))`).bind(await sha256Hex(session), used.email).run()
  const secure = new URL(request.url).protocol === 'https:'
  const res = json({ ok: true, email: used.email })
  res.headers.append('Set-Cookie', sessionCookie(session, SESSION_DAYS * 86400, secure))
  return res
}

/** Restituisce l'email del titolare se la richiesta ha una sessione valida, altrimenti null. */
export async function currentOwner(request, env) {
  const value = parseCookies(request)[COOKIE]
  if (!value) return null
  const row = await env.DB.prepare(`SELECT email FROM sessions WHERE token_hash = ? AND expires_at > datetime('now')`).bind(await sha256Hex(value)).first()
  // Se l'indirizzo del titolare è cambiato, le vecchie sessioni non valgono più.
  return row && row.email === ownerEmail(env) ? row.email : null
}

export async function me(request, env) {
  const email = await currentOwner(request, env)
  return email ? json({ email }) : errorResponse(401, 'unauthorized', 'Accesso richiesto')
}

export async function logout(request, env) {
  if (!sameOrigin(request, env)) return errorResponse(403, 'forbidden', 'Origine non consentita')
  const value = parseCookies(request)[COOKIE]
  if (value) await env.DB.prepare(`DELETE FROM sessions WHERE token_hash = ?`).bind(await sha256Hex(value)).run()
  const res = json({ ok: true })
  res.headers.append('Set-Cookie', sessionCookie('', 0, new URL(request.url).protocol === 'https:'))
  return res
}


