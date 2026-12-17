import { json, errorResponse, readJson, sameOrigin } from '../lib/http.js'
import { sha256Hex } from '../lib/crypto.js'

const MAX_BYTES = 5 * 1024 * 1024

// Tipo reale del file dai primi byte (non ci si fida del Content-Type inviato).
function sniff(b) {
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff) return { type: 'image/jpeg', ext: 'jpg' }
  if (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47) return { type: 'image/png', ext: 'png' }
  if (b[0] === 0x52 && b[1] === 0x49 && b[2] === 0x46 && b[3] === 0x46 && b[8] === 0x57 && b[9] === 0x45 && b[10] === 0x42 && b[11] === 0x50)
    return { type: 'image/webp', ext: 'webp' }
  return null
}

const publicUrl = (env, key) => (key ? `${(env.IMAGE_BASE_URL || '/img').replace(/\/+$/, '')}/${key}` : null)

/** Tutti i prodotti (anche non attivi) con la foto attuale. */
export async function listProductPhotos(env) {
  const { results } = await env.DB.prepare(
    `SELECT p.id, p.name, p.latin_name, p.description, p.price_cents, p.size_label, p.available, p.image_key, p.active, c.name AS category
       FROM products p JOIN categories c ON c.id = p.category_id
      ORDER BY c.sort_order, p.sort_order, p.id`,
  ).all()
  const { results: cats } = await env.DB.prepare(`SELECT id, name FROM categories WHERE active = 1 ORDER BY sort_order, id`).all()
  return json({
    categories: cats,
    products: results.map((p) => ({
      id: p.id, name: p.name, latinName: p.latin_name, description: p.description, priceCents: p.price_cents, sizeLabel: p.size_label, available: p.available === 1,
      category: p.category, active: p.active === 1, image: publicUrl(env, p.image_key),
    })),
  })
}

// Carica o sostituisce la foto: corpo = file immagine grezzo. Chiave nuova a ogni caricamento (cache immutabile).
export async function putProductPhoto(request, env, id) {
  if (!sameOrigin(request, env)) return errorResponse(403, 'forbidden', 'Origine non consentita')
  const product = await env.DB.prepare(`SELECT id, image_key FROM products WHERE id = ?`).bind(id).first()
  if (!product) return errorResponse(404, 'not_found', 'Prodotto non trovato')

  const declared = Number(request.headers.get('Content-Length') || 0)
  if (declared > MAX_BYTES) return errorResponse(413, 'too_large', 'La foto supera i 5 MB')
  const buf = await request.arrayBuffer()
  if (buf.byteLength === 0) return errorResponse(400, 'empty', 'Nessun file ricevuto')
  if (buf.byteLength > MAX_BYTES) return errorResponse(413, 'too_large', 'La foto supera i 5 MB')
  const kind = sniff(new Uint8Array(buf, 0, Math.min(12, buf.byteLength)))
  if (!kind) return errorResponse(415, 'unsupported', 'Formato non supportato: usa JPG, PNG o WebP')

  const hash = (await sha256Hex(String.fromCharCode(...new Uint8Array(buf.slice(0, 4096))) + buf.byteLength)).slice(0, 16)
  const key = `products/${id}-${hash}-${Date.now().toString(36)}.${kind.ext}`
  await env.IMAGES.put(key, buf, { httpMetadata: { contentType: kind.type } })
  await env.DB.prepare(`UPDATE products SET image_key = ?, updated_at = datetime('now') WHERE id = ?`).bind(key, id).run()
  await removeOld(env, product.image_key, key)
  return json({ ok: true, image: publicUrl(env, key) })
}

export async function deleteProductPhoto(request, env, id) {
  if (!sameOrigin(request, env)) return errorResponse(403, 'forbidden', 'Origine non consentita')
  const product = await env.DB.prepare(`SELECT id, image_key FROM products WHERE id = ?`).bind(id).first()
  if (!product) return errorResponse(404, 'not_found', 'Prodotto non trovato')
  await env.DB.prepare(`UPDATE products SET image_key = NULL, updated_at = datetime('now') WHERE id = ?`).bind(id).run()
  await removeOld(env, product.image_key, null)
  return json({ ok: true, image: null })
}

