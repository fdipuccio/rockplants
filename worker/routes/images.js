import { BASE_HEADERS, notFound } from '../lib/http.js'

// Chiavi ammesse: lettere, numeri, - _ . e / come separatore; niente ".." né "//".
const KEY_RE = /^[A-Za-z0-9_\-.]+(?:\/[A-Za-z0-9_\-.]+)*$/

export async function serveImage(request, env, key) {
  if (!key || key.includes('..') || !KEY_RE.test(key)) return notFound()

  const object = await env.IMAGES.get(key)
  if (!object) return notFound()

  const headers = new Headers(BASE_HEADERS)
  object.writeHttpMetadata(headers)
  headers.set('ETag', object.httpEtag)
  // Le chiavi contengono l'hash del contenuto: una foto sostituita ha una chiave nuova, quindi la cache può essere permanente.
  headers.set('Cache-Control', 'public, max-age=31536000, immutable')

  if (request.headers.get('If-None-Match') === object.httpEtag) {
    return new Response(null, { status: 304, headers })
  }
  return new Response(request.method === 'HEAD' ? null : object.body, { headers })
}
