import { json, errorResponse, readJson, sameOrigin } from '../lib/http.js'
import { currentOwner } from './auth.js'
import { listProductPhotos, putProductPhoto, deleteProductPhoto, updateProduct, createProduct } from './photos.js'

const STATUSES = ['nuovo', 'confermato', 'pronto', 'consegnato', 'annullato']

/** Tutte le rotte /api/admin/* richiedono la sessione del titolare. */
export async function adminRoute(request, env, pathname) {
  if (!(await currentOwner(request, env))) return errorResponse(401, 'unauthorized', 'Accesso richiesto')

  if (pathname === '/api/admin/orders' && request.method === 'GET') return listOrders(env)

  if (pathname === '/api/admin/products' && request.method === 'GET') return listProductPhotos(env)
  if (pathname === '/api/admin/products' && request.method === 'POST') return createProduct(request, env)
  const ph = pathname.match(/^\/api\/admin\/products\/(\d+)\/image$/)
  const pr = pathname.match(/^\/api\/admin\/products\/(\d+)$/)
  if (pr && request.method === 'PATCH') return updateProduct(request, env, Number(pr[1]))
  if (ph && request.method === 'PUT') return putProductPhoto(request, env, Number(ph[1]))
  if (ph && request.method === 'DELETE') return deleteProductPhoto(request, env, Number(ph[1]))

  const m = pathname.match(/^\/api\/admin\/orders\/(RP-[A-Z0-9]{6})$/)
  if (m && request.method === 'PATCH') return updateStatus(request, env, m[1])
  return errorResponse(404, 'not_found', 'Risorsa non trovata')
}

async function listOrders(env) {
  const { results: orders } = await env.DB.prepare(
    `SELECT id, public_id, customer_name, customer_email, customer_phone, notes, total_cents, status,
            customer_email_status, owner_email_status, created_at
       FROM orders ORDER BY created_at DESC, id DESC LIMIT 200`,
  ).all()
  const { results: items } = await env.DB.prepare(
    `SELECT order_id, product_name, size_label, unit_price_cents, qty FROM order_items
      WHERE order_id IN (SELECT id FROM (SELECT id FROM orders ORDER BY created_at DESC, id DESC LIMIT 200)) ORDER BY id`,
  ).all()
  const byOrder = new Map()
  for (const i of items) {
    if (!byOrder.has(i.order_id)) byOrder.set(i.order_id, [])
    byOrder.get(i.order_id).push({ name: i.product_name, sizeLabel: i.size_label, unitPriceCents: i.unit_price_cents, qty: i.qty })
  }
  return json({
    orders: orders.map((o) => ({
      id: o.public_id,
      customerName: o.customer_name,
      customerEmail: o.customer_email,
      customerPhone: o.customer_phone,
      notes: o.notes,
      totalCents: o.total_cents,
      status: o.status,
      customerEmailStatus: o.customer_email_status,
      ownerEmailStatus: o.owner_email_status,
      createdAt: `${o.created_at.replace(' ', 'T')}Z`,
      items: byOrder.get(o.id) ?? [],
    })),
  })
}

async function updateStatus(request, env, publicId) {
  if (!sameOrigin(request, env)) return errorResponse(403, 'forbidden', 'Origine non consentita')
  const body = await readJson(request)
  if (!body || !STATUSES.includes(body.status)) return errorResponse(400, 'invalid_status', 'Stato non valido')
  const res = await env.DB.prepare(`UPDATE orders SET status = ? WHERE public_id = ?`).bind(body.status, publicId).run()
  if (!res.meta.changes) return errorResponse(404, 'not_found', 'Ordine non trovato')
  return json({ ok: true, status: body.status })
}
