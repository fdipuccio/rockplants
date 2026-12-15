import { json, errorResponse, readJson, sameOrigin } from '../lib/http.js'
import { orderCode } from '../lib/crypto.js'
import { company, ownerEmail, siteUrl } from '../lib/config.js'
import { sendEmail } from '../lib/email.js'
import { customerOrderEmail, ownerOrderEmail } from '../lib/templates.js'

const EMAIL_RE = /^[^\s@<>"',;]+@[^\s@<>"',;]+\.[^\s@<>"',;]{2,}$/
const MAX_LINES = 50
const MAX_QTY = 99
const MAX_ORDERS_PER_HOUR_PER_EMAIL = 5

const clean = (v, max) => (typeof v === 'string' ? v.replace(/[\u0000-\u0008\u000B-\u001F\u007F]/g, '').trim().slice(0, max) : '')
const bad = (message) => errorResponse(400, 'invalid_order', message)

/** POST /api/orders — crea un ordine. I prezzi arrivano SEMPRE dal database, mai dal browser. */
export async function createOrder(request, env, ctx) {
  if (!sameOrigin(request, env)) return errorResponse(403, 'forbidden', 'Origine non consentita')
  const body = await readJson(request)
  if (!body) return bad('Richiesta non valida')

  // Campo esca invisibile all'utente: se compilato è un bot. Rispondiamo "ok" senza salvare nulla.
  if (typeof body.website === 'string' && body.website.trim() !== '') return json({ order: { id: 'RP-OK', totalCents: 0 } }, { status: 201 })

  const name = clean(body.name, 100)
  const email = clean(body.email, 200).toLowerCase()
  const phone = clean(body.phone, 30)
  const notes = clean(body.notes, 500)
  if (name.length < 2) return bad('Inserisci il tuo nome')
  if (!EMAIL_RE.test(email)) return bad('Inserisci un indirizzo email valido')
  if (phone && !/^[0-9+()\s./-]{6,30}$/.test(phone)) return bad('Numero di telefono non valido')

  if (!Array.isArray(body.items) || body.items.length < 1 || body.items.length > MAX_LINES) return bad('Il carrello è vuoto o troppo grande')
  const wanted = new Map() // productId → qty (righe duplicate sommate)
  for (const it of body.items) {
    const id = it?.productId
    const qty = it?.qty
    if (!Number.isInteger(id) || id < 1 || !Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) return bad('Articolo o quantità non validi')
    wanted.set(id, Math.min((wanted.get(id) ?? 0) + qty, MAX_QTY))
  }

  const { results: recent } = await env.DB.prepare(
    `SELECT COUNT(*) AS n FROM orders WHERE customer_email = ? AND created_at > datetime('now', '-1 hour')`,
  ).bind(email).all()
  if (recent[0].n >= MAX_ORDERS_PER_HOUR_PER_EMAIL) return errorResponse(429, 'too_many_requests', 'Troppi ordini in poco tempo, riprova più tardi')

  const ids = [...wanted.keys()]
  const { results: rows } = await env.DB.prepare(
    `SELECT p.id, p.name, p.size_label, p.price_cents, p.available, p.stock_qty
       FROM products p JOIN categories c ON c.id = p.category_id
      WHERE p.active = 1 AND c.active = 1 AND p.id IN (${ids.map(() => '?').join(',')})`,
  ).bind(...ids).all()
  const byId = new Map(rows.map((r) => [r.id, r]))

  const items = []
  const problems = []
  for (const [id, qty] of wanted) {
    const p = byId.get(id)
    if (!p || p.available !== 1 || (p.stock_qty !== null && p.stock_qty <= 0)) {
      problems.push({ productId: id, reason: 'unavailable', name: p?.name ?? null })
    } else if (p.stock_qty !== null && qty > p.stock_qty) {
      problems.push({ productId: id, reason: 'insufficient_stock', name: p.name, maxQty: p.stock_qty })
    } else {
      items.push({ productId: id, productName: p.name, sizeLabel: p.size_label, unitPriceCents: p.price_cents, qty })
    }
  }
  if (problems.length) {
    return json({ error: { code: 'items_unavailable', message: 'Alcuni articoli non sono più disponibili nella quantità richiesta' }, problems }, { status: 409 })
  }

  const totalCents = items.reduce((sum, i) => sum + i.unitPriceCents * i.qty, 0)
  const publicId = orderCode()
  await env.DB.batch([
    env.DB.prepare(`INSERT INTO orders (public_id, customer_name, customer_email, customer_phone, notes, total_cents) VALUES (?, ?, ?, ?, ?, ?)`)
      .bind(publicId, name, email, phone || null, notes || null, totalCents),
    ...items.map((i) =>
      env.DB.prepare(
        `INSERT INTO order_items (order_id, product_id, product_name, size_label, unit_price_cents, qty)
         VALUES ((SELECT id FROM orders WHERE public_id = ?), ?, ?, ?, ?, ?)`,
      ).bind(publicId, i.productId, i.productName, i.sizeLabel, i.unitPriceCents, i.qty),
    ),
  ])

  const order = { id: publicId, customerName: name, customerEmail: email, customerPhone: phone, notes, totalCents, items }

  // Le email partono dopo la risposta: un problema di posta non deve far fallire né ritardare l'ordine.
  const notify = async () => {
    const adminUrl = `${siteUrl(env, request)}/admin`
    const [customer, owner] = await Promise.all([
      sendEmail(env, { to: email, ...customerOrderEmail(order, company) }),
      sendEmail(env, { to: ownerEmail(env), replyTo: email, ...ownerOrderEmail(order, adminUrl) }),
    ])
    await env.DB.prepare(`UPDATE orders SET customer_email_status = ?, owner_email_status = ? WHERE public_id = ?`).bind(customer, owner, publicId).run()
  }
  ctx.waitUntil(notify().catch((err) => console.error('Notifica ordine fallita', publicId, err)))

  // Se la posta non è configurata il sito lo dichiara: il browser offre allora l'invio dell'ordine con l'app di posta del cliente (mailto).
  const mail = { configured: Boolean(env.RESEND_API_KEY && env.MAIL_FROM), ownerEmail: ownerEmail(env) }
  return json({ mail, order: { id: publicId, totalCents, items: items.map(({ productId, productName, unitPriceCents, qty }) => ({ productId, name: productName, unitPriceCents, qty })) } }, { status: 201 })
}
