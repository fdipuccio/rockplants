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

test('i metodi di scrittura sul catalogo sono rifiutati (405)', async () => {
  for (const path of ['/api/products', '/api/categories']) {
    const res = await get(path, { method: 'POST', body: '{}' })
    assert.equal(res.status, 405, path)
  }
})

// ---------- Ordini e accesso titolare (Fase 3) ----------
const post = (path, body, headers = {}) =>
  get(path, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) })
const customer = { name: 'Mario Rossi', email: 'test-ordine@example.com', phone: '333 1234567', notes: 'Ritiro sabato' }

test('POST /api/orders crea l’ordine e calcola il totale dal listino, ignorando i prezzi del browser', async () => {
  const { products } = await (await get('/api/products')).json()
  const p = products.find((x) => x.available)
  const res = await post('/api/orders', { ...customer, email: `t${Date.now()}@example.com`, items: [{ productId: p.id, qty: 3, unitPriceCents: 1 }] })
  assert.equal(res.status, 201)
  const { order, mail } = await res.json()
  assert.equal(typeof mail.configured, 'boolean')
  assert.match(mail.ownerEmail, /@/)
  assert.match(order.id, /^RP-[A-Z0-9]{6}$/)
  assert.equal(order.totalCents, p.priceCents * 3)
})

test('POST /api/orders rifiuta dati non validi e articoli inesistenti', async () => {
  const bad = [
    { ...customer, items: [] },
    { ...customer, name: '', items: [{ productId: 1, qty: 1 }] },
    { ...customer, email: 'non-una-email', items: [{ productId: 1, qty: 1 }] },
    { ...customer, items: [{ productId: 1, qty: 0 }] },
    { ...customer, items: [{ productId: 1, qty: 1.5 }] },
    { ...customer, items: [{ productId: 1, qty: 1000 }] },
  ]
  for (const b of bad) assert.equal((await post('/api/orders', b)).status, 400, JSON.stringify(b))
  const missing = await post('/api/orders', { ...customer, items: [{ productId: 999999, qty: 1 }] })
  assert.equal(missing.status, 409)
  const notJson = await get('/api/orders', { method: 'POST', headers: { 'Content-Type': 'text/plain' }, body: '{}' })
  assert.equal(notJson.status, 400)
})

test('POST /api/orders rifiuta un Origin estraneo e il campo esca non salva nulla', async () => {
  const foreign = await post('/api/orders', { ...customer, items: [{ productId: 1, qty: 1 }] }, { Origin: 'https://evil.example' })
  assert.equal(foreign.status, 403)
  const bot = await post('/api/orders', { ...customer, website: 'http://spam', items: [{ productId: 1, qty: 1 }] })
  assert.equal(bot.status, 201)
  assert.equal((await bot.json()).order.id, 'RP-OK')
})

test('l’area admin richiede il login', async () => {
  assert.equal((await get('/api/admin/orders')).status, 401)
  assert.equal((await get('/api/auth/me')).status, 401)
  assert.equal((await post('/api/auth/verify', { token: 'x'.repeat(43) })).status, 400)
})

