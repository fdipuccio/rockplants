import { json } from '../lib/http.js'

// Le risposte pubbliche del catalogo possono essere tenute in cache dal browser per poco tempo.
const CACHE_SECONDS = 30

function imageUrl(env, key) {
  if (!key) return null
  const base = (env.IMAGE_BASE_URL || '/img').replace(/\/+$/, '')
  return `${base}/${key}`
}

export async function listCategories(env) {
  // varietyCount: valore deciso dal titolare; se assente, numero di prodotti online della categoria.
  const { results } = await env.DB.prepare(
    `SELECT c.slug, c.name, c.short_name, c.description, c.image_url, c.variety_count,
            (SELECT COUNT(*) FROM products p WHERE p.category_id = c.id AND p.active = 1) AS product_count
       FROM categories c
      WHERE c.active = 1
      ORDER BY c.sort_order, c.id`,
  ).all()

  return json(
    {
      categories: results.map((c) => ({
        slug: c.slug,
        name: c.name,
        shortName: c.short_name,
        description: c.description,
        image: c.image_url,
        varietyCount: c.variety_count ?? c.product_count,
      })),
    },
    { cacheSeconds: CACHE_SECONDS },
  )
}

export async function listProducts(env) {
  const { results } = await env.DB.prepare(
    `SELECT p.id, p.slug, p.name, p.latin_name, p.description, p.price_cents, p.size_label, p.badge,
            p.image_key, p.available, p.stock_qty, p.featured, c.slug AS category
       FROM products p
       JOIN categories c ON c.id = p.category_id
      WHERE p.active = 1 AND c.active = 1
      ORDER BY p.sort_order, p.id`,
  ).all()

  return json(
    {
      products: results.map((p) => ({
        id: p.id,
        slug: p.slug,
        name: p.name,
        latinName: p.latin_name,
        description: p.description,
        category: p.category,
        priceCents: p.price_cents,
        sizeLabel: p.size_label,
        badge: p.badge,
        image: imageUrl(env, p.image_key),
        // Disponibile se il titolare lo ha segnato tale e, quando indicata, la quantità è > 0.
        available: p.available === 1 && (p.stock_qty === null || p.stock_qty > 0),
        featured: p.featured === 1,
      })),
    },
    { cacheSeconds: CACHE_SECONDS },
  )
}
