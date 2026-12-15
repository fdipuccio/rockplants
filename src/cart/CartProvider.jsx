import { useCallback, useEffect, useMemo, useState } from 'react'
import { useCatalog } from '../api/CatalogContext.js'
import { CartContext } from './CartContext.js'

const KEY = 'rockplants-cart-v1'
const MAX_QTY = 99

function load() {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || '{}')
    const out = {}
    for (const [id, qty] of Object.entries(raw)) if (Number.isInteger(qty) && qty > 0) out[id] = Math.min(qty, MAX_QTY)
    return out
  } catch {
    return {}
  }
}

/** Carrello salvato nel browser (solo id e quantità: i prezzi arrivano sempre dal catalogo, e il server li ricalcola). */
export default function CartProvider({ children }) {
  const { products, status } = useCatalog()
  const [items, setItems] = useState(load)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(items)) } catch { /* modalità privata: il carrello vale solo per la sessione */ }
  }, [items])

  const add = useCallback((id, qty = 1) => setItems((c) => ({ ...c, [id]: Math.min((c[id] ?? 0) + qty, MAX_QTY) })), [])
  const setQty = useCallback((id, qty) => setItems((c) => {
    if (qty <= 0) { const { [id]: _removed, ...rest } = c; return rest }
    return { ...c, [id]: Math.min(qty, MAX_QTY) }
  }), [])
  const remove = useCallback((id) => setQty(id, 0), [setQty])
  const clear = useCallback(() => setItems({}), [])

  const value = useMemo(() => {
    const byId = new Map(products.map((p) => [String(p.id), p]))
    // Prodotti ritirati dal catalogo spariscono dal carrello; finché il catalogo carica non si scarta nulla.
    const lines = Object.entries(items)
      .map(([id, qty]) => ({ product: byId.get(id), qty }))
      .filter((l) => l.product && l.product.available)
    const known = status === 'ready' ? lines : null
    const count = known ? known.reduce((n, l) => n + l.qty, 0) : Object.values(items).reduce((n, q) => n + q, 0)
    const totalCents = lines.reduce((sum, l) => sum + l.product.priceCents * l.qty, 0)
    return { lines, count, totalCents, add, setQty, remove, clear, open, setOpen }
  }, [items, products, status, add, setQty, remove, clear, open])

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}
