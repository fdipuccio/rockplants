/** GET JSON dall'API del sito. Lancia un errore se la risposta non è 2xx. */
export async function getJson(path, { signal } = {}) {
  const res = await fetch(path, { signal, headers: { Accept: 'application/json' } })
  if (!res.ok) throw new Error(`Richiesta fallita (${res.status}) per ${path}`)
  return res.json()
}

export const fetchProducts = (opts) => getJson('/api/products', opts).then((d) => d.products)
export const fetchCategories = (opts) => getJson('/api/categories', opts).then((d) => d.categories)

/** POST JSON. Su errore lancia un Error con `.status`, `.code` e `.body` (il JSON della risposta, se c'è). */
export async function sendJson(path, body, { method = 'POST', signal } = {}) {
  const res = await fetch(path, { method, signal, headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify(body) })
  const data = await res.json().catch(() => null)
  if (!res.ok) {
    const err = new Error(data?.error?.message || `Richiesta fallita (${res.status})`)
    err.status = res.status
    err.code = data?.error?.code
    err.body = data
    throw err
  }
  return data
}

export const createOrder = (order) => sendJson('/api/orders', order)
