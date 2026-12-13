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
export const methodNotAllowed = () =>
  new Response(JSON.stringify({ error: { code: 'method_not_allowed', message: 'Metodo non consentito' } }), {
    status: 405,
    headers: { ...BASE_HEADERS, 'Content-Type': 'application/json; charset=utf-8', Allow: 'GET, HEAD' },
  })

export { BASE_HEADERS }
