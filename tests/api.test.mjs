// Test di integrazione delle API contro il Worker in esecuzione (npm run dev:api oppure npm start).
// Uso: npm run test:api   (BASE_URL opzionale, default http://localhost:8787)
import test from 'node:test'
import assert from 'node:assert/strict'

const BASE = process.env.BASE_URL ?? 'http://localhost:8787'
const get = (path, init) => fetch(`${BASE}${path}`, init)

test('GET /api/categories restituisce le categorie attive in ordine', async () => {
  const res = await get('/api/categories')
  assert.equal(res.status, 200)
  assert.match(res.headers.get('content-type'), /application\/json/)
  const { categories } = await res.json()
  assert.ok(categories.length >= 1)
  for (const c of categories) {
    for (const k of ['slug', 'name', 'shortName', 'description', 'varietyCount']) assert.ok(k in c, `manca ${k}`)
    assert.ok(Number.isInteger(c.varietyCount))
  }
})

test('GET /api/products restituisce prodotti con prezzi interi in centesimi', async () => {
  const res = await get('/api/products')
  assert.equal(res.status, 200)
  const { products } = await res.json()
  assert.ok(products.length >= 1)
  for (const p of products) {
    assert.ok(Number.isInteger(p.id) && p.slug && p.name, 'campi base')
    assert.ok(Number.isInteger(p.priceCents) && p.priceCents >= 0, `prezzo non valido per ${p.slug}`)
    assert.equal(typeof p.available, 'boolean')
    assert.equal(typeof p.featured, 'boolean')
  }
  const slugs = products.map((p) => p.slug)
  assert.equal(new Set(slugs).size, slugs.length, 'slug duplicati')
})

test('le foto dei prodotti sono servite da R2 con cache permanente', async () => {
  const { products } = await (await get('/api/products')).json()
  const withImage = products.find((p) => p.image)
  assert.ok(withImage, 'nessun prodotto con foto')
  const res = await get(withImage.image)
  assert.equal(res.status, 200)
  assert.equal(res.headers.get('content-type'), 'image/jpeg')
  assert.match(res.headers.get('cache-control'), /immutable/)
  const etag = res.headers.get('etag')
  assert.ok(etag)
  const bytes = new Uint8Array(await res.arrayBuffer())
  assert.deepEqual([...bytes.slice(0, 2)], [0xff, 0xd8], 'non è un JPEG')
  const again = await get(withImage.image, { headers: { 'If-None-Match': etag } })
  assert.equal(again.status, 304)
})

test('percorsi non validi o inesistenti rispondono 404', async () => {
  for (const path of ['/api/inesistente', '/img/non-esiste.jpg', '/img/%2e%2e%2fsecret', '/img/..%2fwrangler.jsonc', '/img/%E0%A4%A', '/img/a//b.jpg']) {
    const res = await get(path)
    assert.equal(res.status, 404, `${path} → ${res.status}`)
  }
})

test('la traversata di percorso non espone file del progetto', async () => {
  // il client normalizza "/img/../x" in "/x": deve comunque servire solo la SPA, mai il file reale
  const res = await get('/img/../wrangler.jsonc')
  const body = await res.text()
  assert.ok(!body.includes('rockplants-images') && !body.includes('database_id'), 'file di configurazione esposto')
})

test('i metodi di scrittura sono rifiutati (405)', async () => {
  for (const path of ['/api/products', '/api/categories']) {
    const res = await get(path, { method: 'POST', body: '{}' })
    assert.equal(res.status, 405, path)
  }
})