test('magic link: indirizzo estraneo non riceve nulla, quello del titolare entra una volta sola', async () => {
  const stranger = await (await post('/api/auth/request', { email: 'intruso@example.com' })).json()
  assert.ok(!stranger.devLink, 'un indirizzo non abilitato non deve generare un link')

  const owner = await (await post('/api/auth/request', { email: 'ciro.brl79@gmail.com' })).json()
  if (!owner.devLink) return // senza DEV_MAIL_ECHO il link arriva solo per email: non verificabile qui
  const token = new URL(owner.devLink).searchParams.get('token')

  const ok = await post('/api/auth/verify', { token })
  assert.equal(ok.status, 200)
  const cookie = ok.headers.get('set-cookie')
  assert.match(cookie, /HttpOnly/)
  assert.match(cookie, /SameSite=Lax/)
  assert.equal((await post('/api/auth/verify', { token })).status, 400, 'il link è monouso')

  const session = cookie.split(';')[0]
  const list = await get('/api/admin/orders', { headers: { Cookie: session } })
  assert.equal(list.status, 200)
  const { orders } = await list.json()
  assert.ok(orders.length >= 1 && orders[0].items.length >= 1)

  const patch = await get(`/api/admin/orders/${orders[0].id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json', Cookie: session }, body: JSON.stringify({ status: 'confermato' }) })
  assert.equal(patch.status, 200)
  const badStatus = await get(`/api/admin/orders/${orders[0].id}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json', Cookie: session }, body: JSON.stringify({ status: 'boh' }) })
  assert.equal(badStatus.status, 400)

  // Foto prodotti: senza sessione 401; con sessione elenco, carica, rifiuta non-immagini, elimina.
  assert.equal((await get('/api/admin/products')).status, 401)
  assert.equal((await get('/api/admin/products/1/image', { method: 'PUT', body: 'x' })).status, 401)
  const prods = await (await get('/api/admin/products', { headers: { Cookie: session } })).json()
  assert.ok(prods.products.length >= 1)
  const pid = prods.products[0].id
  const png = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==', 'base64')
  const put = await get(`/api/admin/products/${pid}/image`, { method: 'PUT', headers: { 'Content-Type': 'image/png', Cookie: session }, body: png })
  assert.equal(put.status, 200)
  const { image } = await put.json()
  assert.equal((await get(image)).status, 200, 'la nuova foto è servita')
  const edit = { name: 'Pianta test', latinName: '', description: 'Prova', sizeLabel: 'Vaso 10', priceCents: 1250, available: true }
  const patchP = (b) => get(`/api/admin/products/${pid}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json', Cookie: session }, body: JSON.stringify(b) })
  assert.equal((await get(`/api/admin/products/${pid}`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: '{}' })).status, 401)
  assert.equal((await patchP({ ...edit, priceCents: -1 })).status, 400)
  assert.equal((await patchP({ ...edit, name: '  ' })).status, 400)
  assert.equal((await patchP(edit)).status, 200)
  const after = (await (await get('/api/admin/products', { headers: { Cookie: session } })).json()).products.find((x) => x.id === pid)
  assert.equal(after.name, 'Pianta test')
  assert.equal(after.priceCents, 1250)
  const bad = await get(`/api/admin/products/${pid}/image`, { method: 'PUT', headers: { 'Content-Type': 'image/png', Cookie: session }, body: 'non sono un\'immagine' })
  assert.equal(bad.status, 415)
  const foreign = await get(`/api/admin/products/${pid}/image`, { method: 'PUT', headers: { 'Content-Type': 'image/png', Cookie: session, Origin: 'https://evil.example' }, body: png })
  assert.equal(foreign.status, 403)
  assert.equal((await get(`/api/admin/products/${pid}/image`, { method: 'DELETE', headers: { Cookie: session } })).status, 200)
  assert.equal((await get(image)).status, 404, 'la foto eliminata non è più servita')

  // Nuova pianta: serve la sessione, categoria valida, prezzo valido.
  const newP = (b, h = {}) => get('/api/admin/products', { method: 'POST', headers: { 'Content-Type': 'application/json', ...h }, body: JSON.stringify(b) })
  const cid = prods.categories[0].id
  const fresh = { name: 'Pianta nuova', latinName: '', description: '', sizeLabel: 'Vaso 12', priceCents: 990, categoryId: cid }
  assert.equal((await newP(fresh)).status, 401)
  assert.equal((await newP({ ...fresh, name: ' ' }, { Cookie: session })).status, 400)
  assert.equal((await newP({ ...fresh, priceCents: -5 }, { Cookie: session })).status, 400)
  assert.equal((await newP({ ...fresh, categoryId: 999999 }, { Cookie: session })).status, 400)
  const made = await newP(fresh, { Cookie: session })
  assert.equal(made.status, 201)
  const list2 = (await (await get('/api/admin/products', { headers: { Cookie: session } })).json()).products
  assert.ok(list2.some((x) => x.name === 'Pianta nuova' && x.priceCents === 990), 'la nuova pianta compare nell\'elenco')

  assert.equal((await post('/api/auth/logout', {}, { Cookie: session })).status, 200)
  assert.equal((await get('/api/admin/orders', { headers: { Cookie: session } })).status, 401, 'dopo il logout la sessione non vale più')
})
