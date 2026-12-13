/** GET JSON dall'API del sito. Lancia un errore se la risposta non è 2xx. */
export async function getJson(path, { signal } = {}) {
  const res = await fetch(path, { signal, headers: { Accept: 'application/json' } })
  if (!res.ok) throw new Error(`Richiesta fallita (${res.status}) per ${path}`)
  return res.json()
}

export const fetchProducts = (opts) => getJson('/api/products', opts).then((d) => d.products)
export const fetchCategories = (opts) => getJson('/api/categories', opts).then((d) => d.categories)
