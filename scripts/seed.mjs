// Carica dati e foto DIMOSTRATIVI nel database D1 e nel bucket R2 LOCALI (miniflare, cartella .wrangler/).
// Non tocca mai risorse Cloudflare reali: usa sempre --local.
// Uso: npm run db:seed:local   (dopo npm run db:migrate:local)
import { spawnSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'
import { categories } from '../seed/demo-categories.js'
import { products } from '../seed/demo-products.js'

const BUCKET = 'rockplants-images'
const q = (v) => (v === null || v === undefined ? 'NULL' : `'${String(v).replaceAll("'", "''")}'`)
const n = (v) => (v === null || v === undefined ? 'NULL' : String(Number(v)))

function wrangler(args) {
  const r = spawnSync('npx', ['wrangler', ...args], {
    stdio: 'inherit',
    shell: true,
    env: { ...process.env, WRANGLER_SEND_METRICS: 'false' },
  })
  if (r.status !== 0) {
    console.error(`\nwrangler ${args[0]} ${args[1] ?? ''} è fallito.`)
    process.exit(r.status ?? 1)
  }
}

// 1. Foto → R2 locale. La chiave contiene l'hash del contenuto (cache permanente sicura).
const imageKeys = new Map()
for (const p of products) {
  const path = join('seed', 'images', p.image)
  const hash = createHash('sha256').update(readFileSync(path)).digest('hex').slice(0, 8)
  const key = `products/${p.slug}-${hash}.jpg`
  imageKeys.set(p.slug, key)
  wrangler(['r2', 'object', 'put', `${BUCKET}/${key}`, '--file', JSON.stringify(path), '--content-type', 'image/jpeg', '--local'])
}

// 2. Dati → D1 locale (upsert: lo script si può rilanciare).
const sql = []
categories.forEach((c, i) => {
  sql.push(
    `INSERT INTO categories (slug, name, short_name, description, image_url, variety_count, sort_order, active)
     VALUES (${q(c.slug)}, ${q(c.name)}, ${q(c.shortName)}, ${q(c.description)}, ${q(c.imageUrl)}, ${n(c.varietyCount)}, ${(i + 1) * 10}, 1)
     ON CONFLICT(slug) DO UPDATE SET name = excluded.name, short_name = excluded.short_name, description = excluded.description,
       image_url = excluded.image_url, variety_count = excluded.variety_count, sort_order = excluded.sort_order;`,
  )
})
products.forEach((p, i) => {
  sql.push(
    `INSERT INTO products (slug, name, latin_name, description, category_id, price_cents, size_label, badge, image_key, available, featured, sort_order, active)
     VALUES (${q(p.slug)}, ${q(p.name)}, ${q(p.latin)}, ${q(p.description)}, (SELECT id FROM categories WHERE slug = ${q(p.category)}),
       ${Math.round(p.price * 100)}, ${q(p.size)}, ${q(p.badge)}, ${q(imageKeys.get(p.slug))}, 1, ${p.featured ? 1 : 0}, ${(i + 1) * 10}, 1)
     ON CONFLICT(slug) DO UPDATE SET name = excluded.name, latin_name = excluded.latin_name, description = excluded.description,
       category_id = excluded.category_id, price_cents = excluded.price_cents, size_label = excluded.size_label, badge = excluded.badge,
       image_key = excluded.image_key, featured = excluded.featured, sort_order = excluded.sort_order, updated_at = datetime('now');`,
  )
})

mkdirSync('.wrangler', { recursive: true })
const file = join('.wrangler', 'seed.sql')
writeFileSync(file, sql.join('\n') + '\n')
wrangler(['d1', 'execute', 'DB', '--local', '--file', JSON.stringify(file)])
console.log(`\n✓ Seed locale completato: ${categories.length} categorie, ${products.length} prodotti, ${products.length} foto.`)