// Cancella il file precedente da R2 solo se nessun altro prodotto lo usa (le foto demo possono essere condivise).
async function removeOld(env, oldKey, newKey) {
  if (!oldKey || oldKey === newKey) return
  const used = await env.DB.prepare(`SELECT 1 FROM products WHERE image_key = ? LIMIT 1`).bind(oldKey).first()
  if (!used) await env.IMAGES.delete(oldKey)
}

const text = (v, max) => (typeof v === 'string' && v.trim().length <= max ? v.trim() : null)

/** Modifica nome, prezzo (in centesimi), nome latino, descrizione, formato e disponibilità. */
export async function updateProduct(request, env, id) {
  if (!sameOrigin(request, env)) return errorResponse(403, 'forbidden', 'Origine non consentita')
  const b = await readJson(request)
  if (!b) return errorResponse(400, 'invalid', 'Richiesta non valida')
  const name = text(b.name, 120)
  const latin = b.latinName ? text(b.latinName, 120) : ''
  const size = b.sizeLabel ? text(b.sizeLabel, 80) : ''
  const description = b.description ? text(b.description, 1000) : ''
  if (!name) return errorResponse(400, 'invalid_name', 'Il nome è obbligatorio (max 120 caratteri)')
  if (latin === null || size === null || description === null) return errorResponse(400, 'invalid_text', 'Testo troppo lungo')
  if (!Number.isInteger(b.priceCents) || b.priceCents < 0 || b.priceCents > 1000000) return errorResponse(400, 'invalid_price', 'Prezzo non valido')
  if (typeof b.available !== 'boolean') return errorResponse(400, 'invalid', 'Richiesta non valida')
  const res = await env.DB.prepare(
    `UPDATE products SET name = ?, latin_name = ?, description = ?, price_cents = ?, size_label = ?, available = ?, updated_at = datetime('now') WHERE id = ?`,
  ).bind(name, latin || null, description, b.priceCents, size || null, b.available ? 1 : 0, id).run()
  if (!res.meta.changes) return errorResponse(404, 'not_found', 'Prodotto non trovato')
  return json({ ok: true })
}

const slugify = (s) => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'pianta'

/** Aggiunge una nuova pianta (la foto si carica poi dalla stessa pagina). */
export async function createProduct(request, env) {
  if (!sameOrigin(request, env)) return errorResponse(403, 'forbidden', 'Origine non consentita')
  const b = await readJson(request)
  if (!b) return errorResponse(400, 'invalid', 'Richiesta non valida')
  const name = text(b.name, 120)
  const latin = b.latinName ? text(b.latinName, 120) : ''
  const size = b.sizeLabel ? text(b.sizeLabel, 80) : ''
  const description = b.description ? text(b.description, 1000) : ''
  if (!name) return errorResponse(400, 'invalid_name', 'Il nome è obbligatorio (max 120 caratteri)')
  if (latin === null || size === null || description === null) return errorResponse(400, 'invalid_text', 'Testo troppo lungo')
  if (!Number.isInteger(b.priceCents) || b.priceCents < 0 || b.priceCents > 1000000) return errorResponse(400, 'invalid_price', 'Prezzo non valido')
  if (!Number.isInteger(b.categoryId)) return errorResponse(400, 'invalid_category', 'Scegli una categoria')
  const cat = await env.DB.prepare(`SELECT id FROM categories WHERE id = ? AND active = 1`).bind(b.categoryId).first()
  if (!cat) return errorResponse(400, 'invalid_category', 'Categoria non valida')
  const slug = `${slugify(name)}-${Date.now().toString(36)}`
  const last = await env.DB.prepare(`SELECT COALESCE(MAX(sort_order), 0) AS m FROM products`).first()
  const res = await env.DB.prepare(
    `INSERT INTO products (slug, name, latin_name, description, category_id, price_cents, size_label, available, sort_order, active)
     VALUES (?, ?, ?, ?, ?, ?, ?, 1, ?, 1)`,
  ).bind(slug, name, latin || null, description, b.categoryId, b.priceCents, size || null, (last?.m ?? 0) + 10).run()
  return json({ ok: true, id: res.meta.last_row_id }, { status: 201 })
}
