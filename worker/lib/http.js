// Utilità HTTP condivise dalle rotte del Worker.

const BASE_HEADERS = {
  'X-Content-Type-Options': 'nosniff',
}

export function json(data, { status = 200, cacheSeconds = 0 } = {}) {
  const headers = {
    ...BASE_HEADERS,
    'Content-Type': 'application/json; charset=utf-8',
    'Cache-Control': cacheSeconds > 0 ? `public, max-age=${cacheSeconds}` : 'no-store',
  }
  return new Response(JSON.stringify(data), { status, headers })
}

export function errorResponse(status, code, message) {
  return json({ error: { code, message } }, { status })
}

export const notFound = () => errorResponse(404, 'not_found', 'Risorsa non trovata')
export const methodNotAllowed = (allow = 'GET, HEAD') =>
  new Response(JSON.stringify({ error: { code: 'method_not_allowed', message: 'Metodo non consentito' } }), {
    status: 405,
    headers: { ...BASE_HEADERS, 'Content-Type': 'application/json; charset=utf-8', Allow: allow },
  })

/** Legge il corpo JSON (max 32 KB). Restituisce null se non è JSON valido, troppo grande o di tipo sbagliato. */
export async function readJson(request) {
  if (!(request.headers.get('Content-Type') || '').toLowerCase().startsWith('application/json')) return null
  try {
    const text = await request.text()
    if (text.length > 32 * 1024) return null
    const data = JSON.parse(text)
    return data && typeof data === 'object' && !Array.isArray(data) ? data : null
  } catch {
    return null
  }
}

/**
 * Difesa CSRF per le richieste che modificano dati: il cookie è SameSite=Lax e il corpo deve essere JSON;
 * in più, se il browser invia Origin, deve coincidere con il sito (SITE_URL o host della richiesta).
 */
export function sameOrigin(request, env) {
  const origin = request.headers.get('Origin')
  if (!origin) return true
  const allowed = new Set([new URL(request.url).origin])
  const host = request.headers.get('Host')
  if (host) allowed.add(`${new URL(request.url).protocol}//${host}`)
  if (env.SITE_URL) allowed.add(new URL(env.SITE_URL).origin)
  return allowed.has(origin)
}

export function parseCookies(request) {
  const out = {}
  for (const part of (request.headers.get('Cookie') || '').split(';')) {
    const i = part.indexOf('=')
    if (i > 0) out[part.slice(0, i).trim()] = part.slice(i + 1).trim()
  }
  return out
}

export { BASE_HEADERS }
